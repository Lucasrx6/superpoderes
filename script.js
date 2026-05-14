const powers = {
  luck: {
    name: "Sorte Infinita",
    ranking: "1º Lugar 🏆",
    shortRank: "1º",
    image: "assets/sorte-infinita.svg",
    verdict: "Manipulação passiva da realidade com garantia de bem-estar.",
    text: "Você vence a disputa. Sorte em nível absurdo não é apenas um poder, é a manipulação passiva da própria realidade. O fato de o poder te tirar do tédio se tudo der certo demais corrige a única falha dessa habilidade. Você vence brigas sem lutar, enriquece sem trabalhar e vive feliz.",
    breakdown: [
      ["Dia a dia", "Dinheiro aparece, portas se abrem e o trânsito coopera como se o universo fosse seu assistente pessoal."],
      ["Combate", "A arma inimiga trava, o vilão tropeça e a vitória chega antes da luta começar."],
      ["Sanidade", "O único poder focado em evitar sofrimento, tédio e queda psicológica."],
      ["Impacto", "A probabilidade se dobra a seu favor até no cenário de dominar o mundo."]
    ]
  },
  time: {
    name: "Viagem no Tempo",
    ranking: "2º Lugar",
    shortRank: "2º",
    image: "assets/viagem-no-tempo.svg",
    verdict: "Poder bruto divino, mas perigoso para a mente e a linha do tempo.",
    text: "Apesar de ser terrível para a saúde mental e perigoso de usar, o nível de poder bruto e a capacidade de reescrever a realidade o colocam no topo. É o poder dos deuses.",
    breakdown: [
      ["Dia a dia", "Conserta erros pequenos, mas banalizar o uso pode criar um efeito borboleta catastrófico."],
      ["Combate", "Pode impedir que o inimigo nasça, desde que não seja pego de surpresa antes de agir."],
      ["Sanidade", "Responsabilidade, culpa e realidades alternativas esmagariam qualquer pessoa rápido."],
      ["Impacto", "Alterar a história pode apagar bilhões de pessoas da existência."]
    ]
  },
  shapeshifter: {
    name: "Metamorfo Infinito",
    ranking: "3º Lugar",
    shortRank: "3º",
    image: "assets/metamorfo-infinito.svg",
    verdict: "Versatilidade máxima para viver, lutar e se reinventar.",
    text: "A versatilidade máxima. Ganha o terceiro lugar por ser incrivelmente útil no dia a dia, excelente para combate e oferecer uma liberdade de vida que nenhum outro poder, exceto a sorte, proporciona.",
    breakdown: [
      ["Dia a dia", "Vire um falcão para chegar rápido ou estique o braço para alcançar o impossível."],
      ["Combate", "Pode virar dragão, vírus mortal ou urso blindado, mas ainda sofre se for pego desprevenido."],
      ["Sanidade", "Permite múltiplas vidas, perspectivas e liberdade total de identidade."],
      ["Impacto", "Assumir líderes ou formas biológicas extremas poderia abalar o planeta."]
    ]
  },
  mind: {
    name: "Ler e Controlar Mentes",
    ranking: "4º Lugar",
    shortRank: "4º",
    image: "assets/controlar-mentes.svg",
    verdict: "Domínio social absoluto com custo psicológico pesado.",
    text: "Um poder avassalador que garante domínio social e vitória instantânea em confrontos diretos. Cai para o quarto lugar apenas porque a leitura constante de mentes pode enlouquecer o usuário a longo prazo se não for bem administrada.",
    breakdown: [
      ["Dia a dia", "Entrevistas, vendas, negociações e networking viram jogo ganho."],
      ["Combate", "Controle mental por contato visual funciona como vitória instantânea."],
      ["Sanidade", "Ouvir o que todos realmente pensam pode gerar paranoia e isolamento extremo."],
      ["Impacto", "Governantes, bilionários e generais poderiam ser controlados pelos bastidores."]
    ]
  },
  indestructible: {
    name: "Indestrutibilidade Controlada",
    ranking: "5º Lugar",
    shortRank: "5º",
    image: "assets/indestrutibilidade.svg",
    verdict: "Sobrevivência suprema, criatividade limitada fora do perigo.",
    text: "A cláusula de poder morrer quando quiser salvou esse poder de ser um castigo terrível. É o poder mais seguro para garantir sobrevivência, mas oferece pouca utilidade criativa para melhorar o seu dia a dia quando você não está em perigo.",
    breakdown: [
      ["Dia a dia", "Ser imortal não paga contas nem faz o jantar. Você só não se machuca."],
      ["Combate", "Você é o tanque supremo e pode sobreviver ao fim dos tempos."],
      ["Sanidade", "Escolher quando morrer remove o peso da imortalidade enlouquecedora."],
      ["Impacto", "Uma força imparável, mas ainda presa a impacto local e geográfico."]
    ]
  },
  invisibility: {
    name: "Invisibilidade",
    ranking: "6º Lugar",
    shortRank: "6º",
    image: "assets/invisibilidade.svg",
    verdict: "Clássico e estiloso, mas pequeno perto dos gigantes da lista.",
    text: "É o clássico caso de um poder legal na ficção, mas fraco na prática em comparação com deuses do tempo, metamorfos absolutos e manipuladores de realidade. Funciona muito bem para espionagem, mas perde rápido contra qualquer um dos outros da lista.",
    breakdown: [
      ["Dia a dia", "Ajuda a evitar pessoas e entrar escondido em lugares, mas não constrói uma vida confortável."],
      ["Combate", "Ótimo para furtividade, frágil contra explosões, tiros cegos e ataques em área."],
      ["Sanidade", "Pode incentivar isolamento social e hábitos pouco saudáveis."],
      ["Impacto", "O máximo é espionagem corporativa ou governamental de alto nível."]
    ]
  }
};

