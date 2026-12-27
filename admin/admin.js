(function(){'use strict';
var API=(window.SOFTLANCE_API||'https://nexora-api-6tf4.onrender.com').replace(/\/$/,'');
var SERVICES=['Website Development','AI Automation','Custom Software','UI/UX Design','Business Integrations','Digital Growth'];
var STATUSES=['New','Contacted','In Discussion','Converted','Closed'];
var $=function(i){return document.getElementById(i)};
var tok=null,page=0,LIM=25,total=0,rows=[],cur=null,qt=null,busy=false;
function el(t,o,k){var e=document.createElement(t);if(o)for(var a in o){if(a==='text')e.textContent=o[a];else if(a==='cls')e.className=o[a];else e.setAttribute(a,o[a])}(k||[]).forEach(function(c){if(c)e.appendChild(c)});return e}
function ref(id){return 'NX-'+String(id).padStart(6,'0')}
function fmt(d){try{return new Date(d).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return d}}
function save(t,exp){tok=t;try{sessionStorage.setItem('sl_t',JSON.stringify({t:t,e:Date.now()+exp*1000-30000}))}catch(e){}}
function load(){try{var o=JSON.parse(sessionStorage.getItem('sl_t')||'null');if(o&&o.e>Date.now())tok=o.t}catch(e){}}
function out(msg){tok=null;try{sessionStorage.removeItem('sl_t')}catch(e){}$('app').hidden=true;$('login').hidden=false;$('le').textContent=msg||'';$('dg').open&&$('dg').close()}
function api(path,opt){opt=opt||{};var h={'Accept':'application/json'};if(tok)h.Authorization='Bearer '+tok;if(opt.body)h['Content-Type']='application/json';
var c=new AbortController(),to=setTimeout(function(){c.abort()},60000);
return fetch(API+path,{method:opt.method||'GET',headers:h,body:opt.body,signal:c.signal}).then(function(r){clearTimeout(to);
if(r.status===401&&path!=='/api/admin/login'){out('Session expired. Please sign in again.');throw new Error('auth')}
return r.json().catch(function(){return {}}).then(function(j){if(!r.ok){var d=j&&j.detail;throw new Error(typeof d==='string'?d:'Request failed ('+r.status+')')}return j})},function(e){clearTimeout(to);throw new Error(e.name==='AbortError'?'The server is taking too long. Try again.':'Could not reach the server.')})}
function opts(sel,list,first){list.forEach(function(v){sel.appendChild(el('option',{value:v,text:v}))})}
opts($('fs'),SERVICES);opts($('ft'),STATUSES);opts($('ds'),STATUSES);
/* login */
$('lf').addEventListener('submit',function(e){e.preventDefault();if(busy)return;var u=$('lu').value.trim(),p=$('lp').value;if(!u||!p){$('le').textContent='Enter username and password.';return}
busy=true;$('lb').disabled=true;$('le').textContent='';var w=setTimeout(function(){$('le').textContent='Waking up the server, this can take up to a minute…'},6000);
api('/api/admin/login',{method:'POST',body:JSON.stringify({username:u,password:p})}).then(function(j){save(j.access_token,j.expires_in);$('lp').value='';start()}).catch(function(er){$('le').textContent=er.message==='Not Found'?'Server error.':er.message}).then(function(){clearTimeout(w);busy=false;$('lb').disabled=false})});
$('lo').onclick=function(){out('')};$('rf').onclick=function(){refresh()};
function start(){$('login').hidden=true;$('app').hidden=false;refresh()}
function refresh(){stats();list()}
/* stats */
function kpi(l,v){return el('div',{cls:'kc'},[el('b',{text:String(v)}),el('span',{text:l})])}
function bars(box,obj,keys){box.textContent='';var mx=Math.max.apply(null,keys.map(function(k){return obj[k]||0}).concat([1]));
keys.forEach(function(k){var n=obj[k]||0,s=el('s');s.style.width=(n/mx*100)+'%';box.appendChild(el('div',{cls:'bar'},[el('div',null,[el('span',{text:k}),el('b',{text:String(n)})]),el('i',null,[s])]))})}
function chart(days){var W=420,H=130,mx=Math.max.apply(null,days.map(function(d){return d.count}).concat([1])),bw=W/days.length,ns='http://www.w3.org/2000/svg';
var s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 '+W+' '+(H+22));s.setAttribute('role','img');s.setAttribute('aria-label','Enquiries per day, last 14 days');
days.forEach(function(d,i){var h=d.count/mx*H,r=document.createElementNS(ns,'rect');r.setAttribute('x',i*bw+4);r.setAttribute('width',bw-8);r.setAttribute('rx',4);r.setAttribute('y',H-Math.max(h,d.count?3:1));r.setAttribute('height',Math.max(h,d.count?3:1));r.setAttribute('class',d.count?'on':'off');
var t=document.createElementNS(ns,'title');t.textContent=d.date+': '+d.count;r.appendChild(t);s.appendChild(r);
if(i%3===0||i===days.length-1){var x=document.createElementNS(ns,'text');x.setAttribute('x',i*bw+bw/2);x.setAttribute('y',H+16);x.setAttribute('text-anchor','middle');x.setAttribute('font-size','10');x.textContent=d.date.slice(5);s.appendChild(x)}});
$('ch').textContent='';$('ch').appendChild(s)}
function stats(){api('/api/admin/stats').then(function(j){var k=$('kp');k.textContent='';
[['Total enquiries',j.total],['New',j.by_status['New']||0],['Last 7 days',j.last_7_days],['Converted',j.by_status['Converted']||0]].forEach(function(x){k.appendChild(kpi(x[0],x[1]))});
bars($('sv'),j.by_service,SERVICES);bars($('st'),j.by_status,STATUSES);chart(j.daily)}).catch(function(e){if(e.message!=='auth')$('msg').textContent=e.message})}
/* list */
function qs(off,lim){var p=new URLSearchParams();var q=$('q').value.trim();if(q)p.set('q',q);if($('fs').value)p.set('service',$('fs').value);if($('ft').value)p.set('status',$('ft').value);p.set('limit',lim);p.set('offset',off);return p.toString()}
function list(){$('msg').textContent='Loading…';api('/api/enquiries?'+qs(page*LIM,LIM)).then(function(j){total=j.total;rows=j.items;draw()}).catch(function(e){if(e.message!=='auth')$('msg').textContent=e.message})}
function draw(){var tb=$('tb');tb.textContent='';$('msg').textContent=rows.length?'':'No enquiries found.';
rows.forEach(function(r,i){var tr=el('tr',{tabindex:'0','data-i':i,role:'button','aria-label':'Open enquiry '+ref(r.id)});
tr.appendChild(el('td',{'data-l':'Ref',text:ref(r.id)}));tr.appendChild(el('td',{'data-l':'Date',text:fmt(r.created_at)}));
tr.appendChild(el('td',null,[document.createTextNode(r.name),r.business_name?el('small',{text:r.business_name}):null]));
tr.appendChild(el('td',{'data-l':'Service',text:r.service}));tr.appendChild(el('td',null,[el('span',{cls:'bd '+r.status,text:r.status})]));
tb.appendChild(tr)});
var from=total?page*LIM+1:0,to=Math.min(total,page*LIM+rows.length);$('pi').textContent=from+'–'+to+' of '+total;$('pv').disabled=page===0;$('nx').disabled=(page+1)*LIM>=total}
$('tb').addEventListener('click',function(e){var tr=e.target.closest('tr');if(tr)open(rows[+tr.dataset.i])});
$('tb').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var tr=e.target.closest('tr');if(tr){e.preventDefault();open(rows[+tr.dataset.i])}}});
$('pv').onclick=function(){if(page>0){page--;list()}};$('nx').onclick=function(){page++;list()};
function reset(){page=0;list()}$('fs').onchange=reset;$('ft').onchange=reset;$('q').addEventListener('input',function(){clearTimeout(qt);qt=setTimeout(reset,350)});
/* detail */
function waNum(p){if(!p)return null;var d=p.replace(/\D/g,'');if(d.length===10)return '91'+d;if(d.length===11&&d[0]==='0')return '91'+d.slice(1);return d.length>=11&&d.length<=15?d:null}
function open(r){cur=r;$('dt').textContent=ref(r.id);var dl=$('dl');dl.textContent='';
function row(l,v,link){if(!v)return;var dd=el('dd');if(link){dd.appendChild(el('a',{href:link,text:v}))}else dd.textContent=v;dl.appendChild(el('div',null,[el('dt',{text:l}),dd]))}
row('Received',fmt(r.created_at));row('Name',r.name);row('Business',r.business_name);row('Email',r.email,'mailto:'+encodeURIComponent(r.email).replace('%40','@'));
row('Phone',r.phone,r.phone&&/^[+0-9 ()\-.]+$/.test(r.phone)?'tel:'+r.phone.replace(/[^+0-9]/g,''):null);row('Service',r.service);row('Budget',r.budget);row('Project',r.project_description);
$('ds').value=r.status;$('dm').textContent='';var k=$('dk');k.textContent='';var n=waNum(r.phone);
if(n)k.appendChild(el('a',{cls:'bt',href:'https://wa.me/'+n+'?text='+encodeURIComponent('Hello '+r.name+', this is SOFTLANCE. Thank you for your enquiry '+ref(r.id)+'.'),target:'_blank',rel:'noopener',text:'Reply on WhatsApp'}));
k.appendChild(el('a',{cls:'bt',href:'mailto:'+r.email,text:'Reply by email'}));$('dg').showModal()}
$('dx').onclick=function(){$('dg').close()};
$('dg').addEventListener('click',function(e){if(e.target===$('dg'))$('dg').close()});
$('dsv').onclick=function(){if(!cur)return;var b=$('dsv');b.disabled=true;$('dm').textContent='Saving…';
api('/api/enquiries/'+cur.id,{method:'PATCH',body:JSON.stringify({status:$('ds').value})}).then(function(j){cur.status=j.status;rows.forEach(function(r,i){if(r.id===j.id)rows[i]=j});draw();stats();$('dm').textContent='Status updated.'}).catch(function(e){if(e.message!=='auth')$('dm').textContent=e.message}).then(function(){b.disabled=false})};
/* csv */
function cell(v){v=v==null?'':String(v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}
$('ex').onclick=function(){var b=$('ex');b.disabled=true;$('msg').textContent='Preparing export…';var all=[],off=0;
(function next(){api('/api/enquiries?'+qs(off,100)).then(function(j){all=all.concat(j.items);off+=100;if(off<j.total&&off<5000)return next();
var h=['Ref','Received','Name','Business','Email','Phone','Service','Budget','Status','Project'];
var lines=[h.map(cell).join(',')].concat(all.map(function(r){return [ref(r.id),r.created_at,r.name,r.business_name,r.email,r.phone,r.service,r.budget,r.status,r.project_description].map(cell).join(',')}));
var blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=el('a',{href:URL.createObjectURL(blob),download:'softlance-enquiries-'+new Date().toISOString().slice(0,10)+'.csv'});document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);$('msg').textContent='Exported '+all.length+' enquiries.'}).catch(function(e){if(e.message!=='auth')$('msg').textContent=e.message}).then(function(){b.disabled=false})})()};
/* theme */
function theme(t,keep){document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',t==='light'?'#eef8f6':'#08070D');
document.querySelectorAll('.tg').forEach(function(b){b.textContent=t==='light'?'\u263E Night':'\u2600 Day';b.setAttribute('aria-label',t==='light'?'Switch to night mode':'Switch to day mode')});
if(keep){try{localStorage.setItem('sl_theme',t)}catch(e){}}}
var t0=document.documentElement.getAttribute('data-theme')||'dark';theme(t0,false);
document.querySelectorAll('.tg').forEach(function(b){b.onclick=function(){theme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light',true)}});
load();if(tok)start();else $('login').hidden=false;
})();
