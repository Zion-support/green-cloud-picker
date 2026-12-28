import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { file, locales } from '../scripts/render.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const home = 'https://ziontechgroup.com/green-cloud-picker/';
const langs = Object.keys(locales);
const href = lang => home + (lang === 'en' ? '' : file(lang));
const baselineHrefs = ["https://ziontechgroup.com","https://ziontechgroup.com","https://ziontechgroup.com","https://ziontechgroup.com/ai-vendor-comparator/","https://ziontechgroup.com/token-context-calculator/","https://ziontechgroup.com/llm-cost-optimizer/","https://ziontechgroup.com/slo-calculator/","https://ziontechgroup.com/postmortem-generator/","https://ziontechgroup.com/rto-rpo-planner/","https://edge-ai.ziontechgroup.com","https://quantum.ziontechgroup.com","https://ziontechgroup.com/cloud-services/","https://ziontechgroup.com/zion-ai-quote-builder/","https://ziontechgroup.com/zion-ai-ticket-triage/","https://ziontechgroup.com/zion-ai-spare-parts-matcher/","https://ziontechgroup.com/zion-ai-field-dispatch-optimizer/","https://ziontechgroup.com/zion-ai-rma-tracker/","https://ziontechgroup.com/zion-ai-agent-marketplace/","https://ziontechgroup.com/zion-app-network/","https://ziontechgroup.com/en/plans/","https://ziontechgroup.com/discovery/","https://ziontechgroup.com/"];
const discoveryRoutes = {
  en:'https://ziontechgroup.com/en/discovery/#dq',
  'pt-BR':'https://ziontechgroup.com/pt/discovery/#dq',
  es:'https://ziontechgroup.com/es/discovery/#dq',
  fr:'https://ziontechgroup.com/fr/discovery/#dq',
  de:'https://ziontechgroup.com/de/discovery/#dq',
};
const sinSourceURL = 'https://www.gov.br/mma/pt-br/centrais-de-conteudo/publicacoes/qualidade-ambiental-e-meio-ambiente-urbano/pnar.pdf#page=28';
const roots = ['https://ziontechgroup.com/rto-rpo-planner/','https://ziontechgroup.com/cloud-cost-estimator/','https://ziontechgroup.com/energy-usage-optimizer/'];
const ids = ['planner-title','estimator-title','energy-title'];
const publicFiles = {en:'','pt-BR':'index-pt-br.html',es:'index-es.html',fr:'index-fr.html',de:'index-de.html'};
const destination = (i,lang) => roots[i] + publicFiles[lang] + (lang==='en' && i!==2 ? '' : '#'+ids[i]);
// Serve only the expected destinations as local browser fixtures; public destinations are checked separately.
const relatedFixtures = new Map(roots.flatMap((root,i)=>langs.map(lang=>[root+publicFiles[lang],{lang,id:ids[i]}])));
const plansURL = lang => 'https://ziontechgroup.com' + (lang === 'pt-BR' ? '/plans/' : '/en/plans/');
const plansLang = lang => lang === 'pt-BR' ? 'pt-BR' : 'en';
const plansFixtures = new Map([['https://ziontechgroup.com/plans/','pt-BR'],['https://ziontechgroup.com/en/plans/','en']]);
const directoryRoutes = {en:'https://ziontechgroup.com/zion-app-network/directory-en.html','pt-BR':'https://ziontechgroup.com/zion-app-network/directory-pt.html',es:'https://ziontechgroup.com/zion-app-network/directory-es.html',fr:'https://ziontechgroup.com/zion-app-network/directory-fr.html',de:'https://ziontechgroup.com/zion-app-network/directory-de.html'};
const directoryFixtures = new Map(Object.entries(directoryRoutes).map(([lang,url])=>[url,lang]));
const discoveryFixtures = new Map(Object.entries(discoveryRoutes).map(([lang,url])=>[url.split('#')[0],lang]));
const assets = new Map([['picker.css','text/css'],['picker.mjs','text/javascript']]);
for (const lang of langs) assets.set(file(lang),'text/html');
const localFiles = new Map([...assets].map(([f,type]) => [f,{
  type, body:readFileSync(new URL('../'+f,import.meta.url),'utf8'),
}]));
const meterContracts={
  "en": {
    "href": "https://ziontechgroup.com/energy-usage-optimizer/#energy-title",
    "note": "Fictional meter-boundary example: 3 kW of IT equipment × 730 h × PUE 1.2 = 2628 kWh at the facility boundary. If 3 kW already includes facility overhead such as cooling, the same 730 h gives 2190 kWh; applying PUE again would count that overhead twice. Confirm what the meter includes and use IT-only power in this model. The same PUE applies to every listed region, not measured facility efficiency. Compare billed electricity separately using the energy worksheet below; no data are transferred.",
    "label": "Energy Usage Optimizer: compare monthly kWh and billed cost"
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/energy-usage-optimizer/index-pt-br.html#energy-title",
    "note": "Exemplo fictício de limite da medição: 3 kW de equipamentos de TI × 730 h × PUE 1,2 = 2628 kWh no limite da instalação. Se os 3 kW já incluem o consumo auxiliar da instalação, como refrigeração, as mesmas 730 h resultam em 2190 kWh; aplicar o PUE novamente contaria esse consumo duas vezes. Confirme o que o medidor inclui e use neste modelo apenas a potência de TI. O mesmo PUE se aplica a todas as regiões listadas, não representa eficiência medida da instalação. Compare separadamente a eletricidade faturada na planilha de energia abaixo; nenhum dado é transferido.",
    "label": "Otimizador do consumo de energia: compare kWh mensais e custo faturado"
  },
  "es": {
    "href": "https://ziontechgroup.com/energy-usage-optimizer/index-es.html#energy-title",
    "note": "Ejemplo ficticio de límite de medición: 3 kW de equipos informáticos × 730 h × PUE 1,2 = 2628 kWh en el límite de la instalación. Si los 3 kW ya incluyen el consumo auxiliar de la instalación, como la refrigeración, las mismas 730 h dan 2190 kWh; aplicar de nuevo el PUE contaría dos veces ese consumo. Confirma qué mide el contador y usa únicamente la potencia informática en este modelo. Se aplica el mismo PUE a todas las regiones, no representa la eficiencia medida de cada instalación. Compara por separado la electricidad facturada en la herramienta de energía de abajo; no se transfieren datos.",
    "label": "Optimizador del consumo de energía: compara kWh mensuales y coste facturado"
  },
  "fr": {
    "href": "https://ziontechgroup.com/energy-usage-optimizer/index-fr.html#energy-title",
    "note": "Exemple fictif de périmètre de mesure : 3 kW d’équipements informatiques × 730 h × PUE 1,2 = 2628 kWh au périmètre du site. Si les 3 kW incluent déjà les consommations auxiliaires du site, comme le refroidissement, les mêmes 730 h donnent 2190 kWh ; appliquer à nouveau le PUE compterait deux fois ces consommations. Vérifiez ce que mesure le compteur et utilisez uniquement la puissance informatique dans ce modèle. Le même PUE est appliqué à toutes les régions, il ne représente pas l’efficacité mesurée du site. Comparez séparément l’électricité facturée avec l’outil d’énergie ci-dessous ; aucune donnée n’est transférée.",
    "label": "Optimiseur de consommation d’énergie : comparer les kWh mensuels et le coût facturé"
  },
  "de": {
    "href": "https://ziontechgroup.com/energy-usage-optimizer/index-de.html#energy-title",
    "note": "Fiktives Beispiel zur Messgrenze: 3 kW IT-Leistung × 730 h × PUE 1,2 = 2628 kWh an der Standortgrenze. Sind in den 3 kW bereits Nebenverbräuche des Standorts wie Kühlung enthalten, ergeben dieselben 730 h 2190 kWh. Eine erneute Anwendung des PUE würde diese Verbräuche doppelt erfassen. Prüfen Sie, was der Zähler umfasst, und verwenden Sie in diesem Modell nur die IT-Leistung. Derselbe PUE gilt für alle aufgeführten Regionen und stellt keine gemessene Standorteffizienz dar. Vergleichen Sie den abgerechneten Stromverbrauch separat mit dem Energie-Rechner unten; es werden keine Daten übertragen.",
    "label": "Optimierer für den Energieverbrauch: monatliche kWh und abgerechnete Kosten vergleichen"
  }
};
const widths = [360,1280];
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox']});
try {
  for (const width of widths) for (const [i,lang] of langs.entries()) {
    const ctx = await browser.newContext({viewport:{width,height:720}});
    const foreign = [];
    await ctx.route('**/*', route => {
      const req = route.request(); const url = req.url();
      const details = url.startsWith(home) && localFiles.get(url.slice(home.length) || 'index.html');
      const fixture = relatedFixtures.get(url.split('#')[0]);
      if (fixture && req.method() === 'GET') {
        return route.fulfill({contentType:'text/html;charset=utf-8',
          body:'<!doctype html><html lang="'+fixture.lang+'"><title>Related-tool fixture</title><h1 tabindex="-1" id="'+fixture.id+'">Related tool</h1></html>'});
      }
      const plansLocale = plansFixtures.get(url);
      if (plansLocale && req.method() === 'GET') {
        return route.fulfill({contentType:'text/html;charset=utf-8',
          body:'<!doctype html><html lang="'+plansLocale+'"><title>Plans fixture</title><h1>Plans</h1></html>'});
      }
      if (url.split('#')[0] === sinSourceURL.split('#')[0] && req.method() === 'GET') {
        return route.fulfill({contentType:'text/html;charset=utf-8',
          body:'<!doctype html><html lang="pt-BR"><title>PNAR source fixture</title><h1>PNAR source fixture</h1></html>'});
      }
      const directoryLocale = directoryFixtures.get(url);
      if (directoryLocale && req.method() === 'GET') {
        return route.fulfill({contentType:'text/html;charset=utf-8',
          body:'<!doctype html><html lang="'+directoryLocale+'"><title>Directory fixture</title><h1>Directory</h1></html>'});
      }
      const discoveryLocale = discoveryFixtures.get(url);
      if (discoveryLocale && req.method() === 'GET') {
        return route.fulfill({contentType:'text/html;charset=utf-8',
          body:'<!doctype html><html lang="'+discoveryLocale+'"><title>Discovery fixture</title><h1>Discovery</h1><section id="dq">Free questionnaire</section></html>'});
      }
      if (!details || req.method() !== 'GET') { foreign.push(url); return route.abort(); }
      return route.fulfill({contentType:details.type+';charset=utf-8',body:details.body});
    });
    try {
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const c = locales[lang];
      const response = await page.goto(href(lang));
      assert.equal(response?.status(),200);
      assert.equal(await page.title(),c.title+' | Zion Tech Group');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),href(lang));
      assert.equal(await page.locator('head [hreflang]').count(),6);
      assert.equal(await page.getByRole('navigation',{name:c.languages}).locator('[aria-current=page]').getAttribute('lang'),lang);
      const expected = [...baselineHrefs];
      expected[18] = directoryRoutes[lang];
      expected[19] = plansURL(lang);
      expected[20] = discoveryRoutes[lang];
      expected.splice(8,1,destination(0,lang),destination(1,lang),destination(2,lang));
      expected.splice(14,0,sinSourceURL);
      assert.deepEqual(await page.locator('a:not(#languages a)').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href'))),expected);
      const next = langs[(i+1)%langs.length];
      for (let tab=0;tab<2+(i+1)%langs.length;tab++) await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('lang'),next);
      assert.equal(await page.locator(':focus').evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      const moved = page.waitForURL(href(next));
      await page.keyboard.press('Enter'); await moved;
      assert.equal(await page.locator('html').getAttribute('lang'),next);
      assert.equal(await page.goBack().then(r=>r?.status()),200);
      assert.equal(page.url(),href(lang));
      assert.deepEqual(await page.getByRole('spinbutton').evaluateAll(nodes=>nodes.map(e=>e.value)),['3','730','1.2']);
      for (const label of [c.power,c.hours,c.pue]) assert.equal(await page.getByRole('spinbutton',{name:label,exact:true}).count(),1);
      assert.equal(await page.locator('#table-result').isVisible(),false);
      assert.equal(await page.locator('#model-note').isVisible(),true);
      assert.equal(await page.locator('#model-note').innerText(),c.note);
      const meter=meterContracts[lang];
      assert.equal(await page.locator('#meter-boundary').innerText(),meter.note);
      assert.equal(await page.locator('#kw').getAttribute('aria-describedby'),'meter-boundary');
      assert.equal(await page.locator('#pue').getAttribute('aria-describedby'),'meter-boundary');
      assert.equal(await page.locator('#meter-energy-link').innerText(),meter.label);
      assert.equal(await page.locator('#meter-energy-link').getAttribute('href'),meter.href);
      assert.equal(await page.locator('#meter-energy-link').getAttribute('lang'),lang);
      assert.equal(await page.locator('#meter-energy-link').getAttribute('aria-describedby'),'meter-boundary');
      assert.equal(await page.locator('#compare').getAttribute('aria-describedby'),'model-note');
      assert.equal(await page.locator('form').count(),0);
      // Focus the labeled PUE field, then reach the adjacent comparison control by Tab.
      await page.getByRole('spinbutton',{name:c.pue,exact:true}).focus();
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').innerText(),c.compare);
      await page.keyboard.press('Enter');
      assert.equal(await page.locator(':focus').getAttribute('id'),'compare');
      const summary = page.getByRole('status');
      assert.match(await summary.innerText(), /1695/);
      assert.ok((await summary.innerText()).includes(c.difference));
      assert.ok((await summary.innerText()).includes(c.unit));
      assert.deepEqual(await page.getByRole('columnheader').allTextContents(),[c.region,c.intensity,c.monthly]);
      const rows = page.locator('#region-rows tr');
      assert.equal(await rows.count(),11);
      assert.match(await rows.first().innerText(), /eu-north-1\s+25\s+66 kg/);
      assert.match(await rows.last().innerText(), /ap-south-1\s+670\s+1761 kg/);
      await page.locator('#pue').fill('1');
      await page.getByRole('button',{name:c.compare}).press('Enter');
      assert.match(await rows.first().innerText(), /eu-north-1\s+25\s+55 kg/);
      assert.match(await rows.last().innerText(), /ap-south-1\s+670\s+1467 kg/);
      console.log('ok',lang,width,'meter boundary 2190 vs 2628 kWh numeric example');
      await page.locator('#kw').fill('5.5');
      await page.locator('#h').fill('100');
      await page.locator('#pue').fill('1.4');
      await page.getByRole('button',{name:c.compare}).press('Space');
      assert.match(await summary.innerText(), /497/);
      assert.match(await rows.last().innerText(), /516 kg/);
      await page.locator('#kw').fill('');
      await page.getByRole('button',{name:c.compare}).press('Enter');
      assert.match(await summary.innerText(), /: 0 /);
      assert.equal(await page.locator('#model-note').innerText(),c.note);
      assert.equal(await page.locator('html').evaluate(e=>e.scrollWidth<=e.clientWidth),true);
      for (const i of [0,1,2]) {
        const nav = page.locator('.net ul a');
        assert.equal(await nav.count(),11);
        await nav.nth(5).focus();
        for(let n=0;n<=i;n++) await page.keyboard.press('Tab');
        const active=page.locator(':focus');
        assert.equal(await active.getAttribute('href'),destination(i,lang));
        assert.equal(await active.getAttribute('hreflang'),lang==='en'&&i===0?null:lang);
        assert.equal(await active.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
        await Promise.all([page.waitForURL(destination(i,lang)),page.keyboard.press('Enter')]);
        assert.equal(await page.locator('html').getAttribute('lang'),lang);
        if(lang!=='en'||i===2) await page.locator('#'+ids[i]+':focus').waitFor({timeout:3000});
        await page.goBack();
        assert.equal(page.url(),href(lang));
      }
      const footer = page.locator('.app-footer a');
      assert.equal(await footer.count(),10);
      const directory = footer.nth(6);
      const plans = footer.nth(7);
      const discoveryLink = footer.nth(8);
      assert.equal(await plans.innerText(),c.plans);
      const planLabels = {en:'Plans & Pricing','pt-BR':'Planos e preços',es:'Planes y precios (en inglés)',fr:'Offres et tarifs (en anglais)',de:'Tarife und Preise (auf Englisch)'};
      assert.equal(await plans.innerText(),planLabels[lang]);
      assert.equal(await plans.getAttribute('href'),plansURL(lang));
      assert.equal(await plans.getAttribute('hreflang'),lang==='en'?null:plansLang(lang));
      assert.equal(await discoveryLink.innerText(),c.discovery);
      assert.equal(await discoveryLink.getAttribute('href'),discoveryRoutes[lang]);
      assert.equal(await discoveryLink.getAttribute('hreflang'),lang);
      assert.equal(await directory.innerText(),c.directory);
      assert.equal(await directory.getAttribute('href'),directoryRoutes[lang]);
      assert.equal(await directory.getAttribute('hreflang'),lang);
      await footer.nth(5).focus();
      await page.keyboard.press('Tab');
      assert.equal(await directory.evaluate(e=>e===document.activeElement),true);
      assert.equal(await directory.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      await Promise.all([page.waitForURL(directoryRoutes[lang]),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.getByRole('heading',{name:'Directory',exact:true}).count(),1);
      console.log('ok',lang,width,'native keyboard Directory destination and language');
      await page.goto(href(lang));
      await plans.focus();
      await page.keyboard.press('Tab');
      assert.equal(await discoveryLink.evaluate(e=>e===document.activeElement),true);
      assert.equal(await discoveryLink.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('href'),'https://ziontechgroup.com/');
      await page.keyboard.press('Shift+Tab');
      assert.equal(await discoveryLink.evaluate(e=>e===document.activeElement),true);
      await Promise.all([page.waitForURL(discoveryRoutes[lang]),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.getByRole('heading',{name:'Discovery',exact:true}).count(),1);
      assert.equal(await page.locator('#dq').isVisible(),true);
      await page.goto(href(lang));
      await footer.nth(6).focus();
      await page.keyboard.press('Tab');
      assert.equal(await plans.evaluate(e=>e===document.activeElement),true);
      assert.equal(await plans.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      await Promise.all([page.waitForURL(plansURL(lang)),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),plansLang(lang));
      assert.equal(await page.getByRole('heading',{name:'Plans',exact:true}).count(),1);
      console.log('ok',lang,width,'native keyboard Plans destination and language');
      await page.goto(href(lang)+'#region-recovery-example');
      await page.locator('#region-recovery-example:focus').waitFor({timeout:5000});
      const example = page.locator('section[aria-labelledby="region-recovery-example"]');
      assert.equal(await example.getByRole('heading',{level:2}).innerText(),c.recoveryExampleTitle);
      assert.equal(await example.locator('p').innerText(),c.recoveryExampleBody);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('.net ul a').first().evaluate(link=>link===document.activeElement),true);
      console.log('ok',lang,width,'fictional region recovery example and native fragment focus');
      await page.goto(href(lang)+'#brazil-sin-example');
      await page.locator('#brazil-sin-example:focus').waitFor({timeout:5000});
      const sin = page.locator('section[aria-labelledby="brazil-sin-example"]');
      assert.equal(await sin.getByRole('heading',{level:2}).innerText(),c.sinTitle);
      assert.equal(await sin.locator('[data-sin-context]').textContent(),c.sinSourceNote);
      assert.equal(await sin.locator('[data-sin-formula]').textContent(),c.sinFormula);
      assert.equal(await sin.locator('[data-sin-limit]').textContent(),c.sinLimit);
      assert.equal(await sin.locator('input,textarea,select,button,form,script,iframe').count(),0);
      const source = sin.getByRole('link',{name:c.sinSource,exact:true});
      assert.equal(await source.getAttribute('href'),sinSourceURL);
      assert.equal(await source.getAttribute('hreflang'),'pt-BR');
      await page.keyboard.press('Tab');
      assert.equal(await source.evaluate(e=>e===document.activeElement),true);
      assert.equal(await source.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      await Promise.all([page.waitForURL(sinSourceURL),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),'pt-BR');
      assert.equal(await page.getByRole('heading',{name:'PNAR source fixture',exact:true}).count(),1);
      await page.goBack();
      assert.equal(page.url(),href(lang)+'#brazil-sin-example');
      assert.deepEqual(await page.getByRole('spinbutton').evaluateAll(nodes=>nodes.map(e=>e.value)),['3','730','1.2']);
      assert.equal(await page.locator('#table-result').isVisible(),false);
      assert.equal(await page.locator('html').evaluate(e=>e.scrollWidth<=e.clientWidth),true);
      console.log('ok',lang,width,'fixed Brazilian SIN illustration and keyboard source fixture; calculator unchanged');
      assert.deepEqual(foreign,[]);
      assert.deepEqual(errors,[]);
      console.log('ok',lang,width,'recovery, cost, energy and Discovery links, keyboard focus and calculation');
    } finally { await ctx.close(); }
  }
} finally { await browser.close(); }
