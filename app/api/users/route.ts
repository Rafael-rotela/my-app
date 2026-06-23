import db from "@/app/api/database";

export async function GET(request: Request) {
  const [rows] = await db.query("SELECT * FROM pessoa");

  return new Response(JSON.stringify(rows), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request: Request) {
  const { nome, email } = await request.json();
  const [result] = await db.query<any>(
    "INSERT INTO pessoa (nome,email) values (?,?)",
    [nome, email],
  );

  return new Response(
    JSON.stringify({ id_pessoa: result.insertID, nome, email }),
    { status: 201, headers: { "Content-Type": "application/json" } },
  );
}
