/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DE PERSONALIZAÇÃO DO SITE
 * ============================================================================
 * Altere os dados abaixo para personalizar o site com suas informações reais,
 * canais de contato, projetos do portfólio e depoimentos de clientes.
 */
window.SITE_CONFIG = {
  // Identidade do desenvolvedor
  developerName: "Nome do Desenvolvedor",
  developerInitials: "ND",
  developerRole: "Desenvolvedor Web Especialista",
  brandTag: "dev.studio",
  copyrightName: "[Nome do desenvolvedor]",

  // Fotografia profissional ou imagem da seção "Sobre"
  // Substitua pelo caminho da sua foto (ex.: "assets/images/minha-foto.jpg")
  developerPhoto: "assets/images/sobre-workspace.jpg",

  // Canais de contato e redes sociais
  // WhatsApp: apenas números com DDI + DDD (ex.: "5511999999999")
  whatsappNumber: "5500000000000",
  whatsappDefaultMessage:
    "Olá! Visitei seu site e gostaria de solicitar um orçamento para um projeto web.",
  email: "contato@seudominio.com.br",
  instagramUrl: "https://instagram.com/",
  linkedinUrl: "https://linkedin.com/",

  // Link opcional para o botão "Ver todos os projetos" (ex.: Behance, GitHub ou Dribbble)
  // Se vazio (""), abre a janela de solicitação de orçamento.
  portfolioMoreUrl: "",

  // Projetos do portfólio (substitua pelos seus projetos reais)
  projects: [
    {
      title: "[Nome do Projeto 01]",
      category: "Site institucional",
      description:
        "Desenvolvimento de site institucional com identidade visual moderna, navegação intuitiva e estrutura responsiva.",
      image: "", // Ex.: "assets/images/projeto-01.jpg"
      url: "",   // Ex.: "https://cliente01.com.br"
    },
    {
      title: "[Nome do Projeto 02]",
      category: "Landing Page",
      description:
        "Landing page desenvolvida para apresentar uma solução de forma estratégica e direcionar o visitante para a conversão.",
      image: "",
      url: "",
    },
    {
      title: "[Nome do Projeto 03]",
      category: "E-commerce",
      description:
        "Loja virtual com experiência de compra intuitiva, apresentação de produtos e estrutura preparada para vendas online.",
      image: "",
      url: "",
    },
    {
      title: "[Nome do Projeto 04]",
      category: "Projeto personalizado",
      description:
        "Espaço reservado para apresentar uma solução digital sob medida, desenvolvida de acordo com as necessidades específicas do projeto.",
      image: "",
      url: "",
    },
  ],

  // Depoimentos reais de clientes (substitua pelos feedbacks recebidos)
  testimonials: [
    {
      quote:
        "“Espaço reservado para o depoimento real de um cliente sobre a comunicação, a qualidade visual e a entrega do projeto.”",
      name: "[Nome do Cliente 01]",
      role: "[Empresa ou Profissão]",
      initials: "C1",
    },
    {
      quote:
        "“Espaço reservado para o depoimento real de um cliente destacando a experiência de navegação e o impacto para o negócio.”",
      name: "[Nome do Cliente 02]",
      role: "[Empresa ou Profissão]",
      initials: "C2",
    },
    {
      quote:
        "“Espaço reservado para o depoimento real de um cliente sobre o suporte, o prazo de entrega e o profissionalismo do serviço.”",
      name: "[Nome do Cliente 03]",
      role: "[Empresa ou Profissão]",
      initials: "C3",
    },
  ],
};

