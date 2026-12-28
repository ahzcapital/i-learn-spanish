import fs from 'node:fs';
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const topics = {
 'introduce2': 'cómo te llamas introducing yourself in spanish lesson beginners butterfly',
 'hay2': 'spanish hay vs está difference lesson beginners english',
 'adjectives2': 'spanish adjectives agreement gender number lesson butterfly spanish beginners',
 'tener2': 'spanish tener que obligation lesson beginners english',
 'irregulars2': 'spanish present tense irregular verbs ir hacer querer poder lesson english beginners',
 'family2': 'family members in spanish vocabulary lesson beginners english',
 'shopping2': 'spanish shopping phrases prices how much does it cost lesson beginners',
 'directions2': 'spanish asking for directions lesson where is the station beginners',
 'transport2': 'spanish transport vocabulary metro bus train ticket lesson beginners',
 'alphabet2': 'the language tutor spanish lesson 1 alphabet pronunciation',
};
const out={};
for (const [k,q] of Object.entries(topics)) {
  const cache='/tmp/ytc/'+k+'.json'; if(fs.existsSync(cache)){ out[k]=JSON.parse(fs.readFileSync(cache,'utf8')); continue; }
  const url='https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'&sp=EgIQAQ%253D%253D';
  let html='';
  try { const r=await fetch(url,{headers:{'User-Agent':UA,'Accept-Language':'en-US,en;q=0.9'}}); html=await r.text(); } catch(e){ continue; }
  const m=html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  let items=[];
  if(m){ try{ const data=JSON.parse(m[1]);
    const walk=(o)=>{ if(!o||typeof o!=='object')return; if(o.videoRenderer){const v=o.videoRenderer; items.push({id:v.videoId,title:(v.title?.runs||[]).map(r=>r.text).join(''),channel:v.ownerText?.runs?.[0]?.text||'',length:v.lengthText?.simpleText||'',views:v.viewCountText?.simpleText||'',published:v.publishedTimeText?.simpleText||''});} for(const key of Object.keys(o)) walk(o[key]); };
    walk(data);
  }catch(e){} }
  out[k]=items.slice(0,12); fs.writeFileSync(cache, JSON.stringify(out[k]));
}
for(const [k,a] of Object.entries(out)){ console.log('\n### '+k); for(const v of a) console.log([v.id,v.length,v.channel,v.title,v.views].join(' | ')); }
