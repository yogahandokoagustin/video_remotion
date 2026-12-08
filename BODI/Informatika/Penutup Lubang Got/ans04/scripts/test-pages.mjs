import {createTikTokStyleCaptions} from '@remotion/captions';
import fs from 'fs';
const {captions}=JSON.parse(fs.readFileSync('src/data/captions.json','utf8'));
for (const ms of [500,700,900]){
  const {pages}=createTikTokStyleCaptions({captions,combineTokensWithinMilliseconds:ms});
  const sizes=pages.map(p=>p.tokens.length);
  console.log(ms,'pages',pages.length,'max',Math.max(...sizes),'avg',(sizes.reduce((a,b)=>a+b)/pages.length).toFixed(2));
  if(ms===700) console.log(pages.map(p=>`${(p.startMs/1000).toFixed(2)}:${p.text.trim()}`).join(' | '));
}
