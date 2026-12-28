import { useEffect } from 'react';

// WebGL particle ring and floating screens, driven by scroll position.
function startStory() {
const $=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const aborter=new AbortController(),signal=aborter.signal;let raf=0,last=0;
// scroll story: WebGL particle iris and glass screens
const cv=document.getElementById('ring'),story=document.querySelector('.story'),stage=document.querySelector('.stage'),panels=$('.panel'),chaps=$('.chap'),hint=document.querySelector('.hint'),head=document.querySelector('header');
// ring keyframes: x, y, radius, condensed
const R=[[.7,.5,.27,0],[.36,.48,.33,0],[.5,.42,.31,0],[.82,.25,.14,0],[.6,.47,.19,1]];
const RM=[[.5,.28,.34,0],[.5,.27,.38,0],[.5,.3,.38,0],[.7,.2,.22,0],[.5,.3,.3,1]];
// screen keyframes per chapter: x, y, scale, rotateY, rotateZ, opacity
const P=[
 [[.76,.63,1.05,-18,2,1],[.73,.57,.95,-18,1,.85],[.70,.52,.88,-18,0,.7],[.67,.47,.8,-18,-1,.55],[.64,.43,.74,-18,-2,.4],[.61,.39,.68,-18,-3,.3]],
 [[.24,.62,.66,14,-8,1],[.17,.28,.55,12,-6,1],[.38,.20,.5,6,3,.9],[.08,.50,.45,18,4,.7],[.40,.78,.5,10,7,.9],[.14,.80,.48,16,-10,.8]],
 [[.47,.4,.7,6,-6,1],[.24,.33,.62,20,-4,1],[.33,.36,.5,14,0,.8],[.66,.39,.55,-8,2,.85],[.80,.38,.66,-14,6,1],[.87,.37,.55,-18,4,.8]],
 [[.62,.34,.35,-20,0,.3],[.68,.4,.35,-20,0,.3],[.28,.5,1.6,16,-2,1],[.56,.4,.35,-20,0,.3],[.73,.46,.35,-20,0,.3],[.8,.5,.35,-20,0,.3]],
 [[.6,.47,.1,0,0,0],[.6,.47,.1,60,30,0],[.6,.47,.1,-60,-20,0],[.6,.47,.1,0,90,0],[.6,.47,.1,40,-60,0],[.6,.47,.1,-30,50,0]]];
let drawn=0,W,H,small,count=0,dpr=1,t=0,mx=0,my=0,px0=-999,py0=-999;
const gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:still});
const U=`precision highp float;uniform vec2 res,c,mo;uniform float base,tight,time,dpr;`;
function prog(v,f){const p=gl.createProgram();for(const[type,src]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);return p}
let sky,pts,quad,buf;
if(gl){
sky=prog(`attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}`,U+`
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 p=vec2(gl_FragCoord.x/dpr,res.y-gl_FragCoord.y/dpr);vec2 u=p/res;
vec3 col=vec3(.012,.027,.066);
col+=vec3(.05,.20,.34)*exp(-3.2*length((u-vec2(.70+.04*sin(time*.13),.5))*vec2(1.3,1.)));
col+=vec3(.07,.09,.22)*exp(-3.5*length(u-vec2(.3,.2+.05*cos(time*.11))));
float d=length(p-c)/base;
col+=vec3(.20,.45,.95)*exp(-pow((d-.8)*2.6,2.))*(.17+tight*.4);
col+=vec3(.55,.75,1.)*exp(-pow((d-.8)*7.,2.))*tight*.35;
col*=1.-.55*pow(length(u-.5),2.2);
col+=(hash(p+fract(time))-.5)*.022;
gl_FragColor=vec4(col,1.);}`);
pts=prog(U+`attribute vec4 a;varying vec4 col;
void main(){float k=a.w,s=a.z;vec2 p;float size,al;vec3 rgb;
 if(k>3.5){p=vec2(fract(a.x+time*.0025*(.3+s)),a.y)*res+mo*-18.*s;size=.6+s*1.4;al=.12+.3*s*(.6+.4*sin(time*1.5+s*40.));rgb=vec3(.7,.85,1.);}
 else{
  float r=mix(a.y,.66+fract(a.y*7.31+s)*.27,tight);
  float dir=k>1.5&&k<2.5?-1.:1.;
  float ang=a.x+time*.028*dir+.012*sin(time*.7+a.y*9.)*(1.-tight);
  r*=1.+.022*sin(time*1.1+a.x*7.)*(1.-tight)+.012*sin(time*2.+s*30.);
  float wave=exp(-pow((a.y-fract(time*.16)*1.5)*10.,2.));
  p=c+vec2(cos(ang),sin(ang))*r*base;
  vec2 away=p-(c+mo*0.);vec2 md=p-mo*res-res*.5;float near=smoothstep(130.,0.,length(md));p+=normalize(md+.001)*near*22.;
  float tw=.65+.35*sin(time*2.2+s*50.);
  if(k<.5){size=.9+s*1.3;al=(.22+.5*s)*tw;rgb=mix(vec3(.22,.45,1.),vec3(.6,.82,1.),smoothstep(.5,.78,a.y));}
  else if(k<1.5){size=.7+pow(s,5.)*2.8;al=(.18+.5*s)*tw;rgb=vec3(.86,.93,1.);}
  else if(k<2.5){size=1.+pow(s,3.)*3.;al=.5*tw;rgb=vec3(.75,.88,1.);}
  else{size=1.3;al=.75;rgb=vec3(.55,.78,1.);}
  al*=1.+wave*.5;size*=(1.+wave*.5+near)*clamp(base/300.,.7,1.3);
  rgb=mix(rgb,vec3(.95,.98,1.),tight*.85);al=mix(al,al*.8,tight);
 }
 col=vec4(rgb,al);gl_PointSize=size*dpr*1.25;
 gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);}`,
`precision mediump float;varying vec4 col;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(col.rgb,col.a*smoothstep(.5,.12,d));}`);
quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);buf=gl.createBuffer();
}
function build(){
  const n=small?3000:20000,d=new Float32Array(n*4),R=Math.random,TAU=6.28318;
  for(let i=0;i<n;i++){const q=i/n;let a=R()*TAU,r,k;
    if(q<.46){k=0;const spoke=Math.floor(R()*360);a=(spoke+(R()-.5)*.25)/360*TAU;r=.43+Math.pow(R(),.8)*(.3+.07*Math.sin(spoke*12.7))}
    else if(q<.90){k=1;const clump=Math.sin(a*23)*.035+Math.sin(a*57)*.028+Math.sin(a*9)*.03;r=.76+clump+(R()+R()+R()-1.5)*.15+(R()<.05?R()*.22:0)}
    else if(q<.93){k=2;r=1.12+R()*.09}
    else if(q<.96){k=3;r=.42+(R()-.5)*.004}
    else{k=4;a=R();r=R()}
    d.set([a,r,R(),k],i*4)}
  count=n;gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);
}
function size(){W=cv.clientWidth;H=cv.clientHeight;const was=small;small=W<=900;dpr=small?.75:Math.min(devicePixelRatio||1,1.25);if(count&&cv.width===Math.round(W*dpr)&&cv.height===Math.round(H*dpr))return;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(gl){gl.viewport(0,0,cv.width,cv.height);if(was!==small||!count)build()}}
size();addEventListener('resize',size,{signal});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{signal});
const mix=(a,b,k)=>a+(b-a)*k;
function draw(p,buffer,n,cx,cy,base,tight,time){
  gl.useProgram(p);const u=x=>gl.getUniformLocation(p,x);
  gl.uniform2f(u('res'),W,H);gl.uniform2f(u('c'),cx,cy);gl.uniform2f(u('mo'),mx,my);gl.uniform1f(u('base'),base);gl.uniform1f(u('tight'),tight);gl.uniform1f(u('time'),time);gl.uniform1f(u('dpr'),dpr);
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const loc=gl.getAttribLocation(p,n===3?'q':'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n===3?2:4,gl.FLOAT,false,0,0);
  gl.drawArrays(n===3?gl.TRIANGLES:gl.POINTS,0,n);
}
function frame(ms){
  const box=story.getBoundingClientRect(),span=box.height-innerHeight;
  const goal=still||span<=0?0:Math.min(Math.max(-box.top/span,0),1)*3;
  const dt=last?Math.min(ms-last,100):16;last=ms;
  t+=(goal-t)*(1-Math.exp(-dt/70));
  head.classList.toggle('solid',scrollY>30);
  if(box.bottom>0){
    const i=Math.min(Math.floor(t),2),f=t-i,k=f*f*(3-2*f),set=small?RM:R;
    const [x,y,rad,tight]=set[i].map((v,n)=>mix(v,set[i+1][n],k));
    const cx=W*x+mx*30,cy=H*y+my*30,base=rad*Math.min(W*(small?1.05:1),H*1.25),time=still?4:ms/1000;
    if(gl&&(!small||ms-drawn>=32)){drawn=ms;gl.disable(gl.BLEND);draw(sky,quad,3,cx,cy,base,tight,time);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);draw(pts,buf,count,cx,cy,base,tight,time)}
    if(!still){
      panels.forEach((p,n)=>{const A=P[i][n],B=P[i+1][n];let [px,py,sc,ry,rz,op]=A.map((v,j)=>mix(v,B[j],k));
        if(small){const w1=Math.max(0,1-Math.abs(t-1)),low=.02+py*.36;py=.04+py*.55;py+=(low-py)*w1;px=.5+(px-.55)*.9+w1*.24;sc*=1-.2*w1;if(i===2&&k>.5&&n===2){px=.5;py=.26}}
        const s=sc*Math.min(W/(small?520:1300),1.3)*(small?1:1),bob=Math.sin(time*.9+n*1.7)*9,depth=1+n*.25;
        p.style.transform=`translate3d(${W*px+mx*26/depth}px,${H*py+bob+my*26/depth}px,0) scale(${s}) rotateY(${ry+mx*10}deg) rotateZ(${rz}deg)`;
        p.style.opacity=op;p.style.zIndex=Math.round(sc*100)});
      chaps.forEach((c,n)=>{const d=t-n,o=Math.min(Math.max(1.7-Math.abs(d)*3,0),1);c.style.opacity=o;c.style.visibility=o>.02?'visible':'hidden';c.style.transform=`translateY(${-d*90}px)`});
      hint.style.opacity=t<.2?1:0;
    }
  }
  if(!still)raf=requestAnimationFrame(frame);
}
raf=requestAnimationFrame(frame);
if(still)addEventListener('scroll',()=>head.classList.toggle('solid',scrollY>30),{passive:true,signal});

return ()=>{aborter.abort();cancelAnimationFrame(raf)};
}

export default function useStory() {
  useEffect(() => startStory(), []);
}