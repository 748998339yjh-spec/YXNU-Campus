const fs=require('fs'),zl=require('zlib')
module.exports=groups=>{
let J={asset:{version:'2.0',generator:'YXNU / panorama study'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[{doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.95}}],buffers:[],bufferViews:[],accessors:[]},bins=[],off=0
for(let [name,a] of Object.entries(groups)){
if(a.some(v=>!Number.isFinite(v)))throw Error(name);console.log(name,a.length/10);let count=a.length*.3,bin=Buffer.alloc(count*16),min=[Infinity,Infinity,Infinity],max=min.map(x=>-x),m=0
for(let j=0;j<a.length;j+=10)for(let k=0;k<9;k+=3){
let p=j+k
for(let [i,v] of [a[p],a[p+2],-a[p+1]].entries()){let u=Math.fround(v);min[i]=Math.min(min[i],u);max[i]=Math.max(max[i],u);bin.writeFloatLE(u,m);m+=4}
for(let shift of [16,8,0])bin[m++]=Math.round(((a[j+9]>>shift&255)/255)**2.2*255);bin[m++]=255}
let i=bins.length
J.nodes.push({name,mesh:i});J.scenes[0].nodes.push(i);J.meshes.push({name,primitives:[{attributes:{POSITION:2*i,COLOR_0:2*i+1},material:0}]})
J.bufferViews.push({buffer:0,byteOffset:off,byteLength:bin.length,byteStride:16,target:34962})
J.accessors.push({bufferView:i,componentType:5126,count,type:'VEC3',min,max},{bufferView:i,componentType:5121,count,type:'VEC4',normalized:true,byteOffset:12})
bins.push(bin);off+=bin.length}
J.buffers=[{byteLength:off}];let json=JSON.stringify(J);json+=' '.repeat((4-Buffer.byteLength(json)%4)%4)
let u32=(...v)=>Buffer.from(new Uint32Array(v).buffer),raw=Buffer.concat(bins)
const glb=Buffer.concat([u32(0x46546c67,2,28+Buffer.byteLength(json)+off,Buffer.byteLength(json),0x4e4f534a),Buffer.from(json),u32(off,0x004e4942),raw])
if(process.env.YXNU_WEB_ONLY)return require('./web.cjs')(glb)
fs.writeFileSync('YXNU-Campus-16.glb',glb)
fs.writeFileSync('YXNU-Campus-16.html',fs.readFileSync('viewer15.txt','utf8').replace('SEAL14',fs.readFileSync('seal15.png').toString('base64')).replace('FORESTSTART',(off-bins.at(-1).length)/4).replace('CAMERA_FRAMES',JSON.stringify(JSON.parse(fs.readFileSync('flight16.json')).frames)).replace('GZIPDATA',zl.gzipSync(raw).toString('base64')))
}

