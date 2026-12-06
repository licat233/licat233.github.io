import {test,expect} from '@playwright/test';
test('copy for AI shares localized content-specific instructions from both entry points',async({page,context})=>{
  await page.setViewportSize({width:1440,height:850});
  await page.emulateMedia({reducedMotion:'reduce'});
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  for(const prefix of ['', '/en']){
    for(const [path,source] of [
      ['/blog/customer-centric-product-marketing/','.md'],
      ['/skills/design-liquid-glass-ui/','SKILL.md'],
      ['/prompts/ai-natural-communication/','.md'],
    ]){
      await page.goto(prefix+path);
      const button=page.locator('[data-copy-for-ai]');
      await expect(button).toBeVisible();
      await expect(button).toHaveText(prefix?'Copy for AI':'复制给 AI');
      const prompt=await button.getAttribute('data-copy-for-ai');
      expect(prompt).toContain('https://licat.xyz'+prefix+path);
      expect(prompt).toContain(source);
      expect(prompt).toContain(prefix?'subsequent':'后续');
      await button.click();
      await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toBe(prompt);
      const dock=page.locator('[data-site-utilities] [data-utility="ai"]');
      const available=await page.evaluate(async()=>{
        const root=document.querySelector<HTMLElement>('[data-site-utilities]')!;
        const end=document.querySelector('.site-footer')!.getBoundingClientRect().top+window.scrollY-window.innerHeight-30;
        for(let y=Math.ceil(window.innerHeight*.8);y<end;y+=150){
          window.scrollTo({top:y,behavior:'instant'});
          await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
          if(!root.hidden)return true;
        }
        return false;
      });
      // Short pages can legitimately have no dock; the inline button is always available.
      if(available){
        await expect(dock).toBeVisible();
        await dock.click();
        await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toBe(prompt);
      }
    }
    await page.goto(prefix+'/tools/');
    await expect(page.locator('[data-site-utilities] [data-utility="ai"]')).toBeHidden();
  }
});
