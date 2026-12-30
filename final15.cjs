const fs=require('fs'),{sin:S,cos:C,PI:P,hypot:L,abs:A,min,max,exp}=Math
let seed=192,R=()=> (seed=seed*16807%2147483647)/2147483647,cl=t=>min(1,max(0,t)),smooth=t=>cl(t)**2*(3-2*cl(t)),G='Terrain',groups={},tri=(a,b,c,col)=>{(groups[G]??=[]).push(...a,...b,...c,parseInt(col,16))},q=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col)}
const white='f7f1df',sand='d6c8ad',brick='b54f39',blue='28516a',glass='20616b',grey='7c807c',red='cf7158',gold='d2a24b',road='928b81',green='688e45'
let origin=[0,0],ang=0,frame=(x=0,y=0,a=0)=>{origin=[x,y];ang=a},pt=(x,y,z)=>[origin[0]+x*C(ang)-y*S(ang),origin[1]+x*S(ang)+y*C(ang),z]
const outlines=JSON.parse(fs.readFileSync('outline11.json','utf8').trim())
function glyph10(ch,pos,w,h,color,depth=0){
 let points=outlines[ch],edges=[],first,prev
 let X=points.map(p=>p[0]),Y=points.map(p=>p[1]),mx=min(...X),my=min(...Y),W=max(...X)-mx,H=max(...Y)-my
 for(let [x,y,t] of points){
 let p=[((x-mx)/W-.5)*w,(.5-(y-my)/H)*h]
 if(!t)first=p;else edges.push([prev,p])
 if(t&128)edges.push([p,first])
 prev=p}
 let levels=[...new Set(edges.flat().map(p=>p[1]))].sort((a,b)=>a-b)
 if(depth)for(let [a,c] of edges)q(pos(...a,0),pos(...c,0),pos(...c,depth),pos(...a,depth),'64182a')
 for(let i=1;i<levels.length;i++){
 let lo=levels[i-1],hi=levels[i],m=(lo+hi)/2
 let cut=edges.filter(([[a,b],[c,d]])=>(b>m)!=(d>m)).map(([[a,b],[c,d]])=>y=>a+(c-a)*(y-b)/(d-b)).sort((a,b)=>a(m)-b(m))
 for(let j=1;j<cut.length;j+=2){
 let l=cut[j-1],r=cut[j],a=pos(l(lo),lo,depth),b=pos(r(lo),lo,depth),c=pos(r(hi),hi,depth),d=pos(l(hi),hi,depth)
 if(r(lo)-l(lo)>1e-7)tri(a,b,c,color)
 if(r(hi)-l(hi)>1e-7)tri(a,c,d,color)
 }}}
// Image-derived runs for the physical signs, original RGB cutout for the end card.
const badgeRows=JSON.parse(fs.readFileSync('badge15.json','utf8'))
function badge(x,y,z,r){
 const p=(a,b,d)=>pt(x+r*(a-160)/159,y-r*d,z+r*(161-b)/159)
 for(let i=0;i<120;i++){
 let a=i*P/60,t=(v,h)=>pt(x+r*C(v),y-r*h,z+r*S(v))
 q(t(a,0),t(a+.05236,0),t(a+.05236,.035),t(a,.035),'851831')
 }
 for(let [a,b,e,c] of badgeRows)q(p(a,b,.035),p(e,b,.035),p(e,b+1,.035),p(a,b+1,.035),['f5f1ed','a71328','c43a47','d8acaa'][c])
}

function shape(x,y,z,w,d,h,c,n=4,f=1,rot=0){
let point=(i,t)=>{let a=i*2*P/n,u=n==4?[1,-1,-1,1][i%4]:C(a),v=n==4?[1,1,-1,-1][i%4]:S(a),k=(t?f:1)*.5;return pt(x+k*(w*u*C(rot)-d*v*S(rot)),y+k*(w*u*S(rot)+d*v*C(rot)),z+t*h)}
for(let i=0;i<n;i++){q(point(i,0),point(i+1,0),point(i+1,1),point(i,1),c);if(i>0&&i<n-1)tri(point(0,1),point(i,1),point(i+1,1),c)}}
let b=shape,disk=(x,y,z,r,h,c,n=32,f=1)=>b(x,y,z,r*2,r*2,h,c,n,f)
let pads=[],paths=[],trees=[],pad=(x,y,w,d,z,a=0,r=11)=>pads.push([x,y,w/2,d/2,z,a,r]),path=(w,...list)=>{for(let i=1;i<list.length;i++){let [x,y,z]=list[i-1],[u,v,h]=list[i],l=L(u-x,v-y);paths.push([x,y,z,(u-x)/l,(v-y)/l,h-z,l,w])}}
const main=-.11,E=(x,y=0)=>[x*C(main)-y*S(main),x*S(main)+y*C(main)]
const N=(u,v)=>[-C(.61)*u+S(.61)*v,570-S(.61)*u-C(.61)*v]
const zone=(x,y)=>[-20+(x-67)*C(.55)-(y-160)*S(.55),170+(x-67)*S(.55)+(y-160)*C(.55)]
pad(0,0,33,33,0);pad(-175,-85,209,124,-10,-.9,9)
pad(9,-108,107,141,-8,P/2-.1)
pad(...E(134,-87),69,116,-5,main);pad(...E(196,-176),50,124,-6,main)
pad(...E(262,-181),70,139,-5,main);pad(...E(328,0),65,165,-3,main)
pad(...zone(67,133),193,80,18,.55);pad(...zone(67,202),190,58,23,.55)
pad(-53,59,60,36,13,-.26);pad(104,116,118,80,8,.71)
pad(-242,102,144,117,6,-.25)
pad(-75,-266,48,45,13)

pad(-135,446,158,42,14,.61)
pad(144,287,64,117,18,.1)
pad(91,384,56,96,20,.69)
for(let [x,y,a] of [[-391,6,.12],[-303,18,.16],[-444,56,-1.07],[-479,35,-1.07],[-330,107,1.56],[-335,191,1.24],[-244,213,.33],[-227,274,.39],[-430,172,-.5]])pad(x,y,79,23,5,a)
pad(-436,-209,162,114,0,0,14)
pad(-515,-220,61,105,0)
pad(-414,-147,120,56,0)
pad(-449,-69,117,59,11)
pad(-470,-337,90,48,7)
pad(-370,-155,32,75,0)
pad(-389,-298,52,78,3)
const ponds=[[-423,-237,54,13,-1.65],[-391,-289,14,12,-1.3],[-75,302,16,38,18]]
path(16,[0,0,0],[...E(160),-2],[...E(336),-3])
path(10,[0,0,0],[-85,4,-2],[-119,5,-3],[-162,25,-2],[-213,32,0],[-254,12,0],[-269,-22,0],[-319,-73,0],[-354,-104,0],[-389,-121,0],[-389,-211,0])
path(9,[-365,-211,0],[-389,-211,0],[-498,-211,0],[-516,-215,0],[-540,-226,0])
path(8,[-365,-211,0],[-359,-247,.6],[-354,-266,1.65],[-349,-289,3],[-368,-329,6],[-427,-316,7],[-509,-315,7])
path(8,[-389,-121,0],[-378,-79,3],[-357,-30,5],[-349,43,6],[-353,146,6],[-380,214,6],[-396,276,11])
path(7,[-213,32,0],[-191,70,6],[-156,178,11],[-152,256,13],[-136,328,15],[-101,407,15])
path(8,[-349,43,6],[-316,56,6],[-303,153,6],[-297,210,7],[-266,286,11],[-215,355,14],[-101,407,15])
path(7,[-156,178,11],[-103,254,21],[-107,293,21],[-83,347,18],[-25,378,17],[27,378,19],[51,401,21])
path(9,[0,0,0],[0,48,9],[...zone(67,88),18])
path(7,[0,0,0],[75,26,6],[152,75,8],[160,129,9],[118,187,14],[...zone(171,98),18])
path(8,...[[67,88,18],[171,98,18],[173,176,20],[153,243,24],[2,245,24],[-40,224,22],[-41,123,18],[-21,88,18],[67,88,18]].map(([x,y,z])=>[...zone(x,y),z]))
path(7,[118,187,14],[189,222,16],[155,287,18],[113,335,19],[78,377,20],[51,401,21],[80,425,22],[82,449,23.4],[...N(0,119),25.26])
path(6,[...zone(153,243),24],[35,313,23],[27,378,19])
const track9=(u,v)=>[-175+u*C(.9)+v*S(.9),-85-u*S(.9)+v*C(.9)]
const route9=[[-122.9,-66.2,-9.44],[-107,-55,-9],[-75,-44,-8.1],[...E(-45,-51),-7.5],[...E(23,-51),-7.35],[...E(84,-51),-5.15],[...E(103,-51),-4.73]]
const climb9=[[-511,.26],[-468,.26],[-461,.54],[-405,.54],[-399,1.22],[-370,1.22],[-364,1.89],[-345,1.89],[-331,4.27],[-300,4.27],[-286,6.65],[-247,6.65],[-232,9.2],[-185,9.2],[-170,11.75],[-126,11.75],[-114,13.8],[-96,13.8]]
function grade9(x,y,z){
if(y< -245&&y>-288&&x< -92&&x>-516){
for(let i=1;i<climb9.length;i++){let [a,h]=climb9[i-1],[b,k]=climb9[i];if(x>=a&&x<=b)return z+(h+(k-h)*(x-a)/(b-a)-.36-z)*smooth((19-A(y+266))/10)}}
let best=9,lev=0;if(y< -25&&y> -91&&x<110&&x>-135)for(let i=1;i<route9.length;i++){
let [a,b,h]=route9[i-1],[e,f,k]=route9[i],u=e-a,v=f-b,t=cl(((x-a)*u+(y-b)*v)/(u*u+v*v)),d=L(x-a-u*t,y-b-v*t)
if(d<best){best=d;lev=h+t*(k-h)}}if(best<8.5)return z+(lev-.35-z)*smooth((8.5-best)/4)
if(x< -62&&x> -285&&y<0&&y> -207){
let u=(x+175)*C(.9)-(y+85)*S(.9),v=(x+175)*S(.9)+(y+85)*C(.9),d=L(max(0,A(u)-42),v)
if(d<70){let h=v>0?-10+4.35*smooth((d-52)/4):-10
return z+(h-z)*smooth((70-d)/6)}}
if(x> -65&&x<99&&y<-34&&y> -179){
let u=x*C(main)+y*S(main),v=-x*S(main)+y*C(main)
if(u>-50&&u<92&&v<-54&&v>-162)return z+(-8+.61*smooth((u-17)/7)-z)*smooth(min(u+50,92-u,-54-v,v+162)/5)}
return null}
pad(-240,202,73,67,8,.33);pad(-223,264,72,60,11,.39)
pad(...N(98,57),43,40,16,.61);pad(-470,-296,64,26,1,P/2*0)


let lake=(x,y)=>L((x-232+.19*(y-110))/62,(y-110)/100)+.06*S(y*.066)+.045*C(x*.092)

// Reference frame: track long axis and the west gate pond, metres.
const homes16=[[-7,-84,61,5,-6.1],[0,-108,72,6,-3.6]]
for(let [u,v,w,n,h] of homes16)pad(...track9(u,v),w+5,18,h,-.9,5)
pad(-305,-177,49,19,-1,.62,6)
pad(-282,-337,104,48,4,1.68,8)
pad(-325,-330,71,15,4.6,1.7,5)
path(4.4,[-365,-211,0],[-323,-216,-.5],[-286,-217,-1],[-258,-205,-2],[-220,-181,-5.8],[-209,-162,-7])
path(4,[-319,-73,0],[-303,-91,-1],[-274,-84,-3.6],[-273,-60,-1.7],[-269,-22,0])
path(3.8,[-274,-84,-3.6],[...track9(-41,-96),-4],[...track9(37,-96),-4.6],[-220,-181,-5.8])
path(4,[-349,-289,3],[-316,-285,4],[-287,-280,4],[-272,-271,6.65])
path(3.6,[-316,-285,4],[-314,-338,4.4],[-309,-388,4])

function height(x,y,info=false){
let z=-6+21*smooth((y+60)/190)+25*exp(-((x-65)**2+(y-280)**2)/7300)+26*exp(-((x+155)**2+(y+282)**2)/7700)+2*S(x*.05)*C(y*.07)+.6*C(x*.18+y*.11),mask=0
for(let [u,v,w,d,h,a,r] of pads){let l=max(A((x-u)*C(a)+(y-v)*S(a))-w,A((y-v)*C(a)-(x-u)*S(a))-d),m=smooth(1-l/r);z+=(h-z)*m;if(l<1)mask=1}
let k=lake(x,y);z+=(-9-z)*smooth((1.2-k)/.22);if(k<1.02)mask=1
for(let [u,v,h,i,j,d,l,w] of paths){let t=cl(((x-u)*i+(y-v)*j)/l),dist=L(x-u-i*l*t,y-v-j*l*t)-w/2;z+=(h+t*d-z)*smooth(1-(dist-2)/6);if(dist<2)mask=1}
if(L(x,y)<24)z*=smooth((L(x,y)-16)/8)
for(let [u,v,w,d,h] of ponds){let t=L((x-u)/w,(y-v)/d);z+=(h-1.3-z)*smooth((1.26-t)/.29);if(t<1.05)mask=1}
if(x< -438&&x> -464&&y>=-123&&y<=-94){z+=(11*cl((y+123)/29)-.55-z)*smooth((13-A(x+451))/4);mask=1}
let v=x*S(.61)-(y-570)*C(.61),u=-x*C(.61)-(y-570)*S(.61)

if(v<6&&u>-148&&u<498){z+=(11-z)*smooth((6-v)/6);mask=1}
if(v>=0&&v<125&&A(u)<94){
let h=11+max(0,v-5)*.055+max(0,v-25)*.0815
if(u<0)h+=( (v<36?12:17)-h)*smooth((-u-10)/7)*smooth((112-v)/22)
if(u>0)h+=((v<32?8.3:16)-h)*smooth((u-10)/8)*smooth((103-v)/31)
z+=(h-z)*smooth((94-A(u))/15)*smooth((125-v)/7);mask=1}
if(x>141&&x<221&&y>321&&y<475){let k=smooth(min(x-141,221-x,y-321,475-y)/5);z+=(17+3*cl((190-x)/11)-z)*k;mask=1}
if(v>=34&&v<92&&u< -11&&u> -76){let h=12+5*smooth((v-34)/9);z+=(h-z)*smooth((-11-u)/5);mask=1}
if(u>12&&u<80&&v>3&&v<48){let h=8.28+7.72*smooth((v-32)/15);z+=(h-z)*smooth((u-12)/5)*smooth((v-3)/4);mask=1}
if(u< -11&&u> -121&&v>36&&v<148){let k=smooth(min(-11-u,u+121,v-36,148-v)/9);z+=(17-z)*k;mask=1}
if(u>14&&u<141&&v>42&&v<172){let k=smooth(min(u-14,141-u,v-42,172-v)/12);z+=(16-z)*k;mask=1}
// Regrade the forks after applying the building pads.
if(A(u)<38&&v>36&&v<59){
 let center=u<0?44+.22*(-u-9):43+.27*(u-9)
 let edge=smooth((7.2-A(v-center))/2.35)*smooth((A(u)-6)/3)*smooth((38-A(u))/6)
 z+=(min(z,forkZ(u,v)-.19)-z)*edge}
if(v>115&&v<196&&A(u)<52){
 for(let [X,Y,h,i,j,d,l,w] of paths){
 if(Y<399||X<50)continue
 let t=cl(((x-X)*i+(y-Y)*j)/l),m=smooth((7-L(x-X-i*l*t,y-Y-j*l*t))/2.4)
 z+=(h+d*t-z)*m;if(m)mask=1}}
let g=grade9(x,y,z);if(g!==null){z=g;mask=1}let east=x*C(main)+y*S(main)
 if(east>323&&y<180){z+=(-3-z)*smooth((east-323)/17)*smooth((180-y)/80);if(east>333)mask=1}
 return info?[z,mask]:z}
