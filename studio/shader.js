// Ray-marched photo studio: soft-blended signed distance fields for up to six players.
export const vert = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

export const frag = `#version 300 es
precision highp float; precision highp int;
out vec4 o;
#define NF 6
#define NJ 18
uniform vec2 uRes; uniform vec3 uCam, uTgt; uniform float uFov, uRoll;
uniform int uN; uniform vec3 J[108]; uniform mat3 T[6]; uniform mat3 H[6];
uniform vec3 cShirt[6], cShort[6], cSock[6], cSkin[6], cHair[6], cBoot[6];
uniform vec4 uOpt[6]; // hair style, glove, long sleeve, scale
uniform sampler2D uKit;
uniform vec4 uBall; uniform vec4 uCup; uniform mat3 uCupR;
uniform vec3 uSun, uSunC, uSky, uGrass, uCrowdA, uCrowdB, uBoard;
uniform int uBg; uniform float uNight, uNet, uSeed, uConf, uLine;

float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32+uSeed*.01); return fract(p.x*p.y); }
vec2 h2(vec2 p){ float n=h1(p); return vec2(n,h1(p+n+3.1)); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  float a=mix(mix(h1(i.xy+i.z*17.),h1(i.xy+vec2(1,0)+i.z*17.),f.x),mix(h1(i.xy+vec2(0,1)+i.z*17.),h1(i.xy+vec2(1,1)+i.z*17.),f.x),f.y);
  i.z+=1.;
  float b=mix(mix(h1(i.xy+i.z*17.),h1(i.xy+vec2(1,0)+i.z*17.),f.x),mix(h1(i.xy+vec2(0,1)+i.z*17.),h1(i.xy+vec2(1,1)+i.z*17.),f.x),f.y);
  return mix(a,b,f.z); }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float cone(vec3 p,vec3 a,vec3 b,float ra,float rb){ vec3 pa=p-a,ba=b-a; float t=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*t)-mix(ra,rb,t); }
float ell(vec3 p,vec3 r){ float k0=length(p/r),k1=length(p/(r*r)); return k0*(k0-1.)/k1; }

vec2 U(vec2 a,vec2 b){ return a.x<b.x?a:b; }
// joints: 0 pelvis 1 chest 2 neck 3 head 4 shL 5 elL 6 haL 7 shR 8 elR 9 haR 10 hiL 11 knL 12 anL 13 toL 14 hiR 15 knR 16 anR 17 toR
vec2 fig(vec3 p,int j){
  int b=j*NJ; float s=uOpt[j].w;
  vec3 c=(J[b+1]+J[b])*.5; float bd=length(p-c)-1.25*s; if(bd>.35) return vec2(bd,0.);
  #define Q(i) J[b+i]
  vec3 q=(p-Q(1))*T[j]; q/=s;
  float fold=(n3(p*vec3(13.,7.,13.)/s+float(j)*7.)-.5)*.02+(n3(p*vec3(34.,16.,34.)/s)-.5)*.006;
  // shirt
  float to=ell(q-vec3(0,-.02,.0),vec3(.205,.25,.135));
  to=smin(to,ell(q-vec3(0,-.27,.0),vec3(.175,.2,.13)),.12);
  to=smin(to,cone(q,vec3(-.15,.15,0),vec3(.15,.15,0),.07,.07),.07);
  float sl=uOpt[j].z>.5?1.75:.72;
  vec3 eL=mix(Q(4),Q(5),min(sl,1.)), eR=mix(Q(7),Q(8),min(sl,1.));
  float d=to*s;
  d=smin(d,cone(p,Q(4),eL,.066*s,.071*s),.05*s); d=smin(d,cone(p,Q(7),eR,.066*s,.071*s),.05*s);
  if(sl>1.){ d=smin(d,cone(p,Q(5),mix(Q(5),Q(6),.88),.056*s,.042*s),.03*s); d=smin(d,cone(p,Q(8),mix(Q(8),Q(9),.88),.056*s,.042*s),.03*s); }
  d=max(d,-(q.y+.415)*s);
  vec2 r=vec2(d-fold*s,1.);
  // shorts
  vec3 q0=(p-Q(0));
  float sh=smin(cone(p,Q(10),Q(14),.105*s,.105*s),cone(p,Q(0),Q(0)+(Q(1)-Q(0))*.35,.125*s,.12*s),.08*s);
  sh=smin(sh,cone(p,Q(10),mix(Q(10),Q(11),.62),.1*s,.108*s),.05*s);
  sh=smin(sh,cone(p,Q(14),mix(Q(14),Q(15),.62),.1*s,.108*s),.05*s);
  r=U(r,vec2(sh-fold*s,2.));
  // skin
  float sk=cone(p,Q(4),Q(5),.05*s,.043*s); sk=min(sk,cone(p,Q(7),Q(8),.05*s,.043*s));
  float fa=smin(cone(p,Q(5),Q(6),.044*s,.029*s),cone(p,Q(8),Q(9),.044*s,.029*s),.001); sk=smin(sk,fa,.02*s);
  vec3 hd=normalize(Q(6)-Q(5)),hd2=normalize(Q(9)-Q(8));
  float gl=uOpt[j].y; float ha=min(cone(p,Q(6),Q(6)+hd*.07*s,(.036+gl*.02)*s,(.03+gl*.022)*s),cone(p,Q(9),Q(9)+hd2*.07*s,(.036+gl*.02)*s,(.03+gl*.022)*s));
  if(gl>.5) r=U(r,vec2(ha,10.)); else sk=smin(sk,ha,.03*s);
  sk=min(sk,cone(p,Q(10),Q(11),.088*s,.06*s)); sk=min(sk,cone(p,Q(14),Q(15),.088*s,.06*s));
  sk=smin(sk,cone(p,Q(11),Q(12),.056*s,.036*s),.03*s); sk=smin(sk,cone(p,Q(15),Q(16),.056*s,.036*s),.03*s);
  sk=min(sk,cone(p,Q(2)-(Q(3)-Q(2))*.4,Q(3),.057*s,.05*s));
  // head
  vec3 h=(p-Q(3))*H[j]/s;
  float he=ell(h-vec3(0,.025,-.005),vec3(.098,.118,.112));
  he=smin(he,ell(h-vec3(0,-.055,.03),vec3(.068,.07,.072)),.06);
  he=smin(he,ell(h-vec3(0,-.012,.113),vec3(.014,.026,.024)),.022);
  he=smin(he,length(h-vec3(0,-.062,.092))-.018,.03);
  vec3 ea=vec3(abs(h.x),h.yz); he=smin(he,ell(ea-vec3(.1,-.005,-.01),vec3(.016,.032,.022)),.012);
  he+=.007*exp(-dot(ea-vec3(.036,.014,.105),ea-vec3(.036,.014,.105))*2600.);
  sk=smin(sk,he*s,.02*s);
  r=U(r,vec2(sk,4.));
  // hair
  float st=uOpt[j].x;
  if(st>.5){
    float w=(n3(h*vec3(60.,30.,60.))-.5)*.014;
    float hr=ell(h-vec3(0,.045,-.018),vec3(.108,.115,.118));
    float cut=(h.z-.052)-(h.y-.06)*1.05; hr=max(hr,cut*.7); hr=max(hr,-(h.y+.035+h.z*.25));
    if(st>1.5&&st<2.5){ w=(n3(h*48.)-.5)*.04; hr=ell(h-vec3(0,.058,-.025),vec3(.135,.13,.135)); hr=max(hr,(h.z-.062-(h.y-.05)*.8)*.7); hr=max(hr,-(h.y+.06)); }
    if(st>2.5&&st<3.5){ hr=smin(hr,ell(h-vec3(0,-.03,-.085),vec3(.1,.12,.05)),.05); }
    if(st>3.5){ vec3 k=h-vec3(0,.05,-.13); hr=smin(hr,cone(k,vec3(0),vec3(.02,-.2,-.09),.032,.012),.03); }
    r=U(r,vec2((hr+w)*s,5.));
  }
  // socks and boots
  vec3 kL=mix(Q(11),Q(12),.16),kR=mix(Q(15),Q(16),.16);
  float so=min(cone(p,kL,Q(12),.058*s,.043*s),cone(p,kR,Q(16),.058*s,.043*s));
  so=smin(so,length(p-mix(Q(11),Q(12),.35))-.058*s,.03*s); so=smin(so,length(p-mix(Q(15),Q(16),.35))-.058*s,.03*s);
  r=U(r,vec2(so,3.));
  float bo=min(cone(p,Q(12)-(Q(13)-Q(12))*.2,Q(13),.047*s,.034*s),cone(p,Q(16)-(Q(17)-Q(16))*.2,Q(17),.047*s,.034*s));
  r=U(r,vec2(bo,6.));
  r.y+=float(j)*20.;
  return r;
}
float cup(vec3 p){ // original two-handled cup
  p=(p-uCup.xyz)*uCupR/uCup.w;
  float r=length(p.xz);
  float y=clamp(p.y,-.2,.24);
  float prof=y<-.13?.085:(y<-.02?mix(.026,.03,smoothstep(-.13,-.02,y))+.05*smoothstep(-.09,-.13,y):.03+.1*sqrt(clamp((y+.02)/.26,0.,1.)));
  float d=(r-prof)*.55; d=max(d,abs(p.y-.02)-.22);
  d=max(d,-max(r-prof+.012,-(p.y-.02)));
  vec3 q=vec3(abs(p.x)-.13,p.y-.12,p.z); float t=length(vec2(length(q.xy*vec2(1.,.75))-.06,q.z))-.012; t=max(t,-q.x-.03);
  return min(d,t)*uCup.w;
}
vec2 map(vec3 p){
  vec2 r=uBg==1?vec2(1e3,0.):vec2(p.y,-1.);
  for(int j=0;j<NF;j++){ if(j>=uN) break; r=U(r,fig(p,j)); }
  if(uBall.w>0.) r=U(r,vec2(length(p-uBall.xyz)-uBall.w,-2.));
  if(uCup.w>0.){ float b=length(p-uCup.xyz)-.4*uCup.w; r=U(r,b>.2?vec2(b,-3.):vec2(cup(p),-3.)); }
  return r;
}
vec3 nor(vec3 p,float e){ vec2 k=vec2(1,-1); return normalize(k.xyy*map(p+k.xyy*e).x+k.yyx*map(p+k.yyx*e).x+k.yxy*map(p+k.yxy*e).x+k.xxx*map(p+k.xxx*e).x); }
float shadow(vec3 ro,vec3 rd){ float r=1.,t=.02; for(int i=0;i<40;i++){ float h=map(ro+rd*t).x; r=min(r,14.*h/t); t+=clamp(h,.012,.16); if(r<.005||t>4.) break; } r=clamp(r,0.,1.); return r*r*(3.-2.*r); }
float ao(vec3 p,vec3 n){ float a=0.,s=1.; for(int i=1;i<=5;i++){ float h=.035*float(i); a+=(h-map(p+n*h).x)*s; s*=.8; } return clamp(1.-1.7*a,0.,1.); }

vec3 bg(vec3 rd){
  float az=atan(rd.x,-rd.z), el=rd.y/length(rd.xz);
  if(uBg==2){ vec3 s=mix(uSky*1.1,uSky*.75,smoothstep(0.,.5,el)); s=mix(s,vec3(1.),.35*smoothstep(.45,.75,vn(vec2(az*5.,el*14.)))*smoothstep(.02,.2,el));
    float st=smoothstep(.0,.004,.115+.02*sin(az*3.)-el); vec3 cr=mix(uCrowdA,uCrowdB,vn(vec2(az*120.,el*150.)))*(.5+.6*vn(vec2(az*60.,el*80.))); s=mix(s,cr,st*.92); return mix(s,uBoard,smoothstep(.03,.026,el)); }
  vec3 c=mix(uCrowdA,uCrowdB,.3)*.22;
  for(int l=0;l<3;l++){ float sc=mix(15.,30.,float(l)/2.); vec2 g=vec2(az,el)*sc*vec2(1.,1.12)+float(l)*7.3; g.x+=.5*mod(floor(g.y),2.); vec2 i=floor(g),f=fract(g)-.5; vec2 r=h2(i+float(l)*31.); f+=(r-.5)*.45;
    float d=smoothstep(.40,.27,length(f)); float k=h1(i*1.7+9.); vec3 cc=k<.38?uCrowdA:k<.7?uCrowdB:k<.86?vec3(.86,.68,.55):vec3(.9); c=mix(c,cc*(.3+.55*r.y),d*.72); }
  c*=.75+.35*smoothstep(0.,.25,el);
  float top=mix(.62,.5,uNight); c=mix(c,uNight>.5?vec3(.015,.025,.06):uSky*.95,smoothstep(top-.02,top+.02,el));
  if(uNight>.5){ vec2 g=vec2(az*7.,(el-.47)*9.); vec2 f=vec2(fract(g.x)-.5,g.y); c+=vec3(1.,.97,.9)*(1.4*smoothstep(.2,.14,length(f))+.35*exp(-length(f)*3.5)); }
  float bd=smoothstep(.052,.046,el); vec3 bc=uBoard*(.8+.35*step(.5,fract(az*2.2+.2))); c=mix(c,bc,bd);
  return c;
}
vec3 ballCol(vec3 n){ float g=1.618; float m=0.,m2=0.; vec3 v[6]; v[0]=vec3(0,1,g);v[1]=vec3(0,1,-g);v[2]=vec3(1,g,0);v[3]=vec3(-1,g,0);v[4]=vec3(g,0,1);v[5]=vec3(-g,0,1);
  for(int i=0;i<6;i++){ float d=abs(dot(n,normalize(v[i]))); m=max(m,d);} return mix(vec3(.93),vec3(.05),smoothstep(.925,.935,m)); }

void main(){
  vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;
  float cr=cos(uRoll),sr=sin(uRoll); uv=mat2(cr,sr,-sr,cr)*uv;
  vec3 f=normalize(uTgt-uCam),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);
  vec3 rd=normalize(f+(uv.x*r+uv.y*u)*tan(uFov*.5)),ro=uCam;
  float t=.3; vec2 h=vec2(0.); bool hit=false;
  for(int i=0;i<130;i++){ h=map(ro+rd*t); if(h.x<.0009*t){hit=true;break;} t+=h.x*.8; if(t>40.) break; }
  vec3 col; float alpha=1.;
  if(!hit){ if(uBg==1){ alpha=0.; col=vec3(0.);} else col=bg(rd); }
  else {
    vec3 p=ro+rd*t; vec3 n=h.y<-.5&&h.y>-1.5?vec3(0,1,0):nor(p,.0022); vec3 alb=vec3(.8); float gls=.05,pw=20.; vec3 emi=vec3(0.);
    float occ=ao(p,n), sh=shadow(p+n*.006,uSun);
    if(h.y<-.5&&h.y>-1.5){
      float st=smoothstep(-.12,.12,sin(p.z*1.7+.6)); float fade=exp(-t*.16);
      float g=vn(p.xz*vec2(90.,34.))*.6+vn(p.xz*210.)*.4; alb=uGrass*mix(.82,1.12,st)*(1.+(g-.5)*1.15*fade); alb=mix(alb,alb*vec3(1.2,1.1,.6),vn(p.xz*2.)*.3);
      if(uLine>.5){ float l=smoothstep(.075,.055,abs(p.z+.75)); alb=mix(alb,vec3(.93)*(.8+.35*g),l*.92); }
      if(uConf>.5){ vec2 q=p.xz*9.; vec2 i=floor(q); vec2 r2=h2(i); vec2 ff=fract(q)-.5-(r2-.5)*.5; float a=r2.x*6.28; ff=mat2(cos(a),sin(a),-sin(a),cos(a))*ff; if(r2.y>.5&&abs(ff.x)<.16&&abs(ff.y)<.08) alb=r2.x<.4?vec3(.9,.72,.2):r2.x<.7?uCrowdA:vec3(.95); }
      n=normalize(vec3((vn(p.xz*120.)-.5)*.8*fade,1.,(vn(p.xz*120.+9.)-.5)*.8*fade));
    } else if(h.y<-1.5&&h.y>-2.5){ alb=ballCol(normalize(p-uBall.xyz)); gls=.35; pw=50.; }
    else if(h.y<-2.5){ vec3 rf=reflect(rd,n); float e=rf.y*.5+.5; vec3 q=(p-uCup.xyz)*uCupR/uCup.w; if(q.y<-.13){ alb=vec3(.06,.16,.09); gls=.4; } else { emi=mix(vec3(.23,.11,.02),vec3(1.,.8,.36),smoothstep(.3,.95,e+.25*sin(rf.x*9.+rf.y*5.)))*(.45+.55*sh+.2)*occ; alb=vec3(.42,.26,.05); gls=1.4; pw=70.; } }
    else {
      int j=int(floor(h.y/20.)); int m=int(h.y-float(j)*20.+.5); int b=j*NJ; float s=uOpt[j].w;
      vec3 q=(p-J[b+1])*T[j]/s;
      if(m==1){ alb=cShirt[j]; vec2 k=vec2(q.x/.44+.5,(q.y+.42)/.66); if(k.x>.0&&k.x<1.&&k.y>0.&&k.y<1.){ vec3 nl=n*T[j]; bool bk=nl.z<0.; if(bk) k.x=1.-k.x; vec4 tx=textureLod(uKit,vec2((float(j)+k.x)/6.,(k.y+(bk?0.:1.))*.5),0.); alb=mix(alb,tx.rgb*tx.rgb,tx.a); } 
        alb*=.94+.12*vn(p.xy*260.); }
      else if(m==2) { alb=cShort[j]; }
      else if(m==3){ alb=cSock[j]; float a=dot(p-J[b+11],J[b+12]-J[b+11])/dot(J[b+12]-J[b+11],J[b+12]-J[b+11]); float a2=dot(p-J[b+15],J[b+16]-J[b+15])/dot(J[b+16]-J[b+15],J[b+16]-J[b+15]); float dl=length(p-mix(J[b+11],J[b+12],.4)),dr=length(p-mix(J[b+15],J[b+16],.4)); float aa=dl<dr?a:a2; if(aa<.3) alb=mix(alb,cShirt[j],.9); }
      else if(m==4){ alb=cSkin[j]; gls=.12; pw=16.; vec3 hh=(p-J[b+3])*H[j]/s;
        if(length(hh)<.17){ vec3 e=vec3(abs(hh.x),hh.yz); if(hh.z>.05){ float ey=length((e.xy-vec2(.036,.012))*vec2(1.,1.45)); alb=mix(alb,vec3(.93),smoothstep(.0165,.0145,ey)); alb=mix(alb,vec3(.05,.03,.02),smoothstep(.0105,.0085,length(e.xy-vec2(.035,.012))));
            float br=smoothstep(.0065,.0035,abs(e.y-.042+.12*abs(e.x-.036)))*smoothstep(.026,.02,abs(e.x-.037)); alb=mix(alb,cHair[j]*.6,br*.9);
            float mo=smoothstep(.0055,.003,abs(e.y+.066-e.x*e.x*4.))*smoothstep(.032,.024,e.x); alb=mix(alb,alb*vec3(.5,.28,.25),mo); }
            alb*=mix(vec3(1.),vec3(1.12,.86,.82),.5*exp(-dot(e-vec3(.055,-.03,.08),e-vec3(.055,-.03,.08))*700.)); } }
      else if(m==5){ alb=cHair[j]; gls=.25; pw=12.; }
      else if(m==6){ alb=cBoot[j]; gls=.5; pw=40.; }
      else if(m==10) alb=vec3(.9,.92,.95);
    }
    float df=clamp(dot(n,uSun),0.,1.)*sh; float sk=.5+.5*n.y; float ba=clamp(dot(n,normalize(vec3(-uSun.x,.1,-uSun.z))),0.,1.);
    vec3 L=uSunC*df*1.75+uSky*sk*occ*.62+uGrass*(.5-.5*n.y)*occ*.55+vec3(.35)*ba*occ*.35;
    float fr=pow(1.-max(dot(n,-rd),0.),4.);
    vec3 hv=normalize(uSun-rd); float sp=pow(max(dot(n,hv),0.),pw)*gls*sh;
    col=alb*L+uSunC*sp+uSky*fr*.22*occ+emi;
    if(h.y>3.5&&mod(h.y,20.)<4.5&&mod(h.y,20.)>3.5) col+=alb*vec3(.18,.05,.03)*(1.-df)*occ;
    if(uBg!=1) col=mix(col,bg(vec3(rd.x,.03,rd.z)),smoothstep(13.,34.,t)*.75);
  }
  if(uNet>.0){ float tn=(-uNet-ro.z)/rd.z; if(tn>0.&&tn<t){ vec3 p=ro+rd*tn; if(p.y>0.&&p.y<2.44&&abs(p.x)<4.){ vec2 g=vec2(p.x+p.y,p.x-p.y)*7.; g+=.12*vec2(vn(p.xy*3.),vn(p.xy*3.+5.)); vec2 a=abs(fract(g)-.5); float l=smoothstep(.055,.025,min(a.x,a.y)); col=mix(col,vec3(.92),l*.62); } 
     float bar=min(abs(p.y-2.44)+step(4.,abs(p.x)),abs(abs(p.x)-3.66)+step(2.5,p.y)); if(p.y>0.) col=mix(col,vec3(.95),smoothstep(.07,.055,bar)); } }
  if(uConf>.5&&uBg!=1){ for(int l=0;l<3;l++){ vec2 g=uv*(3.5+float(l)*2.5)+float(l)*4.; vec2 i=floor(g),r2=h2(i+float(l)*13.); vec2 ff=fract(g)-.5-(r2-.5)*.6; float a=r2.x*9.; ff=mat2(cos(a),sin(a),-sin(a),cos(a))*ff; if(r2.y>.52&&abs(ff.x)<.075&&abs(ff.y)<.035) col=mix(col,(r2.x<.35?vec3(1.,.8,.25):r2.x<.7?uCrowdA*1.3+.1:vec3(1.)),.9); } }
  col=col/(1.+col*.28); col=pow(max(col,0.),vec3(.4545)); col=mix(col,col*col*(3.-2.*col),.35);
  o=vec4(col*alpha,alpha);
}`;
