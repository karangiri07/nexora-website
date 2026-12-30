// api = base URL of the SOFTLANCE backend on Render, no trailing slash (e.g. https://your-api.onrender.com).
// While api is empty the form falls back to a plain WhatsApp chat with the enquiry pre-filled.
var SOFTLANCE_CONTACT={api:"https://nexora-api-6tf4.onrender.com",whatsapp:"918767911758"};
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
$$('#mega a').forEach(function(a){a.onclick=function(e){mg(false);var c=$('#svc'+a.dataset.t);if(c){e.preventDefault();c.scrollIntoView({behavior:rm?'auto':'smooth',block:'nearest',inline:'center'});c.classList.add('hl');setTimeout(function(){c.classList.remove('hl')},1600)}}});
$$('.sc').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
/* soft cursor light (desktop mouse only) */
if(matchMedia('(pointer:fine)').matches&&!rm){var cg=document.createElement('div');cg.id='cg';document.body.appendChild(cg);var cx=0,cy=0,cq=false;addEventListener('pointermove',function(e){cx=e.clientX;cy=e.clientY;cg.classList.add('on');if(!cq){cq=true;requestAnimationFrame(function(){cq=false;cg.style.transform='translate3d('+cx+'px,'+cy+'px,0)'})}},{passive:true});document.addEventListener('pointerleave',function(){cg.classList.remove('on')})}
/* preloader */
(function(){var p=$('#pre');if(!p)return;var t0=performance.now();function go(){setTimeout(function(){p.classList.add('out');setTimeout(function(){p.remove()},700)},Math.max(0,650-(performance.now()-t0)))}if(document.readyState==='complete')go();else addEventListener('load',go)})();
$$('[data-s]').forEach(function(a){a.onclick=function(){$('#sv').value=a.dataset.s}});
/* industries: expand, reveal */
(function(){var box=document.getElementById('ind');if(!box)return;var cards=[].slice.call(box.children),still=matchMedia('(prefers-reduced-motion:reduce)');
cards.forEach(function(c){var b=c.querySelector('button');b.addEventListener('click',function(){var was=c.classList.contains('on'),old=cards.map(function(x){return x.getBoundingClientRect()});
cards.forEach(function(x){x.classList.remove('on');x.querySelector('button').setAttribute('aria-expanded','false')});if(!was){c.classList.add('on');b.setAttribute('aria-expanded','true')}else b.blur();
if(still.matches||innerWidth>980||!c.animate)return;
cards.forEach(function(x,i){var r=x.getBoundingClientRect(),dx=old[i].left-r.left,dy=old[i].top-r.top;if(x!==c&&(dx||dy))x.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],{duration:400,easing:'ease'})});
if(!was)setTimeout(function(){c.scrollIntoView({behavior:'smooth',block:'nearest'})},460)})});
if('IntersectionObserver' in window){box.classList.add('rvx');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}})},{threshold:.15});cards.forEach(function(c){io.observe(c)})}})();
var ids=['home','services','work','about'],links=$$('#nv>a,#nv>button');
var so=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){var m={home:0,belief:0,capabilities:1,services:1,industries:1,work:2,about:3,founder:3,philosophy:3,process:3,tech:3,why:3,stats:0}[e.target.id];links.forEach(function(l,j){l.classList.toggle('a',j===m)})}})},{rootMargin:'-45% 0px -50% 0px'});
$$('main>section').forEach(function(s){so.observe(s)});
/* scroll: progress, horizontal story, timeline, parallax orb */
var hs=$('#work'),tr=$('#tr'),st=$('#st'),sps=$$('.sp'),mq=matchMedia('not all'),orb=$('#orb'),tk=false;
function onS(){tk=false;var h=document.documentElement,y=scrollY;hd.classList.toggle('s',y>30);$('#pg').style.transform='scaleX('+(y/(h.scrollHeight-innerHeight||1))+')';
if(mq.matches){var r=hs.getBoundingClientRect(),mx=hs.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/(mx||1)));tr.style.transform='translateX('+(-p*Math.max(0,tr.scrollWidth-innerWidth))+'px)';hs.style.setProperty('--hp',p)}else{tr.style.transform='';hs.style.removeProperty('--hp')}
var b=st.getBoundingClientRect(),q=Math.min(1,Math.max(0,(innerHeight*.7-b.top)/b.height));st.style.setProperty('--pr',q);sps.forEach(function(s,i){s.classList.toggle('on',q>=(i/sps.length)+.02)});
if(!rm){var o=orb.getBoundingClientRect();orb.style.transform='translateY('+((o.top-innerHeight/2)*-.08)+'px)'}}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});function sizeHs(){hs.style.height=mq.matches?Math.max(0,tr.scrollWidth-innerWidth)+innerHeight+'px':''}
function fit(){sizeHs();onS()}addEventListener('resize',fit);addEventListener('load',fit);fit();
/* magnetic buttons */
if(matchMedia('(pointer:fine)').matches&&!rm)$$('.btn.f').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.15)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
/* form: validates, saves through the backend, then opens a pre-filled WhatsApp chat */
var fm=$('#fm'),ok=$('#ok'),btn=$('#sub'),busy=false,sent=false,lbl=btn.textContent;
var MAP={name:'n',business_name:'b',email:'e',phone:'ph',service:'sv',budget:'bu',project_description:'d'};
function say(t,err,link){ok.textContent=t;ok.classList.add('on');ok.classList.toggle('bad',!!err);
if(link){ok.appendChild(document.createTextNode(' '));var a=document.createElement('a');a.href=link.href;a.target='_blank';a.rel='noopener';a.textContent=link.text;ok.appendChild(a)}}
function setErr(f,m){var er=f.parentNode.querySelector('.er');f.setAttribute('aria-invalid',!!m);if(er)er.textContent=m||''}
function check(f){var v=f.value.trim(),m='';
if(f.required&&!v)m='Please fill in this field.';
else if(f.id==='n'&&v.length<2)m='Enter your full name.';
else if(f.id==='e'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m='Enter a valid email like name@company.com.';
else if(f.id==='ph'&&v&&(!/^\+?[0-9(][0-9 ()\-.]{5,23}$/.test(v)||v.replace(/\D/g,'').length<7||v.replace(/\D/g,'').length>15))m='Enter a valid phone number, for example +91 98765 43210.';
else if(f.id==='d'&&v&&v.length<10)m='Please describe your project in at least 10 characters.';
else if(f.id==='d'&&v.length>2000)m='Please keep the description under 2000 characters.';
setErr(f,m);return m}
function waLink(u){return typeof u==='string'&&u.indexOf('https://wa.me/')===0?u:''}
function reset(){busy=false;btn.disabled=false;btn.textContent=lbl}
fm.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')==='true')check(e.target);if(sent){sent=false;reset()}});
fm.onsubmit=function(e){e.preventDefault();if(busy||sent)return;
var bad=null;$$('#n,#b,#e,#ph,#sv,#bu,#d',fm).forEach(function(f){if(check(f)&&!bad)bad=f});
if(bad){bad.focus();return say('Please fix the highlighted fields.',1)}
if($('#hp').value)return say('Your enquiry could not be sent.',1);
var C=SOFTLANCE_CONTACT,v=function(id){return $(id).value.trim()},
data={name:v('#n'),business_name:v('#b')||null,email:v('#e'),phone:v('#ph')||null,service:v('#sv'),budget:v('#bu')||null,project_description:v('#d'),website_url:$('#hp').value};
if(!C.api){ /* backend not connected yet: nothing is saved, the visitor sends the message themselves */
var t='Hello SOFTLANCE Team!\n\nName: '+data.name+'\nBusiness: '+(data.business_name||'-')+'\nEmail: '+data.email+'\nPhone: '+(data.phone||'-')+'\nService: '+data.service+'\nBudget: '+(data.budget||'-')+'\n\n'+data.project_description;
return say('WhatsApp should open. Nothing is sent until you press Send there.',0,{href:'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t),text:'Open WhatsApp'}),window.open('https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t),'_blank','noopener')}
busy=true;btn.disabled=true;btn.textContent='Sending…';say('Saving your enquiry…');
var ac=new AbortController(),slow=setTimeout(function(){say('Waking up our server, this can take up to a minute…')},6000),to=setTimeout(function(){ac.abort()},60000);
function fail(m){say(m,1,{href:'https://wa.me/'+C.whatsapp,text:'Chat on WhatsApp instead'});reset()}
fetch(C.api.replace(/\/+$/,'')+'/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data),signal:ac.signal})
.then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{r:r,j:j}})})
.then(function(x){var r=x.r,j=x.j,u=waLink(j.whatsapp_url);
if(r.ok&&u){sent=true;busy=false;btn.textContent='Enquiry saved';fm.reset();
say('Your enquiry is saved (ref '+j.reference+'). Opening WhatsApp. It is only delivered once you press Send there.',0,{href:u,text:'Open WhatsApp again'});
var w=window.open(u,'_blank');if(w){try{w.opener=null}catch(_){}}else say('Your enquiry is saved (ref '+j.reference+'). Tap the link to open WhatsApp and press Send.',0,{href:u,text:'Open WhatsApp'})}
else if(r.status===422&&j.errors){var first=null;j.errors.forEach(function(er){var f=$('#'+MAP[er.field]);if(f){setErr(f,er.message);if(!first)first=f}});if(first)first.focus();say('Please fix the highlighted fields.',1);reset()}
else if(r.status===429)fail('Too many attempts. Please wait a few minutes and try again. Your details are still in the form.');
else if(r.status===413||r.status===400)fail('Your enquiry could not be processed. Please check the details and try again.');
else fail('We could not save your enquiry right now. Your details are still in the form, so you can press Send enquiry again.')})
.catch(function(){fail(ac.signal.aborted?'The server took too long to respond. Your details are still in the form, so you can try again.':'We could not reach the server. Check your connection. Your details are still in the form, so you can try again.')})
.then(function(){clearTimeout(slow);clearTimeout(to)})};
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
S.add(new THREE.AmbientLight(0x4a3a80,.6));var L=new THREE.DirectionalLight(0xffffff,2.4);L.position.set(-6,3,5);S.add(L);var P=new THREE.PointLight(0x8B5CF6,3,14);P.position.set(4,-1,3);S.add(P);var P2=new THREE.PointLight(0xC4B5FD,1.8,18);P2.position.set(-5,2.5,-4);S.add(P2);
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
(function(){var t=document.getElementById('mems');if(!t||!t.parentNode.querySelector('.mnav'))return;var s=[].slice.call(t.children),n=t.parentNode.querySelector('.mnav'),p=n.firstElementChild,x=n.lastElementChild,d=[].slice.call(n.querySelectorAll('.dots button')),i=0;
function pos(k){return Math.min(s[k].offsetLeft-s[0].offsetLeft,t.scrollWidth-t.clientWidth)}
function mark(){i=0;s.forEach(function(e,k){if(Math.abs(pos(k)-t.scrollLeft)<Math.abs(pos(i)-t.scrollLeft))i=k});d.forEach(function(e,k){e.setAttribute('aria-current',k===i)});p.disabled=i===0;x.disabled=i===s.length-1}
function go(k){t.scrollTo({left:pos(Math.max(0,Math.min(k,s.length-1))),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
p.onclick=function(){go(i-1)};x.onclick=function(){go(i+1)};d.forEach(function(e,k){e.onclick=function(){go(k)}});
t.addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark()})();

/* project details dialog */
(function(){var dg=document.getElementById('pd');if(!dg)return;[].forEach.call(document.querySelectorAll('.pj'),function(c){var b=document.createElement('button');b.type='button';b.className='btn pdb';b.textContent='Project details';c.querySelector('.pl').appendChild(b);
b.onclick=function(){var out=dg.querySelector('div');out.textContent='';['.im img','.meta','h3','.pb p'].forEach(function(q){var e=c.querySelector(q);if(e)out.appendChild(e.cloneNode(true))});var f=c.getAttribute('data-f');if(f){var u=document.createElement('ul');f.split('|').forEach(function(t){var l=document.createElement('li');l.textContent=t;u.appendChild(l)});out.appendChild(u)}dg.showModal()}})})();

(function(){var g=document.getElementById('sg'),p=document.getElementById('sprev'),n=document.getElementById('snext');if(!g||!p||!n)return;
function step(d){var c=g.querySelector('.sc');var w=c?c.getBoundingClientRect().width+16:320;g.scrollBy({left:d*w,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function up(){p.disabled=g.scrollLeft<4;n.disabled=g.scrollLeft+g.clientWidth>=g.scrollWidth-4}
p.onclick=function(){step(-1)};n.onclick=function(){step(1)};g.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up();
g.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){step(1);e.preventDefault()}if(e.key==='ArrowLeft'){step(-1);e.preventDefault()}})})();

(function(){var f=document.getElementById('cbf'),p=document.getElementById('cbp'),x=document.getElementById('cbx'),fm=document.getElementById('cbi'),inp=document.getElementById('cbm'),b=document.getElementById('cb');if(!f||!p)return;
var num=(window.SOFTLANCE_CONTACT&&SOFTLANCE_CONTACT.whatsapp)||'918767911758';
function go(t){window.open('https://wa.me/'+num+'?text='+encodeURIComponent(t),'_blank','noopener')}
function set(o){p.hidden=!o;f.setAttribute('aria-expanded',o);b.classList.toggle('o',o);b.classList.remove('tip');if(o)setTimeout(function(){inp.focus({preventScroll:true})},50)}
f.onclick=function(){set(p.hidden)};x.onclick=function(){set(false);f.focus()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){set(false);f.focus()}});
p.querySelectorAll('.cqs button').forEach(function(q){q.onclick=function(){go('Hello SOFTLANCE Team! I want to discuss '+q.dataset.m+'.\n\nSource: SOFTLANCE Website')}});
fm.onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v){inp.focus();return}go('Hello SOFTLANCE Team! '+v+'\n\nSource: SOFTLANCE Website');inp.value=''};
var seen=0;try{seen=sessionStorage.getItem('cbh')}catch(e){}
if(!seen)setTimeout(function(){if(p.hidden){b.classList.add('tip');try{sessionStorage.setItem('cbh','1')}catch(e){}setTimeout(function(){b.classList.remove('tip')},6000)}},5000);
})();

