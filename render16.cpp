// Offline double-sided renderer. Input: YXNU vertex format and baked poses.
#include <bits/stdc++.h>
using namespace std;
struct V{float x,y,z;
 V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}
 V operator*(float t)const{return{x*t,y*t,z*t};}
 float dot(V a)const{return x*a.x+y*a.y+z*a.z;}
 V cross(V a)const{return{y*a.z-z*a.y,z*a.x-x*a.z,x*a.y-y*a.x};}
 V unit()const{return *this*(1/sqrtf(max(.0000001f,dot(*this))));}
};
struct Raw{float x,z,my;unsigned char c[4];V get(){return{x,-my,z};}};
struct T{V a,b,c,n,col;};
struct Cell{V p;float r;vector<T> tris;};
vector<Cell> cells;
const int S=6144;
float shadow[S*S];
int W=2304,H=1296;
struct Pose{V eye;float a,b,r;};
vector<Pose> poses;
template<class F>inline void raster(V a,V b,V c,int w,int h,F pixel){
 int l=max(0,(int)ceilf(min({a.x,b.x,c.x}))),r=min(w-1,(int)floorf(max({a.x,b.x,c.x}))),t=max(0,(int)ceilf(min({a.y,b.y,c.y}))),d=min(h-1,(int)floorf(max({a.y,b.y,c.y})));
 if(l>r||t>d)return;
 V u=b-a,v=c-a;double det=double(u.x)*v.y-double(u.y)*v.x;if(fabs(det)<1e-8)return;
 double ux=v.y/det,uy=-v.x/det,vx=-u.y/det,vy=u.x/det;
 for(int y=t;y<=d;y++){
 double p=(l-double(a.x))*ux+(y-double(a.y))*uy,q=(l-double(a.x))*vx+(y-double(a.y))*vy;
 for(int x=l;x<=r;x++,p+=ux,q+=vx)if(p>=-1e-8&&q>=-1e-8&&p+q<=1.00000001)pixel(y*w+x,float(double(a.z)+p*(double(b.z)-a.z)+q*(double(c.z)-a.z)));}
}
V sun(V p){return{(p.x+.63f*p.z+610)*5,(p.y+.46f*p.z+430)*5,p.z};}
void load(){
 ifstream in("YXNU-Campus-16.glb",ios::binary);int size;in.seekg(12);in.read((char*)&size,4);in.seekg(28+size);
 fill(shadow,shadow+S*S,-200);
 unordered_map<int,int> ids;Raw v[3];
 while(in.read((char*)v,48)){
 V a=v[0].get(),b=v[1].get(),c=v[2].get(),m=(a+b+c)*(1.f/3),n=(b-a).cross(c-a).unit();
 int k=int((m.x+700)/16)+int((m.y+500)/16)*128+int((m.z+40)/16)*16384;
 if(!ids.count(k)){ids[k]=cells.size();cells.push_back({m,0,{}});}
 auto &cell=cells[ids[k]];
 for(auto p:{a,b,c})cell.r=max(cell.r,sqrtf((p-cell.p).dot(p-cell.p)));
 auto col=[&](int i){return powf(v[0].c[i]/255.f,.45455f);};
 cell.tris.push_back({a,b,c,n,{col(0),col(1),col(2)}});
 raster(sun(a),sun(b),sun(c),S,S,[](int i,float z){shadow[i]=max(shadow[i],z);});}
 ifstream f("camera16.txt");Pose p;while(f>>p.eye.x>>p.eye.y>>p.eye.z>>p.a>>p.b>>p.r)poses.push_back(p);
 cerr<<cells.size()<<" cells "<<poses.size()<<" frames\n";
}
inline float sat(float a){return max(0.f,min(1.f,a));}
vector<unsigned char> frame(int index){
 Pose pose=poses[index];V eye=pose.eye;
 float a=pose.a,b=pose.b,r=pose.r,f=.66f*H,hw=W*.5f,hh=H*.5f;
 V look={sinf(a)*cosf(b),cosf(a)*cosf(b),-sinf(b)},right={cosf(a),-sinf(a),0},up=right.cross(look);
 V X=right*cosf(r)-up*sinf(r),Y=up*(-cosf(r))-right*sinf(r);
 auto cam=[&](V p){p=p-eye;return V{p.dot(X),p.dot(Y),p.dot(look)};};
 auto project=[&](V p){float z=1/p.z;return V{hw+f*p.x*z,hh+f*p.y*z,z};};
 vector<float> buf(W*H);vector<const T*> ref(W*H);
 for(auto &cell:cells){
 V p=cam(cell.p);float radius=cell.r;
 if(p.z+radius<.06||p.z-radius>900||abs(p.x)>hw/f*p.z+1.8f*radius||abs(p.y)>hh/f*p.z+1.3f*radius)continue;
 for(auto &t:cell.tris){
 V p=cam(t.a),q=cam(t.b),o=cam(t.c);
 if(max({p.z,q.z,o.z})<.06f)continue;
 auto draw=[&](V A,V B,V C){raster(A,B,C,W,H,[&](int i,float z){if(z>buf[i]+2e-7f*buf[i]){buf[i]=z;ref[i]=&t;}});};
 // Bound projected coordinates before interpolation. Long roofs may cross the eye plane.
 const float fx=(hw+2)/f,fy=(hh+2)/f;
 auto inside=[&](V a){return a.z>=.065f && fabsf(a.x)<=fx*a.z && fabsf(a.y)<=fy*a.z;};
 if(inside(p)&&inside(q)&&inside(o)){draw(project(p),project(q),project(o));continue;}
 V s0[12]={p,q,o},s1[12];V *src=s0,*dst=s1;int count=3;
 auto clip=[&](auto dist){
  if(count<3)return;
  V a=src[count-1];double da=dist(a);int n=0;
  for(int j=0;j<count;j++){
   V b=src[j];double db=dist(b);
   if((da<0)!=(db<0)){
    double k=da/(da-db),h=1-k;
    dst[n++]={(float)(a.x*h+b.x*k),(float)(a.y*h+b.y*k),(float)(a.z*h+b.z*k)};
   }
   if(db>=0)dst[n++]=b;
   da=db;a=b;
  }
  count=n;swap(src,dst);
 };
 clip([](V v){return v.z-.065;});
 for(int sign:{-1,1}){
  clip([&](V v){return (double)fx*v.z+sign*v.x;});
  clip([&](V v){return (double)fy*v.z+sign*v.y;});
 }
 for(int j=2;j<count;j++)draw(project(src[0]),project(src[j-1]),project(src[j]));}}

 vector<unsigned char> out(W*H*3);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
 int i=y*W+x;float u=(x-hw)/f,v=(y-hh)/f;
 V ray=look+X*u+Y*v,sky=V{.98,.916,.789}*(1-sat(ray.z*1.8f))+V{.38,.669,.854}*sat(ray.z*1.8f),rgb=sky;
 if(ref[i]){
 auto &t=*ref[i];float z=1/buf[i];V world=eye+ray*z,n=t.n;if(n.dot(ray)>0)n=n*(-1);
 V uv=sun(world);int sx=int(uv.x+.5),sy=int(uv.y+.5);float vis=0;
 if(sx>0&&sy>0&&sx<S-1&&sy<S-1)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++)vis+=shadow[(sy+j)*S+sx+k]<uv.z+.32f?1.f/9:0;
 float light=max(0.f,n.dot({-.497,-.363,.788}))*vis;
 float occ=0;
 for(int rad:{3,10,22})for(int off:{rad,-rad,W*rad,-W*rad})if(i+off>=0&&i+off<W*H&&buf[i+off]>buf[i]){
 float dz=z-1/buf[i+off];occ+=sat(dz*f/(z*rad)-.36f)*sat(1-dz/1.45f);}
 float amb=(.813f+n.z*.082f)*(1-.033f*occ);
 rgb={t.col.x*(amb+light*.469f),t.col.y*(amb+light*.38f),t.col.z*(amb*1.035f+light*.276f)};
 if(t.col.x>.99&&t.col.y>.96&&t.col.z>.83)rgb={1,.99,.91};
 float fog=sat((z-25)*.00095f);rgb=rgb*(1-fog)+V{.837,.879,.902}*fog;}
 float val=1.078f-.058f*(u*u+v*v);
 auto tone=[&](float x){return (unsigned char)(255*sat((x-.022f)*val));};
 out[3*i]=tone(rgb.x);out[3*i+1]=tone(rgb.y);out[3*i+2]=tone(rgb.z);}
 return out;}
