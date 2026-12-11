import { test, expect } from '@playwright/test';

test('standard pages retain visible video and matching poster tint', async ({page}) => {
  await page.goto('/design-system/');
  const layer = page.locator('.site-background-video');
  const video = layer.locator('video');
  await expect(layer).toHaveClass(/is-ready/, {timeout:15000});
  await expect(video).toHaveJSProperty('paused', false);
  await expect(layer).toHaveCSS('opacity','1');
  for (const [theme,alpha] of [['light',0.15],['dark',0.35]] as const) {
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    const {tint,poster}=await layer.evaluate(el=>({tint:getComputedStyle(el,'::before').backgroundColor,poster:getComputedStyle(document.body,'::before').backgroundImage}));
    expect(tint).toMatch(new RegExp('rgba\\(.*,'+' '+alpha+'\\)'));
    expect(poster).toContain(tint);
  }
});

for(const width of [390,1280]){
  test('first paint retains scenery with delayed poster at '+width+'px',async({page})=>{
    await page.setViewportSize({width,height:800});
    await page.emulateMedia({reducedMotion:'reduce',colorScheme:'light'});
    const poster=width<=760?'licat-hero-video-frame-20261205-mobile.webp':'licat-hero-video-frame-20261205.webp';
    let release!:()=>void;
    let requested=false;
    const gate=new Promise<void>(resolve=>{release=resolve});
    await page.route('**/assets/'+poster,async route=>{
      requested=true;
      await gate;
      await route.continue();
    });
    try{
      await page.goto('/blog/',{waitUntil:'domcontentloaded'});
      await expect.poll(()=>requested).toBe(true);
      const preload=await page.evaluate(name=>{
        const link=Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="preload"][as="image"]')).find(el=>el.href.endsWith(name));
        return !!link&&matchMedia(link.media).matches&&link.fetchPriority==='high';
      },poster);
      expect(preload).toBe(true);
      for(const theme of ['light','dark']){
        await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
        const bg=await page.evaluate(()=>getComputedStyle(document.body,'::before').backgroundImage);
        expect(bg).toContain(poster);
        expect(bg).toContain('data:image/jpeg;base64,');
        // Read actual rendered pixels at the outer edge, not just computed CSS.
        await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        const shot=await page.screenshot({timeout:10000});
        const range=await page.evaluate(async data=>{
          const im=new Image();im.src='data:image/png;base64,'+data;await im.decode();
          const c=document.createElement('canvas');c.width=im.width;c.height=im.height;
          const ctx=c.getContext('2d')!;ctx.drawImage(im,0,0);
          const samples=[];
          for(const x of [3,im.width-4])for(let y=160;y<im.height-40;y+=40){
            const d=ctx.getImageData(x,y,1,1).data;
            samples.push((d[0]+d[1]+d[2])/3);
          }
          return Math.max(...samples)-Math.min(...samples);
        },shot.toString('base64'));
        expect(range,theme+' preview must not be a flat color').toBeGreaterThan(15);
      }
      release();
      await page.waitForLoadState('load');
      const entries=await page.evaluate(name=>performance.getEntriesByType('resource').filter(e=>e.name.endsWith(name)).length,poster);
      expect(entries).toBe(1);
    }finally{release()}
  });
}
