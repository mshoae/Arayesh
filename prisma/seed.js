/**
 * Seed اولیهٔ دیتابیس: اجرای `npm run db:seed`
 *
 * عمداً CommonJS و بدون import از کد پروژه است تا با `node` مستقیم اجرا شود
 * و به path alias یا lighthouse binding نیاز نداشته باشد.
 * الگوی هش رمز با `lib/auth/password.ts` یکسان است (scrypt + نمک، خروجی `salt:hash`).
 */
const { PrismaClient } = require("@prisma/client");
const { randomBytes, scryptSync } = require("node:crypto");

const prisma = new PrismaClient();

const FA_PERSIAN_DIGITS = ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹", "۱۰"];

function hashPassword(password) {
  const salt = randomBytes(16);
  const derived = scryptSync(password, salt, 64);
  return `${salt.toString("hex")}:${derived.toString("hex")}`;
}

async function seedAdmin() {
  const username = process.env.SEED_ADMIN_USERNAME ?? "admin";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "salon1234";

  const existing = await prisma.user.findUnique({ where: { username } });
  if (existing) {
    console.log(`مدیر از قبل وجود دارد: ${username}`);
    return;
  }

  await prisma.user.create({
    data: {
      username,
      passwordHash: hashPassword(password),
      fullName: "مدیر آرایشگاه",
      role: "ADMIN",
    },
  });
  console.log(`مدیر ساخته شد → نام کاربری: ${username} | رمز: ${password}`);
  console.log("⚠ در محیط واقعی حتماً رمز را عوض کنید (SEED_ADMIN_PASSWORD).");
}

async function seedStations() {
  const names = [
    "صندلی ۱",
    "صندلی ۲",
    "صندلی ۳",
    "صندلی ۴",
    "صندلی ۵",
    "صندلی ۶",
  ];
  const existing = await prisma.station.findMany({ select: { name: true } });
  const existingNames = new Set(existing.map((station) => station.name));
  const missing = names.filter((name) => !existingNames.has(name));

  if (missing.length === 0) {
    console.log(`صندلی‌ها وجود دارند (${existing.length} عدد) — بدون تغییر.`);
    return;
  }

  await prisma.station.createMany({
    data: missing.map((name) => ({ name, sortOrder: names.indexOf(name) + 1 })),
  });
  console.log(`${missing.length} صندلی ساخته شد (مجموع: ${names.length}).`);
}

async function seedSettings() {
  const defaults = {
    MAX_WAITING_PER_STATION: "10",
    MAX_SERVING_PER_STATION: "1",
  };

  for (const [key, value] of Object.entries(defaults)) {
    await prisma.setting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }
  console.log("تنظیمات پیش‌فرض نوشته شد.");
}

async function seedStylists() {
  const count = await prisma.stylist.count();
  if (count > 0) {
    console.log(`استادها وجود دارند (${count} عدد) — بدون تغییر.`);
    return;
  }

  await prisma.stylist.createMany({
    data: [
      {
        displayName: "استاد نمونه ۱",
        specialty: "کوتاهی",
        bio: "آموزش اصول کوتاهی و فرم‌دهی.",
        experienceYears: 8,
        sortOrder: 1,
      },
      {
        displayName: "استاد نمونه ۲",
        specialty: "رنگ و مش",
        bio: "آموزش ترکیب رنگ و روشن‌کننده‌ها.",
        experienceYears: 6,
        sortOrder: 2,
      },
    ],
  });
  console.log("دو استاد نمونه برای بخش معرفی سایت ساخته شد.");
}

async function main() {
  await seedAdmin();
  await seedStations();
  await seedSettings();
  await seedStylists();
  void FA_PERSIAN_DIGITS;
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
