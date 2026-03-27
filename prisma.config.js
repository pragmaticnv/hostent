module.exports = {
  schema: "prisma/schema.prisma",
  datasource: {
    // Provide a default so PrismaConfigEnvError is not thrown during CI builds
    url: process.env.DIRECT_URL || process.env.DATABASE_URL || "postgresql://mock:mock@localhost:5432/mock",
  },
};
