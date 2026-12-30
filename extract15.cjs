const fs=require('fs'),ff=(args,input)=>require('child_process').execFileSync('ffmpeg',['-loglevel','error','-y',...args],{input})
let buf=ff(['-i','crest15.png','-pix_fmt','rgba','-f','rawvideo','-']),runs=[]
for(let y=0;y<322;y++){
 let last=-1,a=0
 for(let x=0;x<=322;x++){
 let i=(322*y+x)*4,d=Math.hypot(x-159.7,y-160.5)
 if(x<322)buf[i+3]=Math.round(255*Math.min(1,Math.max(0,159.35-d)))
 let z=buf[i+1],c=d>158.9?-1:z<62?1:z<113?2:z<174?3:0
 if(c!=last){if(last>=0)runs.push([a,y,x,last]);last=c;a=x}
 }}
fs.writeFileSync('badge15.json',JSON.stringify(runs))
ff(['-f','rawvideo','-pix_fmt','rgba','-s','322x322','-i','-','-frames:v','1','seal15.png'],buf)
