import{b as e}from"./index-CnFhMpWN.js";var t={name:`triangle-alert`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`]};t.node;var n=e(t);function r(e){if(!e)return null;let t=e.toLowerCase().trim(),n=t.match(/s?(\d+)[xe](\d+)/i);if(n)return{season:parseInt(n[1],10),episode:parseInt(n[2],10)};let r=t.match(/(?:temporada|season|temp|t)\s*[:#]?\s*(\d+)/i),i=t.match(/(?:episodio|episodi|capitulo|capítulo|episode|ep|cap|e)\s*[:#]?\s*(\d+)/i);return r&&i?{season:parseInt(r[1],10),episode:parseInt(i[1],10)}:r&&!i?{season:parseInt(r[1],10),episode:1}:!r&&i?{season:1,episode:parseInt(i[1],10)}:null}function i(e){return e.replace(/\(.*?\)/g,``).replace(/\[.*?\]/g,``).replace(/\b(?:serie|series|netflix|amazon|prime|hbo|max|apple\s*tv|disney\+?)\b/gi,``).trim()}async function a(e,t=4500){let n=new AbortController,r=setTimeout(()=>n.abort(),t);try{return await fetch(e,{signal:n.signal})}finally{clearTimeout(r)}}async function o(e,t){try{let n=r(t),o=i(e);if(!o)return null;let s=await a(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(o)}`);if(!s.ok)return null;let c=await s.json();if(!c||c.length===0)return null;let l=c.find(e=>e.show.name.toLowerCase()===o.toLowerCase()),u=l?l.show:c[0].show,d=await a(`https://api.tvmaze.com/shows/${u.id}/episodes`);if(!d.ok)return null;let f=await d.json();if(!Array.isArray(f)||f.length===0)return null;let p=n?f.find(e=>e.season===n.season&&e.number===n.episode):null;if(!p&&n&&(p=f.find(e=>e.season===n.season)||null),!p)return null;let m=(p.summary||``).replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim();return{showName:u.name,episodeName:p.name||`Episodio ${p.number}`,season:p.season,number:p.number,summary:m||`Episodio ${p.number} de la temporada ${p.season} de ${u.name}.`,airdate:p.airdate,imageUrl:p.image?.medium||u.image?.medium}}catch(e){return console.warn(`No se pudo consultar TVMaze en vivo:`,e),null}}var s=`https://lrclib.net/api/search`,c=`UKStreetEnglish/1.0 (https://github.com/aprende-en)`,l=`https://itunes.apple.com/search`,u=[`official music video`,`official video`,`lyric video`,`official audio`,`remix`,`sped up`,`slowed`,`karaoke`,`instrumental`,`live`,`cover`,`nightcore`,`8d`];function d(e){return e.replace(/\[\d{1,2}:\d{2}(?:\.\d{1,3})?\]/g,``).replace(/\r/g,``).split(`
`).map(e=>e.trim()).filter(Boolean).join(`
`).trim()}function f(e){return e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[^a-z0-9\s]/g,` `).replace(/\s+/g,` `).trim()}function p(e){return e.replace(/\(.*?\)/g,` `).replace(/\[.*?\]/g,` `).replace(/[—–-]/g,` `).replace(/\bby\b/gi,` `).replace(/\s+/g,` `).trim()}function m(e){return typeof e.plainLyrics==`string`&&e.plainLyrics.trim().length>0?e.plainLyrics.trim():typeof e.syncedLyrics==`string`&&e.syncedLyrics.trim().length>0?d(e.syncedLyrics):``}function h(e,t,n){let r=(e.trackName||``).trim(),i=(e.artistName||``).trim(),a=f(`${i} ${r}`),o=f(r),s=f(i),c=0;for(let e of t)e.length>=2&&a.includes(e)&&(c+=12);n.length>=120?c+=20:n.length>=40&&(c+=5);for(let e of u)o.includes(e)&&(c-=18);return s&&o&&!o.includes(s)&&!r.includes(` - `)&&(c+=10),e.plainLyrics&&e.plainLyrics.trim().length>0&&(c+=6),c}async function g(e,t){let n=new AbortController,r=setTimeout(()=>n.abort(),t);try{let t=await fetch(`${s}?q=${encodeURIComponent(e)}`,{signal:n.signal,headers:{"Lrclib-Client":c}});if(!t.ok)return[];let r=await t.json();return Array.isArray(r)?r:[]}finally{clearTimeout(r)}}async function _(e,t=4500){let n=new AbortController,r=setTimeout(()=>n.abort(),t);try{let t=await fetch(`${l}?term=${encodeURIComponent(e)}&entity=song&limit=3`,{signal:n.signal});if(!t.ok)return[];let r=await t.json(),i=Array.isArray(r?.results)?r.results:[],a=new Set,o=[];for(let e of i){let t=(e.trackName||``).trim(),n=(e.artistName||``).trim();if(!t||!n)continue;let r=`${f(n)}::${f(t)}`;a.has(r)||(a.add(r),o.push({trackName:t,artistName:n}))}return o}catch{return[]}finally{clearTimeout(r)}}async function v(e,t=5){let n=e.trim();if(!n)return[];try{let e=await g(n,6e3),r=p(n),i=r||n;if(e.length===0&&r&&r!==n&&(e=await g(r,6e3)),e.length===0){let t=await _(r||n);for(let n of t.slice(0,2)){let t=`${n.trackName} ${n.artistName}`.trim();if(e=await g(t,6e3),e.length===0){let t=p(n.trackName);if(t){let r=`${t} ${p(n.artistName)}`.trim();if(e=await g(r,6e3),e.length>0){i=r;break}}}else{i=t;break}}}if(e.length===0)return[];let a=f(i).split(` `).filter(e=>e.length>=2),o=e.filter(e=>e&&e.instrumental!==!0).map(e=>{let t=m(e);return{item:e,lyrics:t,score:h(e,a,t)}}).filter(e=>e.lyrics.length>=30);o.sort((e,t)=>t.score-e.score);let s=new Set,c=[];for(let e of o){let r=(e.item.trackName||n).trim(),i=(e.item.artistName||`Artista desconocido`).trim(),a=`${f(i)}::${f(r)}`;if(!s.has(a)&&(s.add(a),c.push({id:e.item.id,trackName:r,artistName:i,albumName:e.item.albumName?.trim()||void 0,duration:typeof e.item.duration==`number`?e.item.duration:void 0,plainLyrics:e.lyrics,source:`lrclib`}),c.length>=t))break}return c}catch(e){return console.warn(`No se pudo consultar LRCLIB en vivo:`,e),[]}}async function y(e){return(await v(e,1))[0]||null}var b=`engdrill_ai_config_v1`;function x(){try{let e=localStorage.getItem(b);if(e)return JSON.parse(e)}catch{}return{provider:`groq`,apiKey:``,model:`auto`}}function S(e){localStorage.setItem(b,JSON.stringify(e))}function C(e){let t=e.apiKey.trim();return t.startsWith(`AIza`)?{provider:`gemini`,baseUrl:`https://generativelanguage.googleapis.com/v1beta`,apiKey:t}:t.startsWith(`xai-`)?{provider:`xai`,baseUrl:`https://api.x.ai/v1`,apiKey:t}:t.startsWith(`sk-or-`)?{provider:`openrouter`,baseUrl:`https://openrouter.ai/api/v1`,apiKey:t}:t.startsWith(`gsk_`)?{provider:`groq`,baseUrl:`https://api.groq.com/openai/v1`,apiKey:t}:t.startsWith(`sk-`)?{provider:`openai`,baseUrl:`https://api.openai.com/v1`,apiKey:t}:e.provider===`gemini`?{provider:`gemini`,baseUrl:`https://generativelanguage.googleapis.com/v1beta`,apiKey:t}:e.provider===`openai`?{provider:`openai`,baseUrl:`https://api.openai.com/v1`,apiKey:t}:{provider:`groq`,baseUrl:`https://api.groq.com/openai/v1`,apiKey:t}}var w=class extends Error{isTimeout=!0;constructor(e){super(e),this.name=`LLMTimeoutError`}};async function T(e,t={},n=18e3){let r=new AbortController,i=setTimeout(()=>r.abort(),n);try{return await fetch(e,{...t,signal:r.signal})}catch(e){throw e instanceof Error&&e.name===`AbortError`?new w(`La IA tardó más de ${Math.round(n/1e3)}s en responder. Reinténtalo o elige un modelo más rápido en Ajustes IA.`):e}finally{clearTimeout(i)}}async function E(e){let t=C(e);if(!t.apiKey)return[];if(t.provider===`gemini`){let e=[`gemini-2.5-flash-lite`,`gemini-2.5-flash`,`gemini-3.8-flash`,`gemini-3.5-flash-lite`,`gemini-4-hydrogen`];try{let n=await T(`${t.baseUrl}/models?key=${t.apiKey}`,{},8e3);if(!n.ok)return e;let r=((await n.json()).models||[]).filter(e=>{let t=e.supportedGenerationMethods,n=!Array.isArray(t)||t.includes(`generateContent`),r=(e.name||``).toLowerCase();return!(!n||!r.includes(`gemini`)||r.includes(`embedding`)||r.includes(`imagen`)||r.includes(`veo`)||r.includes(`lyria`)||r.includes(`tts`)||r.includes(`live`)||r.includes(`audio`)||r.includes(`transcribe`)||r.includes(`image`)||r.includes(`robotics`)||r.includes(`deep-research`)||r.includes(`2.0`)||r.includes(`1.5`)||r.includes(`1.0`))}).map(e=>(e.name||``).replace(`models/`,``)),i=[`gemini-2.5-flash-lite`,`gemini-2.5-flash`,`gemini-3.8-flash`,`gemini-3.5-flash-lite`,`gemini-4-hydrogen`,`gemini-3.6-flash`,`gemini-4-argon`,`gemini-4-neon`,`gemini-4-carbon`];return r.sort((e,t)=>{let n=i.findIndex(t=>e.toLowerCase().includes(t.toLowerCase())),r=i.findIndex(e=>t.toLowerCase().includes(e.toLowerCase()));return n!==-1&&r!==-1?n-r:n===-1?r===-1?e.localeCompare(t):1:-1}),r.length>0?r:e}catch{return e}}try{let e=await T(`${t.baseUrl}/models`,{headers:{Authorization:`Bearer ${t.apiKey}`}},8e3);if(!e.ok)return[];let n=((await e.json()).data||[]).map(e=>e.id).filter(e=>{let t=e.toLowerCase();return!(t.includes(`whisper`)||t.includes(`tts`)||t.includes(`guard`)||t.includes(`embed`)||t.includes(`moderation`)||t.includes(`dall-e`)||t.includes(`audio`)||t.includes(`realtime`)||t.includes(`transcribe`)||t.includes(`playai`)||t.includes(`allam`))}),r=[`llama-3.3-70b-versatile`,`llama-3.1-8b-instant`,`gpt-4o-mini`,`gpt-4.1-mini`,`grok-3-mini`,`grok-3`,`grok-2-latest`,`meta-llama/llama-4-scout-17b-16e-instruct`,`meta-llama/llama-4-maverick-17b-128e-instruct`,`openai/gpt-oss-20b`,`openai/gpt-oss-120b`,`gemma2-9b-it`,`llama3-70b-8192`,`llama3-8b-8192`,`gpt-4o`,`qwen/qwen3-32b`,`qwen-qwq-32b`,`deepseek-r1-distill-llama-70b`];return n.sort((e,t)=>{let n=r.findIndex(t=>e.toLowerCase().includes(t.toLowerCase())),i=r.findIndex(e=>t.toLowerCase().includes(e.toLowerCase()));return n!==-1&&i!==-1?n-i:n===-1?i===-1?e.localeCompare(t):1:-1}),n}catch{return[]}}function D(e){let t=e.trim().replace(/<think>[\s\S]*?<\/think>/gi,``).trim(),n=t.match(/```(?:json)?\s*([\s\S]*?)```/i);if(n)return n[1].trim();let r=t.indexOf(`{`),i=t.lastIndexOf(`}`);return r!==-1&&i>r?t.slice(r,i+1):t}function O(e){let t=e?.candidates?.[0]?.content?.parts||[];return t.filter(e=>typeof e?.text==`string`&&!e.thought).map(e=>e.text).join(`
`).trim()||(t[0]?.text||``).trim()}async function k(e,t,n,r){if(!n.apiKey.trim())throw Error(`No has configurado una API Key todavía. Haz clic en el botón "Ajustes IA" arriba a la derecha.`);let i=C(n),a=r?.temperature??.4,o=!!r?.useGoogleSearch,s=r?.timeoutMs??(o?32e3:2e4),c=o?22e3:15e3;if(i.provider===`gemini`){let r=[];n.model&&n.model!==`auto`&&n.model.includes(`gemini`)&&!n.model.includes(`2.0`)&&!n.model.includes(`1.5`)&&r.push(n.model);for(let e of[`gemini-2.5-flash-lite`,`gemini-2.5-flash`,`gemini-3.8-flash`,`gemini-3.5-flash-lite`,`gemini-4-hydrogen`,`gemini-4-argon`,`gemini-4-neon`])r.includes(e)||r.push(e);let l=``,u=!1,d=!1,f=0,p=!1,m=[],h=[],g=new Set,_=async(n,r,o,s)=>{let c=`${i.baseUrl}/models/${n}:generateContent?key=${i.apiKey}`,l=r?`

IMPORTANT: Respond ONLY with a single valid JSON object. No markdown fences, no extra text.`:``,u={temperature:a};r||(u.responseMimeType=`application/json`),o&&n.includes(`2.5`)&&!n.includes(`lite`)&&(u.thinkingConfig={thinkingBudget:0});let d={contents:[{role:`user`,parts:[{text:`${e}\n\n${t}${l}`}]}],generationConfig:u,safetySettings:[{category:`HARM_CATEGORY_HARASSMENT`,threshold:`BLOCK_ONLY_HIGH`},{category:`HARM_CATEGORY_HATE_SPEECH`,threshold:`BLOCK_ONLY_HIGH`},{category:`HARM_CATEGORY_SEXUALLY_EXPLICIT`,threshold:`BLOCK_ONLY_HIGH`},{category:`HARM_CATEGORY_DANGEROUS_CONTENT`,threshold:`BLOCK_ONLY_HIGH`}]};return r&&(d.tools=[{googleSearch:{}}]),T(c,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(d)},s)},v=async(e,t)=>{let r=e.includes(`2.5`)&&!e.includes(`lite`),i=o,a=await _(e,i,r,t);if(a.status===400&&r&&(a=await _(e,i,!1,t)),i&&(a.status===400||a.status===403||a.status===429)&&(i=!1,a=await _(e,!1,r,t),a.status===400&&r&&(a=await _(e,!1,!1,t))),a.ok){let t=await a.json(),r=O(t);if(!r){let e=t?.candidates?.[0]?.finishReason,n=t?.promptFeedback?.blockReason;return l=`Respuesta vacía o filtrada por el modelo (${e||n||`sin texto`})`,null}let i=t?.candidates?.[0]?.groundingMetadata,o=!!(i?.groundingChunks?.length||i?.webSearchQueries?.length);return(!n.model||n.model===`auto`||p)&&S({...n,model:e}),{json:D(r),usedWebSearch:o}}if(a.status===401||a.status===403)throw Error(`La API Key de Gemini no es válida o no tiene permisos. Revísala en "Ajustes IA".`);return a.status===429?(u=!0,m.push(e),l=await a.text(),null):(l=await a.text(),null)};for(let e of r.slice(0,5)){g.add(e);let t=f>0?c:s;try{let n=await v(e,t);if(n!==null)return n;p=!0}catch(t){if(t instanceof w){if(d=!0,p=!0,f++,h.push(e),l=t.message,f>=2)break;continue}throw t}}if(f<2){let e=await E(n);for(let t of e.filter(e=>!g.has(e)).slice(0,3)){g.add(t);let e=f>0?c:s;try{let n=await v(t,e);if(n!==null)return n;p=!0}catch(e){if(e instanceof w){if(d=!0,p=!0,f++,h.push(t),l=e.message,f>=2)break;continue}throw e}}}throw d&&h.length>0&&!u?Error(`La IA tardó demasiado en responder (${h.join(`, `)}). Reinténtalo o elige un modelo más rápido (p. ej. gemini-2.5-flash-lite) en Ajustes IA.`):u?/limit:\s*0/i.test(l)?Error(`Tu clave de Gemini no tiene cuota activa para esos modelos (limit: 0). Si tienes Google AI Pro/Ultra, reclama tus créditos en aistudio.google.com o cambia de modelo en "Ajustes IA" (p. ej. gemini-2.5-flash-lite).`):Error(`Límite de peticiones de Gemini (429) alcanzado en los modelos probados (${m.join(`, `)}). Espera unos segundos o selecciona otro modelo en "Ajustes IA".`):d&&h.length>0?Error(`La IA tardó demasiado en responder (${h.join(`, `)}). Reinténtalo o elige un modelo más rápido (p. ej. gemini-2.5-flash-lite) en Ajustes IA.`):Error(`Error de Gemini API: ${l}`)}let l=i.provider===`xai`?`grok-3-mini`:i.provider===`openai`?`gpt-4o-mini`:`llama-3.1-8b-instant`,u=!!(n.model&&n.model!==`auto`),d=[];if(u)d.push(n.model);else{let e=await E(n);d.push(...e)}d.length===0&&d.push(l);let f=``,p=!1,m=0,h=[],g=new Set;for(let r=0;r<d.length&&g.size<3;r++){let o=d[r];if(g.has(o))continue;g.add(o);let _=m>0?c:s,v;try{v=await T(`${i.baseUrl}/chat/completions`,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${i.apiKey}`},body:JSON.stringify({model:o,temperature:a,messages:[{role:`system`,content:e+`
IMPORTANT: Respond ONLY with a valid JSON object. No markdown, no extra text.`},{role:`user`,content:t}]})},_)}catch(e){if(e instanceof w){if(p=!0,m++,h.push(o),f=e.message,m>=2)break;if(u&&r===0){let e=await E(n);for(let t of e)g.has(t)||d.push(t);!g.has(l)&&!d.includes(l)&&d.push(l)}continue}throw e}if(v.ok){let e=(await v.json()).choices?.[0]?.message?.content||`{}`;return n.model!==o&&S({...n,model:o}),{json:D(e),usedWebSearch:!1}}let y=await v.text();if(f=`(${v.status}) ${y}`,v.status===401||v.status===403)throw Error(`La API Key introducida no es válida o ha caducado. Revisa la clave en "Ajustes IA".`);if(v.status===429)throw Error(`Límite temporal de peticiones alcanzado (429). Espera unos segundos e inténtalo de nuevo.`);if(u&&r===0&&(v.status===404||v.status===400)){let e=await E(n);for(let t of e)g.has(t)||d.push(t)}}throw p&&h.length>0?Error(`La IA tardó demasiado en responder (${h.join(`, `)}). Reinténtalo o elige un modelo más rápido (p. ej. ${l}) en Ajustes IA.`):Error(`No se pudo completar la petición con ningún modelo disponible: ${f}`)}async function A(e,t,n,r){return(await k(e,t,n,r)).json}function j(e,t){if(!e||!t)return!0;let n=e=>e.toLowerCase().replace(/[-–—]/g,` `).replace(/[.,!?;:'"’()]/g,``).replace(/\s+/g,` `).trim(),r=n(e),i=n(t);if(r===i)return!0;let a=r.split(` `),o=i.split(` `);if(a.length===o.length){let e=0,t=!0;for(let n=0;n<a.length;n++){let r=a[n],i=o[n];if(r!==i){if(Math.abs(r.length-i.length)<=1&&Math.max(r.length,i.length)>=5){let t=Math.abs(r.length-i.length),n=Math.min(r.length,i.length);for(let e=0;e<n;e++)r[e]!==i[e]&&t++;if(t<=2){e+=1;continue}}t=!1}}if(t&&e<=1)return!0}return!1}async function M(e,t){let n=x(),r=await A(`You are a creative Cambridge English story writer (A2+ to B2 Advanced) for Spanish speakers.
Write an engaging 3-paragraph story at level ${e} rich in phrasal verbs, connectors, and target grammar structures of level ${e}.
Also create 4 OPEN-ENDED QUESTIONS about the story where the student must WRITE full sentences in English (NOT fill-in-the-blank, NOT multiple choice).
Return ONLY valid JSON with this structure:
{
  "title": "Engaging Story Title",
  "genre": "Misterio / Vida Real / Viajes / etc.",
  "paragraphs": [
    "Paragraph 1...",
    "Paragraph 2...",
    "Paragraph 3..."
  ],
  "annotations": [
    {
      "phrase": "exact substring from one of the paragraphs",
      "type": "grammar" | "phrasal_verb" | "connector" | "vocab",
      "label": "Name of structure or phrasal verb",
      "explanationEs": "Why it is used here in Spanish"
    }
  ],
  "openQuestions": [
    {
      "questionEn": "Open question in English about the story or asking what the student would have done...",
      "questionEs": "Traducción de la pregunta al español",
      "targetStructureHint": "Pista: Responde usando una frase completa (ej. usando Past Perfect / un condicional / un phrasal verb del texto)",
      "sampleIdealAnswer": "A complete model sentence in English answering the question."
    }
  ]
}`,`Level: ${e}. Topic/Genre preference: "${t||`Una historia interesante con giro inesperado en la vida cotidiana, viajes o trabajo`}".
Ensure there are at least 5 annotations whose "phrase" matches exact substrings inside the paragraphs, and 4 openQuestions that require writing full sentences.`,n,{timeoutMs:2e4}),i=JSON.parse(r);return{id:`ai-story-${Date.now()}`,level:e,title:i.title||`Historia Generada por IA`,genre:i.genre||`Narrativa IA`,paragraphs:Array.isArray(i.paragraphs)&&i.paragraphs.length>0?i.paragraphs:[`Once upon a time...`],annotations:Array.isArray(i.annotations)?i.annotations:[],openQuestions:(Array.isArray(i.openQuestions)?i.openQuestions:[]).map((e,t)=>({id:`ai-sq-${Date.now()}-${t}`,questionEn:e.questionEn||`What happened in the story?`,questionEs:e.questionEs||`¿Qué ocurrió en la historia?`,targetStructureHint:e.targetStructureHint||`Escribe una frase completa en inglés.`,sampleIdealAnswer:e.sampleIdealAnswer||``}))}}async function N(e,t,n,r){let i=x(),a=await A(`You are a practical, real-world English coach evaluating a Spanish student's written answer to a reading comprehension & reflection question (Level ${r}).
CRITICAL RULE — NON-PEDANTIC ORTHOGRAPHY:
The student uses English for everyday life and work, NOT academic proofreading.
- NEVER mark missing or extra hyphens as errors (e.g., "second hand" vs "second-hand", "well known" vs "well-known" are 100% VALID).
- NEVER mark missing apostrophes in contractions ("dont", "cant", "im"), capitalization, commas/periods, or minor 1-letter keyboard typos as errors.
- ONLY report real grammatical, verb tense, preposition, word order, or vocabulary mistakes in "errorsFound".

Evaluate BOTH:
1) Whether their answer makes sense according to the story.
2) Real grammatical, preposition, or vocabulary errors in their sentence (ignoring trivial punctuation/hyphens).
Return ONLY valid JSON:
{
  "isContentAccurate": true,
  "scoreOutOf10": 8,
  "correctedUserSentence": "The student's sentence with real grammar/vocabulary errors fixed",
  "b2UpgradeSentence": "How a B2/B2+ native speaker would express the same idea using rich grammar/phrasal verbs",
  "feedbackEs": "Explicación clara y directa en español sobre si ha respondido bien a la pregunta y qué tal la gramática práctica (sin ser tiquismiquis con guiones o puntuación)",
  "errorsFound": [
    {
      "wrong": "exact real grammar/vocabulary error from student",
      "right": "corrected part",
      "whyEs": "Por qué estaba mal explicado en español"
    }
  ]
}`,`Story Text:
"""
${e.join(`

`)}
"""
Question: "${t}"
Student's Written Answer: "${n}"`,i,{timeoutMs:2e4}),o=JSON.parse(a),s=Array.isArray(o.errorsFound)?o.errorsFound:[],c=s.filter(e=>!j(e.wrong||``,e.right||``)),l=typeof o.scoreOutOf10==`number`?o.scoreOutOf10:8;return s.length>0&&c.length===0&&l<9&&(l=9.5),{isContentAccurate:o.isContentAccurate!==!1,scoreOutOf10:l,correctedUserSentence:o.correctedUserSentence||n,b2UpgradeSentence:o.b2UpgradeSentence||n,feedbackEs:o.feedbackEs||`Respuesta revisada.`,errorsFound:c}}async function P(e,t=50,n=[]){let r=x(),i=await A(`You are a native British English teacher creating practical vocabulary cards for a Spanish speaker.
The user requested vocabulary on: "${e}".
Generate ${t} distinct, useful vocabulary items or expressions.
CRITICAL INSTRUCTION: Do NOT include any of these words that the user already learned:
${n.slice(0,120).join(`, `)}

Return ONLY valid JSON with this exact structure:
{
  "words": [
    {
      "es": "Traducción clara y directa en español cotidiano",
      "en": "English word, past verb, or expression (lowercase unless proper noun)",
      "acceptedAnswers": ["en", "alternative form without to", "synonym"],
      "pron": "Pronunciación fonética escrita en español con tildes para leerla tal cual (ej. 'uént', 'túk', 'nó-ledzh', 'bi-jéi-vior')",
      "partOfSpeech": "verb" | "noun" | "adjective" | "connector" | "expression",
      "exampleEn": "Natural everyday British English sentence using the word",
      "exampleEs": "Traducción natural al español de la frase"
    }
  ]
}`,`Generate ${t} new words for topic: "${e}". Make sure phonetic pronunciations are in Spanish syllables with tildes on stressed syllables (e.g. 'nó-ledzh', 'túk', 'uént').`,r,{timeoutMs:2e4}),a=JSON.parse(i);return(Array.isArray(a.words)?a.words:[]).map(t=>({es:t.es||``,en:(t.en||``).trim(),acceptedAnswers:Array.isArray(t.acceptedAnswers)&&t.acceptedAnswers.length>0?t.acceptedAnswers:[(t.en||``).trim()],pron:t.pron||``,category:e.toLowerCase().includes(`pasado`)?`past_verbs`:`custom_ai`,partOfSpeech:t.partOfSpeech||(e.toLowerCase().includes(`verbo`)?`verb`:`noun`),exampleEn:t.exampleEn||``,exampleEs:t.exampleEs||``}))}async function F(e,t){let n=x(),r=await A(`You are a British English tutor. The student is reading a text and encountered a word or expression they don't know: "${e}".
Provide a concise, practical breakdown for a Spanish speaker.
Return ONLY valid JSON:
{
  "meaningEs": "Significado exacto en español dentro de este contexto",
  "pron": "Pronunciación fonética en español con tildes (ej. 'nó-ledzh')",
  "partOfSpeech": "verbo / sustantivo / adjetivo / conector / phrasal verb",
  "exampleEn": "Another natural short sentence using this word",
  "exampleEs": "Traducción al español de la frase"
}`,`Word: "${e}". Context in story: "${t.slice(0,300)}"`,n,{timeoutMs:2e4}),i=JSON.parse(r);return{meaningEs:i.meaningEs||`Significado no disponible`,pron:i.pron||``,partOfSpeech:i.partOfSpeech||`palabra`,exampleEn:i.exampleEn||``,exampleEs:i.exampleEs||``}}function I(e){let t=e.replace(/\r\n?/g,`
`).trim();if(!t)return[];let n=t.split(/\n\s*\n+/).map(e=>e.split(`
`).map(e=>e.trim()).filter(Boolean)).filter(e=>e.length>0),r=[];for(let e=0;e<n.length;e++){let t=n[e];t.length===1&&/^\[.*\]$/.test(t[0])?e+1<n.length&&(n[e+1]=[t[0],...n[e+1]]):r.push(t)}let i=[];for(let e of r)if(e.length<=8)i.push(e.join(`
`));else for(let t=0;t<e.length;t+=4)i.push(e.slice(t,t+4).join(`
`));return i}async function L(e,t){if(t.length===0)return[];let n=x(),r=[],i=new Map,a=t.map(e=>{let t=e.toLowerCase().replace(/\s+/g,` `).trim(),n=i.get(t);if(n!==void 0)return n;let a=r.length;return i.set(t,a),r.push(e),a}),o=r.map((e,t)=>`[${t+1}]\n${e}`).join(`

`),s=await A(`You are a bilingual English-to-Spanish language tutor creating an educational Spanish comprehension guide for numbered English stanzas.
For EVERY numbered stanza (1 to ${r.length}), write its natural Spanish translation preserving line breaks, plus a short Spanish section label and optional 1-sentence slang/nuance note.
CRITICAL: Output ONLY Spanish text inside "translationEs" and "noteEs" — NEVER copy or repeat the original English lines. Do NOT censor romantic or street slang meaning.
Return ONLY valid JSON with this exact shape:
{
  "stanzas": [
    {
      "index": 1,
      "labelEs": "Estrofa 1 / Pre-estribillo / Estribillo / Puente / Outro",
      "translationEs": "Traducción natural al español línea por línea",
      "noteEs": "Apunte breve en español explicando jerga, doble sentido o matiz si aporta valor; cadena vacía si es directa"
    }
  ]
}`,`Provide the Spanish educational translation and optional slang note for all ${r.length} numbered stanzas:\n\n${o}`,n,{temperature:.2,timeoutMs:3e4}),c=JSON.parse(s),l=Array.isArray(c.stanzas)?c.stanzas:[];if(!l.some(e=>(e?.translationEs||``).trim().length>0))throw Error(`El proveedor de IA bloqueó o devolvió vacía la traducción de las estrofas. Prueba otro modelo en Ajustes IA.`);let u=r.map((e,t)=>{let n=l.find(e=>e?.index===t+1)||l[t];return{labelEs:(n?.labelEs||``).trim(),translationEs:(n?.translationEs||``).trim(),noteEs:(n?.noteEs||``).trim()}});return t.map((e,t)=>{let n=a[t],r=u[n];return{id:`ls-${t+1}`,labelEs:r?.labelEs||`Estrofa ${t+1}`,originalEn:e,translationEs:r?.translationEs||``,noteEs:r?.noteEs||``}})}async function R(e,t){if(t&&t.length>0)return L(e,t.map(e=>e.originalEn));let n=await y(e);if(!n||!n.plainLyrics.trim())throw Error(`No se encontró la letra en LRCLIB para esta canción. Usa "¿La IA ha fallado en la letra o sentido? Corregir aquí" para pegarla manualmente.`);return L(e,I(n.plainLyrics.slice(0,8e3)))}var z=new Set([`a`,`an`,`the`,`to`,`of`,`in`,`on`,`at`,`for`,`and`,`or`,`my`,`your`,`me`,`you`,`it`,`is`,`be`]);function B(e){return e.toLowerCase().replace(/[’‘`]/g,`'`).replace(/[^a-z0-9'\s]/g,` `).replace(/\s+/g,` `).trim()}function V(e){if(!e)return!1;let t=e.trim();return t.length>=120||t.split(/\r?\n/).map(e=>e.trim()).filter(Boolean).length>=3}function H(e,t){let n=B(e),r=B(t);if(!n||!r)return!1;if(r.includes(n))return!0;let i=n.replace(/'/g,``),a=r.replace(/'/g,``);if(i&&a.includes(i))return!0;let o=i.split(` `).filter(Boolean),s=o.length>1?o.filter(e=>!z.has(e)&&e.length>=2):o;if(s.length===0)return!1;let c=a.split(` `).filter(Boolean);return s.every(e=>{let t=e.slice(0,Math.max(3,e.length-2));return c.some(n=>n===e||n.startsWith(t))})}async function U(e,t,n,r,i,a){let s=x(),c=i||null;if(!c&&t===`series`)try{c=await o(e,n)}catch{}let l=t===`song`&&V(r),u=a||null;if(t===`song`&&!u&&!l)try{u=await y(e)}catch{}let d=t===`song`?u?.plainLyrics?u.plainLyrics.slice(0,8e3):l?r.trim().slice(0,8e3):``:``,f=d.slice(0,6e3),p=!f&&!c&&!r?.trim(),m=t===`series`?`TV series episode`:t===`movie`?`movie / film`:`song / music track`,h=c?`
=== VERIFIED OFFICIAL EPISODE DATA (From Live TV Database) ===
Show: "${c.showName}"
Episode: Season ${c.season}, Episode ${c.number} — "${c.episodeName}"
Official Synopsis: "${c.summary}"
Air date: ${c.airdate||`Recent`}
MANDATORY: You MUST translate and adapt this official synopsis into Spanish for "synopsisEs" and base your questions and vocabulary directly on this confirmed plot, characters, and events!
`:f?`
=== VERIFIED SONG LYRICS ${u?`(LRCLIB: "${u.trackName}" by ${u.artistName})`:`(Provided by user)`} ===
"""
${f}
"""
MANDATORY LYRIC GROUNDING RULES (ZERO HALLUCINATIONS):
1. Base "synopsisEs" STRICTLY on what these exact lyrics actually say, mean, and express. NEVER invent metaphors or themes based on words in the song title!
2. EVERY single item in "words" MUST appear verbatim (or inflected) inside the lyrics above. NEVER invent words that are not in the lyrics.
3. For each word, "sceneContextEn" MUST quote the exact lyric line(s) from above where that word appears.
4. All 3 "questions" MUST be grounded in what these lyrics actually say, the situation/emotion they describe, or the student's reaction to them.
`:``,g=t===`song`?`
CRITICAL RULES FOR SONGS AGAINST HALLUCINATIONS:
1. NEVER GUESS A SONG'S MEANING FROM WORDS IN ITS TITLE:
   - Song titles are often metaphors, inside references, or aesthetics (e.g. a song with flower/color words in the title may actually be about desire, heartbreak, loyalty, nightlife, or street life).
   - If VERIFIED SONG LYRICS are provided above, follow them 100% strictly.
   - If NO verified lyrics are provided above:
     * If you have web search available, search and verify the real lyrics of "${e}" first.
     * If you do NOT have verified lyrics and are NOT 100% certain of the real lyrics, DO NOT fabricate lyric lines, themes, or vocabulary. Set "synopsisEs" to an honest note in Spanish explaining that the exact lyrics of "${e}" could not be verified automatically and advising the user to paste the lyrics in "Corregir aquí", and keep vocabulary strictly limited to expressions you are genuinely certain appear in the track (or common music-listening vocabulary clearly labelled).
2. STRICTLY HONOR USER CORRECTIONS & PASTED LYRICS:
   - If the user pasted lyrics or corrected the meaning, follow the user's text 100%.`:`
CRITICAL RULES AGAINST REFUSALS & HALLUCINATIONS:
1. STRICT ZERO-TOLERANCE PROHIBITION ON REFUSALS:
   - NEVER EVER reply with refusal text like "Lo siento, no dispongo de información...", "No tengo datos sobre este episodio...", "I do not have enough information...", or "As an AI, I cannot...".
   - The user is using this app to study English. A refusal is a fatal bug in the user experience.
   - If the season or episode is brand new, very recent, or not in your pre-training memory:
     * If VERIFIED OFFICIAL EPISODE DATA is provided above, USE IT 100%.
     * If NO verified data was found and the user provided no notes, use web search if available; otherwise, use the authentic universe, core characters, themes, and conflicts of "${e}" to generate a realistic, immersive scenario in Spanish, and extract authentic colloquial/street English words and questions fitting that world.

2. DISTINGUISH ADAPTATIONS CAREFULLY:
   - "The Gentlemen" Netflix TV series (Guy Ritchie): Stars Eddie Horniman (Duke of Halstead / Theo James), Susie Glass (Kaya Scodelario), Bobby Glass (Ray Winstone), Freddy Horniman (Daniel Ings), Geoff Seacombe (Vinnie Jones).
     * Season 1: Eddie inherits the Halstead estate, uncovers the weed empire underneath, and pays off Freddy's debt.
     * Season 2: Eddie and Susie expand their criminal empire into Europe and Italy:
       - S2 Episode 1 ("The Road to Kingdom"): Eddie hosts a lavish, high-stakes shooting party at Halstead estate with Italian mafia figures and an Arab Sheikh to secure political peerage and international distribution.
       - S2 Episode 2 ("There's a Rat in the Kitchen"): Eddie travels to Milan alongside Susie Glass to strike a dangerous pact with Mafia boss Marco Moretti, while back in England Freddy deals with recovery and sudden betrayals.
     * CRITICAL: Do NOT confuse with the 2019 movie! Mickey Pearson (Matthew McConaughey) and Ray (Charlie Hunnam) are from the 2019 MOVIE, NOT the Netflix series! In the Netflix series the protagonists are always Eddie Horniman and Susie Glass.

3. STRICTLY HONOR USER CORRECTIONS:
   - If the user provides notes or corrections about what actually happened, your synopsis, vocabulary and questions MUST be 100% faithful to the user's notes and the real characters. Never invent imaginary plots when the user gave real details.`,_=await k(`You are a native British English linguist and pop culture tutor.
The student is watching or listening to:
- Title: "${e}"
- Media Type: ${t} (${m})
${t===`series`?`- Episode / Season / Chapter: "${n}"`:t===`song`?`- Artist / Scope: "${n||`Canción completa`}"`:`- Scope: Full movie ("${n||`Película completa`}")`}
${r&&!l?`- Additional user notes / context: "${r}"`:``}
${h}
${g}

4. AUTHENTIC UK / GENRE VOCABULARY:
   - Pick genuine slang, idioms or expressions from the real dialogue or lyrics of that work.

Generate a rich, authentic study session for this specific work.
You must provide:
1. "synopsisEs": A concise 2-3 sentence summary in Spanish of what happens in this episode/movie or what this song is actually about (its real tone, story, or message based on the lyrics).
2. "words": 6 to 8 UNCOMMON, colloquial, slang, idiomatic, phrasal verb, lyrical metaphor or distinctive English words/phrases actually used in this work. (Do NOT include basic A1/A2 words like "house", "car", "eat").
   For each word:
   - "id": "mw-1", "mw-2", etc.
   - "wordEn": English word, phrasal verb or idiom (if verified lyrics are provided, MUST appear in those lyrics!)
   - "pron": Phonetic guide in Spanish syllables with tildes (e.g. "kə-lét-ə-rəl", "gí-ser", "lé-və-ridzh")
   - "partOfSpeech": "noun" | "verb" | "adjective" | "expression" | "slang"
   - "acceptedMeaningsEs": array of accepted short Spanish meanings/translations the student might type (e.g. ["garantía", "aval", "fianza", "prenda"])
   - "primaryMeaningEs": clear definition in Spanish
   - "sceneContextEn": exact lyric line or sample sentence showing how it is used in context
   - "sceneContextEs": natural Spanish translation of that sentence
   - "explanationWhyEs": why it is used here, nuance or street usage
3. "questions": 3 EASYGOING, CONVERSATIONAL comprehension questions in everyday B1/B2 English — just like chatting casually with a friend who asks you about the show, movie, or song.
   STRICT RULES FOR QUESTIONS (VERY IMPORTANT):
   - Keep every question SHORT, CLEAR, and DOWN-TO-EARTH (max ~15 words in "questionEn").
   - Someone who just watched or listened to it must be able to answer effortlessly in 1–2 simple sentences.
   - Ask about clear main events, simple character feelings/actions, or (for songs) what the song actually talks about, its mood/story, or a casual personal opinion.
   - STRICTLY FORBIDDEN: NO academic or literary-criticism questions, NO comparative essays, NO complex or formal vocabulary (NEVER use words like "depiction", "villainy", "pivotal", "alter the traditional", "descent into", "portrayal", "subvert", "juxtaposition", "thematic").
   For each question:
   - "id": "mq-1", "mq-2", "mq-3"
   - "questionEn": Short, casual question in everyday English
   - "questionEs": Natural, casual translation in Spanish
   - "sceneHintEs": Friendly, concrete 1-line memory cue in plain Spanish (e.g. "Recuerda la escena del bar cuando..." o "Piensa en el estribillo...") — NO essay instructions
   - "sampleIdealAnswerEn": Short, natural 1–2 sentence conversational answer in everyday B1/B2 English
   - "targetGrammarHint": Simple grammar tip in Spanish (e.g. "Responde en 1 o 2 frases sencillas usando Past Simple" o "Usa Present Simple para hablar del mensaje")

Return ONLY valid JSON matching this structure.`,t===`series`?`Generate episode analysis for "${e}" - "${n}". Keep vocabulary interesting/colloquial, and keep the 3 questions super relaxed, short, and conversational (like a friend asking what happened).`:t===`movie`?`Generate movie analysis for the film "${e}". Keep vocabulary interesting/colloquial, and keep the 3 questions super relaxed, short, and conversational (like a friend asking what happened).`:`Generate song analysis for the song "${e}". ${f?`Use ONLY the verified lyrics provided above for synopsisEs, words (exact terms from those lyrics + exact lyric lines in sceneContextEn), and questions.`:`Verify the real lyrics before analyzing; never guess the meaning from words in the title.`} Keep the 3 questions super relaxed, short, and conversational.`,s,{temperature:.2,useGoogleSearch:p,timeoutMs:p?32e3:25e3}),v=JSON.parse(_.json),b=(v.synopsisEs||``).trim(),S=/no dispongo|no poseo|no tengo informaci[oó]n|lo siento|i do not have|cannot provide|sin informaci[oó]n/i.test(b);t===`song`?b||=f?`Análisis de "${e}" basado directamente en su letra real y expresiones principales.`:`No se pudo verificar automáticamente la letra exacta de "${e}". Usa "Corregir aquí" para pegar la letra real o buscarla y evitar errores.`:(!b||S)&&(b=c?.summary?`En "${c.episodeName}" (${c.showName} T${c.season}E${c.number}): ${c.summary}`:`${t===`series`?`Episodio ambientado`:`Película ambientada`} en el universo de ${e}, donde los personajes se enfrentan a intensas situaciones características de la trama.`);let C=Array.isArray(v.words)?v.words.map((e,t)=>({id:e.id||`mw-${t+1}`,wordEn:(e.wordEn||``).trim(),pron:e.pron||``,partOfSpeech:e.partOfSpeech||`expression`,acceptedMeaningsEs:Array.isArray(e.acceptedMeaningsEs)&&e.acceptedMeaningsEs.length>0?e.acceptedMeaningsEs:[e.primaryMeaningEs||``],primaryMeaningEs:e.primaryMeaningEs||``,sceneContextEn:e.sceneContextEn||``,sceneContextEs:e.sceneContextEs||``,explanationWhyEs:e.explanationWhyEs||``})):[],w=C;if(t===`song`&&f&&C.length>0){let e=C.filter(e=>H(e.wordEn,f));e.length>=3&&(w=e)}let T=`unverified`,E=`Sin letra/ficha verificada`;u?(T=`verified_lyrics`,E=`Letra real verificada (${u.trackName} — ${u.artistName})`):l?(T=`user_lyrics`,E=`Basado en la letra que pegaste`):c?(T=`verified_tv`,E=`Ficha oficial TVMaze (S${c.season}E${c.number})`):_.usedWebSearch?(T=`web_search`,E=`Contrastado con búsqueda web de Gemini`):r?.trim()&&(T=`user_lyrics`,E=`Basado en tus notas`);let D;if(t===`song`&&d){let t=I(d);if(t.length>0)try{D=await L(e,t)}catch{D=t.map((e,t)=>({id:`ls-${t+1}`,labelEs:`Estrofa ${t+1}`,originalEn:e,translationEs:``,noteEs:``}))}}return{id:`media-session-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,createdAt:Date.now(),mediaTitle:e,mediaType:t,episodeOrPart:n,synopsisEs:b,words:w,questions:Array.isArray(v.questions)?v.questions.map((e,n)=>({id:e.id||`mq-${n+1}`,questionEn:e.questionEn||``,questionEs:e.questionEs||``,sceneHintEs:e.sceneHintEs||``,sampleIdealAnswerEn:e.sampleIdealAnswerEn||``,targetGrammarHint:e.targetGrammarHint||(t===`song`?`Responde en inglés usando expresiones de la canción.`:`Escribe tu respuesta en inglés en pasado.`)})):[],...D?{lyricStanzas:D}:{},sourceStatus:T,sourceLabel:E}}async function W(e,t,n,r,i){let a=x(),o=await A(`You are a friendly, non-pedantic British English teacher correcting a student's casual answer about a TV show / movie / song.
Work/Title: "${e}" (${t})
Question: "${n}"
Reference Answer: "${i}"
Student's Answer in English: "${r}"

Evaluate the student's answer in an encouraging, practical way:
1. Is the content generally accurate or reasonable for this episode, movie, or song's meaning (or a valid personal opinion)? Do NOT expect a long academic essay—1 or 2 simple sentences are totally fine.
2. Correct clear grammar, spelling, tense, and vocabulary mistakes (ignore minor punctuation like missing commas or hyphens).
3. Provide a fair score from 1 to 10.
4. Provide a clean corrected version of the user's sentence.
5. Provide a natural everyday British English / B2 upgrade sentence (keep it conversational, not stiff/academic).
6. List all errors found: { wrong, right, whyEs }.
7. Provide encouraging and clear feedback in Spanish.

Return ONLY a valid JSON object:
{
  "isContentAccurate": true,
  "scoreOutOf10": 8,
  "correctedUserSentence": "Sentence without mistakes",
  "b2UpgradeSentence": "Natural native British phrasing",
  "feedbackEs": "Feedback en español claro",
  "errorsFound": [
    {
      "wrong": "word or phrase with error",
      "right": "correction",
      "whyEs": "explicación en español"
    }
  ]
}`,`Evaluate: "${r}" for question: "${n}" in "${e}" (${t})`,a,{timeoutMs:2e4}),s=JSON.parse(o);return{isContentAccurate:s.isContentAccurate??!0,scoreOutOf10:s.scoreOutOf10??7,correctedUserSentence:s.correctedUserSentence||r,b2UpgradeSentence:s.b2UpgradeSentence||i,feedbackEs:s.feedbackEs||`Respuesta revisada.`,errorsFound:Array.isArray(s.errorsFound)?s.errorsFound:[]}}function G(e,t){let n=e=>e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[.,/#!$%^&*;:{}=\-_`~()?"'’]/g,``).trim(),r=n(e);return r?t.some(e=>{let t=n(e);if(!t)return!1;if(r===t||r.includes(t)||t.includes(r))return!0;let i=r.split(/\s+/).filter(e=>e.length>2),a=t.split(/\s+/).filter(e=>e.length>2);return i.some(e=>a.includes(e))}):!1}async function K(e,t,n){let r=x(),i=await A(`You are a supportive British English writing coach helping a Spanish speaker improve both natural expression and EXACT SPELLING.
CRITICAL RULE:
- Detect ALL real spelling mistakes in "spellingMistakes" (e.g. "nigth" -> "night", "cristmash" -> "Christmas", "writting" -> "writing", wrong double letters, silent letters like -ght, ie/ei swaps, missing letters, lowercase "i" -> "I"). Give a very short, memorable trick in Spanish in "ruleEs".
- Put grammar, verb tense, preposition, word-order, and false-friend corrections in "grammarCorrections" with a clear Spanish explanation.
- Do NOT invent mistakes when the text is correct.
Return ONLY valid JSON matching this exact shape:
{
  "scoreOutOf100": 80,
  "estimatedLevel": "B1+",
  "generalFeedbackEs": "Resumen directo y motivador en español (2-3 frases).",
  "correctedVersionEn": "The student's text with every spelling and grammar error fixed.",
  "naturalUpgradeEn": "A more natural B2 version keeping the student's ideas.",
  "spellingMistakes": [
    { "wrong": "nigth", "right": "night", "ruleEs": "En -ight siempre va G-H-T." }
  ],
  "grammarCorrections": [
    { "original": "I went to home", "correction": "I went home", "explanationEs": "Con home no se pone 'to'." }
  ]
}`,`Target Level: ${n}
Question asked to the student: "${t}"
Student's written answer:
"""
${e}
"""
Check every single word for spelling errors and grammar errors.`,r,{timeoutMs:2e4}),a=JSON.parse(i),o=(Array.isArray(a.spellingMistakes)?a.spellingMistakes:[]).filter(e=>typeof e?.wrong==`string`&&typeof e?.right==`string`&&e.wrong.trim().length>0&&e.right.trim().length>0&&e.wrong.trim()!==e.right.trim()).map(e=>({wrong:e.wrong.trim(),right:e.right.trim(),ruleEs:e.ruleEs?.trim()||`Revisa el orden exacto de las letras.`})),s=(Array.isArray(a.grammarCorrections)?a.grammarCorrections:[]).filter(e=>typeof e?.original==`string`&&typeof e?.correction==`string`&&e.original.trim().length>0&&e.correction.trim().length>0&&e.original.trim()!==e.correction.trim()).map(e=>({original:e.original.trim(),correction:e.correction.trim(),explanationEs:e.explanationEs?.trim()||`Forma más natural en inglés.`}));return{scoreOutOf100:typeof a.scoreOutOf100==`number`?a.scoreOutOf100:78,estimatedLevel:a.estimatedLevel||n,generalFeedbackEs:a.generalFeedbackEs||`Texto revisado correctamente.`,correctedVersionEn:a.correctedVersionEn||e,naturalUpgradeEn:a.naturalUpgradeEn||e,spellingMistakes:o,grammarCorrections:s}}export{F as a,P as c,R as d,S as f,n as g,o as h,K as i,U as l,v as m,W as n,E as o,y as p,N as r,M as s,G as t,x as u};