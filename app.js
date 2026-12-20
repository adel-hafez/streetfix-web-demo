const words={
en:{tag:'Your street. Your voice.',nav:['Nearby','Report','Updates','Staff'],cats:['Road damage','Garbage','Street lighting','Water leak'],status:['Received','In progress','Fixed'],heading:'Neighborhood reports',intro:'See local problems and follow their progress.',open:'Open',fixed:'Fixed',total:'Total',all:'All',map:'Show map',hide:'Hide map',empty:'No reports yet. Be the first to report a problem.',follow:'I see this too',following:'Following',votes:'following',report:'Report a problem',kind:'Problem type',location:'Location',pin:'Tap the map to place a pin, or use your location.',loc:'Use my location',locFail:'Location unavailable. Select a point on the map or enter coordinates.',lat:'Latitude',lng:'Longitude',place:'Street or landmark',details:'Details',photo:'Add a photo (optional)',send:'Send report',sent:'Report submitted.',updates:'Your updates',profile:'Your profile',name:'Display name',save:'Save profile',saved:'Profile saved.',followingH:'Reports you follow',noFollow:'Reports you submit or follow will appear here.',history:'Activity',noActivity:'No updates yet.',staff:'Staff dashboard',demo:'Local demonstration controls. Staff sign-in is needed before public launch.',change:'Change status',close:'Close',updated:'Status updated.',error:'Could not complete the request.',mapMissing:'Map unavailable. Enter coordinates below.',pinNeeded:'Choose a location first.',photoError:'Choose a JPG, PNG or WebP image.',reportBtn:'View report',your:'Your report',just:'Just now',mins:'min ago',hours:'h ago',days:'d ago'},
ar:{tag:'شارعك. صوتك.',nav:['القريب','بلّغ','التحديثات','الموظفون'],cats:['تلف الطريق','القمامة','إنارة الشارع','تسريب المياه'],status:['تم الاستلام','قيد التنفيذ','تم الإصلاح'],heading:'بلاغات الحي',intro:'شاهد مشكلات الحي وتابع تقدم إصلاحها.',open:'مفتوح',fixed:'تم الإصلاح',total:'الإجمالي',all:'الكل',map:'أظهر الخريطة',hide:'إخفاء الخريطة',empty:'لا توجد بلاغات بعد. كن أول من يبلّغ.',follow:'أنا أراها أيضاً',following:'تتابعه',votes:'متابعون',report:'بلّغ عن مشكلة',kind:'نوع المشكلة',location:'الموقع',pin:'اضغط على الخريطة لتحديد الموقع أو استخدم موقعك.',loc:'استخدم موقعي',locFail:'الموقع غير متاح. حدد نقطة أو أدخل الإحداثيات.',lat:'خط العرض',lng:'خط الطول',place:'الشارع أو علامة مميزة',details:'التفاصيل',photo:'أضف صورة (اختياري)',send:'أرسل البلاغ',sent:'تم إرسال البلاغ.',updates:'تحديثاتك',profile:'ملفك',name:'الاسم المعروض',save:'احفظ الملف',saved:'تم الحفظ.',followingH:'البلاغات التي تتابعها',noFollow:'ستظهر هنا البلاغات التي تتابعها.',history:'النشاط',noActivity:'لا توجد تحديثات بعد.',staff:'لوحة الموظفين',demo:'أدوات تجريبية محلية. يلزم تسجيل دخول الموظفين قبل الإطلاق العام.',change:'تغيير الحالة',close:'إغلاق',updated:'تم تحديث الحالة.',error:'تعذر إكمال الطلب.',mapMissing:'الخريطة غير متاحة. أدخل الإحداثيات أدناه.',pinNeeded:'حدد الموقع أولاً.',photoError:'اختر صورة JPG أو PNG أو WebP.',reportBtn:'عرض البلاغ',your:'بلاغك',just:'الآن',mins:'دقيقة مضت',hours:'ساعة مضت',days:'يوم مضى'}
};
const icons=['🛣️','🗑️','💡','💧'];
const examples=[
 {id:-1,category:0,status:1,lat:30.105,lng:31.565,place:['Main road near Gate 3','الطريق الرئيسي قرب البوابة ٣'],description:['A large pothole is slowing traffic near the entrance.','حفرة كبيرة تعيق المرور قرب المدخل.']},
 {id:-2,category:1,status:0,lat:30.075,lng:31.49,place:['Behind the neighborhood market','خلف سوق الحي'],description:['Several bags of rubbish need collection.','توجد أكياس قمامة تحتاج إلى الجمع.']},
 {id:-3,category:2,status:2,lat:30.12,lng:31.60,place:['Park walkway','ممر الحديقة'],description:['Two street lights were out. The lamps have been replaced.','كانت وحدتا إنارة معطلتين وتم استبدالهما.']},
 {id:-4,category:3,status:0,lat:30.09,lng:31.54,place:['Corner of the service road','زاوية طريق الخدمة'],description:['Water is leaking onto the pavement.','تتسرب المياه إلى الرصيف.']}
];
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
const extras=()=>lang==='ar'?{examples:'بلاغات نموذجية',sample:'مثال توضيحي',sampleNote:'أمثلة للتجربة فقط، وليست بلاغات حقيقية.',install:'حفظ StreetFix',installTitle:'افتح StreetFix بسهولة',installText:'في قائمة المتصفح اختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية. على ويندوز يمكنك تشغيل Install Shortcut.bat لإنشاء اختصار على سطح المكتب.',installNow:'تثبيت التطبيق'}:{examples:'Example reports',sample:'Example',sampleNote:'Illustrative reports for exploring the app. These are fictional.',install:'Save StreetFix',installTitle:'Open StreetFix easily',installText:'Use your browser menu to install the app or add it to your home screen. On Windows, run Install Shortcut.bat in the StreetFix folder to create a desktop shortcut.',installNow:'Install app'};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=localStorage.getItem('sf-language')==='ar'?'ar':'en';
let device=localStorage.getItem('sf-device');
if(!device){device=crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random();localStorage.setItem('sf-device',device);}
let state={reports:[],updates:[],name:''}, tab=0, filter=-1, showMap=false, map=null, marker=null, draft={category:0,lat:null,lng:null,photo:''};
const tr=()=>words[lang];
async function api(path,data){
 const key='streetfix-web-demo-data';
 const db=JSON.parse(localStorage.getItem(key)||'{"reports":[],"updates":[],"name":""}');
 if(!data)return db;
 if(path==='report'){
  const id=Date.now();
  db.reports.unshift({...data,id,status:0,votes:1,mine:true,following:true,created:Date.now()/1000});
  db.updates.unshift({report:id,status:0,created:Date.now()/1000});
 }else if(path==='follow'){
  const r=db.reports.find(r=>r.id===data.id);if(r&&!r.following){r.following=true;r.votes++;}
 }else if(path==='status'){
  const r=db.reports.find(r=>r.id===data.id);if(r){r.status=data.status;db.updates.unshift({report:r.id,status:r.status,created:Date.now()/1000});}
 }else if(path==='profile'){db.name=data.name;}
 localStorage.setItem(key,JSON.stringify(db));return {ok:true};
}
async function refresh(){state=await api('state?device='+encodeURIComponent(device));}
function toast(s){$('toast').textContent=s;$('toast').style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').style.display='none',3000);}
function fail(e){toast(e.message||tr().error);}
function ago(ts){let m=Math.floor((Date.now()/1000-ts)/60),t=tr();return m<1?t.just:m<60?m+' '+t.mins:m<1440?Math.floor(m/60)+' '+t.hours:Math.floor(m/1440)+' '+t.days;}
function nav(){
 const t=tr();document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('tag').textContent=t.tag;$('language').textContent=lang==='ar'?'EN':'عربي';
 $('saveApp').textContent=extras().install;
 $('nav').innerHTML=t.nav.map((n,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'active':'')+'" '+(i===tab?'aria-current="page"':'')+'>'+n+'</button>').join('');
}
function card(r){
 const t=tr();return '<article class="card"><div class="row"><div class="icon">'+icons[r.category]+'</div><div class="grow"><div class="title">'+t.cats[r.category]+'</div><div class="muted">'+esc(r.place||r.lat.toFixed(4)+', '+r.lng.toFixed(4))+' · '+ago(r.created)+'</div></div><span class="pill s'+r.status+'">'+t.status[r.status]+'</span></div>'+
 (r.description?'<p>'+esc(r.description)+'</p>':'')+'<div class="actions"><button class="secondary" data-detail="'+r.id+'">'+t.reportBtn+'</button><button class="secondary" data-follow="'+r.id+'" '+(r.following?'disabled':'')+'>'+(r.following?t.following:t.follow)+' · '+r.votes+'</button></div></article>';
}
function feed(){
 const t=tr(),r=state.reports,open=r.filter(x=>x.status<2).length;
 return '<h1>'+t.heading+'</h1><p class="intro">'+t.intro+'</p><div class="stats">'+[[open,t.open],[r.length-open,t.fixed],[r.length,t.total]].map(x=>'<div class="stat"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div>'+
 '<div class="filters">'+[-1,0,1,2,3].map(i=>'<button class="chip '+(filter===i?'active':'')+'" data-filter="'+i+'">'+(i<0?t.all:icons[i]+' '+t.cats[i])+'</button>').join('')+'</div>'+
 '<button class="secondary" data-map="1">'+(showMap?t.hide:t.map)+'</button>'+(showMap?'<div id="map" style="margin-top:12px"></div>':'')+
 (r.filter(x=>filter<0||x.category===filter).map(card).join('')||'<p class="muted">'+t.empty+'</p>')+
 '<section class="examples"><h2>'+extras().examples+'</h2><p class="muted">'+extras().sampleNote+'</p>'+
 examples.filter(x=>filter<0||x.category===filter).map(x=>'<article class="card"><div class="row"><div class="icon">'+icons[x.category]+'</div><div class="grow"><div class="title">'+t.cats[x.category]+'</div><div class="muted">'+esc(x.place[lang==='ar'?1:0])+'</div></div><span class="pill s'+x.status+'">'+t.status[x.status]+'</span></div><p>'+esc(x.description[lang==='ar'?1:0])+'</p><span class="sample">'+extras().sample+'</span> <button class="secondary" data-detail="'+x.id+'">'+t.reportBtn+'</button></article>').join('')+'</section>';
}
function form(){
 const t=tr();return '<h1>'+t.report+'</h1><form id="reportForm" class="box"><div class="label">'+t.kind+'</div><div class="tiles">'+
 t.cats.map((c,i)=>'<button type="button" data-cat="'+i+'" class="'+(draft.category===i?'active':'')+'">'+icons[i]+' '+c+'</button>').join('')+'</div>'+
 '<div class="label">'+t.location+'</div><p class="muted">'+t.pin+'</p><div id="map"></div><div class="actions"><button type="button" class="secondary" data-locate="1">'+t.loc+'</button></div>'+
 '<div class="tiles"><div><label for="lat">'+t.lat+'</label><input id="lat" type="number" step="any" min="-90" max="90" required value="'+(draft.lat??'')+'"></div><div><label for="lng">'+t.lng+'</label><input id="lng" type="number" step="any" min="-180" max="180" required value="'+(draft.lng??'')+'"></div></div>'+
 '<label for="place">'+t.place+'</label><input id="place" maxlength="200" value="'+esc(draft.place||'')+'"><label for="desc">'+t.details+'</label><textarea id="desc" maxlength="2000">'+esc(draft.description||'')+'</textarea>'+
 '<label for="photo">'+t.photo+'</label><input id="photo" type="file" accept="image/jpeg,image/png,image/webp">'+(draft.photo?'<img class="photo" src="'+draft.photo+'" alt="">':'')+
 '<div class="actions"><button class="primary" type="submit">'+t.send+'</button></div></form>';
}
function updates(){
 const t=tr(),followed=state.reports.filter(r=>r.following);
 return '<h1>'+t.updates+'</h1><section class="box"><h2>'+t.profile+'</h2><form id="profileForm"><label for="name">'+t.name+'</label><input id="name" maxlength="80" value="'+esc(state.name)+'"><div class="actions"><button class="primary">'+t.save+'</button></div></form></section>'+
 '<h2>'+t.followingH+'</h2>'+(followed.map(card).join('')||'<p class="muted">'+t.noFollow+'</p>')+
 '<h2>'+t.history+'</h2>'+(state.updates.map(u=>{let r=state.reports.find(x=>x.id===u.report);return r?'<article class="card"><b>'+t.cats[r.category]+' · '+t.status[u.status]+'</b><div class="muted">'+ago(u.created)+'</div></article>':'';}).join('')||'<p class="muted">'+t.noActivity+'</p>');
}
function staff(){
 const t=tr();return '<h1>'+t.staff+'</h1><p class="notice">'+t.demo+'</p>'+(state.reports.map(r=>card(r)+'<div class="box"><label for="status'+r.id+'">'+t.change+'</label><select id="status'+r.id+'" data-status="'+r.id+'">'+t.status.map((s,i)=>'<option value="'+i+'" '+(r.status===i?'selected':'')+'>'+s+'</option>').join('')+'</select></div>').join('')||'<p class="muted">'+t.empty+'</p>');
}
function makeMap(){
 if(!$('map'))return;
 const m=$('map');m.dir='ltr';
 const help=document.createElement('div');help.className='map-help';help.setAttribute('aria-live','polite');m.after(help);
 const ar=lang==='ar',loading=ar?'جار تحميل الخريطة…':'Loading map…',failed=ar?'تعذر تحميل الخريطة. أعد المحاولة أو أدخل الإحداثيات.':'Map tiles could not load. Retry or enter coordinates.',retry=ar?'إعادة المحاولة':'Retry',open=ar?'افتح الخريطة':'Open map';
 if(!window.L){m.textContent=tr().mapMissing;return;}
 const isForm=tab===1,center=isForm&&draft.lat!=null?[draft.lat,draft.lng]:[30.08,31.53];
 map=L.map(m,{tap:true}).setView(center,12);
 attachPlaceSearch(m,map,isForm);
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap contributors',maxZoom:19,timeout:12000});
 let loaded=0,errors=0;
 help.textContent=loading;
 function showFailure(){
  const c=map.getCenter();help.textContent=failed+' ';
  const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=retry;
  b.onclick=()=>{loaded=0;errors=0;help.textContent=loading;map.invalidateSize();tiles.redraw();};help.append(b);
  const a=document.createElement('a');a.href='https://www.openstreetmap.org/#map=12/'+c.lat+'/'+c.lng;a.target='_blank';a.rel='noopener';a.textContent=open;help.append(' ',a);
 }
 tiles.on('tileload',()=>{loaded++;help.textContent='';});
 tiles.on('tileerror',()=>{errors++;if(!loaded&&errors===1)showFailure();});
 tiles.addTo(map);
 const current=map;requestAnimationFrame(()=>{if(map===current)current.invalidateSize();});
 setTimeout(()=>{if(map===current)current.invalidateSize();},350);
 setTimeout(()=>{if(map===current&&!loaded&&!errors)showFailure();},12000);
 if(isForm){
  if(draft.lat!=null)marker=L.marker(center).addTo(map);
  map.on('click',e=>setPin(e.latlng.lat,e.latlng.lng));
 }else{
  const points=state.reports.filter(r=>filter<0||r.category===filter);
  points.forEach(r=>L.marker([r.lat,r.lng]).addTo(map).bindPopup(esc(tr().cats[r.category])+' · '+esc(tr().status[r.status])));
  const samples=examples.filter(r=>filter<0||r.category===filter);
  samples.forEach(r=>L.marker([r.lat,r.lng]).addTo(map).bindPopup(esc(extras().sample)+' · '+esc(tr().cats[r.category])));
  const visible=points.concat(samples);
  if(visible.length)map.fitBounds(visible.map(r=>[r.lat,r.lng]),{maxZoom:15,padding:[25,25]});
 }
}
function setPin(lat,lng){
 draft.lat=lat;draft.lng=lng;if($('lat')){$('lat').value=lat.toFixed(6);$('lng').value=lng.toFixed(6);}
 if(map){if(marker)marker.setLatLng([lat,lng]);else marker=L.marker([lat,lng]).addTo(map);}
}
function capture(){
 if(tab===1&&$('place')){draft.place=$('place').value;draft.description=$('desc').value;
  if($('lat').value!==''&&$('lng').value!==''){draft.lat=Number($('lat').value);draft.lng=Number($('lng').value);}else{draft.lat=null;draft.lng=null;}}
}
function render(){
 if(map){map.remove();map=null;marker=null;}
 nav();$('main').innerHTML=[feed,form,updates,staff][tab]();makeMap();
 $('close').textContent=tr().close;
}
function detail(id){
 if(id<0){const x=examples.find(r=>r.id===id);if(!x)return;const t=tr(),i=lang==='ar'?1:0;
  $('detailBody').innerHTML='<h2>'+icons[x.category]+' '+t.cats[x.category]+'</h2><span class="sample">'+extras().sample+'</span> <span class="pill s'+x.status+'">'+t.status[x.status]+'</span><p>'+esc(x.place[i])+'</p><p>'+esc(x.description[i])+'</p><a href="https://www.openstreetmap.org/?mlat='+x.lat+'&mlon='+x.lng+'#map=16/'+x.lat+'/'+x.lng+'" target="_blank" rel="noopener">'+t.location+'</a>';
  $('detail').showModal();return;}
 const r=state.reports.find(x=>x.id===id);if(!r)return;const t=tr();
 $('detailBody').innerHTML='<h2>'+icons[r.category]+' '+t.cats[r.category]+'</h2><span class="pill s'+r.status+'">'+t.status[r.status]+'</span>'+
 '<p>'+esc(r.place)+'</p><p>'+esc(r.description)+'</p>'+(r.photo?'<img class="photo" src="'+r.photo+'" alt="">':'')+
 '<p class="muted">'+ago(r.created)+' · '+r.votes+' '+t.votes+'</p><a href="https://www.openstreetmap.org/?mlat='+r.lat+'&mlon='+r.lng+'#map=16/'+r.lat+'/'+r.lng+'" target="_blank" rel="noopener">'+t.location+'</a>';
 $('detail').showModal();
}
async function saveApp(){
 if(installPrompt){const p=installPrompt;installPrompt=null;await p.prompt();return;}
 const x=extras();$('detailBody').innerHTML='<h2>'+x.installTitle+'</h2><p>'+x.installText+'</p>';
 $('detail').showModal();
}
$('close').onclick=()=>$('detail').close();
$('saveApp').onclick=()=>saveApp().catch(fail);
$('language').onclick=()=>{capture();lang=lang==='en'?'ar':'en';localStorage.setItem('sf-language',lang);render();};
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 try{
  if(d.tab!==undefined){capture();tab=Number(d.tab);render();window.scrollTo(0,0);}
  else if(d.filter!==undefined){filter=Number(d.filter);render();}
  else if(d.map){showMap=!showMap;render();}
  else if(d.cat!==undefined){capture();draft.category=Number(d.cat);render();}
  else if(d.detail!==undefined)detail(Number(d.detail));
  else if(d.follow!==undefined){await api('follow',{id:Number(d.follow)});await refresh();render();toast(tr().following);}
  else if(d.locate){if(!navigator.geolocation){toast(tr().locFail);return;}
   navigator.geolocation.getCurrentPosition(p=>{setPin(p.coords.latitude,p.coords.longitude);if(map)map.setView([p.coords.latitude,p.coords.longitude],15);},()=>toast(tr().locFail),{timeout:10000});}
 }catch(err){fail(err);}
});
document.addEventListener('change',async e=>{
 const el=e.target;
 try{
  if(el.id==='photo'&&el.files[0]){
   const file=el.files[0];if(!['image/jpeg','image/png','image/webp'].includes(file.type)){toast(tr().photoError);el.value='';return;}
   const bitmap=await createImageBitmap(file),scale=Math.min(1,1400/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');
   canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
   draft.photo=canvas.toDataURL('image/jpeg',.8);capture();render();
  }else if(el.dataset.status!==undefined){await api('status',{id:Number(el.dataset.status),status:Number(el.value)});await refresh();render();toast(tr().updated);}
 }catch(err){fail(err);}
});
document.addEventListener('submit',async e=>{
 e.preventDefault();const form=e.target;
 try{
  if(form.id==='reportForm'){
   capture();if(draft.lat==null||draft.lng==null){toast(tr().pinNeeded);return;}
   const button=form.querySelector('[type=submit]');button.disabled=true;
   try{await api('report',draft);}finally{button.disabled=false;}
   draft={category:0,lat:null,lng:null,photo:''};tab=0;filter=-1;await refresh();render();toast(tr().sent);
  }else if(form.id==='profileForm'){await api('profile',{name:$('name').value});await refresh();render();toast(tr().saved);}
 }catch(err){fail(err);}
});
refresh().then(render).catch(e=>{render();fail(e);});
setInterval(async()=>{if(tab===1||document.hidden||$('detail').open)return;try{const before=JSON.stringify(state);await refresh();if(before!==JSON.stringify(state))render();}catch(e){}},15000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
