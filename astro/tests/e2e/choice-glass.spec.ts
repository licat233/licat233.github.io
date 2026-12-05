import {test,expect} from '@playwright/test';
test('choice controls preserve a neutral glass lens and a distinct selection mark',async({page})=>{
 test.setTimeout(60000);
 for(const route of ['/design-system/','/en/design-system/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  const radios=page.locator('#forms .licat-choice--radio input'), lens=radios.nth(1).locator('+ .licat-choice-glass'),mark=lens.locator('.licat-choice-mark');
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await page.locator('#forms .licat-choice--radio').first().click();
   const read=()=>lens.evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect(),m=getComputedStyle(e.querySelector('.licat-choice-mark')!);return {rim:s.borderColor,fill:s.backgroundImage,dot:m.backgroundImage,w:r.width,h:r.height,radius:s.borderRadius,shadow:s.boxShadow};});
   await expect(mark).toHaveCSS('opacity','0');const off=await read();
   await page.locator('#forms .licat-choice--radio').nth(1).click();await expect(radios.nth(1)).toBeChecked();await expect(radios.first()).not.toBeChecked();await expect(mark).toHaveCSS('opacity','1');
   const on=await read();expect(on.rim).toBe(off.rim);expect(on.fill).not.toBe(off.fill);expect(on.fill).toContain('linear-gradient');expect(on.dot).toContain('radial-gradient');expect(on.radius).toBe('50%');expect(on.w).toBeCloseTo(off.w,0);expect(on.h).toBeCloseTo(off.h,0);
   await expect(radios.nth(2)).toBeDisabled();await expect(radios.nth(2).locator('+ .licat-choice-glass')).toHaveCSS('opacity','0.62');
   await radios.nth(1).press('ArrowLeft');await expect(radios.first()).toBeChecked();await expect(radios.first().locator('+ .licat-choice-glass')).toHaveCSS('outline-offset','-2px');
   const cb=page.locator('#forms .licat-choice--checkbox input').first();await cb.uncheck();const cbRim=await cb.locator('+ .licat-choice-glass').evaluate(e=>getComputedStyle(e).borderColor);await cb.check();await expect(cb.locator('+ .licat-choice-glass')).toHaveCSS('border-color',cbRim);await expect(cb.locator('+ .licat-choice-glass .licat-choice-mark')).toHaveCSS('opacity','1');
   const sw=page.locator('#forms .licat-switch').first();await sw.check();await expect(sw.locator('+ .licat-choice-glass .licat-choice-mark')).toHaveCSS('transform','matrix(1, 0, 0, 1, 23, 0)');await sw.uncheck();await expect(sw.locator('+ .licat-choice-glass .licat-choice-mark')).toHaveCSS('transform','none');
  }
 }
});

test('switch reverses track and thumb lightness with theme and state',async({page})=>{
 test.setTimeout(60000);
 const lum=(rgb:string)=>{const channels=rgb.match(/[\d.]+/g)!.slice(0,3).map(Number).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;};
 for(const route of ['/design-system/','/en/design-system/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   for(const scope of ['#forms','[data-site-utilities]']){
    const sw=page.locator(scope+' .licat-switch').first(),track=sw.locator('+ .licat-choice-glass'),thumb=track.locator('.licat-choice-mark');
    for(const checked of [false,true]){
     await sw.setChecked(checked);
     const read=()=>track.evaluate(e=>({track:getComputedStyle(e).backgroundColor,thumb:getComputedStyle(e.querySelector('.licat-choice-mark')!).backgroundColor}));
     const lightTrack=(theme==='light')!==checked;
     await expect.poll(async()=>{const r=await read();return lightTrack?lum(r.track)>lum(r.thumb):lum(r.thumb)>lum(r.track)}).toBe(true);
     await expect.poll(async()=>{const r=await read(),a=lum(r.track),b=lum(r.thumb);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}).toBeGreaterThan(3);
     await expect(thumb).toHaveCSS('transform',checked?'matrix(1, 0, 0, 1, 23, 0)':'none');
     await expect.poll(async()=>track.evaluate(e=>getComputedStyle(e,'::before').opacity)).toBe(checked?'0.64':'0.26');
     const optics=await track.evaluate(e=>({fill:getComputedStyle(e).backgroundImage,shadow:getComputedStyle(e).boxShadow,reflection:getComputedStyle(e,'::before').backgroundImage}));
     expect(optics.fill).toContain('radial-gradient');expect(optics.reflection).toContain('radial-gradient');
     if(theme==='dark'&&checked)expect(optics.shadow).toContain('16px');

    }
   }
  }
 }
});
