/** Ruido simplex de tres dimensiones: lo que ondula la nube. */
const NOISE = `
vec3 mod3(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod4(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod4(((x*34.)+1.)*x);}
float noise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);
  vec3 i=floor(v+dot(v,C.yyy)),x0=v-i+dot(i,C.xxx),g=step(x0.yzx,x0.xyz),l=1.-g;
  vec3 i1=min(g.xyz,l.zxy),i2=max(g.xyz,l.zxy),x1=x0-i1+C.xxx,x2=x0-i2+C.yyy,x3=x0-.5;
  i=mod3(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  vec3 ns=.142857142857*vec3(2.,.5,1.)-vec3(0.,1.,0.);
  vec4 j=p-49.*floor(p*ns.z*ns.z),x_=floor(j*ns.z),y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy,y=y_*ns.x+ns.yyyy,h=1.-abs(x)-abs(y),b0=vec4(x.xy,y.xy),b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.,s1=floor(b1)*2.+1.,sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy,a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w);
  vec4 n=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));
  p0*=n.x;p1*=n.y;p2*=n.z;p3*=n.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

/**
 * Cada grano calcula su sitio en la gráfica. Hay tres clases: el lazo encendido del
 * centro, el cuerpo que lo rodea y el polvo que se va lejos.
 */
export const GRAIN = `precision highp float;
attribute vec4 a;attribute float b;varying vec3 vColor;
uniform vec2 uSize,uLook;uniform float uScale,uTime,uTurn,uAmp,uThink,uFire,uPoint,uLight,uBreath,uMix,uSpeak;
uniform vec3 uTo[6],uFrom[6];
${NOISE}
void main(){
  float ang=a.x*6.2831853;
  float g=sqrt(-2.*log(max(a.y,.0004)))*cos(6.2831853*a.z);
  float g2=sqrt(-2.*log(max(b,.0004)))*cos(6.2831853*fract(a.y*37.+a.z));
  float loop=step(a.w,.24),dust=step(.72,a.w),body=1.-loop-dust;
  ang+=uTurn*(loop+body*(.55+.5*b)+dust*.18);
  vec3 dir=vec3(cos(ang),sin(ang),0.);
  float R=.385*(1.-.08*uFire)*(1.+.34*noise(vec3(dir.xy*.95,uTime*.2))+.09*noise(vec3(dir.xy*2.1,uTime*.31+7.)));
  float r=R+loop*(g*.046+.05*step(.8,b)*g2)+body*(g*.25+.27)+dust*(.18+pow(a.y,.75)*1.75);
  vec3 p=vec3(dir.x*r*(1.42+dust*.3),0.,dir.y*r*(.95-dust*.16+loop*.2));
  // Pensar: se aprieta y se arremolina hacia dentro.
  float twist=uThink*1.3*exp(-r*1.3)*(1.-.8*loop);
  p.xz=mat2(cos(twist),-sin(twist),sin(twist),cos(twist))*p.xz*(1.-.09*uThink*(1.-dust*.4));
  // Una corriente que lo mueve siempre.
  vec3 q=vec3(p.xz*1.25,uTime*.17);
  float n0=noise(q),nx=noise(q+vec3(.14,0.,0.)),nz=noise(q+vec3(0.,.14,0.));
  p.xz+=vec2(nz-n0,n0-nx)/.14*(.052-.022*loop+dust*.09+body*.03);
  p.xz*=1.+.055*uBreath*(1.-.5*dust);
  float far=length(p.xz*vec2(.75,1.));
  float h1=noise(vec3(p.x*1.15,p.z*1.35,uTime*.3+3.)),h2=noise(vec3(p.x*2.7+4.,p.z*2.4,uTime*.44));
  p.y=uAmp*(h1*(1.-.45*loop)+(.42-.28*loop)*h2)*(1.-.35*smoothstep(1.,2.2,far))+g2*(.018+body*.022+dust*.05)-.1*smoothstep(.8,2.2,far);
  p.y*=1.+.32*uBreath;
  p.y+=uSpeak*.13*exp(-far*1.4)*(1.+h2);p.xz*=1.+uSpeak*.1;
  // Pedir permiso: crestas altas, como un fuego.
  float side=abs(p.x+.06*sin(uTime*.5)),n3=noise(vec3(p.x*2.3+2.,p.z*.8,uTime*.5));
  float crest=clamp(1.05*exp(-pow((side-.86)/.25,2.))*(.82+.4*n3)+.62*exp(-pow(p.x/.36,2.))*(.85+.5*n3),0.,1.3);
  p.y+=uFire*body*crest*(.5+.16*n3)*smoothstep(-.55,.25,p.z)*pow(a.y,.8);
  float yaw=.22*sin(uTime*.09);p.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*p.xz;
  float near=3.3/max(.6,3.3+p.z*.92-p.y*.38);
  vec2 at=uSize*.5+(vec2(p.x,p.y*.92+p.z*.4)*near+uLook*vec2(.075,.055)*(1.-.75*dust))*uScale;
  gl_Position=vec4(at/uSize*2.-1.,0.,1.);
  gl_PointSize=uPoint*clamp(near,.6,1.7)*(.75+.75*fract(a.z*13.))*(1.+dust*.35);
  float pa=noise(vec3(p.xz*1.5+9.,uTime*.16)),pb=noise(vec3(p.xz*1.05-5.,uTime*.12+2.));
  float mz=smoothstep(0.,1.,(uMix*3.5-far-.25*n0)/.7);
  vec3 k0=mix(uFrom[0],uTo[0],mz),k1=mix(uFrom[1],uTo[1],mz),k2=mix(uFrom[2],uTo[2],mz);
  vec3 k3=mix(uFrom[3],uTo[3],mz),k4=mix(uFrom[4],uTo[4],mz),k5=mix(uFrom[5],uTo[5],mz);
  float accent=smoothstep(.02,.55,noise(vec3(p.x*.85-uTime*.16,p.z*.95+4.,uTime*.13)));
  k0=mix(k0,k5*.85,accent*.75);k1=mix(k1,k5,accent*.62);k4=mix(k4,k5,step(.62,b)*.7);
  vec3 color=loop*mix(k3,k2,smoothstep(0.,2.2,abs(g))*.75)*mix(.72,.42,uFire);
  color+=body*mix(mix(k0,k1,smoothstep(-.35,.45,pb)),k2,smoothstep(.75,.1,abs(r-R)*2.2)*smoothstep(-.25,.55,pa))*mix(.22,1.,smoothstep(-.4,.35,pa))*.95;
  float blink=.45+.55*sin(uTime*(2.+3.*b)+a.x*60.);
  color+=dust*mix(k4,k0,step(.8,b))*(.35+.65*blink)*mix(1.,.35,smoothstep(1.2,2.4,far))*.95;
  vColor=color*(1.+uSpeak*.55+.17*uBreath)*uLight;
}`;

export const POINT = `precision mediump float;varying vec3 vColor;
void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vColor*smoothstep(.55,.12,d),1.);}`;

export const PLANE = `attribute vec2 p;varying vec2 u;
void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;