(function(){var els=document.querySelectorAll('.cn');if(!els.length||!('IntersectionObserver' in window))return;
var rmq=matchMedia('(prefers-reduced-motion:reduce)').matches;
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,n=+el.dataset.n;if(rmq)return;var t0=performance.now();
(function f(t){var p=Math.min(1,(t-t0)/1100),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=(v<10?'0':'')+v;if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});
els.forEach(function(e){io.observe(e)})})();
(function(){var b=document.getElementById('cb');if(!b)return;function t(){b.classList.toggle('v',scrollY>innerHeight*.55)}addEventListener('scroll',t,{passive:true});addEventListener('resize',t);t()})();
/* industries: on phones, open the card that is in view */
(function(){var box=document.getElementById('ind');if(!box)return;var cards=[].slice.call(box.children),phone=matchMedia('(max-width:600px) and (prefers-reduced-motion:no-preference)'),current=null,wait=false;
function set(c){if(c===current)return;current=c;cards.forEach(function(x){var on=x===c;x.classList.toggle('on',on);x.querySelector('button').setAttribute('aria-expanded',on)})}
function pick(){wait=false;if(!phone.matches)return;var y=innerHeight*.55,r=box.getBoundingClientRect();
if(r.top>y||r.bottom<innerHeight*.35)return set(null);
for(var i=0;i<cards.length;i++){var b=cards[i].getBoundingClientRect();if(b.top<=y&&b.bottom>=y)return set(cards[i])}}
addEventListener('scroll',function(){if(!wait){wait=true;requestAnimationFrame(pick)}},{passive:true});
box.addEventListener('click',function(){current=box.querySelector('.ip.on')})})();
/* industries: desktop autoplay with progress dots */
(function(){var box=document.getElementById('ind');if(!box)return;var cards=[].slice.call(box.children),desk=matchMedia('(min-width:981px)'),still=matchMedia('(prefers-reduced-motion:reduce)'),MS=4500;
var dots=document.createElement('div');dots.className='idots';dots.setAttribute('role','group');dots.setAttribute('aria-label','Industries');
var ds=cards.map(function(c,k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show '+c.querySelector('h3 span').textContent);b.innerHTML='<i></i>';b.onclick=function(){hold=Date.now()+12000;show(k)};dots.appendChild(b);return b});
box.parentNode.insertBefore(dots,box.nextSibling);
var cur=0,vis=false,over=false,hold=0,tm=null;
function show(n){cur=n;cards.forEach(function(c,k){var on=k===n;c.classList.toggle('on',on);c.querySelector('button').setAttribute('aria-expanded',on)});
ds.forEach(function(d,k){d.classList.remove('a');if(k===n){void d.offsetWidth;d.classList.add('a')}});
var f=document.activeElement;if(f&&box.contains(f)&&f.blur&&!over)f.blur()}
function sync(){var i=cards.findIndex(function(c){return c.classList.contains('on')});if(i>-1&&i!==cur){cur=i;ds.forEach(function(d,k){d.classList.toggle('a',k===i)})}}
function tick(){if(!desk.matches||still.matches||!vis||over||Date.now()<hold)return;show((cur+1)%cards.length)}
function run(){clearInterval(tm);if(desk.matches&&!still.matches&&vis){tm=setInterval(tick,MS)}}
box.addEventListener('mouseenter',function(){over=true;dots.classList.add('p')});box.addEventListener('mouseleave',function(){over=false;hold=Date.now()+2000;dots.classList.remove('p');sync();ds.forEach(function(d,k){d.classList.toggle('a',k===cur)})});
box.addEventListener('click',function(){hold=Date.now()+12000;setTimeout(sync,0)});
dots.addEventListener('mouseenter',function(){over=true;dots.classList.add('p')});dots.addEventListener('mouseleave',function(){over=false;dots.classList.remove('p')});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&desk.matches&&!cards.some(function(c){return c.classList.contains('on')}))show(0);else if(vis)sync();run()},{threshold:.35}).observe(box);
desk.addEventListener&&desk.addEventListener('change',run);
})();

