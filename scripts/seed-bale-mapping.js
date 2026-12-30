const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const phone = '+989190661801';
  const chatId = 1310097354n; // BigInt

  console.log(`Seeding Bale mapping for ${phone} -> ${chatId}...`);

  await prisma.baleChatMapping.upsert({
    where: { phone },
    update: { chatId },
    create: { phone, chatId },
  });

  console.log('Done!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });