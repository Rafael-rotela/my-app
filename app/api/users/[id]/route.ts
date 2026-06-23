import db from "@/app/api/database";

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  const { id } = await params;

  console.log("console =====> " + id);

  const rows = await db.query<any>(
    "SELECT * FROM pessoa where id_pessoa = ?;",
    [id],
  );

  return new Response(JSON.stringify(rows[0] || null), {});
}