function forkZ(x,y){
 let t=smooth((A(x)-10)/14)
 return (11.37+(y-5)*.055+(y-25)*.0815)*(1-t)+(x<0?17.28:16.41)*t
}
let grid=[],at=(x,y)=>grid[(y+410)/2*506+(x+600)/2]

for(let y=-410;y<=710;y+=2)for(let x=-600;x<=410;x+=2){let z=height(x,y)-bank14(x,y);grid.push([x,y,z]);if(x>-600&&y>-410&&x*C(main)+y*S(main)<355+max(0,y-120)*.48){let col=z< -7.5&&lake(x,y)<1.06?'347c79':['779754','799951','799853','7e9b52'][R()*4|0];q(at(x-2,y-2),at(x,y-2),at(x,y),at(x-2,y),col)}}
G='Lake';frame(232,110)
for(let i=0;i<150;i++){let edge=j=>{let a=j*P/75,r=1;for(let k=0;k<6;k++)r+=(1-lake(232+r*62*C(a),110+r*100*S(a)))*.6;return pt(r*62*C(a),r*100*S(a),-7.4)};tri(pt(0,0,-7.4),edge(i),edge(i+1),'398886')}
// Estimated east approach, elevation relative to the top roundabout.
function fall14(u){return 21*cl((u-16)/288)}
function grade14(u){return -(u<=160?u/80:2+(u-160)/176)-fall14(u)}
function bank14(x,y){
 let u=x*C(main)+y*S(main),v=y*C(main)-x*S(main)
 let limit=v>0?36:25+54*smooth((u-170)/105)
 let w=1-smooth((A(v)-14)/(limit-14))
 return fall14(u)*max(w,smooth((u-265)/43)*(1-smooth((A(v)-74)/46)))
}
function avenue14(){
 G='Avenue14';frame(0,0,main)
 for(let u=16;u<336;u+=2){
 let p=(t,v,h)=>pt(t,v,grade14(t)+h)
 function strip(a,b,z,h,c){q(p(u,a,z),p(u+2,a,z),p(u+2,b,h),p(u,b,h),c)}
 strip(-9,9,.19,.19,sand);strip(-8,8,.24,.24,'757778')
 if(u>=310)continue
 for(let s of [-1,1]){
 let band=(a,b,z,c)=>strip(s*a,s*b,z,z,c)
 band(7.68,7.78,.26,'ebe9dc')
 band(8,11.1,.39,u%4?'c7bcab':'d3c7b4')
 strip(8*s,8*s,.18,.39,'e9dfc8')
 strip(11.1*s,11.1*s,.39,-.5,'9e907b')
 band(9.3,9.63,.4,'d5af67')
 if(u>22&&u<290&&u%6===0)band(4.47,4.59,.263,'f6f4eb')
 if(u<288){
 band(1.04,1.15,.26,'e5c365');band(.88,1,.45,'ddd4c2')
 strip(s,s,.23,.45,'d6cab8');band(0,.88,.43,'57703d')
 if(u%4===0)b(u,0,grade14(u)+.39,3.97,1.6,.45,'456533',4,.93)
 }
 if(u>=18&&u<=20)for(let k=1.3;k<7.5;k+=.93)band(k,k+.43,.28,white)
 if(u>=110&&u<280&&u%4===0){
 let z=grade14(u)
 b(u,s*10.84,z+.28,.09,.09,1.15,'646963')
 for(let h of [.78,1.37])for(let t=0;t<8;t++)b(u+t*.5,s*10.84,grade14(u+t*.5)+h,.53,.072,.065,'697270')
 }
 }}
}

avenue14();G='Routes';frame()
for(let [x,y,z,i,j,d,l,w] of paths){if(w===16)continue;let p=(t,u,a)=>[x+i*t-j*u,y+j*t+i*u,z+d*t/l+a],strip=(s,e,c,a)=>q(p(0,s,a),p(l,s,a),p(l,e,a),p(0,e,a),c);strip(-w/2-1,w/2+1,sand,.19);strip(-w/2,w/2,road,.24);strip(-.07,.07,'f6d899',.28)
if(w>11){if(!x)strip(-1,1,green,.31);else{q(p(0,-1,.31),p(l-46,-1,.31),p(l-46,1,.31),p(0,1,.31),green)};for(let t=20;t<l-(x>100?39:4);t+=8)trees.push([...p(t,0,.3),4.4])}
if(!x&&!y){for(let u=-w/2+.4;u<w/2;u+=.95)q(p(17,u,.38),p(21,u,.38),p(21,u+.45,.38),p(17,u+.45,.38),white)}}
disk(0,0,-1,16,1.34,road,56);disk(0,0,.34,6.3,.3,white);disk(0,0,.64,6,.1,green)
for(let j of [-2,2]){b(0,j,.7,7,1,4,'67513a');for(let i of [-3,3])for(let k=-2;k<=2;k++)disk(i,j+k*.7,.73,.44,6-.5*A(k),gold,8)}

function block(x,y,w,d,z,n,col,kind=0){
let h=n*3.65,top=z+h
b(x,y,z-4,w,d,h+4,col);b(x,y,top,w+.7,d+.7,.4,white);b(x,y,top+.4,w-1,d-1,.12,grey)
for(let s of [-1,1]){
let v=y+s*d/2,m=Math.floor((w-2)/3.65),step=(w-2)/m
for(let f=0;f<n;f++){
let base=z+f*3.65
b(x,v,base+.95,w-2,.17,2.09,kind==1?'244265':blue)
for(let j=0;j<=m;j++){let a=x-w/2+1+j*step
b(a,v+s*.095,base+.85,kind==1?.32:1,.25,2.3,kind==1?white:col)
if(j<m)b(a+step*.5,v+s*.11,base+.95,.092,.12,2.09,white)}
b(x,v+s*.15,base+.82,w+.3,.42,.16,kind==2?red:white)
if(kind==3)b(x,v+s*.7,base+.36,w,1.5,.7,sand)
for(let i of [-1,1])b(x+i*w/2,y+s*d*.26,base+.96,.14,1.9,2,blue)}
if(kind==4)for(let j=0;j<=m;j++)b(x-w/2+1+j*step,v+s*.3,z,.65,.8,h,white)}
for(let u=-w/2+5;u<w/2-3;u+=12)b(x+u,y,top+.5,3,2,1,sand)
if(kind===3)for(let u=-w/2+1;u<w/2-3;u+=4)b(x+u,y+3,top+.6,3.6,2,1.2,'345572')
}
G='11-14';frame(...zone(0,0),.55);b(67,133,16.8,190,79,1.49,sand);b(67,202,21.8,185,57,1.46,sand)
for(let j=0;j<2;j++)for(let s of [-1,1]){
let x=67+s*(j?49:57),y=121+68*j,z=18+5*j
frame(...zone(x,y),.55+s*.085)
let u=-s*32
block(0,0,71,18,z,6,'af4739',2)
b(u,0,z,8.4,20,26.7,'a34435')
for(let k=1;k<=6;k++)b(u,0,z+3.65*k,8.6,20.4,.19,white)
for(let k=-32;k<34;k+=4)b(k,0,z+23.65,.42,17,.42,white)
for(let v of [-8,8]){b(0,v,z+23.6,72,.7,.58,sand);for(let k=-32;k<34;k+=12)b(k,v,z+22,.4,.4,2,white)}
b(u,0,z+26.7,9,20.6,.28,sand)
b(u-s*2,-9,z+2,4.9,5.6,22.8,'237683')
for(let i=0;i<=15;i++){
 let h=z+2+i*1.51
 b(u-s*2,-11.84,h,5,.07,.055,'173e45');b(u-s*4.5,-9,h,.07,5.7,.055,'173e45')
 if(i%3===2)b(u-s*2,-11.98,h,1.1,.38,.23,'487e83')}
for(let k=-2;k<=2;k++)b(u-s*2+1.2*k,-11.85,z+2,.053,.08,22.8,'18454a')
for(let k=-26;k<31;k+=3.65)for(let l=0;l<6;l++)b(k,-9.18,z+l*3.65+2.35,3.5,.13,.09,'293b44')
{
 const name=s<0?(j?'至善楼':'致用楼'):(j?'至真楼':'致美楼')
 const axis=u+s*2.45
 b(axis,-10.15,z+13.72,3.32,.22,8.65,'a34435')
 G='Sign_'+name
 Array.from(name).forEach((ch,i)=>glyph10(ch,(a,h,d)=>pt(axis+a,-10.262-d,z+20.77-i*2.61+h),2.05,2.16,white,.07))
 G='11-14'
}
}
frame(...zone(0,0),.55);G='Lecture_Halls'
for(let s of [-1,1]){
 let x=67+33*s,y=151
 b(x+s*10,y,16,25,29,13,'ad4634')
 b(x+s*10,y,29,26,30,.33,s>0?'7292a3':grey)
 disk(x,y,17,10,10,brick,48);disk(x,y,18.3,10.18,4.1,glass,48)
 for(let i=0;i<18;i++){let a=i*P/9;disk(x+12.6*C(a),y+12.6*S(a),18,.36,5.4,'a77b5c',12)}
 for(let [r,h,t,c] of [[13.5,23,1.62,brick],[13.6,24.62,.19,white],[10.25,26.88,.3,white]])disk(x,y,h,r,t,c,48)
 b(x,y+19,22.85,6,19,.55,sand)
 for(let k of [-1,1]){b(x+k*2.8,y+19,23.4,.15,19,1.1,glass);b(x+k*2.8,y+19,26.5,.22,19,.25,white)
 for(let a=12;a<=28;a+=3)b(x+k*2.8,y+a,23,.14,.16,3.6,white)}
}
G='Central_Plaza'
for(let s of [-1,1]){
 for(let y=138;y<180;y+=3)for(let k of [-1,1]){let x=67+s*20+k*4
 if(y>155&&y<174)continue
 b(x,y,y>173?23.28:18.32,1.7,3,.56,'618540')}
 for(let y=159;y<174;y+=.59){
 let z=18.32+(y-156)*.282
 b(67+s*23.46,y,z,.094,.1,1.12,'895a44');b(67+s*23.46,y,z+1.12,.1,.61,.11,'915943')}}

for(let y=96;y<170;y+=4)b(67,y,18.29,88,.1,.033,'756e5e')
for(let x=25;x<112;x+=4)b(x,132,18.29,.11,75,.035,'756e5e')
b(67,108,18.32,28,8,.45,'617d34');b(67,108,18.77,25,6,.12,'596b4d');rect(67,108,18.9,25,6,sand,.27)
for(let s of [-1,1])for(let i=0;i<30;i++){
 let h=18.32+(i+1)*4.98/30,y=156+i*.59
 b(67+s*16,y,17,15,.61,h-17,sand);b(67+s*16,y-.23,h,15,.08,.018,grey)
 b(67,y,17,17,.61,h-16.5,green)
 b(67+s*23.6,y,17,.46,.61,h-16.4,white)}
b(67,140,18.33,13,30,.45,green)
for(let y=137;y<215;y+=11)for(let s of [-1,1]){
 let z=18.7+5*cl((y-156)/17),x=67+s*4
 disk(x,y,z-.55,.23,8,'543f2c',9)
 for(let k=0;k<8;k++)disk(x,y,z+1+k*1.05,2.24-k*.24,3.7-k*.19,k%2?'315d42':'406c47',13,.03)}

G='Zhixing';frame(-53,59,-.26);b(-4,0,9,53,28,4.23,sand);block(0,0,46,16,13,6,'e9e7da',1);disk(-20,-3,13,7,22,white);for(let k=0;k<6;k++)disk(-20,-3,14+k*3.65,7.08,2,blue)
b(-8,-9,13,4,3,24,white)
G='Lake_Academic'
for(let s of [-1,1]){frame(104,116,.71);block(0,s*19,106,21,8,5,s>0?'d3c8bb':white,4);b(0,s*19,6,112,28,2.25,sand)}
b(0,0,8,29,24,16,glass);for(let x=-12;x<=12;x+=3)b(x,0,24,1,23,1,white)
G='Dorms'
for(let [i,x,y,l,f,c] of [[0,-262,70,73,6,'ecdab9'],[1,-258,96,76,5,'d0b79a'],[2,-255,123,71,6,'e2e5db'],[3,-250,149,64,6,'dbc5ac']]){
frame(x,y,-.25);block(0,0,l,14,6,f,c,3)
for(let s of [-1,1]){b(s*(l/2-4),-7.7,6,5,2,3.65*f+1,i%2?brick:'a59483');for(let j=0;j<f;j++)b(s*(l/2-4),-8.76,7+j*3.65,2,.17,2,glass)}
for(let j=0;j<f;j++){let z=7+j*3.65;for(let k=-l/2+8;k<l/2-6;k+=3.6){b(k,-7.85,z,.08,.07,1.1,white);b(k,-7.85,z+1.1,3.64,.09,.08,white);if((j+i)%2)b(k,7.95,z,.88,.46,.6,'bfc6bf')}}}
for(let [x,y,t,l,f,c] of [[-395,6,.12,68,5,'b99876'],[-307,15,.16,62,6,'d1dbde'],[-444,56,-1.07,68,5,'dfd3bf'],[-479,35,-1.07,73,6,'d5c5ad'],[-330,107,1.56,65,5,'f2edda'],[-330,191,1.38,50,6,'cab09d'],[-430,172,-.5,73,5,'f1e6d5']])house(x,y,t,l,14,5,f,c,f===6?3:1)

