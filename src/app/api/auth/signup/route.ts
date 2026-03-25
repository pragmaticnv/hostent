import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { z } from "zod"

export const runtime = "nodejs"

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  role: z.enum(["PATIENT", "DOCTOR", "ADMIN"]),
  phone: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = signupSchema.parse(body)

    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    })

    if (existingUser) {
      return NextResponse.json({ success: false, error: "An account with this email already exists." }, { status: 400 })
    }

    const passwordHash = await bcrypt.hash(validatedData.password, 10)

    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        passwordHash,
        role: validatedData.role,
        phone: validatedData.phone || null,
        ...(validatedData.role === "PATIENT" && {
          patient: { create: {} },
        }),
        ...(validatedData.role === "DOCTOR" && {
          doctor: {
            create: {
              registrationNo: "TEMP-" + Date.now(),
              specialization: ["General Practice"],
              qualifications: [],
            },
          },
        }),
      },
      select: { id: true, email: true, role: true, name: true },
    })

    return NextResponse.json({ success: true, data: user }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 })
    }
    const message = error instanceof Error ? error.message : "Unknown error"
    console.error("Signup error:", message)
    return NextResponse.json({ 
      success: false, 
      error: message // Let's see the REAL error in the UI for now
    }, { status: 500 })
  }
}
