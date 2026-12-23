(function(){
var rows=[['What we develop',60,0,['React Development','TypeScript','JavaScript','Python','FastAPI','HTML & CSS','Responsive Websites','Frontend Engineering','Backend Development','REST APIs','PostgreSQL','MongoDB','SQL'],[2,7]],
['What we automate',48,1,['AI Automation','n8n Workflows','WhatsApp Cloud API','Lead Management','Business Automation','AI Integrations','Workflow Automation','Email Automation','CRM Solutions','API Integrations','Appointment Automation'],[1,5]],
['What powers our work',72,0,['UI/UX Design','Figma','Modern Web Design','Interactive Experiences','3D Web Experiences','React Interfaces','Business Websites','Ecommerce Solutions','Custom Dashboards','Vercel','Render','GitHub'],[0,6]]];
var h='';rows.forEach(function(r){var set=r[3].map(function(t,i){return '<span class="pill'+(r[4].indexOf(i)>-1?' hl':'')+'">'+t.replace(/&/g,'&amp;')+'</span>'}).join('');
h+='<div class="mq'+(r[2]?'':' rt')+'" role="group" aria-label="'+r[0]+'"><small>'+r[0].toUpperCase()+'</small><div class="mt" style="--s:'+r[1]+'s">'+set+set.replace(/class="pill/g,'aria-hidden="true" class="pill')+'</div></div>'});
document.getElementById('mqr').innerHTML=h;
})();
