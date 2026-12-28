import fs from 'node:fs';
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const extra={'tener3':'the language tutor spanish tener lesson to have','adj3':'spanish adjective agreement gender number explained beginners lesson'};
for (const [k,q] of Object.entries(extra)) {
  const cache='/tmp/ytc/'+k+'.json'; if(fs.existsSync(cache)) { continue; }
  const url='https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'&sp=EgIQAQ%253D%253D';
  const r=await fetch(url,{headers:{'User-Agent':UA,'Accept-Language':'en-US,en;q=0.9'}}); const html=await r.text();
  const m=html.match(/var ytInitialData = (\{.*?\});<\/script>/s); let items=[];
  if(m){ const data=JSON.parse(m[1]);
    const walk=(o)=>{ if(!o||typeof o!=='object')return; if(o.videoRenderer){const v=o.videoRenderer; items.push({id:v.videoId,title:(v.title?.runs||[]).map(r=>r.text).join(''),channel:v.ownerText?.runs?.[0]?.text||'',length:v.lengthText?.simpleText||'',views:v.viewCountText?.simpleText||''});} for(const key of Object.keys(o)) walk(o[key]); };
    walk(data); }
  fs.writeFileSync(cache, JSON.stringify(items.slice(0,10)));
  console.log('\n### '+k); for(const v of items.slice(0,10)) console.log([v.id,v.length,v.channel,v.title,v.views].join(' | '));
}
const ids = {
 alphabet:'kJQjXAVEWt0', alphabet_b:'hsLYD1Jyf3A',
 greetings:'AqfQQZVmTUw', introduce:'Yo9KwQxh4T0', numbers:'iVyUMBmfDiY', numbers_lt:'qIyhRvk7qlk',
 gender:'Hsfzbwn9eg4', gender_lt:'YeTIwDcKwZ4', gender_ll:'0keVRWRRfEo',
 ser:'bmpPhSNt1J4', serestar_aib:'z7c0IlnBr7k', hay_tmis:'5-QwV1YpgGc', hay_101:'Un1KzFd3jCM',
 adjectives:'k4aCPu1ohD0', adjectives_lsw:'7zHMkwIYauw', adjectives_ys:'FyAGWDs0Cho',
 ar:'TF71Ca3def8', erir:'P1i5BrPAELU', tener_tc:'A2ctNF_4DtA', tener_sj:'YJCk6y3fO9g',
 irregulars:'l0rOmomHSxg', gustar:'BQOPSJ67fbQ', gustar_lt:'SAfXpyZlz-I',
 questions:'Jh0ZG5qGcac', negation:'Y887wmI0O_o', time:'_FRiRJz_r4g', dates:'fVNMU4xj9Nk', days:'1JLsFpqtFV8',
 family:'1fihLMegrNw', possessives:'rUaX5OqTEzE', routine:'Z50X8ZS7GXE', food:'nE21D5kR21s',
 shopping:'QYOITXdi99M', clothes:'63C5YqCrFKo', weather:'F1vCxk4jCz4', directions:'NI963NCIZJM', directions_es:'ON_A6hcriWc',
 transport:'IDrhUh-mq7E', future:'7UTtV6NPmzc', perfect:'-uHwV5Lu310',
};
const out={};
for(const [k,id] of Object.entries(ids)){
  let oe=null, desc='', len=0, views=0, status='';
  try{ const r=await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`,{headers:{'User-Agent':UA}});
       status=r.status; if(r.ok){oe=await r.json();} }catch(e){ status='ERR'; }
  if(oe){ try{ const r=await fetch(`https://www.youtube.com/watch?v=${id}`,{headers:{'User-Agent':UA,'Accept-Language':'en-US,en;q=0.9'}}); const h=await r.text();
    const m=h.match(/var ytInitialPlayerResponse = (\{.*?\});(?:var|<\/script>)/s);
    if(m){ const d=JSON.parse(m[1]); const vd=d.videoDetails||{}; desc=(vd.shortDescription||'').slice(0,700); len=vd.lengthSeconds; views=vd.viewCount; status=(d.playabilityStatus?.status||'')+'/'+status; }
  }catch(e){ status+='/descERR'; } }
  out[k]={id, oembed:status, title:oe?.title, author:oe?.author_name, len, views, desc};
  await new Promise(r=>setTimeout(r,150));
}
fs.writeFileSync('/tmp/yt-verified.json',JSON.stringify(out,null,1));
for(const [k,v] of Object.entries(out)) console.log(`\n--- ${k} ${v.id} | ${v.oembed} | ${v.title} | ${v.author} | ${v.len}s | ${v.views}\n${v.desc.replace(/\n+/g,' ¶ ').slice(0,400)}`);