// K-N: entrance faces the outer road. Local +Y climbs west.
frame()
G='Library';frame(...E(134,-87),main)
b(0,0,-9,67,113,4.25,sand);frame(...E(118,-87),main+P/2);block(0,0,101,19,-5,6,brick);frame(...E(134,-87),main);block(9,41,32,19,-5,6,brick)
disk(9,-10,-5,15,15,brick,48);for(let k=0;k<4;k++)disk(9,-10,-2+k*3.65,15.12,.28,white,48)
disk(9,-10,10,15.6,.6,white,48);disk(9,-10,10.6,14,1.4,'729fbe',48,.87)
b(11,19,-5,19,22,8,glass);b(21,19,3,4,25,1,brick)
for(let i=-48;i<=48;i+=4)b(-16,i,17.5,19,.49,2.2,white)
for(let i=-25;i<=-7;i+=6)b(i,0,19.5,.6,101,.6,white)
for(let i=-5;i<=25;i+=4)b(i,41,17.5,.5,19,2.2,white)
for(let i=33;i<=50;i+=6)b(10,i,19.5,32,.6,.6,white)
G='Training';frame(...E(196,-176),main);b(0,0,-8,46,120,17,brick)
for(let j=-57;j<59;j+=6){b(0,j,-4,46.4,4.6,10,glass);b(0,j,-6,47,1,16,white)}
// Continuous stepped roof with separate caps. Split long surfaces into short spans.
for(let i=-2;i<=2;i++)for(let k=0;k<12;k++){
 const z=11-i*i*.42, x=i*9.4, y=-61.5+k*10.25
 const p=(a,t)=>pt(x+a,y+t,z)
 q(p(-4.7,0),p(4.7,0),p(4.7,10.25),p(-4.7,10.25),'e9e8e3')
 for(let sign of [-1,1]){
 let a=sign*4.7,low=Math.abs(i+sign)>2?8.92:11-(i+sign)**2*.42
 if(low<z)q(p(a,0),p(a,10.25),pt(x+a,y+10.25,low),pt(x+a,y,low),'c9c8bf')
 if(k===(sign<0?0:11)){let t=sign<0?0:10.25;q(p(-4.7,t),p(4.7,t),pt(x+4.7,y+t,8.92),pt(x-4.7,y+t,8.92),'e2dfd6')}
 }
}
G='Courts';frame(...E(262,-181),main)
function rect(x,y,z,w,d,c,t=.14){for(let i of [-1,1]){b(x+i*w/2,y,z,t,d,.035,c);b(x,y+i*d/2,z,w,t,.035,c)}}
for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){let x=i*21,y=j*39;b(x,y,-5.3,20,38,.55,i<0?'508897':'478574');rect(x,y,-4.7,15,28,white);b(x,y,-4.7,15,.18,.035,white);for(let s of [-1,1]){b(x,y+s*11.5,-4.73,5,5,.03,i<0?'346a8d':brick);b(x,y+s*14,-4.7,.19,.2,3.4,white);b(x,y+s*14,-1.45,1.8,.18,1,white)}}
G='East_Gate';frame(0,0,main)
b(343,0,-4,17,135,1.3,road);b(329,0,-4,17,57,1.27,sand)
for(let k=-63;k<65;k+=6)b(343,k,-2.68,.2,3,.07,white)

for(let k=20;k<=300;k+=6)for(let j of [-1,1]){let [x,y]=E(k,12*j);if(lake(x,y)>1.04)A(x-65)>6&&trees.push([x,y,height(x,y),6+3*R()])}

G='Avenue14';for(let i=30;i<290;i+=17){let z=grade14(i);b(i,0,z,.15,.15,7,white);b(i,0,z+7,.2,4,.14,white);for(let s of [-1,1])b(i,s*.48,z+4,.25,.77,1.55,'c03126')}

G='Practice_Pitches';frame(0,0,main)
for(let [x,z,c] of [[-12,-7.8,'879b49'],[53,-7.19,'a2a454']]){
b(x,-107,-10,61,98,z+10,c)
for(let k=0;k<310;k++){let u=x+S(k*77.63)*28,v=-107+45*C(k*49.4);b(u,v,z,2+2*C(k),1.7,.014,k%2?'9aa353':'95a257',7)}
for(let s of [-1,1]){for(let j of [-1,1])b(x+3.5*j,-107+s*44,z,.1,.1,2.4,white);b(x,-107+s*44,z+2.4,7.1,.1,.1,white)}
for(let k=-27;k<=27;k+=5)trees.push([...pt(x+k,-57,z),5.3])}
b(20.5,-107,-9,3.9,99,1.98,sand)
for(let j=-154;j<=-61;j+=5)trees.push([...pt(20.5,j,-7),7.6])
for(let i=-42;i<84;i+=3){
let z=i<20?-7.85:-7.21
b(i,-56,z,.09,.09,3,'455d4d')
for(let h of [.2,1.5,2.9])b(i,-56,z+h,3.1,.065,.072,'3f5749')}
G='Library_Walk';frame()
for(let i=1;i<route9.length;i++){
let [x,y,z]=route9[i-1],[X,Y,Z]=route9[i],l=L(X-x,Y-y),a=Math.atan2(Y-y,X-x)
frame(x,y,a)
for(let [v,w,h,c] of [[0,5.45,0,'d2c9b7'],[-2.73,.21,.09,white],[2.73,.21,.09,white],[3.3,.86,.65,'597335']]){
let p=(s,j)=>pt(s*l,v+j*w/2,z+(Z-z)*s+h)
q(p(0,-1),p(1,-1),p(1,1),p(0,1),c)
for(let j of [-1,1])q(p(0,j),p(1,j),pt(l,v+j*w/2,Z-1.2),pt(0,v+j*w/2,z-1.2),c)}
disk(0,0,z-.23,2.7,.24,'d2c9b7')
for(let t=5;t<l;t+=12){let h=z+t/l*(Z-z);disk(t,2.45,h,.076,4,grey,8);disk(t,2.45,h+4,.31,.26,white,8,.65)}}
G='Sports'



frame(-175,-85,-.9)
function ring(r,w,z,c,len=42){let p=(a,s,t)=>pt(len*s+t*C(a),t*S(a),z);for(let s of [-1,1]){b(0,s*(r+w/2),z-.02,len*2,w,.02,c);for(let i=0;i<48;i++){let a=(i/48-s*.5)*P,d=a+P/48;q(p(a,s,r),p(a,s,r+w),p(d,s,r+w),p(d,s,r),c)}}}
b(0,0,-11,84,96,1.22,'c95542');for(let s of [-1,1])disk(42*s,0,-11,48,1.22,'c95542',96)
for(let i=0;i<=8;i++)ring(37+i*1.24,.105,-9.72,white)
for(let i=0;i<14;i++)b(-48.75+i*7.5,0,-9.74,7.51,67,.1,i%2?'539358':'589c59')
rect(0,0,-9.6,104,66,white,.19);ring(9,.17,-9.55,white,0);b(0,0,-9.6,.2,66,.1,white)
for(let s of [-1,1]){rect(44*s,0,-9.6,16,40,white);rect(49*s,0,-9.6,6,18,white)
for(let j of [-1,1]){b(s*52,3.65*j,-9.6,.15,.15,2.5,white);disk(s*64,j*44,-10,.45,25,grey,8);b(s*64,j*44,15,5,.52,2,white)}
b(s*52,0,-7.1,.18,7.5,.18,white)}
for(let s of [-1,1]){
for(let k=-36;k<=36;k++){let y=k*.1
 b(s*54,y,-9.6,.025,.021,2.47,'d6dad3');b(s*53,y,-7.14,2,.022,.022,white)}
for(let i=0;i<14;i++)b(s*54,0,-9.6+.18*i,.026,7.3,.025,white)
for(let k=0;k<66;k++){
 let a=(k-32.5)*P/66,r=49,X=s*(42+r*C(a)),Y=r*S(a)
 disk(X,Y,-10,.061,2.44,'215249',6)
 for(let h of [-9.52,-8.52,-7.72])b(X,Y,h,2.4,.07,.07,'28504a',4,1,P/2+s*a)
}







}





for(let i=0;i<9;i++)b(36+i*.42,-42,-9.71,.134,9,.039,white)





G='Red_Tower';frame(-75,-266);for(let i=0;i<4;i++)disk(0,0,13+i*.56,21-i*2,.6,sand,8)
for(let i=0;i<9;i++){let r=5.6-i*.52;disk(0,0,15+i*3,r,2.8,"ae4431",8,.89);disk(0,0,17.7+i*3,r+.4,.43,"7c3128",8,.81);for(let j=0;j<8;j++)b(.885*r*C(j*P/4+P/8),.885*r*S(j*P/4+P/8),15.7+i*3,.44,.44,1.27,"572e25")}disk(0,0,42,.6,3,gold,8,.06)
function house(x,y,a,w,d,z,n,co,k=1){
 frame(x,y,a);block(0,0,w,d,z,n,co,k)
 let t=z+n*3.65
 for(let s of [-1,1]){b(0,s*(d/2-.14),t+.5,w,.28,.7,co);b(s*(w/2-.14),0,t+.5,.28,d,.7,co)}
 b(-w*.27,0,t+.45,6,5,2.1,co);b(-w*.27,0,t+2.55,6.5,5.5,.2,white)
 b(0,-d/2-1,z,7,2.5,3.5,glass);b(0,-d/2-2,z+3.5,9,4.5,.27,white)
 for(let i=-3;i<=3;i+=6)b(i,-d/2-3,z,.38,.38,3.5,sand)
 if(k===3)for(let i=-w/2+3;i<w/2-3;i+=8){disk(i,-3,t+.5,.74,1.55,'c0cfcb',8);b(i,2.9,t+1.8,.18,2,.07,white)}
}

G='West_Ponds';for(let [x,y,w,d,z] of ponds){
frame(x,y);b(0,0,z-1.6,w*2,d*2,1.6,x<-100?'487f6d':'386853',64)
for(let j=0;j<64;j++){let a=j*P/32,t=a+P/32,p=(u,k)=>pt((w+k)*C(u),(d+k)*S(u),z+.13);q(p(a,0),p(a,1),p(t,1),p(t,0),sand)
if(j%2===0)b(w*C(a),d*S(a),z,.24,.24,.95,white)}}

G='Longma'
frame(-135,446,.61);b(0,0,11,152,36,3.24,sand)
for(let s of [-1,1]){let x=51*s;b(x,0,13,50,19,30,'385371')
for(let i=0;i<8;i++){let z=17+i*3.25;b(x,0,z,50.4,19.5,1.51,'9eb6cb');for(let k=-24;k<=24;k+=2)b(x+k,9.55,z,.08,.24,3.26,grey)}
for(let k=-20;k<=20;k+=8){b(x+k,9.6,16.56,7.6,.4,.82,k%3?brick:glass);b(x+k,11,16.45,6.8,3,.15,k%3?'c63747':'4d879a');b(x+k,0,43,5,4,1,blue)}}
frame(-135,446,.61)
b(0,0,13,49,27,78,'324e5a')
for(let i=0;i<22;i++){b(0,0,14+3.55*i,50,28,1.69,'e4e8df')
for(let j=-23;j<=23;j+=3)b(j,-13.62,14+i*3.55,.14,.24,3.55,'819598')}
b(0,0,91,50,28,2,white);b(0,0,93,27,13,3.6,grey)
for(let j=-19;j<21;j+=5)b(j,-12,93,.3,.3,2,white)
G='Back_Hill'

frame(-75,302);b(0,0,18.6,27,3,.55,'977655')

for(let i of [-1,1]){b(i*10,0,16,.52,2,3,grey);b(0,i*1.4,20,27,.12,.18,'79583a');for(let j=-13;j<=13;j++)b(j,i*1.4,19,.09,.09,1,'79583a')}

G='Stadium_Detail';frame(-175,-85,-.9)



for(let s of [-1,1])for(let i of [-1,1]){for(let u=-2;u<=2;u++)for(let v=0;v<3;v++)b(64*s+u*.94,44*i-.3,15+v*.7,.74,.17,.6,white)}

G='Lettering'
let signs=JSON.parse(fs.readFileSync('glyphs5.json','utf8').trim())
function label(str,x,y,z,scale,color,vertical=false){
let dict=JSON.parse(fs.readFileSync('chars9.json','utf8').trim())
Array.from(str).forEach((c,i)=>dict[c].forEach((row,j)=>{for(let m of row.matchAll(/1+/g)){
let h=scale*.49,w=m[0].length
b(x+((vertical?0:(i-(str.length-1)/2)*28)+(m.index+w/2-26)*.49)*scale,y,z-(j*.49+(vertical?29*i:0))*scale,w*h,.059,h*1.04,color)}}))}

frame(-135,446,.61);label('玉溪师范学院',0,-14.1,93.1,.158,'b52d25')

frame(-53,59,-.26);label('知行楼',-8,-10.65,34,.083,'8d2923',true)

frame(...E(134,-87),main+P/2);label('图书馆',-10,-24.23,9.9,.095,gold,true)

frame(-175,-85,-.9)
for(let u=-40;u<41;u+=4)for(let j of [-1,1])trees.push([...pt(u,65*j,-8),8+R()*3])
for(let i=-12;i<=12;i++){let a=i*P/24;for(let j=0;j<4;j++){let r=50+j*1.5;b(42+r*C(a),r*S(a),-10.4,1.65,7.3,.89+.58*j,'b3936f',4,1,a)}}

frame(0,0)

