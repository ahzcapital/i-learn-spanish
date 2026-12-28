import fs from 'node:fs';
const S = JSON.parse(fs.readFileSync('/tmp/audit-strings.json', 'utf8'));
const clean = (s) => s.replace(/<span class="say">[\s\S]*?<\/span>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const ACCENT = /[áéíóúñ¿¡üÁÉÍÓÚÑÜ]/;
const FUNC = /\b(el|la|los|las|un|una|unos|unas|de|del|al|que|es|son|está|están|hay|me|te|se|mi|tu|su|por|para|con|en|y|no|muy|más|yo|tú|él|ella|nosotros|ellos|usted|ustedes|es|soy|eres|somos|tengo|tiene|tienes|voy|vas|va|vamos|quiero|puedo|hace|hacer|ir|ser|estar|tener|gusta|gustan|lo|le|les|nos|os|pero|porque|cuando|donde|cómo|qué|quién|cuál|cuándo|dónde|si|ya|también|tampoco|nunca|nada|nadie|mucho|poco|bien|mal|aquí|allí)\b/i;

const lessons = process.argv.slice(2);
const seen = new Set();
for (const s of S) {
  if (lessons.length && !lessons.includes(s.slug)) continue;
  const t = clean(s.text);
  if (!t || seen.has(t)) continue;
  if (!ACCENT.test(t) && !FUNC.test(t)) continue;
  if (t.split(/\s+/).length < 2) continue;
  seen.add(t);
  console.log(`${s.slug} ${t}`);
}
