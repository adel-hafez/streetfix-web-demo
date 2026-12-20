let streetFixSearchText='';
function attachPlaceSearch(mapElement,leafletMap,isReport){
 const ar=lang==='ar';
 const t=ar?{label:'ابحث عن مكان أو شارع',placeholder:'مثال: القاهرة الجديدة',search:'بحث',loading:'جار البحث…',none:'لم نجد نتائج. جرّب اسمًا آخر.',error:'تعذر البحث الآن. حاول مجددًا.',provider:'البحث عبر Photon من Komoot وبيانات OpenStreetMap'}:
 {label:'Search for a place or street',placeholder:'e.g. New Cairo',search:'Search',loading:'Searching…',none:'No places found. Try another name.',error:'Search is unavailable. Please try again.',provider:'Search by Photon from Komoot using OpenStreetMap data'};
 const box=document.createElement('div');box.className='place-search';
 const label=document.createElement('label');label.htmlFor='placeSearchInput';label.textContent=t.label;
 const row=document.createElement('div');row.className='place-search-row';
 const input=document.createElement('input');input.type='search';input.id='placeSearchInput';input.placeholder=t.placeholder;input.value=streetFixSearchText;input.autocomplete='off';input.maxLength=160;
 const button=document.createElement('button');button.type='button';button.className='primary';button.textContent=t.search;
 const results=document.createElement('div');results.className='place-results';results.setAttribute('aria-live','polite');
 const credit=document.createElement('small');credit.className='muted';credit.textContent=t.provider;
 row.append(input,button);box.append(label,row,results,credit);mapElement.before(box);
 let request=0,searchMarker=null;
 input.addEventListener('input',()=>{streetFixSearchText=input.value;});
 async function search(){
  const q=input.value.trim();if(q.length<2){input.focus();return;}
  const id=++request;streetFixSearchText=q;results.textContent=t.loading;button.disabled=true;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
   const params=new URLSearchParams({q,limit:'5',lang:ar?'ar':'en'});
   const response=await fetch('https://photon.komoot.io/api/?'+params,{signal:controller.signal});
   if(!response.ok)throw Error('Search failed');
   const data=await response.json();if(id!==request||!box.isConnected)return;
   results.replaceChildren();
   const features=(data.features||[]).filter(f=>f.geometry&&f.geometry.type==='Point'&&Array.isArray(f.geometry.coordinates));
   if(!features.length){results.textContent=t.none;return;}
   for(const f of features.slice(0,5)){
    const p=f.properties||{},[lng,lat]=f.geometry.coordinates;
    const title=[p.name||p.street,p.housenumber,p.city||p.district,p.state,p.country].filter(Boolean);
    const name=[...new Set(title)].join(', ')||q;
    const choice=document.createElement('button');choice.type='button';choice.className='place-result';choice.textContent=name;
    choice.onclick=()=>{
     streetFixSearchText=input.value=name;results.replaceChildren();
     leafletMap.setView([lat,lng],16);
     if(isReport){setPin(lat,lng);if($('place')&&!$('place').value.trim())$('place').value=name;}
     else{if(searchMarker)searchMarker.remove();searchMarker=L.marker([lat,lng]).addTo(leafletMap);}
    };
    results.append(choice);
   }
  }catch(e){if(id===request&&box.isConnected)results.textContent=t.error;}
  finally{clearTimeout(timer);if(id===request)button.disabled=false;}
 }
 button.onclick=search;
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();if(!button.disabled)search();}});
}