{
const steel='c5d4d8',dark='293b44',salmon='e2815c',cream='ffe1ad',azure='2479c8',scarlet='c22f27',coal='283239'
G='Longma_Street';frame(-135,446,.61+P)
for(let j=0;j<22;j++){b(0,-14.08,14+j*3.55,49.8,.24,3.18,j%3?'577995':'63879e');for(let x=-24;x<25;x+=2)b(x,-14.23,14+j*3.55,.085,.1,3.45,'344858')}
for(let x=-12;x<=12;x+=3)b(x,-13.7,93,.14,.14,4,dark)
b(0,-14.09,93,42,.22,7,'dedbd0');for(let u=-20;u<=20;u+=5)b(u,-13.85,90,.16,.22,10,steel)
label('龙马国际公寓',0,-14.3,99,.226,'b3292c')
const north=()=>frame(0,570,P+.61);north()
b(175,-15,10.6,620,16,.56,'63666a')
for(let s of [-1,1]){b(175,-15+s*6.9,11.16,620,.15,.035,white);b(175,-15+.15*s,11.16,620,.12,.035,'f8c042')}
for(let x=-135;x<485;x+=6)for(let s of [-1,1])b(x,-15+s*3.8,11.16,3,.13,.04,white)
b(175,-4,10.7,620,6,.58,'c5b7a0')
function rail(x,y,z,w,h,col,step=.28){
for(let i=0;i<=w;i+=step)b(x-w/2+i,y,z,.055,.066,h,col)
for(let a of [.13,h-.21,h])b(x,y,z+a,w,.09,.065,col)}
for(let i=-134;i<=482;i+=4)if(i< -13||i>14&&i<102||i>263){b(i,0,10.5,4,.45,.93,grey);rail(i,0,11.43,4,1.56,steel,.25);b(i-2,0,11.2,.14,.16,1.92,white)}
G='North_Avenue'
let H=v=>11+max(0,v-5)*.055+max(0,v-25)*.0815
function strip(x,v,end,w,c,dz=.25){
let p=(s,y)=>pt(x+s*w*.5,y,H(y)+dz)
q(p(-1,v),p(1,v),p(1,end),p(-1,end),c)}
for(let [v,t] of [[-7,5],[5,25],[25,119]]){
strip(0,v,t,23,'c7bca8',.31);strip(0,v,t,18,v<25?'c6bdaa':'a69d90',.33)
for(let s of [-1,1]){strip(s*9,v,t,.24,white,.38);strip(s*10.8,v,t,.48,'a89a83',.44)}}
for(let x=-12;x<=12;x+=1.05)for(let y of [-7,17])strip(x,y,y+3.6,.49,white,.39)
for(let y=25;y<115;y+=4)strip(0,y,y+.038,18,'877f74',.35)
for(let s of [-1,1])for(let v=23;v<=110;v+=13){
let z=H(v),x=10*s
disk(x,v,z,.115,7.2,white,10);b(x-s*1.1,v,z+7.13,2.4,.12,.11,white);b(x-s*2.09,v,z+7,.88,.4,.14,steel)
for(let i=0;i<13;i++)if(v+i<34||v+i>49)b(11.7*s,v+i,H(v+i)-.85,1.24,1.04,1.96,i%3?'64882e':'739230')
if(v>51)trees.push([...pt(13*s,v,z-.4),6])}
function booth(z){
b(0,1,z,2.5,3,1,cream);b(0,1,z+1,2.46,2.96,1.48,'60889a')
for(let x of [-1.24,0,1.24])for(let y of [-.52,2.52])b(x,y,z,.086,.09,2.55,dark)
for(let h of [.92,2.1,2.46])b(0,1,z+h,2.56,3.08,.08,steel)
b(0,1,z+2.55,3.22,3.7,.19,grey);b(0,1,z+2.74,3.32,3.78,.06,steel)
for(let s of [-1,1]){
b(s*1.63,-.36,z,.35,.52,1.28,'e96523');b(s*4,-.36,z+1.08,4.83,.12,.11,white)
for(let i=0;i<6;i++)b(s*(2+i*.75),-.433,z+1.08,.32,.04,.11,scarlet)}
for(let x of [-1.6,-.54,.54,1.6])for(let j=0;j<5;j++)disk(x,-1.1,z+.15*j,.074,.15,j%2?'ffb130':coal,8)}
function tent(x,y,z){
for(let i of [-1,1])for(let j of [-1,1])b(x+i*1.46,y+j*1.46,z,.06,.06,2.36,steel)
b(x,y,z+2.27,3.16,3.16,.23,azure);b(x,y,z+2.5,3.16,3.16,.92,'468bea',4,.05)}
b(11,1,9,7.3,8,2.34,'beb29d')
b(-11,1,9,6,7,2.34,'beb29d')
b(-41,3,10.6,57,7,.75,sand)
for(let k=0;k<6;k++)b(-41,2+k*.37,11.26,57,.4,.16*(k+1),sand)
for(let k=0;k<14;k++){
let x=-16-k*1.05
b(x,-2,11.43,.58,1.47,.45,k%2?'4c999a':white);b(x,-1.8,11.88,.53,.79,.14,coal)
for(let s of [-1,1])b(x,-2+s*.57,11.29,.17,.47,.45,coal)
b(x,-2.55,11.86,.11,.1,.65,steel);b(x,-2.55,12.45,.72,.074,.07,coal)}
G='North_Control';booth(11.36)
for(let x of [8.4,11.55])for(let y of [-.6,2.55])tent(x,y,11.36)
for(let i=0;i<5;i++){let x=7.5+i*1.15;b(x,0,11.36,.31,1.9,1,steel);b(x,0,12.36,.33,1.91,.07,dark);b(x,-.5,12.44,.19,.21,.03,'32bf92')}
b(17,2,11.16,6.5,3.5,3,'c7dfe9');b(17,2,14.16,6.8,3.8,.18,azure);b(17,.21,12.1,5,.08,1.4,blue)
for(let i=0;i<19;i++)b(-12+i*.28,.1,11.34,.08,.55,1.37,steel)
for(let x of [-13,-11,-9,-7,0,7,9,11,13]){b(x,-6,11.39,.46,.46,.05,coal);disk(x,-6,11.44,.19,.64,scarlet,10,.13);disk(x,-6,11.7,.128,.14,white,10,.74)}
function car(x,y,z,c,bus=false){
let w=bus?2.52:1.86,d=bus?10:4.5,h=bus?1.45:.82
b(x,y,z+.2,w,d,h,c);b(x,y,z+h+.2,w-.06,d-(bus?.1:1.41),bus?1.33:.61,'30495a',4,bus?1:.77)
b(x,y,z+h+(bus?1.53:.81),bus?w:1.44,bus?d:2.35,.12,c)
for(let s of [-1,1]){
b(x+s*w/2,y,z+.17,.074,d,.26,bus?azure:grey)
for(let j of [-1,1]){b(x+s*w*.48,y+d*.32*j,z,.19,.64,.64,coal);b(x+s*w*.33,y+j*d/2,z+.7,.41,.09,.15,j==1?scarlet:white)}
if(bus)for(let i=-4;i<=4;i++)b(x+s*w/2,y+i,z+1.6,.06,.06,1.41,steel)}}
car(-7.3,28,12.5,white,true)
b(-41,8,10,57,12,2.21,sand)
for(let j=0;j<15;j++)car(-17-3.32*j,8,12.22,[white,coal,'afbfce',white][j%4])
for(let i=-64;i< -13;i++)b(i,14,11.8,1.02,1.1,1.46,i%4?'547430':'7e9935')

G='Engineering'
function tower(x){
let [u,v]=x===-26?[-42,101]:[-84,77],a=P+.61+.54,[X,Y]=N(u,v)
frame(X-x*C(a)+63*S(a),Y-x*S(a)-63*C(a),a)}
for(let [x,n] of [[-26,12],[-60,9]]){tower(x)
let h=3.55*n
b(x,63,11,20,44,h+6,salmon)
for(let s of [-1,1]){
for(let k=-21;k<=21;k+=3.5)b(x+s*10,k+63,17,.56,.51,h,cream)
for(let i=0;i<n;i++){
let z=18+i*3.55
for(let k=-19.25;k<21;k+=3.5){
b(x+s*10,63+k,z,.17,2.4,2,blue);b(x+s*10.09,63+k,z,.13,.09,2,steel)}
b(x,63+s*22,z,3,.17,2,blue)
for(let k of [-1,0,1])b(x+k,63+s*22.11,z,.07,.1,2,dark)}
for(let j of [-1,1])b(x+j*1.75,63+s*22.1,16,.51,.5,h+1,cream)}
b(x,63,17+h,20.7,44.7,.36,white);b(x,63,17.36+h,19,43,.09,grey)}
tower(-60);label('网络空间安全重点实验室',-56,40.87,47,.043,white,true)
label('云南省玉溪市',-53.5,40.87,45,.043,white,true)
north();b(-42,26,10,50,17,12.4,salmon)
for(let z of [12.3,16.6]){
b(-42,17.42,z,49,.25,3.43,'325568')
b(-17,26,z,.21,16,3.43,blue)
for(let x=-66;x<=-18;x+=1.5)b(x,17.18,z,x%3?.08:.48,.4,3.5,x%3?dark:cream)
for(let i=18;i<35;i+=2)b(-16.85,i,z,.21,.1,3.5,steel)
b(-42,17.28,z-.1,50,.79,.15,white)}
b(-42,26,22.4,50.3,17.3,.21,sand);label('工学院',-42,17.39,22.2,.072,coal)
b(-18,17.05,14,2,.25,6,'b32728');label('工学院',-18,16.87,19.64,.052,white,true)
G='Engineering_Court'
b(-43,34.58,16.92,8.2,.18,3.95,'21404a')
for(let k=-4;k<=4;k++)b(-43+k,34.71,17,.069,.12,3.86,steel)
b(-43,34.8,19.88,8.2,.15,.095,steel)
b(-43,35.5,20.94,10,2.4,.19,coal)
for(let k=-3;k<4;k++)b(-43+k*1.4,35.5,20.79,.078,2.42,.14,grey)
for(let k of [-1,1]){b(-43+k*4.5,34.77,17,.68,.35,4,cream);disk(-43+k*5.4,34.73,16.6,.11,5.74,'a75439',12)}
for(let i=-66;i< -17;i+=3)if(A(i+43)>5){
 b(i,34.57,17.5,2.18,.16,2.58,blue);b(i,34.7,17.5,.083,.1,2.59,coal);b(i,34.7,19.39,2.19,.1,.095,coal)}

b(-63,89,11,78,74,6.12,'c4b29c',4,1,.54)

for(let x of [-26,-60]){tower(x)
 b(x,63,16.95,20.2,44.2,3.51,'eddbbd')
 for(let k of [-1,1]){
 disk(x+k*9.56,40.78,16.7,.118,31,'bd6748',9)
 for(let v=-19.25;v<21;v+=3.5){
 b(x+k*10.12,63+v,17.6,.16,2.23,2.45,blue)
 for(let j=0;j<(x===-26?12:9);j++){
 let h=18+j*3.55
 b(x+k*10.17,63+v,h+1.41,.1,2.45,.087,dark)
 b(x+k*10.18,63+v,h-.09,.21,2.56,.11,sand)}}
 b(x+k*10.2,63,20.54,.61,44,.25,white)}
 b(x,63,x===-26?60:49.3,5,8,2.16,salmon)}
north();for(let x=-65;x<=-19;x+=3){
 for(let h of [12.4,16.7]){b(x,17,h+2.36,3,.1,.1,dark);b(x,16.94,h,.066,.11,3.4,coal)}
 b(x,16.42,15.91,.082,1.8,.097,coal)}
b(-42,16.46,16,50,1.9,.1,'50777a')
for(let x=-64;x< -18;x+=5)trees.push([...pt(x,15.27,12),3.6+R()])
for(let x=-65;x<=-15;x+=3.32)b(x,8,12.22,.085,5.3,.024,white)
for(let i=0;i<28;i++){
 let v=35+i*.31,h=12.06+(i+1)*.182
 b(-43,v,10,6,.33,h-10,sand)}
for(let i=0;i<29;i++){
 let x=-11-i*.89,h=H(39)+(17.18-H(39))*i/28
 b(x,38,10,.94,5,h-10,'b8ab96')
 b(x,35.48,10,.96,.26,h-9.62,white)}
for(let j=0;j<5;j++){
 let x=-66+j*5;b(x,38,10,5.1,5,7.16,'838b44')}

G='Activity_Center'
b(48,14,7,60,23,1.55,'cdb79b')
b(48,32,7,60,12,5.36,'904535')
b(48,28,11.85,60,21,.67,salmon)
for(let x=18;x<=78;x+=6){
b(x,18,8.43,.62,.76,3.6,salmon);b(x,18,8.45,.69,.8,1.08,'4a4841')
if(x<78){b(x+3,21,9.16,2.8,1,.1,sand);for(let k of [2,4])b(x+k,21,8.5,.15,.61,.67,white)}}
rail(48,17.6,12.52,60,1.16,coal,.16)
b(48,30,12.52,60,16,6.9,salmon)
for(let [x,w] of [[35,28],[54,5],[65,11],[74,5]]){
b(x,21.92,12.52,w,.22,4.53,'456f80')
for(let u=-w/2;u<=w/2;u+=1.4)b(x+u,21.71,12.52,.092,.24,4.55,steel)
for(let h of [1.08,2.9,4.5])b(x,21.74,12.52+h,w,.15,.092,h==1.08?'c68287':steel)
for(let k of [-1,0,1])b(x+k,21.63,12.52,.09,.21,2.93,steel)}
b(35,21.8,17.12,28,.54,.53,white);b(65,21.87,17.11,12,.5,2.38,cream)
label('大学生活动中心',36,21.86,19.36,.055,white)
label('创新创业学院',65,21.5,19.1,.048,'9e2423')
badge(26,21.95,18.48,.76);badge(60.02,21.59,18.3,.685)
G='Activity_Steps'
for(let i=0;i<24;i++){
 let x=21.7-i*.38,h=8.55+.165*(i+1)
 b(x,13,7,.39,3.55,h-7,'c3ab90')
 for(let s of [-1,1]){b(x,13+s*1.9,7,.39,.35,h-6.59,sand)
 b(x,13+s*3.8,7,.39,3.45,h-6.54,'53752c')}}
b(16,18.9,10,6,3,2.52,salmon)
for(let i=0;i<8;i++)car(32+i*5.45,13,8.56,[white,'a12e26',blue,steel][i%4])
for(let i=0;i<9;i++)b(29.3+i*5.45,13,8.55,.076,5.1,.024,white)
for(let x of [27,40,50]){b(x,19,8.56,3,.51,.5,'d6cab7');for(let i=0;i<5;i++)b(x-1.2+i*.6,19.3,9.05,.5,.1,.46,'c6b8a0')}
for(let x of [28,36,44])b(x,21.55,12.52,.86,.32,4.5,'84afaf')
for(let x of [50,51,54,55,58])b(x,21.78,17.48,.18,.49,1.36,'773d36')
for(let x of [52.5,56.5])for(let z of [17.55,18,18.45])b(x,21.78,z,1.3,.53,.16,'75392e')

for(let i=0;i<13;i++)if(i<3||i>9)trees.push([...pt(22+i*4,3.8,8.6),4+R()*2])
// North road fork, split levels and court
G='North_Fork'
function ribbon(arr,w,c){
 for(let i=1;i<arr.length;i++){
 let [x,y,z]=arr[i-1],[X,Y,Z]=arr[i],d=L(X-x,Y-y),u=(Y-y)*w/d/2,v=(x-X)*w/d/2
 q(pt(x+u,y+v,z),pt(X+u,Y+v,Z),pt(X-u,Y-v,Z),pt(x-u,y-v,z),c)
 if(w>1)for(let s of [-1,1]){
 let a=x+s*u,b=y+s*v,e=X+s*u,f=Y+s*v
 q(pt(a,b,z),pt(e,f,Z),pt(e,f,Z-5),pt(a,b,z-5),'998471')
 }
 if(i>1)disk(x,y,z-(w>1?4:.07),w/2,w>1?4.001:.071,c,18)}}
for(let s of [-1,1]){
 let end=s<0?31:27,w=s<0?3.4:3
 function p(x,d,h=0){
 let y=(s<0?44:43)+(x-9)*(s<0?6/22:5/18)+d
 return pt(x*s,y,forkZ(x*s,y)+h)}
 for(let x=9;x<end;x+=.5){
 q(p(x,-w),p(x+.5,-w),p(x+.5,w),p(x,w),'898480')
 for(let d of [-w,w]){
 q(p(x,d),p(x+.5,d),p(x+.5,d,-3),p(x,d,-3),'998471')
 q(p(x,d,.02),p(x+.5,d,.02),p(x+.5,d*.95,.02),p(x,d*.95,.02),white)
 if(x>=12){let a=p(x,d*1.08);b(x*s,(s<0?44:43)+(x-9)*(s<0?6/22:5/18)+d*1.08,a[2]-.8,.53,.31,.98,sand)}
 }}
}
ribbon([[-30,49.73,17.28],[-31,50,17.28],[-49,61,17.31],[-65,87,17.32],[-78,111,17.32]],6.8,'898480')
ribbon([[26,47.72,16.41],[27,48,16.41],[78,48,16.38],[99,59,16.36],[118,91,16.39]],6,'897f74')
for(let i=0;i<48;i++){
 let y=51+i*1.4
 for(let s of [-1,1]){
 let h=H(y);b(11.85*s,y,10,1.25,1.47,h-9.55,'918271')
 if(i%2==0)b(11.85*s,y,h+.42,.135,.135,1.12,steel)
 for(let t=0;t<5;t++)b(11.85*s,y+.28*t,h+1.46+.038*t,.1,.29,.09,steel)}}
for(let x=18;x<79;x+=4){b(x,39,11,4,1.1,5.3,'975e4a');disk(x,39,16,.82,1.4,'49722d',9,.67)}
for(let i=0;i<32;i++){let y=39+i*.3,z=12.52+(i+1)*.126;b(15.8,y,10,4.7,.31,z-10,sand)}
for(let s of [-1,1])for(let j=0;j<18;j++){
 let y=20+j*.9
 if(s===1){b(14,y,7,3.1,.92,5.5,'a08972');disk(14,y,12.48,.62,.84,'6a922e',9,.77)}
 else{disk(-13.6,y,12,.82,1.18,'648435',10,.8);if(j%5===0)trees.push([...pt(-13.7,y,12),4.7])}}
for(let j=0;j<8;j++)trees.push([...pt(-19-j*4,54+j*2.4,17.14),4.3+R()*2])
for(let i=0;i<36;i++){
 let x=24+i*2,y=55+S(i)*1.5
 disk(x,y,15.68,1.48,1.5,i%3?'587939':'698d42',9,.82)
 if(i%3===0)trees.push([...pt(x,y,16),5+R()*4])}
for(let x of [-14,14])for(let y of [26,35,52,65,79]){
 if(x<0&&y>50)continue
 let z=y<36?(x>0?8.3:12):16
 disk(x,y,z,.135,8,white,10,.62)
 for(let u of [-1,1]){b(x+u*.64,y,z+7.93,1.4,.12,.12,white);b(x+u*1.21,y,z+7.82,.66,.28,.16,steel)}}
for(let x=-67;x< -18;x+=4){
 b(x,17.04,20.19,.42,.45,2.12,cream);b(x,16.88,22.27,.69,.7,.18,white)}
b(-42,17,22.49,50.4,.68,.29,cream)
for(let i=0;i<18;i++){
 let x=19+i*3.35;b(x,30,19.44,2.95,10,.23,'7295a0')
 for(let k of [-1,1])b(x+1.45*k,30,19.67,.061,10,.064,steel)}

// steel utility pole with crossarms and suspended conductors
G='North_Utilities'
for(let x of [24,72]){
 for(let s of [-1,1])for(let k of [-1,1])b(x+s*.42,5+k*.42,8,.105,.105,17,grey)
 for(let j=0;j<17;j++){
 b(x,5,8+j,.94,.94,.062,grey)
 for(let s of [-1,1])ribbon([[x-.42,5+s*.42,8+j],[x+.42,5+s*.42,9+j]],.068,grey)}
 for(let z of [22,24])b(x,5,z,.16,4.2,.16,steel)}
for(let y of [3.2,4.2,5.8,6.8])for(let z of [22,24]){
 for(let x of [24,72])disk(x,y,z,.12,.47,dark,8)
 for(let i=0;i<24;i++)b(25+2*i,y,z+.43-1.34*S(P*(i+.5)/24),2.06,.05,.064,coal)}
for(let x of [-26,-60]){
 tower(x);let h=x===-26?60:49.3
 for(let s of [-1,1]){
 b(x+s*10,63,h, .26,44,1,cream);b(x,63+s*22,h,20,.25,1,cream)
 for(let j=0;j<4;j++){let v=47+10*j
 b(x+s*6,v,h,3,4,1.76,grey);for(let i=0;i<6;i++)b(x+s*6,v,h+1.8+i*.075,3.2,4.12,.035,steel)}
 for(let i=0;i<(x===-26?12:9);i++)for(let y of [46,60,74]){
 let z=17.6+i*3.55;b(x+s*10.44,y,z,.66,1.21,.69,white)
 for(let k=0;k<5;k++)b(x+s*10.78,y,z+.13+k*.096,.04,.94,.043,grey)}}}
G='Balcony_Residences'
for(let [cx,cy,a] of [[...N(62,74),.61],[...N(25,78),.55]]){
frame(cx,cy,a)
b(0,0,10,34,17,6.32,sand);b(0,0,16,34,13,22,'dfd6c9')
for(let s of [-1,1])for(let i=0;i<6;i++){
 let z=16.3+3.62*i;b(0,s*6.6,z,33,.24,2.84,blue);b(0,s*7.21,z,34,1.9,.2,white);rail(0,s*8.11,z+.2,34,1.08,steel,.31)
 for(let j=-16;j<17;j+=4){b(j,s*7.21,z,.28,1.88,3.62,white);b(j+1,s*6.76,z,.078,.1,2.9,steel)}
 for(let j of [-12,0,12]){b(j,s*8.12,z,3,.28,3.62,brick);b(j,s*8.27,z+1.47,2.75,.24,1.08,white);b(j,s*8.43,z+1.61,2.47,.15,.81,blue)}}
b(0,0,38,34.6,16.7,.32,white)
for(let x=-14;x<16;x+=5){disk(x,3,38.3,.87,1.76,steel,12);b(x,-2,38.32,4,3,.54,blue)}}
G='Art_Arcades'
for(let [x,y,a,n] of [[144,287,.09,5],[91,384,.69,4]]){
for(let s of [-1,1])for(let j=0;j<n;j++){
 let t=(j-(n-1)/2)*.144,r=141+16*s,X=x+C(a)*(r*C(t)-141)-S(a)*r*S(t),Y=y+S(a)*(r*C(t)-141)+C(a)*r*S(t)
 frame(X,Y,a+t+P/2);let w=r*.144+.88,h=n===5?18:20
 b(0,0,8,w,24,h-7.77,sand);block(0,0,w,14,h,6,'dfd1bc',1)
 for(let k=0;k<6;k++){b(0,7.5,h+3.65*k,w,1.4,.19,white);rail(0,8.1,h+.19+3.65*k,w,.95,dark,.54)}
 for(let k=-8;k<=8;k+=4)b(k,0,h+22,.37,14,1.21,white)}}

G='East_Gate_Detail';frame(...E(320),main+P/2)
for(let s of [-1,1])for(let j=0;j<26;j++){
let t=j*.044,x=s*(11+31*S(t)),y=31*(1-C(t))
b(x,y,-3.6,1.49,.73,1.5,grey,4,1,t*s)
b(x,y,-2.1,1.43,.35,s>0?4.9:3.1,s>0?(j%2?'579e9c':'69aead'):white,4,1,t*s)
b(x,y-.31,-2.3,.11,.15,s>0?5.43:3.37,steel)}
G='East_Square'
b(0,-4,-3.4,46,17,.74,'cbbfae')
b(0,-2,-3,16,24,.38,'9e8d78')
for(let i of [-1,1]){
 b(i*7,-2,-2.61,.16,22,.023,white);b(i*.41,-6,-2.61,.09,12,.027,'ebc357')
 for(let j=0;j<10;j++){let x=i*(9+j*.36),y=-3-j*1.12
 disk(x,y,-2.7,.26,.13,grey,10)
 for(let k=0;k<10;k++){let r=.32*S(P*(k+.01)/10);disk(x,y,-2.58+.32*(1-C(P*k/10)),r,.32*(C(P*k/10)-C(P*(k+1)/10)),'a7a29a',16,S(P*(k+1)/10)/S(P*(k+.01)/10))}}
 tent(i*9,-2,-2.65)
 for(let k=0;k<3;k++)b(i*(8+k),-2,-2.64,.27,2,1.1,coal)
}
for(let j=0;j<12;j++){
 b(0,-1.4-j,-2.61,.52,.96,.13,coal)
 for(let k=0;k<5;k++)disk(0,-1.4-j,-2.48+k*.105,.081,.105,k%2?gold:coal,8)}
booth(-2.58);b(0,-.69,-.15,3.15,.22,1.79,'353536')
b(-14,0,-3,4.4,4.6,17,cream)
for(let [h,w,d,n] of [[3,1.42,3.52,3],[9,2.68,4.24,6]]){
 b(-14,-2.38,h-.19,w+.59,.37,d+.48,white);b(-14,-2.62,h,w,.2,d,blue)
 for(let j=0;j<n;j++)b(-14,-2.84,h+d*.16+j*.63,w+.58,.34,.14,white)
 b(-14,-2.76,h,.085,.07,d,steel)}
for(let i=0;i<28;i++)b(-16.16+i*.16,0,14,.165,4.6,5.6-i*.13,white)
for(let x of [-16,-15.26])disk(x,0,18,.057,6.44,steel,9)
for(let h=19;h<24.4;h+=.54)b(-15.63,0,h,.78,.077,.065,steel)
b(-17,0,-3,12.5,6,4.8,'ac503c');b(-17,0,1.8,12.9,6.5,.21,white)
for(let x of [-20.7,-12.45]){
 b(x,-3.04,-1.93,4.2,.21,2.8,white);b(x,-3.17,-1.79,4,.11,2.53,blue)
 for(let k=-1;k<=1;k++)b(x+k,-3.26,-1.84,.08,.1,2.65,white)
 b(x,-3.27,.15,4,.12,.08,white)}
for(let x of [-15.8,-14.95])b(x,-3.17,-1.91,.63,.19,3.22,white)
for(let i=0;i<24;i++)for(let j=0;j<12;j++){
 let a=j*P/6,t=i/24,r=1-.21*t-.49*t**11+.036*S(i*13+j)
 let p=(a,t,r)=>pt(14-.45*t+1.8*C(a)*r,-2.2+1.09*S(a)*r,-2.64+t*6.81)
 q(p(a,t,r),p(a+P/6,t,r),p(a+P/6,t+1/24,r-.022),p(a,t+1/24,r-.022),['989793','a7a49e','938e88'][(i+j)%3])}
label('玉溪师范学院',13.8,-3.34,3.21,.03,'ae231c',true)
for(let x of [12,16,19])for(let j=0;j<9;j++)disk(x+.35*S(j),1+.3*C(j),-2.68,.55,1.2,'567929',8,.72)

G='West_Waterside';frame()
function archLamp(x,y,z){
 disk(x,y,z,.115,5.1,white,10,.72);disk(x,y,z,.23,.61,'46575b',10,.77)
 for(let s of [-1,1]){
 for(let j=0;j<13;j++){let a=j*.149,d=a+.15,p=(t,r)=>pt(x+s*(1.23-r*C(t)),y,z+4.94+r*S(t))
 q(p(a,1.17),p(a,1.29),p(d,1.29),p(d,1.17),white)}
 b(x+s*1.64,y,z+6,.72,.38,.16,'e9ece6',10,.69)}}
function palm(x,y,z,h){
 disk(x,y,z-.3,.29,h+.3,'75624d',11,.59)
 for(let i=0;i<h;i+=.28)disk(x,y,z+i,.303-.109*i/h,.095,'8e7957',9,.91)
 for(let k=0;k<18;k++){
 let a=k*2.4,l=2.8+1.23*R(),v=k%3-1
 let p=(t,u,f=0)=>pt(x+l*t*C(a)-u*S(a),y+l*t*S(a)+u*C(a),z+h+t*(4.4+v*1.7)-5*t*t-f)
 let c=['3b6228','59862b','69903a'][k%3]
 for(let j=0;j<13;j++){let t=j/13
 for(let s of [-1,1]){let w=s*.59*S(P*(t+.04));q(p(t,0),p(t+.08,0),p(t+.18,w,.27),p(t+.118,w,.29),c)}}}}
for(let x of [-451,-388]){
 b(x,-237,-1.92,9,32,2.38,'876c5a');b(x,-237,.46,8.3,32,.083,'d8d1bf')
 for(let s of [-1,1]){
 b(x+s*3.65,-237,.55,.81,32,.039,'ab5344')
 for(let j=0;j<23;j++){b(x+s*4.2,-252+j*1.39,.51,.2,.2,1.09,white)}
 for(let h of [.7,1.22,1.59])b(x+s*4.2,-237,h,.12,32,.118,white)}
 for(let i=0;i<4;i++)b(x,-220.8+i*.46,-1,9,.47,1.46-.102*i,sand)
 for(let i=-6;i<=6;i++)b(x,-211+i*.86,.29,4,.48,.035,white)}




for(let x=-475;x<=-369;x+=6)if(A(x+451)>6&&A(x+388)>6){
 trees.push([x,-218,0,6+R()*3]);trees.push([x,-251,0,5+R()*4])
 if(x%3===-1)archLamp(x,-217,0)}
G='West_Checkpoint';frame(-511,-214,-P/2+.21)
b(0,0,-.35,20,23,.68,'a89885')
booth(.34);b(0,1,3.16,4.4,4.73,1.14,'575b5e',4,.31)
for(let j=0;j<7;j++)b(0,1,3.15+.15*j,4.58-j*.39,4.91-j*.42,.1,'6e7172',4,.94)
for(let s of [-1,1]){tent(s*7.8,1,.36);b(s*10,0,.32,.8,14,.58,'9d6351')
 for(let j=0;j<11;j++)b(s*1.13,-2.6-j*.73,.35,2.6,.11,.037,white,4,1,-s*.57)
 for(let j=0;j<9;j++){let x=s*(2.2+.13*j);disk(x,-2-j,.37,.21,.61,'e65024',9,.16);disk(x,-1.99-j,.65,.135,.11,white,9,.78)}}
for(let j=0;j<13;j++)R() // old duplicate stone removed
for(let i=0;i<12;i++){
 let x=-481+2*S(i),y=-198+6*i
 trees.push([x,y,height(x,y),8+R()*4])}
frame(-503,-183,P/2);block(0,0,35,15,0,2,cream,1)
for(let j=0;j<14;j++)b(0,0,7.63+j*.13,36,16-j*1.11,.16,'5a87a9')
G='West_Island';frame(-365,-211)
disk(0,0,-1,12,1.33,road,48);disk(0,0,.33,5,.29,sand,48);disk(0,0,.62,4.8,.23,green,48)
trees.push([-365,-211,.85,9]);b(-2,0,.85,1.8,3,2.64,'ae9b7c',7,.65)
for(let i=0;i<36;i++)disk(4.35*C(i*P/18),4.35*S(i*P/18),.8,.43,.5,i%4?'627e2f':'963d39',8,.74)
G='West_Twin_Courts';frame(-423,-177)
b(0,0,-.64,40,36,.84,'498576')
function arc(x,y,z,r,start,end,c,w=.075){
 let p=(a,r)=>pt(x+r*C(a),y+r*S(a),z)
 for(let j=0;j<64;j++){let a=start+(end-start)*j/64,t=a+(end-start)/64
 q(p(a,r),p(a,r+w),p(t,r+w),p(t,r),c)}}
for(let x of [-9.64,9.64]){
 b(x,0,.2,15.2,28.2,.045,'327ab2');rect(x,0,.26,15,28,white,.083)
 disk(x,0,.25,1.8,.017,'579780',40);arc(x,0,.28,1.8,0,2*P,white)
 b(x,0,.28,15,.084,.018,white)
 for(let s of [-1,1]){
 b(x,s*11.09,.25,4.88,5.8,.018,'4a9076');rect(x,s*11.1,.28,4.9,5.8,white,.08)
 arc(x,s*8.2,.29,1.8,0,P*2,white)
 arc(x,s*12.42,.28,6.75,s>0?P:0,s>0?2*P:P,white)
 for(let i of [-1,1])b(x+i*6.79,s*13.21,.28,.08,1.59,.024,white)
 b(x,s*15.6,.2,1.18,2.8,.63,'195845')
 b(x,s*15.82,.82,.26,.36,2.67,'277260');b(x,s*14.39,3.46,.22,2.93,.21,'236852')
 b(x,s*12.86,3.11,1.82,.11,1.08,'e4f1ec')
 for(let j of [-1,1]){b(x+j*.89,s*12.86,3.1,.052,.136,1.12,glass);b(x,s*12.86,3.65+j*.54,1.82,.136,.052,glass)}
 arc(x,s*12.53,3.3,.225,0,2*P,'cf471c',.036)
 for(let k=0;k<12;k++)b(x+.215*C(k*P/6),s*12.53+.215*S(k*P/6),2.92,.016,.016,.38,white)}}
for(let s of [-1,1]){
 for(let j=-20;j<=20;j+=2)disk(j,s*18,.18,.064,3.7,'1f6559',8)
 for(let j=0;j<16;j++)b(0,s*18,.3+.232*j,40,.027,.026,'286855')
 for(let x=-20;x<=20;x+=.32)b(x,s*18,.22,.023,.023,3.53,'347057')
 for(let j=-17;j<=17;j+=5)if(A(j)>3)disk(s*20,j,.2,.07,3,'327963',8)}
G='West_Palm_Walk';frame()
b(-451,-164,-.5,13,89,.76,'c7b39c')
for(let j=-207;j< -120;j+=1.5)b(-451,j,.26,13,.039,.016,'988974')
for(let s of [-1,1]){
 b(-451+s*4,-164,.26,.39,88,.023,'934d40')
 for(let j=0;j<10;j++){let y=-198+j*8
 palm(-451+s*5.1,y,.29,5+R()*2.2)
 if(j%2===0)archLamp(-451+s*4.3,y+2,.3)
 if(s<0)trees.push([-461,y,.1,8+R()*4])
 let x=-451+s*5.2
 for(let k of [-1,1])b(x,y+4+k,.27,.6,.16,.44,coal)
 for(let k=0;k<5;k++)b(x+.12*k-.24,y+4,.71,.103,2.6,.077,'945834')
 for(let k=0;k<3;k++)b(x+s*.29,y+4,.84+k*.145,.069,2.6,.123,'8b5737')}}
for(let j=0;j<33;j++){
 let x=-489+j*3
 if(A(x+451)<9)continue
 b(x,-201,-.31,3.01,6,.58,'858986');b(x-1.47,-201,.27,.09,5.4,.021,white)
 if(j%6!==2)car(x,-201,.29,[white,steel,coal,blue,'842e25'][j%5])
 if(j%2===0)trees.push([x,-196.5,0,7+R()*4])}
for(let j=0;j<23;j++)trees.push([-401,-194+j*3,0,6+R()*4])
G='West_Music';frame(-421,-141)
block(0,0,43,14,0,4,'edece1',1)
for(let i=0;i<4;i++){
 let z=.84+3.65*i
 b(0,-7.48,z,39,.21,2.21,'365262')
 for(let x=-19;x<=19;x+=1.26)b(x,-7.61,z,.07,.1,2.24,steel)
 b(0,-7.64,z+1.61,39,.08,.08,white);b(0,-7.57,z-.24,40,.66,.23,'d4d9d9')}
disk(-18,-4,0,5,17.5,'f4f0df',42)
for(let i=0;i<4;i++)disk(-18,-4,1.38+i*3.6,5.04,1.57,'345063',42)
b(-18,-9,0,3,.52,17.71,white);b(-18,-9.34,15.1,1.83,.21,1.84,scarlet)
label('音乐学院',-18,-9.41,14.52,.092,'912622',true)
for(let j=-12;j<=12;j++)b(16+j*.4,-7.9,14.54,.41,.64,.9+3.6*Math.sqrt(1-(j/12)**2),white)
b(16,-8.2,0,8,3.1,4.2,glass);b(16,-9.6,4.18,9,4,.36,white)
for(let x of [12,20])disk(x,-11,0,.26,4.2,white,12)
frame();b(-422,-154,-.46,47,9,.72,'8a8279')
for(let x=-442;x<-397;x+=4)trees.push([x,-158.2,.22,6+R()*3])
G='West_Stair';frame()
for(let i=0;i<34;i++)for(let s of [-1,1]){
 let y=-123+i,x=-451+s*7,h=.27+11*cl(i/29)
 b(x,y,h-5,1.52,1.03,5.64,'968876')
 disk(x,y,h+.58,.78,.94,i%3?'4b742c':'628339',9,.75)
 if(i%9===0)archLamp(x,y,h+.61)}
for(let i=0;i<26;i++){
 let x=-468+R()*4,y=-197+3*i
 disk(x,y,height(x,y)-.23,2.43,1.27+R()*1.54,i%3?'507632':'698735',9,.67)}

for(let j=0;j<4;j++){
 for(let i=0;i<16;i++){let y=-123+7.25*j+i*.36,h=.27+(16*j+i+1)*11/64
 b(-451,y,h-2.2,12,.37,2.2,'c3b29b');b(-451,y-.16,h,12,.058,.017,'847767')
 for(let s of [-1,1]){b(-451+6*s,y,h-2.1,.42,.38,2.58,sand);if(i%4===0)b(-451+s*5.46,y,h,.087,.09,1,steel)
 b(-451+s*5.46,y,h+.98,.078,.38,.129,steel)}}
 b(-451,-116.66+j*7.25,.93+j*2.75,12,1.82,2.09,sand)}
b(-451,-85,9,14,19,2.27,sand)
for(let i=0;i<16;i++)for(let s of [-1,1]){let y=-123+i*3,x=-451+s*(9+2*R());trees.push([x,y,height(x,y),7+R()*6])}
G='West_Academic'
house(-420,-73,0,44,18,11,5,white);house(-485,-68,0,43,16,11,5,'c75537')
house(-369,-158,P/2,58,16,0,4,white)
for(let i=-26;i<=26;i+=4)b(i,9,3.2,3.65,3,.34,'ae3328')
{
let ivory='f3e7bc',jade='216263',snow='faf8ea',wine='ad2829'
function window9(x,y,z,w,h,c=jade){
b(x,y,z,w,.18,h,c)
for(let s of [-1,0,1])b(x+s*w/2,y-.13,z,.095,.14,h,snow)
for(let f of [0,.72,1])b(x,y-.16,z+h*f,w+.2,.16,.093,snow)}
function pediment(x,y,z,w,h){
tri(pt(x-w/2,y,z),pt(x+w/2,y,z),pt(x,y,z+h),snow)
tri(pt(x-w*.39,y-.05,z+.09),pt(x+w*.39,y-.05,z+.09),pt(x,y-.05,z+h*.77),ivory)
b(x,y,z-.1,w+.24,.5,.16,'c3c7c1')}
function fan(x,y,z,r,fill){
for(let i=0;i<32;i++){
let p=(j,t)=>pt(x+t*C(j*P/32),y,z+t*S(j*P/32))
tri(pt(x,y,z),p(i,r),p(i+1,r),fill);q(p(i,r),p(i+1,r),p(i+1,r+.2),p(i,r+.2),snow)
if(i%4===0)tri(pt(x,y-.05,z),pt(x+r*C(i*P/32),y-.05,z+r*S(i*P/32)),pt(x+r*C((i+.17)*P/32),y-.05,z+r*S((i+.17)*P/32)),steel)}}
G='Pinweiyuan';frame(-244,213,.33);b(0,-25,7.6,58,7,.55,'b5aaa0');for(let k=-26;k<=26;k+=3)if(A(k)>9)b(k,-18,8.21,.09,5,.04,white)
b(0,0,5,58,43,3.2,'c1b8a5')
b(0,3,8.2,52,24,14,ivory);b(0,1,8.2,16,24,16.4,ivory)
for(let s of [-1,1]){
for(let j=0;j<4;j++){
let x=s*(10.5+4.3*j)
window9(x,-9.1,8.74,2.85,7.95)
for(let z of [11,13])b(x,-9.26,z,2.8,.13,.09,snow)
window9(x,-9.12,17.95,2.2,2.49);pediment(x,-9.34,20.56,2.8,.56)
b(x,-9.3,17.75,2.75,.51,.2,snow)}
for(let j=0;j<3;j++)window9(s*5.77,-11.1,14.05+j*3.26,1.9,2.01)
for(let z of [17,21.6,22.1])b(s*17,-9.2,z,18.25,.75,.26,snow)
for(let j=0;j<4;j++)b(s*17,1+j*3,22.2,12,2.3,.68,'465e6a')}
pediment(0,-11.2,24.55,15,2.6)
b(0,-11.27,24.27,16.8,.84,.36,snow)
window9(0,-11.1,13,6.5,6.88)
fan(0,-11.2,19.88,3.24,jade)
window9(0,-11.17,8.66,13,4)
for(let x of [-8,0,8]){disk(x,-14,8.61,.51,4.31,'c2a887',20,.84);disk(x,-14,8.58,.63,.23,snow)}
b(0,-13,12.82,20,4,.43,snow);b(0,-14.94,13.18,19.75,.28,1,'29232b');b(0,-13,14.14,20,4,.19,snow)
for(let i=0;i<3;i++){b(0,-15.8+i*.48,8.2,18,.5,(i+1)*.16,'b44832');label('品味苑'[i],(i-1)*4.2,-11.57,17.97,.071,wine)}
for(let s of [-1,1])for(let i=0;i<8;i++)b(s*(11+i*2),-10.5,8.25,2,1,.78,'678337')
G='Services';frame(-227,274,.39);b(0,-23,10,66,7,1.18,'918e88');for(let i=-28;i<=28;i+=2){b(i,-17,11.18,.063,4,.035,'e3c074');if(A(i)>4&&A(i)<17)b(i,-14,11.18,1.96,1,.87,'64843e')}
b(0,0,8,74,41,3.17,'c1bba9');b(0,1,11,66,21,13.4,ivory)
for(let j=0;j<10;j++){
let x=-18+j*4
for(let z of [17.25,21.1])window9(x,-9.65,z,2.04,1.38)
fan(x,-9.8,22.8,1.28,snow)
for(let s of [-1,1])b(x+s*1.24,-9.82,16,.16,.42,6.9,snow)
if(j>0&&j<9)label('学生事务服务中心'[j-1],x,-9.91,17.21,.047,'47555d')}
for(let s of [-1,1]){b(s*26.5,.5,11,12,22,15,ivory);pediment(26.5*s,-10.7,23.6,11.7,2.1)
for(let j=-1;j<=1;j++){let x=s*26.5+j*3.24;window9(x,-10.64,16,2.4,7.31);disk(x-1.49,-10.94,16,.23,7.5,snow,12)}}
for(let [x,w,t,c] of [[-16,9,'回族食堂',wine],[-5,11,'中国农业银行','16897c'],[10,18,'教育超市一店','617376'],[26,11,'校园网服务中心',blue]]){
window9(x,-10.77,11.6,w,3.32);b(x,-11.1,14.8,w,.78,1.11,c);label(t,x,-11.56,15.78,.032,snow)
for(let j=0;j<3;j++)b(x,-12.8+j*.42,11.17,w,.45,.15*(j+1),sand)
if(x===10)for(let j=0;j<90;j++)b(x-9+j*.2,-11.88,14.56,.2,2.43,.21,j%2?jade:white)}
G='Ziwei';frame(...N(101,57),P+.61)
b(0,0,10,40,37,6.3,sand);b(-3,-19,11,34,5,5.3,grey)
b(-5,1,16.3,22,21,20.5,'ad4739');b(10.5,5.5,16.3,9,12,20.5,brick)
for(let j=0;j<5;j++){
let z=16.3+4.1*j
window9(-5,-9.62,z+.25,21.9,3)
for(let i=-15;i<=5;i++)b(i,-9.85,z+.22,.07,.14,3.1,steel)
b(-5,-9.67,z+3.27,22,.46,.83,'b64c35')
for(let i=0;i<20;i++){
let a=i*P/40,t=a+P/40,p=(u,h,r=9)=>pt(6+r*S(u),-.5-r*C(u),z+h)
for(let [h,k,c] of [[0,.25,brick],[.25,3.27,i%6===3?'6690a6':'385866'],[3.27,4.1,'bf503d']])q(p(a,h),p(t,h),p(t,k),p(a,k),c)
for(let h of [.3,1.1,2.53,3.21])q(p(a,h,9.03),p(t,h,9.03),p(t,h+.065,9.03),p(a,h+.065,9.03),steel)
disk(6+9*S(a),-.5-9*C(a),z+.24,.057,3.06,snow,6)
if(j===4)tri(p(a,4.1),p(t,4.1),pt(6,-.5,36.8),grey)}
b(16.6,2,z,3,3,4.06,'48727d');b(16.6,2,z+3.81,3.3,3.3,.27,grey)
for(let s of [-1,1])for(let k of [-1,1])b(16.6+s*1.5,2+k*1.5,z,.14,.14,4.1,steel)}
b(16.6,2,36.8,4,4,.36,grey)
b(-13,-10,20.7,2,.28,14,'672f2b');label('滋味苑',-13,-10.24,31,.057,white,true)
label('滋味苑',3,-9.97,20.34,.028,snow)
for(let j=0;j<3;j++)b(-4,-11.3+j*.45,16.3,18,.48,.14*(j+1),brick)
G='Literature';frame(-470,-296,P)
b(0,0,-2,56,20,19,'e8debd')
for(let j=0;j<4;j++){window9(0,-10.15,2+j*3.75,34,2.5,'547485')
for(let k=-17;k<=17;k+=2)b(k,-10.4,2+j*3.75,.12,.22,2.6,snow)
for(let s of [-1,1])window9(s*23,-10.2,2+j*3.75,2.4,2.3)}
b(0,0,17,57,21,.43,snow);b(-21.8,-10.55,6.3,9.35,.52,10.75,'e8debd');badge(-23.71,-10.82,13.91,1.78);label('文学院',-19.85,-10.89,16.5,.11,wine,true)
}


}

