const WHATSAPP_AJUDAI = "5531992868653";

const SERVICOS = [
  {
    id: "psicologia",
    categoria: "saude",
    etiqueta: "Saúde e Bem-estar",
    titulo: "Psicologia",
    descricao: "Atendimento e acolhimento psicológico para cuidar da saúde emocional.",
    mensagem: "Olá! Gostaria de agendar atendimento de Psicologia no Projeto Ajudai."
  },
  {
    id: "pilates",
    categoria: "saude",
    etiqueta: "Saúde e Bem-estar",
    titulo: "Pilates e Fisioterapia",
    descricao: "Atividades para mobilidade, fortalecimento do corpo e recuperação física.",
    mensagem: "Olá! Quero saber sobre horários de Pilates e Fisioterapia no Projeto Ajudai."
  },
  {
    id: "saude-complementar",
    categoria: "saude",
    etiqueta: "Saúde e Bem-estar",
    titulo: "Cuidados de Saúde",
    descricao: "Atendimentos como fonoaudiologia, podologia, massoterapia e exames de vista.",
    mensagem: "Olá! Gostaria de informações sobre os atendimentos de saúde disponíveis no Projeto Ajudai."
  },
  {
    id: "advocacia",
    categoria: "direitos",
    etiqueta: "Direitos e Apoio",
    titulo: "Orientação Jurídica",
    descricao: "Apoio e orientação advocatícia para dúvidas e demandas da comunidade.",
    mensagem: "Olá! Preciso agendar uma orientação jurídica no Projeto Ajudai."
  },
  {
    id: "musica",
    categoria: "cursos",
    etiqueta: "Cursos e Cultura",
    titulo: "Aulas de Música",
    descricao: "Atividades musicais que incentivam a cultura e revelam novos talentos.",
    mensagem: "Olá! Quero informações sobre as aulas de Música no Projeto Ajudai."
  },
  {
    id: "cursos-tech",
    categoria: "cursos",
    etiqueta: "Cursos e Cultura",
    titulo: "Informática, IA e Libras",
    descricao: "Cursos e oficinas práticas de tecnologia, inclusão e capacitação.",
    mensagem: "Olá! Gostaria de saber sobre turmas abertas de Informática, IA e Libras no Projeto Ajudai."
  },
  {
    id: "emprego",
    categoria: "emprego",
    etiqueta: "Emprego",
    titulo: "Vagas de Emprego",
    descricao: "Divulgação de oportunidades de trabalho e apoio para recolocação profissional.",
    mensagem: "Olá! Gostaria de receber informações sobre vagas de emprego do Projeto Ajudai."
  }
];

let servicoSelecionado = null;

function renderServicos(filtro = "todos") {
  const grid = document.getElementById("servicos-grid");
  if (!grid) return;

  const lista =
    filtro === "todos"
      ? SERVICOS
      : SERVICOS.filter((item) => item.categoria === filtro);

  grid.innerHTML = "";

  lista.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "servico-card";
    if (servicoSelecionado && servicoSelecionado.id === item.id) {
      btn.classList.add("selecionado");
    }

    btn.innerHTML = `
      <span class="servico-tag">${item.etiqueta}</span>
      <h3>${item.titulo}</h3>
      <p>${item.descricao}</p>
      <span class="servico-acao">Selecionar para agendar →</span>
    `;

    btn.addEventListener("click", () => selecionarServico(item));
    grid.appendChild(btn);
  });
}

function selecionarServico(item) {
  servicoSelecionado = item;

  const preview = document.getElementById("whats-preview");
  const cta = document.getElementById("whats-cta");
  const box = document.getElementById("whats-box");

  if (preview) preview.textContent = `"${item.mensagem}"`;
  if (cta) {
    cta.href = `https://wa.me/${WHATSAPP_AJUDAI}?text=${encodeURIComponent(item.mensagem)}`;
    cta.textContent = `Agendar ${item.titulo} no WhatsApp`;
  }

  const filtroAtivo =
    document.querySelector(".filtro-btn.ativo")?.dataset.categoria || "todos";
  renderServicos(filtroAtivo);

  if (window.innerWidth <= 768 && box) {
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderServicos();

  document.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filtro-btn")
        .forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");
      renderServicos(btn.dataset.categoria);
    });
  });

  const menuBtn = document.getElementById("ajudai-menu-btn");
  const nav = document.getElementById("ajudai-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const aberto = nav.classList.toggle("aberto");
      menuBtn.setAttribute("aria-expanded", String(aberto));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("aberto");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
});