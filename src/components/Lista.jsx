import { useState } from "react";
import Usuario from "./Usuario";

function Lista() {
    const [usuarios, setUsuarios] = useState([]);

    const [nome, setNome] = useState("")
    const [idade, setIdade] = useState("")
    const [mensagem, setMensagem] = useState("");


    function adicionarUsuario() {
        if (nome === "" || idade === "") {
            setMensagem("Preencha o nome e a idade!");
            return;
        }

        setMensagem("");

        const novoUsuario = {
            nome: nome,
            idade: Number(idade)
        };

        setUsuarios([...usuarios, novoUsuario]);
        
        setNome("");
        setIdade("");
    }

    function removerUsuario() {
        const novaLista = [...usuarios];
        novaLista.pop();

        setUsuarios(novaLista);
    }

    return (
        <main className="pagina-lista" >
            <h1>Lista de usuários</h1>
            <div className="form-lista">

                {mensagem && <p>{mensagem}</p>}

                <input 
                    type="text" 
                    placeholder="Nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />

                <input 
                    type="number"
                    placeholder="Idade"
                    value={idade}
                    onChange={(e) => setIdade(e.target.value)} 
                />
                <button onClick={adicionarUsuario}>Adicionar usuário</button>

                <button onClick={removerUsuario}>Remover Último</button>
            </div>

            <div className="lista">
                {usuarios.map((usuario, index) => (
                    <Usuario
                        key={index}
                        nome={usuario.nome}
                        idade={usuario.idade}
                    />
                ))}
            </div>
        </main>
    );
}
export default Lista;