G='West_Approaches';frame()
for(let i=0;i<18;i++){
 let y=-199+4*i
 b(-462,y,-.24,3,4.04,.44,'687839')
 disk(-462,y,.18,1.35,1.02,i%4?'456c35':'855247',10,.78)}
for(let s of [-1,1])for(let j=0;j<7;j++){if(j===2||j===3)continue;
 let x=-423+20*s
 for(let h of [.4,1.4,2.4,3.1])b(x,-193+j*5,h,.045,4.96,.046,'225f4e')}

for(let x=-485;x< -366;x+=4){
 if(A(x+451)<6||A(x+388)<6)continue
 for(let y of [-221,-252])disk(x,y,height(x,y)-.48,1.7,1.17,'648539',9,.76)}
for(let y=-121;y< -93;y+=2){
 let h=11*cl((y+123)/29)
 for(let x of [-462,-440])trees.push([x,y,height(x,y),6.2+R()*4])}
{
G='Track_Walk';frame(-175,-85,-.9);for(let s of [-1,1])for(let t of [-1,1]){let p=(u,v)=>pt(s*u,t*v,-9.67);for(let i=0;i<24;i++){let k=i/24,l=(i+1)/24;tri(p(54,30),p(54+22*k,4+3*k*k),p(54+22*l,4+3*l*l),'9bba4e')}}
ring(48,4.8,-9.47,'d2cbbd')
for(let s of [-1,1])for(let x=-42;x<=42;x+=3){
if(s>0&&A(x-18)<4||s<0&&A(x)<14)continue
b(x,s*48,-9.8,.1,.11,2.47,'224b3d')
for(let j of [-9.2,-8.35,-7.4])b(x,s*48,j,3,.07,.09,'244739')}
for(let x of [-38,-25,25,38])for(let y of [-19,19]){
for(let s of [-1,1]){b(x,y+s*1.6,-9.6,.085,.095,1.9,white);b(x+1,y+s*1.6,-9.6,.08,.08,1.9,white);b(x+.5,y+s*1.6,-7.7,1.08,.08,.08,white)}
b(x,y,-7.7,.09,3.28,.08,white)}
G='Flat_Stage'
let roof='677d93',snow='f4f5ef'
b(0,-56,-11,24,12,2.37,'c7c4b9');b(0,-56,-8.63,23.8,11.9,.11,'727c86')
tri(pt(-12,-61.32,-2.15),pt(0,-61.32,-.46),pt(12,-61.32,-2.15),'c7d4df')
 q(pt(-11.61,-61.34,-2.19),pt(-11.61,-49.34,-2.19),pt(11.61,-49.34,-2.19),pt(11.61,-61.34,-2.19),'e8e7df')
 b(0,-61.6,-8.55,24,.56,6.4,'c7d4df')
for(let s of [-1,1]){
b(s*11.77,-56,-8.6,.42,12,6.5,snow)
b(s*11.61,-50.23,-8.55,.54,.58,6.5,snow)
for(let j=0;j<4;j++)b(s*9,-49.88+j*.38,-9.6,5,.39,1.08-j*.23,snow)
let p=(x,y,h)=>pt(s*x,y,-.44-x*.135+h)
q(p(0,-63,0),p(13,-63,0),p(13,-49,0),p(0,-49,0),roof)
for(let y of [-63,-49]){tri(p(0,y,0),p(13,y,0),pt(0,y,-2.2),snow);q(p(0,y,0),p(13,y,0),p(13,y,-.16),p(0,y,-.16),steel9())}
for(let j=0;j<26;j++)b(s*j*.5,-56,-.44-j*.0675,.043,14,.054,'8da1af')}
function steel9(){return 'bbc5cc'}
b(0,-49.2,-3.15,25.9,.52,.98,snow)
for(let i=-12;i<=12;i++)b(i,-48.92,-3.12,.032,.04,.92,'aeb6b5')
for(let s of [-1,1])for(let i=15;i<=42;i+=4){b(s*i,-56,-10,4,6,.54,'b44b44');trees.push([...pt(s*i,-55,-9.45),7.8])}
for(let i=0;i<8;i++){b(36,-61,-9.6+i*1.38,6,.28,1.38,i%2?'899faf':'7997a9');for(let j=0;j<6;j++)b(33+j+.36*S(i),-60.76,-9+i*1.38,.2,.2,.24,j%2?brick:gold)}
b(36,-61,1.42,7,4,.24,sand)
G='Stage_Motto';frame(...track9(0,-61.32),P-.9)
 badge(0,-.012,-4.56,1.38)
 for(let side of [-1,1])Array.from(side<0?'至真至善':'致美致用').forEach((ch,i)=>{
 let x=side*5.55+(i-1.5)*2.06
 glyph10(ch,(a,b,d)=>pt(x+a,-.008-d,-6.49+b),1.44,1.46,'a51e31',.105)})
 frame(-175,-85,-.9);G='Flag_Terrace'
for(let x=-42;x<=42;x++){
let z=-5.35-4.12*cl((x-6)/10)
if(x>15&&x<23)continue
b(x,54,-11,1.06,3,z+11,'517337')
b(x,57,-11,1.04,3.5,z+11.1,'c7b397')
b(x,55.4,z,.067,.07,1.15,'383c37');b(x,55.4,z+1.15,1.03,.09,.08,grey)
if(x<-9)for(let j=0;j<4;j++)b(x,60+j*1.22,-9,1.03,1.23,4.2+j*.56,j%2?'966b49':'af7f53')}
for(let i=0;i<50;i++){
let a=i*.0314,x=-42-56*S(a),y=56*C(a)
b(x,y,-11,1.85,4,5.67,'b9a58d',4,1,a)
b(-42-53.4*S(a),53.4*C(a),-11,1.78,1.85,5.55,'587438',4,1,a)
b(x,y,-5.32,.075,.075,1,grey);b(x,y,-4.34,1.86,.07,.07,grey,4,1,a)}
b(0,58,-6,9,6,.84,'383e43');b(0,61,-5.2,9,.3,1.6,'2e333b')
for(let i=0;i<3;i++)b(0,58,-5.16+i*.19,5-i*.48,3.3-i*.45,.2,white)
for(let i of [-1,0,1])disk(i*1.37,58,-4.58,.074,i?10:13,white,10)
for(let j=0;j<16;j++){let p=(k,h)=>pt(-k*.15,58+.17*S(k*.6),8.18+h-.014*k);q(p(j,0),p(j+1,0),p(j+1,-1.53),p(j,-1.53),'d91f23')}
G='Literature_Promenade';frame()
for(let i=1;i<climb9.length;i++){
let [x,h]=climb9[i-1],[X,H]=climb9[i],n=Math.max(1,Math.round((H-h)/.17)),l=(X-x)/n
for(let j=0;j<n;j++){
let u=x+(j+.5)*l,z=h+(j+1)*(H-h)/n
b(u,-266,z-1, l+.012,15,1,'e2cda6')
for(let s of [-1,1])b(u,-266+s*7,z-.46,l+.01,1.1,.51,n>1?white:'b58068')
if(n>1)b(u-l*.5,-266,z,.065,13,.012,'fff1d1')}
if(n===1){
for(let u=x+5;u<X-4;u+=13){
b(u,-266,h,6,2.5,.26,'a57951');b(u,-266,h+.26,5.82,2.3,.42,'668737')
for(let k=-1;k<=1;k++)disk(u+k*1.7,-266,h+.66,.84,.72,'87404c',10,.68)
for(let s of [-1,1]){disk(u,-266+s*6.36,h,.072,3,grey,8);disk(u,-266+s*6.36,h+3,.31,.3,white,8,1.3)
b(u+2,-266+s*5.5,h,2,.55,.49,'8a6145')}}
for(let u=x+1;u<X;u+=2)b(u,-266,h,.036,13,.009,'c9b28f')}}
for(let x=-340;x<-111;x+=6)for(let s of [-1,1])trees.push([x,-266+s*11,height(x,-266+s*11),6+R()*5]);for(let x of [-451,-388])b(x,-255,-1,9,8,1.54,'d6bf99')
for(let j=0;j<12;j++)b(-451,-273.4-j*1.05,.1,6,1.06,.44+j*.061,sand)
b(-451,-285,0,9,6,1.2,sand)
for(let i=0;i<4;i++)b(-96+i*.63,-266,13,2,10,1.18+i*.37,white)
for(let i=0;i<3;i++)b(-509,-249-i*4,-1,8,4,1.26,sand)
b(-509,-232,-1,8,31,1.26,sand)
frame(-463,-256,-P/2);b(0,0,-1,15,2.7,3.6,'e3d9c3',8,.89);label('玉溪师范学院',0,-1.45,2.26,.059,'a97239')
}

