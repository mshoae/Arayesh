import { isUniqueViolation, prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import type { Role } from "@/lib/domain/roles";

export interface UserDto {
  id: string;
  fullName: string;
  role: Role;
  phone: string | null;
  username: string | null;
}

export interface AuthResult {
  ok: true;
  user: UserDto;
}

export interface AuthFailure {
  ok: false;
  reason: "invalid_credentials";
}

function toDto(user: {
  id: string;
  fullName: string;
  role: string;
  phone: string | null;
  username: string | null;
}): UserDto {
  return {
    id: user.id,
    fullName: user.fullName,
    role: user.role as Role,
    phone: user.phone,
    username: user.username,
  };
}

/** ورود مدیر با یوزرنیم/پسورد. */
export async function loginWithPassword(
  username: string,
  password: string,
): Promise<AuthResult | AuthFailure> {
  const user = await prisma.user.findUnique({ where: { username: username.trim() } });
  // پیام هر دو حالت یکسان است تا وجود یا نبودِ نام کاربری لو نرود.
  if (!user || !user.passwordHash) return { ok: false, reason: "invalid_credentials" };

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) return { ok: false, reason: "invalid_credentials" };

  return { ok: true, user: toDto(user) };
}

export async function findUserByPhone(phone: string): Promise<UserDto | null> {
  const user = await prisma.user.findUnique({ where: { phone } });
  return user ? toDto(user) : null;
}

export async function findUserById(id: string): Promise<UserDto | null> {
  const user = await prisma.user.findUnique({ where: { id } });
  return user ? toDto(user) : null;
}

/** آیا این شماره از قبل پروفایل کامل (دارای نام) دارد؟ */
export async function hasCompleteProfile(phone: string): Promise<boolean> {
  const user = await prisma.user.findUnique({ where: { phone } });
  return Boolean(user?.fullName.trim());
}

/**
 * تکمیل/ساخت پروفایل مهمان پس از تأیید شمارهٔ تلفن.
 * مهمان در اولین ورود نامش را می‌دهد و دفعات بعد فقط با پیامک وارد می‌شود.
 *
 * رقابت دو درخواست هم‌زمان روی یک شماره با محدودیت یکتایی `phone` کنترل می‌شود:
 * اگر create شکست خورد، رکوردِ برنده دوباره خوانده می‌شود.
 */
export async function completeGuestProfile(phone: string, fullName: string): Promise<UserDto> {
  const name = fullName.trim();

  const existing = await prisma.user.findUnique({ where: { phone } });
  if (existing) {
    // نام را روی پروفایل‌های کامل دست نمی‌زنیم؛ فقط خالی را پر می‌کند.
    if (existing.fullName.trim()) return toDto(existing);
    const updated = await prisma.user.update({
      where: { id: existing.id },
      data: { fullName: name },
    });
    return toDto(updated);
  }

  try {
    const created = await prisma.user.create({
      data: { phone, fullName: name, role: "GUEST" },
    });
    return toDto(created);
  } catch (error) {
    if (!isUniqueViolation(error)) throw error;
    const raced = await prisma.user.findUnique({ where: { phone } });
    if (!raced) throw error;
    return toDto(raced);
  }
}

/** ساخت کاربر مدیر (اسکریپت seed و کارهای مدیریتی). */
export async function createAdmin(input: {
  username: string;
  password: string;
  fullName: string;
  phone?: string | null;
}): Promise<UserDto> {
  const passwordHash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: {
      username: input.username.trim(),
      passwordHash,
      fullName: input.fullName.trim(),
      phone: input.phone ?? null,
      role: "ADMIN",
    },
  });
  return toDto(user);
}
