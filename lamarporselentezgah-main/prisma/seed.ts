const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@lamarporselen.com" },
    update: {},
    create: {
      email: "admin@lamarporselen.com",
      name: "Admin",
      password: "admin_password_123", // In production, use hashed passwords!
    },
  });

  console.log({ admin });

  // Create initial categories
  const categories = ["Mutfak Tezgahları", "Banyo Bankoları", "Zemin Kaplama", "Duvar Panelleri"];
  
  for (const name of categories) {
    await prisma.category.upsert({
      where: { slug: name.toLowerCase().replace(/ /g, "-") },
      update: {},
      create: {
        name,
        slug: name.toLowerCase().replace(/ /g, "-"),
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
