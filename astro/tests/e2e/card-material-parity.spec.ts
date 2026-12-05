import {test,expect} from '@playwright/test';
test('ordinary cards use the component library optical material in both themes',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const optical=async(selector:string)=>page.locator(selector).first().evaluate(el=>{
    const style=getComputedStyle(el);
    const overlay=getComputedStyle(el.querySelector(':scope > .lg-glass-overlay')!);
    const filter=getComputedStyle(el.querySelector(':scope > .lg-glass-filter')!);
    const rim=getComputedStyle(el.querySelector(':scope > .lg-glass-specular')!);
    return {component:el.classList.contains('licat-card'),background:style.backgroundColor,gradient:overlay.backgroundImage,tint:overlay.backgroundColor,blur:filter.backdropFilter,rim:rim.boxShadow};
  });
  for(const theme of ['light','dark']){
    await page.goto('/en/design-system/');
    await page.evaluate(t=>localStorage.setItem('licat-theme',t),theme);
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    const reference=await optical('#cards .licat-card--regular');
    for(const [url,selectors] of [
      ['/en/',['#projects .project','#skills .skill-card','#prompts .prompt-showcase-card','#blog .home-blog-feature','#blog .home-blog-item','#useful .licat-card']],
      ['/en/projects/',['.site-section-card']],
      ['/en/skills/',['.site-section-card']],
      ['/en/tools/',['.tools-card']],
      ['/en/prompts/',['.prompt-card']],
      ['/en/blog/website-seo-geo-basics/',['.blog-related .licat-card','.blog-adjacent .licat-card']],
      ['/en/resources/',['.rd-collection']]
    ] as const){
      await page.goto(url);
      if(url==='/en/resources/')await page.locator('#rd-collections-button').click();
      for(const selector of selectors){
        await expect(page.locator(selector).first()).toBeVisible();
        expect(await optical(selector),theme+' '+url+' '+selector).toEqual(reference);
      }
    }
  }
});