/* projects: where the page scrolls normally (phones/tablets) the strip slides on its own */
(function(){var tr=document.getElementById('tr'),w=document.getElementById('work');if(!tr||!w)return;
var flow=matchMedia('all'),still=matchMedia('(prefers-reduced-motion:reduce)'),vis=false,hold=0,t=null;
var cards=[].slice.call(tr.querySelectorAll('.pj'));
function cur(){var l=tr.getBoundingClientRect().left+(parseFloat(getComputedStyle(tr).paddingLeft)||0),b=0,d=1e9;cards.forEach(function(c,i){var x=Math.abs(c.getBoundingClientRect().left-l);if(x<d){d=x;b=i}});return b}
function next(){if(!flow.matches||still.matches||!vis||Date.now()<hold||!cards.length)return;var i=cur();
if(i>=cards.length-1)tr.scrollTo({left:0,behavior:'smooth'});else tr.scrollBy({left:cards[i+1].getBoundingClientRect().left-cards[i].getBoundingClientRect().left,behavior:'smooth'})}
function pause(){hold=Date.now()+9000}
['touchstart','pointerdown','wheel','focusin','keydown'].forEach(function(e){tr.addEventListener(e,pause,{passive:true})});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.5}).observe(tr);
t=setInterval(next,3000)})();