// Set interiors, not surveyed floor plans. Local Y is direction of flight.
const shots=[]
function carve(names,x0,x1,y0,y1,z0,z1){
 const [X,Y]=origin,c=C(ang),s=S(ang)
 for(let name of names){
 let src=groups[name],out=groups[name]=[]
 let push=(p,col)=>{for(let i=2;i<p.length;i++)out.push(...p[0],...p[i-1],...p[i],col)}
 for(let i=0;i<src.length;i+=10){
 let poly=[src.slice(i,i+3),src.slice(i+3,i+6),src.slice(i+6,i+9)]
 for(let [axis,t,m] of [[2,z0,1],[2,z1,-1],[0,x0,1],[0,x1,-1],[1,y0,1],[1,y1,-1]]){
 const inside=[],outside=[],distance=p=>m*((axis===2?p[2]:axis===0?(p[0]-X)*c+(p[1]-Y)*s:(p[1]-Y)*c-(p[0]-X)*s)-t)
 let a=poly.at(-1),u=distance(a)
 for(let b of poly){let v=distance(b)
 if((v<0)!=(u<0)){let r=a.map((f,k)=>f+(b[k]-f)*u/(u-v));inside.push(r);outside.push(r)}
 ;(v<0?outside:inside).push(b);a=b;u=v}
 push(outside,src[i+9]);poly=inside;if(!poly.length)break
 }}}
}
function room(id,X,Y,rot,D,W,Z,H,gate,groupsToOpen,keys){
 frame(X,Y,rot);G=id
 shots.push({id,origin:[X,Y,Z],rot,D,W,H,gate,keys})
 carve(groupsToOpen,-gate,gate,-D-1,D+1,Z+.49,Z+H-.21)
 let box=(x,y,z,w,d,h,c,r=0)=>b(x,y,Z+z,w,d,h,c,4,1,r)
 const ink='283335',timber='99633f',oak='cc9561',teal='225758',iv='efe7d7',lamp='fffce3',brass='bf914c',len=D*2
 let plank=id==='Piano',hall=id==='Gallery'
 box(0,0,-.18,2*W,len,.18,plank?'966342':'a49a8a')
 q(pt(-W,D,Z+H),pt(W,D,Z+H),pt(W,-D,Z+H),pt(-W,-D,Z+H),'efe8db')
 for(let i=-W;i<W-.01;i+=plank?.24:1){
 let size=plank?.24:1;box(i+size/2,0,0,size-.009,len,.012,plank?['c68e5e','d39d66','c28a5b','ce9865'][Math.abs(Math.round(i/.24))%4]:'d5ccba')}
 if(!plank)for(let y=-D;y<D;y+=1)box(0,y,.013,W*2,.012,.003,'a29783')
 for(let s of [-1,1]){
 box(s*(W+.07),0,0,.14,len,H,iv)
 box(s*(W-.025),0,0,.06,len,1.04,hall?teal:timber)
 box(s*(W-.06),0,.98,.08,len,.07,brass)
 box(s*(W-.06),0,0,.09,len,.12,ink)
 let y=s*D
 for(let k of [-1,1]){
 box(k*(W+gate)/2,y-s*.37,0,W-gate,.26,H,iv)
 box(k*gate,y,.48,.105,1.01,H-.64,ink)
 box(k*(gate-.15),y-s*.41,.51,.095,.94,H-.8,teal,k*s*.39)}
 box(0,y-s*.29,.0,gate*2,.39,.49,iv);box(0,y,.46,gate*2+.22,1.1,.08,oak)
 box(0,y,H-.21,gate*2,.58,.21,iv);box(0,y,H-.25,gate*2+.16,1.03,.08,ink)
 for(let j=-D+1.5;j<D;j+=3){
 box(s*1.29,j,H-.098,.21,2.42,.086,'726951');box(s*1.29,j,H-.122,.162,2.32,.03,lamp)
 q(pt(s*1.29-.08,j-1.16,Z+H-.121),pt(s*1.29+.08,j-1.16,Z+H-.121),pt(s*1.29+.08,j+1.16,Z+H-.121),pt(s*1.29-.08,j+1.16,Z+H-.121),lamp)
 box(0,j,H-.04,W*2,.034,.04,'bdb8a8')}
 }
 function plant(x,y){
 disk(x,y,Z,.24,.46,'a25b43',16,.79)
 for(let i=0;i<21;i++){let a=i*2.4,l=.32+.12*S(i),p=(r,h,t=0)=>pt(x+r*C(a)-t*S(a),y+r*S(a)+t*C(a),Z+h)
 q(p(0,.42),p(l*.62,.96,.08),p(l,1.25+.29*S(i*4)),p(l*.62,.96,-.08),i%2?'426344':'6e9142')}}
 if(plank){
 for(let side of [-1,1])for(let v of [-4.65,.38,4.68]){
 let x=side*(W-.24)
 box(x,v,1.24,.1,2.21,1.51,ink)
 box(x-side*.067,v,1.31,.06,2.08,1.37,iv)
 for(let j=0;j<5;j++)box(x-side*.105,v,1.76+j*.096,.023,1.79,.014,timber)
 for(let j=0;j<6;j++){
 let yy=v-.68+j*.275,h=1.78+.095*((j*3+4)%5)
 box(x-side*.125,yy,h,.028,.115,.075,ink);box(x-side*.127,yy+.054,h,.027,.019,.34,ink)}}
 for(let s of [-1,1])for(let i=-30;i<=30;i++)box(s*(W-.1),i*.213,1.12,.11,.126,1.85,i%4?oak:timber)
 // piano keyboard along Y
 for(let [x,y] of [[-2.85,-2.2],[2.89,2.8]]){
 let k=Math.sign(x)
 box(x,y,.07,.63,1.83,1.24,'202026');box(x,y,1.31,.72,1.89,.066,ink)
 box(x-k*.37,y,.69,.47,1.82,.09,ink)
 for(let i=0;i<52;i++){
 let v=y-.826+i*.0324;box(x-k*.45,v,.78,.28,.03,.035,iv)
 if(![2,6].includes(i%7))box(x-k*.38,v+.015,.815,.155,.017,.045,'151a1c')}
 for(let j of [-1,1]){box(x-k*.42,y+j*.86,.05,.26,.08,.78,ink);box(x-k*1.16,y+j*.36,.01,.255,.05,.44,ink)
 box(x-k*.34,y+j*.135,.88,.033,.26,.32,iv)
 for(let i=0;i<14;i++)box(x-k*.36,y+j*.135,.935+i*.015,.01,.194,.004,'665649')}
 box(x-k*1.16,y,.44,.42,.88,.1,'542e26')
 for(let j of [-1,0,1])box(x-k*.4,y+j*.1,.08,.25,.05,.038,brass)}
 plant(3,-5.6);plant(-3,5.6)
 }else if(hall){
 for(let y=-19;y<=19;y+=4.75)for(let s of [-1,1]){
 let x=s*(W-.13);box(x,y,0,.21,.33,H,'d4bc96');box(x,y,H-.38,.35,.47,.38,oak)
 if(y>18)continue
 if((Math.round(y/4.75)+s+1)%2===0){
 box(x,y+2.36,0,.17,1.8,2.67,ink);box(x-s*.1,y+2.36,.04,.06,1.65,2.54,timber)
 for(let k of [-1,1])box(x-s*.15,y+2.36+.39*k,1.3,.04,.48,.98,'669697')
 box(x-s*.17,y+2.36,.04,.04,.035,2.57,brass)
 }else{
 box(x,y+2.37,1.24,.14,2.8,1.31,brass);box(x-s*.09,y+2.37,1.3,.06,2.68,1.19,'f2ead7')
 for(let j=0;j<25;j++)box(x-s*.14,y+1.17+j*.1,1.39,.04,.09,.52+.22*S(j*.42)+.18*C(j),j%3?teal:'729997')
 }}
 for(let y of [-17,-8,6,16])plant(y<0?2:-2,y)
 for(let s of [-1,1])box(s*1.63,0,.018,.086,len,.012,'977346')
 }else{
 for(let s of [-1,1])for(let i=0;i<6;i++){
 let v=i*2.22-5.4
 for(let j=0;j<2;j++){
 let x=s*(2.13+j*1.48)
 box(x,v,.75,1.35,.61,.07,oak);box(x,v+.27,.33,1.21,.05,.42,timber)
 for(let k of [-1,1]){box(x+k*.56,v,.018,.046,.43,.74,ink);box(x+k*.39,v-.69,.02,.053,.32,.42,ink)}
 box(x,v-.69,.44,.92,.41,.066,'99502e');box(x,v-.92,.46,.92,.064,.44,timber)
 if(i%2===j)box(x,v,.823,.41,.28,.04,iv,s*.22)}}
 box(W-.13,0,.92,.1,6.2,1.68,timber);box(W-.22,0,.99,.08,6.07,1.54,'1a4940')
 for(let j=0;j<44;j++)box(W-.27,-2.73+j*.124,1.7+.37*S(j*.34),.02,.13,.029,iv)
 for(let i=0;i<3;i++){box(-W+.12,-4+4*i,.06,.22,3.5,2.47,timber)
 for(let j=0;j<5;j++){box(-W+.34,-4+4*i,.1+j*.46,.53,3.36,.055,oak)
 for(let k=0;k<28;k++)box(-W+.36,-5.56+4*i+k*.113,.158+j*.46,.36,.105,.31+.077*C(k*7+j),[teal,timber,'6a8394',brick,iv][(k+j)%5])}}
 plant(-3.3,7.7);plant(3.4,-7.66)}
}
room('Piano',-421,-141,0,7.25,4,10.96,3.41,1.92,['West_Music'],[
[-15,-71,24,.27,.32,-.09],[-6,-42,12,.22,.22,-.11],[-1.6,-22,5,.15,.16,.045],[-.2,-11,2.17,.038,.044,.04],[.09,-6.3,1.66,-.05,.035,.035],[-.38,-1.6,1.33,.04,-.024,-.057],[.15,3.7,1.6,.035,-.055,-.03],[.12,9.6,2,-.05,-.18,.07],[-1.2,19,6,-.12,-.34,.12],[-6,34,18,-.31,-.13,.09],[-16,53,29,-.48,.19,0]])
room('Gallery',...N(-42,101),P+1.15,22,2.82,38.34,3.33,1.41,['Engineering','Engineering_Court'],[
[19,-94,35,-.37,.51,.1],[7,-67,17,-.31,.45,.13],[1.2,-44,6,-.1,.23,-.07],[-.23,-31,2.39,.012,.072,-.055],[0,-21,1.63,.04,.011,0],[.37,-11,1.29,-.055,-.05,.09],[-.37,0,1.88,-.035,.008,-.055],[-.26,11,1.36,.036,.02,-.065],[.06,21,1.67,.007,-.067,.018],[.35,34,2.45,.1,-.08,-.13],[5,51,6,.38,.084,-.18],[20,70,14,.69,.29,0]])
room('Studio',...zone(10,121),.465,9,4.84,28.96,3.46,1.96,['11-14'],[
[-18,-65,21,.42,.39,-.1],[-8,-43,11,.31,.29,-.16],[-2,-24,4.1,.145,.16,.04],[-.2,-13,2,.025,.04,.06],[.22,-7,1.52,-.026,.04,.02],[-.15,-1.4,1.16,.025,-.042,-.055],[.15,4.5,1.43,.02,-.04,.03],[.04,10.6,2,-.05,-.25,.09],[-1.1,17.6,6,.06,-.32,-.05],[-5,26,15,.39,.08,-.16],[-12,40,28,.94,.42,-.21],[-18,57,43,1.52,.52,-.12],[-21,77,59,1.99,.56,-.01]])
const frames=[]
for(let {id,origin:[X,Y,Z],rot,keys} of shots){
 for(let n=0;n<(keys.length-1)*20;n++){
 let i=n/20|0,t=n/20-i
 let [x,y,z,yaw,pitch,roll]=keys[i].map((b,j)=>{
 let a=(keys[i-1]||keys[i])[j],c=keys[i+1][j],d=(keys[i+2]||keys[i+1])[j]
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)))})
 frames.push([X+x*C(rot)-y*S(rot),Y+x*S(rot)+y*C(rot),Z+z,yaw-rot,pitch,roll].map(v=>+v.toFixed(6)))}}
