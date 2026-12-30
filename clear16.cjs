const fs=require('fs'),buf=fs.readFileSync('YXNU-Campus-16.glb'),l=buf.readUInt32LE(12),j=JSON.parse(buf.subarray(20,20+l)),{frames}=require('./flight16.json')
let bin=new Float32Array(buf.buffer,buf.byteOffset+l+28,(buf.length-l-28)/4)
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],add=(a,b,s)=>a.map((x,i)=>x+b[i]*s),sat=x=>Math.min(1,Math.max(0,x))
function dist(o,a,b,c){
 let p=sub(o,a),e=sub(b,a),f=sub(c,a),u=dot(p,e),v=dot(p,f),r=dot(e,e),t=dot(e,f),w=dot(f,f),det=r*w-t*t
 let h=(u*w-v*t)/det,k=(v*r-u*t)/det
 if(h>=0&&k>=0&&h+k<=1)return Math.sqrt(Math.max(0,dot(p,p)-u*h-v*k))
 let edge=(p,e)=>Math.hypot(...add(p,e,-sat(dot(p,e)/(dot(e,e)||1))))
 return Math.min(edge(p,e),edge(p,f),edge(sub(o,b),sub(c,b)))}
let boxes=[]
for(let i=0;i<frames.length;i++){
 let a=frames[i].slice(0,3),b=i===frames.length-1?a:frames[i+1].slice(0,3)
 for(let k=0;k<=4;k++)boxes.push({p:add(a,sub(b,a),k/5),i,d:2})}
let cells=new Map(),key=(x,y,z)=>Math.floor(x/5)+Math.floor(y/5)*1000+Math.floor(z/5)*1000000
for(let obj of boxes){let id=key(...obj.p);if(!cells.has(id))cells.set(id,[]);cells.get(id).push(obj)}
let pt=i=>[bin[i],-bin[i+2],bin[i+1]]
for(let [n,v] of j.bufferViews.entries()){
for(let i=v.byteOffset/4;i<(v.byteOffset+v.byteLength)/4;i+=12){
let x=Math.min(bin[i],bin[i+4],bin[i+8])-2,X=Math.max(bin[i],bin[i+4],bin[i+8])+2,y=-Math.max(bin[i+2],bin[i+6],bin[i+10])-2,Y=-Math.min(bin[i+2],bin[i+6],bin[i+10])+2,z=Math.min(bin[i+1],bin[i+5],bin[i+9])-2,Z=Math.max(bin[i+1],bin[i+5],bin[i+9])+2
if(z>355||Z< -29)continue
for(let u=x;u<X+5;u+=5)for(let r=y;r<Y+5;r+=5)for(let w=z;w<Z+5;w+=5){
 let pts=cells.get(key(u,r,w));if(!pts)continue
 for(let a of pts){let p=a.p;if(p[0]<x||p[0]>X||p[1]<y||p[1]>Y||p[2]<z||p[2]>Z)continue
 let d=dist(p,pt(i),pt(i+4),pt(i+8))
 if(d<a.d){a.d=d;a.name=j.nodes[n].name}}}
}}
for(let t=0;t<frames.length;t+=20){let {i,d,name}=boxes.slice(t*5,t*5+100).sort((a,b)=>a.d-b.d)[0];console.log(i,d.toFixed(2),name||'clear')}
if(boxes.some(a=>a.d<.38))process.exitCode=1

