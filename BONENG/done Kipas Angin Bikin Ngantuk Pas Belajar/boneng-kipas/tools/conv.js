const sharp=require(require('child_process').execSync('npm root -g').toString().trim()+'/sharp');
const fs=require('fs');
(async()=>{for(const f of fs.readdirSync('rig').filter(x=>x.endsWith('.svg'))){
  await sharp(Buffer.from(fs.readFileSync('rig/'+f)),{density:72}).png().toFile('rig/'+f.replace('.svg','.png'));}
console.log(fs.readdirSync('rig').filter(x=>x.endsWith('.png')).length,'png');})().catch(e=>{console.error(e.message);process.exit(1)});
