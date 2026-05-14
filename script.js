const powers = {
  luck: {
    name: "Sorte Infinita",
    ranking: "1º Lugar 🏆",
    image: "assets/sorte-infinita.svg",
    text: "A manipulação passiva da própria realidade. O universo se adapta a seu favor, evitando o tédio e o sofrimento. Você vence batalhas sem lutar e enriquece sem trabalhar. É a defesa e o ataque perfeitos."
  },
  time: {
    name: "Viagem no Tempo",
    ranking: "2º Lugar",
    image: "assets/viagem-no-tempo.svg",
    text: "O poder dos deuses. A capacidade de reescrever a realidade e corrigir falhas o coloca no topo, sendo superado apenas pelos perigos à saúde mental e o risco de apagar a linha do tempo."
  },
  shapeshifter: {
    name: "Metamorfo Infinito",
    ranking: "3º Lugar",
    image: "assets/metamorfo-infinito.svg",
    text: "A versatilidade máxima. Incrivelmente útil no dia a dia, excelente para combate e oferece uma liberdade de vida, forma e identidade sem paralelos."
  },
  mind: {
    name: "Ler e Controlar Mentes",
    ranking: "4º Lugar",
    image: "assets/controlar-mentes.svg",
    text: "Poder avassalador que garante domínio social e vitória em qualquer negociação ou confronto direto. Só não está mais alto pelo impacto psicológico que ler mentes causaria a longo prazo."
  },
  indestructible: {
    name: "Indestrutibilidade Controlada",
    ranking: "5º Lugar",
    image: "assets/indestrutibilidade.svg",
    text: "A defesa suprema. O diferencial de poder escolher o momento do fim tira o peso da imortalidade enlouquecedora. Porém, não oferece muita utilidade prática para o dia a dia."
  },
  invisibility: {
    name: "Invisibilidade",
    ranking: "6º Lugar",
    image: "assets/invisibilidade.svg",
    text: "Excelente para furtividade e espionagem, mas fica atrás dos gigantes da lista. É um poder frágil em combates em grande escala e tem pouca utilidade para construir uma vida épica."
  }
};

const cards = document.querySelectorAll(".power-card");
const overlay = document.querySelector("#modalOverlay");
const modalImage = document.querySelector(".modal-image");
const modalRanking = document.querySelector("#modalRanking");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const closeButtons = document.querySelectorAll(".close-button, .icon-close");

let lastFocusedCard = null;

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
