export default async function EditarUsuario({
  params,
}: {
  params: Promise<{ id_pessoa: string }>;
}) {
  const { id_pessoa } = await params;

  const resposta = await fetch(
    `${process.env.NEX_PUBLIC_API_URL}/users/${id_pessoa}`,
  );

  return (
    <>
      <div>{id_pessoa}</div>
    </>
  );
}
