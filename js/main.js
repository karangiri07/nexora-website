// Add real business details here. endpoint = form service URL; whatsapp = digits with country code.
var NEXORA_CONTACT={endpoint:"",email:"",whatsapp:"918767911758"};
(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,hd=$('#hd');
/* text mask reveal */
function sp(n,g,k){$$(':scope',n);[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(!t.trim()){f.appendChild(document.createTextNode(t));return}var w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');var s=document.createElement('span');s.textContent=t;if(g)s.className='g';s.style.setProperty('--d',k.n++);w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1)sp(c,g||c.classList.contains('g'),k)})}
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
$$('.rv').forEach(function(h){h.setAttribute('aria-label',h.textContent);sp(h,false,{n:0});if(h.hasAttribute('data-now'))setTimeout(function(){h.classList.add('in')},150);else io.observe(h)});
$$('.pj').forEach(function(p){io.observe(p)});
/* nav */
function tg(o){hd.classList.toggle('mo',o);$('#bg').setAttribute('aria-expanded',o);$('#bg').setAttribute('aria-label',o?'Close menu':'Open menu');$('#menu').classList.toggle('o',o);$('#menu').setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''}
$('#bg').onclick=function(){tg($('#bg').getAttribute('aria-expanded')!=='true')};$$('#menu a').forEach(function(a){a.onclick=function(){tg(false)}});
function mg(o){hd.classList.toggle('mg',o);$('#sb').setAttribute('aria-expanded',o)}
$('#sb').onclick=function(){mg(!hd.classList.contains('mg'))};$('#sb').onmouseenter=function(){mg(true)};hd.onmouseleave=function(){mg(false)};
matchMedia('(min-width:981px)').addEventListener('change',function(e){if(e.matches)tg(false);else mg(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'){tg(false);mg(false)}});
function tab(i){$$('.tab').forEach(function(t,j){t.setAttribute('aria-selected',i===j)});$$('.pn').forEach(function(p,j){p.classList.toggle('on',i===j)})}
$$('.tab').forEach(function(t,i){t.onclick=function(){tab(i)}});
$$('#mega a').forEach(function(a){a.onclick=function(){tab(+a.dataset.t);mg(false)}});
$$('[data-s]').forEach(function(a){a.onclick=function(){$('#sv').value=a.dataset.s}});
$$('.ip').forEach(function(p){p.setAttribute('aria-expanded','false');p.onclick=function(){var o=p.classList.contains('on');$$('.ip').forEach(function(x){x.classList.remove('on')});if(!o)p.classList.add('on');$$('.ip').forEach(function(x){x.setAttribute('aria-expanded',x.classList.contains('on'))})}});
var ids=['home','services','work','about','insights'],links=$$('#nv>a,#nv>button');
var so=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){var m={home:0,belief:0,capabilities:1,services:1,industries:1,work:2,about:3,founder:3,philosophy:3,process:3,tech:3,why:3,insights:4}[e.target.id];links.forEach(function(l,j){l.classList.toggle('a',j===m)})}})},{rootMargin:'-45% 0px -50% 0px'});
$$('main>section').forEach(function(s){so.observe(s)});
/* scroll: progress, horizontal story, timeline, parallax orb */
var hs=$('#work'),tr=$('#tr'),st=$('#st'),sps=$$('.sp'),mq=matchMedia('(min-width:901px) and (min-height:640px) and (prefers-reduced-motion:no-preference)'),orb=$('#orb'),tk=false;
function onS(){tk=false;var h=document.documentElement,y=scrollY;hd.classList.toggle('s',y>30);$('#pg').style.transform='scaleX('+(y/(h.scrollHeight-innerHeight||1))+')';
if(mq.matches){var r=hs.getBoundingClientRect(),mx=hs.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/(mx||1)));tr.style.transform='translateX('+(-p*Math.max(0,tr.scrollWidth-innerWidth))+'px)';hs.style.setProperty('--hp',p)}else{tr.style.transform='';hs.style.removeProperty('--hp')}
var b=st.getBoundingClientRect(),q=Math.min(1,Math.max(0,(innerHeight*.7-b.top)/b.height));st.style.setProperty('--pr',q);sps.forEach(function(s,i){s.classList.toggle('on',q>=(i/sps.length)+.02)});
if(!rm){var o=orb.getBoundingClientRect();orb.style.transform='translateY('+((o.top-innerHeight/2)*-.08)+'px)'}}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});function sizeHs(){hs.style.height=mq.matches?Math.max(0,tr.scrollWidth-innerWidth)+innerHeight+'px':''}
function fit(){sizeHs();onS()}addEventListener('resize',fit);addEventListener('load',fit);fit();
/* magnetic buttons */
if(matchMedia('(pointer:fine)').matches&&!rm)$$('.btn.f').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.15)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
/* form */
var fm=$('#fm');fm.onsubmit=function(e){e.preventDefault();var bad=false,body=[];
$$('input,select,textarea',fm).forEach(function(f){var er=f.parentNode.querySelector('.er'),m='';if(f.required&&!f.value.trim())m='Please fill in this field.';else if(f.type==='email'&&f.value&&!/^\S+@\S+\.\S+$/.test(f.value))m='Enter a valid email like name@company.com.';f.setAttribute('aria-invalid',!!m);er.textContent=m;if(m&&!bad){bad=true;f.focus()}body.push(f.name+': '+f.value)});
if(bad)return;
var C=NEXORA_CONTACT,ok=$('#ok'),btn=$('#sub'),txt=body.filter(function(l){return !/^website_url/.test(l)}).join('\n');
function say(t,err){ok.textContent=t;ok.classList.add('on');ok.classList.toggle('bad',!!err)}
if($('#hp').value)return say('Your enquiry could not be sent.',1);
if(C.endpoint){btn.disabled=true;say('Sending…');var ac=new AbortController(),to=setTimeout(function(){ac.abort()},15000);
fetch(C.endpoint,{method:'POST',headers:{Accept:'application/json'},body:new FormData($('#fm')),signal:ac.signal}).then(function(r){if(!r.ok)throw 0;$('#fm').reset();say('Thanks. Your enquiry was sent.')}).catch(function(){say('Sorry, we could not confirm your enquiry was sent. Please try again.',1)}).then(function(){clearTimeout(to);btn.disabled=false})}
else if(C.email){say('Your email app should open. Nothing is sent until you press Send there.');location.href='mailto:'+C.email+'?subject=NEXORA%20enquiry&body='+encodeURIComponent(txt)}
else if(C.whatsapp){say('WhatsApp should open. Nothing is sent until you press Send there.');window.open('https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(txt),'_blank','noopener')}
else say('Online enquiries are not set up yet, so nothing was sent.',1)};
/* 3D */
var box=$('#stage');
try{
var R=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:2));box.appendChild(R.domElement);
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(38,1,.1,100);C.position.set(0,2.2,10.5);
var G=new THREE.Group();G.rotation.z=-.32;G.rotation.x=.25;S.add(G);
var cv=document.createElement('canvas');cv.width=1024;cv.height=512;var x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,512);['#1a1033','#3b2380','#7c4ddb','#2a1860','#A78BFA','#3b2380','#150c2b'].forEach(function(c,i,a){gr.addColorStop(i/(a.length-1),c)});x.fillStyle=gr;x.fillRect(0,0,1024,512);
for(var i=0;i<260;i++){x.fillStyle='rgba('+(i%2?'200,180,255':'20,10,50')+','+Math.random()*.08+')';x.beginPath();x.ellipse(Math.random()*1024,Math.random()*512,40+Math.random()*160,2+Math.random()*10,0,0,7);x.fill()}
var pl=new THREE.Mesh(new THREE.SphereGeometry(2,64,64),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv),roughness:.85,metalness:.05}));G.add(pl);
G.add(new THREE.Mesh(new THREE.SphereGeometry(2.24,64,64),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false,vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;void main(){float i=pow(.72-dot(n,vec3(0,0,1.)),3.);gl_FragColor=vec4(.6,.45,.97,1.)*i;}'})));
var belts=[];[[3.4,1.1,1400,0xb9a6e8,.001],[4.8,.7,700,0xA78BFA,-.0006]].forEach(function(b){var N=innerWidth<700?Math.round(b[2]*.55):b[2],m=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:b[3],roughness:.9,flatShading:true}),N),d=new THREE.Object3D();
for(var j=0;j<N;j++){var a=Math.random()*6.283,r=b[0]+Math.pow(Math.random(),1.5)*b[1],s=.012+Math.pow(Math.random(),4)*.07;d.position.set(Math.cos(a)*r,(Math.random()-.5)*.14,Math.sin(a)*r);d.rotation.set(Math.random()*6,Math.random()*6,0);d.scale.set(s,s*(.6+Math.random()*.6),s);d.updateMatrix();m.setMatrixAt(j,d.matrix)}G.add(m);belts.push([m,b[4]])});
var sp2=new Float32Array(900);for(var k=0;k<900;k++)sp2[k]=(Math.random()-.5)*40;var sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp2,3));var pts=new THREE.Points(sg,new THREE.PointsMaterial({size:.04,color:0xC4B5FD,transparent:true,opacity:.7}));S.add(pts);
S.add(new THREE.AmbientLight(0x4a3a80,.6));var L=new THREE.DirectionalLight(0xffffff,2.4);L.position.set(-6,3,5);S.add(L);var P=new THREE.PointLight(0x8B5CF6,3,14);P.position.set(4,-1,3);S.add(P);
function rs(){var w=box.clientWidth;R.setSize(w,w,false);C.aspect=1;C.updateProjectionMatrix()}rs();addEventListener('resize',rs);
var dr=false,px=0,py=0,ty=0,mx=0,my=0,vis=true,t0=performance.now();
box.addEventListener('pointerdown',function(e){dr=true;px=e.clientX;py=e.clientY;box.style.cursor='grabbing'});addEventListener('pointerup',function(){dr=false;box.style.cursor='grab'});
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(dr){G.rotation.y+=(e.clientX-px)*.006;ty=Math.max(-.5,Math.min(.5,ty+(e.clientY-py)*.003));px=e.clientX;py=e.clientY}});
new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(box);
(function loop(){requestAnimationFrame(loop);if(!vis)return;var e=Math.min(1,(performance.now()-t0)/2600),z=10.5+(1-e*(2-e))*5;
if(!rm){pl.rotation.y+=.0018;belts.forEach(function(b){b[0].rotation.y+=b[1]});pts.rotation.y+=.0002;if(!dr)G.rotation.y+=.0006}
G.rotation.x+=(.25+ty-G.rotation.x)*.05;C.position.x+=(mx*1.4-C.position.x)*.03;C.position.y+=(2.2-my*1.2-C.position.y)*.03;C.position.z=z;C.lookAt(0,0,0);R.render(S,C)})();
}catch(er){box.style.background='radial-gradient(circle,#7c4ddb 0,#3b2380 28%,transparent 29%)'}
})();