int main(int argc,char**argv){
 load();if(poses.empty()||poses.size()%6)return 1;
 if(argc>1){W=960;H=540;for(int i=1;i<argc;i++){
 auto data=frame(atoi(argv[i]));ofstream out(string("sample16_")+argv[i]+".ppm",ios::binary);out<<"P6\n"<<W<<" "<<H<<"\n255\n";out.write((char*)data.data(),data.size());}return 0;}
 FILE* file=_popen("ffmpeg -loglevel error -y -f rawvideo -pixel_format rgb24 -video_size 2304x1296 -framerate 30 -i - -loop 1 -framerate 30 -i seal15.png -filter_complex \"[0:v]scale=1536:864:flags=lanczos,null[bg];[1:v]scale=244:244,format=rgba,colorchannelmixer=aa=0.78,fade=t=in:st=84:d=3:alpha=1[logo];[bg][logo]overlay=(W-w)/2:(H-h)/2:shortest=1[out]\" -map \"[out]\" -an -t 90 -pix_fmt yuv420p -c:v libx264 -threads 5 -preset veryfast -crf 17 -movflags +faststart YXNU-Flight-16.mp4","wb");
 for(int i=0;i<poses.size();i+=6){
 vector<future<vector<unsigned char>>> tasks;
 for(int j=0;j<6;j++)tasks.push_back(async(launch::async,frame,i+j));
 for(auto &t:tasks){auto rgb=t.get();if(fwrite(rgb.data(),1,rgb.size(),file)!=rgb.size())return 2;}
 if(i%60==0)cerr<<i<<endl;}return _pclose(file);}



