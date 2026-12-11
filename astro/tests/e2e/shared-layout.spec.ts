import { test, expect } from '@playwright/test';

test('standard pages share clear breadcrumbs, aligned content and footer in both themes', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const prefix of ['', '/en']) {
    for (const path of ['/tools/','/projects/','/ai/','/skills/','/prompts/','/blog/','/resources/','/me/','/topics/','/updates/','/blog/website-seo-geo-basics/','/prompts/ai-natural-communication/']) {
      await page.goto(prefix+path);
      const footer=page.locator('footer.site-footer');
      await expect(footer).toHaveCount(1);
      const geometry=await page.evaluate(()=>{
        const rect=(selector:string)=>document.querySelector(selector)!.getBoundingClientRect();
        return {nav:rect('.site-header').bottom, crumb:rect('.seo-breadcrumbs').top, left:rect('.seo-breadcrumbs').left, main:rect('body > main').left, overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
      });
      expect(geometry.crumb,prefix+path).toBeGreaterThan(geometry.nav+8);
      expect(Math.abs(geometry.left-geometry.main),prefix+path).toBeLessThan(2);
      expect(geometry.overflow,prefix+path).toBeLessThanOrEqual(2);
      for (const theme of ['light','dark']) {
        await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
        const fg=await footer.locator('.footer-note').evaluate(el=>getComputedStyle(el).color);
        const material=await footer.locator(':scope > .lg-glass-overlay').evaluate(el=>({color:getComputedStyle(el).backgroundColor,reflection:getComputedStyle(el).backgroundImage}));
        const bg=material.color;
        expect(material.reflection).toContain('linear-gradient');
        const b=bg.match(/[\d.]+/g)!.map(Number), a=b[3]??1;
        expect(a).toBeLessThanOrEqual(.36);
        expect(a).toBeGreaterThanOrEqual(.32);
        expect(fg).toBe(theme==='dark'?'rgb(255, 255, 255)':'rgb(11, 20, 32)');
      }
    }
  }
});

// Locate a genuine reading/browsing area, never the header or footer.
async function reachDock(page:import('@playwright/test').Page){
  return page.evaluate(async()=>{
    const dock=document.querySelector<HTMLElement>('[data-site-utilities]')!;
    const footer=document.querySelector<HTMLElement>('.site-footer')!;
    const end=footer.getBoundingClientRect().top+window.scrollY-window.innerHeight-30;
    const step=Math.max(80,Math.round(window.innerHeight/5));
    for(let y=Math.ceil(window.innerHeight*.8);y<end;y+=step){
      window.scrollTo({top:y,behavior:'instant'});
      await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
      if(!dock.hidden)return true;
    }
    return false;
  });
}

test('footer reaches the document bottom',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const prefix of ['', '/en']){
    for(const path of ['/','/tools/','/projects/','/blog/','/prompts/','/resources/','/eaf/','/blog/website-seo-geo-basics/']){
      await page.goto(prefix+path);
      const footer=page.locator('footer.site-footer');
      await expect(footer.locator('[data-site-utilities]')).toHaveCount(0);
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
      const gap=await footer.evaluate(el=>document.documentElement.scrollHeight-el.getBoundingClientRect().bottom-window.scrollY);
      expect(Math.abs(gap),prefix+path).toBeLessThanOrEqual(2);
    }
  }
});

test('short pages show the dock and keep it 50px above the footer',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:850});
    await page.goto('/me/');
    await expect(page.locator('html')).toHaveClass(/has-site-dock/);
    await page.addStyleTag({content:`
      body > main{width:min(calc(100% - 48px),1200px)!important;height:120px!important;min-height:0!important;flex:0 0 120px!important;margin:0 auto!important;padding:0!important;overflow:hidden!important}
      body > main *{visibility:hidden!important}
      body > main .site-page-heading{visibility:visible!important}
      .site-footer{margin-top:0!important}
    `});
    await page.evaluate(()=>{window.scrollTo({top:0,behavior:'instant'});window.dispatchEvent(new Event('resize'))});
    await expect(page.locator('.site-page-heading')).toBeVisible();
    const dock=page.locator('[data-site-utilities]');
    await expect(dock).toBeVisible();
    await page.waitForFunction(()=>{
      const root=document.querySelector<HTMLElement>('[data-site-utilities]');
      const footer=document.querySelector<HTMLElement>('.site-footer');
      return !!root&&!!footer&&!root.hidden&&Math.abs(footer.getBoundingClientRect().top-root.getBoundingClientRect().bottom-50)<2;
    });
    const geometry=await page.evaluate(()=>{
      const dock=document.querySelector<HTMLElement>('[data-site-utilities]')!;
      const footer=document.querySelector<HTMLElement>('.site-footer')!;
      const rect=dock.getBoundingClientRect();
      const footerTop=footer.getBoundingClientRect().top;
      const headerBottom=document.querySelector<HTMLElement>('.site-header')!.getBoundingClientRect().bottom;
      return {footerTop,headerBottom,dockBottom:rect.bottom,gap:footerTop-rect.bottom,scrollY:window.scrollY,open:dock.dataset.open,hidden:dock.hidden,center:getComputedStyle(dock).getPropertyValue('--dock-center-y'),available:getComputedStyle(dock).getPropertyValue('--dock-panel-available')};
    });
    expect(geometry.footerTop).toBeLessThan(850);
    expect(Math.abs(geometry.gap-50)).toBeLessThan(2);
    expect(geometry.scrollY).toBe(0);
    expect(geometry.open).toBe(width===1440?'true':'false');
    const panel=dock.locator('.floating-tools-panel');
    if(width===390)await dock.locator('[data-utility-toggle]').click();
    await expect(panel).toBeVisible();
    const panelBox=await panel.boundingBox();
    expect(panelBox!.y).toBeGreaterThanOrEqual(geometry.headerBottom+12);
    expect(panelBox!.y+panelBox!.height).toBeLessThanOrEqual(geometry.footerTop-50);
  }
});

