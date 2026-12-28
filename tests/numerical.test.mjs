import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { compare } from '../picker.mjs';

const raw = [
  ['eu-north-1',25],['ca-central-1',30],['eu-west-3',60],['eu-west-1',290],
  ['eu-central-1',380],['us-west-2',330],['us-east-1',390],['eu-west-2',230],
  ['ap-northeast-1',480],['ap-south-1',670],['ap-southeast-2',560],
];
function historical(kw,hours,pue) {
  const kwh=(+kw||0)*(+hours||0)*(+pue||0);
  const sorted=raw.map(([id,factor],index)=>({id,factor,index})).sort((a,b)=>a.factor-b.factor);
  const rows=sorted.map(r=>({...r,kg:(kwh*r.factor/1000).toFixed(0)}));
  return {rows,difference:(kwh*(rows.at(-1).factor-rows[0].factor)/1000).toFixed(0)};
}
for (const inputs of [
  [3,730,1.2],[5.5,100,1.4],['',10,1.2],[8,'',1.2],[8,10,''],[0,20,1],
  [-3,730,1.2],[0.1,1,0.1],[12345,65000,9],[1,1,20],
]) test('original numerical result for '+JSON.stringify(inputs),()=>assert.deepEqual(compare(...inputs),historical(...inputs)));

test('Plans footer preserves native Portuguese or explicitly discloses English', () => {
  const expected = {
    en:['index.html','/en/plans/', '', 'Plans &amp; Pricing'],
    'pt-BR':['index-pt-br.html','/plans/', ' hreflang="pt-BR"', 'Planos e preços'],
    es:['index-es.html','/en/plans/', ' hreflang="en"', 'Planes y precios (en inglés)'],
    fr:['index-fr.html','/en/plans/', ' hreflang="en"', 'Offres et tarifs (en anglais)'],
    de:['index-de.html','/en/plans/', ' hreflang="en"', 'Tarife und Preise (auf Englisch)']
  };
  for (const [lang,[file,href,attrs,label]] of Object.entries(expected)) {
    const html = readFileSync(new URL('../'+file, import.meta.url),'utf8');
    const footer = html.split('<footer class="app-footer">')[1].split('</footer>')[0];
    const matches = [...footer.matchAll(/<a href="https:\/\/ziontechgroup\.com(\/(?:en\/)?plans\/)"([^>]*)>([^<]+)<\/a>/g)];
    assert.deepEqual(matches.map(([,url,props,text])=>[url,props,text]), [[href,attrs,label]],lang);
  }
});

test('Directory footer preserves the native language across all five pages', () => {
  const expected = [
    ['index.html','/zion-app-network/directory-en.html',' hreflang="en"','Apps Directory'],
    ['index-pt-br.html','/zion-app-network/directory-pt.html',' hreflang="pt-BR"','Diretório de apps'],
    ['index-es.html','/zion-app-network/directory-es.html',' hreflang="es"','Directorio de aplicaciones'],
    ['index-fr.html','/zion-app-network/directory-fr.html',' hreflang="fr"','Annuaire des applications'],
    ['index-de.html','/zion-app-network/directory-de.html',' hreflang="de"','App-Verzeichnis']
  ];
  for (const [file,href,attrs,label] of expected) {
    const html = readFileSync(new URL('../'+file, import.meta.url),'utf8');
    const footer = html.split('<footer class="app-footer">')[1].split('</footer>')[0];
    const links = [...footer.matchAll(/<a href="https:\/\/ziontechgroup\.com(\/zion-app-network\/(?:directory-[a-z]+\.html)?)"([^>]*)>([^<]+)<\/a>/g)];
    assert.deepEqual(links.map(([,url,props,text])=>[url,props,text]), [[href,attrs,label]],file);
  }
});

