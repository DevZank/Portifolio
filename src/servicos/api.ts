import type { ItemBiblioteca, Perfil, Projeto, Rede } from "../tipos";
import { bibliotecaExemplo, perfilExemplo, projetosExemplo, redesExemplo } from "../dados/exemplo";

/*
  ===================== BUSCA DE DADOS =====================
  Todo dado do site passa por aqui. Os componentes não sabem
  de onde os dados vêm: só pedem "me dá os projetos".

  - Sem API configurada → usa os dados de exemplo (src/dados/exemplo.ts)
  - Com API configurada → busca na API:
        GET {VITE_API_URL}/projetos  → lista de Projeto (veja src/tipos.ts)
        GET {VITE_API_URL}/redes     → lista de Rede
        GET {VITE_API_URL}/biblioteca → lista de ItemBiblioteca
        GET {VITE_API_URL}/perfil     → o currículo (Perfil)

  Para ligar a API, crie um arquivo .env na pasta do projeto com:
        VITE_API_URL=http://localhost:3000
  (troque pelo endereço da sua API) e reinicie o npm run dev.
*/

const API_URL: string | undefined = import.meta.env.VITE_API_URL;

// Busca uma lista na API (ou devolve o exemplo, se não tiver API)
async function buscar<T>(caminho: string, exemplo: T): Promise<T> {
    if (!API_URL) return exemplo;

    const resposta = await fetch(`${API_URL}${caminho}`);
    if (!resposta.ok) {
        throw new Error(`A API respondeu com erro ${resposta.status}`);
    }
    return resposta.json();
}

// Guarda o que já foi buscado, para não buscar de novo toda vez que troca de aba
const guardado = new Map<string, Promise<unknown>>();

function buscarUmaVez<T>(caminho: string, exemplo: T): Promise<T> {
    if (!guardado.has(caminho)) {
        const pedido = buscar(caminho, exemplo).catch((erro) => {
            guardado.delete(caminho); // deu erro: deixa tentar de novo depois
            throw erro;
        });
        guardado.set(caminho, pedido);
    }
    return guardado.get(caminho) as Promise<T>;
}

export function buscarProjetos(): Promise<Projeto[]> {
    return buscarUmaVez("/projetos", projetosExemplo);
}

export function buscarRedes(): Promise<Rede[]> {
    return buscarUmaVez("/redes", redesExemplo);
}

export function buscarBiblioteca(): Promise<ItemBiblioteca[]> {
    return buscarUmaVez("/biblioteca", bibliotecaExemplo);
}

export function buscarPerfil(): Promise<Perfil> {
    return buscarUmaVez("/perfil", perfilExemplo);
}