test('non-home pages show the dock immediately when it fits between the header and footer',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const paths=['/me/','/vip/','/skills/','/prompts/','/projects/','/services/','/resources/','/blog/','/en/me/','/en/skills/','/tools/json-formatter/'];
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:850});
    for(const path of paths){
      await page.goto(path);
      const dock=page.locator('[data-site-utilities]');
      await expect(dock,path+' '+width).toBeVisible();
      const geometry=await page.evaluate(()=>{
        const rect=(selector:string)=>document.querySelector<HTMLElement>(selector)!.getBoundingClientRect();
        const trigger=rect('[data-utility-toggle]');
        const headerBottom=rect('.site-header').bottom;
        const footerTop=rect('.site-footer').top;
        return {scrollY,headerBottom,footerTop,safeBottom:Math.min(innerHeight-12,footerTop-50),safeTop:headerBottom+12,trigger,open:document.querySelector<HTMLElement>('[data-site-utilities]')!.dataset.open};
      });
      expect(geometry.scrollY,path+' '+width).toBe(0);
      expect(geometry.trigger.top,path+' '+width).toBeGreaterThanOrEqual(geometry.safeTop-2);
      expect(geometry.trigger.bottom,path+' '+width).toBeLessThanOrEqual(geometry.safeBottom+2);
      if(width===1440){
        expect(geometry.open,path).toBe('true');
        const panel=await dock.locator('.floating-tools-panel').boundingBox();
        expect(panel!.y,path).toBeGreaterThanOrEqual(geometry.safeTop-2);
        expect(panel!.y+panel!.height,path).toBeLessThanOrEqual(geometry.trigger.top-8+2);
      }else{
        expect(geometry.open,path).toBe('false');
        await dock.locator('[data-utility-toggle]').click();
        const panel=await dock.locator('.floating-tools-panel').boundingBox();
        expect(panel!.y,path).toBeGreaterThanOrEqual(geometry.safeTop-2);
        expect(panel!.y+panel!.height,path).toBeLessThanOrEqual(geometry.safeBottom+2);
      }
    }
  }
});