/** Lo que queda del fotograma anterior: la estela. */
export const TRAIL = `precision mediump float;varying vec2 u;uniform sampler2D uImage;uniform float uKeep;
void main(){gl_FragColor=vec4(max(texture2D(uImage,u).rgb*uKeep-.004,0.),1.);}`;

export const BLUR = `precision mediump float;varying vec2 u;uniform sampler2D uImage;uniform vec2 uStep;
void main(){
  vec3 c=texture2D(uImage,u).rgb*.204;
  c+=(texture2D(uImage,u+uStep*1.41).rgb+texture2D(uImage,u-uStep*1.41).rgb)*.237;
  c+=(texture2D(uImage,u+uStep*3.29).rgb+texture2D(uImage,u-uStep*3.29).rgb)*.15;
  c+=(texture2D(uImage,u+uStep*5.2).rgb+texture2D(uImage,u-uStep*5.2).rgb)*.06;
  gl_FragColor=vec4(c,1.);
}`;

/** Granos y halo, sumados al fondo sin taparlo. */
export const SUM = `precision mediump float;varying vec2 u;uniform sampler2D uImage,uGlow;
void main(){
  vec3 c=texture2D(uImage,u).rgb+texture2D(uGlow,u).rgb*.85;
  c+=max(vec3(0.),vec3(max(c.r,max(c.g,c.b))-1.))*.55;
  gl_FragColor=vec4(min(c,1.),0.);
}`;
