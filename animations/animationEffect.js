/* ─────────────────────────────────────────────────────────────
   render/animationEffects.js
   
   ARQUITETURA DE EFEITOS VISUAIS (CANVAS 2D)
   
   CONCEITO DIDÁTICO:
   No Canvas, a ordem em que você desenha determina a profundidade
   (conhecido como "Painter's Algorithm" ou Algoritmo do Pintor).
   
   Para criar uma experiência imersiva e divertida de xadrez:
   1. CAMADA DE FUNDO: Rastros no solo, poeira e sombras 2.5D
      devem ser desenhados ANTES da peça para parecerem estar no chão.
   2. CAMADA DE SOBREPOSIÇÃO: Auras, contornos energéticos e
      partículas estelares são desenhados SOBRE a peça para brilho.
   ───────────────────────────────────────────────────────────── */

// ── 👑 DAMA: RASTRO DOURADO CÓSMICO ──────────────────────────
// [NOVO] Desenha uma fita fluida luminosa com cauda cônica e blur

export function desenharDouradoLegal(ctx, rastro, TAMANHO_CASA) {
   if (!rastro || rastro.length < 2) return; //COntinuar daqui
   for (let i = 1; i < rastro.length; i++) {
      const anterior = rastro[i - 1];
      const atual = rastro[i];

      const x1 = anterior.col * TAMANHO_CASA + TAMANHO_CASA / 2;
      const y1 = anterior.row * TAMANHO_CASA + TAMANHO_CASA / 2;

      const x2 = atual.col * TAMANHO_CASA + TAMANHO_CASA / 2;
      const y2 = atual.row * TAMANHO_CASA + TAMANHO_CASA / 2;

      const intensidade = i / (rastro.length - 1);

      ctx.save();

      ctx.globalAlpha = intensidade * 0.65;
      ctx.strokeStyle = '#ffd76a';
      ctx.lineWidth = TAMANHO_CASA * (0.04 + intensidade * 0.12);
      ctx.lineCap = 'round';

      ctx.shadowColor = '#ffb52e';
      ctx.shadowBlur = TAMANHO_CASA * 0.25 * intensidade;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.restore();
   }
}

// ── 🧙‍♂️ BISPO: FEIXE SNIPER QUE TRAÇA A DIAGONAL COMPLETA ─────
// [NOVO] Estica da casa inicial (c1) até o destino (g5), marcando cada casa!

