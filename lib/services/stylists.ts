import { prisma } from "@/lib/db";

export interface StylistDto {
  id: string;
  displayName: string;
  specialty: string;
  bio: string;
  experienceYears: number;
}

/** استادهای فعال — بخش معرفی عمومی سایت. */
export async function listStylists(): Promise<StylistDto[]> {
  const rows = await prisma.stylist.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    select: { id: true, displayName: true, specialty: true, bio: true, experienceYears: true },
  });
  return rows;
}

export async function getStylist(id: string): Promise<StylistDto | null> {
  return prisma.stylist.findUnique({
    where: { id },
    select: { id: true, displayName: true, specialty: true, bio: true, experienceYears: true },
  });
}