/* team carousel */
(function(){var t=document.getElementById('mems');if(!t)return;var s=[].slice.call(t.children),n=t.parentNode.querySelector('.mnav'),p=n.firstElementChild,x=n.lastElementChild,d=[].slice.call(n.querySelectorAll('.dots button')),i=0;
function pos(k){return Math.min(s[k].offsetLeft-s[0].offsetLeft,t.scrollWidth-t.clientWidth)}
function mark(){i=0;s.forEach(function(e,k){if(Math.abs(pos(k)-t.scrollLeft)<Math.abs(pos(i)-t.scrollLeft))i=k});d.forEach(function(e,k){e.setAttribute('aria-current',k===i)});p.disabled=i===0;x.disabled=i===s.length-1}
function go(k){t.scrollTo({left:pos(Math.max(0,Math.min(k,s.length-1))),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
p.onclick=function(){go(i-1)};x.onclick=function(){go(i+1)};d.forEach(function(e,k){e.onclick=function(){go(k)}});
t.addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark()})();

/* project details dialog */
(function(){var dg=document.getElementById('pd');if(!dg)return;[].forEach.call(document.querySelectorAll('.pj'),function(c){var b=document.createElement('button');b.type='button';b.className='btn pdb';b.textContent='Project details';c.querySelector('.pl').appendChild(b);
b.onclick=function(){var out=dg.querySelector('div');out.textContent='';['.im img','.meta','h3','.pb p'].forEach(function(q){var e=c.querySelector(q);if(e)out.appendChild(e.cloneNode(true))});var f=c.getAttribute('data-f');if(f){var u=document.createElement('ul');f.split('|').forEach(function(t){var l=document.createElement('li');l.textContent=t;u.appendChild(l)});out.appendChild(u)}dg.showModal()}})})();