test('Separate static Brazilian SIN example: fixed source, annual factors, arithmetic and all five localized pages', () => {
  // MMA PNAR page 28 cites 0.0461 t CO₂/MWh in its model from 2025, not a live facility measurement.
  const kwh=3*730*1.2;
  const gramsPerKwh=0.0461*1000;
  assert.equal(kwh,2628);
  assert.equal(gramsPerKwh,46.1);
  assert.ok(Math.abs(kwh*gramsPerKwh/1000-121.1508)<1e-9);
  assert.equal(Math.round(kwh*gramsPerKwh/1000),121);
  assert.equal(compare(3,730,1.2).rows.length,11);
  assert.ok(compare(3,730,1.2).rows.every(r=>raw.some(([id,factor])=>r.id===id&&r.factor===factor)));
  const expected = [
    ['index.html','0.0545','0.0461','2,628','46.1','121 kg CO₂/month'],
    ['index-pt-br.html','0,0545','0,0461','2.628','46,1','121 kg CO₂/mês'],
    ['index-es.html','0,0545','0,0461','2628','46,1','121 kg CO₂/mes'],
    ['index-fr.html','0,0545','0,0461','2 628','46,1','121 kg CO₂/mois'],
    ['index-de.html','0,0545','0,0461','2.628','46,1','121 kg CO₂/Monat']
  ];
  const source = 'https://www.gov.br/mma/pt-br/centrais-de-conteudo/publicacoes/qualidade-ambiental-e-meio-ambiente-urbano/pnar.pdf#page=28';
  for (const [file,oldFactor,newFactor,energy,intensity,result] of expected) {
    const html=readFileSync(new URL('../'+file,import.meta.url),'utf8');
    const matches=[...html.matchAll(/<section aria-labelledby="brazil-sin-example">([\s\S]*?)<\/section>/g)];
    assert.equal(matches.length,1,file);
    const section=matches[0][1];
    const context=section.match(/<p data-sin-context>([^<]+)<\/p>/)[1];
    const formula=section.match(/<p data-sin-formula>([^<]+)<\/p>/)[1];
    assert.ok(context.includes(oldFactor)&&context.includes(newFactor)&&context.includes('2024')&&context.includes('2025')&&context.includes('MCTI')&&context.includes('MMA'),file);
    assert.ok(formula.includes(energy+' kWh')&&formula.includes(intensity+' g CO₂/kWh')&&formula.includes('≈ '+result),file);
    assert.ok(section.includes('<p data-sin-limit>')&&section.includes('AWS')&&section.includes('CO₂e'),file);
    assert.equal(section.split('href="'+source+'" hreflang="pt-BR"').length,2,file);
    assert.doesNotMatch(section,/<(?:form|input|script|iframe|button|select|textarea)\b/i,file);
    assert.ok(html.indexOf('id="region-recovery-example"')<html.indexOf('id="brazil-sin-example"'),file);
  }
});


test('free native Discovery questionnaire and README preserve all five locale routes', () => {
  const expected = {en:['index.html','en'], 'pt-BR':['index-pt-br.html','pt'], es:['index-es.html','es'], fr:['index-fr.html','fr'], de:['index-de.html','de']};
  const readme=readFileSync(new URL('../README.md',import.meta.url),'utf8');
  for(const [lang,[file,dir]] of Object.entries(expected)) {
    const href='https://ziontechgroup.com/'+dir+'/discovery/#dq';
    const html=readFileSync(new URL('../'+file,import.meta.url),'utf8');
    const footer=html.split('<footer class="app-footer">')[1].split('</footer>')[0];
    assert.equal(footer.split('<a href="'+href+'" hreflang="'+lang+'">').length,2,lang);
    assert.ok(readme.includes(href),lang);
  }
});


test('Interactive model limits are explicit before comparison in every language', () => {
  const fragments = {
  "en": [
    "electricity only",
    "without a cited year or source",
    "not represent measured cloud facilities",
    "not live data",
    "full CO₂e footprint",
    "provider ranking",
    "Verify actual energy"
  ],
  "pt-BR": [
    "apenas o CO₂ da eletricidade",
    "sem ano ou fonte citados",
    "não representam medições de instalações de nuvem",
    "Não são dados em tempo real",
    "pegada completa em CO₂e",
    "ranking de fornecedores",
    "Verifique o consumo real"
  ],
  "es": [
    "solo el CO₂ de la electricidad",
    "sin año ni fuente citados",
    "no representan mediciones de instalaciones de nube",
    "No son datos en tiempo real",
    "huella completa en CO₂e",
    "clasificación de proveedores",
    "Verifique el consumo real"
  ],
  "fr": [
    "uniquement le CO₂ lié à l’électricité",
    "sans année ni source citées",
    "ne représentent pas des mesures de sites cloud",
    "ni de données en temps réel",
    "empreinte complète en CO₂e",
    "classement des prestataires",
    "Vérifiez la consommation réelle"
  ],
  "de": [
    "nur den CO₂-Ausstoß des Stromverbrauchs",
    "ohne angegebenes Jahr oder angegebene Quelle",
    "keine Messwerte von Cloud-Standorten",
    "weder um Echtzeitdaten",
    "vollständigen CO₂e-Fußabdruck",
    "Rangliste von Anbietern",
    "tatsächlichen Verbrauch"
  ]
};
  for(const [lang,words] of Object.entries(fragments)) {
    const file=lang==='en'?'index.html':'index-'+lang.toLowerCase()+'.html';
    const html=readFileSync(new URL('../'+file,import.meta.url),'utf8');
    const matches=[...html.matchAll(/<p class="muted" id="model-note">([^<]+)<\/p>/g)];
    assert.equal(matches.length,1,lang);
    const note=matches[0][1];
    for(const word of words) assert.ok(note.includes(word),lang+': '+word);
    assert.ok(note.includes('×')&&note.includes('PUE')&&note.includes('÷')&&note.includes('kg'),lang);
    assert.ok(html.indexOf('id="model-note"')<html.indexOf('id="compare"'),lang);
    assert.match(html,/<button id="compare" type="button" aria-describedby="model-note"/);
  }
});
