// ─── core/iaNivel1.js ─────────────────────────────────────────────────────────
// NÍVEL 1 — IA Reativa / Gulosa (Greedy) adaptada ao projeto Xadrez-animacao
//
// Como esta IA pensa?
//   Ela olha APENAS para o movimento atual (1 passo à frente).
//   Não simula o futuro e não prevê a resposta do adversário.
//   Ela usa os métodos que você já criou na classe Board (board.js):
//     - board.grid[row][col]              → para ler as peças do tabuleiro
//     - board.obterMovimentosLegais(r, c) → para pegar apenas jogadas que não deixam o Rei em xeque
//
// Conceitos para pesquisar e anotar no caderno:
//   - ES Modules (export / import)
//   - Algoritmo Guloso (Greedy Algorithm)
//   - Métodos de Classe (chamar funções de dentro de um objeto como board.obterMovimentosLegais)
// ──────────────────────────────────────────────────────────────────────────────

// ─── 1. Tabela de Valores das Peças ───────────────────────────────────────────
// As chaves precisam ser IDÊNTICAS ao "this.type" definido nos arquivos de core/pieces/
// (ex: no knight.js vimos que this.type = 'knight').

const valorPecas = {
    pawn: 1,
    knight: 3,
    bishop: 3,
    rook: 5,
    queen: 9,
    king: 100
};

// ─── 2. Ponto de Entrada da IA (Exportado para o main.js) ─────────────────────
// A palavra "export" permite que o main.js importe essa função usando:
//   import { calcularJogadaIA } from './core/iaNivel1.js';
//
// Parâmetros:
//   board → instância da classe Board (estado.board no main.js)
//   corIA → 'white' ou 'black' (a cor que a IA está controlando)

export function calcularJogadaIA(board, corIA) {
    return iaNivel1(board, corIA);
}

// ─── 4. Listar todos os movimentos legais da IA ───────────────────────────────
// Percorre o grid 8x8 e pede para o próprio Board calcular os movimentos legais
// de cada peça pertencente à IA.

function todosMovimentos(board, cor) {
    const lista = [];

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            // Pega a peça na posição atual do grid
            const peca = board.grid[r][c];

            // Se não há peça (!peca) OU a peça não é da cor da IA (!== corIA),
      // pula para a próxima casa usando "continue".
            if (!peca || peca.color !== cor) continue;

            // Usa o método pronto do seu board.js!
      // Ele já filtra movimentos que deixariam o próprio Rei em xeque.
            const mov = board.temMovimentosLegais(row, col);

            // Para cada movimento retornado (ex: { row: 4, col: 3, isCapture: true })
            for (const move of movs ) {
                if (move.isCastling && move.isRisk) continue;

                // Guarda na lista a origem (deRow, deCol) e o destino (paraRow, paraCol)
                lista.push({
                    deRow: row,
                    deCol: col,
                    paraRow: move.row,
                    paraCol: move.col,
                    move    // guardamos o objeto original também (útil se houver roque)
        });
        }
    } 
    return lista;
}
}

