const fs=require('fs'),assert=require('assert'),b=fs.readFileSync('YXNU-Campus-16.glb'),s=fs.readFileSync('YXNU-Campus-16.html','utf8')
const l=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,l+20)),raw=b.subarray(l+28)
assert(b.readUInt32LE(8)===b.length&&raw.length===j.buffers[0].byteLength)
assert(require('zlib').gunzipSync(Buffer.from(s.split("atob('")[1].split("'")[0],'base64')).equals(raw))
new Function(s.split('<script>')[1].split('</script>')[0])
console.log(j.nodes.length,raw.length/48)
const positions=new Float32Array(raw.buffer,raw.byteOffset,raw.length/4)
let tiles
eval(s.slice(s.indexOf('function groundMap'),s.indexOf('function toggle()'))+`
groundMap()
for(let [x,y,old] of starts){let z=floorAt(x,y,old);if(Math.abs(old-z)>1)console.log('spawn',x,y,old,z)}
for(let [x,y,h,dx,dy,n] of [[-451,-247,0.54,0,0.1,1660],[-495,-211,0.24,0.1,0,1180],[-5.561200387870301,583.1936746301382,11.16,0.05728674601004813,-0.08196480178454796,1330],[-451,-184,0.27,0.1,0,490],[32.583000405030496,539.0912943557032,15.0635,0.09758845978728833,0.03493270915971687,220],[17.25646862371138,529.5993280917401,14.927,-0.0660518167817568,-0.08005474650575589,180]]){
let low=h,high=h,peak=0
for(let i=0;i<n;i++){
let z=floorAt(x,y,h);if(blocked(x,y))throw Error("obstacle");if(z<h-.65){throw Error(['drop',x,y,z,h])}
peak=Math.max(peak,Math.abs(z-h));low=Math.min(low,z);high=Math.max(high,z);h=z;x+=dx;y+=dy}
console.log('endpoint / min / max / max delta',x,y,low,high,peak)}
`)