const cards = document.querySelectorAll(".power-card");
const overlay = document.querySelector("#modalOverlay");
const modalImage = document.querySelector(".modal-image");
const modalRanking = document.querySelector("#modalRanking");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const modalBreakdown = document.querySelector("#modalBreakdown");
const closeButtons = document.querySelectorAll(".close-button, .icon-close");
const revealTitle = document.querySelector("#revealTitle");
const revealText = document.querySelector("#revealText");
const revealProgress = document.querySelector("#revealProgress");
const replayReveal = document.querySelector("#replayReveal");

let lastFocusedCard = null;
let revealTimers = [];

const revealOrder = ["invisibility", "indestructible", "mind", "shapeshifter", "time", "luck"];

function openModal(powerKey) {
  const power = powers[powerKey];

  if (!power) {
    return;
  }

  lastFocusedCard = document.activeElement;
  modalImage.src = power.image;
  modalImage.alt = `Ilustração de ${power.name}`;
  modalRanking.textContent = power.ranking;
  modalTitle.textContent = power.name;
  modalText.textContent = power.text;
  modalBreakdown.innerHTML = power.breakdown
    .map(([label, detail]) => `<div class="breakdown-item"><strong>${label}:</strong> ${detail}</div>`)
    .join("");

  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".icon-close").focus();
}

function closeModal() {
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedCard) {
    lastFocusedCard.focus();
  }
}

function clearRevealTimers() {
  revealTimers.forEach((timer) => clearTimeout(timer));
  revealTimers = [];
}

function resetCards() {
  cards.forEach((card) => {
    card.classList.remove("is-revealed", "is-spotlight");
    card.querySelector(".rank-seal").textContent = "?";
    card.querySelector(".card-verdict").textContent = "Aguardando veredito...";
  });
}

function revealCard(powerKey, index) {
  const card = document.querySelector(`[data-power="${powerKey}"]`);
  const power = powers[powerKey];

  if (!card || !power) {
    return;
  }

  cards.forEach((item) => item.classList.remove("is-spotlight"));
  card.classList.add("is-revealed", "is-spotlight");
  card.querySelector(".rank-seal").textContent = power.shortRank;
  card.querySelector(".card-verdict").textContent = power.verdict;
  revealTitle.textContent = `${power.ranking}: ${power.name}`;
  revealText.textContent = power.verdict;
  revealProgress.style.width = `${Math.round(((index + 1) / revealOrder.length) * 100)}%`;
}

function startAutoReveal() {
  clearRevealTimers();
  resetCards();
  revealTitle.textContent = "Preparando os desafios...";
  revealText.textContent = "Utilidade, combate, saúde mental e impacto mundial entram na arena antes do ranking final.";
  revealProgress.style.width = "0%";

  revealOrder.forEach((powerKey, index) => {
    const timer = setTimeout(() => revealCard(powerKey, index), 800 + index * 1050);
    revealTimers.push(timer);
  });

  revealTimers.push(setTimeout(() => {
    revealTitle.textContent = "Veredito final: Sorte Infinita domina a arena";
    revealText.textContent = "Pode avisar seus amigos: manipular as probabilidades do universo a seu favor e com garantia de saúde mental não tem concorrência.";
  }, 800 + revealOrder.length * 1050));
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card.dataset.power);
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && overlay.classList.contains("is-open")) {
    closeModal();
  }
});

replayReveal.addEventListener("click", startAutoReveal);

startAutoReveal();
