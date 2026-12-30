async function download(parts,total){
 const raw=new ArrayBuffer(total),pos=new Float32Array(raw),rgb=new Uint8Array(raw)
 let next=0,done=0
 async function worker(){
  while(next<parts.length){
   const [file,start,n]=parts[next++]
   let data
   for(let attempt=0;attempt<3;attempt++){
    try{
     const res=await fetch('./'+file)
     if(!res.ok)throw Error(res.status)
     data=new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
     break
    }catch(e){if(attempt===2)throw Error('加载失败，请刷新重试 · '+e.message)}
   }
   let p=0,last=[0,0,0]
   for(let i=start;i<start+n;i+=16){
    for(let k=0;k<3;k++){
     let v=0,shift=0,byte
     do{byte=data[p++];v|=(byte&127)<<shift;shift+=7}while(byte&128)
     last[k]+=(v>>>1)^-(v&1);pos[(i>>2)+k]=last[k]/1000
    }
    if(i%48===0){rgb[i+12]=data[p++];rgb[i+13]=data[p++];rgb[i+14]=data[p++];rgb[i+15]=255}
    else rgb.copyWithin(i+12,i-4,i)
   }
   if(p!==data.length)throw Error('数据不完整，请刷新重试')
   wait.textContent='正在加载校园　'+Math.round((done+=n)*100/total)+'%'
  }
 }
 await Promise.all([worker(),worker(),worker()])
 return raw
}