test('desktop dock clears the hero, keeps its position and restores manual preference',async({page})=>{
  await page.setViewportSize({width:1440,height:850});
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const prefix of ['', '/en']){
    await page.goto(prefix+'/');
    const dock=page.locator('[data-site-utilities]'),toggle=dock.locator('[data-utility-toggle]');
    await expect(dock).toBeHidden();
    await page.evaluate(()=>window.scrollTo({top:document.querySelector('.hero-wrap')!.getBoundingClientRect().bottom+window.scrollY-350,behavior:'instant'}));
    await expect(dock).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded','true');
    const geometry=await page.evaluate(()=>{
      const header=document.querySelector<HTMLElement>('.site-header')!;
      const hero=document.querySelector<HTMLElement>('.hero-wrap')!;
      const toggle=document.querySelector<HTMLElement>('[data-utility-toggle]')!;
      const panel=document.querySelector<HTMLElement>('[data-site-utilities] .floating-tools-panel')!;
      return {headerBottom:header.getBoundingClientRect().bottom,heroBottom:hero.getBoundingClientRect().bottom,toggle:toggle.getBoundingClientRect().toJSON(),panel:panel.getBoundingClientRect().toJSON()};
    });
    expect(geometry.panel.y).toBeGreaterThanOrEqual(Math.max(geometry.headerBottom+12,geometry.heroBottom+16)-2);
    expect(Math.abs(geometry.toggle.y+geometry.toggle.height/2-850*2/3)).toBeLessThan(3);
    const panel=dock.locator('.floating-tools-panel');
    expect((await panel.boundingBox())!.width).toBeLessThanOrEqual(50);
    const y=await page.evaluate(()=>window.scrollY);
    await toggle.click();
    await expect(panel).toBeHidden();
    await page.evaluate(()=>window.scrollTo(0,0));
    await expect(dock).toBeHidden();
    await page.evaluate(y=>window.scrollTo(0,y),y);
    await expect(dock).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded','false');
    await toggle.click();
    await expect(panel).toBeVisible();
    await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
    await expect(dock).toHaveAttribute('data-footer-docked','true');
    const dockState=await page.evaluate(()=>{
      const root=document.querySelector<HTMLElement>('[data-site-utilities]')!;
      const footer=document.querySelector<HTMLElement>('.site-footer')!;
      return {hidden:root.hidden,gap:footer.getBoundingClientRect().top-root.getBoundingClientRect().bottom};
    });
    if(!dockState.hidden){
      expect(dockState.gap).toBeGreaterThanOrEqual(49);
      await expect(toggle).toHaveAttribute('aria-expanded','true');
    }
    await page.evaluate(y=>window.scrollTo(0,y),y);
    await expect(dock).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded','true');
    await dock.locator('[data-utility-top]').click();
    await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeLessThanOrEqual(2);
    await expect(dock).toBeHidden();
  }
});

test('mobile dock panel stays below the header and Hero, and above the footer',async({page})=>{
  await page.setViewportSize({width:390,height:850});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const dock=page.locator('[data-site-utilities]');
  await expect(dock).toBeHidden();
  await page.evaluate(()=>window.scrollTo({top:document.querySelector('.hero-wrap')!.getBoundingClientRect().bottom+window.scrollY-350,behavior:'instant'}));
  await expect(dock).toBeVisible();
  const toggle=dock.locator('[data-utility-toggle]');
  await expect(toggle).toHaveAttribute('aria-expanded','false');
  await toggle.click();
  const panel=await dock.locator('.floating-tools-panel').boundingBox();
  const safe=await page.evaluate(()=>({
    top:Math.max(document.querySelector('.site-header')!.getBoundingClientRect().bottom+12,document.querySelector('.hero-wrap')!.getBoundingClientRect().bottom+16),
    bottom:Math.min(innerHeight-12,document.querySelector('.site-footer')!.getBoundingClientRect().top-50)
  }));
  expect(panel!.y).toBeGreaterThanOrEqual(safe.top-2);
  expect(panel!.y+panel!.height).toBeLessThanOrEqual(safe.bottom+2);
});

test('dock follows the content edge on wide screens',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const width of [1920,2560]){
    await page.setViewportSize({width,height:1000});
    for(const path of ['/','/blog/website-seo-geo-basics/']){
      await page.goto(path);
      expect(await reachDock(page),path).toBe(true);
      const gap=await page.evaluate(()=>{
        const content=document.querySelector('body > main#top .hero-wrap .shell, body.site-standard-page > main')!;
        const dock=document.querySelector('[data-site-utilities]')!;
        return dock.getBoundingClientRect().left-content.getBoundingClientRect().right;
      });
      expect(gap,path).toBeGreaterThanOrEqual(14);
      expect(gap,path).toBeLessThanOrEqual(18);
    }
  }
});

test('dock suspends for search and reading focus, but not ordinary page sections',async({page})=>{
  await page.setViewportSize({width:1440,height:850});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/blog/website-seo-geo-basics/');
  const dock=page.locator('[data-site-utilities]');
  await expect(dock).toBeVisible();
  await page.locator('[data-search-open]').click();
  await expect(page.locator('.site-search-dialog')).toBeVisible();
  await expect(dock).toBeHidden();
  await page.locator('[data-search-close]').click();
  await expect(dock).toBeVisible();
  await expect(dock.locator('[data-utility-toggle]')).toHaveAttribute('aria-expanded','true');
  await page.evaluate(()=>window.scrollTo({top:300,behavior:'instant'}));
  await dock.locator('[data-utility="settings"]').click();
  await expect(page.locator('.brt-panel')).toBeVisible();
  await expect(dock).toBeHidden();
  await page.locator('[data-brt="close"]').evaluate((el:HTMLButtonElement)=>el.click());
  await expect(dock).toBeVisible();
  await dock.locator('[data-utility="focus"]').click();
  await expect(dock).toBeHidden();
  const exit=page.locator('[data-brt="exit-focus"]');
  await expect(exit).toBeVisible();
  await exit.click();
  await expect(page.locator('html')).not.toHaveClass(/brt-focus/);
  await page.goto('/');
  for(const id of ['journey','contact']){
    await page.locator('#'+id).scrollIntoViewIfNeeded();
    await expect(dock).toBeVisible();
  }
  await page.goto('/tools/json-formatter/');
  await expect(dock).toBeVisible();
});

