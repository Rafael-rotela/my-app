"use client"

import { useState } from "react";

export default function Formulario(){

    const [userNome, setNome] = useState("");
    const [userEmail, setEmail] = useState("");
    
    async function salvar(){
        const form ={
            nome: userNome,
            email: userEmail
        }

        const resposta = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`,{
            method:"POST", headers:{"Content-type":"aplication/json"}, body: JSON.stringify(form)
        })

        if(resposta.ok){
            const usuario = await resposta.json()
            alert(`Usuario: ${usuario.nome} Cadastro com sucesso!!`)
            setNome("")
            setEmail("")
        } else {
            alert("Nâo cadastrou")
        }
    }
 
    return(
        <>
        <div className="">
            <form>
                <input type="text" placeholder="Nome" onChange={(e) => setNome(e.target.value)}/>
                <input type="text" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)}/>
                <button type="button" onClick={salvar}>Cadastrar</button>
            </form>
        </div>
        </>
    );
}