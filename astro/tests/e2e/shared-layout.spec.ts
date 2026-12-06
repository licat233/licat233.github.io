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

// Footer must end the document; floating controls must not create a trailing row.
test('public footer reaches the document bottom and retains page options', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const prefix of ['', '/en']) {
    for (const path of ['/','/tools/','/projects/','/blog/','/prompts/','/resources/','/eaf/','/blog/website-seo-geo-basics/']) {
      await page.goto(prefix+(path==='/'?'/':path));
      const footer=page.locator('footer.site-footer');
      await expect(footer.locator('[data-site-utilities]')).toHaveCount(0);
      const toolbar=page.locator('body > [data-site-utilities]');
      await expect(toolbar).toBeHidden();
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
      await expect(toolbar).toBeVisible();
      await expect(toolbar.locator('[data-utility-toggle]')).toHaveAttribute('aria-expanded','true');
      await expect(toolbar.locator('[data-utility-background]')).toBeVisible();
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
      const gap=await footer.evaluate(el=>document.documentElement.scrollHeight-el.getBoundingClientRect().bottom-window.scrollY);
      expect(Math.abs(gap),prefix+path).toBeLessThanOrEqual(2);
      await expect(toolbar.locator('[data-utility-top]')).toBeVisible();
      await toolbar.locator('[data-utility-top]').click();
      await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeLessThanOrEqual(2);
      await expect(toolbar).toBeHidden();
    }
  }
});

test('floating toolbar uses a narrow icon rail with accessible tool names',async ({page})=>{
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:850});
    await page.goto('/');
    const root=page.locator('[data-site-utilities]');
    const toggle=root.locator('[data-utility-toggle]');
    await page.emulateMedia({reducedMotion:'reduce'});
    await expect(root).toBeHidden();
    await page.evaluate(()=>window.scrollTo(0,document.querySelector('.hero-wrap')!.getBoundingClientRect().bottom+window.scrollY+1));
    await expect(root).toBeVisible();
    const before=await toggle.boundingBox();
    await expect(toggle).toHaveAttribute('aria-expanded','true');
    const panel=root.locator('.floating-tools-panel');
    await expect(panel).toBeVisible();
    const rect=await panel.boundingBox();
    expect(rect!.width).toBeLessThanOrEqual(50);
    const expanded=await toggle.boundingBox();
    expect(Math.abs(expanded!.y-before!.y)).toBeLessThan(2);
    expect(Math.abs(expanded!.x-before!.x)).toBeLessThan(2);
    expect(Math.abs(expanded!.y+expanded!.height/2-850*2/3)).toBeLessThan(3);
    await expect(root.locator('[data-utility-save]')).toHaveAttribute('aria-label','收藏页面');
    await expect(root.locator('.floating-trigger-close')).toBeVisible();
    await toggle.click();
    await expect(panel).toBeHidden();
    const collapsed=await toggle.boundingBox();
    expect(Math.abs(collapsed!.y-before!.y)).toBeLessThan(2);
    expect(Math.abs(collapsed!.x-before!.x)).toBeLessThan(2);
    await toggle.click();
    await expect(panel).toBeVisible();
  }
});

test('floating toolbar follows the content edge on wide screens',async ({page})=>{
  for(const width of [1920,2560]){
    await page.setViewportSize({width,height:1000});
    for(const path of ['/','/projects/','/blog/website-seo-geo-basics/']){
      await page.goto(path);
      const dock=page.locator('[data-site-utilities]');
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
      await expect(dock).toBeVisible();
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

 test('floating toolbar stays hidden in the hero and near the top, and hides on reverse scroll',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:850});
    for(const path of ['/','/en/','/blog/website-seo-geo-basics/','/en/blog/website-seo-geo-basics/']){
      await page.goto(path);
      const dock=page.locator('[data-site-utilities]');
      await expect(dock).toBeHidden();
      await page.evaluate(()=>window.scrollTo(0,window.innerHeight/4));
      await expect(dock).toBeHidden();
      if(path==='/'||path==='/en/'){
        await page.evaluate(()=>window.scrollTo(0,document.querySelector('.hero-wrap')!.getBoundingClientRect().bottom+window.scrollY-10));
        await expect(dock).toBeHidden();
      }
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
      await expect(dock).toBeVisible();
      await expect(dock.locator('[data-utility-toggle]')).toHaveAttribute('aria-expanded','true');
      await page.evaluate(()=>window.scrollTo(0,0));
      await expect(dock).toBeHidden();
    }
  }
});