export function desenharFeixeBispo(ctx, animacao, TAMANHO_CASA) {
   const { deRow, deCol, paraRow, paraCol, row, col, progresso } = animacao;
   if (deRow === undefined || deCol === undefined) return;

   const casasTotal = Math.max(Math.abs(paraRow - deRow), Math.abs(paraCol - deCol));
   if (casasTotal === 0) return;

   /* headX, headY (ponta da frente): converte row,
    col para pixels. Fica sempre grudada no bispo,
     acompanhando inclusive a curva dele. */
   const headX = col * TAMANHO_CASA + TAMANHO_CASA / 2;
   const headY = row * TAMANHO_CASA + TAMANHO_CASA / 2;

   let tailX, tailY;
   if (progresso < 0.75) {
      tailX = deCol * TAMANHO_CASA + TAMANHO_CASA / 2;
      tailY = deRow * TAMANHO_CASA + TAMANHO_CASA / 2;
   } else {
      const tfim = (progresso - 0.75) / 0.25;
      const tailRow = deRow + (paraRow - deRow) * tfim;
      const tailCol = deCol + (paraCol - deCol) * tfim;
      tailX = tailCol * TAMANHO_CASA + TAMANHO_CASA / 2;
      tailY = tailRow * TAMANHO_CASA + TAMANHO_CASA / 2;
   }

   // alphaGeral: nos últimos 15% (progresso > 0.85),
   //  faz a opacidade cair de 1 até 0
   //  para o feixe não sumir com um corte seco.
   const alphaGeral = progresso > 0.85 ? (1 - progresso) / 0.35 : 1;

   ctx.save();
   ctx.globalAlpha = alphaGeral;

   //casasCruzadas = Math.floor(progresso * casasTotal):
   //  calcula quantas casas inteiras da diagonal o
   //  bispo já alcançou até o momento
   //  (ex.: numa viagem de 4 casas, em 0.50 já cruzou 2).
   const casasCruzadas = Math.floor(progresso * casasTotal);
   const dirRow = Math.sign(paraRow - deRow);
   const dirCol = Math.sign(paraCol - deCol);

   //O loop for (let i = 0; i <= casasCruzadas; i++): anda casa por
   //  casa em linha reta desde a origem e desenha um círculo
   //  (arc) no centro de cada uma
   //  — usando raio 5 na casa inicial (i === 0) e 3.5 nas seguintes.
   for (let i = 0; i <= casasCruzadas; i++) {
      const pontoX = (deCol + i * dirCol) * TAMANHO_CASA + TAMANHO_CASA / 2;
      const pontoY = (deRow + i * dirRow) * TAMANHO_CASA + TAMANHO_CASA / 2;

      ctx.fillStyle = '#00f5ff';
      ctx.shadowColor = '#00ffff';
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(pontoX, pontoY, i === 0 ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fill();
   }

   ctx.strokeStyle = '#00f5ff';
   ctx.lineWidth = 5;
   ctx.lineCap = 'round';
   ctx.shadowColor = '#00d4ff';
   ctx.shadowBlur = 16;
   ctx.beginPath();
   ctx.moveTo(tailX, tailY);
   ctx.lineTo(headX, headY);
   ctx.stroke();

   ctx.strokeStyle = '#ffffff';
   ctx.lineWidth = 1.8;
   ctx.shadowBlur = 0;
   ctx.beginPath();
   ctx.moveTo(tailX, tailY);
   ctx.lineTo(headX, headY);
   ctx.stroke();

   ctx.restore();
}

export function desenharAuraBispo(ctx, peca, x, y, angulo, TAMANHO_CASA, progresso) {
   ctx.save();
   ctx.translate(x, y);
   ctx.rotate(angulo);

   const pulso = Math.sin(progresso * Math.PI);

   ctx.shadowColor = '#00ffff';
   ctx.shadowBlur = TAMANHO_CASA * 0.45 * pulso;
   ctx.font = `${TAMANHO_CASA * 0.72}px serif`;
   ctx.textAlign = 'center';
   ctx.textBaseLine = 'middle';

   ctx.fillStyle = peca.color === 'white' ? 'rgba(235, 255, 255, 0.95)' : 'rgba(15, 35, 45, 0.95';
   ctx.fillText(peca.symbol, 0, 1);
   ctx.restore();
}

// ── 🏰 TORRE: IMPACTO SÍSMICO + EXPLOSÃO DE PARTÍCULAS ────────
// [NOVO] Explosão com anel de choque e partículas voando radialmente
export function desenharImpactoTorre(ctx, paraRow, paraCol, TAMANHO_CASA, progresso) {

   // O impacto acontece nos últimos 25% da animação (quando a torre freia bruscamente)
   if (progresso < 0.75) return;

   // t vai de 0 (momento do choque) a 1 (fim da dissipação)
   const t = (progresso - 0.75) / 0.25;

   const x = paraCol * TAMANHO_CASA + TAMANHO_CASA / 2;
   const y = paraRow * TAMANHO_CASA + TAMANHO_CASA / 2;

   // ── 1. [NOVO] ONDA DE CHOQUE DUPLA (Anéis de energia no chão) ──
   ctx.save();
   ctx.globalAlpha = (1 - t) * 0.8;
   ctx.strokeStyle = '#ff3300';
   ctx.lineWidth = 4 * (1 - t);
   ctx.shadowColor = '#ff5500'
   ctx.shadowBlur = 12;

   // Anel primario
   ctx.beginPath();
   ctx.arc(x, y, t * TAMANHO_CASA * 0.7, 0, Math.PI * 2);
   ctx.stroke();

   // Anel secundario
   ctx.lineWidth = 2 * (1 - t);
   ctx.strokeStyle = '#ffcc00';
   ctx.beginPath();
   ctx.arc(x, y, Math.min(t * 1.4, 1) * TAMANHO_CASA * 0.85, 0, Math.PI * 2);
   ctx.stroke();
   ctx.restore();

   // 2. [NOVO] EXPLOSAO DE ESTILHACOS E FAISCAS (12 particulas
   const totalParticulas = 12;
   // Easing: as particulas saem ultrarapidas e vao desacelerando no ar
   const dispersao = (1 - Math.pow(1 - t, 3));

   ctx.save();
   for (let i = 0; i < totalParticulas; i++) {
      // Angulo uniforme com pequena variacao organica
      const angulo = (i / totalParticulas) * Math.PI * 2 + (i % 3) * 0.2;

      // Distância radial que cada partícula percorre (alternando curtas e longas)
      const distanciaMax = TAMANHO_CASA * (0.45 + (i % 4) * 0.15);
      const distanciaAtual = dispersao * distanciaMax;

      // Trajetória X e Y
      const px = x + Math.cos(angulo) * distanciaAtual;
      // Pequena gravidade: conforme t avança, os fragmentos caem um pouco no eixo Y
      const py = y + Math.sin(angulo) * distanciaAtual + (t * t * 14);

      // [NOVO] Partículas bem maiores! 
      // Nascem com 7px ou 6px (quase o dobro do tamanho original) e encolhem até 1px
      const tamanhoBase = 7 - (i % 2); // Gera particulas de 7px e 6px
      const raio = Math.max(1, tamanhoBase * (1 - t));

      //"No Canvas, Math.max(minimo, calculo) serve como limitador inferior para evitar que o raio de um círculo
      // fique negativo ou invisível. Para mudar o tamanho visual de algo que encolhe, alteramos a base da
      //  multiplicação, e não o limitador do Math.max."

      // Cores alternadas: faíscas amarelas, brasas laranjas e fragmentos vermelhos\
      const cores = ['#ffe600', '#ff6600', '#ff1a1a', '#ffffff'];
      const cor = cores[i % cores.length];

      ctx.globalAlpha = (1 - t) * 0.95;
      ctx.fillStyle = cor;
      ctx.shadowColor = cor;
      ctx.shadowBlur = 8;

      ctx.beginPath();
      ctx.arc(px, py, raio, 0, Math.PI * 2);
      ctx.fill();
   }
   ctx.restore();
}

export function desenharAuraTorre(ctx, peca, x, y, angulo, TAMANHO_CASA, progresso) {
   ctx.save();
   ctx.translate(x, y);
   ctx.rotate(angulo);

   const intensidade = 0.5 + Math.sin(progresso * Math.PI) * 0.5;

   ctx.shadowColor = '#ff0000';
   ctx.shadowBlur = TAMANHO_CASA * 0.52 * intensidade;
   ctx.font = `${TAMANHO_CASA * 0.72}px serif`;
   ctx.textAlign = 'center';
   ctx.textBaseLine = 'middle';

   ctx.fillStyle = peca.color === 'white' ? 'rgba(255, 230, 230, 0.95)' : 'rgba(40, 5, 5, 0.95)';
   ctx.fillText(peca.symbol, 0, 1);
   ctx.restore();
}

// ── ♟️ PEÃO: TUFOS DE POEIRA DE MARCHA + SOMBRA ───────────────
// [NOVO] Nuvens de poeira cartoon que se abrem para os lados a cada pisada firme
export function desenharPassosPeao(ctx, TAMANHO_CASA, progresso, x, yChao, elevacaoPasso = 0) {
   // 1. [NOVO] Sombra dinâmica no chão (encolhe quando o peão sobe)
   const escalaSombra = Math.max(0.4, 1 - elevacaoPasso * 1.8);
   ctx.save();
   ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
   ctx.beginPath();
   ctx.ellipse(
      x,
      yChao + TAMANHO_CASA * 0.35,
      TAMANHO_CASA * 0.24 * escalaSombra,
      TAMANHO_CASA * 0.10 * escalaSombra,
      0,
      0,
      Math.PI * 2
   );
   ctx.fill();
   ctx.restore();

   // 2. [NOVO] Nuvens de poeira a cada impacto do pé no chão
  // A poeira surge quando a elevação está próxima de zero (momento do pisão)
  const cicloPisada = (progresso * 4) % 1;
  if (cicloPisada > 0.45) return;

  const t = cicloPisada / 0.45;
  const opacidade = (1 - t) * 0.75;
  const expansaoX = t * 18;
  const raioNuvem = (1 - t * 0.3) * 7;

  ctx.save();
  ctx.fillStyle = `rgba(255, 176, 49, ${opacidade})`;
  // com um contorno sutil em tom ambar/ouro envelhecido:
  ctx.strokeStyle = `rgba(255, 159, 4, ${opacidade * 0.7})`;
  ctx.lineWidth = 1.2; // Levemente mais fino para dar leveza;
  // ctx.strokeStyle = "rgba(255, 159, 4, 0.75)";

  ctx.shadowColor = 'rgba(255, 215, 130, 0.4)';
  ctx.shadowBlur = 4;

  const yPoeira = yChao + TAMANHO_CASA * 0.34;

  // Nuvem esquerda
  ctx.beginPath();
  ctx.arc(x - 8 - expansaoX, yPoeira, raioNuvem, 0, Math.PI * 2);
  ctx.arc(x - 14 - expansaoX, yPoeira - 3, raioNuvem * 0.75, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Nuvem direita
  ctx.beginPath();
  ctx.arc(x + 8 + expansaoX, yPoeira, raioNuvem, 0, Math.PI * 2);
  ctx.arc(x + 14 + expansaoX, yPoeira - 3, raioNuvem * 0.75, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ─────────────────────────────────────────────────────────────
// [NOVO] DISPATCHERS CENTRAIS
// Chamados pelo drawBoard.js antes e depois de desenhar a peça.
// ─
export function desenharEfeitosCamadaFundo(ctx, animacao, TAMANHO_CASA) {
   const { peca, paraRow, paraCol, rastro, progresso, extras } = animacao;
   switch (peca.type) {
      case 'queen':
         desenharDouradoLegal(ctx, rastro, TAMANHO_CASA);
         break;

      case 'bishop':
         desenharFeixeBispo(ctx, animacao, TAMANHO_CASA);
         break;

      case 'rook':
         desenharImpactoTorre(ctx, paraRow, paraCol, TAMANHO_CASA, progresso);
         break;

      case 'pawn':
      //  yChao usa a linha original do tabuleiro (animacao.col e contexto da linha)
      const px = animacao.col * TAMANHO_CASA + TAMANHO_CASA / 2;
      // Calculamos o centro da casa no chão (desfazendo a elevação visual para a sombra ficar no chão)
      const elev = animacao.extras?.elevacaoPasso ?? 0;
      const pyChao = (animacao.row + elev) * TAMANHO_CASA + TAMANHO_CASA / 2;
      desenharPassosPeao(ctx, TAMANHO_CASA, progresso, px, pyChao, elev);
      break;
   }
}

export function desenharEfeitosCamadaSobreposicao(ctx, animacao, TAMANHO_CASA) {
   const { peca, angulo = 0, progresso } = animacao;
   const x = animacao.col * TAMANHO_CASA + TAMANHO_CASA / 2;
   const y = animacao.row * TAMANHO_CASA + TAMANHO_CASA / 2;

   switch (peca.type) {
      case 'bishop':
         desenharAuraBispo(ctx, peca, x, y, angulo, TAMANHO_CASA, progresso);
         break;

      case 'rook':
         desenharAuraTorre(ctx, peca, x, y, angulo, TAMANHO_CASA, progresso);
         break;
   }
}