require('./route15.cjs')(frames);require('./flight-edit.cjs')
frame()
{
const trim='f1ece1',dark='445968',metal='82919b'
function home(X,Y,a,w,n,z,c,k){
 frame(X,Y,a)
 let top=z+3.1*n,m=Math.round(w/3.65),s=w/m
 b(0,0,z-.95,w+3,16,1.11,'c5b79e');b(0,0,z+.16,w,11.5,top-z,c)
 b(0,0,top+.16,w+.6,12,.28,trim);b(0,0,top+.44,w-.38,11,.13,'777875')
 for(let j=0;j<m;j++){
 let x=(j+.5)*s-w/2,stair=j%5===2
 if(stair){b(x,0,top+.57,3.2,4,2.15,c);b(x,0,top+2.72,3.6,4.5,.19,trim)}
 for(let l=0;l<n;l++){
 let h=z+.2+l*3.1
 for(let sign of [-1,1]){
 let f=sign*5.8,door=stair&&l===0
 b(x,f,h+(door?0:.66),door?2.2:2.45,.15,door?2.47:1.78,trim)
 b(x,f+sign*.09,h+(door?.03:.75),2.07,.06,door?2.34:1.59,(l+j+k)%3?'446879':'63838e')
 b(x,f+sign*.14,h+.72,.065,.08,1.68,trim)
 if(door)b(x,sign*6.54,h+2.5,3.1,1.65,.18,metal)
 }
 if(!stair){
 b(x,6.52,h,s-.09,1.59,.16,trim);b(x,7.25,h+.16,s-.1,.16,.65,k===0?'b57d65':'c8baa3')
 b(x,7.25,h+1.06,s-.07,.075,.075,dark)
 for(let i=-1;i<2;i++)b(x+i*s*.44,7.25,h+.8,.06,.08,.27,dark)
 if((j+l)%3===0)b(x+.94,-6.07,h+.24,.81,.5,.49,'d4dbd7')
 }
 }
 if(!stair&&j%3!==0)for(let i of [-1,1]){b(x,i*3.55,top+.58,2.85,1.76,.24,metal);b(x,i*3.55,top+.82,2.69,1.58,.055,'365673')}
 }
 for(let t of [-1,1])for(let l=0;l<n;l++)for(let y of [-2.8,2.8])b(t*(w/2+.045),y,z+l*3.1+1,.12,1.55,1.36,dark)
}
G='Teacher_Apartments_7';home(...track9(-7,-84),-.9,61,5,-6.1,'dfcfb8',0)
G='Faculty_Court';home(...track9(0,-108),-.9,72,6,-3.6,'c5b8aa',1)
home(-305,-177,.62,45,4,-1,'e2dac6',2)
G='Office_2';frame(-325,-330,1.7);block(0,0,65,12,4.6,3,'cfcabf')
G='Fengyu_Basketball_Hall';frame(-282,-337,1.68)
b(53.1,0,3.85,3.2,17,.37,trim);b(55,0,3.64,1.1,18,.48,sand);b(-52.5,0,3.81,2.1,17,.36,trim);b(0,0,2.8,103,47,1.5,'c6bcaa')
b(0,0,4.3,97,41,12.3,'dfdbce')
for(let t of [-1,1]){
 b(0,t*20.59,4.3,97,.2,2.4,'a76551')
 b(0,t*20.62,8.7,97,.26,6.3,'446774')
 for(let j=-24;j<=24;j++)b(j*2,t*20.83,8.69,.105,.23,6.32,trim)
 for(let j=-6;j<=6;j++)b(j*8,t*20.99,4.3,.54,.63,12.3,trim)
 for(let j of [10.9,13.1,15.1])b(0,t*20.87,j,97,.34,.12,metal)
 b(t*48.58,0,8.2,.24,36,6.3,'527380')
 for(let j=-9;j<=9;j++)b(t*48.78,j*2,8.2,.2,.12,6.3,trim)
 b(t*48.69,0,4.31,.44,13,3.7,dark)
 for(let j=-4;j<=4;j++)b(t*48.99,1.5*j,4.32,.11,.09,3.6,trim)
 b(t*50.4,0,8.02,4.5,16,.35,trim)
 for(let j of [-7,7])disk(t*51.7,j,4.2,.19,3.82,metal,12)
}
// Five vaulted bays, each with three roof vents. Shared seams.
for(let k=-2;k<=2;k++){
 const cx=k*20,h=u=>16.66+2.3*(1-u*u/100)
 for(let i=-10;i<10;i++){
 let p=(u,v)=>pt(cx+u,v,h(u))
 q(p(i,-22),p(i+1,-22),p(i+1,22),p(i,22),k%2?'e8e6de':'f8f6eb')
 for(let t of [-22,22])q(p(i,t),p(i+1,t),pt(cx+i+1,t,16.45),pt(cx+i,t,16.45),'d2d5ce')
 }
 for(let j of [-12,0,12]){disk(cx,j,18.82,1.04,1.04,metal,16);disk(cx,j,19.86,1.24,.28,trim,16,.72)}
 b(cx-10,0,16.68,.3,44.2,.21,metal)
}
frame()
}

