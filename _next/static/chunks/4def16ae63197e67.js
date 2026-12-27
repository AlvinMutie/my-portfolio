(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,78299,e=>{"use strict";var t=e.i(43476),n=e.i(71645),o=e.i(22016),r=e.i(43531),a=e.i(74886),i=e.i(75157);let l=`#version 300 es
precision highp float;
in vec2 aUv;
uniform sampler2D uShape;
uniform vec2 uRes;
uniform vec2 uAt;
uniform float uScale;
uniform mat3 uSpin;
uniform float uAir;
uniform vec3 uDent;
uniform vec2 uShift;
out vec2 vUv;
out vec4 vRoom;
void main() {
  vUv = aUv;
  float u = max(texture(uShape, aUv).r, 0.0);
  vec2 g = aUv * 224.0 - uDent.xy;
  float dent = uDent.z * exp(-dot(g, g) / 1100.0);
  float z = sqrt(u) * 0.8 * uAir * (1.0 - dent);
  vec3 p = vec3((aUv - 0.5) * 224.0, z);
  p.y = -p.y;
  p = uSpin * p;
  float near = 1.0 + p.z * 0.0011;
  vec2 px = uAt + uShift + vec2(p.x, -p.y) * near * uScale;
  vRoom = vec4(px, uRes - px);
  gl_Position = vec4(px / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
}`,s=`#version 300 es
precision highp float;
in vec2 vUv;
in vec4 vRoom;
out vec4 o;
uniform sampler2D uShape;
uniform sampler2D uCrease;
uniform mat3 uSpin;
uniform float uAir;
uniform float uSlack;
uniform vec3 uDent;
uniform vec3 uTint;
uniform float uFade;
uniform float uShadow;
uniform float uNight;
uniform vec2 uLook;

float box(vec2 p, vec2 c, vec2 half_, float soft) {
  vec2 d = abs(p - c) - half_;
  return smoothstep(soft, -soft, max(d.x, d.y));
}

// The room the foil reflects: a dark floor, a pale wall and three softboxes.
float room(vec3 r) {
  float y = r.y + uLook.y * 0.12;
  float x = r.x + uLook.x * 0.18;
  float wall = mix(0.36, 1.0, smoothstep(-0.5, 0.6, y));
  // The horizon is where floor meets wall, and it is the darkest thing here.
  wall *= 1.0 - 0.6 * exp(-pow((y + 0.16 + 0.1 * x) * 5.0, 2.0));
  float floorBounce = 0.5 * smoothstep(-0.35, -0.95, y);
  float key = 1.5 * box(vec2(x, y), vec2(-0.42, 0.62), vec2(0.3, 0.17), 0.05);
  float strip = 0.95 * box(vec2(x, y), vec2(0.74, 0.18), vec2(0.07, 0.42), 0.05);
  float low = 0.42 * box(vec2(x, y), vec2(0.16, -0.66), vec2(0.34, 0.06), 0.07);
  return (wall + floorBounce) * mix(1.0, 0.8, uNight) + key + strip + low;
}

void main() {
  vec4 s = texture(uShape, vUv);
  float edge = s.a + 3.2;
  // Letters floating off thin out before the canvas ends.
  float inset = min(min(vRoom.x, vRoom.y), min(vRoom.z, vRoom.w));
  float shown = uFade * smoothstep(0.0, 56.0, inset);
  if (uShadow > 0.5) {
    float soft = smoothstep(-15.0, 9.0, s.a);
    float a = soft * soft * mix(0.2, 0.5, uNight) * shown;
    o = vec4(uTint * 0.12 * a, a);
    return;
  }
  float aa = clamp(fwidth(s.a), 0.2, 2.0);
  float alpha = smoothstep(-aa * 0.5, aa * 0.5, edge) * shown;
  if (alpha < 0.004) discard;

  // The skin follows h = sqrt(u). Working with u keeps the slope finite at
  // the seam, where the foil turns fully sideways.
  float u = max(s.r, 0.0);
  vec2 du = s.gb;
  vec2 g = vUv * 224.0 - uDent.xy;
  float r2 = dot(g, g);
  float dent = uDent.z * exp(-r2 / 1100.0);
  float keep = 1.0 - dent;
  vec2 dDent = -dent * g * 2.0 / 1100.0;
  du = keep * keep * du - 2.0 * u * keep * dDent;
  u *= keep * keep;
  float h2 = 2.0 * sqrt(u);

  vec2 crease = texture(uCrease, vUv).rg;
  // Foil pulled into a dent puckers around it.
  float around = atan(g.y, g.x);
  float ring = uDent.z * exp(-pow((sqrt(r2) - 30.0) / 15.0, 2.0));
  vec2 pucker = vec2(-g.y, g.x) / max(sqrt(r2), 1.0)
    * cos(around * 11.0 + sin(around * 3.0) * 1.7) * ring * 0.4;

  float slack = 0.55 + uSlack * 1.7;
  float bulge = max(h2, 2.4);
  vec2 slope = 0.8 * uAir * du + (crease * slack + pucker) * bulge;
  vec3 n = normalize(vec3(-slope.x, slope.y, max(h2, 0.9)));
  // The seam is flat foil, crimped by the weld.
  float flat_ = smoothstep(0.9, -0.5, s.a);
  vec3 seam = normalize(vec3(-crease.x * 1.4, crease.y * 1.4, 1.0));
  n = normalize(mix(n, seam, flat_));
  n = uSpin * n;

  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float light = room(r);
  float fres = pow(1.0 - max(n.z, 0.0), 4.0);
  // Metal tints what it mirrors, and tints it twice in the dark parts where
  // foil mirrors foil. Lamps burn out to white.
  vec3 deep = uTint * mix(uTint, vec3(1.0), 0.45);
  vec3 col = mix(deep, uTint, smoothstep(0.1, 0.6, light)) * light * 1.12;
  col = mix(col, vec3(1.0), smoothstep(1.05, 1.95, light) * 0.94);
  col += (vec3(1.0) - uTint) * fres * 0.22 * light;
  // The weld line, and the shade the air throws on it.
  float weld = exp(-pow((s.a + 0.2) / 0.75, 2.0));
  col *= 1.0 - 0.34 * weld;
  col = mix(col, col * 0.82 + uTint * 0.14, flat_);
  col = pow(clamp(col, 0.0, 1.0), vec3(0.92));
  o = vec4(col * alpha, alpha);
}`;function c(e,t,n){let o=(.1031*e+.317*n)%1,r=(.1147*t+.171*n)%1,a=(o+1.37*r+3.33)*(5.1*o+7.7*r+11.13)*37.7;return a-Math.floor(a)}function f(e,t,n){let o=Math.floor(e),r=Math.floor(t),a=e-o,i=t-r,l=a*a*(3-2*a),s=c(o,r,n)+(c(o+1,r,n)-c(o,r,n))*l;return s+(c(o,r+1,n)+(c(o+1,r+1,n)-c(o,r+1,n))*l-s)*(i*i*(3-2*i))}function u(e,t,n){let o=e.length;for(let r=0;r<o;r++){let a=r>=2*n?e[r-2*n]:0,i=r>=n?e[r-n]:0,l=r+n<o?e[r+n]:0,s=r+2*n<o?e[r+2*n]:0;t[r]=(a+4*i+6*e[r]+4*l+s)/16}}function h(e,t){let n=new Float32Array(e.length);for(let o=0;o<t;o++)u(e,n,1),u(n,e,224)}function m(e,t,n,o,r){let{f:a,z:i,v:l,at:s}=r;for(let r=0;r<224;r++)a[r]=e[n+r*o],s[r]=t[n+r*o];let c=0;l[0]=0,i[0]=-1/0,i[1]=1/0;for(let e=1;e<224;e++){let t=0;do{let n=l[c];t=(a[e]-a[n]+e*e-n*n)/(e-n)/2}while(t<=i[c]&&--c>-1)l[++c]=e,i[c]=t,i[c+1]=1/0}c=0;for(let r=0;r<224;r++){for(;i[c+1]<r;)c++;let f=l[c];e[n+r*o]=a[f]+(r-f)*(r-f),t[n+r*o]=s[f]}}function d(e){let t=new Float32Array(50176),n=new Int32Array(50176);for(let o=0;o<t.length;o++)t[o]=e(o),n[o]=o;let o={f:new Float32Array(224),z:new Float32Array(225),v:new Int32Array(224),at:new Int32Array(224)};for(let e=0;e<224;e++)m(t,n,e,224,o);for(let e=0;e<224;e++)m(t,n,224*e,1,o);return{dist:t,near:n}}function p(e,t,n){let o=e.createShader(t);return o?(e.shaderSource(o,n),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:(e.deleteShader(o),null):null}let v=0,x="u">typeof Intl&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function g({text:e,color:o="#ff4f9a",size:r=150,interactive:a=!0,className:u}){let m=(0,n.useRef)(null),g=(0,n.useRef)(null),y=(0,n.useRef)(null),[w,T]=(0,n.useState)(!1);return(0,n.useEffect)(()=>{let e=m.current,t=g.current;if(!(e&&t))return;let n=function({stage:e,canvas:t,size:n,interactive:o}){var r;let a,i,u,m=t.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!0}),g=m?function(e){let t=p(e,e.VERTEX_SHADER,l),n=p(e,e.FRAGMENT_SHADER,s),o=e.createProgram();if(!(t&&n&&o)||(e.attachShader(o,t),e.attachShader(o,n),e.bindAttribLocation(o,0,"aUv"),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)))return null;let r=[];for(let e=0;e<40;e++)for(let t=0;t<40;t++){let[n,o,a,i]=[t,t+1,e,e+1].map(e=>e/40);r.push(n,a,o,a,n,i,n,i,o,a,o,i)}let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array(r),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.useProgram(o);let i={res:e.getUniformLocation(o,"uRes"),at:e.getUniformLocation(o,"uAt"),scale:e.getUniformLocation(o,"uScale"),spin:e.getUniformLocation(o,"uSpin"),air:e.getUniformLocation(o,"uAir"),slack:e.getUniformLocation(o,"uSlack"),dent:e.getUniformLocation(o,"uDent"),shift:e.getUniformLocation(o,"uShift"),tint:e.getUniformLocation(o,"uTint"),fade:e.getUniformLocation(o,"uFade"),shadow:e.getUniformLocation(o,"uShadow"),night:e.getUniformLocation(o,"uNight"),look:e.getUniformLocation(o,"uLook")};e.uniform1i(e.getUniformLocation(o,"uShape"),0),e.uniform1i(e.getUniformLocation(o,"uCrease"),1),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let c=0,f=[],u=(t,n)=>{let o=e.createTexture();if(!o)return null;for(let[r,a]of(f.push(o),e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,n?e.RGBA16F:e.RG16F,224,224,0,n?e.RGBA:e.RG,e.FLOAT,t),[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]]))e.texParameteri(e.TEXTURE_2D,r,a);return o};return{skin:e=>{let t=u(e.shape,!0),n=u(e.crease,!1);return t&&n?{shape:t,crease:n}:null},size:(t,n,o,r,a)=>{c=a,e.viewport(0,0,t,n),e.uniform2f(i.res,o,r)},clear:()=>{e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},light:(t,n,o)=>{e.uniform3f(i.tint,...t),e.uniform1f(i.night,n),e.uniform2f(i.look,...o)},letter:(t,n,o)=>{if(!t.skin)return;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t.skin.shape),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,t.skin.crease);let a=Math.max(0,t.air),l=1.05-.05*Math.min(a,1)+.025*t.dent,s=t.loose<0?Math.min(1,5*a):Math.min(1,Math.max(0,(1.5-t.loose)*3));e.uniform2f(i.at,t.x+c,t.y+90),e.uniform1f(i.scale,n*l),e.uniformMatrix3fv(i.spin,!1,function([e,t,n]){let[o,r]=[Math.sin(e),Math.cos(e)],[a,i]=[Math.sin(t),Math.cos(t)],[l,s]=[Math.sin(n),Math.cos(n)];return new Float32Array([i*s,o*a*s+r*l,-r*a*s+o*l,-i*l,-o*a*l+r*s,r*a*l+o*s,a,-o*i,r*i])}(t.tilt)),e.uniform1f(i.air,.08+.92*a),e.uniform1f(i.slack,Math.max(0,1-a)+.25*t.dent),e.uniform3f(i.dent,t.dentAt[0],t.dentAt[1],t.dent),e.uniform1f(i.fade,s),e.uniform1f(i.shadow,+!!o);let f=o?13*n:0;e.uniform2f(i.shift,.35*f,f),e.drawArrays(e.TRIANGLES,0,r.length/2)},destroy:()=>{for(let t of f)e.deleteTexture(t);e.deleteBuffer(a),e.deleteProgram(o),e.deleteShader(t),e.deleteShader(n)}}}(m):null,y=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(!(m&&g&&y))return null;y.canvas.width=224,y.canvas.height=224;let w=window.matchMedia("(prefers-reduced-motion: reduce)").matches,T=new Map,E=[],M=[],A=getComputedStyle(e).fontFamily,b=[.8,.8,.8],S=null,k=0,R=0,L=1,N=0,U=1,F=0,_=0,j=0,I=!0,D=[0,0],C=[0,0],z=null,P={x:0,y:0,t:0},X=e=>{if(!e.trim())return null;let t=T.get(e);if(void 0!==t)return t;let n=(e.codePointAt(0)??0)%97,o=g.skin(function(e,t){let n=d(t=>e[t]>=1?2e5:Math.max(0,e[t]-.5)**2),o=d(t=>e[t]<=0?2e5:Math.max(0,.5-e[t])**2),r=function(e){let t=new Float32Array(0),n=0;for(let o of[8,4,2,1]){let r=224/o,a=new Float32Array(r*r),i=new Float32Array(r*r);for(let l=0;l<r;l++)for(let s=0;s<r;s++)i[l*r+s]=e[224*Math.min(223,l*o+Math.floor(o/2))+Math.min(223,s*o+Math.floor(o/2))],n&&(a[l*r+s]=t[Math.floor(l/2)*n+Math.floor(s/2)]);(function(e,t,n,o,r){let a=2*o*o;for(let o=0;o<r;o++)for(let o=0;o<2;o++)for(let r=1;r<n-1;r++)for(let i=1+(r+o)%2;i<n-1;i+=2){let o=r*n+i,l=(e[o-1]+e[o+1]+e[o-n]+e[o+n]+a*t[o])/(4+60*(1-t[o]));e[o]+=(l-e[o])*1.55}})(a,i,r,o,1===o?26:44),t=a,n=r}return t}(e),a=new Float32Array(50176),i=new Float32Array(50176);for(let e=0;e<50176;e++){let r=Math.sqrt(n.dist[e])-Math.sqrt(o.dist[e]);if(a[e]=r,r<-9.600000000000001)continue;let l=r>0?n.near[e]:o.near[e],s=l%224,c=Math.floor(l/224),u=4+15*f(s/13,c/13,t+5)**2,h=.65*f(s/4.2,c/4.2,t)+.5*f(s/9,c/9,t+9),m=1.6*f(e%224/21,e/224/21,t+3);i[e]=(h-.57)*6.2*Math.exp(-Math.abs(r)/u)+m}h(i,2);let l=new Float32Array(200704),s=new Float32Array(100352),c=(e,t,n)=>((e[t+n]??0)-(e[t-n]??0))/2;for(let e=0;e<50176;e++)l[4*e]=r[e],l[4*e+1]=c(r,e,1),l[4*e+2]=c(r,e,224),l[4*e+3]=a[e],s[2*e]=c(i,e,1),s[2*e+1]=c(i,e,224);return{shape:l,crease:s}}(function(e,t,n){n.clearRect(0,0,224,224),n.font=`800 132px ${t}`,n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=2.64,n.fillStyle="#000",n.strokeStyle="#000",n.fillText(e,112,156),n.strokeText(e,112,156);let{data:o}=n.getImageData(0,0,224,224),r=new Float32Array(50176);for(let e=0;e<r.length;e++)r[e]=o[4*e+3]/255;h(r,9);for(let e=0;e<r.length;e++)r[e]=Math.min(1,Math.max(0,(r[e]-.5)*7+.5));return r}(e,A,y),n));return T.set(e,o),o},B=()=>{g.clear();let e=+!!document.documentElement.classList.contains("dark");g.light(b,e,D);let t=[...E,...M];for(let e of t)g.letter(e,L,!0);for(let e of t)g.letter(e,L,!1)},O=e=>{for(let t of(j+=e,N+=((U-L)*110-19*N)*e,L+=N*e,E))!function(e,t,n,o){e.wait>0?e.wait-=t:e.skin&&(e.vAir+=((1-e.air)*130-13*e.vAir)*t,e.air+=e.vAir*t);let r=2.2*Math.sin(1.1*n+e.phase);e.vx+=((e.homeX-e.x)*70-6.5*e.vx)*t,e.vy+=((o+r-e.y)*70-6.5*e.vy)*t,e.x+=e.vx*t,e.y+=e.vy*t;let a=[.05*Math.sin(.9*n+2*e.phase)+9e-4*e.vy,.09*Math.sin(.7*n+e.phase)+.0011*e.vx,.03*Math.sin(.8*n+1.7*e.phase)+6e-4*e.vx];for(let n=0;n<3;n++)e.spin[n]+=((a[n]-e.tilt[n])*60-5.5*e.spin[n])*t,e.tilt[n]+=e.spin[n]*t;e.vDent+=((e.dentTo-e.dent)*420-19*e.vDent)*t,e.dent+=e.vDent*t}(t,e,j,R/2);for(let t of M)!function(e,t){e.loose+=t,e.air=Math.max(0,1-e.loose/1.15);let n=2600*e.air;e.heading+=(9*Math.sin(13*e.loose+e.phase)+3.5)*t,e.vx+=Math.cos(e.heading)*n*t,e.vy+=(Math.sin(e.heading)*n+900*(1-e.air))*t,e.vx*=Math.exp(-3*t),e.vy*=Math.exp(-3*t),e.x+=e.vx*t,e.y+=e.vy*t,e.tilt[2]+=(7+8*Math.sin(17*e.loose))*t*(.3+e.air),e.tilt[1]=.6*Math.sin(21*e.loose+e.phase),e.tilt[0]=.5*Math.cos(16*e.loose)}(t,e)},G=e=>{let t;F=0,(t=E.find(e=>!e.skin&&e.char.trim()))&&(t.skin=X(t.char));let n=Math.min((e-(_||e-16))/1e3,.05);_=e;let o=Math.max(1,Math.ceil(120*n));for(let e=0;e<o;e++)O(n/o);M=M.filter(e=>e.loose<1.5);let r=1-Math.exp(-(7*n));if(D[0]+=(C[0]-D[0])*r,D[1]+=(C[1]-D[1])*r,S){let e=S;b=b.map((t,n)=>t+(e[n]-t)*r)}B(),q()},q=()=>{w?B():!F&&I&&"visible"===document.visibilityState&&(F=requestAnimationFrame(G))},W=()=>{let o,r,a,i;if(k=e.clientWidth,R=e.clientHeight,k<2||R<2)return;let l=Math.min(window.devicePixelRatio||1,2),s=e.getBoundingClientRect(),c=document.documentElement.clientWidth,f=Math.floor(Math.max(0,Math.min(90,s.left,c-s.right)));t.parentElement&&(t.parentElement.style.inset=`-90px ${-f}px`);let[u,h]=[k+2*f,R+180];t.width=Math.round(u*l),t.height=Math.round(h*l),g.size(t.width,t.height,u,h,f),y.font=`800 132px ${A}`,o=132*.05,a=Math.max(1,(r=E.map(e=>e.char.trim()?y.measureText(e.char).width+o:39.6)).reduce((e,t)=>e+t,0)),U=Math.min(n/132,(k-12)/a),(w||E.every(e=>Number.isNaN(e.x)))&&(L=U),i=k/2-a*U/2,E.forEach((e,t)=>{e.homeX=i+r[t]*U/2,i+=r[t]*U,Number.isNaN(e.x)&&(e.x=e.homeX,e.y=R/2+14*!w),w&&(e.skin??=X(e.char),Object.assign(e,{x:e.homeX,y:R/2,air:1,wait:0}),e.tilt=[0,0,0])}),B()},$=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}},H=(e,t,n)=>{e.dentAt=[112+(t-e.x)/L,112+(n-e.y)/L]},K=e=>{let{x:t,y:n}=$(e),o=performance.now(),r=Math.max(8,o-P.t),a=o-P.t<120,i=a?(t-P.x)/r*1e3:0,l=a?(n-P.y)/r*1e3:0;if(P={x:t,y:n,t:o},C[0]=t/k*2-1,C[1]=1-n/R*2,z)return void H(z,t,n);let s=132*L*.75;for(let e of E){let o=Math.exp(-(((e.x-t)**2+(e.y-n)**2)/s**2));e.vx+=Math.max(-900,Math.min(900,i))*o*.07,e.vy+=Math.max(-900,Math.min(900,l))*o*.07,e.spin[2]+=i*o*7e-4}},Y=t=>{let{x:n,y:o}=$(t),r=((e,t)=>{let n=132*L*.5,o=null,r=n;for(let a of E){let i=Math.abs(a.x-e);a.skin&&i<r&&Math.abs(a.y-t)<1.2*n&&(r=i,o=a)}return o})(n,o);r&&!z&&0===t.button&&(z=r,e.setPointerCapture(t.pointerId),H(r,n,o),r.dentTo=.8,r.spin[1]+=(n-r.x)/(132*L)*5,r.spin[0]+=(o-r.y)/(132*L)*5,q())},V=()=>{z&&(z.dentTo=0,z=null),q()},J=()=>{C[0]=0,C[1]=0};o&&!w&&(e.addEventListener("pointermove",K),e.addEventListener("pointerdown",Y),e.addEventListener("pointerup",V),e.addEventListener("pointercancel",V),e.addEventListener("pointerleave",J));let Q=new ResizeObserver(()=>{W(),q()});Q.observe(e);let Z=(r=()=>{W(),q()},a=null,i=()=>{u(),r()},(u=()=>{(a=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)).addEventListener("change",i,{once:!0})})(),()=>a?.removeEventListener("change",i)),ee=new IntersectionObserver(([e])=>{I=e.isIntersecting,_=0,q()});ee.observe(e);let et=()=>{_=0,q()};document.addEventListener("visibilitychange",et);let en=new MutationObserver(()=>B());en.observe(document.documentElement,{attributeFilter:["class"]});let eo=!1;return document.fonts?.ready.then(()=>{let t=getComputedStyle(e).fontFamily;if(!eo&&(t!==A||0!==document.fonts.size)){for(let e of(A=t,T.clear(),E))e.skin=null;W()}}),{setText:e=>{let t=function(e,t){let n=e.filter(e=>e.loose<0),o=e.filter(e=>e.loose>=0),r=x?Array.from(x.segment(t),e=>e.segment):Array.from(t),a=0;for(;a<n.length&&a<r.length&&n[a].char===r[a];)a++;let i=0;for(;i<n.length-a&&i<r.length-a&&n.at(-1-i)?.char===r.at(-1-i);)i++;let l=r.slice(a,r.length-i).map((e,t)=>{var n;let o;return n=.07*t,o=c(v+=1,1,2)-.5,{id:v,char:e,skin:null,homeX:0,x:NaN,y:0,vx:0,vy:0,tilt:[.2,.6*o,.5*o],spin:[0,0,0],air:0,vAir:0,wait:n,loose:-1,heading:0,dent:0,vDent:0,dentTo:0,dentAt:[112,112],phase:6.28*c(v,4,7)}});for(let e of n.slice(a,n.length-i))e.char.trim()&&e.skin&&(e.loose=0,e.heading=-Math.PI/2+(c(e.id,3,1)-.5)*2,e.dentTo=0,e.dent=0,o.push(e));return{line:[...n.slice(0,a),...l,...n.slice(n.length-i)],loose:o}}([...E,...M],e);E=t.line,M=w?[]:t.loose,W(),q()},setColor:t=>{S=function(e,t){let n=document.createElement("canvas").getContext("2d");if(!n)return[.8,.8,.8];let o=document.createElement("span");o.style.color=e,t.append(o),n.fillStyle=getComputedStyle(o).color,o.remove(),n.fillRect(0,0,1,1);let[r,a,i]=n.getImageData(0,0,1,1).data;return[r/255,a/255,i/255]}(t,e),(w||0===E.length)&&(b=S),q()},destroy:()=>{eo=!0,cancelAnimationFrame(F),Q.disconnect(),Z(),ee.disconnect(),en.disconnect(),document.removeEventListener("visibilitychange",et),e.removeEventListener("pointermove",K),e.removeEventListener("pointerdown",Y),e.removeEventListener("pointerup",V),e.removeEventListener("pointercancel",V),e.removeEventListener("pointerleave",J),g.destroy()}}}({stage:e,canvas:t,size:r,interactive:a});return y.current=n,T(!n),()=>{y.current=null,n?.destroy()}},[r,a]),(0,n.useEffect)(()=>{y.current?.setColor(o)},[o,r,a]),(0,n.useEffect)(()=>{y.current?.setText(e)},[e,r,a]),(0,t.jsxs)("div",{className:(0,i.cn)("relative w-full touch-pan-y select-none",a&&"cursor-pointer",u),ref:m,style:{height:1.12*r},children:[(0,t.jsx)("span",{className:(0,i.cn)(w?"flex h-full items-center justify-center whitespace-pre font-extrabold leading-none":"sr-only"),style:w?{color:o,fontSize:.6*r}:void 0,children:e}),(0,t.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute",style:{inset:"-90px 0"},children:(0,t.jsx)("canvas",{className:"block size-full",ref:g})})]})}var y=e.i(92973),w=e.i(16148);function T(){let[e,i]=(0,n.useState)(!1),l=async()=>{try{await navigator.clipboard.writeText(w.SITE.email),i(!0),setTimeout(()=>i(!1),1800)}catch{}};return(0,t.jsx)("main",{className:"linen-cobalt text-white flex-1 min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-x-clip",children:(0,t.jsxs)("section",{className:"max-w-4xl mx-auto w-full px-4 sm:px-6 md:px-10 py-16 sm:py-24 space-y-12",children:[(0,t.jsx)("div",{className:"w-full flex flex-col items-start",children:(0,t.jsx)(g,{text:w.SITE.name,color:"#E0EDFF",size:84,interactive:!0,className:"w-full min-h-[120px] sm:min-h-[150px]"})}),(0,t.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start",children:[(0,t.jsxs)("div",{className:"md:col-span-4 space-y-2",children:[(0,t.jsx)("p",{className:"text-lg font-medium tracking-tight text-white",children:"Contact"}),(0,t.jsx)("p",{className:"text-sm text-white/75",children:w.SITE.location}),(0,t.jsx)("p",{className:"text-xs text-white/65 pt-1",children:(0,t.jsx)(y.default,{timezone:w.SITE.timezone})})]}),(0,t.jsxs)("div",{className:"md:col-span-8 space-y-5 text-base sm:text-[17px] leading-[1.65] text-white/95 font-normal",children:[(0,t.jsxs)("p",{children:["I build web platforms and open-source tools from Nairobi, Kenya, including"," ",(0,t.jsx)("a",{href:"https://shuleniadvantage.co.ke",target:"_blank",rel:"noopener noreferrer",className:"underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors",children:"Shuleni Advantage"})," ","and"," ",(0,t.jsx)("a",{href:"https://kaziniadvantage.co.ke",target:"_blank",rel:"noopener noreferrer",className:"underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors",children:"Kazini Advantage"}),"."]}),(0,t.jsxs)("p",{children:["You can browse my public repositories and code on"," ",(0,t.jsx)("a",{href:w.SITE.github,target:"_blank",rel:"noopener noreferrer",className:"underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors",children:"GitHub"}),", or explore my selected builds on the"," ",(0,t.jsx)(o.default,{href:"/projects",className:"underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors",children:"Work page"}),"."]}),(0,t.jsxs)("p",{children:["If you'd like to reach out about a project, collaboration, or opportunity, email me directly at"," ",(0,t.jsx)("a",{href:`mailto:${w.SITE.email}`,className:"underline decoration-white/75 underline-offset-4 hover:decoration-white font-medium transition-colors break-all",children:w.SITE.email}),"."]}),(0,t.jsxs)("div",{className:"pt-3 flex flex-wrap items-center gap-4 text-sm",children:[(0,t.jsxs)("button",{type:"button",onClick:l,className:"inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer",children:[e?(0,t.jsx)(r.Check,{className:"size-3.5"}):(0,t.jsx)(a.Copy,{className:"size-3.5"}),(0,t.jsx)("span",{children:e?"Email copied":"Copy email"})]}),(0,t.jsx)("a",{href:`mailto:${w.SITE.email}`,className:"text-white/85 hover:text-white underline decoration-white/40 underline-offset-4 transition-colors",children:"Open mail app"})]})]})]})]})})}e.s(["default",()=>T],78299)}]);