(function(){var tr=document.getElementById('tr');if(!tr)return;var n=document.createElement('div');n.className='snav pjn';
n.innerHTML='<button type="button" aria-label="Previous project">\u2190</button><button type="button" aria-label="Next project">\u2192</button>';tr.parentNode.insertBefore(n,tr.nextSibling);
var b=n.querySelectorAll('button'),cs=[].slice.call(tr.querySelectorAll('.pj'));
function go(d){var l=tr.getBoundingClientRect().left+(parseFloat(getComputedStyle(tr).paddingLeft)||0),i=0,m=1e9;cs.forEach(function(c,k){var x=Math.abs(c.getBoundingClientRect().left-l);if(x<m){m=x;i=k}});
var t=i+d;if(t<0)return tr.scrollTo({left:tr.scrollWidth,behavior:'smooth'});if(t>=cs.length)return tr.scrollTo({left:0,behavior:'smooth'});tr.scrollBy({left:cs[t].getBoundingClientRect().left-cs[i].getBoundingClientRect().left,behavior:'smooth'})}
b[0].onclick=function(){go(-1)};b[1].onclick=function(){go(1)}})();
/* visual upgrade: hero particles + staggered reveal */
(function(){var p=document.querySelector('.hbg .pts');if(p){var n=innerWidth<700?10:18,s='';for(var i=0;i<n;i++)s+='<i style="--x:'+(Math.random()*100).toFixed(1)+'%;--y:'+(Math.random()*90).toFixed(1)+'%;--s:'+(2+Math.random()*3).toFixed(1)+'px;--t:'+(5+Math.random()*7).toFixed(1)+'s"></i>';p.innerHTML=s}
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var g=['.sts','.mems','#st','.wy','.tc'];g.forEach(function(sel){var box=document.querySelector(sel);if(!box)return;var kids=[].slice.call(box.children);kids.forEach(function(k,i){k.classList.add('stg');k.style.setProperty('--i',i)});var o=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){kids.forEach(function(k){k.classList.add('sin')});o.disconnect()}})},{threshold:.12});o.observe(box)})})();
/* projects: progress dots (auto-advance indicator) */
(function(){var tr=document.getElementById('tr'),nav=document.querySelector('.snav.pjn');if(!tr||!nav)return;
var cs=[].slice.call(tr.querySelectorAll('.pj')),box=document.createElement('div');box.className='pdots';box.setAttribute('role','group');box.setAttribute('aria-label','Projects');
cs.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Project '+(i+1));b.innerHTML='<i></i>';b.onclick=function(){tr.scrollTo({left:tr.scrollLeft+c.getBoundingClientRect().left-(tr.getBoundingClientRect().left+(parseFloat(getComputedStyle(tr).paddingLeft)||0)),behavior:'smooth'});pz()};box.appendChild(b)});
nav.insertBefore(box,nav.children[1]);var bs=[].slice.call(box.children),act=-1,tm=0;
function pz(){box.classList.add('p');clearTimeout(tm);tm=setTimeout(function(){box.classList.remove('p');set(act,true)},9000)}
function cur(){var l=tr.getBoundingClientRect().left+(parseFloat(getComputedStyle(tr).paddingLeft)||0),b=0,d=1e9;cs.forEach(function(c,i){var x=Math.abs(c.getBoundingClientRect().left-l);if(x<d){d=x;b=i}});if(tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4)b=cs.length-1;return b}
function set(i,force){if(i===act&&!force)return;act=i;bs.forEach(function(b,k){b.classList.remove('a');if(k===i){void b.offsetWidth;b.classList.add('a')}})}
var raf=0;tr.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){set(cur())})},{passive:true});
['touchstart','pointerdown','wheel','keydown'].forEach(function(e){tr.addEventListener(e,pz,{passive:true})});nav.addEventListener('click',function(e){if(e.target.closest('button:not(.pdots button)'))pz()});
set(0)})();
/* services: auto-slide */
(function(){var g=document.getElementById('sg');if(!g)return;var cs=[].slice.call(g.querySelectorAll('.sc')),vis=false,hold=0,still=matchMedia('(prefers-reduced-motion:reduce)');
function pause(){hold=Date.now()+8000}['touchstart','pointerdown','wheel','focusin','keydown'].forEach(function(e){g.addEventListener(e,pause,{passive:true})});
var nv=g.parentNode.querySelector('.snav');if(nv)nv.addEventListener('click',pause);
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.4}).observe(g);
setInterval(function(){if(!vis||still.matches||Date.now()<hold||!cs.length)return;var w=cs[1]?cs[1].offsetLeft-cs[0].offsetLeft:cs[0].offsetWidth;
if(g.scrollLeft+g.clientWidth>=g.scrollWidth-6)g.scrollTo({left:0,behavior:'smooth'});else g.scrollBy({left:w,behavior:'smooth'})},3000)})();
/* Work dropdown in navbar */
(function(){var hd=document.getElementById('hd'),wm=document.getElementById('wmega'),wl=document.getElementById('wl'),tr=document.getElementById('tr');if(!hd||!wm||!wl||!tr)return;
var cs=[].slice.call(tr.querySelectorAll('.pj')),box=wm.querySelector('.wrap'),hs=[265,285,245,170,300,225,320,255];
cs.forEach(function(c,i){var t=(c.querySelector('h3')||{}).textContent||'Project',p=((c.querySelector('p')||{}).textContent||'').trim();if(p.length>62)p=p.slice(0,59).replace(/\s+\S*$/,'')+'…';
var a=document.createElement('a');a.href='#work';a.dataset.p=i;a.innerHTML='<span class="pv" style="--h:'+hs[i%hs.length]+'"></span><span><b></b><small></small></span>';
var im=c.querySelector('.im img'),pv=a.querySelector('.pv');if(im&&im.getAttribute('src')){var g=document.createElement('img');g.src=im.getAttribute('src');g.alt='';g.loading='lazy';g.width=96;g.height=60;pv.appendChild(g)}else pv.textContent=t.charAt(0);a.querySelector('b').textContent=t;a.querySelector('small').textContent=p;box.appendChild(a)});
function wg(o){hd.classList.toggle('wg',o);if(o)hd.classList.remove('mg')}
wl.addEventListener('mouseenter',function(){wg(true)});wl.addEventListener('focus',function(){wg(true)});
hd.addEventListener('mouseleave',function(){wg(false)});
document.getElementById('sb').addEventListener('mouseenter',function(){wg(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')wg(false)});
box.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();wg(false);tr.dispatchEvent(new Event('pointerdown'));var c=cs[+a.dataset.p],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.getElementById('work').scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});
setTimeout(function(){tr.scrollTo({left:tr.scrollLeft+c.getBoundingClientRect().left-(tr.getBoundingClientRect().left+(parseFloat(getComputedStyle(tr).paddingLeft)||0)),behavior:rm?'auto':'smooth'})},rm?0:450)});
var sb=document.getElementById('sb');sb.addEventListener('click',function(){wg(false)})})();
/* chat assistant: rule-based replies + booking that saves a real enquiry */
(function(){var p=document.getElementById('cbp'),fm=document.getElementById('cbi'),inp=document.getElementById('cbm'),bd=p&&p.querySelector('.cbb'),hd=p&&p.querySelector('.cbh small');if(!p||!fm||!bd)return;
var C=window.SOFTLANCE_CONTACT||{},api=C.api,num=C.whatsapp||'918767911758';if(hd)hd.textContent='Automated assistant';
var SV=[['Website','Website Development'],['AI automation','AI Automation'],['Custom software','Custom Software'],['UI/UX design','UI/UX Design'],['Integrations','Business Integrations'],['Digital presence','Digital Growth']];
var ans={svc:'We build business websites, AI automation (leads, enquiries, WhatsApp, Sheets), custom software such as CRMs and dashboards, UI/UX design, business integrations (payments, WhatsApp, email, APIs) and digital presence (SEO, performance, analytics).',
price:'We don\u2019t have a fixed price list \u2014 the cost depends on what you need. Book a consultation and share your requirement; the team will reply with a quote.',
time:'Timelines depend on the scope. The team confirms a realistic timeline after understanding your requirement.',
work:'You can see our projects in the Work section of this page, including Staycation, LeadFlow AI, ShopEase and Sparkling Whites.',
how:'Our process: Discover \u2192 Strategise \u2192 Design \u2192 Develop \u2192 Test \u2192 Launch \u2192 Support.',
hi:'Hi! \uD83D\uDC4B I\u2019m the SOFTLANCE assistant (an automated bot, not a person). Ask me about our services, or book a consultation.',
fb:'I\u2019m a simple bot, so I might not have that answer. You can book a consultation here or message the team directly on WhatsApp.'};
var st=null,d={};
function el(t,c,x){var e=document.createElement(t);e.className=c;if(x!=null)e.textContent=x;return e}
function scroll(){bd.scrollTop=bd.scrollHeight}
function bot(t){var m=el('p','cm',t);bd.appendChild(m);scroll();return m}
function me(t){bd.appendChild(el('p','cm um',t));scroll()}
function opts(list){var w=el('div','cqs');list.forEach(function(o){var b=el('button','',o[0]);b.type='button';b.onclick=function(){w.remove();me(o[0]);o[1]()};w.appendChild(b)});bd.appendChild(w);scroll()}
function wa(t){window.open('https://wa.me/'+num+'?text='+encodeURIComponent(t),'_blank','noopener')}
function menu(){opts([['Our services',function(){bot(ans.svc);menu()}],['How we work',function(){bot(ans.how);menu()}],['Book a consultation',book],['Chat on WhatsApp',function(){bot('Opening WhatsApp\u2026');wa('Hello SOFTLANCE Team! I\u2019d like to discuss a project.\n\nSource: SOFTLANCE Website')}]])}
function ask(q,ph,type){bot(q);st=type;inp.placeholder=ph;inp.focus({preventScroll:true})}
function book(){d={};bot('Great! I\u2019ll collect a few details and save them as an enquiry for the team. Which service do you need?');opts(SV.map(function(s){return[s[0],function(){d.service=s[1];ask('Your name?','Your name','name')}]}))}
function done(){st=null;inp.placeholder='Type your message\u2026'}
function submit(){var m=bot('Saving your enquiry\u2026 (the first request can take up to a minute)');
var body={name:d.name,email:d.email,service:d.service,project_description:d.desc};if(d.phone)body.phone=d.phone;
var ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){ctl&&ctl.abort()},90000);
fetch(api+'/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:ctl&&ctl.signal}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})}).then(function(o){clearTimeout(to);
if(o.ok&&o.j.reference){m.textContent='Saved \u2705 Your reference is '+o.j.reference+'. The team has your details. For the fastest reply, also tap below and press Send in WhatsApp.';
var b=el('div','cqs');var a=el('button','','Send on WhatsApp');a.type='button';a.onclick=function(){window.open(o.j.whatsapp_url,'_blank','noopener')};b.appendChild(a);bd.appendChild(b);scroll()}
else{var e=o.j&&o.j.detail;m.textContent='Sorry, I couldn\u2019t save that'+(typeof e==='string'?': '+e:'. Please check your details')+'.';opts([['Try again',function(){d.desc=null;ask('Please describe your project briefly.','Describe your project','desc')}],['Chat on WhatsApp',function(){wa('Hello SOFTLANCE Team! I\u2019m '+d.name+'. I need '+d.service+'. '+d.desc)}]])}}).catch(function(){clearTimeout(to);m.textContent='I couldn\u2019t reach the server right now, so nothing was saved. Please try again in a minute or message us on WhatsApp.';opts([['Chat on WhatsApp',function(){wa('Hello SOFTLANCE Team! I\u2019m '+d.name+'. I need '+d.service+'. '+d.desc)}]])});done()}
function reply(t){var s=t.toLowerCase();
if(/book|consult|quote|enquir|inquir|appointment|meeting|call me/.test(s))return book();
if(/price|cost|charge|rate|budget|how much|fee/.test(s))return bot(ans.price),menu();
if(/time|how long|deadline|days|weeks|delivery/.test(s))return bot(ans.time),menu();
if(/service|offer|what do you|website|app|automat|software|design|seo|integrat|whatsapp bot|ai\b/.test(s))return bot(ans.svc),menu();
if(/project|portfolio|work|demo|example/.test(s))return bot(ans.work),menu();
if(/process|how do you|steps/.test(s))return bot(ans.how),menu();
if(/^(hi|hello|hey|hii|namaste)\b/.test(s))return bot(ans.hi),menu();
if(/contact|number|phone|talk|human|person|whatsapp/.test(s)){bot('The team replies on WhatsApp. Opening it for you\u2026');return wa('Hello SOFTLANCE Team! '+t+'\n\nSource: SOFTLANCE Website')}
bot(ans.fb);menu()}
fm.onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v){inp.focus();return}inp.value='';me(v);
if(st==='name'){if(v.length<2)return bot('Please enter your full name.');d.name=v;return ask('Your WhatsApp / phone number? (type "skip" if you prefer not to share)','Phone number','phone')}
if(st==='phone'){if(!/^skip$/i.test(v)){var g=v.replace(/[^\d]/g,'');if(g.length<8||g.length>15)return bot('That doesn\u2019t look like a valid number. Include the country code, or type "skip".');d.phone=v}return ask('Your email address?','you@example.com','email')}
if(st==='email'){if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return bot('Please enter a valid email address.');d.email=v;return ask('Briefly describe what you need (at least 10 characters).','Describe your project','desc')}
if(st==='desc'){if(v.length<10)return bot('Please add a little more detail (at least 10 characters).');d.desc=v;st=null;inp.placeholder='Type your message\u2026';bot('Please confirm:\nService: '+d.service+'\nName: '+d.name+(d.phone?'\nPhone: '+d.phone:'')+'\nEmail: '+d.email+'\nDetails: '+d.desc);return opts([['Confirm & save',submit],['Start over',book]])}
reply(v)};
bd.innerHTML='';bot(ans.hi);menu()})();
