(() => {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  const filters = document.querySelector(".filters");
  const cards = [...document.querySelectorAll(".project")];
  const status = document.querySelector("#project-status");

  if (cards.length) {
    filters.hidden = false;
    filters.addEventListener("click", (event) => {
      const selected = event.target.closest("button[data-filter]");
      if (!selected || selected.getAttribute("aria-pressed") === "true") return;
      for (const button of filters.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button === selected));
      }
      const category = selected.dataset.filter;
      let visible = 0;
      for (const card of cards) {
        card.hidden = category !== "todos" && card.dataset.category !== category;
        if (!card.hidden) visible += 1;
      }
      const count = `${visible} ${visible === 1 ? "projeto" : "projetos"}`;
      status.textContent = category === "todos" ? `Mostrando ${count}.` : `${count} em ${selected.textContent.trim()}.`;
    });
  }

  function enableReveals() {
    if (!("IntersectionObserver" in window)) return () => {};
    const pending = [...document.querySelectorAll("[data-reveal]")]
      .filter((element) => element.getBoundingClientRect().top > innerHeight);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal-ready");
        entry.target.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      }
    });
    for (const element of pending) {
      element.classList.add("reveal-pending");
      observer.observe(element);
    }
    // Ao navegar por teclado, o destino recebe foco antes de qualquer revelação visual.
    function showFocused(event) {
      const element = event.target.closest(".reveal-pending");
      if (!element) return;
      element.classList.remove("reveal-pending");
      observer.unobserve(element);
    }
    document.addEventListener("focusin", showFocused);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", showFocused);
      for (const element of pending) element.classList.remove("reveal-pending", "reveal-ready");
    };
  }

  function enablePointer() {
    const cursor = document.querySelector(".cursor");
    const magnet = document.querySelector("[data-magnetic]");
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let bounds;

    // Ajuste .24 para mudar a distância percorrida a cada frame. Em repouso, o loop para.
    function follow() {
      frame = 0;
      const settled = Math.abs(x - targetX) + Math.abs(y - targetY) < .1;
      x = settled ? targetX : x + (targetX - x) * .24;
      y = settled ? targetY : y + (targetY - y) * .24;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!settled) frame = requestAnimationFrame(follow);
    }
    function pointerMoved(event) {
      if (event.pointerType !== "mouse") {
        hideCursor();
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      if (cursor.hidden) {
        x = targetX;
        y = targetY;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursor.hidden = false;
      }
      const element = event.target;
      const project = Boolean(element.closest("[data-cursor-label]"));
      cursor.classList.toggle("is-project", project);
      cursor.classList.toggle("is-link", Boolean(element.closest("a, button")));
      if (project) {
        cursor.style.setProperty("--cursor-label-x", targetX > innerWidth - 140 ? "-129px" : "16px");
        cursor.style.setProperty("--cursor-label-y", targetY > innerHeight - 55 ? "-38px" : "19px");
      }
      if (!frame) frame = requestAnimationFrame(follow);
    }
    function hideCursor() {
      cancelAnimationFrame(frame);
      frame = 0;
      cursor.hidden = true;
    }
    function resetMagnet() {
      bounds = undefined;
      magnet.style.translate = "";
    }
    // Mede a caixa inicial para que o botão não reaja à própria translação.
    magnet.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") bounds = magnet.getBoundingClientRect();
    }, options);
    magnet.addEventListener("pointermove", (event) => {
      if (!bounds || event.pointerType !== "mouse") return;
      const offsetX = (event.clientX - bounds.left - bounds.width / 2) * .15;
      const offsetY = (event.clientY - bounds.top - bounds.height / 2) * .22;
      magnet.style.translate = `${offsetX}px ${offsetY}px`;
    }, options);
    magnet.addEventListener("pointerleave", resetMagnet, options);
    document.addEventListener("pointermove", pointerMoved, options);
    document.addEventListener("pointerover", pointerMoved, options);
    document.documentElement.addEventListener("pointerleave", hideCursor, options);
    window.addEventListener("blur", hideCursor, options);
    document.addEventListener("keydown", hideCursor, options);
    return () => {
      events.abort();
      hideCursor();
      resetMagnet();
    };
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  let libraries;
  function loadMotionLibraries() {
    if (!libraries) {
      // O CDN é opcional. Os scripts locais e os controles já estão disponíveis na página.
      const gsap = loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js")
        .then(() => loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js"));
      const lenis = loadScript("https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js");
      libraries = Promise.allSettled([gsap, lenis]);
    }
    return libraries;
  }

  function enableScrollMotion() {
    const { gsap, ScrollTrigger, Lenis } = window;
    const veils = [];
    let context;
    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        // O grid se desloca 42 px ao longo da saída da hero. A rolagem permanece livre.
        gsap.to(".hero-grid", {
          y: 42,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        for (const section of document.querySelectorAll("[data-surface]")) {
          const veil = document.createElement("span");
          veil.className = "surface-veil";
          veil.setAttribute("aria-hidden", "true");
          section.prepend(veil);
          veils.push(veil);
          // A opacidade entre a borda da tela e 45% da altura faz a transição de cor.
          gsap.fromTo(veil, { opacity: .9 }, {
            opacity: 0,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "top 45%", scrub: true },
          });
        }
      });
    }

    // Lenis suaviza a roda do mouse. Toque, teclado e links de âncora usam a rolagem nativa.
    const lenis = Lenis && mouse.matches ? new Lenis({ autoRaf: true, syncTouch: false }) : null;
    if (lenis && ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
    return () => {
      lenis?.destroy();
      context?.revert();
      for (const veil of veils) veil.remove();
    };
  }

  let removeReveals = () => {};
  let removePointer = () => {};
  let removeScrollMotion = () => {};
  let revision = 0;
  function updateMotion() {
    const current = ++revision;
    removeReveals();
    removePointer();
    removeScrollMotion();
    document.documentElement.classList.remove("hero-enter");
    if (!motion.matches) return;

    removeReveals = enableReveals();
    if (mouse.matches) removePointer = enablePointer();
    function startScrollMotion() {
      if (current !== revision) return;
      loadMotionLibraries().then(() => {
        if (current === revision) removeScrollMotion = enableScrollMotion();
      });
    }
    if ("requestIdleCallback" in window) {
      requestIdleCallback(startScrollMotion, { timeout: 1200 });
    } else {
      setTimeout(startScrollMotion, 250);
    }
  }
  motion.addEventListener("change", updateMotion);
  mouse.addEventListener("change", updateMotion);
  updateMotion();
  if (motion.matches && scrollY < 30 && !location.hash) {
    document.documentElement.classList.add("hero-enter");
  }
})();
