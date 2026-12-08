const { chromium, firefox, webkit } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const output=path.resolve(process.env.QA_OUTPUT || '/tmp/ribeiro-v04-evidence');fs.mkdirSync(output,{recursive:true});
const launchOptions={chromium:{...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']},firefox:{},webkit:{}};
const widths=[360,390,768,1366,1920];
const previous=process.argv.includes('--resume') && fs.existsSync(path.join(output,'validation.json')) ? JSON.parse(fs.readFileSync(path.join(output,'validation.json'),'utf8')) : {matrix:[]};
const report={date:new Date().toISOString(),url:'http://127.0.0.1:4173/',matrix:previous.matrix,checks:[],limitations:['Touch is browser emulation; physical Android/iOS homologation is pending.','Local development measurements do not certify production network latency.'],browserFallback:'Connected Edge could not reach localhost:4173 (ERR_CONNECTION_REFUSED). Local Playwright used for the requested three-engine validation.'};
const check=(name,data=true)=>{report.checks.push({name,pass:true,data});};
async function at(page,selector){await page.locator(selector).evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));await page.waitForTimeout(100)}
async function overflow(page){return page.evaluate(()=>({viewport:innerWidth,page:document.documentElement.scrollWidth,body:document.body.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth+1}));}
(async()=>{const server=await require('./server.cjs')();try{
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
 let browser=await type.launch(launchOptions[name]);
 try{for(const width of widths){
 if(report.matrix.some(row=>row.browser===name&&row.width===width&&row.pass))continue;
  const context=await browser.newContext({viewport:{width,height:width<600?844:900},hasTouch:width<600,reducedMotion:'no-preference'});
  await context.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4173/')?route.continue():route.abort());
  const page=await context.newPage(),errors=[],badResponses=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)badResponses.push({url:r.url(),status:r.status()})});
  await page.addInitScript(()=>{window.__outbound=[];window.open=(url,target,features)=>{window.__outbound.push({url,target,features});return null;}});
  await page.goto(report.url);await page.waitForTimeout(1100);
  assert.match(await page.title(),/Ribeiro Construções/);assert.equal(await page.locator('.cat').count(),8);assert.equal(await page.locator('.gallery-grid img').count(),27);
  let samples=[await overflow(page)];
  for(const section of ['#autoridade','#departamentos',...await page.locator('.cat').evaluateAll(xs=>xs.map(x=>'#'+x.id)),'#historia','#orcamento','#loja']){await at(page,section);samples.push(await overflow(page));}
  assert(!samples.some(s=>s.overflow),name+' '+width+' overflow: '+JSON.stringify(samples));
  // Search matches accents/case, exposes an empty state, and restores the full catalogue.
  for(const [query,count] of [['CIMENTO',1],['eletrica',1],['hidraulica',1],['não existe xyz',0],['',8]]){await page.locator('#search').fill(query);assert.equal(await page.locator('.cat:visible').count(),count);assert.equal(await page.locator('#empty').isVisible(),count===0)}
  // Every retained department adds its real label without duplicating it.
  const names=await page.locator('.cat').evaluateAll(xs=>xs.map(x=>x.dataset.name));
  for(const dep of names){await page.getByRole('button',{name:'Consultar produtos de '+dep,exact:true}).click();assert.equal(await page.locator('#items').evaluate(el=>el===document.activeElement),true)}
  await page.getByRole('button',{name:'Consultar produtos de Construção',exact:true}).click();
  const lines=await page.locator('#items').inputValue();names.forEach(dep=>assert.equal(lines.split('Departamento: '+dep).length-1,1));
  await page.locator('#bairro').fill('Teste local');await page.locator('#quoteform button').click();
  const sent=await page.evaluate(()=>window.__outbound);assert.equal(sent.length,1);const url=new URL(sent[0].url);assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,'/5519995758798');assert(url.searchParams.get('text').includes('Bairro/região: Teste local'));assert.equal(sent[0].features,'noopener,noreferrer');
  await page.locator('#items').fill('');await page.locator('#quoteform button').click();assert.equal(await page.evaluate(()=>window.__outbound.length),1);
  // Native expansion and modal keyboard round-trip, for every existing gallery.
  for(let i=0;i<8;i++){
   const group=page.locator('.gallery-group').nth(i),summary=group.locator('summary');await summary.focus();await summary.press('Enter');assert.equal(await group.getAttribute('open'),'');
   const links=group.locator('.gallery-grid a');await links.first().focus();await links.first().press('Enter');assert(await page.locator('#imageDialog').evaluate(el=>el.open));
   const src=await page.locator('#imageDialog>img').getAttribute('src');if(await links.count()>1){await page.keyboard.press('ArrowRight');assert.notEqual(await page.locator('#imageDialog>img').getAttribute('src'),src)}
   await page.keyboard.press('Escape');assert.equal(await page.locator('#imageDialog').evaluate(el=>el.open),false);assert.equal(await links.first().evaluate(el=>el===document.activeElement),true);
   samples.push(await overflow(page));
  }
  // All images referenced by HTML and both scripts/style return successfully.
  const refs=await page.locator('[src],link[href]').evaluateAll(xs=>[...new Set(xs.map(x=>x.getAttribute('src')||x.getAttribute('href')).filter(x=>x&&!x.startsWith('#')))]);
  for(const ref of refs){const response=await page.request.get(new URL(ref,report.url).href);assert.equal(response.status(),200,ref)}
  assert.equal((await overflow(page)).overflow,false);
  await page.locator('#strategy').click();assert(await page.locator('#strategyDialog').evaluate(el=>el.open));await page.keyboard.press('Escape');
  assert.deepEqual(errors,[]);assert.deepEqual(badResponses,[]);
  report.matrix.push({browser:name,version:browser.version(),width,height:width<600?844:900,pass:true,overflowSamples:samples.length,consoleErrors:errors.length,brokenResponses:badResponses.length,flows:['search accents/case/empty','8 department quote + deduplication','WhatsApp URL intercepted, no external request','required field validation','8 native details + 8 lightbox keyboard/focus round-trips','all local references 200','strategy dialog']});
  console.log('PASS',name,width);await context.close();
 }
 // Targeted checks, once per engine.
 const context=await browser.newContext({viewport:{width:1366,height:900}}),page=await context.newPage();await page.goto(report.url);await page.waitForTimeout(1100);
 await page.keyboard.press('Tab');assert.equal(await page.locator('.skip').evaluate(el=>el===document.activeElement),true);check(name+' skip link');
 await page.mouse.wheel(0,300);await page.waitForTimeout(180);const heroTransform=await page.locator('.hero-image').evaluate(el=>getComputedStyle(el).transform);assert.notEqual(heroTransform,'none');assert.notEqual(heroTransform,'matrix(1, 0, 0, 1, 0, 0)');check(name+' hero parallax',heroTransform);
 await at(page,'.department-2');const before=await page.locator('.department-2 img').first().evaluate(el=>getComputedStyle(el).transform);await page.mouse.wheel(0,180);await page.waitForTimeout(160);const after=await page.locator('.department-2 img').first().evaluate(el=>getComputedStyle(el).transform);assert.notEqual(before,after);check(name+' photograph parallax',{before,after});
 const progress=await page.locator('.scroll-progress span').evaluate(el=>getComputedStyle(el).transform);assert.notEqual(progress,'none');check(name+' scroll progress',progress);
 await at(page,'.storygrid');await page.waitForTimeout(100);assert.equal(await page.locator('.milestone.is-current').count(),1);assert.equal(await page.locator('.storycard').evaluate(el=>getComputedStyle(el).position),'sticky');const stickyBefore=await page.locator('.storycard').boundingBox();await page.mouse.wheel(0,120);await page.waitForTimeout(100);const stickyAfter=await page.locator('.storycard').boundingBox();assert(Math.abs(stickyAfter.y-stickyBefore.y)<2);check(name+' sticky photo and active timeline',{before:stickyBefore.y,after:stickyAfter.y});
 await page.emulateMedia({reducedMotion:'reduce'});await page.mouse.wheel(0,-300);await page.waitForTimeout(100);assert.equal(await page.locator('.hero-image').evaluate(el=>getComputedStyle(el).transform),'none');assert.equal(await page.locator('.scroll-progress').isVisible(),false);assert.equal(await page.evaluate(()=>document.getAnimations().length),0);check(name+' reduced motion');
 const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();fs.writeFileSync(path.join(output,'axe-'+name+'.json'),JSON.stringify(axe.violations,null,2));assert.deepEqual(axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[]);check(name+' axe WCAG A/AA',0);
 await context.close();
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),plain=await nojs.newPage();await plain.goto(report.url);assert.equal(await plain.locator('.cat').count(),8);assert.equal(await plain.locator('.search').isVisible(),false);assert.equal(await plain.locator('#quoteform').isVisible(),false);assert(await plain.getByRole('link',{name:'Abrir WhatsApp',exact:true}).isVisible());await plain.locator('.gallery-group summary').first().click();assert(await plain.locator('.gallery-grid a').first().isVisible());assert.equal((await overflow(plain)).overflow,false);check(name+' no JavaScript content/gallery/contact fallback');await nojs.close();
 } finally{await browser.close()}
}
report.pass=true;
}catch(error){report.pass=false;report.error=error.stack;console.error(error);process.exitCode=1}
finally{fs.writeFileSync(path.join(output,'validation.json'),JSON.stringify(report,null,2));server.close()}
})();
