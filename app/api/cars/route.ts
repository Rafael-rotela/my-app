import db from "@/app/api/database";

export async function GET(request: Request){
    const [rows] = await db.query('SELECT * FROM carro');

    return new Response(JSON.stringify(rows), {
        status: 200,
        headers:{'Content-Type':'application/json'}
    })
}