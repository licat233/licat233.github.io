/* Site-wide navigation and theme state — no page-specific content logic. */
(() => {
  "use strict";
  const root = document.documentElement;
  const nav = document.querySelector(".site-header .nav-links");
  const pills = Array.from(nav?.querySelectorAll(".nav-pill") || []);
  const toggle = document.querySelector(".site-header .theme-toggle");
  if (!nav || !pills.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const persistedTheme = () => {
    try {
      const t = localStorage.getItem("licat-theme");
      return t === "light" || t === "dark" ? t : null;
    } catch (_) { return null; }
  };
  const updateThemeToggle = () => {
    if (!toggle) return;
    const dark = root.dataset.theme === "dark";
    const zh = root.lang.toLowerCase().startsWith("zh");
    const label = zh ? (dark ? "切换到昼间模式" : "切换到夜间模式")
      : (dark ? "Switch to light mode" : "Switch to dark mode");
    toggle.setAttribute("aria-label", zh ? "夜间模式" : "Dark mode");
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.dataset.tooltip = label;
  };
  const applyTheme = (theme, persist = false, animate = false) => {
    const update = () => {
      root.dataset.theme = theme;
      root.style.colorScheme = theme;
      document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
        meta.content = theme === "dark" ? "#101416" : "#f2f7fa";
      });
      if (persist) {
        try { localStorage.setItem("licat-theme", theme); } catch (_) {}
      }
      updateThemeToggle();
    };
    if (animate && !reducedMotion.matches && document.startViewTransition) {
      document.startViewTransition(update);
    } else {
      update();
    }
    if (animate && window.gsap && toggle && !reducedMotion.matches) {
      window.gsap.fromTo(toggle.querySelector(".theme-toggle-track"),
        { rotation: -24, scale: 0.82 },
        { rotation: 0, scale: 1, duration: .48, ease: "back.out(1.8)" });
    }
  };
  updateThemeToggle();
  toggle?.addEventListener("click", () =>
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true, true));
  const followSystem = event => {
    if (!persistedTheme()) applyTheme(event.matches ? "dark" : "light", false, true);
  };
  if (systemTheme.addEventListener) systemTheme.addEventListener("change", followSystem);
  else if (systemTheme.addListener) systemTheme.addListener(followSystem);

  // AI is a primary category with two child pages. The disclosure stays
  // outside the horizontally clipped layout (four primary links now fit).
  const aiGroup = nav.querySelector('[data-nav-group="ai"]');
  const aiTrigger = aiGroup?.querySelector('.nav-submenu-trigger');
  const aiSubnav = aiGroup?.querySelector('.ai-subnav');
  if (aiGroup && aiTrigger && aiSubnav) {
    const narrow = () => matchMedia('(max-width: 760px)').matches;
    const positionAi = () => {
      const r=aiTrigger.getBoundingClientRect();
      aiSubnav.style.left=Math.max(8,Math.min(r.left,innerWidth-aiSubnav.offsetWidth-8))+'px';
      aiSubnav.style.top=(nav.getBoundingClientRect().bottom+4)+'px';
    };
    const openAi = () => {
      aiSubnav.hidden = false;
      if(narrow() && typeof aiSubnav.showPopover==='function'){
        aiSubnav.setAttribute('popover','manual');
        aiSubnav.showPopover();positionAi();
      }
      aiTrigger.setAttribute('aria-expanded', 'true');
    };
    const closeAi = () => {
      if(aiSubnav.matches(':popover-open'))aiSubnav.hidePopover();
      aiSubnav.removeAttribute('popover');aiSubnav.style.removeProperty('left');aiSubnav.style.removeProperty('top');
      aiSubnav.hidden = true;
      aiTrigger.setAttribute('aria-expanded', 'false');
    };
    const hoverPointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
    aiTrigger.addEventListener('click', () => {
      if (hoverPointer && !narrow()) openAi();
      else if (aiSubnav.hidden) openAi();
      else closeAi();
    });
    aiGroup.addEventListener('focusout', event => {
      if (event.relatedTarget && !aiGroup.contains(event.relatedTarget)) closeAi();
    });
    if (hoverPointer) {
      aiGroup.addEventListener('mouseenter', () => {if(!narrow())openAi()});
      aiGroup.addEventListener('mouseleave', () => {if(!narrow())closeAi()});
    }
    document.addEventListener('pointerdown', event => {
      if (!aiGroup.contains(event.target)) closeAi();
    });
    window.addEventListener('resize',closeAi);
    nav.addEventListener('scroll',()=>{if(!aiSubnav.hidden&&narrow())positionAi()},{passive:true});
    document.addEventListener('keydown', event => {
      if (event.defaultPrevented || event.key !== 'Escape' || aiSubnav.hidden) return;
      closeAi();
      aiTrigger.focus();
    });
  }

  const getNavTarget = pill => {
    const id = pill?.dataset.navTarget;
    return id === "top" ? document.querySelector(".hero-wrap") : (id ? document.getElementById(id) : null);
  };
  // The AI tab is one visual pill with two semantic controls (link + chevron).
  // Keep aria-current on the link, but move the glass selection to the GROUP.
  const pillSurface = pill => pill.closest('[data-nav-group="ai"]') || pill;
  const moveNavIndicator = (pill, options = {}) => {
    if (!pill) return;
    const surface = pillSurface(pill);

    // Read every geometry value before changing classes or inline styles.
    // This avoids forcing layout between the indicator writes and centering.
    const navRect = nav.getBoundingClientRect();
    const surfaceRect = surface.getBoundingClientRect();
    const indicatorX = surfaceRect.left - navRect.left + nav.scrollLeft;
    const indicatorWidth = surface.offsetWidth;
    const shouldCenter = options.center && !matchMedia("(max-width: 760px)").matches && nav.scrollWidth > nav.clientWidth + 2;
    const centerLeft = shouldCenter
      ? Math.max(0, indicatorX - (nav.clientWidth - indicatorWidth) / 2)
      : null;

    if (options.instant) nav.classList.add("nav-instant");
    nav.style.setProperty("--nav-indicator-x", indicatorX + "px");
    nav.style.setProperty("--nav-indicator-w", indicatorWidth + "px");
    nav.classList.add("nav-ready");
    if (shouldCenter) {
      nav.scrollTo({
        left: centerLeft,
        behavior: !options.instant && !reducedMotion.matches ? "smooth" : "auto"
      });
    }
    if (options.instant) requestAnimationFrame(() => requestAnimationFrame(() =>
      nav.classList.remove("nav-instant")));
  };
  const setActiveNav = (pill, options = {}) => {
    if (!pill) return;
    pills.forEach(item => {
      const active = item === pill;
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", item.dataset.navSectionCurrent || "page");
      else item.removeAttribute("aria-current");
    });
    moveNavIndicator(pill, options);
  };
  pills.forEach(pill => {
    pill.addEventListener("click", event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey ||
          event.shiftKey || event.button !== 0) return;
      const target = getNavTarget(pill);
      if (!target) return;
      event.preventDefault();
      setActiveNav(pill, { center: true });
      if (pill.dataset.navTarget === "top") {
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
      } else {
        target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
      }
      const hash = pill.getAttribute("href");
      if (hash && window.history.replaceState) history.replaceState(null, "", hash);
    });
  });
  const activeAtLoad = () => {
    const hashId = decodeURIComponent(location.hash.slice(1));
    return (hashId && pills.find(pill => pill.dataset.navTarget === hashId)) ||
      pills.find(pill => pill.classList.contains("active")) || pills[0];
  };
  requestAnimationFrame(() => setActiveNav(activeAtLoad(), { instant: true, center: true }));
  let resizeFrame = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => moveNavIndicator(
      pills.find(pill => pill.classList.contains("active")) || pills[0],
      { instant: true }));
  });
  window.addEventListener("hashchange", () => {
    const pill = pills.find(item => item.dataset.navTarget === decodeURIComponent(location.hash.slice(1)));
    if (pill) setActiveNav(pill, { center: true });
  });
  window.LicatSiteNav = {
    navPills: pills,
    getNavTarget,
    setActiveNav,
    moveNavIndicator
  };
})();
