// ============================================================
// NEDUC — Mentoria Start
// JavaScript puro + i18n para variantes do português
// ============================================================

// Substitua este endereço pelo link real do checkout da Hotmart.
const PURCHASE_URL = "https://pay.hotmart.com/SEU-LINK-AQUI";

const base = {
  "brand.tagline": "Núcleo de Educação Computacional",
  "nav.program": "Programa",
  "nav.audience": "Para quem",
  "nav.modules": "Módulos",
  "nav.faq": "FAQ",
  "locale.label": "Idioma",

  "hero.eyebrow": "MENTORIA NEDUC • 3 MESES",
  "hero.titleTop": "MENTORIA",
  "hero.subtitle": "Da ideia à execução.",
  "hero.description": "Transforme uma ideia em um projeto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
  "cta.buy": "Quero participar da Mentoria Start",
  "cta.seeProgram": "Ver programa completo",
  "trust.months": "meses de acompanhamento",
  "trust.modules": "módulos práticos",
  "trust.focus": "plano de execução",

  "card.badge": "Jornada de 90 dias",
  "card.title": "Comece com direção.",
  "card.text": "Planeje, valide e execute com acompanhamento, metas e entregas mensais.",
  "card.item1": "Clareza de proposta e objetivo",
  "card.item2": "Estratégia de validação",
  "card.item3": "Plano de ação estruturado",
  "card.item4": "Métricas e próximos passos",

  "program.eyebrow": "DA IDEIA AO MOVIMENTO",
  "program.title": "Uma mentoria criada para tirar projetos do papel",
  "program.text": "A Mentoria Start foi desenhada para quem precisa de método para sair da intenção e chegar à execução. Em três meses, cada etapa avança sobre a anterior para reduzir incertezas e transformar decisões em ações concretas.",

  "features.f1.title": "Clareza",
  "features.f1.text": "Defina o problema, o público, a proposta e o resultado que o projeto precisa entregar.",
  "features.f2.title": "Validação",
  "features.f2.text": "Teste hipóteses antes de investir energia, tempo ou dinheiro na direção errada.",
  "features.f3.title": "Execução",
  "features.f3.text": "Organize prioridades, entregas e indicadores em um plano realista de implementação.",

  "audience.eyebrow": "PARA QUEM É",
  "audience.title": "Para quem tem uma ideia, mas precisa transformar intenção em projeto.",
  "audience.item1": "Profissionais que querem estruturar um novo serviço, produto ou projeto.",
  "audience.item2": "Empreendedores em fase inicial que precisam validar uma ideia.",
  "audience.item3": "Pessoas que começam muitos projetos, mas têm dificuldade para priorizar e executar.",
  "audience.item4": "Profissionais em transição de carreira que precisam organizar um projeto de entrada no mercado.",
  "audience.item5": "Quem busca acompanhamento, método e responsabilidade sobre as entregas.",

  "modules.eyebrow": "EMENTA • 3 MESES",
  "modules.title": "Três módulos. Um projeto em movimento.",
  "modules.intro": "Cada mês possui um objetivo claro, conteúdos essenciais e uma entrega prática.",
  "module.syllabus": "Ementa",
  "module.delivery": "Entrega do mês",

  "m1.month": "MÊS 1",
  "m1.kicker": "MÓDULO 1",
  "m1.title": "Clareza, Posicionamento e Estrutura",
  "m1.goal": "Objetivo: transformar uma ideia ampla em uma proposta clara, coerente e executável.",
  "m1.i1": "Diagnóstico do ponto de partida e definição do objetivo principal.",
  "m1.i2": "Problema, público e contexto: o que resolver e para quem.",
  "m1.i3": "Proposta de valor e diferenciação.",
  "m1.i4": "Mapeamento de competências, recursos e restrições.",
  "m1.i5": "Definição de escopo: o que entra e o que fica de fora.",
  "m1.i6": "Objetivos SMART e critérios de sucesso.",
  "m1.i7": "Construção do mapa inicial do projeto.",
  "m1.delivery": "Mapa de Direção do Projeto",
  "m1.deliveryText": "Documento com problema, público, proposta, escopo, metas e visão da jornada.",

  "m2.month": "MÊS 2",
  "m2.kicker": "MÓDULO 2",
  "m2.title": "Validação, Estratégia e Decisão",
  "m2.goal": "Objetivo: testar as principais hipóteses e tomar decisões com menos achismo.",
  "m2.i1": "Hipóteses críticas do projeto e riscos de execução.",
  "m2.i2": "Pesquisa de referência, benchmarking e análise de alternativas.",
  "m2.i3": "Validação com potenciais utilizadores, clientes ou interessados.",
  "m2.i4": "Definição de MVP, piloto ou primeira versão.",
  "m2.i5": "Priorização com impacto versus esforço.",
  "m2.i6": "Canais de divulgação, aquisição e relacionamento.",
  "m2.i7": "Ajustes da proposta com base em evidências.",
  "m2.delivery": "Plano de Validação e MVP",
  "m2.deliveryText": "Estrutura de testes, hipóteses, critérios de decisão e primeira versão do projeto.",

  "m3.month": "MÊS 3",
  "m3.kicker": "MÓDULO 3",
  "m3.title": "Execução, Métricas e Próximos Passos",
  "m3.goal": "Objetivo: organizar a implementação e estabelecer um ciclo de acompanhamento e evolução.",
  "m3.i1": "Plano de ação em ciclos semanais.",
  "m3.i2": "Definição de prioridades, responsáveis e prazos.",
  "m3.i3": "Organização de tarefas, rotinas e acompanhamento.",
  "m3.i4": "Indicadores essenciais e métricas de progresso.",
  "m3.i5": "Gestão de riscos, bloqueios e mudanças.",
  "m3.i6": "Estratégia de apresentação, lançamento ou entrada no mercado.",
  "m3.i7": "Plano de continuidade para os 90 dias seguintes.",
  "m3.delivery": "Plano de Execução 90+",
  "m3.deliveryText": "Roadmap com prioridades, indicadores, calendário de execução e próximos marcos.",

  "purchase.pre": "Seu projeto não precisa ficar apenas na ideia.",
  "purchase.title": "Comece a sua execução com método.",
  "cta.buyNow": "Garantir minha vaga",
  "purchase.note": "Você será direcionado para a página segura de compra.",

  "result.eyebrow": "RESULTADO ESPERADO",
  "result.title": "Ao final dos três meses, você terá mais do que uma ideia.",
  "result.text": "Você terá uma proposta estruturada, hipóteses testadas, uma primeira versão definida e um plano claro de execução com métricas e próximos passos.",

  "faq.title": "Perguntas frequentes",
  "faq.q1": "Preciso já ter um projeto definido?",
  "faq.a1": "Não. A mentoria também atende quem possui apenas uma ideia inicial e precisa transformá-la em uma proposta mais clara.",
  "faq.q2": "A Mentoria Start serve apenas para negócios?",
  "faq.a2": "Não. O método pode ser aplicado a projetos profissionais, produtos, serviços, iniciativas educacionais, projetos de carreira e outras propostas que precisem sair do papel.",
  "faq.q3": "Qual é a duração?",
  "faq.a3": "A jornada principal foi estruturada em três meses, com um módulo por mês e entregas progressivas.",
  "faq.q4": "Onde faço a inscrição?",
  "faq.a4": "Use qualquer botão de compra desta página. Você será direcionado para o checkout configurado pela NEDUC.",

  "final.eyebrow": "MENTORIA START",
  "final.title": "Da ideia à execução.",
  "final.text": "Três meses para organizar, validar e colocar o seu projeto em movimento.",
  "cta.final": "Quero começar agora",

  "footer.text": "Educação, competência e tecnologia para transformar conhecimento em ação."
};

