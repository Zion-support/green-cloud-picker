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
