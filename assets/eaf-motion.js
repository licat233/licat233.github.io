/* L4 hero: three real glass planes align; the stable base stays in place.
   L3 resources: source symbols separate, then logical relationship lines connect.
   All text is static, so no idle visibility gate is necessary. */
(()=>{
 const {gsap,ScrollTrigger,DrawSVGPlugin}=window;
 if(!gsap||!ScrollTrigger)return;
 const root=document.querySelector('.eaf-content');if(!root)return;
 gsap.registerPlugin(ScrollTrigger);
 if(DrawSVGPlugin)gsap.registerPlugin(DrawSVGPlugin);
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const hero=root.querySelector('.eaf-sculpture'),top=root.querySelector('.eaf-plate-top'),mid=root.querySelector('.eaf-plate-middle');
  const stage=root.querySelector('.eaf-architecture-svg'),file=root.querySelector('.eaf-visual-file'),knowledge=root.querySelector('.eaf-visual-knowledge');
  if(!hero||!top||!mid||!stage||!file||!knowledge)return;
  const a=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{id:'eaf-hero-assembly',trigger:hero,start:()=>innerWidth<=860?'top 70%':'top 27%',end:()=>innerWidth<=860?'top 22%':'bottom 36%',scrub:true,invalidateOnRefresh:true}});
  a.fromTo(top,{x:0,y:0,xPercent:0,yPercent:-95,rotation:-4},{xPercent:-7,yPercent:-60,rotation:0,duration:1},0)
   .fromTo(mid,{x:0,y:0,xPercent:15,yPercent:-48,rotation:10},{xPercent:5,yPercent:-36,rotation:-3,duration:1},0);
  const r=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{id:'eaf-resource-structure',trigger:stage,start:'top 75%',end:'top 25%',scrub:true,invalidateOnRefresh:true}});
  r.fromTo(file,{x:36,y:12},{x:0,y:0,duration:.65},0)
   .fromTo(knowledge,{x:-36,y:12},{x:0,y:0,duration:.65},0);
  if(DrawSVGPlugin)r.fromTo(stage.querySelectorAll('.eaf-architecture-branch'),{drawSVG:'0%'},{drawSVG:'100%',duration:.35},.65);
  return()=>{a.scrollTrigger?.kill();r.scrollTrigger?.kill()};
 });
 addEventListener('pagehide',()=>mm.revert(),{once:true});
})();
