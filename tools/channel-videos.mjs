// List recent video ids for the channel that owns a given video.
// Usage: node tools/channel-videos.mjs <videoId> [count]
// Prints the channel name and video ids, newest first, so a second sample can be
// pulled from the same channel for the spoken-language check.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36';

const [videoId, countArg] = process.argv.slice(2);
const want = Number(countArg || 6);
if (!videoId) { console.error('usage: node tools/channel-videos.mjs <videoId> [count]'); process.exit(1); }

const get = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' } });
  if (!r.ok) throw new Error(url + ' -> ' + r.status);
  return r.text();
};

const watch = await get('https://www.youtube.com/watch?v=' + videoId + '&hl=en');
const owner = (watch.match(/"ownerChannelName":"([^"]+)"/) || [])[1] || '';
const cid = (watch.match(/"channelId":"(UC[A-Za-z0-9_-]{22})"/) || [])[1] || '';
const channelUrl = cid ? 'https://www.youtube.com/channel/' + cid : ((watch.match(/"ownerProfileUrl":"([^"]+)"/) || [])[1] || '');
if (!channelUrl) { console.log(JSON.stringify({ videoId, owner, error: 'no channel url' })); process.exit(0); }

const base = channelUrl.startsWith('http') ? channelUrl : 'https://www.youtube.com/' + channelUrl.replace(/^\//, '');
const videosPage = base.replace(/\/$/, '') + '/videos?hl=en';
const html = await get(videosPage);
const ids = [];
const re = /"videoId":"([A-Za-z0-9_-]{11})"/g;
let m;
while ((m = re.exec(html)) && ids.length < want * 4) if (!ids.includes(m[1])) ids.push(m[1]);
console.log(JSON.stringify({ videoId, owner, channel: base, ids: ids.slice(0, want) }, null, 1));