test('compact dock does not expand automatically on phones or narrow windows',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const width of [390,1100]){
    await page.setViewportSize({width,height:850});
    await page.goto(width===390?'/':'/en/blog/website-seo-geo-basics/');
    const dock=page.locator('[data-site-utilities]');
    const toggle=dock.locator('[data-utility-toggle]');
    if(width===390){await expect(dock).toBeHidden();expect(await reachDock(page)).toBe(true)}
    else await expect(dock).toBeVisible();
    await expect(dock).toHaveAttribute('data-compact','true');
    await expect(toggle).toHaveAttribute('aria-expanded','false');
    await toggle.click();
    await expect(dock.locator('.floating-tools-panel')).toBeVisible();
    await toggle.click();
    await expect(dock.locator('.floating-tools-panel')).toBeHidden();
    await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
    await expect(page.locator('html')).toHaveClass(/has-site-dock/);
    await expect(dock).toHaveAttribute('data-footer-docked','true');
    const dockState=await page.evaluate(()=>{
      const root=document.querySelector<HTMLElement>('[data-site-utilities]')!;
      const footer=document.querySelector<HTMLElement>('.site-footer')!;
      return {hidden:root.hidden,gap:footer.getBoundingClientRect().top-root.getBoundingClientRect().bottom};
    });
    if(!dockState.hidden){
      expect(dockState.gap).toBeGreaterThanOrEqual(49);
      await expect(toggle).toHaveAttribute('aria-expanded','false');
    }
  }
  // A short desktop viewport has a safe side rail, but must still start compact.
  await page.setViewportSize({width:1440,height:600});
  await page.goto('/blog/website-seo-geo-basics/');
  const dock=page.locator('[data-site-utilities]');
  const toggle=dock.locator('[data-utility-toggle]');
  expect(await reachDock(page)).toBe(true);
  await expect(dock).toHaveAttribute('data-compact','true');
  await expect(toggle).toHaveAttribute('aria-expanded','false');
  await toggle.click();
  await expect(dock.locator('.floating-tools-panel')).toBeVisible();
  await toggle.click();
  await expect(dock.locator('.floating-tools-panel')).toBeHidden();
});

for(const width of [390,1100,1440])test('dock stays visible throughout ordinary content in both scroll directions at '+width+'px',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
    await page.setViewportSize({width,height:850});
    for(const path of ['/blog/website-seo-geo-basics/','/en/prompts/ai-natural-communication/']){
      await page.goto(path);
      const dock=page.locator('[data-site-utilities]');
      const toggle=dock.locator('[data-utility-toggle]');
      await expect(dock).toBeVisible();
      const result=await page.evaluate(async()=>{
        const root=document.querySelector<HTMLElement>('[data-site-utilities]')!;
        const content=document.querySelector<HTMLElement>('.blog-prose,.prompt-article')!;
        const footer=document.querySelector<HTMLElement>('.site-footer')!;
        const start=Math.max(innerHeight*.8,content.getBoundingClientRect().top+scrollY+100);
        const end=Math.min(content.getBoundingClientRect().bottom+scrollY-innerHeight,footer.getBoundingClientRect().top+scrollY-innerHeight-50,start+2400);
        if(end-start<500)throw new Error('Expected a substantial normal reading region');
        const samples=Array.from({length:21},(_,i)=>start+(end-start)*i/20);
        const hiddenAt:number[]=[];
        const settle=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
        window.scrollTo({top:start,behavior:'instant'});
        await settle();
        const initialOpen=root.dataset.open;
        let openChanged=false;
        const changes: boolean[]=[];
        const observer=new MutationObserver(()=>changes.push(root.hidden));
        observer.observe(root,{attributes:true,attributeFilter:['hidden']});
        for(const y of [...samples,...samples.slice().reverse()]){
          window.scrollTo({top:y,behavior:'instant'});
          await settle();
          if(root.hidden)hiddenAt.push(Math.round(y));
          if(root.dataset.open!==initialOpen)openChanged=true;
        }
        observer.disconnect();
        return {hiddenAt,changes,openChanged,initialOpen};
      });
      expect(result.hiddenAt,path+' '+width).toEqual([]);
      expect(result.changes,path+' '+width).toEqual([]);
      expect(result.openChanged).toBe(false);
      expect(result.initialOpen).toBe(width===1440?'true':'false');
      await expect(toggle).toHaveAttribute('aria-expanded',result.initialOpen!);
    }
});
