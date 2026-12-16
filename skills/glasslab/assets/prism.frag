#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D scene;
uniform vec2 size,centre,field;
uniform vec4 optics;
uniform vec4 tint;
uniform vec4 touch;
uniform vec3 wave;
uniform float radius;
uniform float SATURATION;
uniform float baseLod;
uniform float darkText;
uniform float shine;
uniform int effect;
uniform int finish;
out vec4 result;
vec2 uv(vec2 p){return (centre+p)/field;}
vec3 sampleGlass(vec2 coord,float blur){
 float lod = max(0.,baseLod+log2(max(1.,blur*1.6)));
 vec2 delta = blur*.76 / field;
 if(blur<.5 || blur>3.5) return textureLod(scene,coord,lod).rgb;
 return .25*(textureLod(scene,coord+delta*vec2(.32,.89),lod).rgb
            +textureLod(scene,coord+delta*vec2(.89,-.32),lod).rgb
            +textureLod(scene,coord-delta*vec2(.32,.89),lod).rgb
            +textureLod(scene,coord-delta*vec2(.89,-.32),lod).rgb);
}
void main(){
 vec2 p=vec2(gl_FragCoord.x,optics.w-gl_FragCoord.y)/optics.z - size*.5;
 vec2 a=abs(p)-size*.5+radius;
 vec2 s=max(a,0.);
 float l=length(s);
 float depth=max(0.,radius-l-min(max(a.x,a.y),0.));
 vec2 n=sign(p)*(l>.00001?s/l:a.x>a.y?vec2(1,0):vec2(0,1));
 float bevel=min(17.,min(size.y*.37,size.x*.28));
 float t=1.-clamp(depth/bevel,0.,1.);
 float rim=t*t*(1.15-.15*t);
 vec2 m=touch.xy*size*.5;
 float near=exp(-dot(p-m,p-m)/2900.);
 float hot=touch.z*near;
 float press=touch.w;
 float strength=optics.x;
 float convex=.052;
 vec2 warp=vec2(0);
 if(effect==0||effect==27)convex=.11;
 if(effect==6)convex=.38;
 if(effect==7){convex=-.30;rim*=-.63;}
 if(effect==9)rim=.63*sin(t*5.7);
 if(effect==10)warp=.24*vec2(sin((p.x+2.*p.y)/16.),cos((2.*p.x-p.y)/19.));
 if(effect==11){
   vec2 f=fract((p+size*.5)/26.);
   warp=.7*(f-mix(vec2(.26,.74),vec2(.74,.26),step(f.y,f.x)));
 }
 if(effect==12||effect==16)warp.x=.27*sin((p.x+size.x*.5)*.49);
 if(effect==13||effect==16)warp.y=.26*sin((p.y+size.y*.5)*.51);
 if(effect==15)warp=.2*vec2(sin(p.x*.31+1.6*sin(p.y*.3)),cos(p.y*.26+sin(.4*p.x)));
 // Gros plan au centre, courbure renforc?e sur le biseau et sous la source lumineuse.
 vec2 bend=warp-n*rim*(.77+.47*hot+.14*press)-p*convex/32.;
 bend+=(m-p)*(.0038+.004*press)*hot;
 float caustic=0.;
 if(wave.z<1.){
   vec2 offsetP=p-wave.xy*size*.5;
   float dist=length(offsetP);
   float band=(dist-wave.z*length(size)*.77)/10.;
   caustic=exp(-band*band)*sin(3.14159*wave.z);
   bend+=offsetP/max(1.,dist)*caustic*.22;
 }
 vec2 q=uv(p+strength*bend);
 float blur=optics.y*(1.-smoothstep(.07,.72,t));
 vec3 c=sampleGlass(q,blur);
 if(effect==8||effect==18||effect==29||t>.34){
   float dispersion=effect==8?.092:(effect==18||effect==29?.041:.013);
   vec2 d=(n*rim+vec2(.48,.22)*float(effect==8))*strength*dispersion/field;
   float lod=max(0.,baseLod+log2(max(1.,blur*1.6)));
   c.r=mix(c.r,textureLod(scene,q+d,lod).r,.8);
   c.b=mix(c.b,textureLod(scene,q-d,lod).b,.8);
 }
 vec3 L=vec3(.2126,.7152,.0722);
 // The uncoated centre transmits the background without any colour wash.
 float coat=smoothstep(0.,.20,tint.a);
 vec3 base=clamp(mix(vec3(dot(c,L)),c,mix(1.,SATURATION,coat)),0.,1.);
 vec3 chroma=base-dot(base,L);
 float neutral=1.-smoothstep(.06,.38,length(tint.rgb-dot(tint.rgb,L)));
 float amount=mix(tint.a,tint.a*tint.a,neutral*.72*(1.-darkText));
 vec3 dyed=clamp(mix(base,tint.rgb,amount)+chroma*.56*amount*(1.-amount),0.,1.);
 // Preserve local hue instead of mixing light regions with a neutral shadow.
 float lum=dot(dyed,L);
 float body=smoothstep(.04,.64,1.-t);
 vec3 low=dyed*(1.-.28*smoothstep(.40,.91,lum)*body*coat);
 low=clamp(low+coat*body*(1.-amount)*.38*chroma,0.,1.);
 vec3 high=mix(dyed,clamp(tint.rgb+.3*chroma,0.,1.),body*clamp((.69-lum)*1.6,0.,.78));
 c=mix(low,high,darkText);
 vec2 angle=normalize(vec2(-.66,-.81)+touch.xy*vec2(1.34,.83)*touch.z+vec2(.001));
 float nd=dot(n,angle);
 float fresnel=pow(max(0.,abs(nd)),5.);
 float reflection=shine*(.4+fresnel*.58+hot*.33);
 c+=vec3(.9,.95,1.)*reflection*(.58*exp(-depth*1.05)+.19*pow(t,4.));
 float ray=(p.x+.38*p.y-m.x*.85)/max(14.,size.x*.16);
 c+=vec3(.85,.94,1.)*touch.z*shine*exp(-ray*ray)*(.115+.24*t);
 c+=shine*(.09*hot+.14*hot*press)*vec3(.97,.98,1.);
 c-=.074*exp(-pow(abs(depth-3.)/2.2,2.))*vec3(.65,.74,.98);
 if(effect==14||effect==29){
  float g=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
  c+=g*(effect==14?.17:.067);
 }
 if(finish==1){
   vec3 clean=c;
   float u=(p.x+.41*p.y)/size.x+.5;
   float v=(p.y-.17*p.x)/size.y+.5;
   vec3 rainbow=.5+.5*cos(vec3(0.,2.094,4.188)+u*9.+touch.x*hot*.72);
   if(effect==18||effect==29) c=mix(c,rainbow,effect==18?.17:.21);
   if(effect==18||effect==29||effect==8)c=mix(c,.48+rainbow*.58,.67*exp(-depth*1.12));
   if(effect==17)c+=.045*(cos((p.x+p.y)*1.46)+cos((p.x-p.y)*1.46));
   if(effect==25)c+=.14*exp(-pow(abs(u-.46)*18.,2.));
   if(effect==23)c+=.043*cos(v*8.);
   if(effect==12||effect==16)c+=.044*cos(p.x*.51);
   if(effect==13||effect==16)c+=.046*cos(p.y*.54);
   if(effect==28)c+=vec3(.62,.42,.95)*exp(-depth*.59);
   c=mix(clean,c,coat)+.063*exp(-depth*.7);
 }
 result=vec4(c+.19*caustic*vec3(.69,.94,1.),1.);
}
