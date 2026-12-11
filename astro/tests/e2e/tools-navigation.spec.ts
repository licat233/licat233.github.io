import {test, expect} from '@playwright/test';

test('online tools are directly discoverable from the main navigation at every screen size', async ({page})=>{
 test.setTimeout(120000);
 for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:900});
  for(const prefix of ['','/en']){
   for(const section of ['/','/resources/','/blog/']){
    await page.goto(prefix+section);
    const pills=page.locator('.site-header .nav-pill');
    await expect(pills.locator('svg.nav-icon')).toHaveCount(7);
    await expect(pills.locator('> span:empty')).toHaveCount(0);
    const link=page.locator('.site-header .nav-pill[href="'+prefix+'/tools/"]');
    await expect(link.locator('svg.nav-icon')).toBeVisible();
    await expect(link).toBeVisible();
    // A narrow navigation strip reveals the active section first.
    // Verify the Tools link can be fully reached by native horizontal scrolling.
    await expect(page.locator('.site-header .nav-links')).toHaveClass(/nav-ready/);
    await link.evaluate(el=>{
      const nav=el.closest<HTMLElement>('.nav-links')!;
      const r=el.getBoundingClientRect(), n=nav.getBoundingClientRect();
      if(r.left<n.left||r.right>n.right)
        nav.scrollTo({left:nav.scrollLeft+r.left-n.left-3,behavior:'instant'});
    });
    await expect.poll(()=>link.evaluate(el=>{
     const r=el.getBoundingClientRect(), nav=el.closest('.nav-links')!.getBoundingClientRect();
     return r.left>=nav.left-1&&r.right<=Math.min(nav.right,innerWidth)+1;
    })).toBe(true);
   }
   await page.goto(prefix+'/');
   await expect(page.locator('.home-section-nav a[href="'+prefix+'/tools/"]')).toBeVisible();
   await page.locator('.site-header .nav-pill[href="'+prefix+'/tools/"]').click();
   await expect(page).toHaveURL(prefix+'/tools/');
   await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href',prefix+'/tools/');
   await page.locator('.tools-card').first().click();
   await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href',prefix+'/tools/');
   await expect(page.locator('.seo-breadcrumbs a[href="'+prefix+'/tools/"]')).toBeVisible();
  }
 }
});
