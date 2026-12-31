(()=>{function of(){let n=document.querySelector("#prologue"),t=()=>document.documentElement.classList.contains("still");if(t()||location.hash||!n.showModal)return;let e=n.querySelector("#court"),i=new AbortController,{signal:r}=i;n.showModal(),n.focus({preventScroll:!0});let s=setTimeout(a,3600);function o(){r.aborted||(clearTimeout(s),i.abort(),n.getAnimations({subtree:!0}).forEach(l=>l.cancel()),n.close())}function a(l){if(t()||!e.animate)return o();if(clearTimeout(s),n.classList.contains("leaving"))return;n.classList.add("leaving"),!location.hash&&scrollY&&window.scrollTo({top:0,behavior:"instant"});let c=l?.5:1,h={duration:850*c,easing:"cubic-bezier(.42,0,.24,1)",fill:"both"};e.animate([{transform:"scale(1)",opacity:1},{transform:"scale(1.055)",opacity:.65,offset:.55},{transform:"scale(1.14)",opacity:0}],h),n.animate([{opacity:1},{opacity:0}],{...h,delay:490*c,duration:650*c}).finished.then(o,o)}n.addEventListener("click",a,{signal:r}),n.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),a(l))},{signal:r}),n.addEventListener("cancel",l=>{l.preventDefault(),o()},{signal:r}),window.addEventListener("motionchange",()=>{t()&&o()},{signal:r}),window.addEventListener("hashchange",o,{signal:r}),window.addEventListener("pagehide",o,{signal:r})}function af(){let n=document.querySelector("#contact .message-button"),t=document.querySelector("#message-dialog"),e=t.querySelector("form"),i=t.querySelector(".message-close"),r=e.querySelector("[type=submit]"),s=t.querySelector("[role=status]"),o=t.querySelector(".message-retry"),{name:a,email:l,message:c}=e.elements;n.hidden=!1,n.onclick=()=>t.showModal(),t.onclose=()=>{e.hidden&&(e.hidden=!1,s.textContent="")},i.onclick=()=>t.close();function h(u){s.textContent=u,o.hidden=!1,t.open&&o.focus()}o.onclick=()=>{let u=new URL(document.querySelector("#contact .mail-link").href);u.searchParams.set("su",e.elements._subject.value),u.searchParams.set("body",c.value+`

`+a.value+`
`+l.value),window.open(u,"_blank","noopener,noreferrer")};for(let u of[a,c])u.oninput=()=>u.setCustomValidity("");e.onsubmit=async u=>{if(u.preventDefault(),r.disabled||(a.setCustomValidity(a.value.trim()?"":"Enter your name."),c.setCustomValidity(c.value.trim()?"":"Write a message before sending."),!e.reportValidity()))return;if(location.protocol==="file:"){h("Direct sending requires the hosted website. You can send this draft through Gmail.");return}if(e.elements._honey?.value){e.reset(),e.hidden=!0,s.textContent="Thanks for getting in touch. Your message was submitted.",t.open&&i.focus();return}let f={name:a.value.trim(),email:l.value.trim(),message:c.value.trim(),_subject:e.elements._subject?.value||"New message from your portfolio"};for(let v of[a,l,c])v.readOnly=!0;r.disabled=!0,r.querySelector("span").textContent="Sending\u2026",s.textContent="",o.hidden=!0;let d=new AbortController,x=setTimeout(()=>d.abort(),15e3);try{let v=await fetch(e.action,{method:"POST",body:JSON.stringify(f),headers:{"Content-Type":"application/json"},redirect:"manual",signal:d.signal});if(v.type!=="opaqueredirect"){if(v.status===429){h("Too many requests right now. Please try again shortly or send your draft through Gmail.");return}let m=/application\/json/i.test(v.headers.get("content-type")||"")?await v.json():null;if(!v.ok||!m||[!1,"false"].includes(m.success)||m.ok===!1||Boolean(m.error))throw new Error("Submission unconfirmed")}e.reset(),e.hidden=!0,s.textContent="Thanks for getting in touch. Your message was submitted.",t.open&&i.focus()}catch{h("We couldn\u2019t confirm submission. Your draft is still here. Try again or send it through Gmail.")}finally{clearTimeout(x);for(let v of[a,l,c])v.readOnly=!1;r.disabled=!1,r.querySelector("span").textContent="Send message"}}}var er=n=>Math.max(0,Math.min(1,n)),Oh=n=>n*n*(3-2*n),Na=Float32Array.from({length:65536},(n,t)=>{let e=Math.sin(t*78.233)*43758.5453;return e-Math.floor(e)-.5});function Xn(n,t){let e=Math.floor(n),i=Math.floor(t),r=Oh(n-e),s=Oh(t-i),o=e+i*256&65535;return(1-s)*((1-r)*Na[o]+r*Na[o+1&65535])+s*((1-r)*Na[o+256&65535]+r*Na[o+257&65535])}var Ua=`M244 1312 L313 1120 C303 1107 365 1012 384 927
 C291 962 213 968 183 914 Q159 871 168 800
 C174 753 232 745 275 730 Q299 712 310 714
 Q329 676 364 620 Q371 599 392 587
 C428 565 479 547 528 526 L545 514 L575 447 L579 445 L569 389
 C539 383 525 368 511 336 Q501 310 505 276
 Q509 241 478 208 C465 193 458 172 462 155
 Q450 160 445 153 Q455 152 455 138 Q447 125 458 109
 C463 98 464 84 488 74 Q505 68 513 54 Q526 36 550 39
 Q555 30 578 32 Q592 26 592 21 L600 29 Q620 23 637 35
 L629 27 Q650 27 669 41 Q697 50 707 65
 C732 80 742 96 754 124 Q785 169 773 211 Q778 228 766 240
 Q771 270 747 300 C754 332 736 338 745 388
 Q756 389 759 404 Q772 403 791 429
 C835 418 901 392 949 446 C1017 530 985 643 951 727
 Q959 735 946 749 Q928 807 910 850 Q894 883 881 941
 Q876 996 904 1057 L997 1312Z`;function lf(n){let t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1199 1312">
    <filter id="edge"><feGaussianBlur stdDeviation="1.65"/></filter>
    <path filter="url(#edge)" d="${Ua}"/></svg>`;n.style.maskImage='url("data:image/svg+xml,'+encodeURIComponent(t)+'")',n.style.maskSize="100% 100%",n.style.maskComposite="add"}var Fa;function K0(n,t,e){let i=[n,t,...e].join(",");if(Fa?.key===i)return Fa;let r=document.createElement("canvas");r.width=n,r.height=t;let s=r.getContext("2d"),[o,a,l,c]=e;s.setTransform(l*n/1199,0,0,c*t/1312,o*n,a*t),s.fill(new Path2D(Ua));let h=s.getImageData(0,0,n,t).data,u=new Float32Array(n*t),f=new Float32Array(n*t).fill(10),d=new Float32Array(n*t);for(let m=0,p=0;m<t;m++)for(let _=0;_<n;_++,p++){let y=_/n,g=m/t,b=y+.13*Xn(4*y,5*g)+.025*Xn(14*y,11*g),E=g+.11*Xn(6*y+13,4*g),w=Xn(18*b,5*E)*2+Xn(49*b,17*E)+.48*Xn(91*b,35*E),T=er(1-Math.hypot((y-.53)/.145,(g-.17)/.132));u[p]=(h[p*4+3]?1+T*2.25:4.8)*Math.exp(w*1.64)/n,d[p]=Xn(22*y+6*Xn(7*y,6*g),9*g)*.012}let x=Math.round((o+l*655/1199)*n),v=Math.round((a+c*591/1312)*t);f[v*n+x]=0;for(let m=0;m<8;m++){let p=m%2?1:-1,_=m%4<2?-1:1;for(let y=_>0?0:t-1;y>=0&&y<t;y+=_)for(let g=p>0?0:n-1;g>=0&&g<n;g+=p){let b=y*n+g,E=u[b],w=b-_*n,T=f[b];g-p>=0&&g-p<n&&(T=Math.min(T,f[b-p]+E)),w>=0&&w<f.length&&(T=Math.min(T,f[w]+E),g>0&&g<n-1&&(T=Math.min(T,Math.min(f[w-1],f[w+1])+1.414*E))),f[b]=T}}for(let m=0;m<f.length;m++){let p=Math.floor(m/n)/t,_=m%n/n,y=er((.35-p)*6)*er(1.8-Math.abs(_-.53)*5),g=f[m];f[m]=Math.min(.822,.91*g/(.4+g)+y*(.152+.14*er(1-Math.hypot((_-.53)/.14,(p-.165)/.14))))}return Fa={key:i,coverage:h,time:f,texture:d},Fa}function cf(n,t,e,i){let r=Math.min(520,t.width),s=Math.round(r*t.height/t.width),o=document.createElement("canvas");o.width=r,o.height=s;let a=o.getContext("2d"),l=a.createImageData(r,s),c=a.createImageData(r,s),h=i.cloneNode().getContext("2d"),{time:u,texture:f,coverage:d}=K0(r,s,e),x=new Float32Array(r*s);return v=>{let m=v*.82+.18*Oh(v),p=c.data,_=l.data;for(let y=0;y<u.length;y++){let g=m-u[y],b=y*4+3;_[b]=255*er((g-.115)*60),p[b]=d[b]*er(g*145)*er((.17-g)*23),x[y]=!p[b]||g<=0||g>=.17?0:Math.sqrt(g*(.17-g))*.42+f[y]+.003*Math.sin(g*92+f[y]*580)}for(let y=r+1;y<u.length-r-1;y++){let g=y*4;if(!p[g+3])continue;let b=(x[y-1]-x[y+1])*r*.5,E=(x[y-r]-x[y+r])*s*.5,w=1/Math.sqrt(1+b*b+E*E),T=Math.max(0,(-.36*b-.6*E+.71)*w),S=Math.max(0,(.84*b-.32*E+.438)*w),M=T*T*T*T,L=S*S*S*S,R=165*M*M*M*M*T*T+30*M,I=110*L*L*S*S+11*(1-w);p[g]=2+.84*R,p[g+1]=5+R+I,p[g+2]=6+R+.73*I}n.save(),a.putImageData(l,0,0),n.drawImage(o,0,0,t.width,t.height),n.globalCompositeOperation="source-in",n.drawImage(t,0,0),n.globalCompositeOperation="destination-over",h.clearRect(0,0,t.width,t.height),h.drawImage(i,0,0),h.globalCompositeOperation="destination-out",h.drawImage(o,0,0,t.width,t.height),h.globalCompositeOperation="source-over",n.drawImage(h.canvas,0,0),n.globalCompositeOperation="source-over",a.putImageData(c,0,0),n.drawImage(o,0,0,t.width,t.height),n.restore()}}var qn=(n,t)=>Xn(n+17,t);function J0(n,t,e){let i=new Float32Array(n*t),r=s=>Math.max(0,Math.min(1,s));for(let s=0,o=0;s<t;s++){let a=s/t;for(let l=0;l<n;l++,o++){let c=l/n;if(e)i[o]=r((.91-Math.hypot((c-.55)/.82,(a-.74)/.47))/.71);else{let h=r((.86-Math.hypot((c-.83)/.46,(a-.55)/.68))/.72),u=r(1-Math.hypot((c-.49)/.58,(a-.97)/.26)/.96);i[o]=h+(1-h)*u*.67}}}return i}function hf(){let n=document.documentElement,t=()=>n.classList.contains("still"),e=new Set,i=new IntersectionObserver(x=>{for(let v of x)v.isIntersecting?e.add(v.target):e.delete(v.target);d()}),r=new Map;for(let x of["home","contact","court"]){let v=document.getElementById(x),m=document.createElement("canvas");m.className="doom-mist",m.setAttribute("aria-hidden","true");let p=m.getContext("2d");p&&(v.prepend(m),r.set(m,p),i.observe(m))}let s=matchMedia("(max-width:820px) and (orientation:portrait)"),o=0,a=0,l=0,c,h;function u(x){let v=s.matches?186:344,m=s.matches?248:196;c?.width!==v&&(c=new ImageData(v,m),h=J0(v,m,s.matches));let p=c.data;for(let _=0,y=0;_<m;_++){let g=_/m,b=g*3.8+x*.105;for(let E=0;E<v;E++,y+=4){let w=h[y>>2];if(!w)continue;let T=E/v,S=T*4.2+x*.068,M=qn(S*.86+9,b*.9)+.33*qn(2.2*S,2.5*b-x*.12),L=qn(S+M*1.4,b+6)+.3*qn(3*S,3*b),R=S+1.15*L+.18*qn(5*S,4*b),I=b+1.3*M+.52*L+.12*qn(6*S+L,6*b),D=qn(R*1.8,I*2.3)+.48*qn(R*3.7+1,I*4.6)+.22*qn(R*8,I*9)+.1*qn(R*17,I*19),U=1/(1+125*D*D),B=Math.max(0,.36+M*.6+L*.52+D*.44+U*.21);p[y]=14+43*B,p[y+1]=170+68*B,p[y+2]=88+46*B,p[y+3]=w*Math.min(156,B*B*135)}}for(let _ of e)_.width!==v&&(_.width=v,_.height=m),r.get(_).putImageData(c,0,0)}function f(x){o=0,!(!e.size||document.hidden||t())&&(x-a>=50&&(l+=Math.min(100,x-a)/1e3,u(l),a=x),o=requestAnimationFrame(f))}function d(){cancelAnimationFrame(o),!(!e.size||document.hidden||t())&&(a=performance.now(),u(l),o=requestAnimationFrame(f))}window.addEventListener("motionchange",d),document.addEventListener("visibilitychange",d),window.addEventListener("pagehide",x=>{if(!x.persisted){i.disconnect(),cancelAnimationFrame(o),window.removeEventListener("motionchange",d),document.removeEventListener("visibilitychange",d);for(let v of r.keys())v.remove()}})}function uf(n,t,e,i,r,s){let o=[];for(let l=0;l<288;l++){let c=l*Math.PI/144,h=Math.max(0,Math.sin(21*c+Math.sin(5*c+r)))**6,u=.38*Math.sin(8*c+r)+.24*Math.cos(17*c-r)+.18*Math.sin(39*c+r)+.09*Math.cos(91*c-r*2),f=e+i*(u+h)+s*(1.6+h*3+Math.cos(37*c+r)),d=.192*h*i*Math.cos(6*c+r)/Math.max(1,e);o.push([Math.round(n+f*Math.cos(c+d)),Math.round(t+f*Math.sin(c+d))])}let a="";for(let l=0;l<=o.length;l++){let c=o[l%o.length],h=o[(l+1)%o.length];a+=(l?"Q"+c+" ":"M")+[(c[0]+h[0])/2,(c[1]+h[1])/2]}return a+"Z"}function df(n,t,e){let i=t.getBoundingClientRect(),r=i.left+i.width/2,s=i.top+i.height/2,o=innerWidth,a=innerHeight,l=Math.hypot(Math.max(o-r,r),Math.max(a-s,s)),c="M-4 -4H"+(o+4)+"V"+(a+4)+"H-4Z",h=[],u=[];for(let f=0;f<=20;f++){let d=f/20,x=(l+12)*d,v=Math.min(1,5*d,6*(1-d)),m=Math.min(62,x*.19,l*.05)*v,p=d*5;h.push({clipPath:'path(evenodd,"'+c+uf(r,s,x,m,p,v)+'")'}),u.push({clipPath:'path("'+uf(r,s,x,m,p,0)+'")'})}e.ready.then(()=>{if(n.classList.contains("still"))return e.skipTransition();let f={duration:1380,easing:"cubic-bezier(.4,.05,.46,1)",fill:"backwards"};n.animate(h,{...f,pseudoElement:"::view-transition-old(root)"}),n.animate(u,{...f,pseudoElement:"::view-transition-new(root)"})}).catch(()=>e.skipTransition())}var ff=new Set,kh=0;function Ks(){kh||(kh=requestAnimationFrame(Q0))}function Q0(){kh=0;let n=document.documentElement.classList.contains("still"),t=[];for(let e of ff){if(n&&e.paused)continue;let{top:i,height:r}=e.target.getBoundingClientRect(),s=e.fromTop?0:innerHeight,o=Math.max(0,Math.min(1,(s-i)/Math.max(1,r+s)));(o!==e.value||n!==e.paused)&&(e.value=o,e.paused=n,t.push(e))}for(let e of t)e.render(e.value)}var pf=new ResizeObserver(Ks);pf.observe(document.body);window.addEventListener("scroll",Ks,{passive:!0});window.addEventListener("resize",Ks);window.addEventListener("motionchange",Ks);function mn(n,t,e=!1){ff.add({target:n,render:t,fromTop:e}),pf.observe(n),Ks()}function Ba(n=.55){let t=0,e=0,i=0,r=1,s=0;return o=>{let a=o-t;if(t=o,a<=0||a>165||(e+=a,++i<10))return r;let l=e/i;return l>19?(r=Math.max(n,r*Math.max(.58,Math.sqrt(16.67/l))),s=0):l<16.9&&++s>=18&&(r=Math.min(1,r+.08),s=0),e=i=0,r}}var Kf=0,Au=1,Jf=2;var Cu=1,Qf=2,Qn=3,di=0,hn=1,jn=2,_i=0,fi=1,Ts=2,Ru=3,Lu=4,jf=5,ki=100,tp=101,ep=102,np=103,ip=104,rp=200,sp=201,op=202,ap=203,pl=204,ml=205,lp=206,cp=207,hp=208,up=209,dp=210,fp=211,pp=212,mp=213,gp=214,Xl=0,ql=1,Yl=2,lr=3,$l=4,Zl=5,Kl=6,Jl=7,Ql=0,xp=1,yp=2,Mi=0,vp=1,_p=2,Mp=3,bp=4,Sp=5,wp=6,Tp=7;var Iu=300,vr=301,_r=302,jl=303,tc=304,ko=306,ss=1e3,Oi=1001,gl=1002,gn=1003,Ep=1004;var Vo=1005;var an=1006,ec=1007;var Hi=1008,Pu=1008,Vn=1009,Du=1010,Nu=1011,Es=1012,nc=1013,Gi=1014,zn=1015,As=1016,ic=1017,rc=1018,Cs=1020,Fu=35902,Uu=35899,Bu=1021,Ou=1022,In=1023,os=1026,Rs=1027,sc=1028,oc=1029,ku=1030,ac=1031;var lc=1033,zo=33776,Ho=33777,Go=33778,Wo=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37808,xc=37809,yc=37810,vc=37811,_c=37812,Mc=37813,bc=37814,Sc=37815,wc=37816,Tc=37817,Ec=37818,Ac=37819,Cc=37820,Rc=37821,Lc=36492,Ic=36494,Pc=36495,Dc=36283,Nc=36284,Fc=36285,Uc=36286;var co=2300,xl=2301,fl=2302,pu=2400,mu=2401,gu=2402;var Ap=3200,Cp=3201;var Bc=0,Rp=1,bi="",Ke="srgb",cr="srgb-linear",ho="linear",Me="srgb";var or=7680;var xu=519,Lp=512,Ip=513,Pp=514,Vu=515,Dp=516,Np=517,Fp=518,Up=519,yu=35044,zu=35048;var Hu="300 es",On=2e3,uo=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=1234567,is=Math.PI/180,as=180/Math.PI;function Mr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Gu(n,t){return(n%t+t)%t}function j0(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function tx(n,t,e){return n!==t?(e-n)/(t-n):0}function oo(n,t,e){return(1-e)*n+e*t}function ex(n,t,e,i){return oo(n,t,1-Math.exp(-e*i))}function nx(n,t=1){return t-Math.abs(Gu(n,t*2)-t)}function ix(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ox(n,t){return n+Math.random()*(t-n)}function ax(n){return n*(.5-Math.random())}function lx(n){n!==void 0&&(mf=n);let t=mf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cx(n){return n*is}function hx(n){return n*as}function ux(n){return(n&n-1)===0&&n!==0}function dx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function px(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),x=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xo={DEG2RAD:is,RAD2DEG:as,generateUUID:Mr,clamp:ce,euclideanModulo:Gu,mapLinear:j0,inverseLerp:tx,lerp:oo,damp:ex,pingpong:nx,smoothstep:ix,smootherstep:rx,randInt:sx,randFloat:ox,randFloatSpread:ax,seededRandom:lx,degToRad:cx,radToDeg:hx,isPowerOfTwo:ux,ceilPowerOfTwo:dx,floorPowerOfTwo:fx,setQuaternionFromProperEuler:px,normalize:on,denormalize:ns},At=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],x=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==x){let m=1-a,p=l*f+c*d+h*x+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,p*_);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let g=a*_;if(l=l*m+f*g,c=c*m+d*g,h=h*m+x*g,u=u*m+v*g,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],x=s[o+3];return t[e]=a*x+h*u+l*d-c*f,t[e+1]=l*x+h*f+c*u-a*d,t[e+2]=c*x+h*d+a*f-l*u,t[e+3]=h*x-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vh.copy(this).projectOnVector(t),this.sub(Vh)}reflect(t){return this.sub(Vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vh=new k,gf=new mi,re=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],v=r[0],m=r[3],p=r[6],_=r[1],y=r[4],g=r[7],b=r[2],E=r[5],w=r[8];return s[0]=o*v+a*_+l*b,s[3]=o*m+a*y+l*E,s[6]=o*p+a*g+l*w,s[1]=c*v+h*_+u*b,s[4]=c*m+h*y+u*E,s[7]=c*p+h*g+u*w,s[2]=f*v+d*_+x*b,s[5]=f*m+d*y+x*E,s[8]=f*p+d*g+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,x=e*u+i*f+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(a*i-r*o)*v,t[3]=f*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zh.makeScale(t,e)),this}rotate(t){return this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zh=new re;function Wu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){let n=fo("canvas");return n.style.display="block",n}var xf={};function ls(n){n in xf||(xf[n]=!0,console.warn(n))}function Op(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var yf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mx(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Me&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(r.r=rs(r.r),r.g=rs(r.g),r.b=rs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}var ge=mx();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=fo("canvas")),Gr.width=t.width,Gr.height=t.height;let r=Gr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ui(e[i]/255)*255):e[i]=ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gx=0,cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hh(r[o].image)):s.push(Hh(r[o]))}else s=Hh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xx=0,Gh=new k,ln=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Oi,r=Oi,s=an,o=Hi,a=In,l=Vn,c=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Mr(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Iu;ln.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,g=(d+1)/2,b=(p+1)/2,E=(h+f)/4,w=(u+v)/4,T=(x+m)/4;return y>g&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=w/i):g>b?g<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),i=E/r,s=T/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=w/s,r=T/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new ln(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},po=class extends ln{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends ln{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(s,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),ka.subVectors(this.max,Js),Wr.subVectors(t.a,Js),Xr.subVectors(t.b,Js),qr.subVectors(t.c,Js),Pi.subVectors(Xr,Wr),Di.subVectors(qr,Xr),nr.subVectors(Wr,qr);let e=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-nr.z,nr.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,nr.z,0,-nr.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-nr.y,nr.x,0];return!Wh(e,Wr,Xr,qr,ka)||(e=[1,0,0,0,1,0,0,0,1],!Wh(e,Wr,Xr,qr,ka))?!1:(Va.crossVectors(Pi,Di),e=[Va.x,Va.y,Va.z],Wh(e,Wr,Xr,qr,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new k,new k,new k,new k,new k,new k,new k,new k],Fn=new k,Oa=new Zn,Wr=new k,Xr=new k,qr=new k,Pi=new k,Di=new k,nr=new k,Js=new k,ka=new k,Va=new k,ir=new k;function Wh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ir.fromArray(n,s);let a=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),h=i.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yx=new Zn,Qs=new k,Xh=new k,Kn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yx.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Qs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Xh)),this.expandByPoint(Qs.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oi=new k,qh=new k,za=new k,Ni=new k,Yh=new k,Ha=new k,$h=new k,hr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){qh.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(qh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(za),a=Ni.dot(this.direction),l=-Ni.dot(za),c=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*l-a,f=o*a-l,x=s*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qh).addScaledVector(za,f),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),r=oi.dot(oi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,r,s){Yh.subVectors(e,t),Ha.subVectors(i,t),$h.crossVectors(Yh,Ha);let o=this.direction.dot($h),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let l=a*this.direction.dot(Ha.crossVectors(Ni,Ha));if(l<0)return null;let c=a*this.direction.dot(Yh.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot($h);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,f,d,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,d,x,v,m)}set(t,e,i,r,s,o,a,l,c,h,u,f,d,x,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Yr.setFromMatrixColumn(t,0).length(),s=1/Yr.setFromMatrixColumn(t,1).length(),o=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,x=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,x=c*h,v=c*u;e[0]=f+v*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,x=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,x=a*h,v=a*u;e[0]=l*h,e[4]=x*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,x=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+x,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,x=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vx,t,_x)}lookAt(t,e,i){let r=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Fi.crossVectors(i,yn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Fi.crossVectors(i,yn)),Fi.normalize(),Ga.crossVectors(yn,Fi),r[0]=Fi.x,r[4]=Ga.x,r[8]=yn.x,r[1]=Fi.y,r[5]=Ga.y,r[9]=yn.y,r[2]=Fi.z,r[6]=Ga.z,r[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],v=i[6],m=i[10],p=i[14],_=i[3],y=i[7],g=i[11],b=i[15],E=r[0],w=r[4],T=r[8],S=r[12],M=r[1],L=r[5],R=r[9],I=r[13],D=r[2],U=r[6],B=r[10],Y=r[14],H=r[3],rt=r[7],ut=r[11],it=r[15];return s[0]=o*E+a*M+l*D+c*H,s[4]=o*w+a*L+l*U+c*rt,s[8]=o*T+a*R+l*B+c*ut,s[12]=o*S+a*I+l*Y+c*it,s[1]=h*E+u*M+f*D+d*H,s[5]=h*w+u*L+f*U+d*rt,s[9]=h*T+u*R+f*B+d*ut,s[13]=h*S+u*I+f*Y+d*it,s[2]=x*E+v*M+m*D+p*H,s[6]=x*w+v*L+m*U+p*rt,s[10]=x*T+v*R+m*B+p*ut,s[14]=x*S+v*I+m*Y+p*it,s[3]=_*E+y*M+g*D+b*H,s[7]=_*w+y*L+g*U+b*rt,s[11]=_*T+y*R+g*B+b*ut,s[15]=_*S+y*I+g*Y+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],v=t[7],m=t[11],p=t[15];return x*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+v*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,y=x*f*c-h*m*c-x*l*d+o*m*d+h*l*p-o*f*p,g=h*v*c-x*u*c+x*a*d-o*v*d-h*a*p+o*u*p,b=x*u*l-h*v*l-x*a*f+o*v*f+h*a*m-o*u*m,E=e*_+i*y+r*g+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=_*w,t[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*w,t[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*w,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*w,t[4]=y*w,t[5]=(h*m*s-x*f*s+x*r*d-e*m*d-h*r*p+e*f*p)*w,t[6]=(x*l*s-o*m*s-x*r*c+e*m*c+o*r*p-e*l*p)*w,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*w,t[8]=g*w,t[9]=(x*u*s-h*v*s-x*i*d+e*v*d+h*i*p-e*u*p)*w,t[10]=(o*v*s-x*a*s+x*i*c-e*v*c-o*i*p+e*a*p)*w,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*d-e*a*d)*w,t[12]=b*w,t[13]=(h*v*r-x*u*r+x*i*f-e*v*f-h*i*m+e*u*m)*w,t[14]=(x*a*r-o*v*r-x*i*l+e*v*l+o*i*m-e*a*m)*w,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,x=s*u,v=o*h,m=o*u,p=a*u,_=l*c,y=l*h,g=l*u,b=i.x,E=i.y,w=i.z;return r[0]=(1-(v+p))*b,r[1]=(d+g)*b,r[2]=(x-y)*b,r[3]=0,r[4]=(d-g)*E,r[5]=(1-(f+p))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(x+y)*w,r[9]=(m-_)*w,r[10]=(1-(f+v))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Yr.set(r[0],r[1],r[2]).length(),o=Yr.set(r[4],r[5],r[6]).length(),a=Yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Un.copy(this);let c=1/s,h=1/o,u=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=On,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),x,v;if(l)x=s/(o-s),v=o*s/(o-s);else if(a===On)x=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===uo)x=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=On,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r),x,v;if(l)x=1/(o-s),v=o/(o-s);else if(a===On)x=-2/(o-s),v=-(o+s)/(o-s);else if(a===uo)x=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yr=new k,Un=new de,vx=new k(0,0,0),_x=new k(1,1,1),Fi=new k,Ga=new k,yn=new k,_f=new de,Mf=new mi,Rn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _f.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_f,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mx=0,bf=new k,$r=new mi,ai=new de,Wa=new k,js=new k,bx=new k,Sx=new mi,Sf=new k(1,0,0),wf=new k(0,1,0),Tf=new k(0,0,1),Ef={type:"added"},wx={type:"removed"},Zr={type:"childadded",child:null},Zh={type:"childremoved",child:null},Oe=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Rn,i=new mi,r=new k(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new de},normalMatrix:{value:new re}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(Sf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Tf,t)}translateOnAxis(t,e){return bf.copy(t).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wa.copy(t):Wa.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(js,Wa,this.up):ai.lookAt(Wa,js,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(ai),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wx),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,bx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Oe.DEFAULT_UP=new k(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new k,li=new k,Kh=new k,ci=new k,Kr=new k,Jr=new k,Af=new k,Jh=new k,Qh=new k,jh=new k,tu=new _e,eu=new _e,nu=new _e,hi=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Bn.subVectors(t,e),r.cross(Bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Bn.subVectors(r,e),li.subVectors(i,e),Kh.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(li),l=Bn.dot(Kh),c=li.dot(li),h=li.dot(Kh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,x=(o*h-a*l)*f;return s.set(1-d-x,x,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,i),nu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(tu,s.x),o.addScaledVector(eu,s.y),o.addScaledVector(nu,s.z),o}static isFrontFacing(t,e,i,r){return Bn.subVectors(i,e),li.subVectors(t,e),Bn.cross(li).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Bn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Kr.subVectors(r,i),Jr.subVectors(s,i),Jh.subVectors(t,i);let l=Kr.dot(Jh),c=Jr.dot(Jh);if(l<=0&&c<=0)return e.copy(i);Qh.subVectors(t,r);let h=Kr.dot(Qh),u=Jr.dot(Qh);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Kr,o);jh.subVectors(t,s);let d=Kr.dot(jh),x=Jr.dot(jh);if(x>=0&&d<=x)return e.copy(s);let v=d*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Jr,a);let m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return Af.subVectors(s,r),a=(u-h)/(u-h+(d-x)),e.copy(r).addScaledVector(Af,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Kr,o).addScaledVector(Jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function iu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ge.workingColorSpace){if(t=Gu(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=iu(o,s,t+1/3),this.g=iu(o,s,t),this.b=iu(o,s,t-1/3)}return ge.colorSpaceToWorking(this,r),this}setStyle(t,e=Ke){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ge.workingToColorSpace(Qe.copy(this),t),Math.round(ce(Qe.r*255,0,255))*65536+Math.round(ce(Qe.g*255,0,255))*256+Math.round(ce(Qe.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,r=Qe.g,s=Qe.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ke){ge.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,r=Qe.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Xa);let i=oo(Ui.h,Xa.h,e),r=oo(Ui.s,Xa.s,e),s=oo(Ui.l,Xa.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ee;ee.NAMES=kp;var Tx=0,kn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=fi,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pl&&(i.blendSrc=this.blendSrc),this.blendDst!==ml&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_n=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new k,qa=new At,Ex=0,Ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ex++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yu&&(t.usage=this.usage),t}};var mo=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var go=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ax=0,Cn=new de,ru=new Oe,Qr=new k,vn=new Zn,to=new Zn,Xe=new k,be=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wu(t)?go:mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new re().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(vn.min,to.min),vn.expandByPoint(Xe),Xe.addVectors(vn.max,to.max),vn.expandByPoint(Xe)):(vn.expandByPoint(to.min),vn.expandByPoint(to.max))}vn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Xe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Xe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Qr.fromBufferAttribute(t,c),Xe.add(Qr)),r=Math.max(r,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new k,l[T]=new k;let c=new k,h=new k,u=new k,f=new At,d=new At,x=new At,v=new k,m=new k;function p(T,S,M){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),x.sub(f);let L=1/(d.x*x.y-x.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(L),a[T].add(v),a[S].add(v),a[M].add(v),l[T].add(m),l[S].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,S=_.length;T<S;++T){let M=_[T],L=M.start,R=M.count;for(let I=L,D=L+R;I<D;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new k,g=new k,b=new k,E=new k;function w(T){b.fromBufferAttribute(r,T),E.copy(b);let S=a[T];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),g.crossVectors(E,S);let L=g.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,L)}for(let T=0,S=_.length;T<S;++T){let M=_[T],L=M.start,R=M.count;for(let I=L,D=L+R;I<D;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[x++]=c[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new de,rr=new hr,Ya=new Kn,Rf=new k,$a=new k,Za=new k,Ka=new k,su=new k,Ja=new k,Lf=new k,Qa=new k,Ie=class extends Oe{constructor(t=new be,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(su.fromBufferAttribute(u,t),o?Ja.addScaledVector(su,h):Ja.addScaledVector(su.sub(e),h))}e.add(Ja)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(s),rr.copy(t.ray).recast(t.near),!(Ya.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Ya,Rf)===null||rr.origin.distanceToSquared(Rf)>(t.far-t.near)**2))&&(Cf.copy(s).invert(),rr.copy(t.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=_,b=y;g<b;g+=3){let E=a.getX(g),w=a.getX(g+1),T=a.getX(g+2);r=ja(this,p,t,i,c,h,u,E,w,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=x,p=v;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),g=a.getX(m+2);r=ja(this,o,t,i,c,h,u,_,y,g),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let g=_,b=y;g<b;g+=3){let E=g,w=g+1,T=g+2;r=ja(this,p,t,i,c,h,u,E,w,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=x,p=v;m<p;m+=3){let _=m,y=m+1,g=m+2;r=ja(this,o,t,i,c,h,u,_,y,g),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Cx(n,t,e,i,r,s,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===di,a),l===null)return null;Qa.copy(a),Qa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:n}}function ja(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,$a),n.getVertexPosition(l,Za),n.getVertexPosition(c,Ka);let h=Cx(n,t,e,i,$a,Za,Ka,Lf);if(h){let u=new k;hi.getBarycoord(Lf,$a,Za,Ka,u),r&&(h.uv=hi.getInterpolatedAttribute(r,a,l,c,u,new At)),s&&(h.uv1=hi.getInterpolatedAttribute(s,a,l,c,u,new At)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};hi.getNormal($a,Za,Ka,f.normal),h.face=f,h.barycoord=u}return h}var je=class n extends be{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,i,e,t,o,s,0),x("z","y","x",1,-1,i,e,-t,o,s,1),x("x","z","y",1,1,t,i,e,r,o,2),x("x","z","y",1,-1,t,i,-e,r,o,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function x(v,m,p,_,y,g,b,E,w,T,S){let M=g/w,L=b/T,R=g/2,I=b/2,D=E/2,U=w+1,B=T+1,Y=0,H=0,rt=new k;for(let ut=0;ut<B;ut++){let it=ut*L-I;for(let gt=0;gt<U;gt++){let wt=gt*M-R;rt[v]=wt*_,rt[m]=it*y,rt[p]=D,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[p]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(gt/w),u.push(1-ut/T),Y+=1}}for(let ut=0;ut<T;ut++)for(let it=0;it<w;it++){let gt=f+it+U*ut,wt=f+it+U*(ut+1),q=f+(it+1)+U*(ut+1),St=f+(it+1)+U*ut;l.push(gt,wt,St),l.push(wt,q,St),H+=6}a.addGroup(d,H,S),d+=H,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=br(n[e]);for(let r in i)t[r]=i[r]}return t}function Rx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Vp={clone:br,merge:tn},Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xo=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new k,If=new At,Pf=new At,Ve=class extends xo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,If,Pf),e.subVectors(Pf,If)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(is*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jr=-90,ts=1,Ml=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ve(jr,ts,t,e);r.layers=this.layers,this.add(r);let s=new Ve(jr,ts,t,e);s.layers=this.layers,this.add(s);let o=new Ve(jr,ts,t,e);o.layers=this.layers,this.add(o);let a=new Ve(jr,ts,t,e);a.layers=this.layers,this.add(a);let l=new Ve(jr,ts,t,e);l.layers=this.layers,this.add(l);let c=new Ve(jr,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},yo=class extends ln{constructor(t=[],e=vr,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bl=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new yo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new je(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:_i});s.uniforms.tEquirect.value=e;let o=new Ie(r,s),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=an),new Ml(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},qe=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var vo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gi=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ds=class extends ln{constructor(t=null,e=1,i=1,r,s,o,a,l,c=gn,h=gn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=class extends Ye{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},es=new de,Df=new de,tl=[],Nf=new Zn,Dx=new de,eo=new Ie,no=new Kn,Ln=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Dx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),Nf.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),no.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),t.ray.intersectsSphere(no)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,es),Df.multiplyMatrices(i,es),eo.matrixWorld=Df,eo.raycast(t,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=s,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(r*this.count),r,this.count,sc,zn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ou=new k,Nx=new k,Fx=new re,Yn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=ou.subVectors(i,e).cross(Nx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ou),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fx.getNormalMatrix(t),r=this.coplanarPoint(ou).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new Kn,Ux=new At(.5,.5),el=new k,ps=class{constructor(t=new Yn,e=new Yn,i=new Yn,r=new Yn,s=new Yn,o=new Yn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],x=s[8],v=s[9],m=s[10],p=s[11],_=s[12],y=s[13],g=s[14],b=s[15];if(r[0].setComponents(c-o,d-h,p-x,b-_).normalize(),r[1].setComponents(c+o,d+h,p+x,b+_).normalize(),r[2].setComponents(c+a,d+u,p+v,b+y).normalize(),r[3].setComponents(c-a,d-u,p-v,b-y).normalize(),i)r[4].setComponents(l,f,m,g).normalize(),r[5].setComponents(c-l,d-f,p-m,b-g).normalize();else if(r[4].setComponents(c-l,d-f,p-m,b-g).normalize(),e===On)r[5].setComponents(c+l,d+f,p+m,b+g).normalize();else if(e===uo)r[5].setComponents(l,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=Ux.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(el.x=r.normal.x>0?t.max.x:t.min.x,el.y=r.normal.y>0?t.max.y:t.min.y,el.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ur=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sl=new k,wl=new k,Ff=new de,io=new hr,nl=new Kn,au=new k,Uf=new k,Tl=class extends Oe{constructor(t=new be,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Sl.fromBufferAttribute(e,r-1),wl.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Sl.distanceTo(wl);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(r),nl.radius+=s,t.ray.intersectsSphere(nl)===!1)return;Ff.copy(r).invert(),io.copy(t.ray).applyMatrix4(Ff);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let v=d,m=x-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),y=il(this,t,io,l,p,_,v);y&&e.push(y)}if(this.isLineLoop){let v=h.getX(x-1),m=h.getX(d),p=il(this,t,io,l,v,m,x-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let v=d,m=x-1;v<m;v+=c){let p=il(this,t,io,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=il(this,t,io,l,x-1,d,x-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function il(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Sl.fromBufferAttribute(a,r),wl.fromBufferAttribute(a,s),e.distanceSqToSegment(Sl,wl,au,Uf)>i)return;au.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(au);if(!(c<t.near||c>t.far))return{distance:c,point:Uf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Bf=new k,Of=new k,ms=class extends Tl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Bf.fromBufferAttribute(e,r),Of.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Bf.distanceTo(Of);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gs=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kf=new de,vu=new hr,rl=new Kn,sl=new k,dr=class extends Oe{constructor(t=new be,e=new gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),rl.radius+=s,t.ray.intersectsSphere(rl)===!1)return;kf.copy(r).invert(),vu.copy(t.ray).applyMatrix4(kf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=f,v=d;x<v;x++){let m=c.getX(x);sl.fromBufferAttribute(u,m),Vf(sl,m,l,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,v=d;x<v;x++)sl.fromBufferAttribute(u,x),Vf(sl,x,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Vf(n,t,e,i,r,s,o){let a=vu.distanceSqToPoint(n);if(a<e){let l=new k;vu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fr=class extends ln{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_o=class extends ln{constructor(t,e,i=Gi,r,s,o,a=gn,l=gn,c,h=os,u=1){if(h!==os&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mo=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var bo=class n extends be{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],x=0,v=[],m=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function _(){let g=new k,b=new k,E=0,w=(e-t)/i;for(let T=0;T<=s;T++){let S=[],M=T/s,L=M*(e-t)+t;for(let R=0;R<=r;R++){let I=R/r,D=I*l+a,U=Math.sin(D),B=Math.cos(D);b.x=L*U,b.y=-M*i+m,b.z=L*B,u.push(b.x,b.y,b.z),g.set(U,w,B).normalize(),f.push(g.x,g.y,g.z),d.push(I,1-M),S.push(x++)}v.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let M=v[S][T],L=v[S+1][T],R=v[S+1][T+1],I=v[S][T+1];(t>0||S!==0)&&(h.push(M,L,I),E+=3),(e>0||S!==s-1)&&(h.push(L,R,I),E+=3)}c.addGroup(p,E,0),p+=E}function y(g){let b=x,E=new At,w=new k,T=0,S=g===!0?t:e,M=g===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),x++;let L=x;for(let R=0;R<=r;R++){let D=R/r*l+a,U=Math.cos(D),B=Math.sin(D);w.x=S*B,w.y=m*M,w.z=S*U,u.push(w.x,w.y,w.z),f.push(0,M,0),E.x=U*.5+.5,E.y=B*.5*M+.5,d.push(E.x,E.y),x++}for(let R=0;R<r;R++){let I=b+R,D=L+R;g===!0?h.push(D,D+1,I):h.push(D+1,D,I),T+=3}c.addGroup(p,T,g===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var El=class n extends be{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(s.slice(),3)),this.setAttribute("uv",new he(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new k,g=new k,b=new k;for(let E=0;E<e.length;E+=3)d(e[E+0],y),d(e[E+1],g),d(e[E+2],b),l(y,g,b,_)}function l(_,y,g,b){let E=b+1,w=[];for(let T=0;T<=E;T++){w[T]=[];let S=_.clone().lerp(g,T/E),M=y.clone().lerp(g,T/E),L=E-T;for(let R=0;R<=L;R++)R===0&&T===E?w[T][R]=S:w[T][R]=S.clone().lerp(M,R/L)}for(let T=0;T<E;T++)for(let S=0;S<2*(E-T)-1;S++){let M=Math.floor(S/2);S%2===0?(f(w[T][M+1]),f(w[T+1][M]),f(w[T][M])):(f(w[T][M+1]),f(w[T+1][M+1]),f(w[T+1][M]))}}function c(_){let y=new k;for(let g=0;g<s.length;g+=3)y.x=s[g+0],y.y=s[g+1],y.z=s[g+2],y.normalize().multiplyScalar(_),s[g+0]=y.x,s[g+1]=y.y,s[g+2]=y.z}function h(){let _=new k;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let g=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(g,1-b)}x(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],g=o[_+2],b=o[_+4],E=Math.max(y,g,b),w=Math.min(y,g,b);E>.9&&w<.1&&(y<.2&&(o[_+0]+=1),g<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let g=_*3;y.x=t[g+0],y.y=t[g+1],y.z=t[g+2]}function x(){let _=new k,y=new k,g=new k,b=new k,E=new At,w=new At,T=new At;for(let S=0,M=0;S<s.length;S+=9,M+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),g.set(s[S+6],s[S+7],s[S+8]),E.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),b.copy(_).add(y).add(g).divideScalar(3);let L=m(b);v(E,M+0,_,L),v(w,M+2,y,L),v(T,M+4,g,L)}}function v(_,y,g,b){b<0&&_.x===1&&(o[y]=_.x-1),g.x===0&&g.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ol=new k,al=new k,lu=new k,ll=new hi,xs=class extends be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(is*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:v,b:m,c:p}=ll;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ll.getNormal(lu),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,g=u[_],b=u[y],E=ll[h[_]],w=ll[h[y]],T=`${g}_${b}`,S=`${b}_${g}`;S in f&&f[S]?(lu.dot(f[S].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(w.x,w.y,w.z)),f[S]=null):T in f||(f[T]={index0:c[_],index1:c[y],normal:lu.clone()})}}for(let x in f)if(f[x]){let{index0:v,index1:m}=f[x];ol.fromBufferAttribute(a,v),al.fromBufferAttribute(a,m),d.push(ol.x,ol.y,ol.z),d.push(al.x,al.y,al.z)}this.setAttribute("position",new he(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new At:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,r=[],s=[],o=[],a=new k,l=new de;for(let d=0;d<=t;d++){let x=d/t;r[d]=this.getTangentAt(x,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ce(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(ce(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ys=class extends Mn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends ys{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var cl=new k,cu=new qu,hu=new qu,uu=new qu,pr=class extends Mn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new k){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(cl.subVectors(r[0],r[1]).add(r[0]),c=cl);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(cl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=cl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),cu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,v,m),hu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,v,m),uu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),hu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),uu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(cu.calc(l),hu.calc(l),uu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new k().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function Bx(n,t){let e=1-n;return e*e*t}function Ox(n,t){return 2*(1-n)*n*t}function kx(n,t){return n*n*t}function ao(n,t,e,i){return Bx(n,t)+Ox(n,e)+kx(n,i)}function Vx(n,t){let e=1-n;return e*e*e*t}function zx(n,t){let e=1-n;return 3*e*e*n*t}function Hx(n,t){return 3*(1-n)*n*n*t}function Gx(n,t){return n*n*n*t}function lo(n,t,e,i,r){return Vx(n,t)+zx(n,e)+Hx(n,i)+Gx(n,r)}var So=class extends Mn{constructor(t=new At,e=new At,i=new At,r=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new At){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(lo(t,r.x,s.x,o.x,a.x),lo(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends Mn{constructor(t=new k,e=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new k){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(lo(t,r.x,s.x,o.x,a.x),lo(t,r.y,s.y,o.y,a.y),lo(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends Mn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Mn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Mn{constructor(t=new At,e=new At,i=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new At){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ao(t,r.x,s.x,o.x),ao(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Mn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ao(t,r.x,s.x,o.x),ao(t,r.y,s.y,o.y),ao(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(zf(a,l.x,c.x,h.x,u.x),zf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new At().fromArray(r))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:pr,CubicBezierCurve:So,CubicBezierCurve3:Cl,EllipseCurve:ys,LineCurve:wo,LineCurve3:Rl,QuadraticBezierCurve:To,QuadraticBezierCurve3:Eo,SplineCurve:Ao}),Il=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Ll[r.type]().fromJSON(r))}return this}},Co=class extends Il{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wo(this.currentPoint.clone(),new At(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new To(this.currentPoint.clone(),new At(t,e),new At(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new So(this.currentPoint.clone(),new At(t,e),new At(i,r),new At(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ao(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new ys(t,e,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vs=class extends Co{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Co().fromJSON(r))}return this}};function Wx(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=zp(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Zx(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){let d=n[f],x=n[f+1];d<a&&(a=d),x<l&&(l=x),d>h&&(h=d),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ro(s,o,e,a,l,c,0),o}function zp(n,t,e,i,r){let s;if(r===oy(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Hf(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Hf(o/i|0,n[o],n[o+1],s);return s&&_s(s,s.next)&&(Io(s),s=s.next),s}function mr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_s(e,e.next)||Le(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ro(n,t,e,i,r,s,o){if(!n)return;!o&&s&&ty(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?qx(n,i,r,s):Xx(n)){t.push(l.i,n.i,c.i),Io(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Yx(mr(n),t),Ro(n,t,e,i,r,s,2)):o===2&&$x(n,t,e,i,r,s):Ro(mr(n),t,e,i,r,s,1);break}}}function Xx(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&so(r,a,s,l,o,c,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function qx(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Le(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),x=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=_u(d,x,t,e,i),_=_u(v,m,t,e,i),y=n.prevZ,g=n.nextZ;for(;y&&y.z>=p&&g&&g.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=x&&y.y<=m&&y!==r&&y!==o&&so(a,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=d&&g.x<=v&&g.y>=x&&g.y<=m&&g!==r&&g!==o&&so(a,h,l,u,c,f,g.x,g.y)&&Le(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=x&&y.y<=m&&y!==r&&y!==o&&so(a,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=_;){if(g.x>=d&&g.x<=v&&g.y>=x&&g.y<=m&&g!==r&&g!==o&&so(a,h,l,u,c,f,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Yx(n,t){let e=n;do{let i=e.prev,r=e.next.next;!_s(i,r)&&Gp(i,e,e.next,r)&&Lo(i,r)&&Lo(r,i)&&(t.push(i.i,e.i,r.i),Io(e),Io(e.next),e=n=r),e=e.next}while(e!==n);return mr(e)}function $x(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iy(o,a)){let l=Wp(o,a);o=mr(o,o.next),l=mr(l,l.next),Ro(o,t,e,i,r,s,0),Ro(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Zx(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=zp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(ny(c))}r.sort(Kx);for(let s=0;s<r.length;s++)e=Jx(r[s],e);return e}function Kx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Jx(n,t){let e=Qx(n,t);if(!e)return t;let i=Wp(e,n);return mr(i,i.next),mr(e,e.next)}function Qx(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(_s(n,e))return e;do{if(_s(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Hp(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let u=Math.abs(r-e.y)/(i-e.x);Lo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&jx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function jx(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function ty(n,t,e,i){let r=n;do r.z===0&&(r.z=_u(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ey(r)}function ey(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function _u(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ny(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Hp(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function so(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Hp(n,t,e,i,r,s,o,a)}function iy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ry(n,t)&&(Lo(n,t)&&Lo(t,n)&&sy(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||_s(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _s(n,t){return n.x===t.x&&n.y===t.y}function Gp(n,t,e,i){let r=ul(Le(n,t,e)),s=ul(Le(n,t,i)),o=ul(Le(e,i,n)),a=ul(Le(e,i,t));return!!(r!==s&&o!==a||r===0&&hl(n,e,t)||s===0&&hl(n,i,t)||o===0&&hl(e,n,i)||a===0&&hl(e,t,i))}function hl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ul(n){return n>0?1:n<0?-1:0}function ry(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Gp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lo(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function sy(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wp(n,t){let e=Mu(n.i,n.x,n.y),i=Mu(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Hf(n,t,e,i){let r=Mu(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oy(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var bu=class{static triangulate(t,e,i=2){return Wx(t,e,i)}},ar=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Gf(t),Wf(i,t);let o=t.length;e.forEach(Gf);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Wf(i,e[l]);let a=bu.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Gf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Wf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Po=class n extends be{constructor(t=new vs([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ay,y,g=!1,b,E,w,T;p&&(y=p.getSpacedPoints(h),g=!0,f=!1,b=p.computeFrenetFrames(h,!1),E=new k,w=new k,T=new k),f||(m=0,d=0,x=0,v=0);let S=a.extractPoints(c),M=S.shape,L=S.holes;if(!ar.isClockWise(M)){M=M.reverse();for(let et=0,st=L.length;et<st;et++){let ot=L[et];ar.isClockWise(ot)&&(L[et]=ot.reverse())}}function I(et){let ot=10000000000000001e-36,J=et[0];for(let ft=1;ft<=et.length;ft++){let dt=ft%et.length,_t=et[dt],qt=_t.x-J.x,Wt=_t.y-J.y,F=qt*qt+Wt*Wt,C=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(J.x),Math.abs(J.y)),$=ot*C*C;if(F<=$){et.splice(dt,1),ft--;continue}J=_t}}I(M),L.forEach(I);let D=L.length,U=M;for(let et=0;et<D;et++){let st=L[et];M=M.concat(st)}function B(et,st,ot){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(st,ot)}let Y=M.length;function H(et,st,ot){let J,ft,dt,_t=et.x-st.x,qt=et.y-st.y,Wt=ot.x-et.x,F=ot.y-et.y,C=_t*_t+qt*qt,$=_t*F-qt*Wt;if(Math.abs($)>Number.EPSILON){let at=Math.sqrt(C),mt=Math.sqrt(Wt*Wt+F*F),ct=st.x-qt/at,Ht=st.y+_t/at,Tt=ot.x-F/mt,Nt=ot.y+Wt/mt,kt=((Tt-ct)*F-(Nt-Ht)*Wt)/(_t*F-qt*Wt);J=ct+_t*kt-et.x,ft=Ht+qt*kt-et.y;let Mt=J*J+ft*ft;if(Mt<=2)return new At(J,ft);dt=Math.sqrt(Mt/2)}else{let at=!1;_t>Number.EPSILON?Wt>Number.EPSILON&&(at=!0):_t<-Number.EPSILON?Wt<-Number.EPSILON&&(at=!0):Math.sign(qt)===Math.sign(F)&&(at=!0),at?(J=-qt,ft=_t,dt=Math.sqrt(C)):(J=_t,ft=qt,dt=Math.sqrt(C/2))}return new At(J/dt,ft/dt)}let rt=[];for(let et=0,st=U.length,ot=st-1,J=et+1;et<st;et++,ot++,J++)ot===st&&(ot=0),J===st&&(J=0),rt[et]=H(U[et],U[ot],U[J]);let ut=[],it,gt=rt.concat();for(let et=0,st=D;et<st;et++){let ot=L[et];it=[];for(let J=0,ft=ot.length,dt=ft-1,_t=J+1;J<ft;J++,dt++,_t++)dt===ft&&(dt=0),_t===ft&&(_t=0),it[J]=H(ot[J],ot[dt],ot[_t]);ut.push(it),gt=gt.concat(it)}let wt;if(m===0)wt=ar.triangulateShape(U,L);else{let et=[],st=[];for(let ot=0;ot<m;ot++){let J=ot/m,ft=d*Math.cos(J*Math.PI/2),dt=x*Math.sin(J*Math.PI/2)+v;for(let _t=0,qt=U.length;_t<qt;_t++){let Wt=B(U[_t],rt[_t],dt);ht(Wt.x,Wt.y,-ft),J===0&&et.push(Wt)}for(let _t=0,qt=D;_t<qt;_t++){let Wt=L[_t];it=ut[_t];let F=[];for(let C=0,$=Wt.length;C<$;C++){let at=B(Wt[C],it[C],dt);ht(at.x,at.y,-ft),J===0&&F.push(at)}J===0&&st.push(F)}}wt=ar.triangulateShape(et,st)}let q=wt.length,St=x+v;for(let et=0;et<Y;et++){let st=f?B(M[et],gt[et],St):M[et];g?(w.copy(b.normals[0]).multiplyScalar(st.x),E.copy(b.binormals[0]).multiplyScalar(st.y),T.copy(y[0]).add(w).add(E),ht(T.x,T.y,T.z)):ht(st.x,st.y,0)}for(let et=1;et<=h;et++)for(let st=0;st<Y;st++){let ot=f?B(M[st],gt[st],St):M[st];g?(w.copy(b.normals[et]).multiplyScalar(ot.x),E.copy(b.binormals[et]).multiplyScalar(ot.y),T.copy(y[et]).add(w).add(E),ht(T.x,T.y,T.z)):ht(ot.x,ot.y,u/h*et)}for(let et=m-1;et>=0;et--){let st=et/m,ot=d*Math.cos(st*Math.PI/2),J=x*Math.sin(st*Math.PI/2)+v;for(let ft=0,dt=U.length;ft<dt;ft++){let _t=B(U[ft],rt[ft],J);ht(_t.x,_t.y,u+ot)}for(let ft=0,dt=L.length;ft<dt;ft++){let _t=L[ft];it=ut[ft];for(let qt=0,Wt=_t.length;qt<Wt;qt++){let F=B(_t[qt],it[qt],J);g?ht(F.x,F.y+y[h-1].y,y[h-1].x+ot):ht(F.x,F.y,u+ot)}}}j(),lt();function j(){let et=r.length/3;if(f){let st=0,ot=Y*st;for(let J=0;J<q;J++){let ft=wt[J];nt(ft[2]+ot,ft[1]+ot,ft[0]+ot)}st=h+m*2,ot=Y*st;for(let J=0;J<q;J++){let ft=wt[J];nt(ft[0]+ot,ft[1]+ot,ft[2]+ot)}}else{for(let st=0;st<q;st++){let ot=wt[st];nt(ot[2],ot[1],ot[0])}for(let st=0;st<q;st++){let ot=wt[st];nt(ot[0]+Y*h,ot[1]+Y*h,ot[2]+Y*h)}}i.addGroup(et,r.length/3-et,0)}function lt(){let et=r.length/3,st=0;pt(U,st),st+=U.length;for(let ot=0,J=L.length;ot<J;ot++){let ft=L[ot];pt(ft,st),st+=ft.length}i.addGroup(et,r.length/3-et,1)}function pt(et,st){let ot=et.length;for(;--ot>=0;){let J=ot,ft=ot-1;ft<0&&(ft=et.length-1);for(let dt=0,_t=h+m*2;dt<_t;dt++){let qt=Y*dt,Wt=Y*(dt+1),F=st+J+qt,C=st+ft+qt,$=st+ft+Wt,at=st+J+Wt;yt(F,C,$,at)}}}function ht(et,st,ot){l.push(et),l.push(st),l.push(ot)}function nt(et,st,ot){Rt(et),Rt(st),Rt(ot);let J=r.length/3,ft=_.generateTopUV(i,r,J-3,J-2,J-1);O(ft[0]),O(ft[1]),O(ft[2])}function yt(et,st,ot,J){Rt(et),Rt(st),Rt(J),Rt(st),Rt(ot),Rt(J);let ft=r.length/3,dt=_.generateSideWallUV(i,r,ft-6,ft-3,ft-2,ft-1);O(dt[0]),O(dt[1]),O(dt[3]),O(dt[1]),O(dt[2]),O(dt[3])}function Rt(et){r.push(l[et*3+0]),r.push(l[et*3+1]),r.push(l[et*3+2])}function O(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ly(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ll[r.type]().fromJSON(r)),new n(i,t.options)}},ay={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new At(s,o),new At(a,l),new At(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],x=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new At(o,1-l),new At(c,1-u),new At(f,1-x),new At(v,1-p)]:[new At(a,1-l),new At(h,1-u),new At(d,1-x),new At(m,1-p)]}};function ly(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Do=class n extends El{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Jn=class n extends be{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<c;y++){let g=y*u-s;x.push(g,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,g=_+c*(p+1),b=_+1+c*(p+1),E=_+1+c*p;d.push(y,g,E),d.push(g,b,E)}this.setIndex(d),this.setAttribute("position",new he(x,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},gr=class n extends be{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/r,d=new k,x=new At;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let p=s+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let v=0;v<r;v++){let m=v*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,g=_+i+1,b=_+i+2,E=_+1;a.push(y,g,E),a.push(g,b,E)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ms=class n extends be{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,d=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,g=0;p===0&&o===0?g=.5/e:p===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let E=b/e;u.x=-t*Math.cos(r+E*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(r+E*s)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+g,1-y),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let y=h[p][_+1],g=h[p][_],b=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&d.push(y,g,E),(p!==i-1||l<Math.PI)&&d.push(g,b,E)}this.setIndex(d),this.setAttribute("position",new he(x,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var No=class n extends be{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=i;d++)for(let x=0;x<=r;x++){let v=x/r*s,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=r;x++){let v=(r+1)*d+x-1,m=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,_=(r+1)*d+x;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var bs=class n extends be{constructor(t=new Eo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new At,h=new k,u=[],f=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function v(){for(let y=0;y<e;y++)m(y);m(s===!1?e:0),_(),p()}function m(y){h=t.getPointAt(y/e,h);let g=o.normals[y],b=o.binormals[y];for(let E=0;E<=r;E++){let w=E/r*Math.PI*2,T=Math.sin(w),S=-Math.cos(w);l.x=S*g.x+T*b.x,l.y=S*g.y+T*b.y,l.z=S*g.z+T*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let g=1;g<=r;g++){let b=(r+1)*(y-1)+(g-1),E=(r+1)*y+(g-1),w=(r+1)*y+g,T=(r+1)*(y-1)+g;x.push(b,E,T),x.push(E,w,T)}}function _(){for(let y=0;y<=e;y++)for(let g=0;g<=r;g++)c.x=y/e,c.y=g/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ll[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xi=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ss=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pl=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends xr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case mu:s=t,a=2*e-i;break;case gu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mu:o=t,l=2*i-e;break;case gu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-e)/(r-e),v=x*x,m=v*x,p=-f*m+2*f*v-f*x,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,y=(-1-d)*m+(1.5+d)*v+.5*x,g=d*m-d*v;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+_*o[c+b]+y*o[l+b]+g*o[u+b];return s}},Fl=class extends xr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Ul=class extends xr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dl(e,this.TimeBufferType),this.values=dl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:dl(t.times,Array),values:dl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&cy(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===fl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let x=0;x!==i;++x){let v=e[u+x];if(v!==e[f+x]||v!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=xl;var Vi=class extends bn{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=co;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends bn{constructor(t,e,i,r){super(t,e,i,r)}};Bl.prototype.ValueTypeName="color";var Ol=class extends bn{constructor(t,e,i,r){super(t,e,i,r)}};Ol.prototype.ValueTypeName="number";var kl=class extends xr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)mi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Fo=class extends bn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends bn{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=co;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends bn{constructor(t,e,i,r){super(t,e,i,r)}};Vl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xp=new zl,Hl=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yi=class extends ws{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},du=new de,Xf=new k,qf=new k,Gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yf=new de,ro=new k,fu=new k,Su=class extends Gl{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ro.setFromMatrixPosition(t.matrixWorld),i.position.copy(ro),fu.copy(i.position),fu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(fu),i.updateMatrixWorld(),r.makeTranslation(-ro.x,-ro.y,-ro.z),Yf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,i.coordinateSystem,i.reversedDepth)}},Uo=class extends ws{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yr=class extends xo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends Gl{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new wu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wl=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yu="\\[\\]\\.:\\/",hy=new RegExp("["+Yu+"]","g"),$u="[^"+Yu+"]",uy="[^"+Yu.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",$u),fy=/(WCOD+)?/.source.replace("WCOD",uy),py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),my=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),gy=new RegExp("^"+dy+fy+py+my+"$"),xy=["material","materials","bones","map"],Tu=class{constructor(t,e,i){let r=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(t){let e=gy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);xy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Tu;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cw=new Float32Array(1);var $f=new de,Bo=class{constructor(t,e,i=0,r=1/0){this.ray=new hr(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(t,e=!0,i=[]){return Eu(t,this,i,e),i.sort(Zf),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Eu(t[r],this,i,e);return i.sort(Zf),i}};function Zf(n,t){return n.distance-t.distance}function Eu(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Eu(s[o],t,e,!0)}}var Oo=class extends ms{constructor(t=10,e=10,i=4473924,r=8947848){i=new ee(i),r=new ee(r);let s=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,x=-a;f<=e;f++,x+=o){l.push(-a,0,x,a,0,x),l.push(x,0,-a,x,0,a);let v=f===s?i:r;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new be;h.setAttribute("position",new he(l,3)),h.setAttribute("color",new he(c,3));let u=new ur({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function Zu(n,t,e,i){let r=yy(i);switch(e){case Bu:return n*t;case sc:return n*t/r.components*r.byteLength;case oc:return n*t/r.components*r.byteLength;case ku:return n*t*2/r.components*r.byteLength;case ac:return n*t*2/r.components*r.byteLength;case Ou:return n*t*3/r.components*r.byteLength;case In:return n*t*4/r.components*r.byteLength;case lc:return n*t*4/r.components*r.byteLength;case zo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(n,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(t,8)/2;case fc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yy(n){switch(n){case Vn:case Du:return{byteLength:1,components:1};case Es:case Nu:case As:return{byteLength:2,components:1};case ic:case rc:return{byteLength:2,components:4};case Gi:case nc:case zn:return{byteLength:4,components:1};case Fu:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mm(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ty(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],v=u[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ey=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ay=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Py=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ny=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,By=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Oy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ky=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$y=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ky=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_v=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$v=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,e1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,m1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,P1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,W1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,q1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Y1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,K1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,i_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:Ey,alphahash_pars_fragment:Ay,alphamap_fragment:Cy,alphamap_pars_fragment:Ry,alphatest_fragment:Ly,alphatest_pars_fragment:Iy,aomap_fragment:Py,aomap_pars_fragment:Dy,batching_pars_vertex:Ny,batching_vertex:Fy,begin_vertex:Uy,beginnormal_vertex:By,bsdfs:Oy,iridescence_fragment:ky,bumpmap_pars_fragment:Vy,clipping_planes_fragment:zy,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:Gy,clipping_planes_vertex:Wy,color_fragment:Xy,color_pars_fragment:qy,color_pars_vertex:Yy,color_vertex:$y,common:Zy,cube_uv_reflection_fragment:Ky,defaultnormal_vertex:Jy,displacementmap_pars_vertex:Qy,displacementmap_vertex:jy,emissivemap_fragment:tv,emissivemap_pars_fragment:ev,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:rv,envmap_common_pars_fragment:sv,envmap_pars_fragment:ov,envmap_pars_vertex:av,envmap_physical_pars_fragment:yv,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:hv,fog_fragment:uv,fog_pars_fragment:dv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:xv,lights_toon_fragment:vv,lights_toon_pars_fragment:_v,lights_phong_fragment:Mv,lights_phong_pars_fragment:bv,lights_physical_fragment:Sv,lights_physical_pars_fragment:wv,lights_fragment_begin:Tv,lights_fragment_maps:Ev,lights_fragment_end:Av,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Lv,logdepthbuf_vertex:Iv,map_fragment:Pv,map_pars_fragment:Dv,map_particle_fragment:Nv,map_particle_pars_fragment:Fv,metalnessmap_fragment:Uv,metalnessmap_pars_fragment:Bv,morphinstance_vertex:Ov,morphcolor_vertex:kv,morphnormal_vertex:Vv,morphtarget_pars_vertex:zv,morphtarget_vertex:Hv,normal_fragment_begin:Gv,normal_fragment_maps:Wv,normal_pars_fragment:Xv,normal_pars_vertex:qv,normal_vertex:Yv,normalmap_pars_fragment:$v,clearcoat_normal_fragment_begin:Zv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Jv,iridescence_pars_fragment:Qv,opaque_fragment:jv,packing:t1,premultiplied_alpha_fragment:e1,project_vertex:n1,dithering_fragment:i1,dithering_pars_fragment:r1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:o1,shadowmap_pars_fragment:a1,shadowmap_pars_vertex:l1,shadowmap_vertex:c1,shadowmask_pars_fragment:h1,skinbase_vertex:u1,skinning_pars_vertex:d1,skinning_vertex:f1,skinnormal_vertex:p1,specularmap_fragment:m1,specularmap_pars_fragment:g1,tonemapping_fragment:x1,tonemapping_pars_fragment:y1,transmission_fragment:v1,transmission_pars_fragment:_1,uv_pars_fragment:M1,uv_pars_vertex:b1,uv_vertex:S1,worldpos_vertex:w1,background_vert:T1,background_frag:E1,backgroundCube_vert:A1,backgroundCube_frag:C1,cube_vert:R1,cube_frag:L1,depth_vert:I1,depth_frag:P1,distanceRGBA_vert:D1,distanceRGBA_frag:N1,equirect_vert:F1,equirect_frag:U1,linedashed_vert:B1,linedashed_frag:O1,meshbasic_vert:k1,meshbasic_frag:V1,meshlambert_vert:z1,meshlambert_frag:H1,meshmatcap_vert:G1,meshmatcap_frag:W1,meshnormal_vert:X1,meshnormal_frag:q1,meshphong_vert:Y1,meshphong_frag:$1,meshphysical_vert:Z1,meshphysical_frag:K1,meshtoon_vert:J1,meshtoon_frag:Q1,points_vert:j1,points_frag:t_,shadow_vert:e_,shadow_frag:n_,sprite_vert:i_,sprite_frag:r_},It={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ti={basic:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ee(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:tn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:tn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ee(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:tn([It.points,It.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:tn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:tn([It.common,It.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:tn([It.sprite,It.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:tn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:tn([It.lights,It.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ti.physical={uniforms:tn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Oc={r:0,b:0,g:0},Sr=new Rn,s_=new de;function o_(n,t,e,i,r,s,o){let a=new ee(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function x(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?e:t).get(g)),g}function v(y){let g=!1,b=x(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),g=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,g){let b=x(g);b&&(b.isCubeTexture||b.mapping===ko)?(h===void 0&&(h=new Ie(new je(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:br(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Sr.copy(g.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(Sr)),h.material.toneMapped=ge.getTransfer(b.colorSpace)!==Me,(u!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ie(new Jn(2,2),new cn({name:"BackgroundMaterial",uniforms:br(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ge.getTransfer(b.colorSpace)!==Me,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,g){y.getRGB(Oc,Xu(n)),i.buffers.color.setClear(Oc.r,Oc.g,Oc.b,g,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),l=g,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:_}}function a_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(M,L,R,I,D){let U=!1,B=u(I,R,L);s!==B&&(s=B,c(s.object)),U=d(M,I,R,D),U&&x(M,I,R,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,g(M,L,R,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,L,R){let I=R.wireframe===!0,D=i[M.id];D===void 0&&(D={},i[M.id]=D);let U=D[L.id];U===void 0&&(U={},D[L.id]=U);let B=U[I];return B===void 0&&(B=f(l()),U[I]=B),B}function f(M){let L=[],R=[],I=[];for(let D=0;D<e;D++)L[D]=0,R[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,L,R,I){let D=s.attributes,U=L.attributes,B=0,Y=R.getAttributes();for(let H in Y)if(Y[H].location>=0){let ut=D[H],it=U[H];if(it===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),ut===void 0||ut.attribute!==it||it&&ut.data!==it.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function x(M,L,R,I){let D={},U=L.attributes,B=0,Y=R.getAttributes();for(let H in Y)if(Y[H].location>=0){let ut=U[H];ut===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));let it={};it.attribute=ut,ut&&ut.data&&(it.data=ut.data),D[H]=it,B++}s.attributes=D,s.attributesNum=B,s.index=I}function v(){let M=s.newAttributes;for(let L=0,R=M.length;L<R;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let R=s.newAttributes,I=s.enabledAttributes,D=s.attributeDivisors;R[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),D[M]!==L&&(n.vertexAttribDivisor(M,L),D[M]=L)}function _(){let M=s.newAttributes,L=s.enabledAttributes;for(let R=0,I=L.length;R<I;R++)L[R]!==M[R]&&(n.disableVertexAttribArray(R),L[R]=0)}function y(M,L,R,I,D,U,B){B===!0?n.vertexAttribIPointer(M,L,R,D,U):n.vertexAttribPointer(M,L,R,I,D,U)}function g(M,L,R,I){v();let D=I.attributes,U=R.getAttributes(),B=L.defaultAttributeValues;for(let Y in U){let H=U[Y];if(H.location>=0){let rt=D[Y];if(rt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let ut=rt.normalized,it=rt.itemSize,gt=t.get(rt);if(gt===void 0)continue;let wt=gt.buffer,q=gt.type,St=gt.bytesPerElement,j=q===n.INT||q===n.UNSIGNED_INT||rt.gpuType===nc;if(rt.isInterleavedBufferAttribute){let lt=rt.data,pt=lt.stride,ht=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let nt=0;nt<H.locationSize;nt++)p(H.location+nt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let nt=0;nt<H.locationSize;nt++)m(H.location+nt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let nt=0;nt<H.locationSize;nt++)y(H.location+nt,it/H.locationSize,q,ut,pt*St,(ht+it/H.locationSize*nt)*St,j)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let lt=0;lt<H.locationSize;lt++)y(H.location+lt,it/H.locationSize,q,ut,it*St,it/H.locationSize*lt*St,j)}}else if(B!==void 0){let ut=B[Y];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(H.location,ut);break;case 3:n.vertexAttrib3fv(H.location,ut);break;case 4:n.vertexAttrib4fv(H.location,ut);break;default:n.vertexAttrib1fv(H.location,ut)}}}}_()}function b(){T();for(let M in i){let L=i[M];for(let R in L){let I=L[R];for(let D in I)h(I[D].object),delete I[D];delete L[R]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let R in L){let I=L[R];for(let D in I)h(I[D].object),delete I[D];delete L[R]}delete i[M.id]}function w(M){for(let L in i){let R=i[L];if(R[M.id]===void 0)continue;let I=R[M.id];for(let D in I)h(I[D].object),delete I[D];delete R[M.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function l_(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];e.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function c_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==In&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Vn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!T)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:b,maxSamples:E}}function h_(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Yn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,y=_*4,g=p.clippingState||null;l.value=g,g=h(x,f,y,d);for(let b=0;b!==y;++b)g[b]=e[b];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let p=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,g=d;y!==v;++y,g+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,g),m[g+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function u_(n){let t=new WeakMap;function e(o,a){return a===jl?o.mapping=vr:a===tc&&(o.mapping=_r),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===jl||a===tc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Is=4,qp=[.125,.215,.35,.446,.526,.582],Er=20,Ku=new yr,Yp=new ee,Ju=null,Qu=0,ju=0,td=!1,Tr=(1+Math.sqrt(5))/2,Ls=1/Tr,$p=[new k(-Tr,Ls,0),new k(Tr,Ls,0),new k(-Ls,0,Tr),new k(Ls,0,Tr),new k(0,Tr,-Ls),new k(0,Tr,Ls),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],d_=new k,zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=d_}=s;Ju=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ju,Qu,ju),this._renderer.xr.enabled=td,t.scissorTest=!1,kc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ju=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:As,format:In,colorSpace:cr,depthBuffer:!1},r=Zp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f_(s)),this._blurMaterial=p_(s,t,e)}return r}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Ku)}_sceneToCubeUV(t,e,i,r,s){let l=new Ve(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yp),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new _n({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new Ie(new je,v),p=!1,_=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,p=!0):(v.color.copy(Yp),p=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):g===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let b=this._cubeSize;kc(r,g*b,y>2?b:0,b,b),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===vr||t.mapping===_r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;kc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ku)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$p[(r-s-1)%$p.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Er-1),v=s/x,m=isFinite(s)?1+Math.floor(h*v):Er;m>Er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let p=[],_=0;for(let w=0;w<Er;++w){let T=w/v,S=Math.exp(-T*T/2);p.push(S),w===0?_+=S:w<m&&(_+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-i;let g=this._sizeLods[r],b=3*g*(r>y-Is?r-y+Is:0),E=4*(this._cubeSize-g);kc(e,b,E,3*g,2*g),l.setRenderTarget(e),l.render(u,Ku)}};function f_(n){let t=[],e=[],i=[],r=n,s=n-Is+1+qp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Is?l=qp[o-n+Is-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,v=3,m=2,p=1,_=new Float32Array(v*x*d),y=new Float32Array(m*x*d),g=new Float32Array(p*x*d);for(let E=0;E<d;E++){let w=E%3*2/3-1,T=E>2?0:-1,S=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];_.set(S,v*x*E),y.set(f,m*x*E);let M=[E,E,E,E,E,E];g.set(M,p*x*E)}let b=new be;b.setAttribute("position",new Ye(_,v)),b.setAttribute("uv",new Ye(y,m)),b.setAttribute("faceIndex",new Ye(g,p)),t.push(b),r>Is&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zp(n,t,e){let i=new $n(n,t,e);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kc(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function p_(n,t,e){let i=new Float32Array(Er),r=new k(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Kp(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Jp(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function hd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===jl||l===tc,h=l===vr||l===_r;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new zc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new zc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function g_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function x_(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,x=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,g=_.length;y<g;y+=3){let b=_[y+0],E=_[y+1],w=_[y+2];f.push(b,E,E,w,w,b)}}else if(x!==void 0){let _=x.array;v=x.version;for(let y=0,g=_.length/3-1;y<g;y+=3){let b=y+0,E=y+1,w=y+2;f.push(b,E,E,w,w,b)}}else return;let m=new(Wu(f)?go:mo)(f,1);m.version=v;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function y_(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,s,f*o,x),e.update(d,i,x))}function h(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function u(f,d,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,x);let p=0;for(let _=0;_<x;_++)p+=d[_]*v[_];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function v_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function __(n,t,e){let i=new WeakMap,r=new _e;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let g=a.attributes.position.count*y,b=1;g>t.maxTextureSize&&(b=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let E=new Float32Array(g*b*4*u),w=new po(E,g,b,u);w.type=zn,w.needsUpdate=!0;let T=y*4;for(let M=0;M<u;M++){let L=m[M],R=p[M],I=_[M],D=g*b*4*M;for(let U=0;U<L.count;U++){let B=U*T;d===!0&&(r.fromBufferAttribute(L,U),E[D+B+0]=r.x,E[D+B+1]=r.y,E[D+B+2]=r.z,E[D+B+3]=0),x===!0&&(r.fromBufferAttribute(R,U),E[D+B+4]=r.x,E[D+B+5]=r.y,E[D+B+6]=r.z,E[D+B+7]=0),v===!0&&(r.fromBufferAttribute(I,U),E[D+B+8]=r.x,E[D+B+9]=r.y,E[D+B+10]=r.z,E[D+B+11]=I.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new At(g,b)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function M_(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var gm=new ln,Qp=new _o(1,1),xm=new po,ym=new _l,vm=new yo,jp=[],tm=[],em=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function Ds(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=jp[r];if(s===void 0&&(s=new Float32Array(r),jp[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Hc(n,t){let e=tm[t];e===void 0&&(e=new Int32Array(t),tm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function b_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function E_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;im.set(i),n.uniformMatrix2fv(this.addr,!1,im),He(e,i)}}function A_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;nm.set(i),n.uniformMatrix3fv(this.addr,!1,nm),He(e,i)}}function C_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;em.set(i),n.uniformMatrix4fv(this.addr,!1,em),He(e,i)}}function R_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function D_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function B_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=Vu,s=Qp):s=gm,e.setTexture2D(t||s,r)}function O_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||ym,r)}function k_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||vm,r)}function V_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||xm,r)}function z_(n){switch(n){case 5126:return b_;case 35664:return S_;case 35665:return w_;case 35666:return T_;case 35674:return E_;case 35675:return A_;case 35676:return C_;case 5124:case 35670:return R_;case 35667:case 35671:return L_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return D_;case 36294:return N_;case 36295:return F_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return V_}}function H_(n,t){n.uniform1fv(this.addr,t)}function G_(n,t){let e=Ds(t,this.size,2);n.uniform2fv(this.addr,e)}function W_(n,t){let e=Ds(t,this.size,3);n.uniform3fv(this.addr,e)}function X_(n,t){let e=Ds(t,this.size,4);n.uniform4fv(this.addr,e)}function q_(n,t){let e=Ds(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Y_(n,t){let e=Ds(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $_(n,t){let e=Ds(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z_(n,t){n.uniform1iv(this.addr,t)}function K_(n,t){n.uniform2iv(this.addr,t)}function J_(n,t){n.uniform3iv(this.addr,t)}function Q_(n,t){n.uniform4iv(this.addr,t)}function j_(n,t){n.uniform1uiv(this.addr,t)}function tM(n,t){n.uniform2uiv(this.addr,t)}function eM(n,t){n.uniform3uiv(this.addr,t)}function nM(n,t){n.uniform4uiv(this.addr,t)}function iM(n,t,e){let i=this.cache,r=t.length,s=Hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||gm,s[o])}function rM(n,t,e){let i=this.cache,r=t.length,s=Hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ym,s[o])}function sM(n,t,e){let i=this.cache,r=t.length,s=Hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||vm,s[o])}function oM(n,t,e){let i=this.cache,r=t.length,s=Hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||xm,s[o])}function aM(n){switch(n){case 5126:return H_;case 35664:return G_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return $_;case 5124:case 35670:return Z_;case 35667:case 35671:return K_;case 35668:case 35672:return J_;case 35669:case 35673:return Q_;case 5125:return j_;case 36294:return tM;case 36295:return eM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return oM}}var nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=z_(e.type)}},id=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aM(e.type)}},rd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},ed=/(\w+)(\])?(\[|\.)?/g;function rm(n,t){n.seq.push(t),n.map[t.id]=t}function lM(n,t,e){let i=n.name,r=i.length;for(ed.lastIndex=0;;){let s=ed.exec(i),o=ed.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){rm(e,c===void 0?new nd(a,n,t):new id(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new rd(a),rm(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);lM(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function sm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cM=37297,hM=0;function uM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var om=new re;function dM(n){ge._getMatrix(om,ge.workingColorSpace,n);let t=`mat3( ${om.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function am(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+uM(n.getShaderSource(t),a)}else return s}function fM(n,t){let e=dM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pM(n,t){let e;switch(t){case vp:e="Linear";break;case _p:e="Reinhard";break;case Mp:e="Cineon";break;case bp:e="ACESFilmic";break;case wp:e="AgX";break;case Tp:e="Neutral";break;case Sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new k;function mM(){ge.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function xM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qo(n){return n!==""}function lm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(n){return n.replace(vM,MM)}var _M=new Map;function MM(n,t){let e=oe[t];if(e===void 0){let i=_M.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sd(e)}var bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(n){return n.replace(bM,SM)}function SM(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function um(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function TM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vr:case _r:t="ENVMAP_TYPE_CUBE";break;case ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function EM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function AM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case xp:t="ENVMAP_BLENDING_MIX";break;case yp:t="ENVMAP_BLENDING_ADD";break}return t}function CM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function RM(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wM(e),c=TM(e),h=EM(e),u=AM(e),f=CM(e),d=gM(e),x=xM(s),v=r.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Mi?pM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,fM("linearToOutputTexel",e.outputColorSpace),mM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=sd(o),o=lm(o,e),o=cm(o,e),a=sd(a),a=lm(a,e),a=cm(a,e),o=hm(o),a=hm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,g=_+p+a,b=sm(r,r.VERTEX_SHADER,y),E=sm(r,r.FRAGMENT_SHADER,g);r.attachShader(v,b),r.attachShader(v,E),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(L){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(E)||"",U=R.trim(),B=I.trim(),Y=D.trim(),H=!0,rt=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,E);else{let ut=am(r,b,"vertex"),it=am(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+ut+`
`+it)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||Y==="")&&(rt=!1);rt&&(L.diagnostics={runnable:H,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(b),r.deleteShader(E),T=new Ps(r,v),S=yM(r,v)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,cM)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var LM=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ad(t),e.set(t,i)),i}},ad=class{constructor(t){this.id=LM++,this.code=t,this.usedTimes=0}};function IM(n,t,e,i,r,s,o){let a=new hs,l=new od,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,L,R,I){let D=R.fog,U=I.geometry,B=S.isMeshStandardMaterial?R.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),H=Y&&Y.mapping===ko?Y.image.height:null,rt=x[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ut=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=ut!==void 0?ut.length:0,gt=0;U.morphAttributes.position!==void 0&&(gt=1),U.morphAttributes.normal!==void 0&&(gt=2),U.morphAttributes.color!==void 0&&(gt=3);let wt,q,St,j;if(rt){let Ut=ti[rt];wt=Ut.vertexShader,q=Ut.fragmentShader}else wt=S.vertexShader,q=S.fragmentShader,l.update(S),St=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);let lt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),ht=I.isInstancedMesh===!0,nt=I.isBatchedMesh===!0,yt=!!S.map,Rt=!!S.matcap,O=!!Y,et=!!S.aoMap,st=!!S.lightMap,ot=!!S.bumpMap,J=!!S.normalMap,ft=!!S.displacementMap,dt=!!S.emissiveMap,_t=!!S.metalnessMap,qt=!!S.roughnessMap,Wt=S.anisotropy>0,F=S.clearcoat>0,C=S.dispersion>0,$=S.iridescence>0,at=S.sheen>0,mt=S.transmission>0,ct=Wt&&!!S.anisotropyMap,Ht=F&&!!S.clearcoatMap,Tt=F&&!!S.clearcoatNormalMap,Nt=F&&!!S.clearcoatRoughnessMap,kt=$&&!!S.iridescenceMap,Mt=$&&!!S.iridescenceThicknessMap,Pt=at&&!!S.sheenColorMap,Kt=at&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Lt=!!S.specularColorMap,P=!!S.specularIntensityMap,N=mt&&!!S.transmissionMap,X=mt&&!!S.thicknessMap,V=!!S.gradientMap,W=!!S.alphaMap,Z=S.alphaTest>0,tt=!!S.alphaHash,xt=!!S.extensions,bt=Mi;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(bt=n.toneMapping);let Ft={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:wt,fragmentShader:q,defines:S.defines,customVertexShaderID:St,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:nt,batchingColor:nt&&I._colorsTexture!==null,instancing:ht,instancingColor:ht&&I.instanceColor!==null,instancingMorph:ht&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:cr,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:Rt,envMap:O,envMapMode:O&&Y.mapping,envMapCubeUVHeight:H,aoMap:et,lightMap:st,bumpMap:ot,normalMap:J,displacementMap:f&&ft,emissiveMap:dt,normalMapObjectSpace:J&&S.normalMapType===Rp,normalMapTangentSpace:J&&S.normalMapType===Bc,metalnessMap:_t,roughnessMap:qt,anisotropy:Wt,anisotropyMap:ct,clearcoat:F,clearcoatMap:Ht,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Nt,dispersion:C,iridescence:$,iridescenceMap:kt,iridescenceThicknessMap:Mt,sheen:at,sheenColorMap:Pt,sheenRoughnessMap:Kt,specularMap:Gt,specularColorMap:Lt,specularIntensityMap:P,transmission:mt,transmissionMap:N,thicknessMap:X,gradientMap:V,opaque:S.transparent===!1&&S.blending===fi&&S.alphaToCoverage===!1,alphaMap:W,alphaTest:Z,alphaHash:tt,combine:S.combine,mapUv:yt&&v(S.map.channel),aoMapUv:et&&v(S.aoMap.channel),lightMapUv:st&&v(S.lightMap.channel),bumpMapUv:ot&&v(S.bumpMap.channel),normalMapUv:J&&v(S.normalMap.channel),displacementMapUv:ft&&v(S.displacementMap.channel),emissiveMapUv:dt&&v(S.emissiveMap.channel),metalnessMapUv:_t&&v(S.metalnessMap.channel),roughnessMapUv:qt&&v(S.roughnessMap.channel),anisotropyMapUv:ct&&v(S.anisotropyMap.channel),clearcoatMapUv:Ht&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&v(S.sheenRoughnessMap.channel),specularMapUv:Gt&&v(S.specularMap.channel),specularColorMapUv:Lt&&v(S.specularColorMap.channel),specularIntensityMapUv:P&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:X&&v(S.thicknessMap.channel),alphaMapUv:W&&v(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(J||Wt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(yt||W),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&ge.getTransfer(S.map.colorSpace)===Me,decodeVideoTextureEmissive:dt&&S.emissiveMap.isVideoTexture===!0&&ge.getTransfer(S.emissiveMap.colorSpace)===Me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===jn,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&S.extensions.multiDraw===!0||nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function g(S){let M=x[S.type],L;if(M){let R=ti[M];L=Vp.clone(R.uniforms)}else L=S.uniforms;return L}function b(S,M){let L;for(let R=0,I=h.length;R<I;R++){let D=h[R];if(D.cacheKey===M){L=D,++L.usedTimes;break}}return L===void 0&&(L=new RM(n,M,S,s),h.push(L)),L}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:b,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:T}}function PM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function DM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function dm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fm(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,x,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,x,v,m){let p=o(u,f,d,x,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,x,v,m){let p=o(u,f,d,x,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||DM),i.length>1&&i.sort(f||dm),r.length>1&&r.sort(f||dm)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function NM(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new fm,n.set(i,[o])):r>=s.length?(o=new fm,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function FM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ee};break;case"SpotLight":e={position:new k,direction:new k,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function UM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var BM=0;function OM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function kM(n){let t=new FM,e=UM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let r=new k,s=new de,o=new de;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,x=0,v=0,m=0,p=0,_=0,y=0,g=0,b=0,E=0,w=0;c.sort(OM);for(let S=0,M=c.length;S<M;S++){let L=c[S],R=L.color,I=L.intensity,D=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=R.r*I,u+=R.g*I,f+=R.b*I;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],I);w++}else if(L.isDirectionalLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,H=e.get(L);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=L.shadow.matrix,_++}i.directional[d]=B,d++}else if(L.isSpotLight){let B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(R).multiplyScalar(I),B.distance=D,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[v]=B;let Y=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,Y.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[v]=Y.matrix,L.castShadow){let H=e.get(L);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=U,g++}v++}else if(L.isRectAreaLight){let B=t.get(L);B.color.copy(R).multiplyScalar(I),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=B,m++}else if(L.isPointLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let Y=L.shadow,H=e.get(L);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=U,i.pointShadowMatrix[x]=L.shadow.matrix,y++}i.point[x]=B,x++}else if(L.isHemisphereLight){let B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(I),B.groundColor.copy(L.groundColor).multiplyScalar(I),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==x||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==g||T.numSpotMaps!==b||T.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,T.directionalLength=d,T.pointLength=x,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=g,T.numSpotMaps=b,T.numLightProbes=w,i.version=BM++)}function l(c,h){let u=0,f=0,d=0,x=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),u++}else if(y.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let g=i.point[f];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let g=i.hemi[v];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function pm(n){let t=new kM(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function VM(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new pm(n),t.set(r,[a])):s>=o.length?(a=new pm(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function GM(n,t,e){let i=new ps,r=new At,s=new At,o=new _e,a=new Pl({depthPacking:Cp}),l=new Dl,c={},h=e.maxTextureSize,u={[di]:hn,[hn]:di,[jn]:jn},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:zM,fragmentShader:HM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new be;x.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let p=this.type;this.render=function(E,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),R=n.state;R.setBlending(_i),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=p!==Qn&&this.type===Qn,D=p===Qn&&this.type!==Qn;for(let U=0,B=E.length;U<B;U++){let Y=E[U],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let rt=H.getFrameExtents();if(r.multiply(rt),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/rt.x),r.x=s.x*rt.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/rt.y),r.y=s.y*rt.y,H.mapSize.y=s.y)),H.map===null||I===!0||D===!0){let it=this.type!==Qn?{minFilter:gn,magFilter:gn}:{};H.map!==null&&H.map.dispose(),H.map=new $n(r.x,r.y,it),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ut=H.getViewportCount();for(let it=0;it<ut;it++){let gt=H.getViewport(it);o.set(s.x*gt.x,s.y*gt.y,s.x*gt.z,s.y*gt.w),R.viewport(o),H.updateMatrices(Y,it),i=H.getFrustum(),g(w,T,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===Qn&&_(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,L)};function _(E,w){let T=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $n(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,T,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,T,d,v,null)}function y(E,w,T,S){let M=null,L=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=T.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=M.uuid,I=w.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let U=D[I];U===void 0&&(U=M.clone(),D[I]=U,w.addEventListener("dispose",b)),M=U}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Qn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=n.properties.get(M);R.light=T}return M}function g(E,w,T,S,M){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Qn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let I=t.update(E),D=E.material;if(Array.isArray(D)){let U=I.groups;for(let B=0,Y=U.length;B<Y;B++){let H=U[B],rt=D[H.materialIndex];if(rt&&rt.visible){let ut=y(E,rt,S,M);E.onBeforeShadow(n,E,w,T,I,ut,H),n.renderBufferDirect(T,null,I,ut,E,H),E.onAfterShadow(n,E,w,T,I,ut,H)}}}else if(D.visible){let U=y(E,D,S,M);E.onBeforeShadow(n,E,w,T,I,U,null),n.renderBufferDirect(T,null,I,U,E,null),E.onAfterShadow(n,E,w,T,I,U,null)}}let R=E.children;for(let I=0,D=R.length;I<D;I++)g(R[I],w,T,S,M)}function b(E){E.target.removeEventListener("dispose",b);for(let T in c){let S=c[T],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var WM={[Xl]:ql,[Yl]:Kl,[$l]:Jl,[lr]:Zl,[ql]:Xl,[Kl]:Yl,[Jl]:$l,[Zl]:lr};function XM(n,t){function e(){let N=!1,X=new _e,V=null,W=new _e(0,0,0,0);return{setMask:function(Z){V!==Z&&!N&&(n.colorMask(Z,Z,Z,Z),V=Z)},setLocked:function(Z){N=Z},setClear:function(Z,tt,xt,bt,Ft){Ft===!0&&(Z*=bt,tt*=bt,xt*=bt),X.set(Z,tt,xt,bt),W.equals(X)===!1&&(n.clearColor(Z,tt,xt,bt),W.copy(X))},reset:function(){N=!1,V=null,W.set(-1,0,0,0)}}}function i(){let N=!1,X=!1,V=null,W=null,Z=null;return{setReversed:function(tt){if(X!==tt){let xt=t.get("EXT_clip_control");tt?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),X=tt;let bt=Z;Z=null,this.setClear(bt)}},getReversed:function(){return X},setTest:function(tt){tt?lt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(tt){V!==tt&&!N&&(n.depthMask(tt),V=tt)},setFunc:function(tt){if(X&&(tt=WM[tt]),W!==tt){switch(tt){case Xl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Zl:n.depthFunc(n.GEQUAL);break;case Kl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=tt}},setLocked:function(tt){N=tt},setClear:function(tt){Z!==tt&&(X&&(tt=1-tt),n.clearDepth(tt),Z=tt)},reset:function(){N=!1,V=null,W=null,Z=null,X=!1}}}function r(){let N=!1,X=null,V=null,W=null,Z=null,tt=null,xt=null,bt=null,Ft=null;return{setTest:function(Ut){N||(Ut?lt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(Ut){X!==Ut&&!N&&(n.stencilMask(Ut),X=Ut)},setFunc:function(Ut,Ct,Yt){(V!==Ut||W!==Ct||Z!==Yt)&&(n.stencilFunc(Ut,Ct,Yt),V=Ut,W=Ct,Z=Yt)},setOp:function(Ut,Ct,Yt){(tt!==Ut||xt!==Ct||bt!==Yt)&&(n.stencilOp(Ut,Ct,Yt),tt=Ut,xt=Ct,bt=Yt)},setLocked:function(Ut){N=Ut},setClear:function(Ut){Ft!==Ut&&(n.clearStencil(Ut),Ft=Ut)},reset:function(){N=!1,X=null,V=null,W=null,Z=null,tt=null,xt=null,bt=null,Ft=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,v=!1,m=null,p=null,_=null,y=null,g=null,b=null,E=null,w=new ee(0,0,0),T=0,S=!1,M=null,L=null,R=null,I=null,D=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Y>=2);let rt=null,ut={},it=n.getParameter(n.SCISSOR_BOX),gt=n.getParameter(n.VIEWPORT),wt=new _e().fromArray(it),q=new _e().fromArray(gt);function St(N,X,V,W){let Z=new Uint8Array(4),tt=n.createTexture();n.bindTexture(N,tt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<V;xt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,Z):n.texImage2D(X+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Z);return tt}let j={};j[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(n.DEPTH_TEST),o.setFunc(lr),ot(!1),J(Au),lt(n.CULL_FACE),et(_i);function lt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function pt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ht(N,X){return u[N]!==X?(n.bindFramebuffer(N,X),u[N]=X,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=X),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=X),!0):!1}function nt(N,X){let V=d,W=!1;if(N){V=f.get(X),V===void 0&&(V=[],f.set(X,V));let Z=N.textures;if(V.length!==Z.length||V[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,xt=Z.length;tt<xt;tt++)V[tt]=n.COLOR_ATTACHMENT0+tt;V.length=Z.length,W=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,W=!0);W&&n.drawBuffers(V)}function yt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Rt={[ki]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[ep]:n.FUNC_REVERSE_SUBTRACT};Rt[np]=n.MIN,Rt[ip]=n.MAX;let O={[rp]:n.ZERO,[sp]:n.ONE,[op]:n.SRC_COLOR,[pl]:n.SRC_ALPHA,[dp]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[lp]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[ml]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[cp]:n.ONE_MINUS_DST_ALPHA,[fp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function et(N,X,V,W,Z,tt,xt,bt,Ft,Ut){if(N===_i){v===!0&&(pt(n.BLEND),v=!1);return}if(v===!1&&(lt(n.BLEND),v=!0),N!==jf){if(N!==m||Ut!==S){if((p!==ki||g!==ki)&&(n.blendEquation(n.FUNC_ADD),p=ki,g=ki),Ut)switch(N){case fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ts:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,y=null,b=null,E=null,w.set(0,0,0),T=0,m=N,S=Ut}return}Z=Z||X,tt=tt||V,xt=xt||W,(X!==p||Z!==g)&&(n.blendEquationSeparate(Rt[X],Rt[Z]),p=X,g=Z),(V!==_||W!==y||tt!==b||xt!==E)&&(n.blendFuncSeparate(O[V],O[W],O[tt],O[xt]),_=V,y=W,b=tt,E=xt),(bt.equals(w)===!1||Ft!==T)&&(n.blendColor(bt.r,bt.g,bt.b,Ft),w.copy(bt),T=Ft),m=N,S=!1}function st(N,X){N.side===jn?pt(n.CULL_FACE):lt(n.CULL_FACE);let V=N.side===hn;X&&(V=!V),ot(V),N.blending===fi&&N.transparent===!1?et(_i):et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let W=N.stencilWrite;a.setTest(W),W&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function J(N){N!==Kf?(lt(n.CULL_FACE),N!==L&&(N===Au?n.cullFace(n.BACK):N===Jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),L=N}function ft(N){N!==R&&(B&&n.lineWidth(N),R=N)}function dt(N,X,V){N?(lt(n.POLYGON_OFFSET_FILL),(I!==X||D!==V)&&(n.polygonOffset(X,V),I=X,D=V)):pt(n.POLYGON_OFFSET_FILL)}function _t(N){N?lt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function qt(N){N===void 0&&(N=n.TEXTURE0+U-1),rt!==N&&(n.activeTexture(N),rt=N)}function Wt(N,X,V){V===void 0&&(rt===null?V=n.TEXTURE0+U-1:V=rt);let W=ut[V];W===void 0&&(W={type:void 0,texture:void 0},ut[V]=W),(W.type!==N||W.texture!==X)&&(rt!==V&&(n.activeTexture(V),rt=V),n.bindTexture(N,X||j[N]),W.type=N,W.texture=X)}function F(){let N=ut[rt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(N){wt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),wt.copy(N))}function Kt(N){q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function Gt(N,X){let V=c.get(X);V===void 0&&(V=new WeakMap,c.set(X,V));let W=V.get(N);W===void 0&&(W=n.getUniformBlockIndex(X,N.name),V.set(N,W))}function Lt(N,X){let W=c.get(X).get(N);l.get(X)!==W&&(n.uniformBlockBinding(X,W,N.__bindingPointIndex),l.set(X,W))}function P(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,ut={},u={},f=new WeakMap,d=[],x=null,v=!1,m=null,p=null,_=null,y=null,g=null,b=null,E=null,w=new ee(0,0,0),T=0,S=!1,M=null,L=null,R=null,I=null,D=null,wt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:pt,bindFramebuffer:ht,drawBuffers:nt,useProgram:yt,setBlending:et,setMaterial:st,setFlipSided:ot,setCullFace:J,setLineWidth:ft,setPolygonOffset:dt,setScissorTest:_t,activeTexture:qt,bindTexture:Wt,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:$,texImage2D:kt,texImage3D:Mt,updateUBOMapping:Gt,uniformBlockBinding:Lt,texStorage2D:Tt,texStorage3D:Nt,texSubImage2D:at,texSubImage3D:mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Ht,scissor:Pt,viewport:Kt,reset:P}}function qM(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,C){return d?new OffscreenCanvas(F,C):fo("canvas")}function v(F,C,$){let at=1,mt=Wt(F);if((mt.width>$||mt.height>$)&&(at=$/Math.max(mt.width,mt.height)),at<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ct=Math.floor(at*mt.width),Ht=Math.floor(at*mt.height);u===void 0&&(u=x(ct,Ht));let Tt=C?x(ct,Ht):u;return Tt.width=ct,Tt.height=Ht,Tt.getContext("2d").drawImage(F,0,0,ct,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ct+"x"+Ht+")."),Tt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,C,$,at,mt=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ct=C;if(C===n.RED&&($===n.FLOAT&&(ct=n.R32F),$===n.HALF_FLOAT&&(ct=n.R16F),$===n.UNSIGNED_BYTE&&(ct=n.R8)),C===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.R8UI),$===n.UNSIGNED_SHORT&&(ct=n.R16UI),$===n.UNSIGNED_INT&&(ct=n.R32UI),$===n.BYTE&&(ct=n.R8I),$===n.SHORT&&(ct=n.R16I),$===n.INT&&(ct=n.R32I)),C===n.RG&&($===n.FLOAT&&(ct=n.RG32F),$===n.HALF_FLOAT&&(ct=n.RG16F),$===n.UNSIGNED_BYTE&&(ct=n.RG8)),C===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.RG8UI),$===n.UNSIGNED_SHORT&&(ct=n.RG16UI),$===n.UNSIGNED_INT&&(ct=n.RG32UI),$===n.BYTE&&(ct=n.RG8I),$===n.SHORT&&(ct=n.RG16I),$===n.INT&&(ct=n.RG32I)),C===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),$===n.UNSIGNED_INT&&(ct=n.RGB32UI),$===n.BYTE&&(ct=n.RGB8I),$===n.SHORT&&(ct=n.RGB16I),$===n.INT&&(ct=n.RGB32I)),C===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),$===n.UNSIGNED_INT&&(ct=n.RGBA32UI),$===n.BYTE&&(ct=n.RGBA8I),$===n.SHORT&&(ct=n.RGBA16I),$===n.INT&&(ct=n.RGBA32I)),C===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),C===n.RGBA){let Ht=mt?ho:ge.getTransfer(at);$===n.FLOAT&&(ct=n.RGBA32F),$===n.HALF_FLOAT&&(ct=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ct=Ht===Me?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function g(F,C){let $;return F?C===null||C===Gi||C===Cs?$=n.DEPTH24_STENCIL8:C===zn?$=n.DEPTH32F_STENCIL8:C===Es&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Gi||C===Cs?$=n.DEPTH_COMPONENT24:C===zn?$=n.DEPTH_COMPONENT32F:C===Es&&($=n.DEPTH_COMPONENT16),$}function b(F,C){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==gn&&F.minFilter!==an?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function E(F){let C=F.target;C.removeEventListener("dispose",E),T(C),C.isVideoTexture&&h.delete(C)}function w(F){let C=F.target;C.removeEventListener("dispose",w),M(C)}function T(F){let C=i.get(F);if(C.__webglInit===void 0)return;let $=F.source,at=f.get($);if(at){let mt=at[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&S(F),Object.keys(at).length===0&&f.delete($)}i.remove(F)}function S(F){let C=i.get(F);n.deleteTexture(C.__webglTexture);let $=F.source,at=f.get($);delete at[C.__cacheKey],o.memory.textures--}function M(F){let C=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(C.__webglFramebuffer[at]))for(let mt=0;mt<C.__webglFramebuffer[at].length;mt++)n.deleteFramebuffer(C.__webglFramebuffer[at][mt]);else n.deleteFramebuffer(C.__webglFramebuffer[at]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[at])}else{if(Array.isArray(C.__webglFramebuffer))for(let at=0;at<C.__webglFramebuffer.length;at++)n.deleteFramebuffer(C.__webglFramebuffer[at]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let at=0;at<C.__webglColorRenderbuffer.length;at++)C.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[at]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=F.textures;for(let at=0,mt=$.length;at<mt;at++){let ct=i.get($[at]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),o.memory.textures--),i.remove($[at])}i.remove(F)}let L=0;function R(){L=0}function I(){let F=L;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),L+=1,F}function D(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function U(F,C){let $=i.get(F);if(F.isVideoTexture&&_t(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let at=F.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j($,F,C);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+C)}function B(F,C){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){j($,F,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+C)}function Y(F,C){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){j($,F,C);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+C)}function H(F,C){let $=i.get(F);if(F.version>0&&$.__version!==F.version){lt($,F,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+C)}let rt={[ss]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},ut={[gn]:n.NEAREST,[Ep]:n.NEAREST_MIPMAP_NEAREST,[Vo]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[ec]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},it={[Lp]:n.NEVER,[Up]:n.ALWAYS,[Ip]:n.LESS,[Vu]:n.LEQUAL,[Pp]:n.EQUAL,[Fp]:n.GEQUAL,[Dp]:n.GREATER,[Np]:n.NOTEQUAL};function gt(F,C){if(C.type===zn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===an||C.magFilter===ec||C.magFilter===Vo||C.magFilter===Hi||C.minFilter===an||C.minFilter===ec||C.minFilter===Vo||C.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,rt[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,rt[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,rt[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,ut[C.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,ut[C.minFilter]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,it[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gn||C.minFilter!==Vo&&C.minFilter!==Hi||C.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function wt(F,C){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",E));let at=C.source,mt=f.get(at);mt===void 0&&(mt={},f.set(at,mt));let ct=D(C);if(ct!==F.__cacheKey){mt[ct]===void 0&&(mt[ct]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),mt[ct].usedTimes++;let Ht=mt[F.__cacheKey];Ht!==void 0&&(mt[F.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(C)),F.__cacheKey=ct,F.__webglTexture=mt[ct].texture}return $}function q(F,C,$){return Math.floor(Math.floor(F/$)/C)}function St(F,C,$,at){let ct=F.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,$,at,C.data);else{ct.sort((Mt,Pt)=>Mt.start-Pt.start);let Ht=0;for(let Mt=1;Mt<ct.length;Mt++){let Pt=ct[Ht],Kt=ct[Mt],Gt=Pt.start+Pt.count,Lt=q(Kt.start,C.width,4),P=q(Pt.start,C.width,4);Kt.start<=Gt+1&&Lt===P&&q(Kt.start+Kt.count-1,C.width,4)===Lt?Pt.count=Math.max(Pt.count,Kt.start+Kt.count-Pt.start):(++Ht,ct[Ht]=Kt)}ct.length=Ht+1;let Tt=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Mt=0,Pt=ct.length;Mt<Pt;Mt++){let Kt=ct[Mt],Gt=Math.floor(Kt.start/4),Lt=Math.ceil(Kt.count/4),P=Gt%C.width,N=Math.floor(Gt/C.width),X=Lt,V=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,P),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,P,N,X,V,$,at,C.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,kt)}}function j(F,C,$){let at=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(at=n.TEXTURE_3D);let mt=wt(F,C),ct=C.source;e.bindTexture(at,F.__webglTexture,n.TEXTURE0+$);let Ht=i.get(ct);if(ct.version!==Ht.__version||mt===!0){e.activeTexture(n.TEXTURE0+$);let Tt=ge.getPrimaries(ge.workingColorSpace),Nt=C.colorSpace===bi?null:ge.getPrimaries(C.colorSpace),kt=C.colorSpace===bi||Tt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Mt=v(C.image,!1,r.maxTextureSize);Mt=qt(C,Mt);let Pt=s.convert(C.format,C.colorSpace),Kt=s.convert(C.type),Gt=y(C.internalFormat,Pt,Kt,C.colorSpace,C.isVideoTexture);gt(at,C);let Lt,P=C.mipmaps,N=C.isVideoTexture!==!0,X=Ht.__version===void 0||mt===!0,V=ct.dataReady,W=b(C,Mt);if(C.isDepthTexture)Gt=g(C.format===Rs,C.type),X&&(N?e.texStorage2D(n.TEXTURE_2D,1,Gt,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,Mt.width,Mt.height,0,Pt,Kt,null));else if(C.isDataTexture)if(P.length>0){N&&X&&e.texStorage2D(n.TEXTURE_2D,W,Gt,P[0].width,P[0].height);for(let Z=0,tt=P.length;Z<tt;Z++)Lt=P[Z],N?V&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Pt,Kt,Lt.data):e.texImage2D(n.TEXTURE_2D,Z,Gt,Lt.width,Lt.height,0,Pt,Kt,Lt.data);C.generateMipmaps=!1}else N?(X&&e.texStorage2D(n.TEXTURE_2D,W,Gt,Mt.width,Mt.height),V&&St(C,Mt,Pt,Kt)):e.texImage2D(n.TEXTURE_2D,0,Gt,Mt.width,Mt.height,0,Pt,Kt,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){N&&X&&e.texStorage3D(n.TEXTURE_2D_ARRAY,W,Gt,P[0].width,P[0].height,Mt.depth);for(let Z=0,tt=P.length;Z<tt;Z++)if(Lt=P[Z],C.format!==In)if(Pt!==null)if(N){if(V)if(C.layerUpdates.size>0){let xt=Zu(Lt.width,Lt.height,C.format,C.type);for(let bt of C.layerUpdates){let Ft=Lt.data.subarray(bt*xt/Lt.data.BYTES_PER_ELEMENT,(bt+1)*xt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,bt,Lt.width,Lt.height,1,Pt,Ft)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Lt.width,Lt.height,Mt.depth,Pt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Gt,Lt.width,Lt.height,Mt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Lt.width,Lt.height,Mt.depth,Pt,Kt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Gt,Lt.width,Lt.height,Mt.depth,0,Pt,Kt,Lt.data)}else{N&&X&&e.texStorage2D(n.TEXTURE_2D,W,Gt,P[0].width,P[0].height);for(let Z=0,tt=P.length;Z<tt;Z++)Lt=P[Z],C.format!==In?Pt!==null?N?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Gt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?V&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Pt,Kt,Lt.data):e.texImage2D(n.TEXTURE_2D,Z,Gt,Lt.width,Lt.height,0,Pt,Kt,Lt.data)}else if(C.isDataArrayTexture)if(N){if(X&&e.texStorage3D(n.TEXTURE_2D_ARRAY,W,Gt,Mt.width,Mt.height,Mt.depth),V)if(C.layerUpdates.size>0){let Z=Zu(Mt.width,Mt.height,C.format,C.type);for(let tt of C.layerUpdates){let xt=Mt.data.subarray(tt*Z/Mt.data.BYTES_PER_ELEMENT,(tt+1)*Z/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,Mt.width,Mt.height,1,Pt,Kt,xt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,Kt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,Mt.width,Mt.height,Mt.depth,0,Pt,Kt,Mt.data);else if(C.isData3DTexture)N?(X&&e.texStorage3D(n.TEXTURE_3D,W,Gt,Mt.width,Mt.height,Mt.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,Kt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,Mt.width,Mt.height,Mt.depth,0,Pt,Kt,Mt.data);else if(C.isFramebufferTexture){if(X)if(N)e.texStorage2D(n.TEXTURE_2D,W,Gt,Mt.width,Mt.height);else{let Z=Mt.width,tt=Mt.height;for(let xt=0;xt<W;xt++)e.texImage2D(n.TEXTURE_2D,xt,Gt,Z,tt,0,Pt,Kt,null),Z>>=1,tt>>=1}}else if(P.length>0){if(N&&X){let Z=Wt(P[0]);e.texStorage2D(n.TEXTURE_2D,W,Gt,Z.width,Z.height)}for(let Z=0,tt=P.length;Z<tt;Z++)Lt=P[Z],N?V&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Pt,Kt,Lt):e.texImage2D(n.TEXTURE_2D,Z,Gt,Pt,Kt,Lt);C.generateMipmaps=!1}else if(N){if(X){let Z=Wt(Mt);e.texStorage2D(n.TEXTURE_2D,W,Gt,Z.width,Z.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Kt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Pt,Kt,Mt);m(C)&&p(at),Ht.__version=ct.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function lt(F,C,$){if(C.image.length!==6)return;let at=wt(F,C),mt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+$);let ct=i.get(mt);if(mt.version!==ct.__version||at===!0){e.activeTexture(n.TEXTURE0+$);let Ht=ge.getPrimaries(ge.workingColorSpace),Tt=C.colorSpace===bi?null:ge.getPrimaries(C.colorSpace),Nt=C.colorSpace===bi||Ht===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let kt=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,Pt=[];for(let tt=0;tt<6;tt++)!kt&&!Mt?Pt[tt]=v(C.image[tt],!0,r.maxCubemapSize):Pt[tt]=Mt?C.image[tt].image:C.image[tt],Pt[tt]=qt(C,Pt[tt]);let Kt=Pt[0],Gt=s.convert(C.format,C.colorSpace),Lt=s.convert(C.type),P=y(C.internalFormat,Gt,Lt,C.colorSpace),N=C.isVideoTexture!==!0,X=ct.__version===void 0||at===!0,V=mt.dataReady,W=b(C,Kt);gt(n.TEXTURE_CUBE_MAP,C);let Z;if(kt){N&&X&&e.texStorage2D(n.TEXTURE_CUBE_MAP,W,P,Kt.width,Kt.height);for(let tt=0;tt<6;tt++){Z=Pt[tt].mipmaps;for(let xt=0;xt<Z.length;xt++){let bt=Z[xt];C.format!==In?Gt!==null?N?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,bt.width,bt.height,Gt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,P,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,bt.width,bt.height,Gt,Lt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,P,bt.width,bt.height,0,Gt,Lt,bt.data)}}}else{if(Z=C.mipmaps,N&&X){Z.length>0&&W++;let tt=Wt(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,W,P,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Mt){N?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt[tt].width,Pt[tt].height,Gt,Lt,Pt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,P,Pt[tt].width,Pt[tt].height,0,Gt,Lt,Pt[tt].data);for(let xt=0;xt<Z.length;xt++){let Ft=Z[xt].image[tt].image;N?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Ft.width,Ft.height,Gt,Lt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,P,Ft.width,Ft.height,0,Gt,Lt,Ft.data)}}else{N?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Gt,Lt,Pt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,P,Gt,Lt,Pt[tt]);for(let xt=0;xt<Z.length;xt++){let bt=Z[xt];N?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Gt,Lt,bt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,P,Gt,Lt,bt.image[tt])}}}m(C)&&p(n.TEXTURE_CUBE_MAP),ct.__version=mt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function pt(F,C,$,at,mt,ct){let Ht=s.convert($.format,$.colorSpace),Tt=s.convert($.type),Nt=y($.internalFormat,Ht,Tt,$.colorSpace),kt=i.get(C),Mt=i.get($);if(Mt.__renderTarget=C,!kt.__hasExternalTextures){let Pt=Math.max(1,C.width>>ct),Kt=Math.max(1,C.height>>ct);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,ct,Nt,Pt,Kt,C.depth,0,Ht,Tt,null):e.texImage2D(mt,ct,Nt,Pt,Kt,0,Ht,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,mt,Mt.__webglTexture,0,ft(C)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,mt,Mt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(F,C,$){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){let at=C.depthTexture,mt=at&&at.isDepthTexture?at.type:null,ct=g(C.stencilBuffer,mt),Ht=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=ft(C);dt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,ct,C.width,C.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,ct,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ct,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,F)}else{let at=C.textures;for(let mt=0;mt<at.length;mt++){let ct=at[mt],Ht=s.convert(ct.format,ct.colorSpace),Tt=s.convert(ct.type),Nt=y(ct.internalFormat,Ht,Tt,ct.colorSpace),kt=ft(C);$&&dt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Nt,C.width,C.height):dt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt,Nt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=i.get(C.depthTexture);at.__renderTarget=C,(!at.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),U(C.depthTexture,0);let mt=at.__webglTexture,ct=ft(C);if(C.depthTexture.format===os)dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0);else if(C.depthTexture.format===Rs)dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function yt(F){let C=i.get(F),$=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let at=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),at){let mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,at.removeEventListener("dispose",mt)};at.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=at}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let at=F.texture.mipmaps;at&&at.length>0?nt(C.__webglFramebuffer[0],F):nt(C.__webglFramebuffer,F)}else if($){C.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[at]),C.__webglDepthbuffer[at]===void 0)C.__webglDepthbuffer[at]=n.createRenderbuffer(),ht(C.__webglDepthbuffer[at],F,!1);else{let mt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,ct)}}else{let at=F.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ht(C.__webglDepthbuffer,F,!1);else{let mt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(F,C,$){let at=i.get(F);C!==void 0&&pt(at.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&yt(F)}function O(F){let C=F.texture,$=i.get(F),at=i.get(C);F.addEventListener("dispose",w);let mt=F.textures,ct=F.isWebGLCubeRenderTarget===!0,Ht=mt.length>1;if(Ht||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=C.version,o.memory.textures++),ct){$.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[Tt]=[];for(let Nt=0;Nt<C.mipmaps.length;Nt++)$.__webglFramebuffer[Tt][Nt]=n.createFramebuffer()}else $.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let Tt=0;Tt<C.mipmaps.length;Tt++)$.__webglFramebuffer[Tt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let Tt=0,Nt=mt.length;Tt<Nt;Tt++){let kt=i.get(mt[Tt]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&dt(F)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Tt=0;Tt<mt.length;Tt++){let Nt=mt[Tt];$.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Tt]);let kt=s.convert(Nt.format,Nt.colorSpace),Mt=s.convert(Nt.type),Pt=y(Nt.internalFormat,kt,Mt,Nt.colorSpace,F.isXRRenderTarget===!0),Kt=ft(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Pt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,$.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),ht($.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),gt(n.TEXTURE_CUBE_MAP,C);for(let Tt=0;Tt<6;Tt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Nt=0;Nt<C.mipmaps.length;Nt++)pt($.__webglFramebuffer[Tt][Nt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Nt);else pt($.__webglFramebuffer[Tt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(C)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Tt=0,Nt=mt.length;Tt<Nt;Tt++){let kt=mt[Tt],Mt=i.get(kt),Pt=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Pt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Mt.__webglTexture),gt(Pt,kt),pt($.__webglFramebuffer,F,kt,n.COLOR_ATTACHMENT0+Tt,Pt,0),m(kt)&&p(Pt)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Tt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,at.__webglTexture),gt(Tt,C),C.mipmaps&&C.mipmaps.length>0)for(let Nt=0;Nt<C.mipmaps.length;Nt++)pt($.__webglFramebuffer[Nt],F,C,n.COLOR_ATTACHMENT0,Tt,Nt);else pt($.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,Tt,0);m(C)&&p(Tt),e.unbindTexture()}F.depthBuffer&&yt(F)}function et(F){let C=F.textures;for(let $=0,at=C.length;$<at;$++){let mt=C[$];if(m(mt)){let ct=_(F),Ht=i.get(mt).__webglTexture;e.bindTexture(ct,Ht),p(ct),e.unbindTexture()}}}let st=[],ot=[];function J(F){if(F.samples>0){if(dt(F)===!1){let C=F.textures,$=F.width,at=F.height,mt=n.COLOR_BUFFER_BIT,ct=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(F),Tt=C.length>1;if(Tt)for(let kt=0;kt<C.length;kt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Nt=F.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let kt=0;kt<C.length;kt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[kt]);let Mt=i.get(C[kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,$,at,0,0,$,at,mt,n.NEAREST),l===!0&&(st.length=0,ot.length=0,st.push(n.COLOR_ATTACHMENT0+kt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(st.push(ct),ot.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let kt=0;kt<C.length;kt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[kt]);let Mt=i.get(C[kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,Mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ft(F){return Math.min(r.maxSamples,F.samples)}function dt(F){let C=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _t(F){let C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function qt(F,C){let $=F.colorSpace,at=F.format,mt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==cr&&$!==bi&&(ge.getTransfer($)===Me?(at!==In||mt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function Wt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Rt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=dt}function YM(n,t){function e(i,r=bi){let s,o=ge.getTransfer(r);if(i===Vn)return n.UNSIGNED_BYTE;if(i===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Nu)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===nc)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===As)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===Ou)return n.RGB;if(i===In)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===sc)return n.RED;if(i===oc)return n.RED_INTEGER;if(i===ku)return n.RG;if(i===ac)return n.RG_INTEGER;if(i===lc)return n.RGBA_INTEGER;if(i===zo||i===Ho||i===Go||i===Wo)if(o===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===hc||i===uc||i===dc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===cc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===pc||i===mc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fc||i===pc)return o===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===mc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===xc||i===yc||i===vc||i===_c||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lc||i===Ic||i===Pc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Lc)return o===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dc||i===Nc||i===Fc||i===Uc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Dc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new cn({vertexShader:$M,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends pi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,v=typeof XRWebGLBinding<"u",m=new ld,p={},_=e.getContextAttributes(),y=null,g=null,b=[],E=[],w=new At,T=null,S=new Ve;S.viewport=new _e;let M=new Ve;M.viewport=new _e;let L=[S,M],R=new Wl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let lt=b[j];return lt===void 0&&(lt=new us,b[j]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(j){let lt=b[j];return lt===void 0&&(lt=new us,b[j]=lt),lt.getGripSpace()},this.getHand=function(j){let lt=b[j];return lt===void 0&&(lt=new us,b[j]=lt),lt.getHandSpace()};function U(j){let lt=E.indexOf(j.inputSource);if(lt===-1)return;let pt=b[lt];pt!==void 0&&(pt.update(j.inputSource,j.frame,c||o),pt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Y);for(let j=0;j<b.length;j++){let lt=E[j];lt!==null&&(E[j]=null,b[j].disconnect(lt))}I=null,D=null,m.reset();for(let j in p)delete p[j];t.setRenderTarget(y),d=null,f=null,u=null,r=null,g=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,ht=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=_.stencil?Rs:os,ht=_.stencil?Cs:Gi);let yt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(yt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),g=new $n(f.textureWidth,f.textureHeight,{format:In,type:Vn,depthTexture:new _o(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,pt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new $n(d.framebufferWidth,d.framebufferHeight,{format:In,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),St.setContext(r),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(j){for(let lt=0;lt<j.removed.length;lt++){let pt=j.removed[lt],ht=E.indexOf(pt);ht>=0&&(E[ht]=null,b[ht].disconnect(pt))}for(let lt=0;lt<j.added.length;lt++){let pt=j.added[lt],ht=E.indexOf(pt);if(ht===-1){for(let yt=0;yt<b.length;yt++)if(yt>=E.length){E.push(pt),ht=yt;break}else if(E[yt]===null){E[yt]=pt,ht=yt;break}if(ht===-1)break}let nt=b[ht];nt&&nt.connect(pt)}}let H=new k,rt=new k;function ut(j,lt,pt){H.setFromMatrixPosition(lt.matrixWorld),rt.setFromMatrixPosition(pt.matrixWorld);let ht=H.distanceTo(rt),nt=lt.projectionMatrix.elements,yt=pt.projectionMatrix.elements,Rt=nt[14]/(nt[10]-1),O=nt[14]/(nt[10]+1),et=(nt[9]+1)/nt[5],st=(nt[9]-1)/nt[5],ot=(nt[8]-1)/nt[0],J=(yt[8]+1)/yt[0],ft=Rt*ot,dt=Rt*J,_t=ht/(-ot+J),qt=_t*-ot;if(lt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(qt),j.translateZ(_t),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),nt[10]===-1)j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Wt=Rt+_t,F=O+_t,C=ft-qt,$=dt+(ht-qt),at=et*O/F*Wt,mt=st*O/F*Wt;j.projectionMatrix.makePerspective(C,$,at,mt,Wt,F),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function it(j,lt){lt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(lt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let lt=j.near,pt=j.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),R.near=M.near=S.near=lt,R.far=M.far=S.far=pt,(I!==R.near||D!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,D=R.far),R.layers.mask=j.layers.mask|6,S.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let ht=j.parent,nt=R.cameras;it(R,ht);for(let yt=0;yt<nt.length;yt++)it(nt[yt],ht);nt.length===2?ut(R,S,M):R.projectionMatrix.copy(S.projectionMatrix),gt(j,R,ht)};function gt(j,lt,pt){pt===null?j.matrix.copy(lt.matrixWorld):(j.matrix.copy(pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(lt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=as*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(j){return p[j]};let wt=null;function q(j,lt){if(h=lt.getViewerPose(c||o),x=lt,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let ht=!1;pt.length!==R.cameras.length&&(R.cameras.length=0,ht=!0);for(let O=0;O<pt.length;O++){let et=pt[O],st=null;if(d!==null)st=d.getViewport(et);else{let J=u.getViewSubImage(f,et);st=J.viewport,O===0&&(t.setRenderTargetTextures(g,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(g))}let ot=L[O];ot===void 0&&(ot=new Ve,ot.layers.enable(O),ot.viewport=new _e,L[O]=ot),ot.matrix.fromArray(et.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(et.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(st.x,st.y,st.width,st.height),O===0&&(R.matrix.copy(ot.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ht===!0&&R.cameras.push(ot)}let nt=r.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let O=u.getDepthInformation(pt[0]);O&&O.isValid&&O.texture&&m.init(O,r.renderState)}if(nt&&nt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let O=0;O<pt.length;O++){let et=pt[O].camera;if(et){let st=p[et];st||(st=new Mo,p[et]=st);let ot=u.getCameraImage(et);st.sourceTexture=ot}}}}for(let pt=0;pt<b.length;pt++){let ht=E[pt],nt=b[pt];ht!==null&&nt!==void 0&&nt.update(ht,lt,c||o)}wt&&wt(j,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),x=null}let St=new mm;St.setAnimationLoop(q),this.setAnimationLoop=function(j){wt=j},this.dispose=function(){}}},wr=new Rn,KM=new de;function JM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,g)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,g=_.envMapRotation;y&&(m.envMap.value=y,wr.copy(g),wr.x*=-1,wr.y*=-1,wr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),m.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(wr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function QM(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let g=y.program;i.uniformBlockBinding(_,g)}function c(_,y){let g=r[_.id];g===void 0&&(x(_),g=h(_),r[_.id]=g,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let E=t.render.frame;s[_.id]!==E&&(f(_),s[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let g=n.createBuffer(),b=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,g),g}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],g=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,w=g.length;E<w;E++){let T=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,M=T.length;S<M;S++){let L=T[S];if(d(L,E,S,b)===!0){let R=L.__offset,I=Array.isArray(L.value)?L.value:[L.value],D=0;for(let U=0;U<I.length;U++){let B=I[U],Y=v(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,R+D,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,D),D+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,g,b){let E=_.value,w=y+"_"+g;if(b[w]===void 0)return typeof E=="number"||typeof E=="boolean"?b[w]=E:b[w]=E.clone(),!0;{let T=b[w];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return b[w]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function x(_){let y=_.uniforms,g=0,b=16;for(let w=0,T=y.length;w<T;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,L=S.length;M<L;M++){let R=S[M],I=Array.isArray(R.value)?R.value:[R.value];for(let D=0,U=I.length;D<U;D++){let B=I[D],Y=v(B),H=g%b,rt=H%Y.boundary,ut=H+rt;g+=rt,ut!==0&&b-ut<Y.storage&&(g+=b-ut),R.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=g,g+=Y.storage}}}let E=g%b;return E>0&&(g+=b-E),_.__size=g,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Wi=class{constructor(t={}){let{canvas:e=Bp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,b=!1;this._outputColorSpace=Ke;let E=0,w=0,T=null,S=-1,M=null,L=new _e,R=new _e,I=null,D=new ee(0),U=0,B=e.width,Y=e.height,H=1,rt=null,ut=null,it=new _e(0,0,B,Y),gt=new _e(0,0,B,Y),wt=!1,q=new ps,St=!1,j=!1,lt=new de,pt=new k,ht=new _e,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Rt(){return T===null?H:1}let O=i;function et(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",V,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",Z,!1),O===null){let z="webgl2";if(O=et(z,A),O===null)throw et(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let st,ot,J,ft,dt,_t,qt,Wt,F,C,$,at,mt,ct,Ht,Tt,Nt,kt,Mt,Pt,Kt,Gt,Lt,P;function N(){st=new g_(O),st.init(),Gt=new YM(O,st),ot=new c_(O,st,t,Gt),J=new XM(O,st),ot.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),ft=new v_(O),dt=new PM,_t=new qM(O,st,J,dt,ot,Gt,ft),qt=new u_(g),Wt=new m_(g),F=new Ty(O),Lt=new a_(O,F),C=new x_(O,F,ft,Lt),$=new M_(O,C,F,ft),Mt=new __(O,ot,_t),Tt=new h_(dt),at=new IM(g,qt,Wt,st,ot,Lt,Tt),mt=new JM(g,dt),ct=new NM,Ht=new VM(st),kt=new o_(g,qt,Wt,J,$,d,l),Nt=new GM(g,$,ot),P=new QM(O,ft,ot,J),Pt=new l_(O,st,ft),Kt=new y_(O,st,ft),ft.programs=at.programs,g.capabilities=ot,g.extensions=st,g.properties=dt,g.renderLists=ct,g.shadowMap=Nt,g.state=J,g.info=ft}N();let X=new cd(g,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(B,Y,!1))},this.getSize=function(A){return A.set(B,Y)},this.setSize=function(A,z,K=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,Y=z,e.width=Math.floor(A*H),e.height=Math.floor(z*H),K===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(B*H,Y*H).floor()},this.setDrawingBufferSize=function(A,z,K){B=A,Y=z,H=K,e.width=Math.floor(A*K),e.height=Math.floor(z*K),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(it)},this.setViewport=function(A,z,K,Q){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,z,K,Q),J.viewport(L.copy(it).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(gt)},this.setScissor=function(A,z,K,Q){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,z,K,Q),J.scissor(R.copy(gt).multiplyScalar(H).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){J.setScissorTest(wt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){ut=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,K=!0){let Q=0;if(A){let G=!1;if(T!==null){let vt=T.texture.format;G=vt===lc||vt===ac||vt===oc}if(G){let vt=T.texture.type,Et=vt===Vn||vt===Gi||vt===Es||vt===Cs||vt===ic||vt===rc,Vt=kt.getClearColor(),Bt=kt.getClearAlpha(),Zt=Vt.r,te=Vt.g,Dt=Vt.b;Et?(x[0]=Zt,x[1]=te,x[2]=Dt,x[3]=Bt,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=Zt,v[1]=te,v[2]=Dt,v[3]=Bt,O.clearBufferiv(O.COLOR,0,v))}else Q|=O.COLOR_BUFFER_BIT}z&&(Q|=O.DEPTH_BUFFER_BIT),K&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),kt.dispose(),ct.dispose(),Ht.dispose(),dt.dispose(),qt.dispose(),Wt.dispose(),$.dispose(),Lt.dispose(),P.dispose(),at.dispose(),X.dispose(),X.removeEventListener("sessionstart",Yt),X.removeEventListener("sessionend",Xt),Jt.stop()};function V(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=ft.autoReset,z=Nt.enabled,K=Nt.autoUpdate,Q=Nt.needsUpdate,G=Nt.type;N(),ft.autoReset=A,Nt.enabled=z,Nt.autoUpdate=K,Nt.needsUpdate=Q,Nt.type=G}function Z(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let z=A.target;z.removeEventListener("dispose",tt),xt(z)}function xt(A){bt(A),dt.remove(A)}function bt(A){let z=dt.get(A).programs;z!==void 0&&(z.forEach(function(K){at.releaseProgram(K)}),A.isShaderMaterial&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,K,Q,G,vt){z===null&&(z=nt);let Et=G.isMesh&&G.matrixWorld.determinant()<0,Vt=Ce(A,z,K,Q,G);J.setMaterial(Q,Et);let Bt=K.index,Zt=1;if(Q.wireframe===!0){if(Bt=C.getWireframeAttribute(K),Bt===void 0)return;Zt=2}let te=K.drawRange,Dt=K.attributes.position,ae=te.start*Zt,xe=(te.start+te.count)*Zt;vt!==null&&(ae=Math.max(ae,vt.start*Zt),xe=Math.min(xe,(vt.start+vt.count)*Zt)),Bt!==null?(ae=Math.max(ae,0),xe=Math.min(xe,Bt.count)):Dt!=null&&(ae=Math.max(ae,0),xe=Math.min(xe,Dt.count));let pe=xe-ae;if(pe<0||pe===1/0)return;Lt.setup(G,Q,Vt,K,Bt);let ue,ye=Pt;if(Bt!==null&&(ue=F.get(Bt),ye=Kt,ye.setIndex(ue)),G.isMesh)Q.wireframe===!0?(J.setLineWidth(Q.wireframeLinewidth*Rt()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(G.isLine){let zt=Q.linewidth;zt===void 0&&(zt=1),J.setLineWidth(zt*Rt()),G.isLineSegments?ye.setMode(O.LINES):G.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else G.isPoints?ye.setMode(O.POINTS):G.isSprite&&ye.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ye.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let zt=G._multiDrawStarts,ve=G._multiDrawCounts,le=G._multiDrawCount,Ue=Bt?F.get(Bt).bytesPerElement:1,Tn=dt.get(Q).currentProgram.getUniforms();for(let Se=0;Se<le;Se++)Tn.setValue(O,"_gl_DrawID",Se),ye.render(zt[Se]/Ue,ve[Se])}else if(G.isInstancedMesh)ye.renderInstances(ae,pe,G.count);else if(K.isInstancedBufferGeometry){let zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ve=Math.min(K.instanceCount,zt);ye.renderInstances(ae,pe,ve)}else ye.render(ae,pe)};function Ft(A,z,K){A.transparent===!0&&A.side===jn&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Ze(A,z,K),A.side=di,A.needsUpdate=!0,Ze(A,z,K),A.side=jn):Ze(A,z,K)}this.compile=function(A,z,K=null){K===null&&(K=A),p=Ht.get(K),p.init(z),y.push(p),K.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==K&&A.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Q=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let Et=0;Et<vt.length;Et++){let Vt=vt[Et];Ft(Vt,K,G),Q.add(Vt)}else Ft(vt,K,G),Q.add(vt)}),p=y.pop(),Q},this.compileAsync=function(A,z,K=null){let Q=this.compile(A,z,K);return new Promise(G=>{function vt(){if(Q.forEach(function(Et){dt.get(Et).currentProgram.isReady()&&Q.delete(Et)}),Q.size===0){G(A);return}setTimeout(vt,10)}st.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ut=null;function Ct(A){Ut&&Ut(A)}function Yt(){Jt.stop()}function Xt(){Jt.start()}let Jt=new mm;Jt.setAnimationLoop(Ct),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(A){Ut=A,X.setAnimationLoop(A),A===null?Jt.stop():Jt.start()},X.addEventListener("sessionstart",Yt),X.addEventListener("sessionend",Xt),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(z),z=X.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,z,T),p=Ht.get(A,y.length),p.init(z),y.push(p),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),q.setFromProjectionMatrix(lt,On,z.reversedDepth),j=this.localClippingEnabled,St=Tt.init(this.clippingPlanes,j),m=ct.get(A,_.length),m.init(),_.push(m),X.enabled===!0&&X.isPresenting===!0){let vt=g.xr.getDepthSensingMesh();vt!==null&&Qt(vt,z,-1/0,g.sortObjects)}Qt(A,z,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(rt,ut),yt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,yt&&kt.addToRenderList(m,A),this.info.render.frame++,St===!0&&Tt.beginShadows();let K=p.state.shadowsArray;Nt.render(K,A,z),St===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,G=m.transmissive;if(p.setupLights(),z.isArrayCamera){let vt=z.cameras;if(G.length>0)for(let Et=0,Vt=vt.length;Et<Vt;Et++){let Bt=vt[Et];jt(Q,G,A,Bt)}yt&&kt.render(A);for(let Et=0,Vt=vt.length;Et<Vt;Et++){let Bt=vt[Et];ne(m,A,Bt,Bt.viewport)}}else G.length>0&&jt(Q,G,A,z),yt&&kt.render(A),ne(m,A,z);T!==null&&w===0&&(_t.updateMultisampleRenderTarget(T),_t.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(g,A,z),Lt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],St===!0&&Tt.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Qt(A,z,K,Q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){Q&&ht.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);let Et=$.update(A),Vt=A.material;Vt.visible&&m.push(A,Et,Vt,K,ht.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){let Et=$.update(A),Vt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ht.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ht.copy(Et.boundingSphere.center)),ht.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(Vt)){let Bt=Et.groups;for(let Zt=0,te=Bt.length;Zt<te;Zt++){let Dt=Bt[Zt],ae=Vt[Dt.materialIndex];ae&&ae.visible&&m.push(A,Et,ae,K,ht.z,Dt)}}else Vt.visible&&m.push(A,Et,Vt,K,ht.z,null)}}let vt=A.children;for(let Et=0,Vt=vt.length;Et<Vt;Et++)Qt(vt[Et],z,K,Q)}function ne(A,z,K,Q){let G=A.opaque,vt=A.transmissive,Et=A.transparent;p.setupLightsView(K),St===!0&&Tt.setGlobalState(g.clippingPlanes,K),Q&&J.viewport(L.copy(Q)),G.length>0&&$t(G,z,K),vt.length>0&&$t(vt,z,K),Et.length>0&&$t(Et,z,K),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function jt(A,z,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new $n(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?As:Vn,minFilter:Hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let vt=p.state.transmissionRenderTarget[Q.id],Et=Q.viewport||L;vt.setSize(Et.z*g.transmissionResolutionScale,Et.w*g.transmissionResolutionScale);let Vt=g.getRenderTarget(),Bt=g.getActiveCubeFace(),Zt=g.getActiveMipmapLevel();g.setRenderTarget(vt),g.getClearColor(D),U=g.getClearAlpha(),U<1&&g.setClearColor(16777215,.5),g.clear(),yt&&kt.render(K);let te=g.toneMapping;g.toneMapping=Mi;let Dt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),St===!0&&Tt.setGlobalState(g.clippingPlanes,Q),$t(A,K,Q),_t.updateMultisampleRenderTarget(vt),_t.updateRenderTargetMipmap(vt),st.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let xe=0,pe=z.length;xe<pe;xe++){let ue=z[xe],ye=ue.object,zt=ue.geometry,ve=ue.material,le=ue.group;if(ve.side===jn&&ye.layers.test(Q.layers)){let Ue=ve.side;ve.side=hn,ve.needsUpdate=!0,De(ye,K,Q,zt,ve,le),ve.side=Ue,ve.needsUpdate=!0,ae=!0}}ae===!0&&(_t.updateMultisampleRenderTarget(vt),_t.updateRenderTargetMipmap(vt))}g.setRenderTarget(Vt,Bt,Zt),g.setClearColor(D,U),Dt!==void 0&&(Q.viewport=Dt),g.toneMapping=te}function $t(A,z,K){let Q=z.isScene===!0?z.overrideMaterial:null;for(let G=0,vt=A.length;G<vt;G++){let Et=A[G],Vt=Et.object,Bt=Et.geometry,Zt=Et.group,te=Et.material;te.allowOverride===!0&&Q!==null&&(te=Q),Vt.layers.test(K.layers)&&De(Vt,z,K,Bt,te,Zt)}}function De(A,z,K,Q,G,vt){A.onBeforeRender(g,z,K,Q,G,vt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(g,z,K,Q,A,vt),G.transparent===!0&&G.side===jn&&G.forceSinglePass===!1?(G.side=hn,G.needsUpdate=!0,g.renderBufferDirect(K,z,Q,G,A,vt),G.side=di,G.needsUpdate=!0,g.renderBufferDirect(K,z,Q,G,A,vt),G.side=jn):g.renderBufferDirect(K,z,Q,G,A,vt),A.onAfterRender(g,z,K,Q,G,vt)}function Ze(A,z,K){z.isScene!==!0&&(z=nt);let Q=dt.get(A),G=p.state.lights,vt=p.state.shadowsArray,Et=G.state.version,Vt=at.getParameters(A,G.state,vt,z,K),Bt=at.getProgramCacheKey(Vt),Zt=Q.programs;Q.environment=A.isMeshStandardMaterial?z.environment:null,Q.fog=z.fog,Q.envMap=(A.isMeshStandardMaterial?Wt:qt).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",tt),Zt=new Map,Q.programs=Zt);let te=Zt.get(Bt);if(te!==void 0){if(Q.currentProgram===te&&Q.lightsStateVersion===Et)return me(A,Vt),te}else Vt.uniforms=at.getUniforms(A),A.onBeforeCompile(Vt,g),te=at.acquireProgram(Vt,Bt),Zt.set(Bt,te),Q.uniforms=Vt.uniforms;let Dt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=Tt.uniform),me(A,Vt),Q.needsLights=se(A),Q.lightsStateVersion=Et,Q.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.lightProbe.value=G.state.probe,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.directionalShadowMap.value=G.state.directionalShadowMap,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotShadowMap.value=G.state.spotShadowMap,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMap.value=G.state.pointShadowMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=te,Q.uniformsList=null,te}function fe(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function me(A,z){let K=dt.get(A);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Ce(A,z,K,Q,G){z.isScene!==!0&&(z=nt),_t.resetTextureUnits();let vt=z.fog,Et=Q.isMeshStandardMaterial?z.environment:null,Vt=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:cr,Bt=(Q.isMeshStandardMaterial?Wt:qt).get(Q.envMap||Et),Zt=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,te=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Dt=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,xe=!!K.morphAttributes.color,pe=Mi;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(pe=g.toneMapping);let ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ye=ue!==void 0?ue.length:0,zt=dt.get(Q),ve=p.state.lights;if(St===!0&&(j===!0||A!==M)){let sn=A===M&&Q.id===S;Tt.setState(Q,A,sn)}let le=!1;Q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==ve.state.version||zt.outputColorSpace!==Vt||G.isBatchedMesh&&zt.batching===!1||!G.isBatchedMesh&&zt.batching===!0||G.isBatchedMesh&&zt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&zt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&zt.instancing===!1||!G.isInstancedMesh&&zt.instancing===!0||G.isSkinnedMesh&&zt.skinning===!1||!G.isSkinnedMesh&&zt.skinning===!0||G.isInstancedMesh&&zt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&zt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&zt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&zt.instancingMorph===!1&&G.morphTexture!==null||zt.envMap!==Bt||Q.fog===!0&&zt.fog!==vt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Tt.numPlanes||zt.numIntersection!==Tt.numIntersection)||zt.vertexAlphas!==Zt||zt.vertexTangents!==te||zt.morphTargets!==Dt||zt.morphNormals!==ae||zt.morphColors!==xe||zt.toneMapping!==pe||zt.morphTargetsCount!==ye)&&(le=!0):(le=!0,zt.__version=Q.version);let Ue=zt.currentProgram;le===!0&&(Ue=Ze(Q,z,G));let Tn=!1,Se=!1,Ii=!1,we=Ue.getUniforms(),En=zt.uniforms;if(J.useProgram(Ue.program)&&(Tn=!0,Se=!0,Ii=!0),Q.id!==S&&(S=Q.id,Se=!0),Tn||M!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",A.projectionMatrix),we.setValue(O,"viewMatrix",A.matrixWorldInverse);let pn=we.map.cameraPosition;pn!==void 0&&pn.setValue(O,pt.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&we.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Se=!0,Ii=!0)}if(G.isSkinnedMesh){we.setOptional(O,G,"bindMatrix"),we.setOptional(O,G,"bindMatrixInverse");let sn=G.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),we.setValue(O,"boneTexture",sn.boneTexture,_t))}G.isBatchedMesh&&(we.setOptional(O,G,"batchingTexture"),we.setValue(O,"batchingTexture",G._matricesTexture,_t),we.setOptional(O,G,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",G._indirectTexture,_t),we.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",G._colorsTexture,_t));let An=K.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&Mt.update(G,K,Ue),(Se||zt.receiveShadow!==G.receiveShadow)&&(zt.receiveShadow=G.receiveShadow,we.setValue(O,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(En.envMap.value=Bt,En.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),Se&&(we.setValue(O,"toneMappingExposure",g.toneMappingExposure),zt.needsLights&&Re(En,Ii),vt&&Q.fog===!0&&mt.refreshFogUniforms(En,vt),mt.refreshMaterialUniforms(En,Q,H,Y,p.state.transmissionRenderTarget[A.id]),Ps.upload(O,fe(zt),En,_t)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ps.upload(O,fe(zt),En,_t),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&we.setValue(O,"center",G.center),we.setValue(O,"modelViewMatrix",G.modelViewMatrix),we.setValue(O,"normalMatrix",G.normalMatrix),we.setValue(O,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let sn=Q.uniformsGroups;for(let pn=0,Bh=sn.length;pn<Bh;pn++){let tr=sn[pn];P.update(tr,Ue),P.bind(tr,Ue)}}return Ue}function Re(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function se(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,z,K){let Q=dt.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),dt.get(A.texture).__webglTexture=z,dt.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let K=dt.get(A);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0};let Fe=O.createFramebuffer();this.setRenderTarget=function(A,z=0,K=0){T=A,E=z,w=K;let Q=!0,G=null,vt=!1,Et=!1;if(A){let Bt=dt.get(A);if(Bt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(Bt.__webglFramebuffer===void 0)_t.setupRenderTarget(A);else if(Bt.__hasExternalTextures)_t.rebindTextures(A,dt.get(A.texture).__webglTexture,dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Dt=A.depthTexture;if(Bt.__boundDepthTexture!==Dt){if(Dt!==null&&dt.has(Dt)&&(A.width!==Dt.image.width||A.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(A)}}let Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Et=!0);let te=dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[z])?G=te[z][K]:G=te[z],vt=!0):A.samples>0&&_t.useMultisampledRTT(A)===!1?G=dt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?G=te[K]:G=te,L.copy(A.viewport),R.copy(A.scissor),I=A.scissorTest}else L.copy(it).multiplyScalar(H).floor(),R.copy(gt).multiplyScalar(H).floor(),I=wt;if(K!==0&&(G=Fe),J.bindFramebuffer(O.FRAMEBUFFER,G)&&Q&&J.drawBuffers(A,G),J.viewport(L),J.scissor(R),J.setScissorTest(I),vt){let Bt=dt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Bt.__webglTexture,K)}else if(Et){let Bt=z;for(let Zt=0;Zt<A.textures.length;Zt++){let te=dt.get(A.textures[Zt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Zt,te.__webglTexture,K,Bt)}}else if(A!==null&&K!==0){let Bt=dt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Bt.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(A,z,K,Q,G,vt,Et,Vt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et]),Bt){J.bindFramebuffer(O.FRAMEBUFFER,Bt);try{let Zt=A.textures[Vt],te=Zt.format,Dt=Zt.type;if(!ot.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Q&&K>=0&&K<=A.height-G&&(A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Vt),O.readPixels(z,K,Q,G,Gt.convert(te),Gt.convert(Dt),vt))}finally{let Zt=T!==null?dt.get(T).__webglFramebuffer:null;J.bindFramebuffer(O.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,z,K,Q,G,vt,Et,Vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et]),Bt)if(z>=0&&z<=A.width-Q&&K>=0&&K<=A.height-G){J.bindFramebuffer(O.FRAMEBUFFER,Bt);let Zt=A.textures[Vt],te=Zt.format,Dt=Zt.type;if(!ot.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Vt),O.readPixels(z,K,Q,G,Gt.convert(te),Gt.convert(Dt),0);let xe=T!==null?dt.get(T).__webglFramebuffer:null;J.bindFramebuffer(O.FRAMEBUFFER,xe);let pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Op(O,pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.deleteBuffer(ae),O.deleteSync(pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,K=0){let Q=Math.pow(2,-K),G=Math.floor(A.image.width*Q),vt=Math.floor(A.image.height*Q),Et=z!==null?z.x:0,Vt=z!==null?z.y:0;_t.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Et,Vt,G,vt),J.unbindTexture()};let Ne=O.createFramebuffer(),ie=O.createFramebuffer();this.copyTextureToTexture=function(A,z,K=null,Q=null,G=0,vt=null){vt===null&&(G!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=G,G=0):vt=0);let Et,Vt,Bt,Zt,te,Dt,ae,xe,pe,ue=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(K!==null)Et=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Bt=K.isBox3?K.max.z-K.min.z:1,Zt=K.min.x,te=K.min.y,Dt=K.isBox3?K.min.z:0;else{let An=Math.pow(2,-G);Et=Math.floor(ue.width*An),Vt=Math.floor(ue.height*An),A.isDataArrayTexture?Bt=ue.depth:A.isData3DTexture?Bt=Math.floor(ue.depth*An):Bt=1,Zt=0,te=0,Dt=0}Q!==null?(ae=Q.x,xe=Q.y,pe=Q.z):(ae=0,xe=0,pe=0);let ye=Gt.convert(z.format),zt=Gt.convert(z.type),ve;z.isData3DTexture?(_t.setTexture3D(z,0),ve=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_t.setTexture2DArray(z,0),ve=O.TEXTURE_2D_ARRAY):(_t.setTexture2D(z,0),ve=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let le=O.getParameter(O.UNPACK_ROW_LENGTH),Ue=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Tn=O.getParameter(O.UNPACK_SKIP_PIXELS),Se=O.getParameter(O.UNPACK_SKIP_ROWS),Ii=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ue.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Zt),O.pixelStorei(O.UNPACK_SKIP_ROWS,te),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Dt);let we=A.isDataArrayTexture||A.isData3DTexture,En=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let An=dt.get(A),sn=dt.get(z),pn=dt.get(An.__renderTarget),Bh=dt.get(sn.__renderTarget);J.bindFramebuffer(O.READ_FRAMEBUFFER,pn.__webglFramebuffer),J.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bh.__webglFramebuffer);for(let tr=0;tr<Bt;tr++)we&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dt.get(A).__webglTexture,G,Dt+tr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dt.get(z).__webglTexture,vt,pe+tr)),O.blitFramebuffer(Zt,te,Et,Vt,ae,xe,Et,Vt,O.DEPTH_BUFFER_BIT,O.NEAREST);J.bindFramebuffer(O.READ_FRAMEBUFFER,null),J.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||dt.has(A)){let An=dt.get(A),sn=dt.get(z);J.bindFramebuffer(O.READ_FRAMEBUFFER,Ne),J.bindFramebuffer(O.DRAW_FRAMEBUFFER,ie);for(let pn=0;pn<Bt;pn++)we?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,An.__webglTexture,G,Dt+pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,An.__webglTexture,G),En?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,vt,pe+pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,vt),G!==0?O.blitFramebuffer(Zt,te,Et,Vt,ae,xe,Et,Vt,O.COLOR_BUFFER_BIT,O.NEAREST):En?O.copyTexSubImage3D(ve,vt,ae,xe,pe+pn,Zt,te,Et,Vt):O.copyTexSubImage2D(ve,vt,ae,xe,Zt,te,Et,Vt);J.bindFramebuffer(O.READ_FRAMEBUFFER,null),J.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else En?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(ve,vt,ae,xe,pe,Et,Vt,Bt,ye,zt,ue.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(ve,vt,ae,xe,pe,Et,Vt,Bt,ye,ue.data):O.texSubImage3D(ve,vt,ae,xe,pe,Et,Vt,Bt,ye,zt,ue):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,ae,xe,Et,Vt,ye,zt,ue.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,ae,xe,ue.width,ue.height,ye,ue.data):O.texSubImage2D(O.TEXTURE_2D,vt,ae,xe,Et,Vt,ye,zt,ue);O.pixelStorei(O.UNPACK_ROW_LENGTH,le),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ue),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Tn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Se),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ii),vt===0&&z.generateMipmaps&&O.generateMipmap(ve),J.unbindTexture()},this.initRenderTarget=function(A){dt.get(A).__webglFramebuffer===void 0&&_t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_t.setTextureCube(A,0):A.isData3DTexture?_t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_t.setTexture2DArray(A,0):_t.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){E=0,w=0,T=null,J.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function Mm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new be,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=_m(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let x=_m(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function _m(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ye(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<e;x++){let v=h.getComponent(f,x);a.setComponent(f+u,x,v)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function bm(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,o=0,a=Object.keys(n.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){let g=a[_],b=n.attributes[g];l[g]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let E=n.morphAttributes[g];E&&(c[g]||(c[g]=[]),E.forEach((w,T)=>{let S=new w.array.constructor(w.count*w.itemSize);c[g][T]=new w.constructor(S,w.itemSize,w.normalized)}))}let d=t*.5,x=Math.log10(1/t),v=Math.pow(10,x),m=d*v;for(let _=0;_<s;_++){let y=i?i.getX(_):_,g="";for(let b=0,E=a.length;b<E;b++){let w=a[b],T=n.getAttribute(w),S=T.itemSize;for(let M=0;M<S;M++)g+=`${~~(T[u[M]](y)*v+m)},`}if(g in e)h.push(e[g]);else{for(let b=0,E=a.length;b<E;b++){let w=a[b],T=n.getAttribute(w),S=n.morphAttributes[w],M=T.itemSize,L=l[w],R=c[w];for(let I=0;I<M;I++){let D=u[I],U=f[I];if(L[U](o,T[D](y)),S)for(let B=0,Y=S.length;B<Y;B++)R[B][U](o,S[B][D](y))}}e[g]=o,h.push(o),o++}}let p=n.clone();for(let _ in n.attributes){let y=l[_];if(p.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in c)for(let g=0;g<c[_].length;g++){let b=c[_][g];p.morphAttributes[_][g]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(h),p}var Yo=new k;function Pn(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Yo.copy(t),Yo[i]=0,Yo.normalize();let c=.5*o/(o+a),h=1-Yo.angleTo(n)/l;return Math.sign(Yo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Gc=class n extends je{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,v=new k,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/x)){case 0:v.set(1,0,0),d[_+0]=Pn(v,c,"z","y",s,i),d[_+1]=1-Pn(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),d[_+0]=1-Pn(v,c,"z","y",s,i),d[_+1]=1-Pn(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),d[_+0]=1-Pn(v,c,"x","z",s,t),d[_+1]=Pn(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[_+0]=1-Pn(v,c,"x","z",s,t),d[_+1]=1-Pn(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[_+0]=1-Pn(v,c,"x","y",s,t),d[_+1]=1-Pn(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),d[_+0]=Pn(v,c,"x","y",s,t),d[_+1]=1-Pn(v,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var dd=[["Sense","Five flex sensors on each hand measure finger bends. A motion sensor on each wrist tracks how the glove moves."],["Connect","Two independent ESP32 controllers send readings over Bluetooth LE. The computer pairs the left and right hands."],["Collect","Each recording pairs a gesture label with both hands. We collected 96,500 frames across 15 labels, including rest."],["Train","I trained a neural network to recognize paired poses and compared it with a random forest on separate recordings."],["Translate","The computer maps a recognized pose to a phrase, displays the text and reads it aloud. Rest keeps the speaker silent."]],Ar=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join(""),Sm=(n,t,e,i)=>`<path d="M${n} ${t}L${e} ${i}"/>`;function fd(){let n=[5,7,5,3,1],t=(e,i)=>100+(i-(n[e]-1)/2)*24;return n.map((e,i)=>Ar(e,r=>Ar(n[i+1]||0,s=>Sm(80+i*110,t(i,r),190+i*110,t(i+1,s))))).join("")+n.map((e,i)=>Ar(e,r=>`<circle cx="${80+i*110}" cy="${t(i,r)}" r="7" />`)).join("")}function jM(){let n=`<path d="M48 182v-26L20 116V52a10 10 0 0 1 20 0v42h6V31a10 10 0 1 1 20 0v63h6V18a10 10 0 1 1 20 0v76h6V33a10 10 0 1 1 20 0v80l28-22q20-4 11 14l-47 53v24Z"/>
  <rect x="60" y="127" width="38" height="25" rx="4"/>
  ${[[30,55],[56,35],[82,21],[108,36],[146,103]].map(([e,i],r)=>`<path class="pulse" d="M${e} ${i}L${r===4?115:e} ${r===4?130:105}L${65+r*7} 127"/><circle cx="${e}" cy="${i}" r="4"/>`).join("")}`,t='<g transform="translate(26 4)">'+n+'</g><g transform="translate(574 4) scale(-1 1)">'+n+"</g>";return[t+Ar(10,e=>`<rect class="pin" x="${222+e*16}" y="${132-e%4*16}" width="9" height="${24+e%4*16}" style="animation-delay:-${e*.21}s"/>`)+'<text x="300" y="53">10 \xD7 FLEX</text>',t+'<path class="pulse" d="M124 143H216L264 95M476 143H384L336 95"/><rect x="263" y="60" width="74" height="66" rx="10"/><text x="300" y="101">BLE</text>',Ar(5,e=>`<text x="109" y="${37+e*36}">0${1+e}</text>`+Ar(10,i=>`<rect x="${145+i*31}" y="${18+e*36}" width="27" height="24" rx="4" fill="currentColor" opacity="${.15+.8*Math.abs(Math.sin(i+e*.2))}"/>`)+`<text x="510" y="${37+e*36}">POINT</text>`),fd(),'<text x="300" y="81" style="font:italic 74px Bodoni,serif">Thank you</text>'+Ar(55,e=>{let i=2+Math.abs(29*Math.sin(e*.66)*Math.sin(e*.14));return'<g class="pin" style="animation-delay:-'+e*.12+'s">'+Sm(84+e*8,145-i,84+e*8,145+i)+"</g>"})]}function tb(n){let t=new Wi({canvas:n,alpha:!0,antialias:!1}),e=new gi,i=new yr(-8,8,3.25,-3.25,.01,60);i.position.z=20;let r=new qe;e.add(r,new yi(16449535,10137532,1.8));for(let[ht,nt,yt,Rt,O]of[[-5,7,6,16775388,3],[4,5,-3,4915139,5],[5,-3,3,13036543,1.8]]){let et=new vi(Rt,O);et.position.set(ht,nt,yt),e.add(et)}let s=(ht,nt=.28,yt=.36)=>new xi({color:ht,metalness:nt,roughness:yt}),o=s(349763),a=s(1450024),l=s(16102230,.68,.24),c=s(10929350,.75,.2),h=new _n({color:5046177}),u=s(2699838,.08,.86),f=new ds(new Uint8Array([255,50,255,255,255,210,255,255,255,210,255,255,255,50,255,255]),2,2);f.wrapS=f.wrapT=ss,f.repeat.set(32,46),f.magFilter=an,f.minFilter=Pu,f.generateMipmaps=!0,f.needsUpdate=!0,u.bumpMap=f,u.bumpScale=.007;function d(ht,nt,yt=0,Rt=0,O=0){return nt.position.set(yt,Rt,O),ht.add(nt),nt}let x=(ht,nt,yt,...Rt)=>d(ht,new Ie(nt,yt),...Rt),v=(...ht)=>bm(new Gc(...ht)),m=new Map;function p(ht,nt,yt,Rt,O,et,st,ot,J=.04){let ft=[et,st,ot,J].join();return m.has(ft)||m.set(ft,v(et,st,ot,J>.15?2:1,J)),x(ht,m.get(ft),nt,yt,Rt,O)}let _=[],y=[];function g(ht){let nt=[[u,.51,.97,.56,.238,0,.22],[a,.255,.82,.072,.035,.275,.06],[l,.094,.82,.018,.008,.318,.04]].map(([st,ot,J,ft,dt,_t,qt])=>{let Wt=new Ln(v(ot,J,ft,1,dt),st,14);return Wt.instanceMatrix.setUsage(zu),Wt.frustumCulled=!1,ht.add(Wt),{mesh:Wt,height:J,z:_t,extra:qt}}),yt=[],Rt=new de,O=new de,et=new de;return y.push(()=>{ht.updateMatrixWorld(!0),et.copy(ht.matrixWorld).invert(),yt.forEach(({joint:st,length:ot,thumb:J},ft)=>{Rt.multiplyMatrices(et,st.matrixWorld);for(let{mesh:dt,height:_t,z:qt,extra:Wt}of nt)O.makeScale(J&&qt===0?1.12:1,(ot+Wt)/_t,1).setPosition(0,ot*.49,qt),dt.setMatrixAt(ft,O.premultiply(Rt))});for(let{mesh:st}of nt)st.instanceMatrix.needsUpdate=!0}),yt}function b(ht){let nt=d(r,new qe,ht*4.55,-.32);nt.scale.x=-ht;let yt=g(nt);p(nt,u,0,-.59,0,2.32,2.36,.84,.4),p(nt,u,0,-1.94,0,1.89,1.34,.82,.35),p(nt,a,0,-2.09,0,2.02,.76,.96,.18),p(nt,o,0,-2.37,0,2.04,.065,.99,.032),p(nt,o,0,-1.45,.51,1.49,1.49,.15,.12),p(nt,c,-.16,-1.45,.61,.65,.81,.09),p(nt,a,.42,-1.42,.62,.27,.32,.08),p(nt,h,.41,-1.77,.62,.19,.065,.06),p(nt,c,0,-2.19,.58,.44,.31,.24);let Rt=new Ln(new je(.105,.064,.035),l,18);for(let et=0;et<18;et++)Rt.setMatrixAt(et,new de().makeTranslation(et%2?.64:-.64,-2+Math.floor(et/2)*.14,.6));nt.add(Rt);for(let et=0;et<5;et++){let st=et===4,ot=st?.95:(et-1.5)*.55,J=st?-.93:[.26,.45,.48,.4][et],ft=d(nt,new qe,ot,J);ft.rotation.z=[.19,.074,-.025,-.14,-.87][et];let dt=new pr([[ot,J,.27],[ot*.91,st?-.71:J-.23,.47],[(et-2)*.27,-.43,.51],[(et-2)*.23,-.8,.6]].map(F=>new k(...F)));x(nt,new bs(dt,14,.028,6,!1),l);let _t=st?[.97,.81]:[.97,.82,.59],qt=0,Wt=[];for(let F of _t){let C=F*[.77,.96,1.05,.92,1][et];ft=d(ft,new qe,0,qt),Wt.push(ft),yt.push({joint:ft,length:C,thumb:st}),qt=C}p(ft,h,0,qt-.16,.34,.16,.12,.038),_.push(Wt)}let O=new Map;for(let et of[...nt.children])!et.isMesh||et.isInstancedMesh||(et.updateMatrix(),O.has(et.material)||O.set(et.material,[]),O.get(et.material).push(et.geometry.clone().applyMatrix4(et.matrix)),nt.remove(et));for(let[et,st]of O)x(nt,Mm(st),et);return nt}let E=[b(-1),b(1)],w=dd.map(()=>d(r,new qe)),T=Array.from({length:10},(ht,nt)=>p(w[0],nt<5?o:a,(nt-4.5)*.37,0,0,.265,1,.31)),S=[];for(let ht of[-1,1]){let nt=new pr([new k(ht*4.4,-1.55,1.1),new k(ht*2.48,-1.42,1.25),new k(ht*1.69,-.07,1.6),new k(0,0,1.75)]);x(w[1],new bs(nt,36,.025,6,!1),o);for(let yt=0;yt<3;yt++)S.push([nt,x(w[1],new Ms(.105,10,8),l),yt/3])}p(w[1],a,0,0,1.74,2.02,1.18,.23,.14);let M=new Ln(v(.57,.45,.43,1,.045),s(16777215),60);w[2].add(M);let L=new de,R=new ee,I=new ur({color:349763,opacity:.4,transparent:!0}),D=[5,8,6,4,1],U=[],B=[],Y=[];D.forEach((ht,nt)=>{U=Array.from({length:ht},(yt,Rt)=>{let O=x(w[3],new Ms(.14,10,8),o,(nt-2)*1.65,(Rt-(ht-1)*.5)*.58,Math.sin(Rt*1.6)*.62);return B.push([O,nt]),U.forEach(et=>Y.push(et.position,O.position)),O})}),w[3].add(new ms(new be().setFromPoints(Y),I));let H=new Ln(new je(.11,1,.17),o,39);w[4].add(H);let rt=Ba(.56),ut=1;function it(){t.setPixelRatio(ut*Math.min(devicePixelRatio,1.65,880/Math.max(1,n.clientWidth))),t.setSize(n.clientWidth,n.clientHeight,!1)}let gt=new ResizeObserver(it);gt.observe(n),it();let wt=0,q=0;n.onpointermove=ht=>{let nt=n.getBoundingClientRect();wt=(ht.clientX-nt.left)/nt.width-.5,q=(ht.clientY-nt.top)/nt.height-.5},n.onpointerleave=()=>{wt=q=0};let St=0,j=-1;function lt(ht,nt,yt,Rt,O){let et=rt(performance.now());et!==ut&&(ut=et,it());let st=1-Math.exp(-Rt*9);St+=(nt-St)*st,r.rotation.y+=(wt*.45+.057*Math.sin(ht*.73)-r.rotation.y)*st,r.rotation.x+=(q*.35-r.rotation.x)*st,w.forEach((J,ft)=>{let dt=St-ft;J.visible=Math.abs(dt)<.98,J.scale.setScalar(Math.max(.01,1-Math.abs(dt))),J.rotation.y=dt*1.52});let ot=Xo.smoothstep(St,1,2);E.forEach((J,ft)=>{let dt=ft?1:-1,_t=.965-ot*.32;J.scale.set(-dt*_t,_t,_t),J.position.x=dt*(4.55+ot*1.43),J.position.y=-.24+.13*Math.sin(1.3*ht+ft),J.rotation.set(-.1+.16*Math.cos(ht+ft),-dt*(.29+.17*Math.sin(ht+ft)+ot*.37),dt*(.14+.05*Math.sin(ht+ft)))}),_.forEach((J,ft)=>{let dt=.5+.47*Math.sin(ht*1.93+ft*1.31);J.forEach((qt,Wt)=>qt.rotation.x=-(.095+dt*(Wt?.71:.35)));let _t=1.8*(dt+.15)+(yt?.31*Math.sin(ht*21+ft):0);T[ft].scale.y=Math.max(.055,_t),T[ft].position.y=-1.12+T[ft].scale.y*.5});for(let J of y)J();if(w[1].visible&&S.forEach(([J,ft,dt])=>J.getPoint((dt+ht*.57)%1,ft.position)),w[2].visible&&M.material.emissive.setRGB(.025*O,.36*O,.17*O),w[2].visible&&j!==Math.floor(ht*3)){j=Math.floor(ht*3);for(let J=0;J<60;J++){let ft=J%10,dt=Math.floor(J/10),_t=.5+.49*Math.sin(ft*1.31+Math.floor(ht*3-dt)*.34);M.setMatrixAt(J,L.makeTranslation((ft-4.5)*.66,(2.5-dt)*.56,_t)),M.setColorAt(J,R.setHSL(.45,.69,.086+_t*.32))}M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0,w[2].rotation.x=-.22}if(w[3].visible&&B.forEach(([J,ft])=>{let dt=Math.abs(ht*2.4%6-ft)<.6;J.material=dt?l:o,J.scale.setScalar(dt?1.45:1)}),w[4].visible){for(let J=0;J<H.count;J++){let ft=.16+1.62*Math.abs(Math.sin(ht*4+J*.28)*Math.sin(J*.63));H.setMatrixAt(J,L.makeScale(1,ft,1).setPosition((J-19)*.17,-.64,0))}H.instanceMatrix.needsUpdate=!0}t.render(e,i)}function pt(){gt.disconnect(),n.onpointermove=n.onpointerleave=null,e.traverse(ht=>{ht.isInstancedMesh&&ht.dispose(),ht.geometry?.dispose(),ht.material?.dispose()}),f.dispose(),t.dispose()}return{draw:lt,destroy:pt}}var eb=["M7 16V9a1.3 1.3 0 0 1 2.6 0V4a1.3 1.3 0 0 1 2.6 0V8V3a1.3 1.3 0 0 1 2.6 0V8V5a1.3 1.3 0 0 1 2.6 0V14L20 12Q23 11 21 15L17 21H9L4 14Q3 11 7 13M11 14h3v3h-3z","M4 9Q12 1 20 9M6 12Q12 6 18 12M9 15Q12 12 15 15M11 18a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M4 6a8 3 0 1 1 16 0a8 3 0 1 1 -16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0","M12 4Q8 0 6 6Q1 7 4 12Q1 17 6 18Q8 23 12 20Q17 23 18 18Q23 17 20 12Q23 7 18 6Q16 0 12 4v16M6 6q0 4 3 4M18 6q0 4 -3 4M6 18q0 -4 3 -4M18 18q0 -4 -3 -4","M3 10H7L12 5V19L7 14H3ZM15 9q3 3 0 6M18 6q6 6 0 12"];function wm(){let n=document.querySelector("#process");n.innerHTML=`<div class="pipeline">
    <small>Gesture gloves\u3000/\u3000Simulated readings</small>
    <h2>Two hands, <em>one voice.</em></h2>
    <div class="steps">${dd.map(([R],I)=>`${I?'<i aria-hidden="true"></i>':""}<button><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${eb[I]}"/></svg>${R}</button>`).join("")}</div>
    <div class="instrument" aria-hidden="true">
      <svg class="signal" viewBox="0 0 600 200">${jM().map(R=>"<g>"+R+"</g>").join("")}</svg>
      <canvas></canvas>
      <div class="meter"></div>
    </div>
    <div class="process-actions"><button class="calibrate" aria-pressed="true">Calibration on</button><button class="sample">Hold to sample</button><span></span></div>
    <p aria-live="polite"></p>
    <button class="read-case">Explore the gloves \u2197</button>
  </div>`;let t=n.querySelectorAll(".steps button"),e=n.querySelectorAll(".signal>g"),i=n.querySelector("p"),r=n.querySelector("canvas"),s=n.querySelector(".meter"),o=n.querySelector(".calibrate"),a=n.querySelector(".process-actions span"),l=()=>document.documentElement.classList.contains("still"),c=()=>l()||matchMedia("(max-height:660px)").matches,h=-1,u=!1,f=0,d=0,x=0,v=!1,m,p=!1,_=n.querySelector(".sample"),y=null,g=0;function b(R){y=null,g=0,_.style.removeProperty("--fill"),_.textContent=R?"Sample again":"Hold to sample",a.textContent=R?"60 simulated frames":"96,500 frames"}function E(){if(!(h!==2||y!==null)){if(l()||p)return b(!0);y=performance.now(),_.textContent="Sampling\u2026"}}function w(){y!==null&&b(!1)}_.onpointerdown=R=>{R.button!==0||!R.isPrimary||(_.setPointerCapture(R.pointerId),E())},_.onlostpointercapture=w,_.onpointercancel=w,_.onblur=w,_.onclick=R=>{R.detail||b(!0)},_.onkeydown=R=>{[" ","Enter"].includes(R.key)&&(R.preventDefault(),R.repeat||E())},_.onkeyup=R=>{[" ","Enter"].includes(R.key)&&w()},window.addEventListener("blur",w);function T(R){if(h===R)return;let I=Math.sign(R-h);w(),h=R,_.hidden=R!==2,t.forEach((D,U)=>{D.setAttribute("aria-pressed",R===U),D.previousElementSibling?.classList.toggle("linked",U<=R),e[U].classList.toggle("active",R===U)}),i.textContent=dd[R][1],!l()&&u&&i.animate([{opacity:0,transform:"translateX("+I*18+"px)"},{opacity:1,transform:"none"}],{duration:340,easing:"ease-out"}),o.hidden=R!==0,s.textContent=["10 \xD7 FLEX","BLE","","","Thank you"][R],s.dataset.stage=R,a.textContent=[v?"Raw signal":"Filtered signal","2 \xD7 ESP32","96,500 frames","15 labels","Text \u2192 speech"][R]}o.onclick=()=>{v=!v,o.setAttribute("aria-pressed",!v),o.textContent=v?"Calibration off":"Calibration on",a.textContent=v?"Raw signal":"Filtered signal",e[0].querySelectorAll("rect.pin").forEach((R,I)=>R.setAttribute("height",Math.max(6,24+I%4*16+(v?Math.sin(I*2)*28:0))))},n.querySelector(".read-case").onclick=()=>window.openProject("gloves"),n.querySelector(".steps").onkeydown=R=>{let I=Array.from(t).indexOf(R.target),D={ArrowRight:I+1,ArrowLeft:I-1,Home:0,End:4}[R.key];t[D]&&(R.preventDefault(),t[D].focus({preventScroll:!0}),t[D].click())},t.forEach((R,I)=>R.onclick=()=>{if(c())return T(I);let D=n.offsetHeight-n.firstElementChild.offsetHeight;window.scrollBy({top:n.getBoundingClientRect().top+D*I/4,behavior:"smooth"})});function S(){if(c())return;let R=n.offsetHeight-n.firstElementChild.offsetHeight;R>0&&T(Math.max(0,Math.min(4,Math.round(-4*n.getBoundingClientRect().top/R))))}function M(R){let I=d?Math.min(.08,(R-d)/1e3):.016;x+=I,d=R,y!==null&&(g=Math.min(1,Math.max(0,(R-y)/1100)),_.style.setProperty("--fill",g),g===1&&b(!0)),m.draw(x,h,v,I,g),f=requestAnimationFrame(M)}function L(){S(),cancelAnimationFrame(f),d=0;let R=u&&!l()&&!document.hidden&&!p;if(R||w(),n.classList.toggle("in-view",R),R)try{m??=tb(r),f=requestAnimationFrame(M)}catch(I){p=!0,console.warn("Using glove diagrams",I)}n.classList.toggle("spatial",!!m&&!p&&!l())}T(0),mn(n,S),window.addEventListener("motionchange",L),window.addEventListener("resize",S),document.addEventListener("visibilitychange",L),r.addEventListener("webglcontextlost",R=>{R.preventDefault(),p=!0,L()}),r.addEventListener("webglcontextrestored",()=>{p=!1,L()}),window.addEventListener("pagehide",()=>{cancelAnimationFrame(f),m?.destroy(),m=null}),window.addEventListener("pageshow",L),new IntersectionObserver(([R])=>{u=R.isIntersecting,L()}).observe(n)}var Si=[{id:"flipx",title:"FlipX Zero",rank:"A",suit:"\u2660",field:"Embedded systems",repo:"FlipX-Zero",tools:"ESP32-S3 \xB7 KiCad \xB7 Arduino C++",story:"I wanted to see how much I could fit into a handheld device with six buttons and a tiny screen. Inspired by Flipper Zero, I drew the schematic in KiCad and built a breadboard prototype with Vijayalakshmi K and Harini C, with guidance from a Camware mentor.",result:"We added messaging over Wi-Fi and Bluetooth LE. The 20-character limit fits one OLED line and one default BLE notification. The design keeps NFC, infrared and microSD. We retired the damaged radio and separate RFID reader.",photo:"flipx.jpg",caption:"Earlier prototype with the six-button keypad and OLED, before hardware revisions.",demo:"OLED preview",actions:["Wi-Fi","BLE","NFC","Storage"],output:[`WI-FI  /  UDP
Hello, world!`,`BLE  /  UART
Ready to pair`,`PN532  /  I\xB2C
Waiting for tag`,`MICROSD  /  SPI
Card mounted`]},{id:"gloves",title:"Gesture Gloves",rank:"K",suit:"\u2665",field:"Machine learning",repo:"Dual-Hand-Gesture-Recognition",tools:"ESP32 \xB7 Python \xB7 TensorFlow \xB7 BLE",story:"A sign can depend on what both hands are doing. My team built two gloves with ten flex sensors and two MPU6050 motion sensors. I trained a neural network to turn paired poses into text and spoken phrases.",result:"We collected 96,500 paired frames across 15 labels, including rest. On 26,000 frames from held-out recordings, the ANN reached 92.86% accuracy and the random forest reached 94.82%. I plan to test new wearers and try an LSTM for gestures that change over time.",photo:"gloves.jpg",caption:"The left and right sensor gloves with independent wireless controllers.",demo:"Simulated flex inputs \xB7 ANN \xB7 output",actions:["Open hand","Point","Namaste","Rest"],output:["OPEN_HAND  \u2192  \u201CHi\u201D","POINT  \u2192  \u201CYou\u201D","NAMASTE  \u2192  \u201CThank you\u201D","REST  \u2192  Silence"]},{id:"dopayment",title:"DoPayment",rank:"Q",suit:"\u2666",field:"Full stack",tools:"React \xB7 Node.js \xB7 PostgreSQL",story:"As the sole web developer on a fintech team, I built a 3D website, an ERP shared by trading partners and the backend API. The design challenge was explaining how one sale affects three different businesses.",result:"I turned a \u20B91,000 sale into a scroll-controlled payment walkthrough. This simplified example shows how the total stays balanced as money moves to the manufacturer, distributor and retailer. The percentages are illustrative.",demo:"Simulated payment split \xB7 60 / 25 / 15",actions:["\u20B9500","\u20B91,000","\u20B92,000"],output:[500,1e3,2e3].map(n=>"Manufacturer \u20B9"+n*.6+`
Distributor \u20B9`+n*.25+"  \xB7  Retailer \u20B9"+n*.15)},{id:"riscv",title:"RISC-V Linux",rank:"J",suit:"\u2663",field:"Systems",repo:"RISC-V-Embedded-Linux",tools:"OpenSBI \xB7 U-Boot \xB7 Linux \xB7 QEMU",story:"In a RISC-V workshop I compiled the firmware, bootloader and kernel, assembled a Debian root filesystem and packaged it into a virtual SD image. Each stage had to hand control to the correct next component.",result:"I booted the guest in QEMU and checked its web service. My public notes trace the boot sequence and include a reconstructed verification script and demo page.",demo:"Boot sequence \xB7 step through or replay",actions:["OpenSBI","U-Boot","Linux","Debian"],output:[`01  /  Firmware
Prepare supervisor services`,`02  /  Bootloader
Load the kernel and device tree`,`03  /  Kernel
Discover devices and mount root`,`04  /  Userspace
Start networking and HTTP`]},{id:"camware",title:"Camware",rank:"X",suit:"\u2660",field:"PCB engineering",repo:"Camware-Electronics-Internship",tools:"SMT \xB7 Through-hole assembly \xB7 KiCad",story:"During my month at Camware Technologies in Chennai, I followed boards from component inspection to functional testing. I practised hand soldering and learned to trace faults with a digital multimeter.",result:"Under supervision, I helped assemble and test three types of control board, tested a fourth and studied a fifth. In a separate KiCad exercise I laid out a buck converter and checked component clearance in 3D.",photo:"meter.jpg",caption:"Checking connections at the assembly bench.",demo:"Training gallery",actions:["Testing","Layout"],output:["meter.jpg","buck.png"]},{id:"arm",title:"Robotic Arm",rank:"IX",suit:"\u2665",field:"Future concept",tools:"6DOF \xB7 Motion tracking \xB7 Edge AI",story:"For my sixth semester, I plan to use a single glove to guide a six-axis robotic arm. The glove would turn finger and wrist movements into control signals.",result:"I want to test on-device inference on the ESP32 and measure the delay from a hand movement to a motor command. The interactive drawing demonstrates the idea. Hardware and model testing are still ahead.",demo:"Planned \xB7 illustrative six-axis rig"}],ei=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join(""),$e=n=>'<path d="'+n+'"/>',en=(n,t,e)=>`<circle cx="${n}" cy="${t}" r="${e}"/>`,un=(n,t,e,i,r=3)=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" rx="${r}"/>`;function nb(n){let t=r=>'<g fill="var(--dc-surface)">'+r+"</g>",e=(r,s,o,a)=>ei(a,l=>$e("M"+r+" "+(s+l*3)+"h"+o)),i=$e("M29 147v-12L14 108V65q4-9 10 0v26h3V47q5-9 10 0v39h3V37q5-9 10 0v49h3V48q5-9 10 0v56l14-16q15-7 11 6l-22 37v16Z")+un(32,108,27,19)+e(36,112,19,4)+ei(4,r=>en(19+r*13,[70,54,44,56][r],2.4)+$e("M"+(19+r*13)+" "+[73,57,47,59][r]+"V96L45 108"))+e(29,136,37,4);switch(n){case"flipx":return'<g transform="rotate(-13 100 100)">'+t(un(11,69,178,82,19)+un(11,59,178,82,19))+un(16,64,168,72,14)+un(24,74,78,51)+un(29,79,68,41)+$e("M36 101h10l7-14 10 24 11-20 7 10h10")+[[140,80],[140,118],[121,99],[159,99],[140,99],[172,122]].map(([r,s])=>en(r,s,7)+en(r,s,5)).join("")+ei(43,r=>$e("M"+(36+r*3)+" 142l-3 8"))+ei(3,r=>$e("M"+(106-r*6)+" "+(48-r*8)+"q"+(7+r*6)+" -"+(6+r*6)+" "+(14+r*12)+" 0"))+"</g>";case"gloves":return'<g transform="translate(4 9)">'+t(i)+'</g><g transform="translate(196 9) scale(-1 1)">'+t(i)+"</g>"+$e("M72 57q27-26 56 0M79 65q21-20 42 0M86 73q14-13 28 0");case"dopayment":return ei(3,r=>$e("M100 102v12H"+(47+r*53)+"v16")+t(un(26+r*53,130,42,30))+e(33+r*53,137,28,3)+en(36+r*53,152,1))+t(en(100,65,41))+en(100,65,36)+en(100,65,32)+$e("M85 46h30M85 55h30M87 46c25 0 24 21 0 21l21 20");case"riscv":return[32,8,-16].map(r=>`<g transform="translate(0 ${r})">${t($e("M17 90l83-43 83 43v11l-83 43-83-43Z"))}${$e("M17 90l83 43 83-43M100 133v11")}${ei(19,s=>$e("M"+(24+s*4)+" "+(95+s*2)+"v8"))}</g>`).join("")+$e("M69 67l18 8-18 9M94 83h29");case"camware":return'<g transform="rotate(-15 100 100)">'+t(un(55,55,90,90))+un(60,60,80,80)+t(un(75,75,50,50))+un(79,79,42,42)+e(86,88,28,9)+ei(4,r=>`<g transform="rotate(${r*90} 100 100)">${ei(8,s=>un(65+s*9,47,6,8,0)+$e("M"+(68+s*9)+" 47v-9l6-5v-9")+en(74+s*9,21,2.5))}</g>`)+"</g>";case"arm":return t(un(21,162,85,13)+un(29,150,68,12)+$e("M42 150v-27l41-73 24 10-31 72v18Z")+$e("M83 68l55 29 13-19-50-37Z")+en(60,129,22)+en(93,55,18)+en(145,88,13))+en(60,129,14)+en(93,55,10)+en(145,88,7)+$e("M54 100l18-32M108 63l20 11")+'<g class="dc-claw">'+$e("M155 96l10 13-19 17-11-7 14-18M165 109l14 17-5 16-3-15-12-9M146 126l8 14 16 5-13-9-3-15")+"</g>"}}function Tm(n){return`<svg aria-hidden="true" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g stroke-width=".6" opacity=".5">${en(100,100,77)}${en(100,100,74)}${ei(64,t=>`<path transform="rotate(${t*360/64} 100 100)" d="M100 20v-${t%4?6:14}"/>`)}</g>${nb(n)}</svg>`}var pd=n=>String(n+1).padStart(2,"0"),Wc='<svg width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 9h21m-7-7 7 7-7 7"/></svg>';function ib(n){let t=`<span class="dc-rank" aria-hidden="true">${n.rank}<br>${n.suit}</span>`;return`<button class="dc-card" type="button" aria-haspopup="dialog">
    <span class="dc-face">${t}${t}<span class="dc-flourish" aria-hidden="true">\u2726</span>
    ${Tm(n.id)}<strong>${n.title}</strong><small>${n.field}</small></span></button>`}function rb(n,t){let e=["Base","Shoulder","Elbow","Roll","Pitch","Tool"];n.innerHTML=e.map((o,a)=>`<label>${o}<input type="range" min="-45" max="45" value="0"></label>`).join("");let i=[...n.querySelectorAll("input")],r=n.parentElement.querySelector("svg");function s(){let[o,a,l,c,h,u]=i.map(m=>+m.value),f=(m,p,_,y,g)=>`<g transform="translate(${m} ${p}) rotate(${_})">
      <rect x="-6" y="${-y}" width="12" height="${y}" rx="5" fill="#157057"/>
      <circle r="8" fill="#0c261e"/><circle r="3"/>${g}</g>`,d=`<g transform="translate(0 -16) rotate(${u})"><path d="M-10 -13V0H10V-13M0 0V5"/></g>`,x=f(0,-39,c,21,f(0,-21,h,16,d)),v=f(0,-56,81+l,39,x);r.innerHTML=`<path d="M42 164H124M54 164L61 147H105L112 164Z"/><g transform="translate(83 147) scale(${1+o/150} 1) skewX(${o/3})">`+f(0,0,-17+a,56,v)+"</g>",r.setAttribute("viewBox","-65 -5 320 240"),t.textContent=i.map((m,p)=>e[p]+" "+m.value+"\xB0").join(" \xB7 ")}n.oninput=s,s()}function sb(n,t,e){let i=n.querySelector(".dc-demo"),r=i.querySelector("output"),s=i.querySelector(".dc-chart");if(i.dataset.instrument=t.id,t.id==="camware"){let o=i.querySelector("img");o.src="assets/projects/"+t.output[e],o.alt=i.querySelector("figcaption").textContent=e?"KiCad preview of my practice buck converter layout.":t.caption,i.querySelector("figure").classList.remove("inspect"),i.querySelector(".dc-switch .inspect-zoom")?.setAttribute("aria-pressed","false");return}if(r.textContent=t.output[e],t.id==="gloves"){let o=["1111111111","9167991679","2323223232","5555555555"][e];s.innerHTML=`<svg viewBox="0 0 600 200" fill="none" stroke="currentColor">${fd()}${ei(10,a=>un(5+a*6,150-o[a]*10,4,o[a]*10))}</svg>`}t.id==="dopayment"&&(s.innerHTML=[60,25,15].map(o=>`<span style="--fraction:${o}%">${o}%</span>`).join("")),t.id==="riscv"&&(s.innerHTML=t.actions.map((o,a)=>`<span class="${a<=e?"booted":""}">${a<=e?"\u2713":"\u25CB"} ${o}</span>`).join("")),document.documentElement.classList.contains("still")||r.animate([{opacity:0,translate:"0 5px"},{opacity:1,translate:"0 0"}],{duration:300})}function ob(n,t,e,i){let r=t.photo?`<figure><img src="assets/projects/${t.photo}" alt="${t.caption}"><figcaption>${t.caption}</figcaption></figure>`:"",s=t.actions?t.actions.map((l,c)=>`<button data-step="${c}" aria-pressed="false">${l}</button>`).join(""):'<input type="range" min="-110" max="50" value="0" aria-label="Wrist angle">',o=Si[(e+1)%Si.length];n.innerHTML=`<div class="dc-toolbar">
    <span aria-hidden="true">${t.rank} ${t.suit}</span>
    <small>Case study &nbsp; ${pd(e)} / ${pd(Si.length-1)}</small>
    <button class="dc-next" aria-label="Next case study, ${o.title}"><span>${o.title}</span>${Wc}</button>
    <button class="dc-close" aria-label="Close case study" autofocus>\xD7</button>
    </div><div class="dc-sheet">
    <div class="dc-notes">
      <small>${t.field}</small>
      <h2 id="dc-title">${t.title}</h2>
      <ul>${t.tools.split(" \xB7 ").map(l=>"<li>"+l+"</li>").join("")}</ul>
      <p>${t.story}</p><p>${t.result}</p>
      ${t.repo?`<a href="https://github.com/abishek-c24/${t.repo}" target="_blank" rel="noopener noreferrer">View on GitHub ${Wc}</a>`:""}
    </div>
    <div class="dc-demo">
      ${r||Tm(t.id)}
      <div class="dc-chart" aria-hidden="true"></div>
      <small>${t.demo}</small><div class="dc-switch">${s}</div>
      ${t.id!=="camware"?'<output aria-live="polite"></output>':""}
    </div></div>`,n.querySelector(".dc-close").onclick=()=>n.requestDismiss(),n.querySelector(".dc-next").onclick=()=>{i(e+1),n.querySelector(".dc-next").focus({preventScroll:!0})};let a=n.querySelector("output");if(t.id==="arm")rb(n.querySelector(".dc-switch"),a);else{let l=n.querySelectorAll("[data-step]"),c,h=u=>{l.forEach((f,d)=>f.setAttribute("aria-pressed",u===d)),sb(n,t,u)};if(l.forEach((u,f)=>u.onclick=()=>{clearInterval(c),h(f)}),h(t.id==="dopayment"?1:0),t.id==="camware"||t.id==="riscv"){let u=document.createElement("button");if(n.querySelector(".dc-switch").append(u),t.id==="camware"){let f=n.querySelector("figure"),d=f.querySelector("img");u.textContent="Inspect +",u.className="inspect-zoom",u.setAttribute("aria-pressed","false"),u.onclick=()=>{let x=f.classList.toggle("inspect");u.setAttribute("aria-pressed",x)},f.onpointerdown=f.onpointermove=x=>{if(!f.classList.contains("inspect")||document.documentElement.classList.contains("still"))return;let v=f.getBoundingClientRect();d.style.transformOrigin=(x.clientX-v.x)/v.width*100+"% "+(x.clientY-v.y)/v.height*100+"%"}}else u.textContent="Replay",u.onclick=()=>{if(clearInterval(c),document.documentElement.classList.contains("still"))return h(3);let f=0;h(0),c=setInterval(()=>{if(!u.isConnected||!n.open||document.documentElement.classList.contains("still"))return clearInterval(c);h(++f),f===3&&clearInterval(c)},780)}}}n.open||n.showModal(),n.scrollTop=0}function Em(){let n=document.getElementById("work");n.innerHTML=`<div class="dc-wrap" role="region" aria-roledescription="carousel" aria-label="Selected projects">
    <h2>Selected projects.</h2>
    <div class="dc-arc">${Si.map(ib).join("")}</div>
    <div class="dc-controls"><button aria-label="Previous project">${Wc}</button>
    <button class="dc-open">View project &nbsp; \u2197</button>
    <button aria-label="Next project">${Wc}</button></div>
    <div class="dc-page" role="status"></div></div>`;let t=document.createElement("dialog");t.className="dc-modal",t.setAttribute("aria-labelledby","dc-title"),document.body.append(t);let e=!1,i,r;function s(p){if(!r||document.documentElement.classList.contains("still"))return null;i?.cancel();let _=t.getBoundingClientRect(),y=r,g={transform:"translate("+(y.x+y.width/2-_.x-_.width/2)+"px,"+(y.y+y.height/2-_.y-_.height/2)+"px) scale("+y.width/_.width+","+y.height/_.height+")",opacity:.1};return i=t.animate([g,{transform:"none",opacity:1}],{duration:p?300:480,direction:p?"reverse":"normal",easing:p?"ease-out":"cubic-bezier(.18,.8,.22,1)"}),i}t.requestDismiss=()=>{if(e)return;let p=s(!0);if(!p)return t.close();e=!0,p.onfinish=()=>{t.close(),e=!1}},t.oncancel=p=>{p.preventDefault(),t.requestDismiss()},t.onclick=p=>{p.target===t&&t.requestDismiss()};let o=n.querySelector(".dc-arc"),a=Array.from(o.children),[l,c,h]=n.querySelectorAll(".dc-controls button"),u=0,f=null,d=!1;function x(p){u=(p+a.length)%a.length,a.forEach((_,y)=>{let g=(y-u+9)%6-3,b=Math.abs(g);_.style.setProperty("--dc-pos",g),_.style.setProperty("--dc-depth",b),_.style.zIndex=String(4-b),_.dataset.depth=b,_.tabIndex=b===0?0:-1,_.inert=b===3,_.setAttribute("aria-current",b===0?"true":"false")}),n.querySelector(".dc-page").textContent=pd(u)+" / 06   \xB7   "+Si[u].title}function v(p){if(e)return;let _=!t.open;if(_){let y=a[p].getBoundingClientRect();r=y.top<innerHeight&&y.bottom>0&&a[p].dataset.depth!=="3"?y:null}x(p),ob(t,Si[u],u,v),_&&s(!1)}window.openProject=p=>{let _=Si.findIndex(y=>y.id===p);_!==-1&&v(_)},l.onclick=()=>x(u-1),h.onclick=()=>x(u+1),c.onclick=()=>v(u),a.forEach((p,_)=>p.onclick=y=>{!y.defaultPrevented&&(!d||!y.detail)&&v(_)}),n.addEventListener("keydown",p=>{["ArrowLeft","ArrowRight"].includes(p.key)&&(p.preventDefault(),x(u+(p.key==="ArrowRight"?1:-1)),a.includes(p.target)&&a[u].focus({preventScroll:!0}))}),o.onpointerdown=p=>{p.isPrimary&&(f=p.clientX,d=!1,p.target.setPointerCapture(p.pointerId))},o.onpointercancel=()=>{f=null},o.onpointerup=p=>{if(f===null||!p.isPrimary)return;let _=p.clientX-f;Math.abs(_)>36&&(d=!0,x(u+(_<0?1:-1))),f=null},window.addEventListener("motionchange",()=>{document.documentElement.classList.contains("still")&&(i?.playState==="running"&&i.finish(),t.querySelector("output")?.getAnimations().forEach(p=>p.cancel()),o.querySelectorAll(".dc-spark").forEach(p=>{p.getAnimations().forEach(_=>_.cancel()),p.remove()}))});let m=0;o.onpointermove=p=>{if(p.pointerType!=="mouse"||document.documentElement.classList.contains("still")||p.timeStamp-m<60)return;m=p.timeStamp;let _=o.getBoundingClientRect(),y=document.createElement("span");y.className="dc-spark",y.style.left=p.clientX-_.x+"px",y.style.top=p.clientY-_.y+"px",y.setAttribute("aria-hidden","true"),o.append(y),y.animate([{opacity:1},{opacity:0,transform:"translateY(35px) scale(0)"}],{duration:600}).onfinish=()=>y.remove()},x(0)}var ab={search:"M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0",cross:"M6 6l12 12M18 6 6 18",about:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 21v-2q0-5 7-5t7 5v2",process:"M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7M7 10v7h7",skills:"M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18",work:"M3 6h7l2 3h9v10H3z",archive:"M4 7l4-3h8l4 3v12H4zM4 8h16M9 12h6",experience:"M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 12v3",education:"M2 10l10-6 10 6-10 5zM6 13v5q6 4 12 0v-5M22 10v7",leadership:"M5 21V3q4-2 8 0t7 0v10q-4 2-7 0t-8 0",achievements:"M17 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0M8 13l-2 8 6-3 6 3-2-8",workshops:"M3 4h18v13H3zM12 17v4M8 21h8M7 13l4-4 3 3 4-5",contact:"M2 5h20v14H2zM2 6l10 8L22 6",lab:"M3 5h18v14H3zM7 9l3 3-3 3M13 15h4",project:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",enter:"M20 5v10H4m5-5-5 5 5 5"},$o=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${ab[n]}"/></svg>`;function Am(){let n=document.querySelector("#mainnav"),t=document.createElement("button");t.className="quick-trigger",t.setAttribute("aria-label","Search portfolio"),t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-keyshortcuts","Control+k Meta+k"),t.title="Search portfolio (Ctrl / \u2318 K)",t.innerHTML=$o("search"),n.append(t);let e=document.createElement("dialog");e.className="quick",e.setAttribute("aria-label","Find a section or project"),e.innerHTML=`
    <button class="perch" aria-label="Pick a random project">
      <img alt="" src="assets/perched.svg" draggable="false"><span aria-hidden="true">Pick a project</span>
    </button>
    <header>${$o("search")}
      <input type="search" role="combobox" aria-controls="matches" aria-autocomplete="list" aria-expanded="true" aria-label="Search portfolio" placeholder="Search portfolio\u2026" autocomplete="off" autofocus>
      <button aria-label="Close search">${$o("cross")}</button>
    </header>
    <div class="scopes" role="group" aria-label="Filter results">
      <button>All</button><button>Sections</button><button>Projects</button>
    </div>
    <div id="matches" role="listbox" aria-label="Results"></div>
    <p hidden>Try another name or category.</p>
    <footer><small role="status"></small>
      <span><kbd>\u2191</kbd><kbd>\u2193</kbd> Browse</span><span><kbd>\u21B5</kbd> Open</span><span><kbd>Esc</kbd> Close</span>
    </footer>`,document.body.append(e);let i=e.querySelector("input"),r=e.querySelector("#matches"),s=[...e.querySelectorAll(".scopes button")],o=[...[...n.querySelectorAll("a")].map(g=>[g.textContent,"Section",g.hash.slice(1),()=>g.click()]),["Code Room","Section","lab",()=>document.querySelector("#lab").scrollIntoView()],...Si.map(g=>[g.title,g.field,"project",()=>window.openProject(g.id)])],a=0,l,c,h=!1,u,f=()=>document.documentElement.classList.contains("still");function d(g,b=!1){if(l?.setAttribute("aria-selected","false"),l=g,!g)return i.removeAttribute("aria-activedescendant");i.setAttribute("aria-activedescendant",g.id),g.setAttribute("aria-selected","true"),b&&g.scrollIntoView({block:"nearest"})}function x(){let g=i.value.trim().toLowerCase();s.forEach((E,w)=>E.setAttribute("aria-pressed",w===a)),r.replaceChildren();for(let[E,w,T,S]of o){if(a&&a!==(T==="project"?2:1)||!(E+" "+w).toLowerCase().includes(g))continue;let M=document.createElement("div");M.id="match-"+r.childElementCount,M.setAttribute("role","option"),M.setAttribute("aria-selected","false"),M.innerHTML=$o(T)+"<span></span><small></small>"+$o("enter"),M.querySelector("span").textContent=E,M.querySelector("small").textContent=w,M.onpointermove=L=>{L.pointerType==="mouse"&&l!==M&&d(M)},M.onclick=()=>y(S),r.append(M)}r.scrollTop=0,d(r.firstElementChild);let b=r.childElementCount;e.querySelector("p").hidden=!!b,e.querySelector("[role=status]").textContent=b?b+" result"+(b===1?"":"s"):"No results"}let v=e.querySelector(".perch"),m;function p(){m?.cancel(),v.style.removeProperty("--lean")}e.onpointermove=g=>{if(f()||g.pointerType!=="mouse")return;let b=e.getBoundingClientRect(),E=(g.clientX-b.left)/b.width-.5;v.style.setProperty("--lean",Math.max(-1,Math.min(1,E*2))*7+"deg")},e.onpointerleave=p,v.onclick=()=>{let g=l?.textContent;i.value="",a=2,x();let b=[...r.children].filter(w=>w.textContent!==g),E=b[Math.floor(Math.random()*b.length)]||r.firstElementChild;E&&(d(E,!0),e.querySelector("[role=status]").textContent="Picked "+E.querySelector("span").textContent),i.focus({preventScroll:!0}),!f()&&(m?.cancel(),m=v.querySelector("img").animate([{transform:"none"},{transform:"translateY(-10%) rotate(-7deg)"},{transform:"translateY(2%) rotate(4deg)"},{transform:"none"}],{duration:430,easing:"ease-out"}))};function _(){document.querySelector("dialog[open]")||(c=n.classList.contains("open")?document.querySelector(".hamb"):document.activeElement,i.value="",a=0,x(),e.showModal(),i.focus({preventScroll:!0}),f()||(u=e.animate([{opacity:0,transform:"translateY(-12px) scale(.985)"},{opacity:1,transform:"none"}],{duration:230,easing:"ease-out"})))}function y(g){if(h)return;h=!0,p(),u?.cancel();function b(){e.close(),h=!1,c?.focus({preventScroll:!0}),g?.()}if(f())return b();u=e.animate([{opacity:1},{opacity:0,transform:"translateY(6px)"}],{duration:130,easing:"ease-in"}),u.onfinish=b}window.addEventListener("motionchange",()=>{f()&&(p(),u?.playState==="running"&&u.finish())}),t.onclick=_,i.oninput=x,s.forEach((g,b)=>g.onclick=()=>{a=b,x(),i.focus()}),e.querySelector("header button").onclick=()=>y(),e.oncancel=g=>{g.preventDefault(),y()},e.onclick=g=>{if(g.target!==e)return;let b=e.getBoundingClientRect();(g.clientX<b.left||g.clientX>b.right||g.clientY<b.top||g.clientY>b.bottom)&&y()},e.onkeydown=g=>{if(!g.isComposing){if(g.key==="Escape"){g.preventDefault(),g.stopPropagation(),y();return}if(g.target===i){if(g.key==="Enter"){g.preventDefault(),l?.click();return}!["ArrowDown","ArrowUp"].includes(g.key)||!l||(g.preventDefault(),d(g.key==="ArrowDown"?l.nextElementSibling||r.firstElementChild:l.previousElementSibling||r.lastElementChild,!0))}}},document.addEventListener("keydown",g=>{(g.metaKey||g.ctrlKey)&&g.key.toLowerCase()==="k"&&(g.preventDefault(),_())})}var Cm="1.3.32";function Dm(n,t,e){return Math.max(n,Math.min(t,e))}function lb(n,t,e){return(1-e)*n+e*t}function cb(n,t,e,i){return lb(n,t,1-Math.exp(-e*i))}function Rm(n,t){return(n%t+t)%t}var hb=.05,ub=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(n){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=n;let e=Dm(0,this.currentTime/this.duration,1);t=e>=1;let i=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=cb(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<hb&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(n,t,{lerp:e,duration:i,easing:r,onStart:s,onUpdate:o}){this.from=this.value=n,this.to=t,this.lerp=e,this.duration=i,this.easing=r,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function db(n,t){let e;return function(...i){clearTimeout(e),e=setTimeout(()=>{e=void 0,n.apply(this,i)},t)}}var fb=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(n,t,{autoResize:e=!0,debounce:i=250}={}){this.wrapper=n,this.content=t,e&&(this.debouncedResize=db(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Nm=class{events={};emit(n,...t){let e=this.events[n]||[];for(let i=0,r=e.length;i<r;i++)e[i]?.(...t)}on(n,t){return this.events[n]?this.events[n].push(t):this.events[n]=[t],()=>{this.events[n]=this.events[n]?.filter(e=>t!==e)}}off(n,t){this.events[n]=this.events[n]?.filter(e=>t!==e)}destroy(){this.events={}}},Lm=40,pb=.875,mb=new Set(["button","checkbox","image","reset","submit"]);function gb(n,t){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&mb.has(n.type)?t===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function xb({key:n,shiftKey:t},e,i,r){if(t&&n!==" ")return;let s=e*pb;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:Lm};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:Lm,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-s};if(n==="PageDown")return{deltaX:0,deltaY:s};if(n===" ")return{deltaX:0,deltaY:t?-s:s};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:r-i}}var yb=100/6,Xi={passive:!1};function Im(n,t){return n===1?yb:n===2?t:1}var vb=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Nm;constructor(n,t={wheelMultiplier:1,touchMultiplier:1}){this.element=n,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Xi),this.element.addEventListener("touchstart",this.onTouchStart,Xi),this.element.addEventListener("touchmove",this.onTouchMove,Xi),this.element.addEventListener("touchend",this.onTouchEnd,Xi)}on(n,t){return this.emitter.on(n,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Xi),this.element.removeEventListener("touchstart",this.onTouchStart,Xi),this.element.removeEventListener("touchmove",this.onTouchMove,Xi),this.element.removeEventListener("touchend",this.onTouchEnd,Xi)}onTouchStart=n=>{let{clientX:t,clientY:e}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})};onTouchMove=n=>{let{clientX:t,clientY:e}=n.targetTouches?n.targetTouches[0]:n,i=-(t-this.touchStart.x)*this.options.touchMultiplier,r=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:i,y:r},this.emitter.emit("scroll",{deltaX:i,deltaY:r,event:n})};onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})};onWheel=n=>{let{deltaMode:t}=n,{deltaX:e,deltaY:i}=n,r=Im(t,this.window.width),s=Im(t,this.window.height);e*=r,i*=s,e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:n})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Pm=n=>Math.min(1,1.001-2**(-10*n)),Zo=new WeakMap,Fm=class Um{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new ub;emitter=new Nm;dimensions;virtualScroll;static get(t){return Zo.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:i=t,smoothWheel:r=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:x=1,wheelMultiplier:v=1,autoResize:m=!0,prevent:p,virtualScroll:_,overscroll:y=!0,autoRaf:g=!1,anchors:b=!1,autoToggle:E=!1,allowNestedScroll:w=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:S=T,stopInertiaOnNavigate:M=!1,respectReducedMotion:L=!0,smoothKeyboard:R=!1}={}){window.lenisVersion=Cm,window.lenis||(window.lenis={}),window.lenis.version=Cm,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Pm:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:i,smoothWheel:r,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:x,wheelMultiplier:v,autoResize:m,prevent:p,virtualScroll:_,overscroll:y,autoRaf:g,anchors:b,autoToggle:E,allowNestedScroll:w,naiveDimensions:S,stopInertiaOnNavigate:M,respectReducedMotion:L,smoothKeyboard:R},this.dimensions=new fb(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new vb(i,{touchMultiplier:x,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Zo.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Zo.get(this.rootElement)===this&&Zo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(r=>{if(!(r instanceof HTMLAnchorElement&&r.href))return[];try{return[new URL(r.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let r=e.find(s=>i.host===s.host&&i.pathname===s.pathname&&s.hash);if(r){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=r,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(r=>i.host===r.host&&i.pathname!==r.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(gb(e[0],t.key))return;let i=this._pressedNode?.deref();if(e[0]===document.body&&i?.isConnected){e=[];for(let s=i;s;s=s.parentNode??s.host??null)e.push(s)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let r=xb(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Rm(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let i=t.targetTouches[0]??t.changedTouches[0];if(!i)return!1;let r=e.getRangeAt(0).getClientRects();if(r.length===0)return!1;let s=r[0],o=r[r.length-1],a=40,l=Math.hypot(i.clientX-s.left,i.clientY-s.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:i,deltaY:r,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:r,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=i===0&&r===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&r===0||this.options.gestureOrientation==="horizontal"&&i===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let f=Math.abs(i)>=Math.abs(r)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let d=e.slice(0,e.indexOf(this.rootElement)),x=this.options.prevent,v=E=>typeof x=="function"&&x?.(E)||E.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&E.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&E.hasAttribute?.("data-lenis-prevent-horizontal")||o&&E.hasAttribute?.("data-lenis-prevent-touch")||a&&E.hasAttribute?.("data-lenis-prevent-wheel")||l&&E.hasAttribute?.("data-lenis-prevent-keyboard"),m=d.find(E=>E instanceof HTMLElement&&(v(E)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(E,{deltaX:i,deltaY:r})));if(m){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!d.slice(d.indexOf(m)).some(E=>E instanceof HTMLElement&&v(E))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let p=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,_=!p&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!_){s.cancelable&&s.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let y=r;this.options.gestureOrientation==="both"?y=Math.abs(r)>Math.abs(i)?r:i:this.options.gestureOrientation==="horizontal"&&(y=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?y:r)>0||this.animatedScroll===this.limit&&(this._adopter?y:r)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let g=o&&this.options.syncTouch,b=o&&s.type==="touchend";b&&(y=Math.sign(y)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+y,{programmatic:!1,...g?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=e,i.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:i=!1,lock:r=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=t,x=e;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let v=null;if(typeof d=="string"?(v=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),v||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(v=d),v){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();x-=this.isHorizontal?b.left:b.top}let m=v.getBoundingClientRect(),p=getComputedStyle(v),_=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),y=getComputedStyle(this.rootElement),g=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);d=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(_)?0:_)-(Number.isNaN(g)?0:g)}}if(typeof d=="number"){if(d+=x,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let v=d-this.animatedScroll;v>this.limit/2?d-=this.limit:v<-this.limit/2&&(d+=this.limit)}}else d=Dm(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=Pm:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(v,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),s&&(this.targetScroll=v),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Zo.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let i=getComputedStyle(t),r=["auto","overlay","scroll"].includes(i.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(i.overflowY)&&t.scrollHeight>t.clientHeight,o=r&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Um({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:i}){let r=Date.now();t._lenis||(t._lenis={});let s=t._lenis,o,a,l,c,h,u,f,d,x,v;if(r-(s.time??0)>2e3){s.time=Date.now();let w=window.getComputedStyle(t);if(s.computedStyle=w,o=["auto","overlay","scroll"].includes(w.overflowX),a=["auto","overlay","scroll"].includes(w.overflowY),h=["auto"].includes(w.overscrollBehaviorX),u=["auto"].includes(w.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,d=t.scrollHeight,x=t.clientWidth,v=t.clientHeight,l=f>x,c=d>v,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=d,s.clientWidth=x,s.clientHeight=v,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=u}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,f=s.scrollWidth,d=s.scrollHeight,x=s.clientWidth,v=s.clientHeight,h=s.hasOverscrollBehaviorX,u=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical",p,_,y,g,b,E;if(m==="horizontal")p=Math.round(t.scrollLeft),_=f-x,y=e,g=o,b=l,E=h;else if(m==="vertical")p=Math.round(t.scrollTop),_=d-v,y=i,g=a,b=c,E=u;else return!1;return!E&&(p>=_||p<=0)?!0:(y>0?p<_:p>0)&&g&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Rm(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function Bm(n,t){let e=document.createElement("canvas");e.className="widow-back",e.setAttribute("aria-hidden","true"),n.prepend(e),n.classList.add("widow-stage");let i=e.getContext("2d"),r=document.createElement("canvas");r.className="widow-shadow",r.setAttribute("aria-hidden","true"),n.append(r);let s=r.getContext("2d"),o,a,l,c,h,u,f,d=!1,x,v,m=n.closest("footer"),p=(w,T,S)=>{let M=Math.max(0,Math.min(1,(S-w)/(T-w)));return M*M*(3-2*M)};function _(w,T,S,M,L){c=w,h=T,f=S,a=L,l=M,u=parseFloat(getComputedStyle(n).borderTopRightRadius),o=new Path2D,o.roundRect(0,0,w,T,u),r.width=Math.ceil(w*a),r.height=Math.ceil(T*a),e.width=Math.ceil((w*.48+M)*a),e.height=Math.ceil(2*M*a),Object.assign(e.style,{width:e.width/a+"px",height:e.height/a+"px",top:-M+"px"}),i.setTransform(a,0,0,a,-M*a,0);let R=M,I=M+w,D=Math.min(n.querySelector("h2").offsetTop*.43,T*.14),U=Math.max(17*S,u),B=R+T*.36,Y={x:I,y:B},H=[[0,.235*w,65*S,-1],[.6,.235*w,26*S,-1],[.92,.235*w,23*S,-1],[1.37,.24*w,-8*S,-.9],[1.74,.266*w,-19*S,-.1],[2.2,.315*w,D*.58,1],[3.28,.506*w,D,1],[4.12,.61*w,D*.86,1],[4.45,.611*w,D*.86,1],[5.48,.823*w,D*1.24,1],[5.75,.835*w,D*1.21,1],[6,.87*w,D*.83,1],[6.47,w-U,0,1],[6.72,w-U*.293,U*.293,1],[6.94,w,U,1],[7.44,w,T*.36,1],[7.7,w,T*.36,1],[8,w,T*.36,1]].map(([ut,it,gt,wt])=>({t:ut,x:it+M,y:R+gt,z:wt})),rt=innerWidth<=820;return{scale:S,anchor:Y,path:H,hangRestLen:T*(rt?.395:.76),fontSize:w*.2}}function y(w,T,S,M,L){s.save(),s.translate(w-l,T-l),s.scale(S,M);let R=s.createRadialGradient(0,0,0,0,0,1);R.addColorStop(0,"rgba(7,18,14,"+L+")"),R.addColorStop(1,"rgba(5,12,9,0)"),s.fillStyle=R,s.fillRect(-1,-1,2,2),s.restore()}function g(w){let{time:T,x:S,y:M,heading:L,sc:R,hanging:I}=w;if(!I){let U=n.getBoundingClientRect(),B=m.getBoundingClientRect();x=l+5-Math.max(0,U.top-Math.max(0,B.top)),v=l+c+Math.max(0,B.right-U.right-4)}if((T<2.2||e.style.visibility!=="hidden")&&(i.clearRect(l,0,e.width/a,e.height/a),e.style.visibility=T<2?"visible":"hidden"),d&&s.restore(),(d||!I)&&s.clearRect(0,0,r.width,r.height),d=!I,d){s.save(),s.scale(a,a),s.clip(o),s.globalAlpha=p(1.38,2.2,T)*(1-p(7.32,8,T));let U=S-Math.cos(L)*14*R,B=M-Math.sin(L)*14*R;y(U+13*R,B+15*R,47*R,38*R,.38),y(U+3*R,B+5*R,25*R,22*R,.57),y(S+5*R,M+4*R,21*R,16*R,.52)}let D=t.getContext("2d");if(T>=5.1){let U=Math.max(0,T-5.55);for(let B=0;B<4;B++){let Y=p(5.1+B*.2,5.66+B*.2,T),H=l+c*.82,rt=l+h*.158,ut=l+c*(B===0?.935:1),it=l+h*[0,.075,.2,.36][B],gt=Math.sin(U*25)*Math.exp(-U*3)*f*5;D.beginPath(),D.moveTo(H,rt),D.quadraticCurveTo(H+(ut-H)*Y*.42,rt+((it-rt)*.68+gt)*Y,H+(ut-H)*Y,rt+(it-rt)*Y),D.lineWidth=Math.max(.65,f*.7),D.strokeStyle="rgba(46,198,141,"+(.24+.42*Math.exp(-U*3))+")",D.stroke()}}if(I){let U=D.createRadialGradient(S,M-R*15,0,S,M-R*15,R*32);U.addColorStop(0,"rgba(255,46,15,.25)"),U.addColorStop(1,"rgba(255,16,5,0)"),D.fillStyle=U,D.fillRect(S-R*33,M-R*48,R*66,R*66)}return T>=1.74&&T<2.14&&(D.beginPath(),D.rect(0,0,t.width,l+p(1.74,2.01,T)*f*90),D.clip()),T<1.74?i:D}function b(w,T,S,M,L,R,I){if(T<2.15&&w.pair<2){let D=(w.side===1?.075:0)+w.pair*.22,U=p(.28+D,.73+D,T)*(1-p(1.39,2.15,T)),B=f*w.side,Y=(H,rt,ut)=>{H.x+=(rt-H.x)*U,H.y+=(ut-H.y)*U};Y(M,S.x+B*(14+w.pair*8),l-(17-w.pair*6)*f),Y(L,S.x+B*(25+w.pair*9),l-3*f),Y(R,S.x+B*(30+w.pair*9),l+f*(12+Math.sin(T*15+D*9)*3))}if(T<1.74&&w.pair<2&&L.y<l){let D=t.getContext("2d");D.save(),D.globalAlpha=p(.56+w.pair*.2,1.02+w.pair*.2,T),D.strokeStyle="#151c18",D.lineWidth=f*1.22,D.beginPath(),D.moveTo(L.x,L.y),D.lineTo(R.x,R.y),D.stroke(),D.restore()}if(d){let D=(U,B)=>U>=B?U:B*Math.exp(U/B-1);for(let[U,B]of[[M,16],[L,12],[R,8]])U.y=x+D(U.y-x,B*f),U.x=v-D(v-U.x,B*f);y(R.x+f,R.y+f,5*f,2.2*f,.52*(1-I*.7)),y(L.x+f*3,L.y+f*4,8*f,6*f,.19)}}function E(){e.remove(),r.remove(),n.classList.remove("widow-stage")}return{measure:_,begin:g,leg:b,destroy:E}}function Ns(n,t){if(!n)return()=>{};let e=t==="hero-wrap",i=e||t==="about-name",r=t==="card-drop",s=new AbortController,o={signal:s.signal},a=[],l,c,h=i?[...n.querySelectorAll(e?"span b,em":"span")]:[],u=h.map(P=>{let N=document.createElement("i");return N.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline",P.append(N),N}),f=document.createElement("canvas"),d=f.getContext("2d");f.className="widow",f.setAttribute("aria-hidden","true"),f.dataset.preset=t;let x=document.createElement("widow-point");x.setAttribute("aria-hidden","true"),x.style.cssText="position:absolute;left:0;top:0;width:0;height:0;pointer-events:none",n.append(f,x);let v=r?Bm(n,f):null,m=()=>document.documentElement.classList.contains("still"),p=document.createElement("canvas"),_=p.getContext("2d"),y=!1,g=0,b=0,E=1280,w=720,T=Math.min(window.devicePixelRatio||1,2),S=!1,M=1,L=!0,R=0,I=0,D,U=performance.now(),B={x:0,y:0,vx:0,active:!1},Y=0,H=0,rt=0,ut=0,it=0,gt=!1,wt={},q={angle:.08,angVel:0,length:0,lenVel:0,spin:0,spinVel:0,dropped:!1,impactFlash:0},St=6.2,j=7.05,lt=r?7.44:8.95,pt=r?8:9.45,ht=pt+1.95,nt=(P,N,X)=>Math.max(N,Math.min(X,P)),yt=(P,N,X)=>P+(N-P)*X,Rt=(P,N,X)=>{let V=nt((X-P)/(N-P),0,1);return V*V*(3-2*V)},O=P=>1-Math.pow(1-P,3);function et(P,N,X){let V=b,W=V+P,Z=b,tt=parseFloat(getComputedStyle(n).borderTopRightRadius)||8,xt=Math.max(tt,X*16),bt=Z+N*.22,Ft={x:W,y:bt};_.beginPath(),_.roundRect(V,Z,P,N,tt),_.fill();let Ct=[[0,W-P*.33,Z+14*X,-1],[1,W-P*.28,Z-5*X,.3],[2,W-P*.17,Z+9*X,1],[3.2,W-P*.115,Z+P*.095,1],[3.65,W-P*.12,Z+P*.099,1],[4.9,W-P*.07,Z+4*X,1],[5.6,W-xt,Z,.9],[6.1,W-xt*.293,Z+xt*.293,.65],[6.5,W,Z+xt,.2],[7.3,W-10*X,yt(Z+xt,bt,.45),-.75],[8.2,W+6*X,yt(Z+xt,bt,.76),.6],[lt,W,bt,1],[pt,W,bt,1]].map(([Xt,Jt,Qt,ne])=>({t:Xt,x:Jt,y:Qt,z:ne})),Yt=[.07,.18,.23].map((Xt,Jt)=>({revealAt:3.2+Jt*.16,x1:W-P*.115,y1:Z+P*.095,x2:Jt===2?W:W-P*Xt,y2:Jt===2?Z+P*Xt:Z,sag:6*X}));return{scale:X,anchor:Ft,path:Ct,webBridges:Yt,dewDrops:[{bridgeIdx:1,u:.52,r:2*X}],hangRestLen:Math.min(156*X,N*.32),fontSize:P*.2}}function st(){let P=n.clientWidth,N=n.clientHeight;if(!P||!N)return;T=Math.min(devicePixelRatio||1,2);let X=parseFloat(getComputedStyle(n).fontSize),V=i?X/(e?146:225):r?Math.min(nt(P/468,.62,1.52),innerWidth*(innerWidth<=820?.00178:.00112)):Math.min(P*.00132,.5);if(b=100*V,E=P+b*2,w=N+b*2+(i?X*(e?1.65:.72):0),r&&(w+=N*.26),f.width=Math.ceil(E*T),f.height=Math.ceil(w*T),Object.assign(f.style,{width:E+"px",height:w+"px",left:-b+"px",top:-b+"px"}),a.length=0,r){wt=v.measure(P,N,V,b,T);return}if(p.width=f.width,p.height=Math.ceil((N+b)*T),_.scale(T,T),l=null,!i){wt=et(P,N,V);return}let W={};for(let[me,Ce]of h.entries()){let Re=Ce.textContent[0],se=getComputedStyle(Ce);_.font=se.fontStyle+" "+se.fontWeight+" "+se.fontSize+" "+se.fontFamily;let Fe=b,Ne=b;for(let G=Ce;G&&G!==n;G=G.offsetParent)Fe+=G.offsetLeft;for(let G=u[me];G&&G!==n;G=G.offsetParent)Ne+=G.offsetTop;let ie=_.measureText(Re);_.fillText(Re,Fe,Ne),Ce.textContent.length>1&&_.fillText(".",Fe+ie.width+parseFloat(se.letterSpacing),Ne);let A=Fe-ie.actualBoundingBoxLeft,z=ie.actualBoundingBoxLeft+ie.actualBoundingBoxRight,K=Ne-ie.actualBoundingBoxAscent,Q=Ne+ie.actualBoundingBoxDescent;W[Re]={x:A,w:z,top:K,bottom:Q,h:Q-K,cx:A+z*.5,cy:(K+Q)*.5}}let Z=W.C,tt=Math.floor((Z.x+Z.w*.14)*T),xt=Math.floor(Z.cy*T),bt=_.getImageData(tt,xt,Math.ceil(Z.w*.65*T),Math.ceil((Z.h*.5+4)*T)),Ft={x:Z.cx,y:Z.bottom};for(let me=bt.height-1;me>=0;me--){let Ce=0,Re=0;for(let se=0;se<bt.width;se++)bt.data[(me*bt.width+se)*4+3]>70&&(Ce+=se,Re++);if(Re){Ft.x=(tt+Ce/Re)/T,Ft.y=(xt+me+1)/T;break}}let Ut=e?X*(P<400?.74:.94):V*96,Ct=W.A,Yt=W.b,Xt=W.i,Jt=W.s,Qt=W.h,ne=W.e,jt=W.k,$t=Z,De=[{t:0,x:Ct.x+Ct.w*.13,y:Ct.bottom-5*V,z:-.95,web:!1},{t:.55,x:Ct.x+Ct.w*.14,y:Ct.bottom-Ct.h*.28,z:-.65,web:!0},{t:1.05,x:Ct.cx-Ct.w*.08,y:Ct.top+Ct.h*.14,z:.35,web:!0},{t:1.45,x:Ct.cx+Ct.w*.14,y:Ct.top-2*V,z:.85,web:!0},{t:1.95,x:Ct.x+Ct.w*.84,y:Ct.cy+Ct.h*.08,z:.92,web:!0},{t:2.38,x:Yt.x+Yt.w*.36,y:Yt.bottom-Yt.h*.16,z:-.55,web:!0},{t:2.8,x:Yt.x+Yt.w*.94,y:Yt.top+Yt.h*.32,z:-.62,web:!0},{t:3.25,x:Xt.cx-2*V,y:Xt.top+3*V,z:.85,web:!0},{t:3.55,x:Xt.cx+Xt.w*.25,y:Xt.cy+Xt.h*.04,z:.95,web:!0},{t:4.02,x:Jt.cx,y:Jt.bottom-Jt.h*.22,z:-.78,web:!0},{t:4.42,x:Jt.cx+Jt.w*.22,y:Jt.top+Jt.h*.14,z:.75,web:!0},{t:4.82,x:Qt.cx-Qt.w*.12,y:Qt.top+Qt.h*.42,z:.95,web:!0},{t:5.2,x:Qt.x+Qt.w*.82,y:Qt.bottom-Qt.h*.26,z:-.6,web:!0},{t:5.56,x:ne.cx,y:ne.top+ne.h*.26,z:.92,web:!0},{t:5.95,x:jt.x+jt.w*.62,y:jt.top+jt.h*.36,z:.96,web:!0},{t:6.2,x:jt.x+jt.w*.82,y:jt.top+jt.h*.3,z:.96,web:!0},{t:7.05,x:$t.x+$t.w*.26,y:$t.top+$t.h*.28,z:.95,web:!0},{t:7.5,x:$t.x+$t.w*.22,y:$t.cy+$t.h*.08,z:-.82,web:!0},{t:7.98,x:$t.cx+$t.w*.12,y:$t.top+$t.h*.09,z:-.55,web:!0},{t:8.38,x:$t.x+$t.w*.78,y:$t.top+$t.h*.16,z:.95,web:!0},{t:8.7,x:$t.x+$t.w*.56,y:$t.cy+$t.h*.26,z:.95,web:!0},{t:8.95,x:Ft.x,y:Ft.y-6*V,z:.96,web:!0},{t:9.45,x:Ft.x,y:Ft.y,z:.98,web:!0}],Ze=[{revealAt:1.55,x1:Ct.cx+Ct.w*.18,y1:Ct.top+4*V,x2:Yt.x+Yt.w*.35,y2:Yt.top+Yt.h*.18,sag:12*V},{revealAt:2.85,x1:Yt.x+Yt.w*.55,y1:Yt.top+Yt.h*.22,x2:Xt.cx,y2:Xt.top+6*V,sag:9*V},{revealAt:3.65,x1:Xt.cx+2*V,y1:Xt.top+10*V,x2:Jt.cx+2*V,y2:Jt.top+6*V,sag:11*V},{revealAt:4.5,x1:Jt.cx+Jt.w*.2,y1:Jt.top+5*V,x2:Qt.x+Qt.w*.22,y2:Qt.top+Qt.h*.28,sag:10*V},{revealAt:5.35,x1:Qt.x+Qt.w*.72,y1:Qt.top+Qt.h*.38,x2:ne.cx,y2:ne.top+8*V,sag:11*V},{revealAt:6,x1:ne.x+ne.w*.8,y1:ne.top+14*V,x2:jt.x+jt.w*.72,y2:jt.top+jt.h*.3,sag:8*V},{revealAt:6.25,x1:jt.x+jt.w*.82,y1:jt.top+jt.h*.3,x2:$t.x+$t.w*.26,y2:$t.top+$t.h*.28,sag:18*V,primary:!0},{revealAt:8.4,x1:$t.x+$t.w*.84,y1:$t.top+$t.h*.14,x2:$t.x+$t.w*.26,y2:$t.top+$t.h*.28,sag:15*V},{revealAt:8.75,x1:jt.x+jt.w*.9,y1:jt.bottom-10*V,x2:Ft.x,y2:Ft.y-2*V,sag:14*V}],fe=[{bridgeIdx:6,u:.38,r:2.1*V},{bridgeIdx:6,u:.66,r:1.5*V},{bridgeIdx:7,u:.52,r:1.7*V},{bridgeIdx:0,u:.5,r:1.4*V}];wt={scale:V,anchor:Ft,hangRestLen:Ut,letters:W,path:De,webBridges:Ze,dewDrops:fe,cBox:Z,fontSize:X}}function ot(P){let N=wt.path,X=0;for(;X<N.length-2&&P>N[X+1].t;)X++;let V=N[X],W=N[X+1],Z=W.t-V.t,tt=nt((P-V.t)/Z,0,1),xt=tt*tt*(3-2*tt);function bt(Ct,Yt){return!Ct||Ct===N.length-1||N[Ct].t>=lt||(r?[.92,4.12,4.45,5.48].includes(N[Ct].t):N[Ct].t===(i?St:3.2))?0:(N[Ct+1][Yt]-N[Ct-1][Yt])/(N[Ct+1].t-N[Ct-1].t)}let Ft=Ct=>yt(V[Ct],W[Ct],xt)+Z*tt*(1-tt)*((1-tt)*bt(X,Ct)-tt*bt(X+1,Ct)),Ut=i&&P>St&&P<j?Math.sin(Math.PI*tt)**2:0;return{x:Ft("x"),y:Ft("y")-Ut*26*wt.scale,z:yt(V.z,W.z,xt),leap:Ut}}function J(P){let N=ot(P),X=ot(P-.018),V=ot(P+.018);return{...N,heading:Math.atan2(V.y-X.y,V.x-X.x),speed:Math.hypot(V.x-X.x,V.y-X.y)/.036}}function ft(P,N,X,V,W,Z,tt){let xt=X-P,bt=V-N,Ft=Math.hypot(xt,bt),Ut=(W+Z)*.992,Ct=Math.abs(W-Z)+.5,Yt=nt(Ft,Ct,Ut),Xt=Math.atan2(bt,xt),Jt=nt((W*W+Yt*Yt-Z*Z)/(2*W*Yt),-1,1),Qt=Math.acos(Jt)*tt,ne=P+Math.cos(Xt+Qt)*W,jt=N+Math.sin(Xt+Qt)*W;return{kx:ne,ky:jt}}let dt=[{side:-1,pair:0,hipX:11,hipY:-4.2,restX:44,restY:-25,len1:31,len2:33,bendDir:-1,thickness:2.35,phase:0,isFront:!0},{side:1,pair:0,hipX:11,hipY:4.2,restX:44,restY:25,len1:31,len2:33,bendDir:1,thickness:2.35,phase:.5,isFront:!0},{side:-1,pair:1,hipX:5.5,hipY:-5.2,restX:18,restY:-31,len1:23,len2:24,bendDir:-1,thickness:2.05,phase:.5},{side:1,pair:1,hipX:5.5,hipY:5.2,restX:18,restY:31,len1:23,len2:24,bendDir:1,thickness:2.05,phase:0},{side:-1,pair:2,hipX:.5,hipY:-5.2,restX:-6,restY:-25,len1:18.5,len2:20,bendDir:1,thickness:1.9,phase:0},{side:1,pair:2,hipX:.5,hipY:5.2,restX:-6,restY:25,len1:18.5,len2:20,bendDir:-1,thickness:1.9,phase:.5},{side:-1,pair:3,hipX:-4.5,hipY:-4.2,restX:-36,restY:-24,len1:28,len2:30,bendDir:1,thickness:2.15,phase:.5,isRear:!0},{side:1,pair:3,hipX:-4.5,hipY:4.2,restX:-36,restY:24,len1:28,len2:30,bendDir:-1,thickness:2.15,phase:0,isRear:!0}];function _t(P,N,X,V,W,Z,tt,xt,bt,Ft,Ut,Ct,Yt=1){P.save(),P.globalAlpha*=Yt,P.lineCap="round",P.lineJoin="round";let Xt=Ft*Ut,Jt=(se,Fe,Ne,ie,A,z)=>{let K=Math.atan2(ie-Fe,Ne-se),Q=-Math.sin(K),G=Math.cos(K);P.beginPath(),P.moveTo(se+Q*A,Fe+G*A),P.lineTo(Ne+Q*z,ie+G*z),P.lineTo(Ne-Q*z,ie-G*z),P.lineTo(se-Q*A,Fe-G*A),P.closePath();let vt=P.createLinearGradient(se+Q*A,Fe+G*A,se-Q*A,Fe-G*A);vt.addColorStop(0,"#161e1a"),vt.addColorStop(.28,"#36443d"),vt.addColorStop(.52,"#0a0e0c"),vt.addColorStop(.84,"#1e2823"),vt.addColorStop(1,"#050706"),P.fillStyle=vt,P.fill();let Et=.42+Ct*.28;P.strokeStyle=Ct>.25?`rgba(186, 255, 222, ${Et.toFixed(2)})`:`rgba(235, 248, 242, ${Et.toFixed(2)})`,P.lineWidth=Math.max(.55,(A+z)*.28),P.beginPath(),P.moveTo(se+Q*A*.45,Fe+G*A*.45),P.lineTo(Ne+Q*z*.42,ie+G*z*.42),P.stroke(),A>1.2*Ut&&(P.strokeStyle="rgba(138, 62, 38, 0.22)",P.lineWidth=.5*Ut,P.beginPath(),P.moveTo(se-Q*A*.56,Fe-G*A*.56),P.lineTo(Ne-Q*z*.5,ie-G*z*.5),P.stroke())},Qt=yt(N,V,.2),ne=yt(X,W,.2);Jt(N,X,Qt,ne,Xt,Xt*.7),Jt(Qt,ne,V,W,Xt*.78,Xt*.96),P.beginPath(),P.arc(V,W,Xt*.8,0,Math.PI*2),P.fillStyle="#090c0b",P.fill(),P.beginPath(),P.arc(V-Xt*.16,W-Xt*.2,Math.max(.55,Xt*.28),0,Math.PI*2),P.fillStyle=Ct>.25?"rgba(190, 255, 225, 0.85)":"rgba(240, 248, 244, 0.70)",P.fill(),Jt(V,W,Z,tt,Xt*.68,Xt*.4);let jt=Z-V,$t=tt-W,De=Math.hypot(jt,$t)||1,Ze=-$t/De,fe=jt/De,me=2.2*Ut;P.strokeStyle="rgba(195, 224, 210, 0.28)",P.lineWidth=Math.max(.32,.38*Ut);for(let se=.3;se<=.76;se+=.23){let Fe=yt(V,Z,se),Ne=yt(W,tt,se),ie=se<.5?1:-1;P.beginPath(),P.moveTo(Fe,Ne),P.lineTo(Fe+Ze*me*ie+jt/De*me*.5,Ne+fe*me*ie+$t/De*me*.5),P.stroke()}let Ce=yt(Z,xt,.78),Re=yt(tt,bt,.78);Jt(Z,tt,Ce,Re,Xt*.4,Xt*.24),Jt(Ce,Re,xt,bt,Xt*.24,.12),P.beginPath(),P.arc(xt,bt,Math.max(.45,.62*Ut),0,Math.PI*2),P.fillStyle=Ct>.25?"rgba(155, 255, 205, 0.52)":"rgba(215, 230, 222, 0.30)",P.fill(),P.restore()}function qt(P,N){let{x:X,y:V,heading:W,sc:Z,gaitPhase:tt,ventralMix:xt,mintProx:bt,hanging:Ft,leapFactor:Ut,time:Ct,spinAngle:Yt=0}=N,Xt=Math.cos(W),Jt=Math.sin(W),Qt=1+Math.sin(Ct*2.6)*.018,ne=(ie,A)=>({x:X+(ie*Xt-A*Jt)*Z,y:V+(ie*Jt+A*Xt)*Z}),jt=Ft?.86+Math.abs(Math.cos(Yt))*.14:1;for(let ie=0;ie<dt.length;ie++){let A=dt[ie],z=ne(A.hipX,A.hipY*jt),K=(tt+A.phase)%1,Q=K<.5?0:8*(K-.5)*(1-K),G=Rt(.5,1,K),vt=ne(A.restX+9,A.restY),Et=a[ie]??={...ne(A.restX,A.restY)};K<.5?(Et.px=Et.x,Et.py=Et.y):(Et.x=yt(Et.px??Et.x,vt.x,G),Et.y=yt(Et.py??Et.y,vt.y,G));let Vt=(Et.x-X)/Z,Bt=(Et.y-V)/Z,Zt=nt(Vt*Xt+Bt*Jt,A.restX-13,A.restX+12),te=nt((Bt*Xt-Vt*Jt)*A.side,Math.abs(A.restY)-8,Math.abs(A.restY)+6),Dt=ne(yt(Zt,[50,26,-4,-42][A.pair],Ut),A.side*yt(te+Q*(A.isFront?9:5),[14,30,28,17][A.pair],Ut)),{kx:ae,ky:xe}=ft(z.x,z.y,Dt.x,Dt.y,A.len1*Z,A.len2*Z,A.bendDir),pe={x:ae,y:xe},ue={x:yt(ae,Dt.x,.56),y:yt(xe,Dt.y,.56)};if(r){let zt=A.pair,ve=A.side,le=Zt-A.restX,Ue=[1,.76,.61,.91][zt];pe=ne([28,14,-3,-20][zt]+le*.22,ve*([21,25,20,21][zt]+Q*3)),ue=ne([43,23,-9,-33][zt]+le*.6,ve*([29,33,25,29][zt]+Q*4)),Dt=ne([55,31,-14,-49][zt]+le*Ue,ve*([25,37,29,24][zt]+Q*6))}let ye=Rt(0,.95,xt);if(ye>0){let zt=(Ii,we)=>({x:yt(Ii.x,we.x,ye),y:yt(Ii.y,we.y,ye)}),ve=[pe,ue,Dt],le=mt*18,Ue=Math.sin(Ct*1.9+A.side*.7)*2.2,Tn=Math.cos(Ct*1.45+A.pair*.9)*1.6,Se=A.side;A.pair===0?(pe=ne(27+Tn*.5,Se*17.5*jt),ue=ne(44+Ue*.7,Se*12*jt+le*.25),Dt=ne(62+Ue,Se*5.8*jt+le*.45)):A.pair===1?(pe=ne(14+Tn*.4,Se*23.5*jt),ue=ne(28+Ue*.5,Se*31*jt),Dt=ne(41+Tn,Se*30.5*jt)):A.pair===2?(pe=ne(-2+Tn*.3,Se*20*jt),ue=ne(-8+Ue*.3,Se*26.5*jt),Dt=ne(-16,Se*24.5*jt)):(pe=ne(-21-Tn*.3,Se*22*jt),ue=ne(-38,Se*14.5*jt),Dt=ne(-52,Se*4.2*jt)),pe=zt(ve[0],pe),ue=zt(ve[1],ue),Dt=zt(ve[2],Dt)}v?.leg(A,Ct,z,pe,ue,Dt,Q),_t(P,z.x,z.y,pe.x,pe.y,ue.x,ue.y,Dt.x,Dt.y,A.thickness,Z,bt)}P.save(),P.translate(X,V),P.rotate(W),P.scale(Z,Z*jt),r&&(P.save(),P.rotate(N.attention));let $t=Math.sin(Ct*7.5)*2.1+Math.sin(Ct*19)*N.crouch*1.4;for(let ie of[-1,1])P.strokeStyle="#0c0f0e",P.lineWidth=2,P.lineCap="round",P.beginPath(),P.moveTo(14.5,ie*2.8),P.quadraticCurveTo(19.5,ie*(5.2+$t*ie*.25),22.8,ie*(2.6+$t*.35)),P.stroke(),P.strokeStyle=bt>.25?"rgba(170,255,212,0.45)":"rgba(220,235,228,0.34)",P.lineWidth=.65,P.beginPath(),P.moveTo(15.2,ie*3.1),P.quadraticCurveTo(19.2,ie*5,21.8,ie*3.1),P.stroke();P.fillStyle="#090b0a",P.beginPath(),P.ellipse(14.8,-1.6,2.3,1.5,.2,0,Math.PI*2),P.ellipse(14.8,1.6,2.3,1.5,-.2,0,Math.PI*2),P.fill(),P.fillStyle="#060807",P.beginPath(),P.ellipse(-.8,0,4.2,3,0,0,Math.PI*2),P.fill();let De=P.createRadialGradient(8.5,-2.5,1.2,6.2,0,10.5);De.addColorStop(0,"#3a423e"),De.addColorStop(.28,"#141917"),De.addColorStop(.75,"#070908"),De.addColorStop(1,"#020303"),P.fillStyle=De,P.beginPath(),P.ellipse(6.8,0,9.2,6.9,0,0,Math.PI*2),P.fill(),bt>.08&&(P.strokeStyle=`rgba(117, 245, 180, ${(bt*.55).toFixed(2)})`,P.lineWidth=1.05,P.beginPath(),P.ellipse(6.8,0,8.8,6.5,0,-Math.PI*.45,Math.PI*.45),P.stroke()),P.fillStyle="rgba(235, 250, 242, 0.34)",P.beginPath(),P.ellipse(8.2,-2.1,3.6,1.4,-.25,0,Math.PI*2),P.fill();let Ze=[[13.8,-2,.85],[14.3,-.75,.95],[14.3,.75,.95],[13.8,2,.85],[12.7,-2.7,.65],[13.1,-1.25,.65],[13.1,1.25,.65],[12.7,2.7,.65]];for(let[ie,A,z]of Ze)P.fillStyle="#010101",P.beginPath(),P.arc(ie,A,z,0,Math.PI*2),P.fill(),P.fillStyle=bt>.25?"rgba(180, 255, 218, 0.92)":"rgba(255, 255, 255, 0.88)",P.beginPath(),P.arc(ie+z*.28,A-z*.28,z*.38,0,Math.PI*2),P.fill();r&&P.restore();let fe=-15.5,me=16.5*Qt,Ce=14.2*Qt,Re=P.createRadialGradient(fe+4.8,-5.2,1.5,fe,0,me*1.15);Re.addColorStop(0,"#4a534f"),Re.addColorStop(.18,"#1b211e"),Re.addColorStop(.45,"#090c0b"),Re.addColorStop(.82,"#040605"),Re.addColorStop(1,"#010202"),P.fillStyle=Re,P.beginPath(),P.ellipse(fe,0,me,Ce,0,0,Math.PI*2),P.fill(),r&&(P.lineWidth=1,P.strokeStyle="rgba(255,241,207,"+.36*(1-bt)+")",P.beginPath(),P.ellipse(fe,0,me-.7,Ce-.7,0,.4-W,2.6-W),P.stroke(),P.strokeStyle="rgba(117,245,180,"+.52*bt+")",P.beginPath(),P.ellipse(fe,0,me-.5,Ce-.5,0,-1.4-W,1.25-W),P.stroke());let se=P.createRadialGradient(fe-3.5,4,Ce*.52,fe,0,me*1.02);se.addColorStop(0,"rgba(0,0,0,0)"),se.addColorStop(.8,"rgba(0,0,0,0)"),se.addColorStop(.95,`rgba(117, 245, 180, ${(.12+bt*.38).toFixed(2)})`),se.addColorStop(1,"rgba(117, 245, 180, 0)"),P.fillStyle=se,P.beginPath(),P.ellipse(fe,0,me,Ce,0,0,Math.PI*2),P.fill();let Fe=P.createRadialGradient(fe-me*.85,0,.5,fe-me*.85,0,4.5);if(Fe.addColorStop(0,"rgba(255, 38, 22, 0.65)"),Fe.addColorStop(1,"rgba(255, 20, 10, 0)"),P.fillStyle=Fe,P.beginPath(),P.arc(fe-me*.82,0,4.2,0,Math.PI*2),P.fill(),xt<.85){P.save(),P.globalAlpha=(1-xt)*.36;let ie=P.createRadialGradient(fe-8,0,.5,fe-8,0,4.5);ie.addColorStop(0,"#ff2c18"),ie.addColorStop(1,"rgba(220, 12, 8, 0)"),P.fillStyle=ie,P.beginPath(),P.ellipse(fe-8,0,4.5,2.2,0,0,Math.PI*2),P.fill(),P.restore()}if(xt>.02){P.save(),P.globalAlpha=xt;let ie=.86+Math.sin(Ct*2.8)*.14,A=fe+.5,z=r?12.6:10.6,K=r?7.7:6.2,Q=P.createRadialGradient(A,0,1.5,A,0,14.5);Q.addColorStop(0,`rgba(255, 38, 18, ${(.45*ie).toFixed(2)})`),Q.addColorStop(.55,`rgba(210, 12, 10, ${(.18*ie).toFixed(2)})`),Q.addColorStop(1,"rgba(180, 0, 0, 0)"),P.fillStyle=Q,P.beginPath(),P.ellipse(A,0,14,10,0,0,Math.PI*2),P.fill();let G=P.createRadialGradient(A+1.2,0,.5,A,0,9.8);G.addColorStop(0,"#ff682e"),G.addColorStop(.32,"#ff1f12"),G.addColorStop(.78,"#cc0807"),G.addColorStop(1,"#680101"),P.fillStyle=G,P.beginPath(),P.moveTo(A-z*.64,-K*.84),P.quadraticCurveTo(A-z*.16,-K*.16,A,-K*.22),P.quadraticCurveTo(A+z*.18,-K*.16,A+z*.64,-K*.78),P.quadraticCurveTo(A+z*.7,0,A+z*.64,K*.78),P.quadraticCurveTo(A+z*.18,K*.16,A,K*.22),P.quadraticCurveTo(A-z*.16,K*.16,A-z*.64,K*.84),P.quadraticCurveTo(A-z*.72,0,A-z*.64,-K*.84),P.closePath(),P.fill(),P.strokeStyle="rgba(255, 225, 215, 0.28)",P.lineWidth=1.2,P.beginPath(),P.moveTo(A-z*.38,-K*.56),P.quadraticCurveTo(A,-K*.12,A+z*.38,-K*.42),P.stroke(),P.restore()}P.save(),P.beginPath(),P.ellipse(fe+3.2,-5.8,7.6,3.6,-.32,0,Math.PI*2);let Ne=P.createLinearGradient(fe-4,-9,fe+9,-2);Ne.addColorStop(0,"rgba(255,255,255,0)"),Ne.addColorStop(.45,bt>.2?"rgba(210, 255, 234, 0.56)":"rgba(245, 252, 248, 0.48)"),Ne.addColorStop(.75,"rgba(255,255,255,0.14)"),Ne.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=Ne,P.fill(),P.fillStyle="rgba(255, 255, 255, 0.66)",P.beginPath(),P.ellipse(fe+5.8,-6.5,2.1,1.05,-.32,0,Math.PI*2),P.fill(),P.fillStyle=`rgba(117, 245, 180, ${(.08+bt*.26).toFixed(2)})`,P.beginPath(),P.ellipse(fe-2,9.2,6.8,2.1,.25,0,Math.PI*2),P.fill(),P.restore(),P.fillStyle="#0c0f0e",P.beginPath(),P.ellipse(fe-me+.5,-1.6,2.4,1.2,.2,0,Math.PI*2),P.ellipse(fe-me+.5,1.6,2.4,1.2,-.2,0,Math.PI*2),P.fill(),P.restore()}function Wt(P){if(!L)return;let N=wt.scale;d.save();let X=Math.min(R,lt);if(X>.35){if(!l){l=new Path2D;let tt=ot(.25);l.moveTo(tt.x,tt.y),c=1}for(;.25+c/48<=X;){let tt=ot(.25+c++/48);l.lineTo(tt.x,tt.y)}d.strokeStyle="rgba(220, 250, 236, 0.26)",d.lineWidth=Math.max(.55,.75*N),d.stroke(l);let V=P*.24%1,W=ot(.25+(X-.25)*V),Z=d.createRadialGradient(W.x,W.y,0,W.x,W.y,18*N);Z.addColorStop(0,"rgba(185, 255, 224, 0.42)"),Z.addColorStop(1,"rgba(185, 255, 224, 0)"),d.fillStyle=Z,d.beginPath(),d.arc(W.x,W.y,18*N,0,Math.PI*2),d.fill()}for(let V=0;V<wt.webBridges.length;V++){let W=wt.webBridges[V];if(R<W.revealAt)continue;let Z=O(nt((R-W.revealAt)/.55,0,1)),tt=yt(W.x1,W.x2,Z),xt=yt(W.y1,W.y2,Z),bt=(W.x1+tt)*.5,Ft=(W.y1+xt)*.5+W.sag*Z+Math.sin(P*1.4+V)*1.2*N,Ut=d.createLinearGradient(W.x1,W.y1,W.x2,W.y2),Ct=W.primary?.58:.34;Ut.addColorStop(0,`rgba(225, 255, 240, ${Ct})`),Ut.addColorStop(.5,`rgba(145, 245, 200, ${Ct*.72})`),Ut.addColorStop(1,`rgba(235, 255, 246, ${Ct*.92})`),d.strokeStyle=Ut,d.lineWidth=Math.max(.55,(W.primary?.95:.65)*N),d.beginPath(),d.moveTo(W.x1,W.y1),d.quadraticCurveTo(bt,Ft,tt,xt),d.stroke(),d.fillStyle="rgba(225, 255, 240, 0.7)",d.beginPath(),d.arc(W.x1,W.y1,1.35*N,0,Math.PI*2),d.fill(),Z>.96&&(d.beginPath(),d.arc(W.x2,W.y2,1.35*N,0,Math.PI*2),d.fill())}for(let V of wt.dewDrops){let W=wt.webBridges[V.bridgeIdx];if(!W||R<W.revealAt+.5)continue;let Z=V.u,tt=(W.x1+W.x2)*.5,xt=(W.y1+W.y2)*.5+W.sag+Math.sin(P*1.4+V.bridgeIdx)*1.2*N,bt=1-Z,Ft=bt*bt*W.x1+2*bt*Z*tt+Z*Z*W.x2,Ut=bt*bt*W.y1+2*bt*Z*xt+Z*Z*W.y2,Ct=nt((R-(W.revealAt+.5))/.6,0,1);d.globalAlpha=Ct;let Yt=d.createRadialGradient(Ft-V.r*.3,Ut-V.r*.3,.2,Ft,Ut,V.r);Yt.addColorStop(0,"rgba(255, 255, 255, 0.95)"),Yt.addColorStop(.55,"rgba(135, 245, 195, 0.48)"),Yt.addColorStop(1,"rgba(90, 210, 160, 0.08)"),d.fillStyle=Yt,d.beginPath(),d.arc(Ft,Ut+V.r*.35,V.r,0,Math.PI*2),d.fill(),d.globalAlpha=1}d.restore()}function F(P,N,X){let V=wt.anchor,W=wt.scale,Z=yt(V.x,P,.5)+(r?0:Math.sin(X*4.2)*.7*W),tt=yt(V.y,N,.5);d.save();let xt=d.createLinearGradient(V.x,V.y,P,N);xt.addColorStop(0,"rgba(145, 255, 205, 0.95)"),xt.addColorStop(.32,"rgba(230, 255, 244, 0.78)"),xt.addColorStop(1,"rgba(220, 245, 234, 0.68)"),d.strokeStyle="rgba(117, 245, 180, 0.22)",d.lineWidth=Math.max(2,2.8*W),d.beginPath(),d.moveTo(V.x,V.y),d.quadraticCurveTo(Z,tt,P,N),d.stroke(),d.strokeStyle=xt,d.lineWidth=Math.max(.85,1.15*W),d.beginPath(),d.moveTo(V.x,V.y),d.quadraticCurveTo(Z,tt,P,N),d.stroke();let bt=X*.36%1,Ft=yt(V.x,P,bt),Ut=yt(V.y,N,bt),Ct=d.createRadialGradient(Ft,Ut,0,Ft,Ut,6.5*W);Ct.addColorStop(0,"rgba(255, 255, 255, 0.9)"),Ct.addColorStop(1,"rgba(117, 245, 180, 0)"),d.fillStyle=Ct,d.beginPath(),d.arc(Ft,Ut,6.5*W,0,Math.PI*2),d.fill();let Yt=1+Math.sin(X*3.1)*.14,Xt=3.2*W*Yt+q.impactFlash*5*W,Jt=d.createRadialGradient(V.x,V.y,.2,V.x,V.y,Xt*2.6);Jt.addColorStop(0,"rgba(255, 255, 255, 0.95)"),Jt.addColorStop(.35,"rgba(117, 245, 180, 0.65)"),Jt.addColorStop(1,"rgba(117, 245, 180, 0)"),d.fillStyle=Jt,d.beginPath(),d.arc(V.x,V.y,Xt*2.6,0,Math.PI*2),d.fill(),d.fillStyle="#eafff5",d.beginPath(),d.arc(V.x,V.y,2*W,0,Math.PI*2),d.fill(),d.restore()}function C(){R=0,l=null,a.length=0,I=0,D=void 0,q.angle=.09,q.angVel=0,q.length=0,q.lenVel=0,q.spin=0,q.spinVel=0,q.dropped=!1,q.impactFlash=0}let $=e?document.createElement("div"):null;if($){$.className="widow-mist",n.prepend($);let P=document.createElement("canvas");P.width=P.height=96;let N=P.getContext("2d"),X=N.createImageData(96,96);for(let V=0;V<X.data.length;V+=4)X.data[V]=X.data[V+1]=X.data[V+2]=255,X.data[V+3]=Math.floor(Math.random()*6);N.putImageData(X,0,0),n.style.setProperty("--film","url("+P.toDataURL()+")")}function at(P){let N=Rt(pt,ht,P);$.style.opacity!==String(N)&&($.style.opacity=N,$.style.transform="translateY("+N*18+"%)"),d.save();for(let X=1;X<=29;X++)d.fillStyle="rgba(130,255,196,"+(.19+.14*Math.sin(X*4+P))+")",d.beginPath(),d.arc(E*(.5+.44*Math.sin(X*17.2+P*.016)),w*(.5+.45*Math.cos(X*6.7+P*.027)),.5+X%4*.17,0,Math.PI*2),d.fill();d.restore()}let mt=0;function ct(P){if(g=0,!n.isConnected){Lt();return}if(!y||document.hidden||!wt.anchor||!f.width)return;let N=m(),X=N||S?0:nt((P-U)*M/1e3,0,.05);U=P,(N||t==="ambient-web")&&(R=Math.max(ht,R)),R+=X;let V=R,{scale:W,anchor:Z,hangRestLen:tt,cBox:xt}=wt,bt=V>=pt,Ft=B.active?nt(1-Math.hypot(B.x,B.y)/Math.max(85,180*W),0,1):0,Ut=1-Math.exp(-12*X);ut+=(Ft-ut)*Ut,mt+=(-.58*Ft*Math.tanh(B.x/(35*W))-mt)*Ut;let Ct=Math.sin(it*Math.PI);it=Math.max(0,it-X*2),d.setTransform(T,0,0,T,0,0);let Yt=r&&bt&&q.dropped&&!N?Math.max(0,Z.x-Math.max(110*W,wt.fontSize)):0;d.clearRect(Yt,0,E-Yt,w);let Xt;if(bt){(!q.dropped||N)&&Object.assign(q,{dropped:!0,length:N||t==="ambient-web"?1:0,lenVel:0,angle:0,angVel:N?0:r?-.15:.24,impactFlash:N?0:1});let Qt=Math.max(0,Math.sin((V-ht)*.85))**4,ne=ut*nt(B.vx*.004,-3,3)-mt*5,jt=1-(r?.025:.12)*Qt-.32*ut;for(let Re=X;Re>0;Re-=1/120){let se=Math.min(Re,.008333333333333333);q.lenVel+=((jt-q.length)*28-q.lenVel*7)*se,q.length+=q.lenVel*se,q.angVel+=(-12*Math.sin(q.angle)-q.angVel*1.25+Math.sin(V*1.6)*.18+ne-(r?.42:0))*se,q.angle=nt(q.angle+q.angVel*se,-.23,.23),q.spinVel+=(-q.spin-.9*q.spinVel+Math.sin(V*.7)*.15)*se,q.spin+=q.spinVel*se,q.impactFlash=Math.max(0,q.impactFlash-se*1.8)}let $t=W*1.18,De=r?nt(q.angle,-.13,.009):q.angle,Ze=Math.PI/2-De+mt*.76,fe=Math.max(0,tt-31.5*$t)*q.length,me=Z.x+Math.sin(De)*fe,Ce=Z.y+Math.cos(De)*fe;Xt={x:me+Math.cos(Ze)*31.5*$t,y:Ce+Math.sin(Ze)*31.5*$t,z:1,heading:Ze,sc:$t,crouch:0,ventralMix:yt(r?.1:.45,1,Rt(0,1.05,V-pt)),mintProx:.92,leapFactor:0,spinAngle:q.spin,sx:me,sy:Ce}}else{let Qt=J(V),ne=Rt(lt,pt,V),jt=r?Rt(3.85,4.12,V)*(1-Rt(4.45,4.8,V)):i?Rt(5.83,6.16,V)*(1-Rt(6.2,6.42,V)):Rt(2.9,3.2,V)*(1-Rt(3.6,4,V));D??=Qt.heading;let $t=Qt.heading-D,De=Math.atan2(Math.sin($t),Math.cos($t))*(1-Math.exp(-14*X));Qt.speed>W&&(D+=De),I+=(Qt.speed*X/W+Math.abs(De)*15)/38*(1-Qt.leap);let Ze=Math.PI*.5-D,fe=D+Math.atan2(Math.sin(Ze),Math.cos(Ze))*ne+mt*(.75+.25*jt);r&&V<2.4&&(fe=yt(-Math.PI/2,0,Rt(1.18,1.76,V))+.16*Math.sin(Rt(1.76,2.4,V)*Math.PI));let me=W*yt(1+.13*Qt.z+.12*Qt.leap-.09*jt+.1*ut+.16*Ct,1.18,ne),Ce=r?.1+.82*Rt(5.6,6.85,V):i?1-nt(Math.hypot(Qt.x-xt.cx,Qt.y-xt.cy)/(wt.fontSize*1.45),0,1):.46;Xt={x:Qt.x,y:Qt.y+ne*31.5*me-32*me*Ct,z:yt(Qt.z,1,Ct),heading:fe,sc:me,crouch:jt,ventralMix:(r?.1:.45)*ne,mintProx:Ce,leapFactor:Math.max(Qt.leap,Ct)}}B.x+=Y-Xt.x,B.y+=H-Xt.y,Y=Xt.x,H=Xt.y,rt=Xt.sc,x.style.transform=`translate(${Xt.x-b}px,${Xt.y-b}px)`;let Jt={...Xt,time:V,hanging:bt,gaitPhase:I};if(r){d.save();let Qt=v.begin(Jt);Jt.attention=mt*(bt?.65:Xt.crouch)+Xt.crouch*.13*Math.sin(6*V),V>=7.64&&F(Xt.sx??Z.x,Xt.sy??Z.y,V),qt(Qt,Jt),d.restore()}else Ht(Jt);B.vx*=Math.exp(-10*X),!S&&!N&&Tt()}function Ht(P){let{x:N,y:X,z:V,sc:W,hanging:Z,time:tt}=P,xt=()=>qt(d,P),bt=()=>{let Ft=Math.max(0,Math.floor((N-78*W)*T)),Ut=Math.max(0,Math.floor((X-78*W)*T)),Ct=Math.min(p.width-Ft,Math.ceil(156*W*T)),Yt=Math.min(p.height-Ut,Math.ceil(156*W*T));Ct>0&&Yt>0&&d.drawImage(p,Ft,Ut,Ct,Yt,Ft/T,Ut/T,Ct/T,Yt/T)};if(V<0)xt(),d.globalCompositeOperation="destination-out",d.globalAlpha=Rt(0,.38,-V),bt(),d.globalAlpha=1;else if(!Z){bt(),d.globalCompositeOperation="source-atop",d.fillStyle="#010403",d.fillRect(N-80*W,X-80*W,160*W,160*W),d.globalCompositeOperation="destination-in";let Ft=d.createRadialGradient(N+5*W,X+7*W,0,N+5*W,X+7*W,40*W);Ft.addColorStop(0,"rgba(0,0,0,"+V*.76*(1-P.leapFactor)+")"),Ft.addColorStop(1,"transparent"),d.fillStyle=Ft,d.fillRect(N-80*W,X-80*W,160*W,160*W)}d.globalCompositeOperation="source-over",m()||Wt(tt),Z&&L&&F(P.sx,P.sy,tt),V>=0&&xt(),e&&at(tt)}function Tt(){!g&&y&&!document.hidden&&!s.signal.aborted&&(g=requestAnimationFrame(ct))}function Nt(){B.active=!1,B.vx=0}function kt(){Nt(),C(),ut=it=mt=0,S=!1,U=performance.now(),Tt()}function Mt(){y&&(st(),Tt())}let Pt=new ResizeObserver(Mt);Pt.observe(n);let Kt=new IntersectionObserver(([P])=>{y=P.isIntersecting,U=performance.now(),y?Mt():(Nt(),cancelAnimationFrame(g),g=0)});if(Kt.observe(n),document.fonts.addEventListener("loadingdone",Mt,o),document.addEventListener("visibilitychange",()=>{U=performance.now(),Tt()},o),window.addEventListener("motionchange",kt,o),r){let P=function(N){if(m()||N.target.closest("button,a,select,input"))return!1;let X=n.getBoundingClientRect();return Math.min(N.clientX-X.left,X.right-N.clientX,N.clientY-X.top,X.bottom-N.clientY)<Math.max(44,X.height*.22)};n.addEventListener("mousedown",N=>{N.detail===2&&P(N)&&N.preventDefault()},o),n.addEventListener("dblclick",N=>{P(N)&&kt()},o)}function Gt(P){if(P.type==="pointerdown"&&(gt=!1),!y||!rt||S||m()||P.target.closest("dialog")||n.inert)return;let N=x.getBoundingClientRect();B.x=P.clientX-N.left,B.y=P.clientY-N.top,B.vx=(P.movementX||0)*45,B.active=!0,!(P.type!=="pointerdown"||P.button!==0||Math.hypot(B.x,B.y)>Math.max(26,56*rt))&&(gt=!0,q.dropped?(q.lenVel=-5.2,q.angVel=r||B.x>0?-2:2,q.spinVel=3,q.impactFlash=1):it=1)}window.addEventListener("pointermove",Gt,{...o,passive:!0}),window.addEventListener("pointerdown",Gt,{...o,passive:!0}),window.addEventListener("pointerup",P=>{P.pointerType!=="mouse"&&Nt()},o),window.addEventListener("pointercancel",Nt,o),window.addEventListener("scroll",Nt,{...o,passive:!0}),window.addEventListener("blur",Nt,o),document.documentElement.addEventListener("pointerleave",Nt,o),t==="corner-hang"&&n.closest(".dc-arc").addEventListener("click",P=>{gt&&P.detail&&P.target.closest(".dc-card")&&P.preventDefault()},{...o,capture:!0}),e&&(n.tabIndex=0,n.title="Replay \xB7 R   Pause \xB7 Space   Speed \xB7 S   Silk \xB7 W",n.closest("#home").addEventListener("click",P=>{!gt&&!P.target.closest("a,button,input,select,nav,#trick")&&kt()},o),window.addEventListener("keydown",P=>{if(!(!y||m()||P.ctrlKey||P.altKey||P.metaKey||P.repeat||document.querySelector("dialog[open]")||P.target.closest("input,textarea,button,a,select"))){switch(P.key.toLowerCase()){case"r":kt();break;case" ":P.preventDefault(),S=!S,U=performance.now();break;case"s":M=M===1.5?.5:M+.5;break;case"w":L=!L;break;default:return}Tt()}},o));function Lt(){s.abort(),Pt.disconnect(),Kt.disconnect(),cancelAnimationFrame(g),u.forEach(P=>P.remove()),$?.remove(),v?.destroy(),x.remove(),f.remove(),e&&(n.style.removeProperty("--film"),n.removeAttribute("tabindex"),n.removeAttribute("title"))}return window.addEventListener("pagehide",P=>{P.persisted||Lt()},o),Lt}function Om(){let n=document.createElement("div");n.className="rescue-flight",n.setAttribute("aria-hidden","true"),n.innerHTML='<span class="thrusters"></span><img class="pilot" width="321" height="326" draggable="false" alt="" src="assets/flight-reference.png">',document.body.append(n);let t=n.querySelector(".pilot"),e=n.querySelector(".thrusters"),i=()=>document.documentElement.classList.contains("still"),r=new AbortController,s={passive:!0,signal:r.signal},o="h1,h2,h3,h4,p,article,.bio,.mail-link,.zones,.last-links,.career-rail,.archive-index,.dc-controls,.mast,.actions,.skill-index,.bench-tools,.steps,.process-actions,.wordmark,.endline",a=0,l,c,h,u,f=0,d=1,x=0,v=0,m=0,p=0,_=0,y=0,g=0,b=null;function E(R){if(i()||R.button>0||b||document.querySelector("dialog[open],#mainnav.open"))return;let I=R.clientX-x,D=R.clientY-v,U=Math.hypot(I,D)/h;if(U>1.25)return w();m=Math.min(1,(1.25-U)*1.35),p=Math.max(-1,Math.min(1,(D+I*.45)*2/h))*m,R.type==="pointerdown"&&U<.55&&!R.target.closest("a,button:not(#trick),input,select,textarea")&&(b={time:performance.now(),sign:d},m=p=0),S()}function w(){m&&(m=p=0,S())}function T(R=performance.now()){a=0;let I=i(),D=1-Math.exp(-Math.min(60,Math.max(0,R-g))/85);g=R,_+=(m-_)*D,y+=(p-y)*D,Math.abs(_-m)+Math.abs(y-p)<.002?(_=m,y=p):S();let U=I?0:Math.max(0,scrollY)*Math.PI/u,B=(l<=820?.82:.56)+U+.55*Math.sin(U),Y=0;if(b){let ht=Math.min(1,Math.max(0,(R-b.time)/2350));Y=ht===1?0:Math.sin(ht*Math.PI),B+=b.sign*Math.PI*(1-Math.cos(ht*Math.PI)),ht<1?S():b=null}let H=Math.sin(B),rt=Math.cos(B),ut=.87+.15*H+.125*_+.07*Y,it=l/2-h*.47-6,gt=c/2-h*.48-10,wt=l/2+it*rt*(1+.38*H*H),q=c/2+gt*H*(1+.42*rt*rt);x=wt,v=q,I?d=1:b?d=b.sign:U!==f&&(d=Math.sign(U-f)),f=U;let St=-d*it*H*(.24+1.14*H*H),j=d*gt*rt*(.16+1.26*rt*rt),lt=25+y*18-Math.atan2(j,Math.abs(St))*180/Math.PI;e.style.opacity=Math.max(Y,_*.78),e.style.transform=t.style.transform=I?"none":`scaleX(${St>0?-1:1}) rotate(${lt}deg)`;let pt=!I&&document.elementFromPoint(wt,q)?.closest(o);n.classList.toggle("over-copy",!!pt),n.style.transform="translate3d("+wt+"px,"+q+"px,0) translate(-50%,-50%) scale("+ut+")"}function S(){!a&&!i()&&(a=requestAnimationFrame(T))}function M(){cancelAnimationFrame(a),b=null,_=y=p=m=0,l=document.documentElement.clientWidth,c=innerHeight,h=n.offsetWidth,u=Math.max(600,document.querySelector("#home").offsetHeight*1.26),T()}function L(){cancelAnimationFrame(a),r.abort(),n.remove()}return window.addEventListener("pointermove",E,s),window.addEventListener("pointerdown",E,s),window.addEventListener("pointerup",R=>{R.pointerType!=="mouse"&&w()},s),window.addEventListener("pointercancel",w,s),document.documentElement.addEventListener("pointerleave",w,s),window.addEventListener("blur",w,s),window.addEventListener("scroll",()=>{w(),S()},s),window.addEventListener("resize",M,s),window.addEventListener("motionchange",M,s),window.addEventListener("pageshow",M,s),window.addEventListener("pagehide",R=>{R.persisted||L()},s),M(),L}var Fs=n=>document.querySelector(n),km=()=>document.documentElement.classList.contains("still");function md(n,t,e,i){let r=document.createElement(t);return r.className=e,r.innerHTML=i,n.append(r),r}function _b(){md(document.body,"div","cutouts",`<svg width="0" height="0"><defs>
  <clipPath id="rescue" clipPathUnits="objectBoundingBox">
    <path transform="scale(${.003115264797507788} ${.003067484662576687})" d="M99 121 C77 82 92 35 136 31 C183 27 204 73 185 109 Q195 110 201 119 L205 119 Q207 105 217 111 L225 103 252 97 234 122 225 128 240 129 247 113 Q249 109 259 113 L269 104 302 96 279 124 273 127 Q272 133 261 133 Q255 171 199 171 L192 189 206 217 Q222 208 226 222 Q239 242 215 237 Q201 256 181 238 L183 252 Q181 263 168 253 L147 260 142 271 121 267 130 257 135 239 107 234 85 261 63 262 66 254 76 251 83 233 C41 213 24 123 99 121 Z M34 179Q34 173 43 177L34 180 M42 185Q32 187 37 193Q41 193 42 185"/>
    <path transform="scale(${.003115264797507788} ${.003067484662576687})" d="M82 257Q87 257 90 270C92 280 112 279 108 268Q104 261 100 270C99 282 111 287 121 278L119 276Q104 287 102 272Q105 263 107 271Q96 282 92 268Q88 254 82 255Z"/>
  </clipPath>
  <clipPath id="miniature" clipPathUnits="objectBoundingBox"><path transform="scale(${.001358695652173913})" d="M17 676L120 653L104 610L156 564L201 443Q179 422 212 368L205 350L151 313L187 207L203 111Q290 25 381 27Q467 32 562 213L594 238Q582 304 496 323L542 358L527 409L618 617L613 640L716 682L491 675Q477 700 412 691L412 674L309 668Q277 699 207 688L212 661L150 682L74 689Z"/></clipPath>
  <clipPath id="peek" clipPathUnits="objectBoundingBox"><path transform="scale(${.001358695652173913} ${.0007645259938837921})" d="M561 375L562 472L603 483L597 527L590 594L611 643L593 686L616 702L594 742L601 805L593 917L610 1021L594 1088L594 1276L485 1274L439 1202L359 1150L407 1194L432 1244L482 1276L492 1235L454 1174L474 1106L407 1168L359 1150L417 1083Q353 1018 408 913Q446 868 507 889L491 868L459 850L445 803L441 762L417 767L446 726L422 742L455 700L498 690L485 621L462 601L409 647L403 614L482 514L471 458Q394 426 431 361L452 359Q407 377 475 427L510 400Q483 326 518 322L530 349Q493 310 534 378Z"/></clipPath>
  </defs></svg>`).setAttribute("aria-hidden","true");let t=md(Fs(".proof"),"button","tiny-doom",'<img src="assets/mini-doom.jpg" alt="">');t.setAttribute("aria-label","Ask Doom to guard the portrait"),t.onclick=()=>{km()||t.animate([{transform:"translateY(0)"},{transform:"translateY(-32%) rotate(12deg)"},{transform:"translateY(0) scaleY(.92)"},{transform:"none"}],{duration:610}),t.classList.toggle("charged")}}function Vm(){_b(),Ns(Fs(".intro h1"),"hero-wrap"),Ns(Fs(".calling-card"),"card-drop"),Ns(Fs(".wordmark"),"about-name"),Mb(),Ns(Fs(".proof"),"edge-crawl"),Ns(Fs(".dc-card"),"corner-hang"),bb(),Om()}function Mb(){for(let n of document.querySelectorAll("main>section,#contact,.proof>span,.calling-card"))md(n,"div","silk","").setAttribute("aria-hidden","true")}function bb(){let n=["cover","paper-edge","mint-edge","felt","deck","archive","room","forest","forest","ink-edge","forest","ink-edge","cover"],t=document.querySelectorAll("main>section,#contact");for(let e=1;e<t.length;e++){let i=document.createElement("div");i.className="silk-edge",i.setAttribute("aria-hidden","true"),i.style.setProperty("--from","var(--"+n[e-1]+")"),i.style.setProperty("--to","var(--"+n[e]+")");let r=e%2?948:252,s=(h,u)=>{let f=h*100,d=23+Math.sin(h*.61+e)*12+Math.sin(h*.25)*12;return[f+(f-r)*u*.14,d+(96-d)*u]},o="",a="";for(let h=0;h<5;h++){let u=h/4,f="M"+s(-2,u);for(let d=-1;d<=14;d++){let[x,v]=s(d-.5,u);f+="Q"+x+","+(v+16+u*5)+" "+s(d,u),h||(o+="M"+s(d,0)+"L"+s(d,1))}o+=f,h||(a=f+"V110H-300Z")}let l=e===1;i.innerHTML=(l?`<svg viewBox="0 0 1440 182" preserveAspectRatio="xMidYMid slice">
      <path fill="var(--to)" d="M0 91q360 -95 720 0t720 0V182H0Z"/></svg>`:"")+`<svg class="threads" viewBox="0 0 1200 110" preserveAspectRatio="none">
      <path fill="${l?"none":"var(--to)"}" d="${a}"/>
      <g fill="none" stroke="currentColor">
        <path opacity=".38" d="${o}"/>
        <path class="weave" pathLength="1" d="${o}"/>
      </g></svg>`,l?document.querySelector(".reel").prepend(i):t[e].before(i);let c=i.querySelector(".weave");mn(i,h=>{c.style.strokeDashoffset=km()?0:Math.max(0,1-h*1.9)})}}var wi=n=>document.querySelector(n),Cr=()=>document.documentElement.classList.contains("still"),Sb=n=>Math.max(0,Math.min(1,n));function wb(){let n=wi(".sketch");n.innerHTML=`<svg viewBox="0 0 570 118" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(28 73) rotate(-17)">
    <path d="M-26 16Q-15 13 -8 -3L-2 -5M-16 17L0 9M4 11Q26 25 38 2L35 -19Q14 -38 -2 -18Q-10 -8 4 11ZM4 -21L4 -9L11 3L26 7L35 -4L31 -18L25 -10L13 -12L11 -22M8 -6L17 -2L16 1L10 -1ZM22 -2L30 -5L29 -1L23 1Z"/>
    <path d="M-2 3L-13 2L-17 9L-9 11L-3 8M6 13L-3 22H-12L-10 17L-2 12M10 15Q22 26 42 14L43 7L37 6L34 10L22 12M-21 4L-30 3M-21 8L-28 10M-17 22L-24 24M39 -15L46 -19M41 -9L52 -11"/>
  </g>
  <g transform="translate(124 50) rotate(19)">
    <path d="M-19 -12L13 -12L19 -7L19 10L12 14H-19L-24 8V-7ZM-17 -11V14M10 -11V13M-6 14V48Q-3 54 2 48V14M-5 22L2 18M-5 30L2 26M-5 38L2 34M-5 46L2 42M1 48Q21 63 16 48Q11 39 3 46"/>
    <path d="M-42 -6L-33 -15L-34 -7L-27 -13M12 -17L18 -31L22 -24L29 -35M25 -6Q36 -3 39 5M25 0L32 5M-26 18L-37 34L-25 30L-30 39"/>
  </g>
  <g transform="translate(230 75) rotate(8)">
    <path d="M-31 0A31 30 0 1 1 31 0A31 30 0 1 1 -31 0M-25 0A25 24 0 1 0 25 0A25 24 0 1 0 -25 0M-19 0A19 18 0 1 1 19 0A19 18 0 1 1 -19 0M0 -16L4 -5L16 -4L7 3L10 13L0 7L-10 13L-7 3L-16 -4L-4 -5Z"/>
    <path d="M-34 -13Q-26 -38 2 -34M-39 -17L-32 -27M18 30Q34 21 35 2M39 12L34 22"/>
  </g>
  <g transform="translate(357 59) rotate(-13)">
    <path d="M-24 6L-27 -12L-19 -27L-11 -23L-6 -30L1 -24L11 -30L16 -23L26 -26L23 -12Q32 14 17 24Q4 31 -16 25Q-28 19 -24 6ZM-20 -2L-20 -11L-9 -10L0 -16L8 -12L20 -15L20 -7M-17 3L-5 7M6 7L18 3M-14 5V9M14 5V9M-12 19Q0 10 11 17L9 21H-9Z"/>
    <path d="M-20 24L-31 16L-37 19L-47 12L-45 1L-36 -2L-29 3L-28 10L-24 12M-44 1L-42 7M-39 -1L-37 6M-33 1L-32 7M-48 -4L-57 -11M-51 4L-61 3M15 26Q29 25 35 13L40 15L46 9L43 2L35 3L31 10L27 9M-12 28L-20 38L-14 43L-5 37L2 44L14 43L12 37L7 36L9 28M-12 30L10 32"/>
  </g>
  <g transform="translate(491 74)">
    <path d="M0 -74Q2 -54 0 -32M4 -72L0 -62M-1 -49L3 -44M-8 -18L-19 -30L-6 -42L0 -37L7 -43L19 -31L8 -17M-8 -34L-4 -28L-7 -21M9 -34L4 -28L8 -22M-8 -30L0 -23L8 -30M-3 -30L3 -36M-3 -35L2 -28"/>
    <path d="M-22 7Q-23 -17 -4 -20Q21 -24 23 1Q24 24 5 28Q-18 30 -22 7ZM-18 -8Q-16 11 -5 12Q-1 0 -18 -8ZM17 -9Q18 7 6 12Q0 1 17 -9Z"/>
    <path d="M-4 -19L0 1L6 27M-21 0L0 1L22 -2M-16 21L0 1L19 -11M-17 -12L0 1L18 19M-20 9Q-13 9 -10 14Q-3 12 2 17Q8 11 13 13Q16 7 22 8M-12 -17L-2 -11L9 -17M-26 -3L-34 -7M26 0L33 -3"/>
  </g>
  <path d="M171 85L174 76L177 85L185 88L177 91L174 100L171 91L163 88ZM283 40L289 40M286 37V44M429 55L435 55M432 52V58M70 25L77 25M74 21V29M543 75L546 67L549 75L557 78L549 81L546 89L543 81L535 78Z"/>
  </svg>`,n.querySelectorAll("path").forEach((i,r)=>{i.setAttribute("pathLength",1),i.style.animationDelay=100+r*68+"ms"});let t=wi("h1 span");t.replaceChildren(...Array.from(t.textContent,(i,r)=>{let s=document.createElement("b");return s.style.animationDelay=r*48+"ms",s.textContent=i,s})),wi("#home").addEventListener("pointermove",i=>{Cr()||i.pointerType!=="mouse"||(n.style.translate=(i.clientX/innerWidth-.5)*19+"px "+(i.clientY/innerHeight-.5)*15+"px")}),window.addEventListener("motionchange",()=>n.style.translate="none")}function zm(){wb(),Vm();let n=wi(".history button"),t=()=>n.setAttribute("aria-expanded","false");n.onclick=g=>{g.stopPropagation(),n.setAttribute("aria-expanded",n.getAttribute("aria-expanded")!=="true")},document.addEventListener("click",t),document.addEventListener("focusin",g=>{g.target.closest(".history")||t()}),document.addEventListener("keydown",g=>{g.key==="Escape"&&n.getAttribute("aria-expanded")==="true"&&(t(),n.focus())});let e,i=new Fm({eventsTarget:document.body,lerp:.135,anchors:!1,virtualScroll:()=>!Cr(),prevent:g=>g.matches("dialog, #orbitStage, #mainnav.open, [data-lenis-prevent]")}),r;function s(g){i.raf(g),r=requestAnimationFrame(s)}function o(){cancelAnimationFrame(r),i.scrollTo(scrollY,{immediate:!0,force:!0}),e=Cr()?null:i,e&&(r=requestAnimationFrame(s))}o();let a=()=>{e?.isScrolling==="smooth"&&e.scrollTo(scrollY,{immediate:!0,force:!0})};for(let g of["pointerdown","keydown","input"])document.addEventListener(g,a,!0);document.addEventListener("click",g=>{let b=g.target.closest('a[href^="#"]');if(!b||!e||g.defaultPrevented||g.ctrlKey||g.metaKey||g.shiftKey||g.altKey)return;let E=document.getElementById(b.hash.slice(1));E&&(g.preventDefault(),location.hash!==b.hash&&window.history.pushState(null,"",b.hash),e.scrollTo(E,{onComplete:()=>{Math.abs(E.getBoundingClientRect().top)>2&&E.scrollIntoView({behavior:"instant",block:"start"}),E.hasAttribute("tabindex")||(E.tabIndex=-1),E.focus({preventScroll:!0})}}))});let l=wi(".mast"),c=scrollY;window.addEventListener("scroll",()=>{let g=scrollY-c;(scrollY<=innerHeight||Math.abs(g)>45)&&(wi("#mainnav").classList.contains("open")||(l.classList.toggle("floating",scrollY>innerHeight&&g<0),l.classList.toggle("away",scrollY>l.offsetHeight&&!l.classList.contains("floating")),l.classList.contains("floating")||t()),c=scrollY)},{passive:!0});let h=wi("#power"),u=document.createElement("div");u.className="sparks",u.setAttribute("aria-hidden","true"),h.append(u);function f(){if(!(Cr()||u.childElementCount))for(let g=0;g<35;g++){let b=document.createElement("i");u.append(b);let E=g*137,w=b.animate([{transform:"rotate("+E+"deg) translateX(75px)",opacity:0},{opacity:1,offset:.28},{transform:"rotate("+(E+120)+"deg) translateX(4px)",opacity:0}],{duration:750,delay:g*16,iterations:1/0});b.style.opacity=0,w.oncancel=()=>b.remove()}}function d(){u.getAnimations({subtree:!0}).forEach(g=>g.cancel()),u.replaceChildren()}h.addEventListener("pointerdown",f),h.addEventListener("keydown",g=>{(g.key===" "||g.key==="Enter")&&f()});for(let g of["pointerup","pointercancel","keyup","blur","motionchange"])window.addEventListener(g,d);window.addEventListener("motionchange",o),window.addEventListener("pagehide",g=>{g.persisted||(cancelAnimationFrame(r),i.destroy())});let x=wi(".cursor-aura");document.addEventListener("pointerover",g=>{x.classList.toggle("active",!!g.target.closest("a,button,[draggable=true]"))});let v=document.querySelectorAll("main section:not(#home) h2"),m=new IntersectionObserver(g=>{for(let b of g)b.isIntersecting&&(m.unobserve(b.target),Cr()||b.target.animate([{opacity:0,translate:"0 24px"},{opacity:1,translate:"0 0"}],{duration:770,easing:"cubic-bezier(.22,.75,.2,1)"}))});v.forEach(g=>m.observe(g)),window.addEventListener("motionchange",()=>{Cr()&&v.forEach(g=>g.getAnimations().forEach(b=>b.finish()))});let p=scrollY,_,y=wi(".sketch");window.addEventListener("scroll",()=>{!Cr()&&scrollY<innerHeight&&(y.style.transform="skewX("+(Sb(.5+(scrollY-p)/120)-.5)*10+"deg)",clearTimeout(_),_=setTimeout(()=>y.style.transform="",100)),p=scrollY},{passive:!0})}var Xc=["VaultofCodes","Camware","DoPayment","MATLAB"],Rr=()=>document.documentElement.classList.contains("still"),gd=n=>Math.max(0,Math.min(1,n));function Tb(n,t){let e=[],i=(a,l,c=100)=>{for(let h=0;h<c;h++){let u=Math.random();e.push(...a.map((f,d)=>f+(l[d]-f)*u))}},r=(a,l,c,h,u=!1)=>{for(let f=0;f<36;f++){let d=x=>{let v=x*Math.PI/18,m=Math.sin(v)*h;return[a+h*Math.cos(v),l+(u?0:m),c+(u?m:0)]};i(d(f),d(f+1),18)}};function s(a,l,c,h,u,f){let d=new xs(new je(h,u,f)),x=d.attributes.position.array;for(let v=0;v<x.length;v+=6)i([x[v]+a,x[v+1]+l,x[v+2]+c],[x[v+3]+a,x[v+4]+l,x[v+5]+c],60);d.dispose()}if(n===0){for(let a=0;a<3;a++)s(0,-1.25+a*.12,0,4.3-a*.27,.12,2-a*.25);for(let a=-1.5;a<=1.5;a+=.6)s(a,0,.56,.24,1.8,.26),s(a,.88,.56,.38,.14,.42),s(a,-.89,.56,.38,.14,.42);s(0,1,0,3.95,.17,1.65);for(let a of[-.8,.8])for(let l of[-2,2])i([l,1.1,a],[0,1.85,a],400);i([0,1.85,-.8],[0,1.85,.8]),r(0,1.36,.86,.15)}else if(n===1){let a=document.createElement("canvas");a.width=420,a.height=280;let l=a.getContext("2d");l.font="bold 142px monospace",l.fillText(">>>",76,148),l.font="bold 34px monospace",l.fillText('print("hello")',60,216);let c=l.getImageData(0,0,420,280).data;for(let h=0;h<c.length;h+=4)c[h+3]&&e.push((h/4%420-210)/76,(140-Math.floor(h/1680))/76,Math.random()*.35);s(0,0,0,4.7,2.8,.6)}else if(n===2){for(let a of[-.95,-.25,.45]){s(0,a,0,3.55,.1,2.5);for(let l=0;l<12;l++)i([-1.55,a+.06,l*.17-1],[1.55,a+.06,l*.17-1])}s(0,1,0,1.45,.3,1.45);for(let a of[-1,1])for(let l=-.6;l<.7;l+=.2)i([.72*a,1,l],[1.25*a,.55,l])}else if(n===3){s(0,1,0,1.8,.92,.56);for(let a of[-1.65,0,1.65])i([0,.54,0],[a,-.52,0],280),s(a,-.9,0,1.2,.8,.55),r(a,-.9,.3,.21)}else if(n===4){for(let a=0;a<5e3;a++){let l=Math.random()*Math.PI*2;e.push(Math.sin(l)**3*.67,-(13*Math.cos(l)-5*Math.cos(2*l)-2*Math.cos(3*l)-Math.cos(4*l))/21+.07,.08+Math.random()*.09)}for(let a of[-1,1])i([0,-.29,.1],[a*.24,-.78,.1],370);i([-.24,-.78,.1],[.24,-.78,.1],360)}else if(n===5){let a=new xs(new Do(1.75,1)),l=a.attributes.position;for(let c=0;c<l.count;c+=2)i(...[c,c+1].map(h=>[l.getX(h),l.getY(h),l.getZ(h)]));a.dispose()}else if(n===7){for(let a=0;a<12e3;a++){let l=Math.random()*Math.PI*2,c=Math.random(),h;if(a<7800)h=1.06*Math.sqrt(c),c=c*1.55-.3;else if(a<9700){let u=Math.random()*Math.PI*2;e.push((a%2?1:-1)*(.88+Math.cos(u)*.54),.56+Math.sin(u)*.56,.04*Math.sin(l));continue}else a<10800?(h=.11+.38*(2*c-1)**4,c=-1.13+.86*c):(h=.85/Math.cos(l%(Math.PI/4)-Math.PI/8),c=-1.45+.34*c);e.push(Math.cos(l)*h,c,Math.sin(l)*h)}for(let[a,l]of[[1.25,1.06],[1.18,1.03],[-1.12,.83],[-1.46,.9]])r(0,a,0,l,!0)}else for(let a=-26;a<=26;a++){let l=a/13;for(let c=-26;c<=26;c++){let h=c/15,u=Math.sin(l*2.1)*Math.cos(h*1.8)*.85;a<26&&i([l,u,h],[l+1/13,Math.sin((l+1/13)*2.1)*Math.cos(h*1.8)*.85,h],4),c<26&&i([l,u,h],[l,Math.sin(l*2.1)*Math.cos((h+1/15)*1.8)*.85,h+1/15],4)}}let o=new Float32Array(t*3);for(let a=0;a<t;a++){let l=Math.floor(Math.random()*e.length/3)*3;for(let c=0;c<3;c++)o[a*3+c]=e[l+c]+(Math.random()-.5)*.045}return new Ye(o,3)}function Eb(n,t){let e=document.createElement("canvas");e.width=480,e.height=660;let i=e.getContext("2d"),r=n==="A",s=r?"#e2d5a0":"#064038",o=i.createLinearGradient(0,0,430,660);o.addColorStop(0,r?"#247461":"#fffae9"),o.addColorStop(.62,r?"#093f38":"#ede7cf"),o.addColorStop(1,r?"#051f1e":"#c1bfa7"),i.fillStyle=o,i.beginPath(),i.roundRect(0,0,480,660,30),i.fill(),i.strokeStyle=s,i.fillStyle=s;for(let l of[7,17,22])i.beginPath(),i.roundRect(l,l,480-2*l,660-2*l,30-l),i.lineWidth=l===7?4:1.5,i.stroke();i.textAlign="center";for(let l=0;l<2;l++){i.font="bold 62px Georgia,serif";let c=n==="Q"?418:62;i.fillText(n,c,87),i.font="50px Georgia,serif",i.fillText(t,c,132),i.translate(480,660),i.rotate(Math.PI)}i.translate(240,330),i.globalAlpha=r?.28:.54,i.lineWidth=1.5;for(let l=0;l<52;l++)i.rotate(Math.PI/26),i.beginPath(),i.ellipse(0,0,154,207,0,0,Math.PI*2),i.stroke();r||(i.font="220px Georgia,serif",i.fillText(t,0,72));let a=new fr(e);return a.colorSpace=Ke,new _n({map:a,alphaTest:.5})}function Ab(){let n=document.createElement("canvas"),t=n.getContext("webgl2",{alpha:!0,antialias:!1});if(!t)return null;let e=new Wi({canvas:n,context:t,alpha:!0}),i=new gi,r=new Ve(39,1,.1,50),s=innerWidth<760||navigator.hardwareConcurrency<=4?6200:10500,o=new be,a=[1,2,3,6,0,4,5,7].map(M=>Tb(M,s)),l={day:{value:!1},blend:{value:0},density:{value:1},pointer:{value:new At(5,5)},burst:{value:0},time:{value:0}},c=new dr(o,new cn({transparent:!0,depthWrite:!1,blending:Ts,uniforms:l,vertexShader:`
      attribute vec3 dest;
      uniform bool day;
      uniform float blend,density,burst,time;
      uniform vec2 pointer;
      varying float light;
      void main(){
        vec3 pos=mix(position,dest,blend);
        vec3 seed=fract(sin(position.xyz*127.5)*43758.54)-.5;
        pos+=seed*2.1*sin(blend*3.14159);
        vec4 p=modelViewMatrix*vec4(pos,1.);
        vec4 clip=projectionMatrix*p;
        vec2 d=clip.xy/clip.w-pointer;
        float field=1.-smoothstep(.0,.42,length(d));
        clip.xy+=clip.w*(d*field*.86+seed.xy*burst*.22);
        clip.y+=clip.w*.005*sin(time+seed.z*5.);
        gl_Position=clip;
        light=clamp(.83+pos.z*.24+seed.y*.5+field*.5,.28,1.);
        gl_PointSize=day?clamp(density*23./(-p.z),1.6,4.5):clamp(density*17./(-p.z),1.,4.);
      }`,fragmentShader:`
      uniform bool day;
      varying float light;
      void main(){
        float d=length(gl_PointCoord-.5);
        vec3 ink=day?mix(vec3(.04,.48,.36),vec3(.0,.15,.12),light):vec3(.12+.84*light,1.,.79);
        float alpha=day?.65+.35*light:light;
        gl_FragColor=vec4(ink,alpha*(1.-smoothstep(.15,.5,d)));
      }`}));c.frustumCulled=!1,i.add(c);let h=new Oo(28,28,2517078,1324847);h.material.transparent=!0,h.material.depthWrite=!1,h.renderOrder=-1,h.position.y=-2.05,i.add(h),i.fog=new vo(330505,6,16);let u=new _n({color:5425314});for(let M of[2.35,2.48,2.5]){let L=new Ie(new gr(M-.013,M,100),u);L.rotation.x=-Math.PI/2,L.position.y=-1.9,i.add(L)}let f=new xi({color:5435318,metalness:.6,roughness:.3}),d=new xi({color:15526348,metalness:.68,roughness:.27}),x=new xi({color:1062447,metalness:.5,roughness:.36});i.add(new yi(16775386,9043930,1.5));for(let[M,L,R,I]of[[-3,4,3,16777215],[3,1,1,7731902],[2,3,-4,16777215]]){let D=new vi(I,3);D.position.set(M,L,R),i.add(D)}function v(M,L,R,I=0,D=0,U=0){let B=new Ie(L,R);return B.position.set(I,D,U),M.add(B),B}let m=new qe,p=new qe;i.add(m,p);let _=new vs;_.moveTo(0,1.32),_.lineTo(1.08,.87),_.bezierCurveTo(1.08,-.55,.77,-.98,0,-1.43),_.bezierCurveTo(-.77,-.98,-1.08,-.55,-1.08,.87),_.closePath();let y=new Po(_,{depth:.14,bevelSize:.045,bevelThickness:.05});v(m,y,f),v(m,y,x,0,0,.12).scale.set(.91,.91,1),v(m,new No(.25,.065,12,44),d,0,.25,.41),v(m,new je(.77,.56,.15),d,0,-.14,.42),v(m,new bo(.08,.08,.1),x,0,-.11,.49).rotation.x=Math.PI/2;let g=new Jn(2.4,3.3);function b(){for(let[M,L,R]of[[-1,"K","\u2663"],[0,"A","\u2660"],[1,"Q","\u2666"]]){let I=v(p,g,Eb(L,R),0,0,M?-.21:0);I.userData.side=M}}let E=-1,w,T=Ba(.55),S=1;return(M,L,R,I,D,U)=>{U?(n.parentNode!==M.parentNode&&M.after(n),M.style.visibility="hidden"):(n.parentNode&&n.remove(),M.style.visibility=""),l.pointer.value.set(D.x,D.y),l.burst.value=D.burst,l.time.value=R*.0017;let B=Math.floor(L),Y=gd((L-B-.26)/.48);B!==E&&(o.setAttribute("position",a[B]),o.setAttribute("dest",a[Math.min(7,B+1)]),E=B),l.blend.value=Y*Y*(3-2*Y);let H=M.clientWidth,rt=M.clientHeight;if(!H||!rt)return;U&&(S=T(R));let ut=S*Math.min(devicePixelRatio,1.35,950/H);(M.width!==Math.round(H*ut)||M.height!==Math.round(rt*ut))&&(M.width=Math.round(H*ut),M.height=Math.round(rt*ut)),(n.width!==M.width||n.height!==M.height)&&e.setSize(M.width,M.height,!1),r.aspect!==H/rt&&(r.aspect=H/rt,r.updateProjectionMatrix()),l.density.value=ut;let it=Math.sin(R*55e-5+L*2)*.28+I*.65;c.rotation.y=it+D.yaw,c.rotation.x=B===3?.37:B===2?0:.04,p.visible=B===5;let gt=document.documentElement.classList.contains("light");if(l.day.value=gt&&!p.visible,c.material.blending=l.day.value?fi:Ts,w!==gt&&(w=gt,h.material.opacity=gt?.19:1,h.material.fog=!gt,h.material.needsUpdate=!0,u.color.setHex(gt?30297:5425314),x.color.setHex(gt?9889474:1062447),i.fog.color.setHex(gt?14872548:330505)),c.scale.setScalar(p.visible?.85:1),c.position.y=p.visible?.43+Math.sin(R*.0015)*.055:0,p.visible){p.children.length||b(),c.rotation.y*=.58,p.rotation.copy(c.rotation),p.scale.copy(c.scale),p.position.copy(c.position);let q=.41+I*.09+D.burst*.14;for(let St of p.children){let j=St.userData.side;St.rotation.z=-j*q,St.position.x=j*(.66+q),St.position.y=j?-.35:0}}if(m.visible=B===6,m.rotation.y=it,m.visible&&(c.rotation.y=R*23e-5+D.yaw),r.position.set(Math.sin(L)*.8,1.5+Math.sin(L*2)*.6,8.75/Math.min(1,H/rt)+Math.sin(Y*Math.PI)),r.lookAt(0,-.28,0),e.render(i,r),U)return;let wt=M.getContext("2d");wt.clearRect(0,0,M.width,M.height),wt.drawImage(n,0,0)}}function Hm(){let n=document.querySelector("#experience"),t=n.firstElementChild,e=[...n.querySelectorAll("article")],i=e.length-1,r=["Feb 2025","May 2026","Sep 2026","Freelance"];t.insertAdjacentHTML("beforeend",`<div class="career-rail">
    <input type="range" min="0" max="${i}" step=".001" aria-label="Experience timeline">
    <div>${Xc.map((T,S)=>"<button><small>"+r[S]+"</small>"+T+"</button>").join("")}</div>
    <button class="career-next"></button></div>`);let s=t.querySelector("input"),o=[...s.nextElementSibling.children],a=t.querySelector(".career-next"),l=[...document.querySelectorAll(".career-stage canvas")],c=new Set,h=[Xc,["Education"],["Leadership"],["Top 10"],["Security"]],u=[0,4,5,7,6],f=l.map((T,S)=>{let M=T.parentElement,L={x:5,y:5,yaw:0,goal:0,burst:0,angle:NaN,frozen:!1};M.onpointermove=I=>{if(Rr())return;let D=M.getBoundingClientRect();L.x=(I.clientX-D.left)*2/D.width-1,L.y=1-(I.clientY-D.top)*2/D.height,L.goal=L.x*.67},M.onpointerleave=()=>{L.x=L.y=5,L.goal=0},M.onclick=()=>{Rr()||(L.burst=1)};let R=document.createElement("div");return R.className="career-drum",R.innerHTML=h[S].map((I,D)=>{let U=Math.min(12,112/I.length);return[...I.toUpperCase()].map((B,Y)=>'<span data-chapter="'+D+'" style="--azimuth:'+(D*180+(Y-(I.length-1)/2)*U)+'deg">'+B+"</span>").join("")}).join(""),M.append(R),L.drum=R,L}),d,x=-1,v=0,m=0,p=0,_=0;function y(T){if(v=0,!c.size||Rr()||document.hidden)return;if(d===void 0){try{d=Ab()}catch{d=null}d||(document.documentElement.classList.add("career-flat"),E())}if(!d)return;let S=Math.min(65,T-_);_=T,p+=(m-p)*(1-Math.exp(-S/72)),Math.abs(p-m)<.001&&(p=m);let M=null,L=1/0;for(let R of c){let I=f[l.indexOf(R)],D=R.getBoundingClientRect();I.offset=(D.top+D.height/2)/innerHeight-.5;let U=I.x!==5?-1:Math.abs(I.offset);U<L&&(L=U,M=R)}for(let R of c){if(R===M)continue;let I=l.indexOf(R),D=f[I];D.frozen||(d(R,I?u[I]:p,T,D.offset,D,!1),D.frozen=!0)}if(M){let R=M,I=l.indexOf(R),D=f[I].offset;f[I].frozen=!1;let U=f[I];U.yaw+=(U.goal-U.yaw)*(1-Math.exp(-S/115)),U.burst*=Math.exp(-S/300);let B=Math.floor(p);if(!I&&U.pair!==B){U.pair=B;for(let ut of U.drum.children)ut.hidden=+ut.dataset.chapter<B||+ut.dataset.chapter>B+1}let Y=gd((p-B-.15)/.7),H=I===2?D*36:I?D*138:-(B+Y*Y*(3-2*Y))*180,rt=Math.round((H+U.yaw*10)*10)/10;rt!==U.angle&&(U.angle=rt,U.drum.style.setProperty("--bearing",rt+"deg")),d(R,I?u[I]:p,T,D,U,!0)}v=requestAnimationFrame(y)}function g(){m=i*gd(-n.getBoundingClientRect().top/Math.max(1,n.offsetHeight-t.offsetHeight));let T=Math.round(m);+s.value!==m&&(s.value=m),s.style.setProperty("--fill",m/i*100+"%"),T!==x&&(x=T,e.forEach((S,M)=>{S.classList.toggle("present",T===M),o[M].setAttribute("aria-current",T===M)}),s.setAttribute("aria-valuetext",Xc[T]),a.textContent="Next: "+(Xc[T+1]||"Education")+" \u2193"),!v&&c.size&&!Rr()&&!document.hidden&&d!==null&&(v=requestAnimationFrame(y))}function b(T,S=!1){let M=n.offsetHeight-t.offsetHeight;window.scrollTo({top:scrollY+n.getBoundingClientRect().top+M*T/i,behavior:S&&!Rr()?"smooth":"instant"}),S||g()}o.forEach((T,S)=>T.onclick=()=>b(S,!0)),a.onclick=()=>x<i?b(x+1,!0):document.querySelector("#education").scrollIntoView({behavior:Rr()?"instant":"smooth"}),s.oninput=()=>b(+s.value),s.onkeydown=T=>{let S={ArrowLeft:-1,ArrowDown:-1,ArrowUp:1,ArrowRight:1,PageUp:1,PageDown:-1}[T.key];S&&(T.preventDefault(),b(Math.max(0,Math.min(i,x+S)),!0))};function E(){f.forEach(T=>T.frozen=!1),n.classList.remove("compact"),(d===null||Rr()||t.scrollHeight>t.offsetHeight+1)&&n.classList.add("compact"),g()}let w=new IntersectionObserver(T=>{for(let S of T)S.isIntersecting?c.add(S.target):c.delete(S.target);g()});l.forEach(T=>w.observe(T)),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",E),document.addEventListener("visibilitychange",g),window.addEventListener("motionchange",E),window.addEventListener("themechange",()=>{f.forEach(T=>T.frozen=!1),g()}),document.fonts.ready.then(E),E()}function xd(n,t){n.indexOf(t)===-1&&n.push(t)}function Lr(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}var dn=(n,t,e)=>e>t?t:e<n?n:e;var Hn=()=>{},xn=()=>{};var fn={};var Ko=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n);var yd=n=>typeof n=="object"&&n!==null;var Jo=n=>/^0[^.\s]+$/u.test(n);function Qo(n){let t;return()=>(t===void 0&&(t=n()),t)}var Sn=n=>n;var Ir=(...n)=>n.reduce((t,e)=>i=>e(t(i)));var Pr=(n,t,e)=>{let i=t-n;return i?(e-n)/i:1};var Dr=class{constructor(){this.subscriptions=[]}add(t){return xd(this.subscriptions,t),()=>Lr(this.subscriptions,t)}notify(t,e,i){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](t,e,i);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(t,e,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var ke=n=>n*1e3,nn=n=>n/1e3;var jo=(n,t)=>t?n*(1e3/t):0;var Gm=(n,t,e)=>{let i=t-n;return((e-n)%i+i)%i+n};var Wm=(n,t,e)=>(((1-3*e+3*t)*n+(3*e-6*t))*n+3*t)*n,Cb=1e-7,Rb=12;function Lb(n,t,e,i,r){let s,o,a=0;do o=t+(e-t)/2,s=Wm(o,i,r)-n,s>0?e=o:t=o;while(Math.abs(s)>Cb&&++a<Rb);return o}function qi(n,t,e,i){if(n===t&&e===i)return Sn;let r=s=>Lb(s,0,1,n,e);return s=>s===0||s===1?s:Wm(r(s),t,i)}var qc=n=>t=>t<=.5?n(2*t)/2:(2-n(2*(1-t)))/2;var Nr=n=>t=>1-n(1-t);var Yc=qi(.33,1.53,.69,.99),Us=Nr(Yc),ta=qc(Us);var ea=n=>n>=1?1:(n*=2)<1?.5*Us(n):.5*(2-Math.pow(2,-10*(n-1)));var na=n=>1-Math.sin(Math.acos(n)),vd=Nr(na),ia=qc(na);var _d=qi(.42,0,1,1),Md=qi(0,0,.58,1),ra=qi(.42,0,.58,1);var sa=n=>Array.isArray(n)&&typeof n[0]!="number";function oa(n,t){return sa(n)?n[Gm(0,n.length,t)]:n}var aa=n=>Array.isArray(n)&&typeof n[0]=="number";var Xm={linear:Sn,easeIn:_d,easeInOut:ra,easeOut:Md,circIn:na,circInOut:ia,circOut:vd,backIn:Us,backInOut:ta,backOut:Yc,anticipate:ea},Ib=n=>typeof n=="string",$c=n=>{if(aa(n)){xn(n.length===4,"Cubic bezier arrays must contain four numerical values.","cubic-bezier-length");let[t,e,i,r]=n;return qi(t,e,i,r)}else if(Ib(n))return xn(Xm[n]!==void 0,`Invalid easing type '${n}'`,"invalid-easing-type"),Xm[n];return n};var la=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function qm(n){let t=new Set,e=new Set,i=!1,r=!1,s=new WeakSet,o={delta:0,timestamp:0,isProcessing:!1};function a(c){s.has(c)&&(l.schedule(c),n()),c(o)}let l={schedule:(c,h=!1,u=!1)=>{let d=u&&i?t:e;return h&&s.add(c),d.add(c),c},cancel:c=>{e.delete(c),s.delete(c)},process:c=>{if(o=c,i){r=!0;return}i=!0;let h=t;t=e,e=h,t.forEach(a),t.clear(),i=!1,r&&(r=!1,l.process(c))}};return l}var Pb=40;function Zc(n,t){let e=!1,i=!0,r={delta:0,timestamp:0,isProcessing:!1},s=()=>e=!0,o=la.reduce((y,g)=>(y[g]=qm(s),y),{}),{setup:a,read:l,resolveKeyframes:c,preUpdate:h,update:u,preRender:f,render:d,postRender:x}=o,v=()=>{let y=fn.useManualTiming,g=y?r.timestamp:performance.now();e=!1,y||(r.delta=i?1e3/60:Math.max(Math.min(g-r.timestamp,Pb),1)),r.timestamp=g,r.isProcessing=!0,a.process(r),l.process(r),c.process(r),h.process(r),u.process(r),f.process(r),d.process(r),x.process(r),r.isProcessing=!1,e&&t&&(i=!1,n(v))},m=()=>{e=!0,i=!0,r.isProcessing||n(v)};return{schedule:la.reduce((y,g)=>{let b=o[g];return y[g]=(E,w=!1,T=!1)=>(e||m(),b.schedule(E,w,T)),y},{}),cancel:y=>{for(let g=0;g<la.length;g++)o[la[g]].cancel(y)},state:r,steps:o}}var{schedule:rn,cancel:ca,state:Bs,steps:mC}=Zc(typeof requestAnimationFrame<"u"?requestAnimationFrame:Sn,!0);var Kc;function Db(){Kc=void 0}var Ge={now:()=>(Kc===void 0&&Ge.set(Bs.isProcessing||fn.useManualTiming?Bs.timestamp:performance.now()),Kc),set:n=>{Kc=n,queueMicrotask(Db)}};var Ym=n=>t=>typeof t=="string"&&t.startsWith(n),Jc=Ym("--"),Nb=Ym("var(--"),Os=n=>Nb(n)?Fb.test(n.split("/*")[0].trim()):!1,Fb=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function bd(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var ni={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},Ti={...ni,transform:n=>dn(0,1,n)},ha={...ni,default:1};var Yi=n=>Math.round(n*1e5)/1e5;var ks=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function $m(n){return n==null}var Zm=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;var Vs=(n,t)=>e=>!!(typeof e=="string"&&Zm.test(e)&&e.startsWith(n)||t&&!$m(e)&&Object.prototype.hasOwnProperty.call(e,t)),Qc=(n,t,e)=>i=>{if(typeof i!="string")return i;let[r,s,o,a]=i.match(ks);return{[n]:parseFloat(r),[t]:parseFloat(s),[e]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var Ub=n=>dn(0,255,n),Sd={...ni,transform:n=>Math.round(Ub(n))},ii={test:Vs("rgb","red"),parse:Qc("red","green","blue"),transform:({red:n,green:t,blue:e,alpha:i=1})=>"rgba("+Sd.transform(n)+", "+Sd.transform(t)+", "+Sd.transform(e)+", "+Yi(Ti.transform(i))+")"};function Bb(n){let t="",e="",i="",r="";return n.length>5?(t=n.substring(1,3),e=n.substring(3,5),i=n.substring(5,7),r=n.substring(7,9)):(t=n.substring(1,2),e=n.substring(2,3),i=n.substring(3,4),r=n.substring(4,5),t+=t,e+=e,i+=i,r+=r),{red:parseInt(t,16),green:parseInt(e,16),blue:parseInt(i,16),alpha:r?parseInt(r,16)/255:1}}var ua={test:Vs("#"),parse:Bb,transform:ii.transform};var da=n=>({test:t=>typeof t=="string"&&t.endsWith(n)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${n}`}),Gn=da("deg"),$i=da("%"),Ot=da("px"),Km=da("vh"),Jm=da("vw"),wd={...$i,parse:n=>$i.parse(n)/100,transform:n=>$i.transform(n*100)};var Zi={test:Vs("hsl","hue"),parse:Qc("hue","saturation","lightness"),transform:({hue:n,saturation:t,lightness:e,alpha:i=1})=>"hsla("+Math.round(n)+", "+$i.transform(Yi(t))+", "+$i.transform(Yi(e))+", "+Yi(Ti.transform(i))+")"};var Ae={test:n=>ii.test(n)||ua.test(n)||Zi.test(n),parse:n=>ii.test(n)?ii.parse(n):Zi.test(n)?Zi.parse(n):ua.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?ii.transform(n):Zi.transform(n),getAnimatableNone:n=>{let t=Ae.parse(n);return t.alpha=0,Ae.transform(t)}};var Qm=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Ob(n){return isNaN(n)&&typeof n=="string"&&(n.match(ks)?.length||0)+(n.match(Qm)?.length||0)>0}var tg="number",eg="color",kb="var",Vb="var(",jm="${}",zb=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Ki(n){let t=n.toString(),e=[],i={color:[],number:[],var:[]},r=[],s=0,a=t.replace(zb,l=>(Ae.test(l)?(i.color.push(s),r.push(eg),e.push(Ae.parse(l))):l.startsWith(Vb)?(i.var.push(s),r.push(kb),e.push(l)):(i.number.push(s),r.push(tg),e.push(parseFloat(l))),++s,jm)).split(jm);return{values:e,split:a,indexes:i,types:r}}function Hb(n){return Ki(n).values}function ng({split:n,types:t}){let e=n.length;return i=>{let r="";for(let s=0;s<e;s++)if(r+=n[s],i[s]!==void 0){let o=t[s];o===tg?r+=Yi(i[s]):o===eg?r+=Ae.transform(i[s]):r+=i[s]}return r}}function Gb(n){return ng(Ki(n))}var Wb=n=>typeof n=="number"?0:Ae.test(n)?Ae.getAnimatableNone(n):n,Xb=(n,t)=>typeof n=="number"?t?.trim().endsWith("/")?n:0:Wb(n);function qb(n){let t=Ki(n);return ng(t)(t.values.map((i,r)=>Xb(i,t.split[r])))}var We={test:Ob,parse:Hb,createTransformer:Gb,getAnimatableNone:qb};function Td(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*(2/3-e)*6:n}function ig({hue:n,saturation:t,lightness:e,alpha:i}){n/=360,t/=100,e/=100;let r=0,s=0,o=0;if(!t)r=s=o=e;else{let a=e<.5?e*(1+t):e+t-e*t,l=2*e-a;r=Td(l,a,n+1/3),s=Td(l,a,n),o=Td(l,a,n-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:i}}function zs(n,t){return e=>e>0?t:n}var wn=(n,t,e)=>n+(t-n)*e;var Ed=(n,t,e)=>{let i=n*n,r=e*(t*t-i)+i;return r<0?0:Math.sqrt(r)},Yb=[ua,ii,Zi],$b=n=>Yb.find(t=>t.test(n));function rg(n){let t=$b(n);if(Hn(!!t,`'${n}' is not an animatable color. Use the equivalent color code instead.`,"color-not-animatable"),!t)return!1;let e=t.parse(n);return t===Zi&&(e=ig(e)),e}var Ad=(n,t)=>{let e=rg(n),i=rg(t);if(!e||!i)return zs(n,t);let r={...e};return s=>(r.red=Ed(e.red,i.red,s),r.green=Ed(e.green,i.green,s),r.blue=Ed(e.blue,i.blue,s),r.alpha=wn(e.alpha,i.alpha,s),ii.transform(r))};var jc=new Set(["none","hidden"]);function sg(n,t){return jc.has(n)?e=>e<=0?n:t:e=>e>=1?t:n}function Zb(n,t){return e=>wn(n,t,e)}function th(n){return typeof n=="number"?Zb:typeof n=="string"?Os(n)?zs:Ae.test(n)?Ad:Qb:Array.isArray(n)?og:typeof n=="object"?Ae.test(n)?Ad:Kb:zs}function og(n,t){let e=[...n],i=e.length,r=n.map((s,o)=>th(s)(s,t[o]));return s=>{for(let o=0;o<i;o++)e[o]=r[o](s);return e}}function Kb(n,t){let e={...n,...t},i={};for(let r in e)n[r]!==void 0&&t[r]!==void 0&&(i[r]=th(n[r])(n[r],t[r]));return r=>{for(let s in i)e[s]=i[s](r);return e}}function Jb(n,t){let e=[],i={color:0,var:0,number:0};for(let r=0;r<t.values.length;r++){let s=t.types[r],o=n.indexes[s][i[s]],a=n.values[o]??0;e[r]=a,i[s]++}return e}var Qb=(n,t)=>{let e=We.createTransformer(t),i=Ki(n),r=Ki(t);return i.indexes.var.length===r.indexes.var.length&&i.indexes.color.length===r.indexes.color.length&&i.indexes.number.length>=r.indexes.number.length?jc.has(n)&&!r.values.length||jc.has(t)&&!i.values.length?sg(n,t):Ir(og(Jb(i,r),r.values),e):(Hn(!0,`Complex values '${n}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,"complex-values-different"),zs(n,t))};function eh(n,t,e){return typeof n=="number"&&typeof t=="number"&&typeof e=="number"?wn(n,t,e):th(n)(n,t)}var ag=n=>{let t=({timestamp:e})=>n(e);return{start:(e=!0)=>rn.update(t,e),stop:()=>ca(t),now:()=>Bs.isProcessing?Bs.timestamp:Ge.now()}};var nh=(n,t,e=10)=>{let i="",r=Math.max(Math.round(t/e),2);for(let s=0;s<r;s++)i+=Math.round(n(s/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function Hs(n){let t=0,e=50,i=n.next(t);for(;!i.done&&t<2e4;)t+=e,i=n.next(t);return t>=2e4?1/0:t}function fa(n,t=100,e){let i=e({...n,keyframes:[0,t]}),r=Math.min(Hs(i),2e4);return{type:"keyframes",ease:s=>i.next(r*s).value/t,duration:nn(r)}}var Pe={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Ld(n,t){return n*Math.sqrt(1-t*t)}var jb=12;function tS(n,t,e){let i=e;for(let r=1;r<jb;r++)i=i-n(i)/t(i);return i}var Rd=.001;function eS({duration:n=Pe.duration,bounce:t=Pe.bounce,velocity:e=Pe.velocity,mass:i=Pe.mass}){let r,s;Hn(n<=ke(Pe.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let o=1-t;o=dn(Pe.minDamping,Pe.maxDamping,o),n=dn(Pe.minDuration,Pe.maxDuration,nn(n)),o<1?(r=c=>{let h=c*o,u=h*n,f=h-e,d=Ld(c,o),x=Math.exp(-u);return Rd-f/d*x},s=c=>{let u=c*o*n,f=u*e+e,d=Math.pow(o,2)*Math.pow(c,2)*n,x=Math.exp(-u),v=Ld(Math.pow(c,2),o);return(-r(c)+Rd>0?-1:1)*((f-d)*x)/v}):(r=c=>{let h=Math.exp(-c*n),u=(c-e)*n+1;return-Rd+h*u},s=c=>{let h=Math.exp(-c*n),u=(e-c)*(n*n);return h*u});let a=5/n,l=tS(r,s,a);if(n=ke(n),isNaN(l))return{stiffness:Pe.stiffness,damping:Pe.damping,duration:n};{let c=Math.pow(l,2)*i;return{stiffness:c,damping:o*2*Math.sqrt(i*c),duration:n}}}var nS=["duration","bounce"],iS=["stiffness","damping","mass"];function lg(n,t){return t.some(e=>n[e]!==void 0)}function rS(n){let t={velocity:Pe.velocity,stiffness:Pe.stiffness,damping:Pe.damping,mass:Pe.mass,isResolvedFromDuration:!1,...n};if(!lg(n,iS)&&lg(n,nS))if(t.velocity=0,n.visualDuration){let e=n.visualDuration,i=2*Math.PI/(e*1.2),r=i*i,s=2*dn(.05,1,1-(n.bounce||0))*Math.sqrt(r);t={...t,mass:Pe.mass,stiffness:r,damping:s}}else{let e=eS({...n,velocity:0});t={...t,...e,mass:Pe.mass},t.isResolvedFromDuration=!0}return t}function Wn(n=Pe.visualDuration,t=Pe.bounce){let e=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:t}:n,{restSpeed:i,restDelta:r}=e,s=e.keyframes[0],o=e.keyframes[e.keyframes.length-1],a={done:!1,value:s},{stiffness:l,damping:c,mass:h,duration:u,velocity:f,isResolvedFromDuration:d}=rS({...e,velocity:-nn(e.velocity||0)}),x=f||0,v=c/(2*Math.sqrt(l*h)),m=o-s,p=nn(Math.sqrt(l/h)),_=Math.abs(m)<5;i||(i=_?Pe.restSpeed.granular:Pe.restSpeed.default),r||(r=_?Pe.restDelta.granular:Pe.restDelta.default);let y,g,b,E,w,T;if(v<1)b=Ld(p,v),E=(x+v*p*m)/b,y=M=>{let L=Math.exp(-v*p*M);return o-L*(E*Math.sin(b*M)+m*Math.cos(b*M))},w=v*p*E+m*b,T=v*p*m-E*b,g=M=>Math.exp(-v*p*M)*(w*Math.sin(b*M)+T*Math.cos(b*M));else if(v===1){y=L=>o-Math.exp(-p*L)*(m+(x+p*m)*L);let M=x+p*m;g=L=>Math.exp(-p*L)*(p*M*L-x)}else{let M=p*Math.sqrt(v*v-1);y=D=>{let U=Math.exp(-v*p*D),B=Math.min(M*D,300);return o-U*((x+v*p*m)*Math.sinh(B)+M*m*Math.cosh(B))/M};let L=(x+v*p*m)/M,R=v*p*L-m*M,I=v*p*m-L*M;g=D=>{let U=Math.exp(-v*p*D),B=Math.min(M*D,300);return U*(R*Math.sinh(B)+I*Math.cosh(B))}}let S={calculatedDuration:d&&u||null,velocity:M=>ke(g(M)),next:M=>{if(!d&&v<1){let R=Math.exp(-v*p*M),I=Math.sin(b*M),D=Math.cos(b*M),U=o-R*(E*I+m*D),B=ke(R*(w*I+T*D));return a.done=Math.abs(B)<=i&&Math.abs(o-U)<=r,a.value=a.done?o:U,a}let L=y(M);if(d)a.done=M>=u;else{let R=ke(g(M));a.done=Math.abs(R)<=i&&Math.abs(o-L)<=r}return a.value=a.done?o:L,a},toString:()=>{let M=Math.min(Hs(S),2e4),L=nh(R=>S.next(M*R).value,M,30);return M+"ms "+L},toTransition:()=>{}};return S}Wn.applyToOptions=n=>{let t=fa(n,100,Wn);return n.ease=t.ease,n.duration=ke(t.duration),n.type="keyframes",n};var sS=5;function ih(n,t,e){let i=Math.max(t-sS,0);return jo(e-n(i),t-i)}function pa({keyframes:n,velocity:t=0,power:e=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:h}){let u=n[0],f={done:!1,value:u},d=T=>a!==void 0&&T<a||l!==void 0&&T>l,x=T=>a===void 0?l:l===void 0||Math.abs(a-T)<Math.abs(l-T)?a:l,v=e*t,m=u+v,p=o===void 0?m:o(m);p!==m&&(v=p-u);let _=T=>-v*Math.exp(-T/i),y=T=>p+_(T),g=T=>{let S=_(T),M=y(T);f.done=Math.abs(S)<=c,f.value=f.done?p:M},b,E,w=T=>{d(f.value)&&(b=T,E=Wn({keyframes:[f.value,x(f.value)],velocity:ih(y,T,f.value),damping:r,stiffness:s,restDelta:c,restSpeed:h}))};return w(0),{calculatedDuration:null,next:T=>{let S=!1;return!E&&b===void 0&&(S=!0,g(T),w(T)),b!==void 0&&T>=b?E.next(T-b):(!S&&g(T),f)}}}function oS(n,t,e){let i=[],r=e||fn.mix||eh,s=n.length-1;for(let o=0;o<s;o++){let a=r(n[o],n[o+1]);if(t){let l=Array.isArray(t)?t[o]||Sn:t;a=Ir(l,a)}i.push(a)}return i}function cg(n,t,{clamp:e=!0,ease:i,mixer:r}={}){let s=n.length;if(xn(s===t.length,"Both input and output ranges must be the same length","range-length"),s===1)return()=>t[0];if(s===2&&t[0]===t[1])return()=>t[1];let o=n[0]===n[1];n[0]>n[s-1]&&(n=[...n].reverse(),t=[...t].reverse());let a=oS(t,i,r),l=a.length,c=h=>{if(o&&h<n[0])return t[0];let u=0;if(l>1)for(;u<n.length-2&&!(h<n[u+1]);u++);let f=Pr(n[u],n[u+1],h);return a[u](f)};return e?h=>c(dn(n[0],n[s-1],h)):c}function ma(n,t){let e=n[n.length-1];for(let i=1;i<=t;i++){let r=Pr(0,t,i);n.push(wn(e,1,r))}}function ga(n){let t=[0];return ma(t,n.length-1),t}function hg(n,t){return n.map(e=>e*t)}function aS(n,t){return n.map(()=>t||ra).splice(0,n.length-1)}function Fr({duration:n=300,keyframes:t,times:e,ease:i="easeInOut"}){let r=sa(i)?i.map($c):$c(i),s={done:!1,value:t[0]},o=hg(e&&e.length===t.length?e:ga(t),n),a=cg(o,t,{ease:Array.isArray(r)?r:aS(t,r)});return{calculatedDuration:n,next:l=>(s.value=a(l),s.done=l>=n,s)}}var lS=n=>n!==null;function Ji(n,{repeat:t,repeatType:e="loop"},i,r=1){let s=n.filter(lS),a=r<0||t&&e!=="loop"&&t%2===1?0:s.length-1;return!a||i===void 0?s[a]:i}var cS={decay:pa,inertia:pa,tween:Fr,keyframes:Fr,spring:Wn};function rh(n){typeof n.type=="string"&&(n.type=cS[n.type])}var Qi=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,e){return this.finished.then(t,e)}};var hS=n=>n/100,Ei=class extends Qi{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:e}=this.options;e&&e.updatedAt!==Ge.now()&&this.tick(Ge.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){let{options:t}=this;rh(t);let{type:e=Fr,repeat:i=0,repeatDelay:r=0,repeatType:s,velocity:o=0}=t,{keyframes:a}=t,l=e||Fr;l!==Fr&&typeof a[0]!="number"&&(this.mixKeyframes=Ir(hS,eh(a[0],a[1])),a=[0,100]);let c=l({...t,keyframes:a});s==="mirror"&&(this.mirroredGenerator=l({...t,keyframes:[...a].reverse(),velocity:-o})),c.calculatedDuration===null&&(c.calculatedDuration=Hs(c));let{calculatedDuration:h}=c;this.calculatedDuration=h,this.resolvedDuration=h+r,this.totalDuration=this.resolvedDuration*(i+1)-r,this.generator=c}updateTime(t){let e=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=e}tick(t,e=!1){let{generator:i,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a,calculatedDuration:l}=this;if(this.startTime===null)return i.next(0);let{delay:c=0,keyframes:h,repeat:u,repeatType:f,repeatDelay:d,type:x,onUpdate:v,finalKeyframe:m}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-r/this.speed,this.startTime)),e?this.currentTime=t:this.updateTime(t);let p=this.currentTime-c*(this.playbackSpeed>=0?1:-1),_=this.playbackSpeed>=0?p<0:p>r;this.currentTime=Math.max(p,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=r);let y=this.currentTime,g=i;if(u){let T=Math.min(this.currentTime,r)/a,S=Math.floor(T),M=T%1;!M&&T>=1&&(M=1),M===1&&S--,S=Math.min(S,u+1),!!(S%2)&&(f==="reverse"?(M=1-M,d&&(M-=d/a)):f==="mirror"&&(g=o)),y=dn(0,1,M)*a}let b;_?(this.delayState.value=h[0],b=this.delayState):b=g.next(y),s&&!_&&(b.value=s(b.value));let{done:E}=b;!_&&l!==null&&(E=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let w=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&E);return w&&x!==pa&&(b.value=Ji(h,this.options,m,this.speed)),v&&v(b.value),w&&this.finish(),b}then(t,e){return this.finished.then(t,e)}get duration(){return nn(this.calculatedDuration)}get iterationDuration(){let{delay:t=0}=this.options||{};return this.duration+nn(t)}get time(){return nn(this.currentTime)}set time(t){t=ke(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=t,this.tick(t))}getGeneratorVelocity(){let t=this.currentTime;if(t<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(t);let e=this.generator.next(t).value;return ih(i=>this.generator.next(i).value,t,e)}get speed(){return this.playbackSpeed}set speed(t){let e=this.playbackSpeed!==t;e&&this.driver&&this.updateTime(Ge.now()),this.playbackSpeed=t,e&&this.driver&&(this.time=nn(this.currentTime))}play(){if(this.isStopped)return;let{driver:t=ag,startTime:e}=this.options;this.driver||(this.driver=t(r=>this.tick(r))),this.options.onPlay?.();let i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=e??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Ge.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),t.observe(this)}};function ug(n){for(let t=1;t<n.length;t++)n[t]??(n[t]=n[t-1])}var Ur=n=>n*180/Math.PI,Id=n=>{let t=Ur(Math.atan2(n[1],n[0]));return Pd(t)},uS={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Id,rotateZ:Id,skewX:n=>Ur(Math.atan(n[1])),skewY:n=>Ur(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Pd=n=>(n=n%360,n<0&&(n+=360),n),dg=Id,fg=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),pg=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),dS={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:fg,scaleY:pg,scale:n=>(fg(n)+pg(n))/2,rotateX:n=>Pd(Ur(Math.atan2(n[6],n[5]))),rotateY:n=>Pd(Ur(Math.atan2(-n[2],n[0]))),rotateZ:dg,rotate:dg,skewX:n=>Ur(Math.atan(n[4])),skewY:n=>Ur(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function sh(n){return n.includes("scale")?1:0}function oh(n,t){if(!n||n==="none")return sh(t);let e=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),i,r;if(e)i=dS,r=e;else{let a=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=uS,r=a}if(!r)return sh(t);let s=i[t],o=r[1].split(",").map(fS);return typeof s=="function"?s(o):o[s]}var mg=(n,t)=>{let{transform:e="none"}=getComputedStyle(n);return oh(e,t)};function fS(n){return parseFloat(n.trim())}var ri=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Dn=new Set([...ri,"pathRotation"]);var Dd=n=>n===ni||n===Ot,pS=new Set(["x","y","z"]),mS=ri.filter(n=>!pS.has(n));function gg(n){let t=[];return mS.forEach(e=>{let i=n.getValue(e);i!==void 0&&(t.push([e,i.get()]),i.set(e.startsWith("scale")?1:0))}),t}var Ai={width:({x:n},{paddingLeft:t="0",paddingRight:e="0",boxSizing:i})=>{let r=n.max-n.min;return i==="border-box"?r:r-parseFloat(t)-parseFloat(e)},height:({y:n},{paddingTop:t="0",paddingBottom:e="0",boxSizing:i})=>{let r=n.max-n.min;return i==="border-box"?r:r-parseFloat(t)-parseFloat(e)},top:(n,{top:t})=>parseFloat(t),left:(n,{left:t})=>parseFloat(t),bottom:({y:n},{top:t})=>parseFloat(t)+(n.max-n.min),right:({x:n},{left:t})=>parseFloat(t)+(n.max-n.min),x:(n,{transform:t})=>oh(t,"x"),y:(n,{transform:t})=>oh(t,"y")};Ai.translateX=Ai.x;Ai.translateY=Ai.y;var Br=new Set,Nd=!1,Fd=!1,Ud=!1;function xg(){if(Fd){let n=Array.from(Br).filter(i=>i.needsMeasurement),t=new Set(n.map(i=>i.element)),e=new Map;t.forEach(i=>{let r=gg(i);r.length&&(e.set(i,r),i.render())}),n.forEach(i=>i.measureInitialState()),t.forEach(i=>{i.render();let r=e.get(i);r&&r.forEach(([s,o])=>{i.getValue(s)?.set(o)})}),n.forEach(i=>i.measureEndState()),n.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Fd=!1,Nd=!1,Br.forEach(n=>n.complete(Ud)),Br.clear()}function yg(){Br.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Fd=!0)})}function vg(){Ud=!0,yg(),xg(),Ud=!1}var ji=class{constructor(t,e,i,r,s,o=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=e,this.name=i,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(Br.add(this),Nd||(Nd=!0,rn.read(yg),rn.resolveKeyframes(xg))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:t,name:e,element:i,motionValue:r}=this;if(t[0]===null){let s=r?.get(),o=t[t.length-1];if(s!==void 0)t[0]=s;else if(i&&e){let a=i.readValue(e,o);a!=null&&(t[0]=a)}t[0]===void 0&&(t[0]=o),r&&s===void 0&&r.set(t[0])}ug(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),Br.delete(this)}cancel(){this.state==="scheduled"&&(Br.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};var _g=n=>n.startsWith("--");function ah(n,t,e){_g(t)?n.style.setProperty(t,e):n.style[t]=e}var Mg={};function lh(n,t){let e=Qo(n);return()=>Mg[t]??e()}var bg=lh(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var ch=lh(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Or=([n,t,e,i])=>`cubic-bezier(${n}, ${t}, ${e}, ${i})`;var Bd={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Or([0,.65,.55,1]),circOut:Or([.55,0,1,.45]),backIn:Or([.31,.01,.66,-.59]),backOut:Or([.33,1.53,.69,.99])};function Od(n,t){if(n)return typeof n=="function"?ch()?nh(n,t):"ease-out":aa(n)?Or(n):Array.isArray(n)?n.map(e=>Od(e,t)||Bd.easeOut):Bd[n]}function Sg(n,t,e,{delay:i=0,duration:r=300,repeat:s=0,repeatType:o="loop",ease:a="easeOut",times:l}={},c=void 0){let h={[t]:e};l&&(h.offset=l);let u=Od(a,r);Array.isArray(u)&&(h.easing=u);let f={delay:i,duration:r,easing:Array.isArray(u)?"linear":u,fill:"both",iterations:s+1,direction:o==="reverse"?"alternate":"normal"};return c&&(f.pseudoElement=c),n.animate(h,f)}function kr(n){return typeof n=="function"&&"applyToOptions"in n}function wg({type:n,...t}){return kr(n)&&ch()?n.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}var Gs=class extends Qi{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;let{element:e,name:i,keyframes:r,pseudoElement:s,allowFlatten:o=!1,finalKeyframe:a,onComplete:l}=t;this.isPseudoElement=!!s,this.allowFlatten=o,this.options=t,xn(typeof t.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let c=wg(t);this.animation=Sg(e,i,r,c,s),c.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!s){let h=Ji(r,this.options,a,this.speed);this.updateMotionValue&&this.updateMotionValue(h),ah(e,i,h),this.animation.cancel()}l?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let t=this.options?.element;!this.isPseudoElement&&t?.isConnected&&this.animation.commitStyles?.()}get duration(){let t=this.animation.effect?.getComputedTiming?.().duration||0;return nn(Number(t))}get iterationDuration(){let{delay:t=0}=this.options||{};return this.duration+nn(t)}get time(){return nn(Number(this.animation.currentTime)||0)}set time(t){let e=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=ke(t),e&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,rangeStart:e,rangeEnd:i,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,t&&bg()?(this.animation.timeline=t,e&&(this.animation.rangeStart=e),i&&(this.animation.rangeEnd=i),Sn):r(this)}};var Tg={anticipate:ea,backInOut:ta,circInOut:ia};function gS(n){return n in Tg}function Eg(n){typeof n.ease=="string"&&gS(n.ease)&&(n.ease=Tg[n.ease])}var kd=10,hh=class extends Gs{constructor(t){Eg(t),rh(t),super(t),t.startTime!==void 0&&t.autoplay!==!1&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){let{motionValue:e,onUpdate:i,onComplete:r,element:s,...o}=this.options;if(!e)return;if(t!==void 0){e.set(t);return}let a=new Ei({...o,autoplay:!1}),l=Math.max(kd,Ge.now()-this.startTime),c=dn(0,kd,l-kd),h=a.sample(l).value,{name:u}=this.options;s&&u&&ah(s,u,h),e.setWithVelocity(a.sample(Math.max(0,l-c)).value,h,c),a.stop()}};var Vd=(n,t)=>t==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(We.test(n)||n==="0")&&!n.startsWith("url("));function xS(n){let t=n[0];if(n.length===1)return!0;for(let e=0;e<n.length;e++)if(n[e]!==t)return!0}function Ag(n,t,e,i){let r=n[0];if(r===null)return!1;if(t==="display"||t==="visibility")return!0;let s=n[n.length-1],o=Vd(r,t),a=Vd(s,t);return Hn(o===a,`You are trying to animate ${t} from "${r}" to "${s}". "${o?s:r}" is not an animatable value.`,"value-not-animatable"),!o||!a?!1:xS(n)||(e==="spring"||kr(e))&&i}function xa(n){n.duration=0,n.type="keyframes"}var uh=new Set(["opacity","clipPath","filter","transform","backgroundColor"]);var yS=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Cg(n){for(let t=0;t<n.length;t++)if(typeof n[t]=="string"&&yS.test(n[t]))return!0;return!1}var vS=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),_S=Qo(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Rg(n){let{motionValue:t,name:e,repeatDelay:i,repeatType:r,damping:s,type:o,keyframes:a}=n,l=t?.owner?.current;if(!(l instanceof HTMLElement)&&!(l instanceof SVGElement))return!1;let{onUpdate:c,transformTemplate:h}=t.owner.getProps();return _S()&&e&&(uh.has(e)||vS.has(e)&&Cg(a))&&(e!=="transform"||!h)&&!c&&!i&&r!=="mirror"&&s!==0&&o!=="inertia"}var MS=40,dh=class extends Qi{constructor({autoplay:t=!0,delay:e=0,type:i="keyframes",repeat:r=0,repeatDelay:s=0,repeatType:o="loop",keyframes:a,name:l,motionValue:c,element:h,...u}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=Ge.now();let f={autoplay:t,delay:e,type:i,repeat:r,repeatDelay:s,repeatType:o,name:l,motionValue:c,element:h,...u},d=h?.KeyframeResolver||ji;this.keyframeResolver=new d(a,(x,v,m)=>this.onKeyframesResolved(x,v,f,!m),l,c,h),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(t,e,i,r){this.keyframeResolver=void 0;let{name:s,type:o,velocity:a,delay:l,isHandoff:c,onUpdate:h}=i;this.resolvedAt=Ge.now();let u=!0;Ag(t,s,o,a)||(u=!1,(fn.instantAnimations||!l)&&h?.(Ji(t,i,e)),t[0]=t[t.length-1],xa(i),i.repeat=0);let d={startTime:r?this.resolvedAt?this.resolvedAt-this.createdAt>MS?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:e,...i,keyframes:t},x=u&&!c&&Rg(d),v=d.motionValue?.owner?.current,m;if(x)try{m=new hh({...d,element:v})}catch{m=new Ei(d)}else m=new Ei(d);m.finished.then(()=>{this.notifyFinished()}).catch(Sn),this.pendingTimeline&&(this.stopTimeline=m.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=m}get finished(){return this._animation?this.animation.finished:this._finished}then(t,e){return this.finished.finally(t).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),vg()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};var fh=class{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}setAll(t,e){for(let i=0;i<this.animations.length;i++)this.animations[i][t]=e}attachTimeline(t){let e=this.animations.map(i=>i.attachTimeline(t));return()=>{e.forEach((i,r)=>{i&&i(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Lg(this.animations,"duration")}get iterationDuration(){return Lg(this.animations,"iterationDuration")}runAll(t){this.animations.forEach(e=>e[t]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}};function Lg(n,t){let e=0;for(let i=0;i<n.length;i++){let r=n[i][t];r!==null&&r>e&&(e=r)}return e}var ya=class extends fh{then(t,e){return this.finished.finally(t).then(()=>{})}};var Ig=30,bS=n=>!isNaN(parseFloat(n)),zd={current:void 0},ph=class{constructor(t,e={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{let r=Ge.now();if(this.updatedAt!==r&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let s of this.dependents)s.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=e.owner}setCurrent(t){this.current=t,this.updatedAt=Ge.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=bS(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,e){this.events[t]||(this.events[t]=new Dr);let i=this.events[t].add(e);return t==="change"?()=>{i(),rn.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(let t in this.events)this.events[t].clear()}attach(t,e){this.passiveEffect=t,this.stopPassiveEffect=e}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,e,i){this.set(e),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-i}jump(t,e=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,e&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return zd.current&&zd.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let t=Ge.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Ig)return 0;let e=Math.min(this.updatedAt-this.prevUpdatedAt,Ig);return jo(parseFloat(this.current)-parseFloat(this.prevFrameValue),e)}start(t){return this.stop(),new Promise(e=>{this.hasAnimated=!0,this.animation=t(e),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function Nn(n,t){return new ph(n,t)}function mh(n,t){if(n?.inherit&&t){let{inherit:e,...i}=n;return{...t,...i}}return n}function gh(n,t){let e=n?.[t]??n?.default??n;return e!==n?mh(e,n):e}var SS={type:"spring",stiffness:500,damping:25,restSpeed:10},wS=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),TS={type:"keyframes",duration:.8},ES={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Pg=(n,{keyframes:t})=>t.length>2?TS:Dn.has(n)?n.startsWith("scale")?wS(t[1]):SS:ES;var AS=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Dg(n){for(let t in n)if(!AS.has(t))return!0;return!1}var xh=(n,t,e,i={},r,s)=>o=>{let a=gh(i,n)||{},l=a.delay||i.delay||0,{elapsed:c=0}=i;c=c-ke(l);let h={keyframes:Array.isArray(e)?e:[null,e],ease:"easeOut",velocity:t.getVelocity(),...a,delay:-c,onUpdate:f=>{t.set(f),a.onUpdate&&a.onUpdate(f)},onComplete:()=>{o(),a.onComplete&&a.onComplete()},name:n,motionValue:t,element:s?void 0:r};Dg(a)||Object.assign(h,Pg(n,h)),h.duration&&(h.duration=ke(h.duration)),h.repeatDelay&&(h.repeatDelay=ke(h.repeatDelay)),h.from!==void 0&&(h.keyframes[0]=h.from);let u=!1;if((h.type===!1||h.duration===0&&!h.repeatDelay)&&(xa(h),h.delay===0&&(u=!0)),(fn.instantAnimations||fn.skipAnimations||r?.shouldSkipAnimations||a.skipAnimations)&&(u=!0,xa(h),h.delay=0),h.allowFlatten=!a.type&&!a.ease,u&&!s&&t.get()!==void 0){let f=Ji(h.keyframes,a);if(f!==void 0){rn.update(()=>{h.onUpdate(f),h.onComplete()});return}}return a.isSync?new Ei(h):new dh(h)};var CS=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function RS(n){let t=CS.exec(n);if(!t)return[,];let[,e,i,r]=t;return[`--${e??i}`,r]}var LS=4;function Hd(n,t,e=1){xn(e<=LS,`Max CSS variable fallback depth detected in property "${n}". This may indicate a circular fallback dependency.`,"max-css-var-depth");let[i,r]=RS(n);if(!i)return;let s=window.getComputedStyle(t).getPropertyValue(i);if(s){let o=s.trim();return Ko(o)?parseFloat(o):o}return Os(r)?Hd(r,t,e+1):r}function Ng(n){let t=[{},{}];return n?.values.forEach((e,i)=>{t[0][i]=e.get(),t[1][i]=e.getVelocity()}),t}function yh(n,t,e,i){if(typeof t=="function"){let[r,s]=Ng(i);t=t(e!==void 0?e:n.custom,r,s)}if(typeof t=="string"&&(t=n.variants&&n.variants[t]),typeof t=="function"){let[r,s]=Ng(i);t=t(e!==void 0?e:n.custom,r,s)}return t}function Fg(n,t,e){let i=n.getProps();return yh(i,t,e!==void 0?e:i.custom,n)}var vh=new Set(["width","height","top","left","right","bottom",...ri]);var Ug=n=>Array.isArray(n);function IS(n,t,e){n.hasValue(t)?n.getValue(t).set(e):n.addValue(t,Nn(e))}function PS(n){return Ug(n)?n[n.length-1]||0:n}function Bg(n,t){let e=Fg(n,t),{transitionEnd:i={},transition:r={},...s}=e||{};s={...s,...i};for(let o in s){let a=PS(s[o]);IS(n,o,a)}}var Ee=n=>!!(n&&n.getVelocity);function Og(n){return!!(Ee(n)&&n.add)}function kg(n,t){let e=n.getValue("willChange");if(Og(e))return e.add(t);if(!e&&fn.WillChange){let i=new fn.WillChange("auto");n.addValue("willChange",i),i.add(t)}}function Ws(n){return n.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}var DS="framerAppearId",Vg="data-"+Ws(DS);function zg(n){return n.props[Vg]}function NS({protectedKeys:n,needsAnimating:t},e){let i=n.hasOwnProperty(e)&&t[e]!==!0;return t[e]=!1,i}function Gd(n,t,{delay:e=0,transitionOverride:i,type:r}={}){let{transition:s,transitionEnd:o,...a}=t,l=n.getDefaultTransition();s=s?mh(s,l):l;let c=s?.reduceMotion,h=s?.skipAnimations;i&&(s=i);let u=[],f=r&&n.animationState&&n.animationState.getState()[r],d=s?.path;d&&d.animateVisualElement(n,a,s,e,u);for(let x in a){let v=n.getValue(x,n.latestValues[x]??null),m=a[x];if(m===void 0||f&&NS(f,x))continue;let p={delay:e,...gh(s||{},x)};h&&(p.skipAnimations=!0);let _=v.get();if(_!==void 0&&!v.isAnimating()&&!Array.isArray(m)&&m===_&&!p.velocity){rn.update(()=>v.set(m));continue}let y=!1;if(window.MotionHandoffAnimation){let E=zg(n);if(E){let w=window.MotionHandoffAnimation(E,x,rn);w!==null&&(p.startTime=w,y=!0)}}kg(n,x);let g=c??n.shouldReduceMotion;v.start(xh(x,v,m,g&&vh.has(x)?{type:!1}:p,n,y));let b=v.animation;b&&u.push(b)}if(o){let x=()=>rn.update(()=>{o&&Bg(n,o)});u.length?Promise.all(u).then(x):x()}return u}var Hg={test:n=>n==="auto",parse:n=>n};var _h=n=>t=>t.test(n);var Wd=[ni,Ot,$i,Gn,Jm,Km,Hg],Xd=n=>Wd.find(_h(n));function Gg(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||Jo(n):!0}var FS=new Set(["brightness","contrast","saturate","opacity"]);function US(n){let[t,e]=n.slice(0,-1).split("(");if(t==="drop-shadow")return n;let[i]=e.match(ks)||[];if(!i)return n;let r=e.replace(i,""),s=FS.has(t)?1:0;return i!==e&&(s*=100),t+"("+s+r+")"}var BS=/\b([a-z-]*)\(.*?\)/gu,va={...We,getAnimatableNone:n=>{let t=n.match(BS);return t?t.map(US).join(" "):n}};var _a={...We,getAnimatableNone:n=>{let t=We.parse(n);return We.createTransformer(n)(t.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}};var qd={...ni,transform:Math.round};var Wg={rotate:Gn,pathRotation:Gn,rotateX:Gn,rotateY:Gn,rotateZ:Gn,scale:ha,scaleX:ha,scaleY:ha,scaleZ:ha,skew:Gn,skewX:Gn,skewY:Gn,distance:Ot,translateX:Ot,translateY:Ot,translateZ:Ot,x:Ot,y:Ot,z:Ot,perspective:Ot,transformPerspective:Ot,opacity:Ti,originX:wd,originY:wd,originZ:Ot};var Vr={borderWidth:Ot,borderTopWidth:Ot,borderRightWidth:Ot,borderBottomWidth:Ot,borderLeftWidth:Ot,borderRadius:Ot,borderTopLeftRadius:Ot,borderTopRightRadius:Ot,borderBottomRightRadius:Ot,borderBottomLeftRadius:Ot,width:Ot,maxWidth:Ot,height:Ot,maxHeight:Ot,top:Ot,right:Ot,bottom:Ot,left:Ot,inset:Ot,insetBlock:Ot,insetBlockStart:Ot,insetBlockEnd:Ot,insetInline:Ot,insetInlineStart:Ot,insetInlineEnd:Ot,padding:Ot,paddingTop:Ot,paddingRight:Ot,paddingBottom:Ot,paddingLeft:Ot,paddingBlock:Ot,paddingBlockStart:Ot,paddingBlockEnd:Ot,paddingInline:Ot,paddingInlineStart:Ot,paddingInlineEnd:Ot,margin:Ot,marginTop:Ot,marginRight:Ot,marginBottom:Ot,marginLeft:Ot,marginBlock:Ot,marginBlockStart:Ot,marginBlockEnd:Ot,marginInline:Ot,marginInlineStart:Ot,marginInlineEnd:Ot,fontSize:Ot,backgroundPositionX:Ot,backgroundPositionY:Ot,...Wg,zIndex:qd,fillOpacity:Ti,strokeOpacity:Ti,numOctaves:qd};var OS={...Vr,color:Ae,backgroundColor:Ae,outlineColor:Ae,fill:Ae,stroke:Ae,borderColor:Ae,borderTopColor:Ae,borderRightColor:Ae,borderBottomColor:Ae,borderLeftColor:Ae,filter:va,WebkitFilter:va,mask:_a,WebkitMask:_a},Mh=n=>OS[n];var kS=new Set([va,_a]);function bh(n,t){let e=Mh(n);return kS.has(e)||(e=We),e.getAnimatableNone?e.getAnimatableNone(t):void 0}var VS=new Set(["auto","none","0"]);function Xg(n,t,e){let i=0,r;for(;i<n.length&&!r;){let s=n[i];typeof s=="string"&&!VS.has(s)&&Ki(s).values.length&&(r=n[i]),i++}if(r&&e)for(let s of t)n[s]=bh(e,r)}var Sh=class extends ji{constructor(t,e,i,r,s){super(t,e,i,r,s,!0)}readKeyframes(){let{unresolvedKeyframes:t,element:e,name:i}=this;if(!e||!e.current)return;super.readKeyframes();for(let h=0;h<t.length;h++){let u=t[h];if(typeof u=="string"&&(u=u.trim(),Os(u))){let f=Hd(u,e.current);f!==void 0&&(t[h]=f),h===t.length-1&&(this.finalKeyframe=u)}}if(this.resolveNoneKeyframes(),!vh.has(i)||t.length!==2)return;let[r,s]=t,o=Xd(r),a=Xd(s),l=bd(r),c=bd(s);if(l!==c&&Ai[i]){this.needsMeasurement=!0;return}if(o!==a)if(Dd(o)&&Dd(a))for(let h=0;h<t.length;h++){let u=t[h];typeof u=="string"&&(t[h]=parseFloat(u))}else Ai[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:t,name:e}=this,i=[];for(let r=0;r<t.length;r++)(t[r]===null||Gg(t[r]))&&i.push(r);i.length&&Xg(t,i,e)}measureInitialState(){let{element:t,unresolvedKeyframes:e,name:i}=this;if(!t||!t.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Ai[i](t.measureViewportBox(),window.getComputedStyle(t.current)),e[0]=this.measuredOrigin;let r=e[e.length-1];r!==void 0&&t.getValue(i,r).jump(r,!1)}measureEndState(){let{element:t,name:e,unresolvedKeyframes:i}=this;if(!t||!t.current)return;let r=t.getValue(e);r&&r.jump(this.measuredOrigin,!1);let s=i.length-1,o=i[s];i[s]=Ai[e](t.measureViewportBox(),window.getComputedStyle(t.current)),o!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=o),this.removedTransforms?.length&&this.removedTransforms.forEach(([a,l])=>{t.getValue(a).set(l)}),this.resolveNoneKeyframes()}};var qg=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function Yd(n,t,e){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=document;t&&(i=t.current);let r=e?.[n]??i.querySelectorAll(n);return r?Array.from(r):[]}return Array.from(n).filter(i=>i!=null)}var Ma=(n,t)=>t&&typeof n=="number"?t.transform(n):n;var{schedule:Yg,cancel:YP}=Zc(queueMicrotask,!1);function ba(n){return yd(n)&&"ownerSVGElement"in n}function $d(n){return ba(n)&&n.tagName==="svg"}var zS=[...Wd,Ae,We],$g=n=>zS.find(_h(n));var Zg=()=>({min:0,max:0}),Xs=()=>({x:Zg(),y:Zg()});var Ci=new WeakMap;function Kg(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function Jg(n){return typeof n=="string"||Array.isArray(n)}var HS=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Qg=["initial",...HS];function Zd(n){return Kg(n.animate)||Qg.some(t=>Jg(n[t]))}function jg(n){return!!(Zd(n)||n.variants)}function t0(n,t,e){for(let i in t){let r=t[i],s=e[i];if(Ee(r))n.addValue(i,r);else if(Ee(s))n.addValue(i,Nn(r,{owner:n}));else if(s!==r)if(n.hasValue(i)){let o=n.getValue(i);o.liveStyle===!0?o.jump(r):o.hasAnimated||o.set(r)}else{let o=n.getStaticValue(i);n.addValue(i,Nn(o!==void 0?o:r,{owner:n}))}}for(let i in e)t[i]===void 0&&n.removeValue(i);return t}var Sa={current:null},wh={current:!1};var GS=typeof window<"u";function e0(){if(wh.current=!0,!!GS)if(window.matchMedia){let n=window.matchMedia("(prefers-reduced-motion)"),t=()=>Sa.current=n.matches;n.addEventListener("change",t),t()}else Sa.current=!1}var n0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],i0={};var qs=class{scrapeMotionValuesFromProps(t,e,i){return{}}constructor({parent:t,props:e,presenceContext:i,reducedMotionConfig:r,skipAnimations:s,blockInitialAnimation:o,visualState:a},l={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=ji,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let d=Ge.now();this.renderScheduledAt<d&&(this.renderScheduledAt=d,rn.render(this.render,!1,!0))};let{latestValues:c,renderState:h}=a;this.latestValues=c,this.baseTarget={...c},this.initialValues=e.initial?{...c}:{},this.renderState=h,this.parent=t,this.props=e,this.presenceContext=i,this.depth=t?t.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=s,this.options=l,this.blockInitialAnimation=!!o,this.isControllingVariants=Zd(e),this.isVariantNode=jg(e),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);let{willChange:u,...f}=this.scrapeMotionValuesFromProps(e,{},this);for(let d in f){let x=f[d];c[d]!==void 0&&Ee(x)&&x.set(c[d])}}mount(t){if(this.hasBeenMounted)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];this.current=t,Ci.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,i)=>this.bindToMotionValue(i,e)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(wh.current||e0(),this.shouldReduceMotion=Sa.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),ca(this.notifyUpdate),ca(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let t in this.events)this.events[t].clear();for(let t in this.features){let e=this.features[t];e&&(e.unmount(),e.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,e){if(this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)(),e.accelerate&&uh.has(t)&&this.current instanceof HTMLElement){let{factory:o,keyframes:a,times:l,ease:c,duration:h}=e.accelerate,u=new Gs({element:this.current,name:t,keyframes:a,times:l,ease:c,duration:ke(h)}),f=o(u);this.valueSubscriptions.set(t,()=>{f(),u.cancel()});return}let i=Dn.has(t);i&&this.onBindTransform&&this.onBindTransform();let r=e.on("change",o=>{this.latestValues[t]=o,this.props.onUpdate&&rn.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),s;typeof window<"u"&&window.MotionCheckAppearSync&&(s=window.MotionCheckAppearSync(this,t,e)),this.valueSubscriptions.set(t,()=>{r(),s&&s()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in i0){let e=i0[t];if(!e)continue;let{isEnabled:i,Feature:r}=e;if(!this.features[t]&&r&&i(this.props)&&(this.features[t]=new r(this)),this.features[t]){let s=this.features[t];s.isMounted?s.update():(s.mount(),s.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Xs()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,e){this.latestValues[t]=e}update(t,e){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=e;for(let i=0;i<n0.length;i++){let r=n0[i];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);let s="on"+r,o=t[s];o&&(this.propEventSubscriptions[r]=this.on(r,o))}this.prevMotionValues=t0(this,this.scrapeMotionValuesFromProps(t,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){let e=this.getClosestVariantNode();if(e)return e.variantChildren&&e.variantChildren.add(t),()=>e.variantChildren.delete(t)}addValue(t,e){let i=this.values.get(t);e!==i&&(i&&this.removeValue(t),this.bindToMotionValue(t,e),this.values.set(t,e),this.latestValues[t]=e.get())}removeValue(t){this.values.delete(t);let e=this.valueSubscriptions.get(t);e&&(e(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,e){if(this.props.values&&this.props.values[t])return this.props.values[t];let i=this.values.get(t);return i===void 0&&e!==void 0&&(i=Nn(e===null?void 0:e,{owner:this}),this.addValue(t,i)),i}readValue(t,e){let i=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return i!=null&&(typeof i=="string"&&(Ko(i)||Jo(i))?i=parseFloat(i):!$g(i)&&We.test(e)&&(i=bh(t,e)),this.setBaseTarget(t,Ee(i)?i.get():i)),Ee(i)?i.get():i}setBaseTarget(t,e){this.baseTarget[t]=e}getBaseTarget(t){let{initial:e}=this.props,i;if(typeof e=="string"||typeof e=="object"){let s=yh(this.props,e,this.presenceContext?.custom);s&&(i=s[t])}if(e&&i!==void 0)return i;let r=this.getBaseTargetFromProps(this.props,t);return r!==void 0&&!Ee(r)?r:this.initialValues[t]!==void 0&&i===void 0?void 0:this.baseTarget[t]}on(t,e){return this.events[t]||(this.events[t]=new Dr),this.events[t].add(e)}notify(t,...e){this.events[t]&&this.events[t].notify(...e)}scheduleRenderMicrotask(){Yg.render(this.render)}};var Ys=class extends qs{constructor(){super(...arguments),this.KeyframeResolver=Sh}sortInstanceNodePosition(t,e){return t.compareDocumentPosition(e)&2?1:-1}getBaseTargetFromProps(t,e){let i=t.style;return i?i[e]:void 0}removeValueFromRenderState(t,{vars:e,style:i}){delete e[t],delete i[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:t}=this.props;Ee(t)&&(this.childSubscription=t.on("change",e=>{this.current&&(this.current.textContent=`${e}`)}))}};function r0({top:n,left:t,right:e,bottom:i}){return{x:{min:t,max:e},y:{min:n,max:i}}}function s0(n,t){if(!t)return n;let e=t({x:n.left,y:n.top}),i=t({x:n.right,y:n.bottom});return{top:e.y,left:e.x,bottom:i.y,right:i.x}}function o0(n,t){return r0(s0(n.getBoundingClientRect(),t))}var WS={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},XS=ri.length;function a0(n,t,e){let i="",r=!0;for(let o=0;o<XS;o++){let a=ri[o],l=n[a];if(l===void 0)continue;let c=!0;if(typeof l=="number")c=l===(a.startsWith("scale")?1:0);else{let h=parseFloat(l);c=a.startsWith("scale")?h===1:h===0}if(!c||e){let h=Ma(l,Vr[a]);if(!c){r=!1;let u=WS[a]||a;i+=`${u}(${h}) `}e&&(t[a]=h)}}let s=n.pathRotation;return s&&(r=!1,i+=`rotate(${Ma(s,Vr.pathRotation)}) `),i=i.trim(),e?i=e(t,r?"":i):r&&(i="none"),i}function Th(n,t,e){let{style:i,vars:r,transformOrigin:s}=n,o=!1,a=!1;for(let l in t){let c=t[l];if(Dn.has(l)){o=!0;continue}else if(Jc(l)){r[l]=c;continue}else{let h=Ma(c,Vr[l]);l.startsWith("origin")?(a=!0,s[l]=h):i[l]=h}}if(t.transform||(o||e?i.transform=a0(t,n.transform,e):i.transform&&(i.transform="none")),a){let{originX:l="50%",originY:c="50%",originZ:h=0}=s;i.transformOrigin=`${l} ${c} ${h}`}}function Eh(n,{style:t,vars:e},i,r){let s=n.style,o;for(o in t)s[o]=t[o];r?.applyProjectionStyles(s,i);for(o in e)s.setProperty(o,e[o])}function l0(n,t){return t.max===t.min?0:n/(t.max-t.min)*100}var $s={correct:(n,t)=>{if(!t.target)return n;if(typeof n=="string")if(Ot.test(n))n=parseFloat(n);else return n;let e=l0(n,t.target.x),i=l0(n,t.target.y);return`${e}% ${i}%`}};var c0={correct:(n,{treeScale:t,projectionDelta:e})=>{let i=n,r=We.parse(n);if(r.length>5)return i;let s=We.createTransformer(n),o=typeof r[0]!="number"?1:0,a=e.x.scale*t.x,l=e.y.scale*t.y;r[0+o]/=a,r[1+o]/=l;let c=wn(a,l,.5);return typeof r[2+o]=="number"&&(r[2+o]/=c),typeof r[3+o]=="number"&&(r[3+o]/=c),s(r)}};var h0={borderRadius:{...$s,applyTo:[...qg]},borderTopLeftRadius:$s,borderTopRightRadius:$s,borderBottomLeftRadius:$s,borderBottomRightRadius:$s,boxShadow:c0};function u0(n,{layout:t,layoutId:e}){return Dn.has(n)||n.startsWith("origin")||(t||e!==void 0)&&(!!h0[n]||n==="opacity")}function Ah(n,t,e){let i=n.style,r=t?.style,s={};if(!i)return s;for(let o in i)(Ee(i[o])||r&&Ee(r[o])||u0(o,n)||e?.getValue(o)?.liveStyle!==void 0)&&(s[o]=i[o]);return s}function qS(n){return window.getComputedStyle(n)}var wa=class extends Ys{constructor(){super(...arguments),this.type="html",this.renderInstance=Eh}mount(t){xn(!!t.style,"motion.create() components must forward their ref to a HTML or SVG element","custom-component-ref"),super.mount(t)}readValueFromInstance(t,e){if(Dn.has(e))return this.projection?.isProjecting?sh(e):mg(t,e);{let i=qS(t),r=(Jc(e)?i.getPropertyValue(e):i[e])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(t,{transformPagePoint:e}){return o0(t,e)}build(t,e,i){Th(t,e,i.transformTemplate)}scrapeMotionValuesFromProps(t,e,i){return Ah(t,e,i)}};function YS(n,t){return n in t}var Ta=class extends qs{constructor(){super(...arguments),this.type="object"}readValueFromInstance(t,e){if(YS(e,t)){let i=t[e];if(typeof i=="string"||typeof i=="number")return i}}getBaseTargetFromProps(){}removeValueFromRenderState(t,e){delete e.output[t]}measureInstanceViewportBox(){return Xs()}build(t,e){Object.assign(t.output,e)}renderInstance(t,{output:e}){Object.assign(t,e)}sortInstanceNodePosition(){return 0}};var $S={offset:"stroke-dashoffset",array:"stroke-dasharray"},ZS={offset:"strokeDashoffset",array:"strokeDasharray"};function d0(n,t,e=1,i=0,r=!0){n.pathLength=1;let s=r?$S:ZS;n[s.offset]=`${-i}`,n[s.array]=`${t} ${e}`}var KS=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function f0(n,{attrX:t,attrY:e,attrScale:i,pathLength:r,pathSpacing:s=1,pathOffset:o=0,...a},l,c,h){if(Th(n,a,c),l){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};let{attrs:u,style:f}=n;u.transform&&(f.transform=u.transform,delete u.transform),(f.transform||u.transformOrigin)&&(f.transformOrigin=u.transformOrigin??"50% 50%",delete u.transformOrigin),f.transform&&(f.transformBox=h?.transformBox??"fill-box",delete u.transformBox);for(let d of KS)u[d]!==void 0&&(f[d]=u[d],delete u[d]);t!==void 0&&(u.x=t),e!==void 0&&(u.y=e),i!==void 0&&(u.scale=i),r!==void 0&&d0(u,r,s,o,!1)}var Ch=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);var p0=n=>typeof n=="string"&&n.toLowerCase()==="svg";function m0(n,t,e,i){Eh(n,t,void 0,i);for(let r in t.attrs)n.setAttribute(Ch.has(r)?r:Ws(r),t.attrs[r])}function g0(n,t,e){let i=Ah(n,t,e);for(let r in n)if(Ee(n[r])||Ee(t[r])){let s=ri.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;i[s]=n[r]}return i}var Ea=class extends Ys{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Xs}getBaseTargetFromProps(t,e){return t[e]}readValueFromInstance(t,e){if(Dn.has(e)){let i=Mh(e);return i&&i.default||0}return e=Ch.has(e)?e:Ws(e),t.getAttribute(e)}scrapeMotionValuesFromProps(t,e,i){return g0(t,e,i)}build(t,e,i){f0(t,e,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(t,e,i,r){m0(t,e,i,r)}mount(t){this.isSVGTag=p0(t.tagName),super.mount(t)}};function Kd(n,t,e){let i=Ee(n)?n:Nn(n);return i.start(xh("",i,t,e)),i.animation}function Aa(n){return typeof n=="object"&&!Array.isArray(n)}function Rh(n,t,e,i){return n==null?[]:typeof n=="string"&&Aa(t)?Yd(n,e,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(r=>r!=null):[n]}function x0(n,t,e){return n*(t+1)+e*t}function Jd(n,t,e,i){return typeof t=="number"?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,n+parseFloat(t)):t==="<"?e:t.startsWith("<")?Math.max(0,e+parseFloat(t.slice(1))):i.get(t)??n}function JS(n,t,e){for(let i=0;i<n.length;i++){let r=n[i];r.at>t&&r.at<e&&(Lr(n,r),i--)}}function y0(n,t,e,i,r,s){JS(n,r,s);for(let o=0;o<t.length;o++)n.push({value:t[o],at:wn(r,s,i[o]),easing:oa(e,o)})}function v0(n,t,e=0){let i=t+1+t*e;for(let r=0;r<n.length;r++)n[r]=n[r]/i}function _0(n,t){return n.at===t.at?n.value===null?1:t.value===null?-1:0:n.at-t.at}var QS="easeInOut",Qd=20;function S0(n,{defaultTransition:t={},...e}={},i,r){let s=t.duration||.3,o=new Map,a=new Map,l={},c=new Map,h=0,u=0,f=0;for(let d=0;d<n.length;d++){let x=n[d];if(typeof x=="string"){c.set(x,u);continue}else if(!Array.isArray(x)){c.set(x.name,Jd(u,x.at,h,c));continue}let[v,m,p={}]=x;p.at!==void 0&&(u=Jd(u,p.at,h,c));let _=0,y=(g,b,E,w=0,T=0)=>{let S=jS(g),{delay:M=0,times:L=ga(S),type:R=t.type||"keyframes",repeat:I,repeatType:D,repeatDelay:U=0,...B}=b,{ease:Y=t.ease||"easeOut",duration:H}=b,rt=typeof M=="function"?M(w,T):M,ut=S.length,it=kr(R)?R:r?.[R||"keyframes"];if(ut<=2&&it){let St=100;if(ut===2&&nw(S)){let pt=S[1]-S[0];St=Math.abs(pt)}let j={...t,...B};H!==void 0&&(j.duration=ke(H));let lt=fa(j,St,it);Y=lt.ease,H=lt.duration}H??(H=s);let gt=u+rt;L.length===1&&L[0]===0&&(L[1]=1);let wt=L.length-S.length;if(wt>0&&ma(L,wt),S.length===1&&S.unshift(null),I&&Hn(I<Qd,`Sequence segments can't repeat ${I} times \u2014 ignoring repeat option. Use a value below ${Qd} or apply repeat at the sequence level instead.`),I&&I<Qd){let St=H>0?U/H:0;H=x0(H,I,U);let j=[...S],lt=[...L];Y=Array.isArray(Y)?[...Y]:[Y];let pt=[...Y],ht=D==="reverse"||D==="mirror",nt=j,yt=pt;ht&&(nt=[...j].reverse(),D==="reverse"&&(yt=[...pt].reverse().map(Rt=>typeof Rt=="function"?Nr(Rt):Rt)));for(let Rt=0;Rt<I;Rt++){let O=ht&&Rt%2===0,et=O?nt:j,st=O?yt:pt,ot=(Rt+1)*(1+St);St>0&&(S.push(S[S.length-1]),L.push(ot),Y.push("linear")),S.push(...et);for(let J=0;J<et.length;J++)L.push(lt[J]+ot),Y.push(J===0?"linear":oa(st,J-1))}v0(L,I,St)}let q=gt+H;y0(E,S,Y,L,gt,q),_=Math.max(rt+H,_),f=Math.max(q,f)};if(Ee(v)){let g=M0(v,a);y(m,p,b0("default",g))}else{let g=Rh(v,m,i,l),b=g.length;for(let E=0;E<b;E++){m=m,p=p;let w=g[E],T=M0(w,a);for(let S in m)y(m[S],tw(p,S),b0(S,T),E,b)}}h=u,u+=_}return a.forEach((d,x)=>{for(let v in d){let m=d[v];m.sort(_0);let p=[],_=[],y=[];for(let w=0;w<m.length;w++){let{at:T,value:S,easing:M}=m[w];p.push(S),_.push(Pr(0,f,T)),y.push(M||"easeOut")}_[0]!==0&&(_.unshift(0),p.unshift(p[0]),y.unshift(QS)),_[_.length-1]!==1&&(_.push(1),p.push(null)),o.has(x)||o.set(x,{keyframes:{},transition:{}});let g=o.get(x);g.keyframes[v]=p;let{type:b,...E}=t;g.transition[v]={...E,duration:f,ease:y,times:_,...e}}}),o}function M0(n,t){return!t.has(n)&&t.set(n,{}),t.get(n)}function b0(n,t){return t[n]||(t[n]=[]),t[n]}function jS(n){return Array.isArray(n)?n:[n]}function tw(n,t){return n&&n[t]?{...n,...n[t]}:{...n}}var ew=n=>typeof n=="number",nw=n=>n.every(ew);function w0(n){let t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},e=ba(n)&&!$d(n)?new Ea(t):new wa(t);e.mount(n),Ci.set(n,e)}function T0(n){let t={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},e=new Ta(t);e.mount(n),Ci.set(n,e)}function iw(n,t){return Ee(n)||typeof n=="number"||typeof n=="string"&&!Aa(t)}function Lh(n,t,e,i){let r=[];if(iw(n,t))r.push(Kd(n,Aa(t)&&t.default||t,e&&(e.default||e)));else{if(n==null)return r;let s=Rh(n,t,i),o=s.length;xn(!!o,"No valid elements provided.","no-valid-elements");for(let a=0;a<o;a++){let l=s[a],c=l instanceof Element?w0:T0;Ci.has(l)||c(l);let h=Ci.get(l),u={...e};"delay"in u&&typeof u.delay=="function"&&(u.delay=u.delay(a,o)),r.push(...Gd(h,{...t,transition:u},{}))}}return r}function E0(n,t,e){let i=[],r=n.map(o=>{if(Array.isArray(o)&&typeof o[0]=="function"){let a=o[0],l=Nn(0);return l.on("change",a),o.length===1?[l,[0,1]]:o.length===2?[l,[0,1],o[1]]:[l,o[1],o[2]]}return o});return S0(r,t,e,{spring:Wn}).forEach(({keyframes:o,transition:a},l)=>{i.push(...Lh(l,o,a))}),i}function rw(n){return Array.isArray(n)&&n.some(Array.isArray)}function A0(n={}){let{scope:t,reduceMotion:e,skipAnimations:i}=n;function r(s,o,a){let l=[],c,h={};if(e!==void 0&&(h.reduceMotion=e),i!==void 0&&(h.skipAnimations=i),rw(s)){let{onComplete:f,...d}=o||{};typeof f=="function"&&(c=f),l=E0(s,{...h,...d},t)}else{let{onComplete:f,...d}=a||{};typeof f=="function"&&(c=f),l=Lh(s,o,{...h,...d},t)}let u=new ya(l);return c&&u.finished.then(c),t&&(t.animations.push(u),u.finished.then(()=>{Lr(t.animations,u)})),u}return r}var zr=A0();var Hr=()=>document.documentElement.classList.contains("still"),Ri=n=>document.querySelector(n),Ih=new Set;function jd(n,t,e){if(Hr())return;let i=zr(n,t,e);return Ih.add(i),i.then(()=>Ih.delete(i)),i}function C0(n){let t,e=(i,r)=>{t?.stop(),t=jd(n,{translate:i+"px "+r+"px"},{type:Wn,stiffness:210,damping:19})};n.onpointermove=i=>{if(Hr()||i.pointerType!=="mouse")return;let r=n.getBoundingClientRect();e((i.clientX-r.left-r.width/2)*.2,(i.clientY-r.top-r.height/2)*.2)},n.onpointerleave=()=>e(0,0),window.addEventListener("motionchange",()=>{n.style.translate="none"})}function sw(){let n=Ri(".etch"),t=Array.from({length:27},(l,c)=>'<path d="M-20 '+(136+c*8)+" C220 "+(105+c*13)+" 258 "+(544-c*8)+" 685 "+(410+c*2)+'"/>').join("");if(n.innerHTML='<svg viewBox="0 0 1440 600" preserveAspectRatio="none"><g id="etchSweep">'+t+'</g><use href="#etchSweep" transform="translate(1440 0) scale(-1 1)"/></svg>',["{  }","V = IR","0101","\u2301","f(x)","< / >","3.3 V","\u2663","\u2666","\u2660"].forEach((l,c)=>{let h=document.createElement("i");h.style.cssText="left:"+[9,22,7,29,81,90,73,12,86,19][c]+"%;top:"+[12,29,62,75,15,40,67,83,82,58][c]+"%;animation-delay:-"+c*1.38+"s",h.textContent=l,n.append(h)}),Hr())return;let i=document.createElement("canvas");n.append(i);let r=i.getContext("2d");i.width=n.clientWidth,i.height=n.clientHeight;let s=performance.now(),o=Array.from({length:Math.min(360,i.width/4)},()=>[Math.random(),Math.random(),Math.random()]);function a(l){let c=Math.max(0,(l-s)/1500);if(c>=1||Hr()||document.hidden){i.remove();return}r.clearRect(0,0,i.width,i.height),r.font="12px monospace",r.fillStyle=document.documentElement.classList.contains("light")?"#00634a":"#88fbc6";for(let[h,u,f]of o)r.globalAlpha=(1-c)*f*.8,r.fillText("01{}+="[Math.floor(f*6)],(.5+(h-.5)*(1-c*.72))*i.width,(u-c*.22)*i.height);requestAnimationFrame(a)}requestAnimationFrame(a)}function R0(){window.addEventListener("motionchange",()=>{if(Hr()){for(let c of Ih)c.complete();Ih.clear()}}),sw(),C0(Ri("#power")),C0(Ri(".brand"));let n=Ri(".prints");n.onpointermove=c=>{if(Hr()||c.pointerType!=="mouse")return;let h=n.getBoundingClientRect();n.style.rotate=.5-(c.clientY-h.top)/h.height+" "+((c.clientX-h.left)/h.width-.5)+" 0 7deg"},n.onpointerleave=()=>n.style.rotate="none",window.addEventListener("motionchange",n.onpointerleave);let t=Ri(".etch");mn(Ri("#home"),c=>{t.style.setProperty("--shift",Hr()?"0px":c*85+"px")},!0),document.querySelectorAll(".copy-address").forEach(c=>{let h;c.onclick=async()=>{let u=Ri(".mail-link").textContent.trim();try{await navigator.clipboard.writeText(u),c.querySelector("span").textContent="Copied \u2713"}catch{window.prompt("Copy email address",u);return}clearTimeout(h),h=setTimeout(()=>c.querySelector("span").textContent="Copy email",1900)}});for(let c of document.querySelectorAll("[download]"))c.addEventListener("click",()=>jd(c,{scale:[1,.93,1.04,1]},{duration:.5}));let i=Ri(".zones").querySelectorAll("time"),zO=[["Your time",""],["Singapore","Asia/Singapore"],["Tokyo","Asia/Tokyo"],["Dubai","Asia/Dubai"],["London","Europe/London"],["New York","America/New_York"],["San Francisco","America/Los_Angeles"]],s=c=>new Intl.DateTimeFormat("en-GB",{timeZone:c,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),zC=zO.map(([,h])=>s(h||void 0)),zA="",r=document.createElement("button");r.type="button",r.className="zone-trigger",r.setAttribute("aria-haspopup","listbox"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","zone-menu"),r.setAttribute("aria-label","Your time — compare time with Chennai"),r.innerHTML="<span>Your time</span><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 6l4 4 4-4\"/></svg>",i[1].parentElement.firstChild.replaceWith(r," ");let zM=document.createElement("ul");zM.id="zone-menu",zM.className="zone-menu",zM.setAttribute("role","listbox"),zM.setAttribute("aria-label","Compare time with Chennai"),zM.hidden=!0;let zL=zO.map(([c,h],u)=>{let v=document.createElement("li");return v.id="zone-opt-"+u,v.setAttribute("role","option"),v.setAttribute("data-zone",h),v.setAttribute("aria-selected",String(h===zA)),v.tabIndex=-1,v.innerHTML="<span>"+c+"</span><time></time><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3.5 8.5l3 3 6-6.5\"/></svg>",zM.append(v),v});document.body.append(zM);let o=[s("Asia/Kolkata"),zC[0]],a=()=>{let c=new Date;i.forEach((h,u)=>h.textContent=o[u].format(c)),zM.hidden||zL.forEach((v,u)=>{v.querySelector("time").textContent=zC[u].format(c)})},zAnim,zBuf="",zT,zY=0,zPos=()=>{let c=r.getBoundingClientRect(),h=Math.max(zM.offsetWidth,244),u=zM.offsetHeight,v=12,m=8,f=window.innerHeight-c.bottom-v-m,d=c.top-v-m,x=f<u&&d>f,p=c.right>window.innerWidth*.5?c.right-h:c.left;zM.style.left=Math.min(Math.max(v,p),window.innerWidth-h-v)+"px",zM.style.top=(x?Math.max(v,c.top-u-m):Math.min(window.innerHeight-u-v,c.bottom+m))+"px",zM.classList.toggle("above",x)},zClose=(c=!1)=>{zM.hidden||(zAnim?.cancel(),zM.hidden=!0,r.setAttribute("aria-expanded","false"),c&&r.focus({preventScroll:!0}))},zSel=c=>{let[h,u]=zO[c];zA=u,r.firstChild.textContent=h,r.setAttribute("aria-label",h+" — compare time with Chennai"),zL.forEach((v,k)=>v.setAttribute("aria-selected",String(k===c))),o[1]=zC[c],a(),jd(i[1],{opacity:[.4,1],y:[5,0]},{duration:.24}),zClose(!0)},zOpen=c=>{let h=new Date;zL.forEach((v,u)=>{v.querySelector("time").textContent=zC[u].format(h)}),zY=window.scrollY,zM.hidden=!1,r.setAttribute("aria-expanded","true"),zPos();let u=c??Math.max(0,zO.findIndex(([,k])=>k===zA));if(zL[u].focus({preventScroll:!0}),zAnim?.cancel(),!document.documentElement.classList.contains("still")){let v=zM.classList.contains("above")?8:-8;zAnim=zM.animate([{opacity:0,transform:"translateY("+v+"px) scale(.96)"},{opacity:1,transform:"none"}],{duration:180,easing:"cubic-bezier(.16,.84,.33,1)"})}};r.addEventListener("click",()=>zM.hidden?zOpen():zClose(!0)),r.addEventListener("keydown",c=>{c.key==="ArrowDown"?(c.preventDefault(),zOpen(0)):c.key==="ArrowUp"&&(c.preventDefault(),zOpen(zO.length-1))}),zM.addEventListener("click",c=>{let h=c.target.closest("li[role=option]");h&&zSel(zL.indexOf(h))}),zM.addEventListener("keydown",c=>{let h=zL.indexOf(document.activeElement);if(c.key==="Escape")c.preventDefault(),zClose(!0);else if(c.key==="Tab")zClose(!1);else if(c.key==="ArrowDown")c.preventDefault(),zL[(h+1)%zL.length].focus();else if(c.key==="ArrowUp")c.preventDefault(),zL[(h-1+zL.length)%zL.length].focus();else if(c.key==="Home")c.preventDefault(),zL[0].focus();else if(c.key==="End")c.preventDefault(),zL[zL.length-1].focus();else if(c.key==="Enter"||c.key===" ")c.preventDefault(),h>=0&&zSel(h);else if(c.key.length===1&&/[a-z0-9 ]/i.test(c.key)){clearTimeout(zT),zBuf+=c.key.toLowerCase();let u=zO.findIndex(([v])=>v.toLowerCase().startsWith(zBuf));u>=0&&zL[u].focus(),zT=setTimeout(()=>{zBuf=""},500)}}),document.addEventListener("pointerdown",c=>{!zM.hidden&&!zM.contains(c.target)&&!r.contains(c.target)&&zClose(!1)}),window.addEventListener("scroll",c=>{if(zM.hidden||zM.contains(c.target))return;let h=r.getBoundingClientRect();Math.abs(window.scrollY-zY)>120||h.bottom<0||h.top>window.innerHeight?zClose(!1):zPos()},{passive:!0,capture:!0}),window.addEventListener("resize",()=>{zM.hidden||zPos()},{passive:!0}),window.addEventListener("motionchange",()=>{document.documentElement.classList.contains("still")&&zAnim?.finish()}),a(),setInterval(a,1e4);let l=Ri(".wordmark");l.innerHTML=Array.from(l.textContent,c=>'<span aria-hidden="true">'+(c===" "?"&nbsp;":c)+"</span>").join("")}function L0(){let n=()=>document.documentElement.classList.contains("still"),t=document.createElement("div");t.className="cursor-aura",t.setAttribute("aria-hidden","true"),document.body.append(t);let e=0,i=0,r=0,s=0,o=0,a=0,l=!1;function c(){l=!1,t.style.opacity=0,cancelAnimationFrame(o),o=0}function h(v){if(o=0,n()||!l)return c();let m=1-Math.exp(-Math.max(0,v-a)/65);a=v,e+=(r-e)*m,i+=(s-i)*m,t.style.transform="translate3d("+e+"px,"+i+"px,0) translate(-50%,-50%)",Math.abs(r-e)+Math.abs(s-i)>.4&&(o=requestAnimationFrame(h))}window.addEventListener("pointermove",v=>{if(!(n()||v.pointerType!=="mouse")){if(v.target.closest(".album,#trick"))return c();r=v.clientX,s=v.clientY,l||(l=!0,e=r,i=s,t.style.opacity=1),o||(a=performance.now(),o=requestAnimationFrame(h))}},{passive:!0}),window.addEventListener("blur",c),document.documentElement.addEventListener("pointerleave",c);let u=document.querySelector("#about"),f=u.querySelector(".prints"),d=.5;function x(){let v=n()?0:Math.max(0,1-d*2.6);f.style.setProperty("--fan",1-v),f.style.setProperty("--lift",v*55+"px"),u.style.setProperty("--read",1-v)}mn(u,v=>{d=v,x()}),window.addEventListener("motionchange",()=>{c(),x()}),x()}function I0(n){let t=["Embedded systems","Machine learning","Web development","Cybersecurity"],e=["ESP32","Python","KiCad","React","Django","PostgreSQL","TensorFlow"],i=(l,c)=>(l.join("\u3000  "+c+"\u3000  ")+"\u3000  "+c+"\u3000  ").repeat(8);n.innerHTML=`<svg viewBox="0 0 1440 182" preserveAspectRatio="xMidYMid slice">
    <defs>
      <path id="sweep" d="M-2880 91 q360 -95 720 0 t720 0 720 0 720 0 720 0 720 0 720 0 720 0 720 0"/>
      <linearGradient id="thread" gradientUnits="userSpaceOnUse" x1="0" x2="1440">
        <stop stop-color="#1b8863"/><stop offset=".45" stop-color="#005039"/><stop offset=".58" stop-color="#003b2c"/><stop offset="1" stop-color="#14805a"/>
      </linearGradient>
      <linearGradient id="silk" gradientUnits="userSpaceOnUse" x1="720" x2="2160">
        <stop stop-color="#aabbb0"/><stop offset=".4" stop-color="#f9f7e9"/><stop offset=".5" stop-color="#839b90"/><stop offset=".62" stop-color="#eeeae0"/><stop offset="1" stop-color="#b7cbc3"/>
      </linearGradient>
    </defs>
    <g transform="translate(-720 0)">
      <use href="#sweep" stroke="url(#silk)" stroke-width="31"/>
      <text dy="6" style="fill:#092a21;font:550 16px Jet,monospace;letter-spacing:1px"><textPath href="#sweep">${i(e,"\u2726")}</textPath></text>
    </g>
    <g>
      <use href="#sweep" stroke="var(--cover)" stroke-width="60"/>
      <use href="#sweep" stroke="url(#thread)" stroke-width="54"/>
      <use href="#sweep" stroke="#aaddbd" stroke-width="46"/>
      <use href="#sweep" stroke="url(#thread)" stroke-width="45"/>
      <text dy="8" style="font:italic 530 25px Bodoni,serif;letter-spacing:0;fill:#fffced"><textPath href="#sweep">${i(t,"\u2660")}</textPath></text>
    </g>
  </svg>`;let[r,s]=n.querySelectorAll("textPath"),o=.5;function a(){let l=document.documentElement.classList.contains("still")?0:(o-.5)*850;r.setAttribute("startOffset",2200+l),s.setAttribute("startOffset",1750-l)}mn(n,l=>{o=l,a()}),window.addEventListener("motionchange",a),a()}function Ca(n,t,e){let i='<g text-anchor="middle" fill="'+e+'" font-family="Georgia,serif"><text x="16" y="28" font-size="24">'+n+'</text><text x="16" y="47" font-size="20">'+t+"</text></g>",r='<path fill="#02523c" d="M5 11Q5 5 11 5H109Q115 5 115 11V169Q115 175 109 175H11Q5 175 5 169Z"/><rect x="9" y="9" width="102" height="162" rx="4" stroke="#d1e7d5" stroke-width="1.8" fill="none"/><rect x="13" y="13" width="94" height="154" rx="2" stroke="#d1e7d5" fill="url(#cross)"/>',s='<g fill="#02523c" stroke="#d1e7d5"><circle cx="60" cy="90" r="35"/>'+Array.from({length:12},(a,l)=>'<ellipse cx="60" cy="90" rx="12" ry="32" transform="rotate('+l*15+' 60 90)" fill="none"/>').join("")+'<circle cx="60" cy="90" r="14"/><path fill="#d1e7d5" d="M60 78Q61 89 71 90Q61 91 60 102Q59 91 49 90Q59 89 60 78"/></g>',o=n?i+'<g transform="rotate(180 60 90)">'+i+'</g><text x="60" y="112" text-anchor="middle" font-family="Georgia,serif" fill="'+e+'" font-size="76">'+t+"</text>":r+s;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="360" viewBox="0 0 120 180"><defs><pattern id="cross" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0L10 10M0 10L10 0" stroke="#d1e7d5" stroke-width=".9"/><circle cx="5" cy="5" r="1.6" fill="#d1e7d5"/></pattern></defs><rect x="1" y="1" width="118" height="178" rx="9" stroke="#948577" fill="#fcf8ef"/>'+o+"</svg>")}var tf=[Ca("A","\u2665","#006445"),Ca("J","\u2660","#100f0d"),Ca("A","\u2666","#006445"),Ca("K","\u2663","#100f0d"),Ca()];function P0(){let n=document.querySelector(".final-hand div");for(let t=0;t<7;t++){let e=new Image;e.src=tf[t%5],e.alt="",n.append(e)}}var Ph=n=>Math.max(0,Math.min(1,n)),D0=()=>document.documentElement.classList.contains("still");function Ra(n,t,e,i=!1){let r=n.querySelector(i?".beneath img":".armour"),s=document.createElement("canvas");s.width=t,s.height=e;let o=s.getContext("2d"),a=n.getBoundingClientRect(),l=r.getBoundingClientRect(),c=(l.left-a.left)*t/a.width,h=(l.top-a.top)*e/a.height,u=l.width*t/a.width,f=l.height*e/a.height;o.save(),i?(o.translate(c,h),o.scale(u/1199,f/1312),o.clip(new Path2D(Ua))):(o.scale(t/576,e/733),o.clip(new Path2D(document.querySelector("#cloak-cut path").getAttribute("d")))),o.resetTransform(),o.drawImage(r,c,h,u,f),o.restore();let d=o.createLinearGradient(0,0,0,e);return d.addColorStop(.61,"black"),d.addColorStop(.7,"#000e"),d.addColorStop(.82,"#0006"),d.addColorStop(.92,"#0001"),d.addColorStop(.96,"transparent"),o.globalCompositeOperation="destination-in",o.fillStyle=d,o.fillRect(0,0,t,e),s}function ow(n,t,e){let s=t.width/8,o=t.height/7,a=Array.from({length:56},(l,c)=>{let h=(c%8+.5)*s,u=(Math.floor(c/8)+.5)*o,f=h-t.width*.48,d=u-t.height*.44,x=Math.atan2(d,f)+(Math.random()-.5)*.76,v=t.height*(.64+Math.random()*.64);return{x:h,y:u,dx:Math.cos(x)*v,dy:Math.sin(x)*v,delay:Math.hypot(f,d)/t.height*.35,spin:(Math.random()-.5)*10,face:e[c%e.length]}});return l=>{for(let c of a){let h=Ph((l-c.delay)/.75);if(h===1)continue;let{x:u,y:f,dx:d,dy:x,face:v}=c,m=h*(1.7-.7*h);n.save(),n.translate(u+d*m,f+x*m+t.height*.23*h*h),n.rotate(h*c.spin);let p=Math.cos(h*9);n.scale(Math.max(.018,Math.abs(p))*(1-.36*h),1-.36*h),n.globalAlpha=Ph((1-h)*3),h<.175||!v.naturalWidth?n.drawImage(t,u-s/2,f-o/2,s,o,-s/2,-o/2,s+1,o+1):n.drawImage(v,-s/2,-o/2,s,o),n.restore()}}}function N0(n,t,e){let i=document.querySelector("#power"),r=n.parentElement,s=tf.map(v=>{let m=new Image;return m.src=v,m}),o=n.querySelector(".beneath img");lf(o),i.disabled=!0,o.decode().then(()=>{e.aborted||(i.disabled=!1)}).catch(()=>{e.aborted||(i.querySelector("span").textContent="Portrait unavailable")});let a=!1,l=0,c,h=!1;function u(){cancelAnimationFrame(l),c?.remove(),o.style.removeProperty("opacity"),c=null,i.removeAttribute("aria-busy"),r.classList.toggle("unmasked",a),n.disabled=a,n.setAttribute("aria-label",a?"Abishek C in a black suit":f)}let f=n.getAttribute("aria-label");function d(){if(c){h=!h;return}if(t(),a=!a,i.setAttribute("aria-pressed",String(a)),i.querySelector("span").textContent=a?"Restore armour":"Reveal identity",D0()||!n.querySelector(".armour").naturalWidth)return u();c=document.createElement("canvas"),c.className="changeover",c.setAttribute("aria-hidden","true");let v=Math.min(820,Math.round(n.clientWidth*devicePixelRatio)),m=Math.round(v*14/11),p=a?2:1;c.width=v*p,c.height=m*p,a||c.classList.add("liquid");let _=c.getContext("2d");if(!_)return u();let y=Ra(n,v,m),g=n.getBoundingClientRect(),b=o.getBoundingClientRect(),E=[(b.left-g.left)/g.width,(b.top-g.top)/g.height,b.width/g.width,b.height/g.height],w=a?ow(_,y,s):cf(_,y,E,Ra(n,v,m,!0));o.style.opacity=0,a&&_.translate(v/2,m/2),r.classList.add("unmasked"),n.disabled=!0,r.append(c),i.setAttribute("aria-busy","true");let T=performance.now();function S(M){let L=Ph((M-T)/(a?1850:2800));if(L===1||D0()){u(),h&&(h=!1,d());return}a?(o.style.opacity=Ph((L-.06)*6),_.clearRect(-v/2,-m/2,v*2,m*2)):_.clearRect(0,0,v,m),w(L),l=requestAnimationFrame(S)}S(T)}i.addEventListener("click",d,{signal:e});function x(){h=!1,u()}return window.addEventListener("motionchange",x,{signal:e}),window.addEventListener("resize",x,{signal:e}),x}function F0(n,t){let e=document.createElement("canvas");e.className="portrait-trail",e.setAttribute("aria-hidden","true"),n.querySelector(".lens").before(e);let i=e.getContext("2d"),r=document.createElement("canvas").getContext("2d"),s=document.createElement("canvas").getContext("2d"),o=[],a=290,l=520,c,h,u,f,d=!1;function x(){if(c)return!0;if(![...n.querySelectorAll("img")].every(b=>b.naturalWidth))return!1;u=n.clientWidth,f=n.clientHeight;let y=Math.min(1080,Math.round(u*devicePixelRatio)),g=Math.round(y*f/u);return e.width=s.canvas.width=y,e.height=s.canvas.height=g,r.canvas.width=u,r.canvas.height=f,c=Ra(n,y,g),h=Ra(n,y,g,!0),!0}function v(y,g,b,E){let w=d&&o.at(-1);if(d=!0,w){let T=y-w.x,S=g-w.y,M=Math.hypot(T,S);if(M<4)return;let L=Math.ceil(M/Math.max(4,b*.16));for(let R=1;R<L;R++){let I=R/L;o.push({x:w.x+I*T,y:w.y+I*S,r:w.r+I*(b-w.r),time:E})}}o.push({x:y,y:g,r:b,time:E}),o.length>360&&o.splice(0,o.length-360)}function m(y,g,b){let E=b*128/112;r.drawImage(t,y-E,g-E,E*2,E*2)}function p(y,g,b,E,w){for(;o.length&&E-o[0].time>=a+l;)o.shift();if(!b&&!o.length)return e.hidden=!0,!1;if(!x())return!1;e.hidden=!1,w&&b>1&&v(y,g,b,E),r.clearRect(0,0,u,f);for(let M=0;M<o.length;M++){let L=o[M],R=Math.min(1,(a+l-E+L.time)/l),I=R*R*(3-2*R);r.globalAlpha=I,m(L.x,L.y,L.r*.87*I)}r.globalAlpha=1,b&&m(y,g,b);let T=e.width,S=e.height;return i.globalCompositeOperation="copy",i.drawImage(c,0,0),i.globalCompositeOperation="destination-out",i.drawImage(r.canvas,0,0,T,S),s.globalCompositeOperation="copy",s.drawImage(h,0,0),s.globalCompositeOperation="destination-in",s.drawImage(r.canvas,0,0,T,S),i.globalCompositeOperation="source-over",i.drawImage(s.canvas,0,0),o.length>0}function _(y=!1){o.length=0,e.hidden=!0,y&&(c=h=null)}return _(),{paint:p,clear:_,record:v,canvas:e,delay:y=>o[0].time+a-y,disconnect(){d=!1}}}function U0(n,{base:t={},portrait:e={},radius:i=60,speed:r=64,duration:s=235,linger:o=18,glow:a="#92ffce",intensity:l=.94}={}){let c=new AbortController,h=(q,St,j)=>q.addEventListener(St,j,{signal:c.signal}),u=n.querySelector(".beneath"),f=n.querySelector(".lens"),d=n.querySelector(".veil"),x=document.createElement("canvas");x.width=x.height=256;let v=x.getContext("2d"),m=v.createImageData(256,256);for(let q=0;q<256*256;q++){let St=Math.hypot(q%256-127.5,(q>>8)-127.5);m.data[4*q+3]=St<99+26*Math.random()?255:0}v.putImageData(m,0,0);let p=F0(n,x),_=!1;f.innerHTML=`<svg fill="none" stroke="currentColor" stroke-linecap="round">
    <g id="liquid-window"><path id="meniscus"/></g>
  </svg>`;let y=f.querySelector("#meniscus");function g(q,{src:St,scale:j=1,x:lt=0,y:pt=0}){St&&(q.src=St),q.style.width=100*j+"%",q.style.left=lt+"%",q.style.top=pt+"%"}g(n.querySelector(".armour"),t),g(u.querySelector("img"),e),f.style.setProperty("--glow",a);let b=()=>document.documentElement.classList.contains("still"),E=()=>({value:0,target:0,v:0}),w=E(),T=E(),S=E(),M=i,L,R,I=0,D=0,U=!1,B=null;function Y(q,St,j){let lt=q.value-q.target,pt=q.v+St*lt,ht=Math.exp(-St*j);return q.value=q.target+(lt+pt*j)*ht,q.v=(q.v-St*pt*j)*ht,(b()||Math.abs(q.value-q.target)+Math.abs(q.v)<.05)&&(q.value=q.target,q.v=0),q.value!==q.target}function H(q){let St=Math.max(0,Math.min(.05,(q-D)/1e3));D=q,I=0;let j=_&&!b()&&(w.value!==w.target||T.value!==T.target);j&&S.value>1&&p.record(w.value,T.value,S.value,q);let lt=Y(w,r,St),pt=Y(T,r,St),ht=Y(S,(S.target?8500:8600)/s,St),nt=Math.max(0,S.value),yt=p.paint(w.value,T.value,nt,q,j);if(u.style.visibility=nt||yt?"visible":"hidden",d.classList.toggle("open",!p.canvas.hidden),f.style.opacity=l*Math.min(1,nt/M),nt&&(y.setAttribute("d",`M${-nt} 0a${nt} ${nt} 0 1 0 ${nt*2} 0a${nt} ${nt} 0 1 0 ${-nt*2} 0`),y.setAttribute("transform",`translate(${w.value} ${T.value})`)),!b()){if(lt||pt||ht)I=requestAnimationFrame(H);else if(yt){let Rt=p.delay(q);Rt>16?R=setTimeout(rt,Rt):I=requestAnimationFrame(H)}}}function rt(){if(clearTimeout(R),b())return cancelAnimationFrame(I),H(performance.now());I||(D=performance.now(),I=requestAnimationFrame(H))}function ut(q,St){if(n.disabled)return;clearTimeout(L);let j=n.clientWidth,lt=n.clientHeight;w.target=Math.min(j,Math.max(q,0)),T.target=Math.min(lt,Math.max(St,0)),S.value||(w.value=w.target,T.value=T.target),S.target=M=Math.min(i,j*.115),rt()}function it(q=!1){_=!1,p.disconnect(),q!==!0&&p.clear(),clearTimeout(L),U=!1,B=null,n.setAttribute("aria-pressed","false"),S.target=0,rt()}function gt(q){if(!q.isPrimary||q.pointerType!=="mouse"&&q.pointerId!==B||n.disabled)return;_=q.pointerType==="mouse",U=!1,n.setAttribute("aria-pressed","false");let St=n.getBoundingClientRect();ut(q.clientX-St.left,q.clientY-St.top)}for(let q of n.querySelectorAll("img"))h(q,"load",rt);h(n,"pointerenter",gt),h(n,"pointermove",gt),h(n,"pointerdown",q=>{q.isPrimary&&(q.pointerType!=="mouse"&&(B=q.pointerId,n.setPointerCapture(B)),gt(q))}),h(n,"pointerleave",()=>{if(!(U||B!==null)){if(b())return it();clearTimeout(L),L=setTimeout(()=>it(!0),o)}});for(let q of["pointerup","pointercancel","lostpointercapture"])h(n,q,St=>{B===St.pointerId&&it()});h(n,"click",q=>{if(!q.detail){if(U)return it();_=!1,p.clear(),U=!0,n.setAttribute("aria-pressed","true"),ut(n.clientWidth*.55,n.clientHeight*.18)}}),h(n,"keydown",q=>{if(q.key==="Escape")return it();!U||!q.key.startsWith("Arrow")||(q.preventDefault(),ut(w.target+({ArrowLeft:-32,ArrowRight:32}[q.key]||0),T.target+({ArrowUp:-32,ArrowDown:32}[q.key]||0)))}),h(n,"blur",it),h(window,"blur",it),h(window,"resize",()=>{p.clear(!0),it()}),h(window,"motionchange",()=>{b()?it():rt()}),h(window,"scroll",()=>{!U&&S.target&&it()});let wt=N0(n,()=>{S.value=S.v=0,it(),d.classList.remove("open"),u.style.visibility="hidden"},c.signal);return()=>{wt(),p.canvas.remove(),clearTimeout(L),clearTimeout(R),c.abort(),cancelAnimationFrame(I),d.classList.remove("open"),u.style.visibility="hidden",f.style.opacity=0}}var Dh=[["Phishing_Link_Scanner","Phishing link scanner","Security","Python \xB7 CustomTkinter","Review URL checks and reputation data in a desktop interface."],["Data_Cleaning_and_Preprocessing","Netflix data cleaning","Data","Python \xB7 pandas","Prepare 8,807 movie and TV records for analysis."],["Data-Visualization-and-Storytelling","Superstore analytics","Data","Power BI","Compare sales, profit and returns in an interactive dashboard."],["Supermarket_Sales_Dashboard","Supermarket sales","Data","Power BI","Compare sales and profit across product categories over time."],["SQL_for_Data_Analysis","SQL data analysis","Data","SQL","Query customer and order records from an e-commerce dataset."],["Exploratory_Data_Analysis_EDA","Titanic passenger data","Data","Python","Investigate passenger data through charts and summary statistics."],["Sales_Trend_Analysis_Using_Aggregations","Monthly sales trends","Data","SQL","Compare revenue and order volume month by month."],["Sales_Summary_from_SQLite_DB_using_Python","SQLite sales report","Data","Python \xB7 SQLite","Query sales records and plot revenue and quantity."],["Malware_Detection","Malware detection","Security","Python","Analyze potentially malicious Windows executables in a sandbox."],["E-Commerce_Website","Online storefront","Web","HTML \xB7 CSS \xB7 JavaScript","Browse products and keep a shopping cart across page refreshes."],["Scan-Your-Local-Network-for-Open-Ports","Network exposure review","Security","Network security","Document exposed services on a local network and their security implications."],["Phishing-Email-Analysis","Phishing email analysis","Security","Email security","Examine a suspicious email for signs of impersonation."]].map(([n,t,e,i,r],s)=>({url:"https://github.com/abishek-c24/"+n,title:t,category:e,tech:i,description:r,number:String(s+1).padStart(2,"0")})),aw=["M27 8H6V37H27M6 15H26M37 32L44 39M39 24A10 10 0 1 1 19 24A10 10 0 1 1 39 24M24 24L28 28L35 20","M4 9H44V39H4ZM10 9V39M38 9V39M5 15H10M5 22H10M5 30H10M38 15H44M38 22H44M38 30H44M20 17L30 24L20 31Z","M5 5H43V43H5ZM5 16H43M22 16V43M10 37V29H16V37ZM26 32L32 24L36 27L40 20","M3 9H9L14 31H37L44 15H11M17 36A3 3 0 1 0 17 42A3 3 0 1 0 17 36M35 36A3 3 0 1 0 35 42A3 3 0 1 0 35 36M21 16V30M32 16V30M13 23H41","M6 11A18 6 0 1 0 42 11A18 6 0 1 0 6 11V37A18 6 0 0 0 42 37V11M6 24A18 6 0 0 0 42 24","M4 25L24 18L44 25L36 37H12ZM11 22V13H37V22M16 13V6H21V13M27 13V6H32V13M24 18V33M4 40Q9 36 14 40T24 40T34 40T44 40","M5 7V41H44M10 32L19 21L27 26L41 10M31 10H41V20","M6 5H42V43H6ZM12 35V25H17V35ZM22 35V13H27V35ZM32 35V20H37V35Z","M24 4L41 10V24Q40 36 24 44Q8 36 7 24V10ZM17 16L31 30M17 30L31 16","M4 18L10 6H38L44 18Q39 25 34 18Q29 25 24 18Q19 25 14 18Q9 25 4 18ZM8 21V41H40V21M19 41V28H29V41","M18 4H30V16H18ZM24 16V24M10 31V24H38V31M4 31H16V43H4ZM32 31H44V43H32Z","M4 11H44V38H4ZM4 11L24 26L44 11M4 38L18 22M44 38L30 22"];function lw(n){return'<svg viewBox="0 0 64 64" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="31" stroke-dasharray="1 3"/><path transform="translate(8 8)" d="'+aw[n-1]+'"/></svg>'}function B0(){let n=document.querySelector("#archive");n.insertAdjacentHTML("beforeend",`<div class="archive-index">
   <h2>GitHub <em>archive</em></h2>
   <div class="filters" role="group" aria-label="Filter repositories">
     ${["All","Data","Security","Web"].map(_=>{let y=_==="All"?Dh.length:Dh.filter(g=>g.category===_).length;return`<button data-filter="${_}">${_} <sup>${y}</sup></button>`}).join("")}
   </div>
   <div class="repo-tools"><input type="search" placeholder="Search repositories" aria-label="Search repositories">
     <button class="saved" aria-pressed="false">Saved</button></div>
   <p class="empty-results" hidden></p>
   <ol aria-label="Repository index"></ol>
   <div class="drawer-pages" role="group" aria-label="Repository pages"></div>
   <span class="repo-live" role="status"></span>
 </div>`);let t=n.querySelector("ol"),e=n.querySelectorAll(".filters button"),i=n.querySelector(".drawer-pages"),r=4,s=n.querySelector("input[type=search]"),o=n.querySelector(".saved"),a=n.querySelector(".empty-results"),l="portfolio.saved",c=new Set;try{let _=JSON.parse(localStorage.getItem(l)||"[]");for(let y of Dh)_.includes(y.url)&&c.add(y.url)}catch{}function h(){o.textContent="Saved \xB7 "+c.size}h();let u,f,d=e[0],x=!1;s.oninput=()=>p(d),o.onclick=()=>{x=!x,o.setAttribute("aria-pressed",x),p(d)};function v(_){f=_,Array.from(i.children).forEach((y,g)=>y.setAttribute("aria-pressed",g===f)),t.innerHTML=u.slice(f*r,(f+1)*r).map((y,g)=>`
     <li style="--order:${g}">
       <button aria-expanded="false">
         <span class="repo-number">${y.number}</span>
         <span class="repo-label">${y.title}</span>
         <span class="drawer-toggle" aria-hidden="true"></span>
       </button>
       <div class="repo-preview"><div>
         ${lw(y.number)}
         <div class="drawer-copy"><small>${y.tech}</small><p>${y.description}</p>
           <a href="${y.url}" target="_blank" rel="noopener noreferrer" aria-label="View repository \u2197 \xB7 ${y.title} on GitHub">View repository \u2197</a>
           <button class="bookmark" aria-pressed="${c.has(y.url)}">${c.has(y.url)?"\u2605 Saved":"\u2606 Save"}</button>
         </div>
       </div></div>
     </li>`).join(""),t.querySelectorAll("[aria-expanded]").forEach((y,g)=>{let b=y.nextElementSibling.querySelector(".bookmark"),E=u[_*r+g];b.onclick=()=>{c.has(E.url)?c.delete(E.url):c.add(E.url);try{localStorage.setItem(l,JSON.stringify([...c]))}catch{}if(h(),x){p(d),o.focus({preventScroll:!0});return}b.setAttribute("aria-pressed",c.has(E.url)),b.textContent=c.has(E.url)?"\u2605 Saved":"\u2606 Save"},y.onclick=()=>{y.getAttribute("aria-expanded")==="true"?(y.setAttribute("aria-expanded","false"),y.nextElementSibling.inert=!0):m(_*r+g)}})}function m(_){let y=u[_];if(!y)return;let g=Math.floor(_/r);f!==g&&v(g),t.querySelectorAll("[aria-expanded]").forEach((b,E)=>{let w=_%r===E;b.setAttribute("aria-expanded",w),b.nextElementSibling.inert=!w}),n.querySelector(".repo-live").textContent=y.title+". "+y.description,n.dispatchEvent(new CustomEvent("selection",{detail:{index:_,projects:u}}))}function p(_){d=_;let y=s.value.trim().toLowerCase();u=Dh.filter(g=>(_.dataset.filter==="All"||g.category===_.dataset.filter)&&(!x||c.has(g.url))&&[g.tech,g.description,g.title].join(" ").toLowerCase().includes(y)),a.hidden=!!u.length,n.classList.toggle("no-results",!u.length),a.textContent=x&&!c.size?"Save a repository to find it here.":"No matches. Try another search or category.",e.forEach(g=>g.setAttribute("aria-pressed",_===g)),i.innerHTML=Array.from({length:Math.ceil(u.length/r)},(g,b)=>{let E=u.slice(b*r,b*r+r);return`<button aria-label="${E[0].number} \u2014 ${E.at(-1).number}, repository page ${b+1}">${E[0].number} \u2014 ${E.at(-1).number}</button>`}).join(""),i.hidden=i.children.length<2,Array.from(i.children).forEach((g,b)=>g.onclick=()=>m(b*r)),f=-1,u.length?m(0):(t.replaceChildren(),n.querySelector(".repo-live").textContent=a.textContent)}t.addEventListener("keydown",_=>{let y=_.target.closest("li");if(!y)return;let g=f*r+Array.from(t.children).indexOf(y),b={ArrowUp:g-1,ArrowDown:g+1,Home:0,End:u.length-1}[_.key];typeof b!="number"||!u[b]||(_.preventDefault(),m(b),t.children[b%r].querySelector("button").focus())}),n.addEventListener("choose",_=>m(_.detail)),e.forEach(_=>_.onclick=()=>p(_)),p(e[0])}function cw(n){let t=400+Math.round(10*Math.sin(n*2)),e=99+Math.round(13*Math.cos(n*3)),i=(o,a)=>{let l=(o+.09*Math.sin(o*Math.PI*3/7+n))*Math.PI/7;return[Math.round(t+Math.cos(l)*a*1.14),Math.round(e+Math.sin(l)*a)]},r="",s="";for(let o=0;o<14;o++){r+="M"+t+" "+e+"L"+i(o,310);for(let a of[16,35,59,88,124,168,222]){let l=i(o,a),c=i(o+1,a);r+="M"+l+"Q"+i(o+.5,a*.84)+" "+c,(o*3+a+n)%8===0&&(s+=`<circle cx="${l[0]}" cy="${l[1]}" r="1.85"/>`)}}return`<svg aria-hidden="true" viewBox="0 0 480 286" preserveAspectRatio="none">
    <path d="${r}"/><g fill="#eefffa">${s}</g></svg>`}function O0(){let n=document.querySelector("#archive"),t=document.querySelector("#orbitStage");t.innerHTML=`<div class="orbit-window"><div class="orbit-stack"></div></div>
    <label class="orbit-rail"><input type="range" aria-orientation="vertical" min="0" step="1" aria-label="Browse repositories"><span aria-hidden="true"></span></label>
    <div class="orbit-nav"><button aria-label="Previous repository">\u2191</button><output></output><button aria-label="Next repository">\u2193</button></div>`;let e=t.querySelector(".orbit-stack"),i=t.querySelector("input");i.oninput=()=>f(i.valueAsNumber);let r=t.querySelectorAll("button"),s=()=>document.documentElement.classList.contains("still"),o=new Map,a=[],l=0,c=0,h;function u(y){c=y;let g=a.length;a.forEach(({url:b},E)=>{let w=o.get(b),T=g===2?E-y:((E-y+g/2)%g+g)%g-g/2,S=Math.abs(T),M=g===2?1.52:Math.min(1.52,g/2);if(w.hidden=S>=M&&S>0,w.style.pointerEvents=E===l?"auto":"none",w.tabIndex=E===l?0:-1,w.setAttribute("aria-hidden",String(E!==l)),w.hidden)return;let L=Math.min(1,S),R=Math.sin(T*1.25),I=1-L*.34;w.style.transform=`translate(-50%,-50%) translate3d(${R*10}cqw,${T*35}cqw,${-15*L}cqw) rotateY(${R*-18}deg) rotateZ(${R*4}deg) scale(${I})`,w.style.opacity=g===1?1:Math.min(1,(M-S)*2.2),w.style.setProperty("--shade",L*.32)})}function f(y){n.dispatchEvent(new CustomEvent("choose",{detail:(y+a.length)%a.length}))}n.addEventListener("selection",({detail:y})=>{h?.stop();let g=a!==y.projects;l=y.index,a=y.projects;let b=a.length;if(o.size||(e.innerHTML=a.map(({title:w,url:T,category:S,number:M,tech:L},R)=>`
        <a class="orbit-card" href="${T}" target="_blank" rel="noopener noreferrer" style="--hue:${[158,178,197,147,168,195][R%6]}">
          ${cw(R)}<span><b aria-hidden="true">${["\u2660","\u2666","\u2663","\u2665"][R%4]}</b> ${S}<i>${M}</i></span>
          <strong>${w}</strong><span>${L}<i>\u2197</i></span>
        </a>`).join(""),a.forEach(({url:w},T)=>o.set(w,e.children[T]))),g)for(let[w,T]of o)a.some(S=>S.url===w)||(T.hidden=!0);if(i.max=Math.max(1,b-1),i.value=l,i.setAttribute("aria-valuetext",l+1+" of "+b+", "+a[l].title),i.parentElement.hidden=b===1,i.parentElement.style.setProperty("--progress",l/Math.max(b-1,1)*100+"%"),r.forEach(w=>w.disabled=b===1),t.querySelector("output").value=l+1+" / "+b,s()||b===1)return u(l);g&&(c=l+.65);let E=b===2?l:l+Math.round((c-l)/b)*b;h=zr(c,E,{duration:.72,ease:[.22,.72,.16,1],onUpdate:u,onComplete:()=>u(l)})}),r[0].onclick=()=>f(l-1),r[1].onclick=()=>f(l+1),t.onkeydown=y=>{if(a.length<2)return;if(y.target===i&&["ArrowUp","ArrowDown"].includes(y.key))return y.preventDefault(),f(Math.max(0,Math.min(a.length-1,l+(y.key==="ArrowDown"?1:-1))));if(!["ArrowUp","ArrowDown"].includes(y.key))return;y.preventDefault();let g=y.target.closest("a");f(l+(y.key==="ArrowUp"?-1:1)),g&&(u(l),o.get(a[l].url).focus({preventScroll:!0}))};let d=-1/0,x=0,v=0;t.addEventListener("wheel",y=>{if(y.ctrlKey||y.metaKey||Math.abs(y.deltaX)>=Math.abs(y.deltaY))return;let g=l+Math.sign(y.deltaY);if(g<0||g>=a.length)return;y.preventDefault();let b=performance.now();b-d<220&&v===Math.sign(y.deltaY)||(Math.sign(x)!==Math.sign(y.deltaY)&&(x=0),x+=y.deltaY*(y.deltaMode?32:1),!(Math.abs(x)<12)&&(v=Math.sign(x),x=0,d=b,f(g)))},{passive:!1});let m,p=!1;e.onpointerdown=y=>{!y.isPrimary||y.button!==0||(p=!1,a.length!==1&&(m={id:y.pointerId,start:y.clientX,index:l}))},e.onpointermove=y=>{if(!m||m.id!==y.pointerId)return;let g=m.start-y.clientX;!p&&Math.abs(g)<9||(p||(e.setPointerCapture(y.pointerId),h?.stop(),p=!0),s()||u(m.index+Math.max(-.9,Math.min(.9,g/150))))};function _(y){if(!m||m.id!==y.pointerId)return;let g=m.start-y.clientX,b=y.type==="pointerup"&&Math.abs(g)>36?Math.sign(g):0;m=null,p&&f(l+b)}e.onpointercancel=e.onpointerup=e.onlostpointercapture=_,e.onclick=y=>{p&&y.detail&&y.preventDefault()},e.ondragstart=()=>!1,window.addEventListener("motionchange",()=>{h?.stop(),u(l)}),B0(),mn(n,y=>{s()||(e.style.setProperty("--pitch",(y-.5)*6+"deg"),e.style.setProperty("--turn",(y-.5)*-12+"deg"))})}var La=n=>Math.max(0,Math.min(1,n)),k0=n=>n*n*(3-2*n);function V0(){let n=document.createElement("div");n.className="web-rail",n.innerHTML=`<svg aria-hidden="true" width="100%" height="100%">
    <path class="thread" fill="none" stroke="currentColor" stroke-width="1.1"/>
    <g class="climber">
      <path d="M0 -80V6" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path fill-rule="evenodd" d="M-2 0L2 2Q8 0 8 6L7 11Q15 23 7 25Q10 38 8 49L18 63Q46 44 46 61L40 81Q47 85 39 94L28 111Q28 127 22 116L17 107Q15 102 22 103L33 89L16 80L-4 75L-5 66C-21 49 -6 43 0 44L-1 35L2 13L-3 6ZM26 70L35 66L34 76ZM-9 59Q-3 60 -2 63Q-8 64 -9 59M1 56Q4 59 2 62Q0 61 1 56"/>
      <path class="reach" d="M-7 63Q-13 69 -8 81Q-11 86 -5 99L-2 109Q-3 116 5 114L7 107L3 106L0 88L-1 79L3 69Z"/>
    </g>
    <g class="fall">
      <path d="M0 0Q12 -3 25 7L43 19Q51 22 47 32L53 73Q57 89 50 85L44 69L39 66L42 62L36 39L28 64L30 71L23 82Q18 89 18 77L16 67L21 64L24 39L8 60Q1 63 4 50L2 21Q-3 12 -11 24L-17 37L-16 53L-25 52L-25 36L-30 46Q-43 53 -49 41Q-59 32 -45 23L-38 20Q-34 10 -21 9Q-17 2 0 0Z"/>
      <path class="hair" d="M-48 24Q-61 29 -66 47L-58 38L-65 58L-57 47L-60 70L-53 52L-50 74L-48 50L-43 70L-41 51L-37 67L-35 46L-30 56L-30 36Z"/>
      <path class="sleeve" d="M-24 47L-16 46L-18 72L-13 80L-16 84L-23 77Z"/>
    </g></svg><input type="range" min="0" max="1000" value="0" aria-orientation="vertical" aria-label="Page scroll position">`,document.body.append(n);let t=x=>n.querySelector(x),e=t("input"),i=t(".climber"),r=t(".fall"),s=t(".thread"),o=t(".reach"),a=t(".hair"),l=t(".sleeve"),c=0,h,u;e.oninput=()=>window.scrollTo({top:e.valueAsNumber/1e3*(document.documentElement.scrollHeight-innerHeight),behavior:"instant"});function f(x){c=La(x),e.value=Math.round(c*1e3),e.setAttribute("aria-valuetext",Math.round(c*100)+"%");let v=document.documentElement.classList.contains("still"),m=Math.min(h/129,u/820),p=h*.54,_=27+114*m,y=v?1:k0(La((c-.84)/.14)),g=La((c-.86)/.14),b=v?c:c+.045*Math.sin(g*Math.PI*2)*(1-g),E=_+85*m+(u-_-183*m)*b,w=v?0:La((.64-c)/.49)*-53,T=p+m*(2-48*Math.sin(w*Math.PI/180)),S=_+m*(48*Math.cos(w*Math.PI/180)-48),M=v?1:k0(La((c-.33)/.53)),L=S+(E-S)*M,R=(1-y)*m*10*Math.sin(14*c);i.setAttribute("transform",`translate(${p} 27) scale(${m})`),o.setAttribute("transform",`rotate(${w} -3 66)`),r.setAttribute("transform",`translate(${p} ${E}) scale(${m}) rotate(${(1-y)*-9})`),a.setAttribute("transform",`rotate(${(1-y)*148} -44 36)`),l.setAttribute("transform",`rotate(${(1-y)*-115} -20 49)`);let I=(L+S)/2;s.setAttribute("d",`M${T} ${S} Q${p+R+4} ${I} ${p} ${L} M${T} ${S} C${p-5} ${S+15*M} ${p+R} ${I} ${p} ${L} m0 0 l${-8*y} 3 m${8*y} -3 l${8*y} 3`),s.style.opacity=M}let d=()=>{h=n.clientWidth,u=n.clientHeight,f(c)};return new ResizeObserver(d).observe(n),window.addEventListener("motionchange",d),d(),f}var Ia=()=>document.documentElement.classList.contains("still");function z0(){let n=document.querySelector("#contact"),t=n.querySelectorAll(".final-hand div img"),e=n.querySelector(".calling-card");function i(){let o=n.getBoundingClientRect(),a=Ia()?1:Math.max(0,Math.min(1,(innerHeight-o.top)/Math.min(innerHeight,o.height)/.85));for(let l=0;l<t.length;l++){let c=Math.max(0,Math.min(1,a*1.65-l*.105)),h=1-(1-c)**3,u=(l-3)*17;t[l].style.transform="translate(-50%,-50%) rotate("+(u*h-85*(1-h))+"deg) translateY("+-125*h+"%) rotateY("+(1-h)*270+"deg)",t[l].style.opacity=c}e.style.transform="translateY("+(1-a)*32+"%) rotateX("+(1-a)*52+"deg) rotateZ("+(12-14*a)+"deg)"}function r(){i(),Ia()&&(e.style.rotate="none")}mn(n,i);let s=n.querySelector(".final-hand div");s.addEventListener("pointerenter",()=>{Ia()||t.forEach((o,a)=>o.animate([{translate:"0 0",rotate:"0deg"},{translate:"0 -30%",rotate:(a-3)*4+"deg"},{translate:"0 0",rotate:"0deg"}],{duration:670,delay:a*65,easing:"ease-in-out"}))}),window.addEventListener("motionchange",()=>{Ia()&&s.getAnimations({subtree:!0}).forEach(o=>o.cancel())}),e.addEventListener("pointermove",o=>{if(Ia()||o.pointerType!=="mouse")return;let a=e.getBoundingClientRect(),l=(o.clientX-a.left)/a.width,c=(o.clientY-a.top)/a.height;e.style.rotate=.5-c+" "+(l-.5)+" 0 "+Math.hypot(l-.5,c-.5)*10+"deg",e.style.setProperty("--shine",l*100+"%")}),e.addEventListener("pointerleave",()=>{e.style.rotate="none"}),window.addEventListener("motionchange",r),window.addEventListener("resize",r),r()}var H0=[["Embedded systems","C|Embedded C|Arduino C++|Arduino|Firmware debugging|ESP32|ESP32-S3|BLE|Wi-Fi|UDP|NFC|Infrared|I\xB2C|SPI|UART|microSD|OLED|MPU6050|Flex sensors"],["Electronics","KiCad|PCB design|STM32|SMT|Through-hole assembly|Soldering|Multimeter testing|Buck converters"],["Machine learning","Python|TensorFlow|scikit-learn|NumPy|Neural networks|Random forests|Feature engineering|Model evaluation|Sensor calibration|Text to speech"],["Web development","HTML|CSS|JavaScript|React|Node.js|Django|FastAPI|REST APIs|Three.js|Motion|esbuild"],["Data & analytics","SQL|PostgreSQL|MySQL|MongoDB|SQLite|pandas|Matplotlib|Power BI|Data cleaning|Exploratory analysis|Data visualization|CustomTkinter"],["Embedded Linux","RISC-V|Linux|Linux kernel|QEMU|Debian|OpenSBI|U-Boot|Shell scripting|Git|GitHub"],["Security","Network security|Vulnerability assessment|Ethical hacking|CTF challenges|Phishing analysis|Malware analysis"]],G0=["Low-level code|Device drivers|Sketches|Prototyping|Trace faults|Wireless MCU|Dual-core MCU|Low-energy radio|Networking|Datagrams|Near-field links|Light pulses|Two-wire bus|Serial bus|Serial port|Local storage|Display|Motion sensing|Finger bends","Board layout|Circuit design|ARM MCU|Surface mount|Leaded parts|Board assembly|Measure voltage|Step down voltage","Model scripting|Neural networks|Model training|Array math|Layered models|Tree ensembles|Build features|Test predictions|Correct drift|Spoken output","Structure|Presentation|Interaction|Components|Server runtime|Web framework|API routes|HTTP services|3D graphics|Springs|Bundling","Queries|Relational data|Relational data|Documents|Local database|Data frames|Plotting|Dashboards|Correct errors|Find patterns|Visual reports|Desktop UI","Instruction set|Operating system|Core services|Machine emulator|Linux distribution|Firmware|Boot loader|Automation|Version control|Collaboration","Protect traffic|Assess risk|Authorized testing|Practice puzzles|Inspect messages|Analyze behavior"].map(n=>n.split("|")),hw=["\u2663","\u2666","\u2660","\u2665"].map((n,t)=>{let e=[6,4,8,5][t],i=Array.from({length:18},(r,s)=>{let o=[];for(let a=0;a<160;a++){let l=a*Math.PI/80,c=20+s*1.16+7*Math.sin(e*l+s*.18);o.push((Math.cos(l)*c).toFixed(1)+","+(Math.sin(l)*c).toFixed(1))}return'<polygon points="'+o.join(" ")+'"/>'});return'<g id="rosette-'+t+'">'+i.join("")+"</g>"}).join(""),uw=["M-9 -9H9V9H-9ZM-5 -15V-9M5 -15V-9M-5 9V15M5 9V15M-15 5H-9M9 5H15M-15 -5H-9M9 -5H15","M-15 0H-9L-6 -7L0 7L6 -7L9 0H15","M-12 8L0 -12L12 8ZM0 -12V0L-12 8M0 0L12 8","M-7 -6L-14 0L-7 6M7 -6L14 0L7 6M-3 10L3 -10","M-12 10V-1H-7V10ZM-2 10V-11H3V10ZM8 10V-5H13V10Z","M-11 -7L-4 0L-11 7M1 7H11","M0 -12L10 -8V0Q10 7 0 12Q-10 7 -10 0V-8ZM-4 0L0 4L5 -3"];function W0(){let n=document.querySelector("#skills");n.innerHTML=`
    <svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>${hw}</defs></svg>
    <div class="skill-index">
      <h2><span>Technical</span> <em>Skills</em></h2>
      <div class="skill-tabs" role="group" aria-label="Skill categories"></div>
    </div>
    <div class="workbench"><div class="bench-tools"><button class="reverse" aria-pressed="false">Flip all</button><button class="shuffle">\u21C4 Shuffle</button><button class="layout" aria-pressed="true">Auto layout</button><button class="collect" title="Gather and redeal the cards">Clean up</button></div><ul class="skill-deck" aria-live="polite"></ul></div>`;let t=n.querySelector(".skill-tabs"),e=n.querySelector(".skill-deck"),i=Array.from({length:52},(I,D)=>["A23456789TJQK"[D%13].replace("T","10"),"\u2663\u2666\u2660\u2665"[D%4]]),r=()=>document.documentElement.classList.contains("still"),s=!1,o=0,a=!1;function l(I){let D=Array.from(e.children),U=e.getBoundingClientRect(),B=D.map(Y=>Y.getBoundingClientRect());return D.map((Y,H)=>{let rt=B[H],ut=U.left+U.width/2-rt.left-rt.width/2,it=U.top-rt.top+rt.height*.13,gt=(H/(D.length-1)-.5)*24,wt="translate("+ut+"px,"+it+"px) rotate("+gt+"deg) scale(.84)",q="translate(0,0) rotate(0deg) scale(1)",St=I?[{transform:q},{transform:"translateY(-7px) rotate("+-gt*.25+"deg) scale(1.025)",offset:.23},{transform:wt}]:[{transform:wt},{transform:"translate(0,-5px) rotate("+-gt*.15+"deg) scale(1.035)",offset:.76},{transform:q}];return Y.animate(St,{duration:I?380:550,delay:I?(D.length-1-H)*9:H*22,fill:I?"forwards":"backwards",easing:I?"cubic-bezier(.42,0,.24,1)":"cubic-bezier(.16,.69,.25,1)"})})}function c(){s&&!r()&&l(!1)}async function h(I){if(o=I,w(),Array.from(t.children).forEach((D,U)=>D.setAttribute("aria-pressed",U===I)),!a){if(s&&!r()){a=!0,e.setAttribute("aria-busy","true"),e.getAnimations({subtree:!0}).forEach(U=>U.cancel());let D=l(!0);await Promise.allSettled(D.map(U=>U.finished)),a=!1}x(o),e.removeAttribute("aria-busy")}}let u=new IntersectionObserver(I=>{for(let D of I)D.isIntersecting&&(s||(s=!0,!r()&&v.getAttribute("aria-pressed")==="true"&&(T(),v.setAttribute("aria-pressed","true"))),!(D.intersectionRect.height<Math.min(210,D.boundingClientRect.height*.3))&&(u.disconnect(),!r()&&!_&&!a&&v.getAttribute("aria-pressed")==="true"&&S()))},{threshold:[0,.08,.15,.22,.3,.4,.5]});u.observe(e);let f=n.querySelector(".reverse");function d(I,D,U=0){I.querySelector(".flip-skill").setAttribute("aria-pressed",D),r()||I.animate([{transform:"rotateY(-85deg)"},{transform:"rotateY(8deg)",offset:.7},{transform:"none"}],{duration:440,delay:U,easing:"ease-out"})}f.onclick=()=>{if(a)return;let I=f.getAttribute("aria-pressed")!=="true";f.setAttribute("aria-pressed",I),Array.from(e.children).forEach((D,U)=>d(D,I,U*18))},window.addEventListener("motionchange",()=>{r()&&e.getAnimations({subtree:!0}).forEach(I=>I.cancel())});function x(I){let[D,U]=H0[I];Array.from(t.children).forEach((Y,H)=>Y.setAttribute("aria-pressed",H===I));let B=i.slice();e.setAttribute("aria-label",D),f.setAttribute("aria-pressed","false"),e.replaceChildren();for(let[Y,H]of U.split("|").entries()){let[[rt,ut]]=B.splice(Math.floor(Math.random()*B.length),1),it=document.createElement("li");it.className="\u2666\u2665".includes(ut)?"emerald":"silver",H.length>18&&it.classList.add("long-label"),it.innerHTML=`<i aria-hidden="true" class="bottom-pip">${rt} ${ut}</i><i aria-hidden="true">${rt} ${ut}</i>
        <b aria-hidden="true"><svg viewBox="-50 -50 100 100" fill="none" stroke="currentColor" stroke-width=".66"><use href="#rosette-${"\u2663\u2666\u2660\u2665".indexOf(ut)}"/><path d="${uw[I]}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></b>
        <span>${H}</span><button class="flip-skill" aria-pressed="false" aria-label="${H} \xB7 ${G0[I][Y]}"><strong>${G0[I][Y]}</strong></button>`;let gt=it.querySelector(".flip-skill");it.onclick=wt=>{g&&wt.detail||a||(d(it,gt.getAttribute("aria-pressed")!=="true"),f.setAttribute("aria-pressed",!e.querySelector(".flip-skill[aria-pressed=false]")))},e.append(it)}c()}H0.forEach(([I,D],U)=>{let B=document.createElement("button"),Y=["I","II","III","IV","V","VI","VII"][U];B.innerHTML='<i aria-hidden="true">'+Y+"</i><span>"+I+"</span><small>"+String(D.split("|").length).padStart(2,"0")+"</small>",B.onclick=()=>h(U),t.append(B)});let v=n.querySelector(".layout"),m=n.querySelector(".shuffle"),p=new Map,_,y=1,g=!1;function b(I,D,U,B){I.style.translate=D+"px "+U+"px",I.style.rotate=B+"deg",I.pose=[D,U,B]}function E(I,D,U,B){p.get(I)?.stop();let[Y,H,rt]=I.pose||[0,0,0];p.set(I,zr(0,1,{type:"spring",stiffness:135,damping:18,onUpdate:ut=>b(I,Y+(D-Y)*ut,H+(U-H)*ut,rt+(B-rt)*ut)}))}function w(){R(),_=null,p.forEach(I=>I.stop()),p.clear();for(let I of e.children)b(I,0,0,0),I.style.zIndex="",I.classList.remove("held");v.setAttribute("aria-pressed","true")}function T(){if(!(r()||a)){R(),v.setAttribute("aria-pressed","false");for(let I of e.children){let[D,U]=[I.offsetWidth,I.offsetHeight].map(B=>B*(Math.random()-.5)*.55);E(I,Math.min(e.clientWidth-I.offsetLeft-I.offsetWidth,Math.max(-I.offsetLeft,D)),U,Math.random()*36-18)}}}function S(){v.setAttribute("aria-pressed","true");for(let I of e.children)I.style.zIndex="",E(I,0,0,0)}let M=n.querySelector(".collect"),L=[];function R(){for(let I of L)I.cancel();L=[]}M.onclick=()=>{if(a||r())return;R();let I=M.getBoundingClientRect(),D=[...e.children],U=D.map(Y=>Y.getBoundingClientRect());w();let B=e.getBoundingClientRect();L=D.map((Y,H)=>{let rt=U[H],ut=I.left+I.width/2-rt.left-rt.width/2,it=I.top+I.height/2-rt.top-rt.height/2,gt=I.top+I.height/2-(B.top+Y.offsetTop+Y.offsetHeight/2),wt=I.left+I.width/2-(B.left+Y.offsetLeft+Y.offsetWidth/2),q="translate("+wt+"px,"+gt+"px) scale(.08) rotate(170deg)";return Y.animate([{transform:"translate("+(wt-ut)+"px,"+(gt-it)+"px)"},{transform:q,opacity:0,offset:.37},{transform:q,opacity:0,offset:.56},{transform:"none",opacity:1}],{delay:H*11,duration:900,easing:"cubic-bezier(.45,.04,.22,1)",fill:"backwards"})})},m.onclick=T,v.onclick=()=>v.getAttribute("aria-pressed")==="true"?T():S(),e.onpointerdown=I=>{let D=I.target.closest("li");if(g=!1,!D||r()||a||!I.isPrimary||I.button!==0)return;R();let[U,B]=D.pose||[0,0];p.get(D)?.stop(),_={card:D,id:I.pointerId,left:I.clientX-U,top:I.clientY-B,start:I.clientX,originY:I.clientY},D.setPointerCapture(I.pointerId),D.classList.add("held"),D.style.zIndex=++y},e.onpointermove=I=>{if(!_||_.id!==I.pointerId)return;let{card:D,left:U,top:B,start:Y}=_;Math.hypot(I.clientX-Y,I.clientY-_.originY)>5&&(g=!0);let H=Math.min(e.clientWidth-D.offsetLeft-D.offsetWidth,Math.max(-D.offsetLeft,I.clientX-U)),rt=Math.min(e.clientHeight-D.offsetTop-D.offsetHeight,Math.max(-D.offsetTop,I.clientY-B));b(D,H,rt,Math.max(-14,Math.min(14,(I.clientX-Y)/6)))},e.onlostpointercapture=I=>{if(!_||_.id!==I.pointerId)return;let{card:D}=_;_=null,D.classList.remove("held"),v.getAttribute("aria-pressed")==="true"&&(D.style.zIndex="",E(D,0,0,0))},window.addEventListener("motionchange",w),window.addEventListener("resize",w),x(0)}var dw=["Spectrum","Circuit board","Network watch","Oscilloscope","Telemetry"],X0=()=>document.documentElement.classList.contains("still");function q0(){let n=document.querySelector("#lab");n.setAttribute("aria-labelledby","room-heading"),n.innerHTML=`<canvas aria-hidden="true"></canvas>
    <div class="cloak" aria-hidden="true"><img src="assets/cloak.jpg" alt=""></div>
    <div class="vault-title"><h2 id="room-heading">The Code <em>Room</em></h2></div>
    `;let t=n.querySelector("canvas"),e={hover:-1},i=!1,r,s=0;function o(){if(cancelAnimationFrame(s),!(!i||document.hidden||document.querySelector("dialog[open]"))){if(r===void 0){try{r=gw(t,e)}catch(a){console.warn("Code Room fallback",a),r=null}r||n.classList.add("vault-flat")}r&&(r(),X0()||(s=requestAnimationFrame(o)))}}t.addEventListener("webglcontextlost",()=>{r=null,n.classList.add("vault-flat"),o()}),new IntersectionObserver(([a])=>{i=a.isIntersecting,o()}).observe(n),new ResizeObserver(o).observe(n),document.addEventListener("close",o,!0),window.addEventListener("motionchange",o),document.addEventListener("visibilitychange",o)}function fw(n,t){let e=document.createElement("canvas");e.width=480,e.height=600;let i=e.getContext("2d"),r="#66ffcc",s="#a6e7ff",o=i.createLinearGradient(0,0,380,600);o.addColorStop(0,"#113e51"),o.addColorStop(.62,"#061d30"),o.addColorStop(1,"#08434c"),i.fillStyle=o,i.fillRect(0,0,480,600);function a(m,p=s,_=2){i.beginPath();for(let[y,g]of m)i.lineTo(y,g);i.strokeStyle=p,i.lineWidth=_,i.stroke()}function l(m,p,_,y=r){i.fillStyle=y,i.beginPath(),i.arc(m,p,_,0,Math.PI*2),i.fill()}let c=(m,p,_,y)=>{i.beginPath(),i.arc(m,p,_,0,7),i.strokeStyle=y,i.lineWidth=2,i.stroke()};i.fillStyle=r,i.font="17px monospace",i.fillText("0"+(t+1)+"   /   SIMULATION",28,43),i.font="bold 39px sans-serif",i.fillStyle="white",i.fillText(n,27,99);for(let m=0;m<3;m++)l(399+m*19,36,4,m?s:r);for(let m=30;m<=450;m+=30)a([[m,132],[m,492]],"#80eaff25",1);for(let m=132;m<=492;m+=30)a([[30,m],[450,m]],"#80eaff25",1);let h=[];if(t===1){for(let m=0;m<8;m++)for(let p of[-1,1]){let _=242+m*20,y=240+p*88,g=(m-3.5)*22,b=[[y,_],[y+p*24,_],[y+p*70,_+g],[y+p*103,_+g]];h.push(b),a(b,m%2?r:s,3),c(...b[3],6,s)}i.fillStyle="#153746",i.fillRect(152,224,176,176),i.strokeStyle=r,i.strokeRect(152,224,176,176),i.fillStyle="white",i.font="bold 36px monospace",i.fillText("MCU",207,325),l(169,241,5)}if(t===2){for(let m of[45,90,135,177])c(240,312,m,"#7cffe88c");for(let m=0;m<34;m++){let p=m*2.4,_=36+m*4;l(240+Math.cos(p)*_,312+Math.sin(p)*_,m%5?3:6,m%5?s:r)}}i.font="20px monospace",i.fillStyle=s,i.fillText(["20 Hz        \u2022       20 kHz","I/O   /   16 channels","Local nodes    /    34","CH 1  +  CH 2    /    5 ms","6 channels    /    dB"][t],30,553);let u=e.cloneNode(),f=u.getContext("2d"),d=new fr(u);d.colorSpace=Ke,d.generateMipmaps=!1,d.minFilter=an;let x=-1;function v(m,p){if(!(m>=x&&m-x<1/30)){if(x=m,f.drawImage(e,0,0),f.fillStyle=r,t===2){f.save(),f.translate(240,312),f.rotate(m*1.32+p);let _=f.createLinearGradient(0,-105,0,0);_.addColorStop(0,"#16ffb500"),_.addColorStop(1,"#16ffb580"),f.fillStyle=_,f.beginPath(),f.moveTo(0,0),f.arc(0,0,176,-.68,0),f.fill(),f.fillStyle="white",f.fillRect(0,-1,176,3),f.restore()}else if(t===1)h.forEach((_,y)=>{let g=(m*.65+y*.13)%1*3,b=Math.floor(g),E=g-b,w=T=>_[b][T]*(1-E)+_[b+1][T]*E;f.fillRect(w(0)-4,w(1)-4,8,8)});else if(t===3)for(let _ of[1,2]){f.strokeStyle=_===1?r:s,f.lineWidth=4,f.beginPath();for(let y=0;y<=420;y+=2)f.lineTo(30+y,210+(_-1)*180+(56+p*15)*Math.sin(y*.036*_+m*3)*Math.cos(y*.008+m));f.stroke()}else for(let _=0;_<(t?6:42);_++){let y=.5+.27*Math.sin(m*2+_*.45)+.17*Math.cos(m*3+_*.8);f.fillStyle=_%3?r:s,t?f.fillRect(32,151+_*60,y*416,22):f.fillRect(32+_*10,492-y*352,7,y*352)}d.needsUpdate=!0}}return{map:d,draw:v}}function pw(n){let t=n.querySelector("img"),e=()=>{let i=document.createElement("canvas"),r=i.getContext("2d");if(!r||!("filter"in r))return;let s=getComputedStyle(t).clipPath.match(/[.0-9]+%/g);if(!s)return;let o=60,a=n.offsetWidth,l=n.offsetHeight;if(!a||!l)return;i.width=a+2*o,i.height=l+2*o;let c=document.createElement("canvas");c.width=i.width,c.height=i.height;let h=c.getContext("2d");h.translate(t.offsetLeft+o,t.offsetTop+o);for(let u=0;u<s.length;u+=2)h.lineTo(parseFloat(s[u])*t.offsetWidth/100,parseFloat(s[u+1])*t.offsetHeight/100);h.clip(),h.drawImage(t,0,0,t.offsetWidth,t.offsetHeight),r.filter=getComputedStyle(n).filter,r.drawImage(c,0,0),n.style.filter="none",i.style.cssText="position:absolute;left:-60px;top:-60px;max-width:none;pointer-events:none",i.setAttribute("aria-hidden","true"),t.replaceWith(i)};t.naturalWidth?e():t.addEventListener("load",e,{once:!0})}function mw(n){let t={value:0},e=new Jn(2,2),i=(r,s)=>{let o=new cn({uniforms:{uTime:t},transparent:r,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 screenUV;
        void main(){
          screenUV=vec2(uv.x,1.-uv.y);
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:`uniform float uTime; varying vec2 screenUV;
`+s}),a=new Ie(e,o);a.frustumCulled=!1,a.renderOrder=r?100:-100,n.add(a)};return i(!1,`void main(){
    vec2 p=screenUV-vec2(.5,.54);
    float d=dot(p*vec2(1.,1.38),p*vec2(1.,1.38));
    float beam=sin(32.*p.x/(1.26-screenUV.y)+.36*sin(uTime*.6));
    float haze=exp(-14.*d)*(.84+.16*beam*beam);
    vec3 col=vec3(.012,.036,.082)+haze*vec3(.18,.79,.82);
    col+=vec3(.055,.16,.36)*exp(-48.*(p.y-.08)*(p.y-.08));
    gl_FragColor=vec4(col,1.);
  }`),i(!0,`void main(){
    float y=screenUV.y;
    float edge=.51*clamp((length(screenUV-.5)*1.414214-.42)/.51,0.,1.);
    float fade=.83*clamp(max((.16-y)/.16,(y-.79)/.21),0.,1.)
      +.066667*clamp((.12-y)/.11,0.,1.);
    float a=fade+edge*(1.-fade);
    vec3 shade=vec3(6.,18.,26.)*fade+vec3(7.,26.,34.)*edge*(1.-fade);
    gl_FragColor=vec4(shade/(255.*max(a,.0001)),a);
  }`),t}function gw(n,t){let e=n.getContext("webgl2",{alpha:!1,antialias:!1});if(!e)return null;let i=new Wi({canvas:n,context:e,alpha:!1,antialias:!1}),r=new gi,s=mw(r),o=new Ve(41,1,.1,55),a=(it,gt,wt,q,St)=>{let j=new Ie(it,gt);return j.position.set(wt,q,St),r.add(j),j},l=new _n({color:8454130}),c=new Ss({color:1386821}),h=new vi(9551615,4);h.position.set(-2,5,-3);let u=new Uo(6684664,68);u.position.set(2,2,3),r.add(h,u,new yi(14084095,2967639,1.5));let f=dw.map((it,gt)=>{let{map:wt,draw:q}=fw(it,gt),St=new Jn(3.08,3.95,32,1),j=St.attributes.position;for(let Rt=0;Rt<j.count;Rt++){let O=j.getX(Rt)/11;j.setXYZ(Rt,Math.sin(O)*11,j.getY(Rt),11*(1-Math.cos(O)))}let lt=(gt-2)*.327,pt=Math.sin(lt)*11,ht=8.8-Math.cos(lt)*11,nt=new _n({map:wt}),yt=a(St,nt,pt,2.44+Math.abs(lt)*1.16,ht);return yt.rotation.set(.13,-lt,-lt*.46),{panel:yt,x:pt,z:ht,a:lt,draw:q}}),d=new je;a(d,c,0,-.66,1.95).scale.set(2.98,1.3,2.6),a(d,l,0,-.07,3.26).scale.set(2.96,.021,.02);let v=new qe;r.add(v);for(let it=0;it<4;it++){let gt=2.1+it*.38,wt=new Ie(new gr(gt,gt+(it%2?.014:.045),96,1,it*2,5.3),l);wt.rotation.x=-Math.PI/2,v.add(wt)}v.position.set(0,-.32,1.45);let m=new Ln(d,c,36),p=new Ln(d,l,144),_=new de;for(let it=0;it<36;it++){let gt=(it%2?1:-1)*(2.64+Math.floor(it/2)%6*1.18),wt=-1.63+.38*Math.cos(it*2.6),q=3.6-1.8*Math.floor(it/12);m.setMatrixAt(it,_.makeScale(1,2.4,1.44).setPosition(gt,wt,q));for(let St=0;St<4;St++)p.setMatrixAt(it*4+St,_.makeScale(St===0?.58:.075,.024,.03).setPosition(gt+(St===0?0:.36),wt+1-St*.16,q+.72))}let y=new Ln(d,new Ss,28);for(let it=0;it<y.count;it++)y.setColorAt(it,new ee(it%4===0?12517375:3501713));r.add(m,p,y);let g=new Oe,b=new be,E=Array.from({length:1800},(it,gt)=>Math.random()*[23,9,7][gt%3]-[11.5,2,4][gt%3]);b.setAttribute("position",new he(E,3));let w=new dr(b,new gs({size:.023,transparent:!0,opacity:.8,color:13492479}));r.add(w);let T=n.parentElement.querySelector(".cloak");pw(T);let S=new k,M=new k,L,R=0,I=0,D=0,U=0,B=0,Y=0,H=0,rt=new Bo;function ut(it){let gt=n.getBoundingClientRect();R=(it.clientX-gt.left)/gt.width-.5,I=(it.clientY-gt.top)/gt.height-.5,rt.setFromCamera(new At(R*2,-I*2),o);let wt=rt.intersectObjects(f.map(q=>q.panel),!1)[0];return wt?f.findIndex(q=>q.panel===wt.object):-1}return n.onpointerdown=n.onpointermove=it=>{t.hover=ut(it)},n.onpointerleave=()=>{R=I=0,t.hover=-1},()=>{if(D!==n.clientWidth||U!==n.clientHeight){if(D=n.clientWidth,U=n.clientHeight,!D||!U)return;i.setPixelRatio(Math.max(1,Math.min(devicePixelRatio,2,Math.sqrt(32e5/(D*U))))),i.setSize(D,U,!1),o.aspect=D/U,o.fov=41+Math.max(0,1-o.aspect)*45,o.updateProjectionMatrix()}let it=performance.now(),gt=X0(),wt=Math.min(.05,(it-Y)/1e3);gt||(B+=wt),s.value=B;let q=gt||!Y?1:1-Math.exp(-wt*7);Y=it;let St=gt?.5:Xo.clamp((innerHeight-n.getBoundingClientRect().top)/(innerHeight+U),0,1);H+=((gt?0:Math.sin(B*.36)*.22)-H)*q,o.position.x+=((gt?0:R*.95)+H*1.5-o.position.x)*q,o.position.y+=((gt?0:I*.42)+1.08-o.position.y)*q,o.position.z=12.55-St*4.1-H*.25,o.lookAt(H*1.25,1.82,0),f.forEach(({panel:pt,x:ht,z:nt,a:yt,draw:Rt},O)=>{let et=t.hover===O,st=et&&!gt?1:0;pt.position.x+=(ht*(1-st*.055)-pt.position.x)*q,pt.position.z+=(nt+st*.7-pt.position.z)*q,pt.position.y+=(2.44+Math.abs(yt)*1.16+Math.sin(B*.72+O)*.105+st*.26-pt.position.y)*q,pt.rotation.z+=(-yt*.37+st*R*.22-pt.rotation.z)*q,pt.rotation.y+=(-yt+st*R*.4-pt.rotation.y)*q,pt.rotation.x+=(.13-st*(.12+I*.36)-pt.rotation.x)*q;let ot=et?1.5:1.08;pt.material.color.setScalar(pt.material.color.r+(ot-pt.material.color.r)*q),Rt(B,st)});for(let pt=0;pt<y.count;pt++)g.position.set((pt%2?1:-1)*(2.3+pt*.24),(B*.32+pt*1.43)%6-1,1+2*Math.sin(pt*7)),g.rotation.set(pt+B*.26,B*.52+pt,pt*.4),g.scale.setScalar(.055+pt%5*.034),g.updateMatrix(),y.setMatrixAt(pt,g.matrix);y.instanceMatrix.needsUpdate=!0,v.rotation.y=B*.28,w.rotation.y=B*.034,w.position.y=Math.sin(B*.5)*.45,i.render(r,o),S.set(0,.01,1.95).project(o),M.set(0,2.12,1.95).project(o);let j=(M.y-S.y)*U/974,lt="translate3d("+(S.x+1)*D/2+"px,"+(1-S.y)*U/2+"px,0) translate(-50%,-100%) scale("+j+")";L!==lt&&(T.style.transform=lt,L=lt)}}var Li=n=>document.querySelector(n),Zs=document.documentElement,ef=matchMedia("(prefers-reduced-motion: reduce)"),Y0=()=>Zs.classList.contains("still"),Fh=Li("#theme");function $0(n){Zs.classList.toggle("light",n),Fh.setAttribute("aria-pressed",String(n)),Fh.title=n?"Switch to dark mode":"Switch to light mode",Li('meta[name="theme-color"]').content=n?"#f8f4e9":"#020504",window.dispatchEvent(new Event("themechange"))}$0(Zs.classList.contains("light"));var Pa,Nh=Zs.classList.contains("light");function xw(){Nh=!Nh;let n=Nh,t=()=>{if(n===Nh){$0(n);try{localStorage.setItem("portfolio-theme",n?"light":"dark")}catch{}}};if(Pa?.skipTransition(),Y0()||!document.startViewTransition||!CSS.supports("clip-path",'path(evenodd,"M0 0H1V1Z")')||!("pseudoElement"in KeyframeEffect.prototype))return t();let e=document.startViewTransition(t);Pa=e,df(Zs,Fh,e),e.finished.finally(()=>{Pa===e&&(Pa=null)})}Fh.addEventListener("click",xw);window.addEventListener("motionchange",()=>{Y0()&&Pa?.skipTransition()});function Z0(n){Zs.classList.toggle("still",n),window.dispatchEvent(new Event("motionchange"))}Z0(ef.matches);ef.onchange=()=>Z0(ef.matches);of();af();P0();W0();I0(Li(".reel"));Em();wm();Hm();O0();q0();var Uh=Li(".hamb"),nf=Li("#mainnav");function rf(n){Uh.setAttribute("aria-expanded",String(n)),nf.classList.toggle("open",n)}Uh.onclick=()=>rf(!nf.classList.contains("open"));document.addEventListener("click",n=>{!Uh.contains(n.target)&&!n.target.closest(".history button")&&rf(!1)});window.addEventListener("keydown",n=>{n.key==="Escape"&&nf.classList.contains("open")&&(rf(!1),Uh.focus())});var yw=U0(Li("#trick"),{base:{scale:1472/1100,x:-33.82,y:-125.7},portrait:{scale:1.2,x:-7,y:0}});window.addEventListener("pagehide",n=>{n.persisted||yw()});var vw=V0(),sf=Li("#return");new IntersectionObserver(([n])=>sf.classList.toggle("over-archive",n.isIntersecting)).observe(Li("#archive"));sf.onclick=()=>{location.hash==="#home"?Li("#home").scrollIntoView():location.hash="home"};function Da(){let n=document.documentElement.scrollHeight-innerHeight,t=n>0?Math.min(1,Math.max(0,scrollY/n)):0;vw(t),sf.classList.toggle("shown",t>.1&&t<.985)}window.addEventListener("scroll",Da,{passive:!0});window.addEventListener("resize",Da);window.addEventListener("motionchange",Da);new ResizeObserver(Da).observe(document.body);Da();L0();R0();z0();zm();Am();hf();location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
