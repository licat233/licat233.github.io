(() => {
  'use strict';
  const story = document.getElementById('story');
  const frame = document.getElementById('stage-frame');
  const monitorIndex = document.getElementById('monitor-phase');
  const monitorName = document.getElementById('monitor-name');
  const fill = document.getElementById('progress-fill');
  const { gsap, ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin } = window;
  if (!story || !frame || !gsap || !ScrollTrigger || !DrawSVGPlugin || !MorphSVGPlugin || !MotionPathPlugin) {
    // The HTML and complete SVG form a readable static fallback when plugins are unavailable.
    document.documentElement.classList.remove('journey-motion-enabled');
    document.documentElement.classList.add('static-story');
    return;
  }
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) {
    gsap.set('#process-line', { drawSVG: '0%' });
    gsap.set('#process-traveler', { scale: 0, transformOrigin: '50% 50%' });
    gsap.set('#morph-core', { morphSVG: '#shape-network' });
    monitorIndex.textContent = '03';
    monitorName.textContent = 'ORCHESTRATE';
    return;
  }

  const responsive = gsap.matchMedia();
  responsive.add({ mobile: '(max-width: 760px)', desktop: '(min-width: 761px)' }, ({ conditions }) => {
  const mobile = conditions.mobile;
  const core = '#node-core', tools = '#node-tools', delivery = '#node-delivery';
  const knowledge = '#node-knowledge', governance = '#node-governance';
  const mesh = gsap.utils.toArray('.mesh-wire');
  const processLine = document.getElementById('process-line');
  const traveler = document.getElementById('process-traveler');

  // Stage 1 is a functioning core. Future nodes emerge out of it, not from opacity 0.
  // The HTML without JS is the fully connected final network, so failure never hides content.
  gsap.set(core, { x: 0, y: 0, scale: 1, svgOrigin: '450 310' });
  gsap.set([tools, delivery, knowledge, governance], {
    x: 0, y: 0, scale: 0, transformOrigin: '50% 50%'
  });
  gsap.set(mesh, { drawSVG: '0%' });
  gsap.set(processLine, { drawSVG: '0%' });
  gsap.set(traveler, { scale: 0, transformOrigin: '50% 50%' });
  gsap.set(fill, { scaleX: 0, transformOrigin: 'left' });

  const updateMonitor = index => {
    // Only informational text state changes; visible chapter text is never hidden.
    const stages = [['01', 'BUILD'], ['02', 'AUTOMATE'], ['03', 'ORCHESTRATE']];
    const [n, label] = stages[index];
    if (monitorIndex.textContent !== n) {
      monitorIndex.textContent = n;
      monitorName.textContent = label;
    }
  };
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    ...(mobile ? { paused: true } : { scrollTrigger: {
      trigger: story,
      start: 'top 45%',
      end: 'bottom 65%',
      scrub: 0.45,
      invalidateOnRefresh: true,
      onUpdate: self => updateMonitor(self.progress < .28 ? 0 : self.progress < .64 ? 1 : 2)
    } })
  });

  // Chapter 1 — foundational system forms from one coherent nucleus.
  tl.addLabel('build', 0);
  tl.fromTo('#node-core .node-primary',
    { drawSVG: '0%' },
    { drawSVG: '100%', duration: .88, ease: 'power1.inOut' }, 'build');
  tl.fromTo('#morph-core', { scale: .72, rotation: -24 },
    { scale: 1, rotation: 0, duration: .82, ease: 'power3.out',
      transformOrigin: '50% 50%' }, 'build');
  tl.to(fill, { scaleX: 1, duration: 3.15, ease: 'none' }, 'build');

  // Chapter 2 — one core grows into a linked automation chain.
  // MotionPath makes the packet follow the same real SVG route as DrawSVG.
  tl.addLabel('automate', 1.0);
  tl.to(core, { x: -220, y: 0, duration: .7 }, 'automate');
  tl.to(tools, { x: 0, y: 0, scale: 1, duration: .72, ease: 'back.out(1.25)' }, 'automate+=.12');
  tl.to(delivery, { x: 220, y: 0, scale: 1, duration: .72, ease: 'back.out(1.25)' }, 'automate+=.22');
  tl.to('#morph-core', { morphSVG: { shape: '#shape-flow', type: 'rotational' },
    duration: .72 }, 'automate+=.1');
  tl.fromTo(processLine, { drawSVG: '0%' },
    { drawSVG: '100%', duration: .78, ease: 'none' }, 'automate+=.35');
  tl.to(traveler, { scale: 1, duration: .2 }, 'automate+=.45');
  tl.fromTo(traveler,
    { motionPath: { path: processLine, align: processLine, alignOrigin: [.5, .5], start: 0, end: 0 } },
    { motionPath: { path: processLine, align: processLine, alignOrigin: [.5, .5], start: 0, end: 1 },
      duration: .75, ease: 'none' }, 'automate+=.47');

  // Chapter 3 — that same linked chain rearranges as an agent network.
  // No fake card entrances: source, tooling, delivery, knowledge and governance
  // move to meaningful spatial roles. The mesh is drawn only after repositioning.
  tl.addLabel('orchestrate', 2.22);
  tl.to(traveler, { scale: 0, duration: .18 }, 'orchestrate');
  tl.to(processLine, { drawSVG: '0%', duration: .28 }, 'orchestrate');
  tl.to(core, { x: 0, y: -155, duration: .80 }, 'orchestrate');
  tl.to(tools, { x: -240, y: 70, duration: .78 }, 'orchestrate+=.04');
  tl.to(delivery, { x: 240, y: 70, duration: .78 }, 'orchestrate+=.04');
  tl.to(knowledge, { x: -100, y: 230, scale: 1,
    duration: .78, ease: 'back.out(1.2)' }, 'orchestrate+=.22');
  tl.to(governance, { x: 100, y: 230, scale: 1,
    duration: .78, ease: 'back.out(1.2)' }, 'orchestrate+=.27');
  tl.to('#morph-core', { morphSVG: { shape: '#shape-network', type: 'rotational' },
    duration: .76 }, 'orchestrate+=.1');
  tl.to(mesh, { drawSVG: '100%', duration: .66, ease: 'power1.inOut',
    stagger: { each: .075 } }, 'orchestrate+=.41');

  // Mobile uses the same SVG timeline. Map actual chapter positions to its
  // completed states instead of stretching desktop percentages over the phone.
  let mobileTrigger;
  const steps = story.querySelector('.journey-story-steps');
  if (mobile) {
    const phases = gsap.utils.toArray('.phase', steps);
    const header = document.querySelector('.site-header');
    const measureHeader = () => {
      const top = Math.ceil(header?.getBoundingClientRect().bottom || 0) + 12;
      story.style.setProperty('--journey-sticky-top', `${top}px`);
    };
    let anchors = [], storyTop = 0, stickyBottom = 0, storyHeight = 0;
    const measure = () => {
      const y = window.scrollY;
      storyTop = story.getBoundingClientRect().top + y;
      storyHeight = story.offsetHeight;
      stickyBottom = parseFloat(getComputedStyle(frame).top) + frame.offsetHeight;
      const gap = parseFloat(getComputedStyle(story).getPropertyValue('--journey-gap'));
      anchors = phases.map(phase => phase.getBoundingClientRect().top + y - stickyBottom - gap);
    };
    const times = [.88, 2.20, tl.duration()];
    const update = self => {
      const y = self.scroll();
      // Complete each diagram exactly when its corresponding chapter aligns below it.
      let time = gsap.utils.mapRange(self.start, anchors[0], 0, times[0], y);
      let index = 0;
      for (let i = 1; i < anchors.length; i++) {
        if (y >= anchors[i - 1]) {
          time = gsap.utils.mapRange(anchors[i - 1], anchors[i], times[i - 1], times[i], y);
          if (y >= (anchors[i - 1] + anchors[i]) / 2) index = i;
        }
      }
      tl.time(gsap.utils.clamp(0, tl.duration(), time));
      updateMonitor(index);
      // Clip only text passing behind the clear sticky glass; no layout change.
      const clip = gsap.utils.clamp(0, storyHeight, y + stickyBottom - storyTop);
      steps.style.clipPath = `inset(${clip}px -16px -16px -16px)`;
    };
    measureHeader();
    measure();
    mobileTrigger = ScrollTrigger.create({
      trigger: story,
      start: 'top 75%',
      end: () => storyTop + storyHeight - stickyBottom,
      onRefreshInit: () => { measureHeader(); measure(); },
      onRefresh: self => { measure(); update(self); },
      onUpdate: update
    });
  }
  ScrollTrigger.refresh();
  window.__gsapJourneyV2 = {
    timeline: tl,
    trigger: mobileTrigger || tl.scrollTrigger,
    stageLabels: ['build', 'automate', 'orchestrate'],
    staticFallback: false,
    destroy() {
      mobileTrigger?.kill();
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.set([core, tools, delivery, knowledge, governance], { clearProps: 'all' });
      gsap.set(mesh, { clearProps: 'all' });
      gsap.set(processLine, { clearProps: 'all' });
      gsap.set(traveler, { clearProps: 'all' });
    }
  };
  return () => {
    story.style.removeProperty('--journey-sticky-top');
    steps.style.removeProperty('clip-path');
  };
  });
})();
