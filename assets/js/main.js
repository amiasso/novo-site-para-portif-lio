(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};

  function buildWhatsappUrl(customMessage) {
    const cleanPhone = String(config.whatsappNumber || "").replace(/\D/g, "");
    const message = customMessage || config.whatsappDefaultMessage || "";
    const encoded = encodeURIComponent(message);
    if (!cleanPhone || cleanPhone === "5500000000000") {
      return "https://wa.me/?text=" + encoded;
    }
    return "https://wa.me/" + cleanPhone + "?text=" + encoded;
  }

  function buildEmailHref(subject, body) {
    const email = config.email || "contato@seudominio.com.br";
    const params = [];
    if (subject) params.push("subject=" + encodeURIComponent(subject));
    if (body) params.push("body=" + encodeURIComponent(body));
    return "mailto:" + email + (params.length ? "?" + params.join("&") : "");
  }

  function applyConfiguration() {
    const year = new Date().getFullYear();
    const displayYear = year >= 2026 ? year : 2026;
    const copyrightOwner = config.copyrightName || config.developerName || "[Nome do desenvolvedor]";

    const textMap = {
      developerName: config.developerName,
      developerInitials: config.developerInitials,
      developerRole: config.developerRole,
      brandTag: config.brandTag,
      copyright: `© ${displayYear} ${copyrightOwner}. Todos os direitos reservados.`,
    };

    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (textMap[key]) {
        el.textContent = textMap[key];
      }
    });

    if (config.developerPhoto) {
      document.querySelectorAll('[data-config-img="developerPhoto"]').forEach((img) => {
        img.src = config.developerPhoto;
        img.alt = `${config.developerName || "Desenvolvedor Web"} — ${config.developerRole || "Portfólio"}`;
      });
    }

    const hrefMap = {
      whatsappUrl: buildWhatsappUrl(),
      emailHref: buildEmailHref("Solicitação de orçamento — Site Profissional"),
      instagramUrl: config.instagramUrl || "https://instagram.com/",
      linkedinUrl: config.linkedinUrl || "https://linkedin.com/",
    };

    document.querySelectorAll("[data-config-href]").forEach((link) => {
      const key = link.getAttribute("data-config-href");
      if (hrefMap[key]) {
        link.setAttribute("href", hrefMap[key]);
      }
    });

    // Atualiza projetos se configurados
    if (Array.isArray(config.projects)) {
      document.querySelectorAll("[data-project-index]").forEach((card) => {
        const idx = Number(card.getAttribute("data-project-index"));
        const project = config.projects[idx];
        if (!project) return;

        const titleEl = card.querySelector(".project-title");
        const categoryEl = card.querySelector(".project-category");
        const descEl = card.querySelector(".project-description");
        const mediaEl = card.querySelector(".project-media");

        if (titleEl && project.title) titleEl.textContent = project.title;
        if (categoryEl && project.category) categoryEl.textContent = project.category;
        if (descEl && project.description) descEl.textContent = project.description;

        if (mediaEl && project.image) {
          const img = document.createElement("img");
          img.src = project.image;
          img.alt = `Prévia do projeto ${project.title}`;
          img.className = "project-real-image";
          img.loading = "lazy";
          mediaEl.innerHTML = "";
          mediaEl.appendChild(img);
        }
      });
    }

    // Atualiza depoimentos se configurados
    if (Array.isArray(config.testimonials)) {
      const testimonialCards = document.querySelectorAll("#testimonials-grid .testimonial-card");
      testimonialCards.forEach((card, idx) => {
        const item = config.testimonials[idx];
        if (!item) return;

        const quoteEl = card.querySelector(".testimonial-quote");
        const nameEl = card.querySelector(".author-name");
        const roleEl = card.querySelector(".author-role");
        const avatarEl = card.querySelector(".author-avatar");

        if (quoteEl && item.quote) quoteEl.textContent = item.quote;
        if (nameEl && item.name) nameEl.textContent = item.name;
        if (roleEl && item.role) roleEl.textContent = item.role;
        if (avatarEl && item.initials) avatarEl.textContent = item.initials;
      });
    }

    // Botão "Ver todos os projetos"
    const allProjectsBtn = document.getElementById("all-projects-btn");
    if (allProjectsBtn && config.portfolioMoreUrl) {
      allProjectsBtn.removeAttribute("data-open-budget");
      allProjectsBtn.setAttribute("href", config.portfolioMoreUrl);
      allProjectsBtn.setAttribute("target", "_blank");
      allProjectsBtn.setAttribute("rel", "noopener noreferrer");
    }
  }

  function setupStickyHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function setupActiveNav() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sectionIds = navLinks
      .map((link) => link.getAttribute("href"))
      .filter((href) => href && href.startsWith("#"));

    const sections = sectionIds
      .map((id) => document.querySelector(id))
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetId = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === targetId);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    const setOpen = (isOpen) => {
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
      );
      menu.hidden = !isOpen;
    };

    toggle.addEventListener("click", () => {
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    menu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupRevealAnimations() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setupModals() {
    const budgetModal = document.getElementById("budget-modal");
    const closeBudgetBtn = document.getElementById("close-budget-modal");
    const budgetForm = document.getElementById("budget-form");
    const serviceSelect = document.getElementById("service-type");
    const feedbackEl = document.getElementById("budget-feedback");
    const sendByEmailBtn = document.getElementById("send-by-email");

    const projectModal = document.getElementById("project-modal");
    const closeProjectBtn = document.getElementById("close-project-modal");
    const projectModalCategory = document.getElementById("project-modal-category");
    const projectModalTitle = document.getElementById("project-modal-title");
    const projectModalPreview = document.getElementById("project-modal-preview");
    const projectModalDesc = document.getElementById("project-modal-desc");
    const projectModalNote = document.getElementById("project-modal-note");
    const projectModalLiveLink = document.getElementById("project-modal-live-link");
    const projectModalCta = document.getElementById("project-modal-cta");

    let lastTrigger = null;

    function openModal(modal, trigger) {
      if (!modal) return;
      lastTrigger = trigger || document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const focusable = modal.querySelector("input, select, textarea, button, a[href]");
      if (focusable) focusable.focus();
    }

    function closeModal(modal) {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    // Gatilhos do modal de orçamento
    document.querySelectorAll("[data-open-budget]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        const presetService = trigger.getAttribute("data-service");
        if (presetService && serviceSelect) {
          serviceSelect.value = presetService;
        }
        if (feedbackEl) {
          feedbackEl.textContent = "";
          feedbackEl.classList.remove("is-error");
        }
        openModal(budgetModal, trigger);
      });
    });

    if (closeBudgetBtn) {
      closeBudgetBtn.addEventListener("click", () => closeModal(budgetModal));
    }

    if (budgetModal) {
      budgetModal.addEventListener("click", (event) => {
        if (event.target === budgetModal) closeModal(budgetModal);
      });
    }

    function validateAndBuildBrief() {
      const name = document.getElementById("client-name").value.trim();
      const company = document.getElementById("client-company").value.trim();
      const service = serviceSelect ? serviceSelect.value : "Projeto Web";
      const brief = document.getElementById("project-brief").value.trim();

      if (!name || !brief) {
        if (feedbackEl) {
          feedbackEl.textContent = "Por favor, informe seu nome e uma breve descrição da sua ideia.";
          feedbackEl.classList.add("is-error");
        }
        return null;
      }

      const companyPart = company ? ` (${company})` : "";
      const message =
        `Olá! Meu nome é ${name}${companyPart}.\n` +
        `Solução de interesse: ${service}.\n` +
        `Sobre o projeto: ${brief}`;

      return { name, service, message };
    }

    if (budgetForm) {
      budgetForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = validateAndBuildBrief();
        if (!data) return;

        if (feedbackEl) {
          feedbackEl.classList.remove("is-error");
          feedbackEl.textContent = "Redirecionando para o WhatsApp com os detalhes do seu projeto...";
        }

        const url = buildWhatsappUrl(data.message);
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }

    if (sendByEmailBtn) {
      sendByEmailBtn.addEventListener("click", () => {
        const data = validateAndBuildBrief();
        if (!data) return;

        if (feedbackEl) {
          feedbackEl.classList.remove("is-error");
          feedbackEl.textContent = "Abrindo seu aplicativo de e-mail com a solicitação preenchida...";
        }

        const href = buildEmailHref(`Orçamento — ${data.service} (${data.name})`, data.message);
        window.location.href = href;
      });
    }

    // Gatilhos do modal de prévia de projeto
    document.querySelectorAll("[data-preview-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-preview-project"));
        const project = (config.projects && config.projects[idx]) || {};
        const card = document.querySelector(`[data-project-index="${idx}"]`);

        if (projectModalCategory) {
          projectModalCategory.textContent = project.category || "PORTFÓLIO";
        }
        if (projectModalTitle) {
          projectModalTitle.textContent = project.title || `Projeto 0${idx + 1}`;
        }
        if (projectModalDesc) {
          projectModalDesc.textContent = project.description || "";
        }

        if (projectModalPreview && card) {
          projectModalPreview.innerHTML = "";
          if (project.image) {
            const img = document.createElement("img");
            img.src = project.image;
            img.alt = project.title || "Prévia do projeto";
            projectModalPreview.appendChild(img);
          } else {
            const mockup = card.querySelector(".project-mockup");
            if (mockup) {
              projectModalPreview.appendChild(mockup.cloneNode(true));
            }
          }
        }

        if (projectModalLiveLink && projectModalNote) {
          if (project.url) {
            projectModalLiveLink.href = project.url;
            projectModalLiveLink.hidden = false;
            projectModalNote.hidden = true;
          } else {
            projectModalLiveLink.hidden = true;
            projectModalNote.hidden = false;
          }
        }

        if (projectModalCta) {
          const mapService = {
            "Site institucional": "Site Institucional",
            "Landing Page": "Landing Page",
            "E-commerce": "E-commerce",
            "Projeto personalizado": "Desenvolvimento Personalizado",
          };
          projectModalCta.setAttribute(
            "data-modal-service",
            mapService[project.category] || "Site Institucional"
          );
        }

        openModal(projectModal, btn);
      });
    });

    if (projectModalCta) {
      projectModalCta.addEventListener("click", () => {
        const targetService = projectModalCta.getAttribute("data-modal-service");
        closeModal(projectModal);
        if (targetService && serviceSelect) {
          serviceSelect.value = targetService;
        }
        openModal(budgetModal);
      });
    }

    if (closeProjectBtn) {
      closeProjectBtn.addEventListener("click", () => closeModal(projectModal));
    }

    if (projectModal) {
      projectModal.addEventListener("click", (event) => {
        if (event.target === projectModal) closeModal(projectModal);
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal(budgetModal);
        closeModal(projectModal);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyConfiguration();
    setupStickyHeader();
    setupActiveNav();
    setupMobileMenu();
    setupRevealAnimations();
    setupModals();
  });
})();

