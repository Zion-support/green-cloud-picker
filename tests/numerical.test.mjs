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
test('meter boundary keeps IT-only vs already-inclusive power distinct, with native energy links',()=>{
  assert.equal(3*730,2190);
  assert.equal(3*730*1.2,2628);
  const rows=(pue)=>compare(3,730,pue).rows;
  assert.deepEqual([rows(1).at(0).kg,rows(1).at(-1).kg,rows(1.2).at(0).kg,rows(1.2).at(-1).kg],['55','1467','66','1761']);
  for(const [lang,c] of Object.entries(meterContracts)){
    const file=lang==='en'?'index.html':'index-'+lang.toLowerCase()+'.html';
    const html=readFileSync(new URL('../'+file,import.meta.url),'utf8');
    assert.equal(html.split('<p class="muted" id="meter-boundary">'+c.note+'</p>').length,2,lang);
    assert.equal(html.split('<a href="'+c.href+'" id="meter-energy-link" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="meter-boundary">'+c.label+'</a>').length,2,lang);
    assert.match(html,/<input id="kw"[^>]* aria-describedby="meter-boundary">/);
    assert.match(html,/<input id="pue"[^>]* aria-describedby="meter-boundary">/);
    assert.equal((html.match(/<a\b/g)||[]).length,30,lang);
  }
});