G='Forest';frame()
function crown(x,y,z,r,h,c){
let close=(y>395&&x>-78&&x<140||x< -355&&y< -55&&y>-280||L(x-315,y+36)<54)&&h>3
if(!close){let p=(i,a,t)=>[x+r*a*C(i*P/3+t),y+r*a*S(i*P/3+t),z+h*t];for(let i=0;i<6;i++){let a=p(i,.95,.32),d=p(i+1,.95,.32),e=p(i,.67,.78),f=p(i+1,.67,.78);tri([x,y,z],d,a,c);q(a,d,f,e,c);tri(e,f,[x,y,z+h],c)}return}let n=close?8:6,phase=R()*6
function tuft(X,Y,Z,w,d,col){
let last
for(let [k,s] of [[0,.12],[.27,.87],[.56,1],[.81,.74],[1,.09]]){
let row=[]
for(let i=0;i<n;i++){
 let a=i*2*P/n+phase+k,l=w*s*(.8+.36*R())
 row.push([X+l*C(a),Y+l*S(a),Z+d*(k+.12*(R()-.5))])}
if(last)for(let i=0;i<n;i++){let j=(i+1)%n;q(last[i],last[j],row[j],row[i],col)}
last=row}}
tuft(x,y,z,r*.92,h*.91,c)
if(close){
 for(let i=0;i<32;i++){
 let a=phase+i*2.4,t=R()*.87+.07,rho=r*(.75+.39*R())*Math.sqrt(4*t*(1-t)),X=x+rho*C(a),Y=y+rho*S(a),Z=z+h*t
 for(let k=0;k<7;k++){
 let u=k*.898,d=u+.9,col=['507735','739042','587b36',c,'44672a'][(i+k)%5]
 tri([X,Y,Z+.12*r],[X+.26*r*C(u),Y+.26*r*S(u),Z-.09*r],[X+.26*r*C(d),Y+.26*r*S(d),Z-.09*r],col)}}
}
if(close)for(let i=0;i<3;i++){
 let a=phase+i*2.1
 tuft(x+r*.65*C(a),y+r*.65*S(a),z+h*(.03+i*.11),r*.62,h*.57,['547935',c,'698c42'][i])}
}

for(let i=0;i<29200;i++){let x=R()*1000-596,y=R()*1110-405,[z,mask]=height(x,y,true);if(mask||lake(x,y)<1.08||y>560+x*.7)continue
trees.push([x,y,z,4+R()*7])}

for(let u=282;u<312;u+=4)for(let v=-63;v<=-13;v+=5){let [x,y]=E(u+R()*3,v+R()*3);trees.push([x,y,height(x,y),6+R()*6])}
for(let [x,y,z,h] of trees){if(x<-190&&x>-346&&y<-52&&pads.some(([u,v,w,d,h,a])=>u< -215&&u> -339&&v< -72&&A((x-u)*C(a)+(y-v)*S(a))<w+4&&A((y-v)*C(a)-(x-u)*S(a))<d+4))continue;z-=bank14(x,y);
 let tx=(x+175)*C(.9)-(y+85)*S(.9),ty=(x+175)*S(.9)+(y+85)*C(.9)
 if(A(tx)<12+h*.64&&A(ty+56)<7+h*.64)continue
 if(x*C(main)+y*S(main)>332+max(0,y-120)*.48)continue;if((x>-141&&x< -42&&y>-74&&y<-30&&grade9(x,y,-10)!==null)|| (x>-83&&x<-35&&y>451&&y<525)|| (x>-175&&x<-122&&y>-79&&y<-23)||y< -254&&y> -278&&x< -95&&x>-515||x> -291&&x< -192&&y>172&&y<303)continue;let col=['315e38','4c7a39','416a3e','65883c','436f4a','7c9944','578047','355b43'][R()*8|0]
if(y>710)continue;
if(x< -365&&y< -110&&y> -250||x>-40&&y>470&&x<120)disk(x,y,z-.4,.244,1.74,'e2dfce',9,.83);b(x,y,z-1,.44,.44,h*.58,'664b33',4,.58)
crown(x,y,z+h*.29,h*(.29+R()*.24),h*.83,col);if(R()<.48)crown(x+h*.22,y-h*.12,z+h*.32,h*.32,h*.58,col)}
for(let name of ['East_Gate','East_Gate_Detail','East_Square']){
 let v=groups[name];for(let i=0;i<v.length;i+=10)for(let k of [2,5,8])v[i+k]-=21}

console.log(Object.entries(groups).map(([a,b])=>[a,b.length/10]))
require('./export15.cjs')(groups)

