/* Shared GSAP recipes. Only pages that use scroll choreography load this module. */
(() => {
  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    document.querySelectorAll('[data-ui-motion]').forEach(scene => {
      const actors = scene.querySelectorAll('[data-motion-actor]');
      const path = scene.querySelector('[data-motion-path]');
      if (!actors.length) return;
      const recipe = scene.dataset.uiMotion;
      const tl = gsap.timeline({paused:true, defaults:{duration:1,ease:'none'}});
      // Direction follows each card's destination. No content fades or random rotations.
      if(recipe === 'assemble') {
        tl.fromTo(actors[0],{x:-34,y:-36},{x:0,y:0},0)
          .fromTo(actors[actors.length-1],{x:34,y:36},{x:0,y:0},0);
      } else if(recipe === 'unfold') {
        tl.fromTo(actors,{rotationY:-55,transformOrigin:'left center',transformPerspective:650},{rotationY:0},0);
      } else if(recipe === 'path' && path) {
        const length=path.getTotalLength();
        tl.fromTo(path,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0},0)
          .fromTo(actors,{x:-24},{x:0},0);
      }
      // Demonstration cards and labels remain readable at every intermediate state.
      const trigger = ScrollTrigger.create({trigger:scene,start:'clamp(top 85%)',end:'clamp(bottom 40%)',scrub:.25,animation:tl});
      scene.dataset.motionReady='true';
      const range=scene.querySelector('[data-motion-range]');
      const replay=scene.querySelector('[data-motion-replay]');
      const reverse=scene.querySelector('[data-motion-reverse]');
      const resume=scene.querySelector('[data-motion-resume]');
      tl.eventCallback('onUpdate',()=>{if(range){range.value=String(Math.round(tl.progress()*100));range.style.setProperty('--ui-range-position',range.value+'%');}});
      const manual=()=>{trigger.disable(false);};
      range?.addEventListener('input',()=>{manual();tl.pause().progress(Number(range.value)/100);});
      replay?.addEventListener('click',()=>{manual();tl.restart();});
      reverse?.addEventListener('click',()=>{manual();tl.reverse();});
      resume?.addEventListener('click',()=>{tl.pause();trigger.enable();ScrollTrigger.refresh();});
    });
  });
})();
