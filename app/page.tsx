import Link from "next/link";

type userProps = {
  id_pessoa: number;
  nome: string;
  email: string;
};

export default async function index() {
  const resposta = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
  const usuarios: userProps[] = await resposta.json();

  return (
    <>
      <div>
        <h1>Lista de pessoas</h1>
        <ul>
          {usuarios.map((usuario) => (
            <li key={usuario.id_pessoa}>
              {usuario.id_pessoa} - {usuario.nome} -{usuario.email}
              <Link href={`/editar/${usuario.id_pessoa}`}>Cadastrar</Link>
            </li>
          ))}
        </ul>
        <br />
        <Link href={`/cadastro`}>Cadastro</Link>
      </div>
    </>
  );
}
