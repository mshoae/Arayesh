import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export interface StationDto {
  id: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
}

const selection = { id: true, name: true, sortOrder: true, isActive: true } as const;

/** فهرست صندلی‌ها؛ با `activeOnly` فقط صندلی‌هایی که مشتری می‌بیند. */
export async function listStations(options: { activeOnly?: boolean } = {}): Promise<StationDto[]> {
  return prisma.station.findMany({
    where: options.activeOnly ? { isActive: true } : undefined,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: selection,
  });
}

export async function listActiveStations(): Promise<StationDto[]> {
  return listStations({ activeOnly: true });
}

export async function getStation(id: string): Promise<StationDto | null> {
  return prisma.station.findUnique({ where: { id }, select: selection });
}

/** افزودن صندلی جدید با ترتیب خودکار در انتهای فهرست. */
export async function createStation(input: { name: string }): Promise<StationDto> {
  const last = await prisma.station.findFirst({
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  return prisma.station.create({
    data: { name: input.name.trim(), sortOrder: (last?.sortOrder ?? 0) + 1 },
    select: selection,
  });
}

/** تغییر نام یا فعال/غیرفعال کردن صندلی. صندلیِ غیرفعال نوبت‌های در جریان را نگه می‌دارد. */
export async function updateStation(
  id: string,
  patch: { name?: string; isActive?: boolean },
): Promise<StationDto | null> {
  const data: Prisma.StationUpdateManyMutationInput = {};
  if (patch.name !== undefined) data.name = patch.name.trim();
  if (patch.isActive !== undefined) data.isActive = patch.isActive;

  const updated = await prisma.station.updateMany({ where: { id }, data });
  if (updated.count === 0) return null;

  return prisma.station.findUnique({ where: { id }, select: selection });
}
