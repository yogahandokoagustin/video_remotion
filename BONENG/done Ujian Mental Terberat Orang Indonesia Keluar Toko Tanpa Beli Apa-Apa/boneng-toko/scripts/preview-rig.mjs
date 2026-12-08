import {createRequire} from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const sharp = require('sharp');
const L = (n)=>`public/boneng-rig/${n}.png`;
async function comp(names, out, bg='#FDE2C4'){
  const base = sharp({create:{width:1024,height:1024,channels:4,background:bg}});
  await base.composite(names.map(n=>({input:L(n)}))).png().toFile(out);
}
await comp(['body_base','arms_thinking','head_base','eyes_open','brows_raised','mouth_smile'],'/tmp/p1.png');
await comp(['body_walk_left','arms_peace','head_base','eyes_wink','brows_cheerful','mouth_a'],'/tmp/p2.png');
await comp(['body_walk_right','arms_wave','head_base','eyes_surprised','brows_raised','mouth_o'],'/tmp/p3.png');
await comp(['body_base','arms_cheerful','head_base','eyes_happy_arc','brows_cheerful','mouth_i'],'/tmp/p4.png');
await sharp({create:{width:2048,height:2048,channels:4,background:'#fff'}}).composite([
 {input:'/tmp/p1.png',left:0,top:0},{input:'/tmp/p2.png',left:1024,top:0},{input:'/tmp/p3.png',left:0,top:1024},{input:'/tmp/p4.png',left:1024,top:1024}]).resize(1400).png().toFile('/tmp/sheet.png');
