import { listStylists } from "@/lib/services/stylists";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await listStylists());
}
