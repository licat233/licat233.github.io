/* L4 hero: three real glass planes align; the stable base stays in place.
   L3 resources: overlapping optical discs separate into complementary roles.
   All text is static, so no idle visibility gate is necessary. */
(()=>{
 const {gsap,ScrollTrigger}=window;
 if(!gsap||!ScrollTrigger)return;
 const root=document.querySelector('.eaf-content');if(!root)return;
 gsap.registerPlugin(ScrollTrigger);
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const hero=root.querySelector('.eaf-sculpture'),top=root.querySelector('.eaf-plate-top'),mid=root.querySelector('.eaf-plate-middle');
  const stage=root.querySelector('.eaf-lenses'),file=root.querySelector('.eaf-visual-file'),knowledge=root.querySelector('.eaf-visual-knowledge');
  if(!hero||!top||!mid||!stage||!file||!knowledge)return;
  const a=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{id:'eaf-hero-assembly',trigger:hero,start:()=>innerWidth<=860?'top 70%':'top 27%',end:()=>innerWidth<=860?'top 22%':'bottom 36%',scrub:true,invalidateOnRefresh:true}});
  a.fromTo(top,{x:0,y:0,xPercent:0,yPercent:-95,rotation:-4},{xPercent:-7,yPercent:-60,rotation:0,duration:1},0)
   .fromTo(mid,{x:0,y:0,xPercent:15,yPercent:-48,rotation:10},{xPercent:5,yPercent:-36,rotation:-3,duration:1},0);
  const r=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{id:'eaf-resource-structure',trigger:stage,start:'top 75%',end:'top 25%',scrub:true,invalidateOnRefresh:true}});
  r.fromTo(file,{xPercent:43,rotation:-12},{xPercent:0,rotation:0,duration:1},0)
   .fromTo(knowledge,{xPercent:-43,rotation:12},{xPercent:0,rotation:0,duration:1},0);
  return()=>{a.scrollTrigger?.kill();r.scrollTrigger?.kill()};
 });
 addEventListener('pagehide',()=>mm.revert(),{once:true});
})();
