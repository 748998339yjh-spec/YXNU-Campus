// Pack millimetre deltas, with a single RGB value per triangle.
const fs=require('node:fs'), z=require('node:zlib'), assert=require('node:assert')
process.chdir(__dirname)
module.exports=glb=>{
const len=glb.readUInt32LE(12)
const mesh=JSON.parse(glb.subarray(20,20+len)),buf=glb.subarray(len+28)
const out=process.argv[2]||'dist'
fs.mkdirSync(out,{recursive:true})
const parts=[]
for(let base=0;base<buf.length;base+=48*180000){
 const size=Math.min(48*180000,buf.length-base),bin=Buffer.alloc(size),last=[0,0,0]
 let p=0
 for(let i=base;i<base+size;i+=16){
  for(let k=0;k<3;k++){
   const v=Math.round(buf.readFloatLE(i+4*k)*1000)
   let d=v-last[k];last[k]=v;d=d<0?-2*d-1:2*d
   while(d>127){bin[p++]=(d&127)|128;d>>>=7}
   bin[p++]=d
  }
  if(i%48===0){buf.copy(bin,p,i+12,i+15);p+=3}
  else assert.equal(buf.readUInt32LE(i+12),buf.readUInt32LE(i-i%48+12))
 }
 const chunk=z.gzipSync(bin.subarray(0,p),{level:6})
 const file='mesh-'+require('node:crypto').createHash('sha256').update(chunk).digest('hex').slice(0,16)+'.bin'
 fs.writeFileSync(out+'/'+file,chunk)
 parts.push([file,base,size,chunk.length])
}
const source=fs.readFileSync('viewer15.txt','utf8').replace('SEAL14',fs.readFileSync('seal15.png').toString('base64')).replace('CAMERA_FRAMES',JSON.stringify(JSON.parse(fs.readFileSync('flight16.json')).frames))
let html=source.replace('FORESTSTART',mesh.bufferViews.at(-1).byteOffset/4)
 .replace(/const raw=await .*\n/,'const raw=await download('+JSON.stringify(parts)+','+buf.length+')\n')
 .replace('<script>','<script>\n'+fs.readFileSync('download.js','utf8')+'\n')
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync(out+'/index.html',html)
console.log(parts.length,'chunks, bytes:',parts.reduce((a,b)=>a+b[3],0))
const env={fetch:async f=>new Response(fs.readFileSync(out+'/'+f)),wait:{},Response,DecompressionStream}
require('vm').runInNewContext(fs.readFileSync('download.js','utf8'),env)
env.download(parts,buf.length).then(raw=>{
 const b=Buffer.from(raw)
 for(let i=0;i<b.length;i+=4)if(i%16===12)assert.equal(b.readUInt32LE(i),buf.readUInt32LE(i))
 else assert(Math.abs(b.readFloatLE(i)-buf.readFloatLE(i))<.00056)
 console.log('All positions and colours checked')
})

}
