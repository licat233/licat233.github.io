/* Storyboards: hero L4: separated layers assemble into one foundation.
 * Resources L3: two resource actors travel out from center; links follow.
 * Editorial prose, status, FAQ: deliberately static. No visibility-gated content.
 */
(() => {
  const { gsap, ScrollTrigger, DrawSVGPlugin } = window;
  if (!gsap || !ScrollTrigger || !DrawSVGPlugin) return;
  const root = document.querySelector('.eaf-content');
  if (!root) return;
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
    const hero=root.querySelector('.eaf-hero');
    const stage=root.querySelector('.eaf-resource-stage');
    const top=root.querySelector('#eaf-art-top'), mid=root.querySelector('#eaf-art-mid');
    const tethers=root.querySelector('#eaf-art-tethers');
    const hub=root.querySelector('.eaf-visual-hub');
    const file=root.querySelector('.eaf-visual-file'), knowledge=root.querySelector('.eaf-visual-knowledge');
    const wires=root.querySelectorAll('.eaf-resource-wire');
    if(!hero||!stage||!top||!mid||!tethers||!hub||!file||!knowledge||wires.length!==2)return;
    // Keep the graphic visible: substantial motion, no fade/visibility gate.
    // Upper and middle layers descend towards the stable base as one assembly.
    const heroTl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
      id:'eaf-hero-assembly',trigger:hero.querySelector('.eaf-hero-art'),start:()=>innerWidth<=860?'top 55%':'top 24%',end:()=>innerWidth<=860?'top 20%':'bottom 30%',scrub:true,invalidateOnRefresh:true
    }});
    heroTl.addLabel('assemble',0)
      .to(top,{y:98,duration:1},'assemble')
      .to(mid,{y:43,duration:1},'assemble')
      .to(tethers,{opacity:0,duration:.25},'assemble')
      ;
    // Persistent icons originate centrally and separate into complementary roles.
    // All actual resource descriptions remain ordinary static DOM below.
    gsap.set(wires,{drawSVG:'0%'});
    const resourceTl=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{
      id:'eaf-resource-structure',trigger:stage,start:()=>innerWidth<=860?'top 52%':'top 49%',end:()=>innerWidth<=860?'top 24%':'top 12%',scrub:true,invalidateOnRefresh:true
    }});
    resourceTl.addLabel('separate',0)
      .fromTo(file,{x:80,y:-45,scale:.78,transformOrigin:'50% 50%'},{x:0,y:0,scale:1,duration:1.35},'separate')
      .fromTo(knowledge,{x:-80,y:-45,scale:.78,transformOrigin:'50% 50%'},{x:0,y:0,scale:1,duration:1},'separate')
      .fromTo(hub,{y:34,scale:.86,transformOrigin:'50% 50%'},{y:0,scale:1,duration:.8},'separate')
      .to(wires,{drawSVG:'100%',duration:.6,stagger:.08},'separate+=1.05')
      ;
    return()=>{heroTl.scrollTrigger?.kill();resourceTl.scrollTrigger?.kill();};
  });
  addEventListener('pagehide',()=>mm.revert(),{once:true});
})();
