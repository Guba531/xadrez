// ─── ia_nivel1_xadrez.js ──────────────────────────────────────────────────────
// NÍVEL 1 — IA Reativa / Gulosa (Greedy) para Xadrez
//
// Como esta IA pensa?
//   Ela olha APENAS para o movimento atual (1 passo à frente).
//   Não simula o tabuleiro inteiro e não prevê o que o adversário vai fazer depois.
//   A única pergunta que ela faz é:
//     "Dentre todos os lances que posso fazer AGORA, qual me dá a maior vantagem imediata?"
//
// Conceitos para pesquisar e anotar no caderno:
//   - Algoritmo Guloso (Greedy Algorithm)
//   - Heurística simples (dar notas para escolher a melhor opção)
//   - Objetos em JavaScript (estrutura chave: valor)
//   - Laços de repetição aninhados (for dentro de for para ler matrizes/tabuleiros)
// ──────────────────────────────────────────────────────────────────────────────

const valorPecas = {
    pawn: 1,
    knight: 3,
    bishop: 3,
    rook: 5,
    queen: 9,
    king: 100
};

function todosMovimentos(tab, corIA, calcMov, temCapt, TAMANHO) {
    const obrigado = temCapt(corIA, tab);
    const lista = [];
    // Primeiro "for": percorre as LINHAS (r = row/linha) de 0 até TAMANHO - 1 (0 a 7).
    for (let r = 0; r < TAMANHO; r++) { 
        // Segundo "for": para cada linha, percorre as COLUNAS (c = column/coluna) de 0 a 7.
        for (let c = 0; c < TAMANHO; c++) {
            // Pega o conteúdo da casa na linha "r" e coluna "c".
            const peca = tab[r][c];
            // Se a casa estiver vazia (!peca) OU (||) a peça não for da cor da IA (!==),
      // o comando "continue" pula direto para a próxima coluna sem executar o resto.
            if (!peca || peca.cor !== corIA) continue;
            // Chama a função do jogo para descobrir para onde essa peça pode andar.
      // O resultado é uma lista de movimentos possíveis.
            let movs = calcMov(r, c, tab);
            if (obrigado) movs = movs.filter(m => m.captura);
            for (const mov of movs) lista.push({ r, c, mov });
        }
    }
    return lista;
}