// Herda o conteúdo-base e sobrescreve apenas termos que precisam de adaptação regional.
const translations = {
  "pt-BR": { ...base },

  "pt-PT": {
    ...base,
    "hero.description": "Transforme uma ideia num projeto estruturado, validado e preparado para avançar com clareza, método e acompanhamento.",
    "cta.buy": "Quero participar na Mentoria Start",
    "audience.item2": "Empreendedores em fase inicial que precisam de validar uma ideia.",
    "m2.goal": "Objetivo: testar as principais hipóteses e tomar decisões com menos suposições.",
    "m2.i3": "Validação com potenciais utilizadores, clientes ou interessados.",
    "purchase.title": "Comece a executar com método.",
    "cta.buyNow": "Garantir a minha vaga",
    "purchase.note": "Será encaminhado para a página segura de compra.",
    "faq.q4": "Onde faço a inscrição?",
    "faq.a4": "Use qualquer botão de compra desta página. Será encaminhado para o checkout configurado pela NEDUC.",
    "cta.final": "Quero começar agora"
  },

  "pt-AO": {
    ...base,
    "hero.description": "Transforme uma ideia num projecto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
    "audience.title": "Para quem tem uma ideia, mas precisa de transformar intenção em projecto.",
    "m1.delivery": "Mapa de Direcção do Projecto",
    "m3.i6": "Estratégia de apresentação, lançamento ou entrada no mercado.",
    "purchase.note": "Será encaminhado para a página segura de compra."
  },

  "pt-MZ": {
    ...base,
    "hero.description": "Transforme uma ideia num projecto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
    "audience.title": "Para quem tem uma ideia, mas precisa de transformar intenção em projecto.",
    "m1.delivery": "Mapa de Direcção do Projecto",
    "purchase.note": "Será encaminhado para a página segura de compra."
  },

  "pt-CV": {
    ...base,
    "hero.description": "Transforme uma ideia num projeto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
    "purchase.note": "Será direcionado para a página segura de compra."
  },

  "pt-GW": {
    ...base,
    "hero.description": "Transforme uma ideia num projeto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
    "purchase.note": "Será direcionado para a página segura de compra."
  },

  "pt-ST": {
    ...base,
    "hero.description": "Transforme uma ideia num projeto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
    "purchase.note": "Será direcionado para a página segura de compra."
  },

  "pt-TL": {
    ...base,
    "hero.description": "Transforme uma ideia num projeto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
    "purchase.note": "Será direcionado para a página segura de compra."
  },

  "pt-GQ": {
    ...base,
    "hero.description": "Transforme uma ideia num projeto estruturado, validado e pronto para avançar com clareza, método e acompanhamento.",
    "purchase.note": "Será direcionado para a página segura de compra."
  }
};

function getPreferredLocale() {
  const saved = localStorage.getItem("neduc-locale");
  if (saved && translations[saved]) return saved;

  const browser = navigator.language || "pt-BR";
  if (translations[browser]) return browser;

  if (browser.startsWith("pt")) {
    if (browser.includes("PT")) return "pt-PT";
    return "pt-BR";
  }

  return "pt-BR";
}

function applyLocale(locale) {
  const dictionary = translations[locale] || translations["pt-BR"];

  document.documentElement.lang = locale;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  const select = document.getElementById("localeSelect");
  if (select) select.value = locale;

  localStorage.setItem("neduc-locale", locale);
}

function setupBuyButtons() {
  document.querySelectorAll(".js-buy").forEach((button) => {
    button.href = PURCHASE_URL;

    button.addEventListener("click", (event) => {
      if (PURCHASE_URL.includes("SEU-LINK-AQUI")) {
        event.preventDefault();
        alert("Configure o link de compra no arquivo app.js, na constante PURCHASE_URL.");
      }
    });
  });
}

function setupReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function setupLocaleSwitcher() {
  const select = document.getElementById("localeSelect");
  if (!select) return;

  select.addEventListener("change", (event) => applyLocale(event.target.value));
}

document.addEventListener("DOMContentLoaded", () => {
  applyLocale(getPreferredLocale());
  setupLocaleSwitcher();
  setupBuyButtons();
  setupReveal();
});
