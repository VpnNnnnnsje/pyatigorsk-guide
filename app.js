const places = [
  {id:"park-tsvetnik",name:"Парк «Цветник»",category:"parks",label:"ПАРКИ И СКВЕРЫ",icon:"❋",description:"Исторический парк, аллеи, клумбы и уютные прогулочные дорожки.",lat:44.0398,lon:43.0824,image:"https://commons.wikimedia.org/wiki/Special:FilePath/Парк%20%27Цветник%27%20Пятигорск.jpg?width=1100",photoSource:"Wikimedia Commons",sourceUrl:"https://commons.wikimedia.org/wiki/File:Парк_%27Цветник%27_Пятигорск.jpg"},
  {id:"proval",name:"Озеро Провал",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"◉",description:"Знаменитое подземное озеро с яркой бирюзовой водой внутри пещеры.",lat:44.0468,lon:43.0991,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Proval_Lake_in_Pyatigorsk_%28October_2023%29_-_1.jpg/1280px-Proval_Lake_in_Pyatigorsk_%28October_2023%29_-_1.jpg",photoSource:"Wikimedia Commons",sourceUrl:"https://commons.wikimedia.org/wiki/File:Proval_Lake_in_Pyatigorsk_(October_2023)_-_1.jpg"},
  {id:"place-duel",name:"Место дуэли Лермонтова",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"✦",description:"Мемориальное место на склоне Машука, связанное с историей поэта.",lat:44.0598,lon:43.0792,image:"https://fs.tonkosti.ru/sized/f700x700/6u/kz/6ukzmrz0ymkoo8gkw8sgw0o08.jpg",photoSource:"Тонкости туризма",sourceUrl:"https://tonkosti.ru/Пятигорск"},
  {id:"mashuk",name:"Гора Машук",category:"leisure",label:"ОТДЫХ И РАЗВЛЕЧЕНИЯ",icon:"△",description:"Зелёные склоны, канатная дорога и панорамы Пятигорска и окрестностей.",lat:44.0603,lon:43.0944,image:"https://commons.wikimedia.org/wiki/Special:FilePath/Пятигорск%20-%20вид%20с%20Машука%20(2).jpg?width=1100",photoSource:"Wikimedia Commons",sourceUrl:"https://commons.wikimedia.org/wiki/File:Пятигорск_-_вид_с_Машука_(2).jpg"},
  {id:"lermontov-gallery",name:"Галерея Лермонтова",category:"museums",label:"МУЗЕИ И КУЛЬТУРА",icon:"▧",description:"Знаменитый ажурный павильон из стекла и металла в парке «Цветник».",lat:44.0394,lon:43.0820,image:"https://cdn-processed.tmatic.travel/23f28b89-a991-4b9a-b31b-7b48f53226eb.jpg",photoSource:"Tmatic Travel",sourceUrl:"https://tmatic.travel/ru/view/story/lermontovskaa-galerea_PZQt0zZ/ru"},
  {id:"academic-gallery",name:"Академическая галерея",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"⌂",description:"Историческая галерея с арочными переходами на склоне Горячей горы.",lat:44.0392,lon:43.0858,image:"https://www.pyatigorsk.online/content/wtsee/image_66.jpg",photoSource:"Туристический портал Пятигорска",sourceUrl:"https://www.pyatigorsk.online/tosee/akademicheskaya_galereya/"},
  {id:"lermontov-house",name:"Домик Лермонтова",category:"museums",label:"МУЗЕИ И КУЛЬТУРА",icon:"⌑",description:"Мемориальный музей в небольшом доме, где поэт провёл последние месяцы жизни.",lat:44.0416,lon:43.0776,image:"https://opis-cdn.tinkoffjournal.ru/mercury/pyatigorsk-one-day-17.jpg",photoSource:"Т—Ж",sourceUrl:"https://t-j.ru/pyatigorsk-one-day/"},
  {id:"eolova-harp",name:"Эолова арфа",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"♫",description:"Классическая ротонда на возвышенности с красивым видом на город.",lat:44.0410,lon:43.0869,image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/da/14/82/caption.jpg?h=-1&s=1&w=1400",photoSource:"Tripadvisor",sourceUrl:"https://www.tripadvisor.ru/Attraction_Review-g298534-d3638012-Reviews-Aeolian_Harp-Pyatigorsk_Stavropol_Krai_North_Caucasian_District.html"},
  {id:"kira",name:"Парк Кирова",category:"parks",label:"ПАРКИ И СКВЕРЫ",icon:"♧",description:"Большой городской парк с прогулочными аллеями и аттракционами.",lat:44.0338,lon:43.0668,image:"https://www.pyatigorsk.online/content/wtsee/image_18.jpg",photoSource:"Туристический портал Пятигорска",sourceUrl:"https://www.pyatigorsk.online/tosee/park_kul_turyi_i_otdyiha_im_kirova/"}
];
const grid=document.getElementById("placesGrid");
const filters=document.getElementById("categoryFilters");
let activeCategory="all";
let map;
const markers=new Map();

function renderPlaces(){
  const visible=places.filter(place=>activeCategory==="all"||place.category===activeCategory);
  grid.innerHTML=visible.map(place=>`
    <article class="place-card" tabindex="0" data-place="${place.id}" aria-label="Показать на карте: ${place.name}">
      <div class="place-photo-wrap">
        <img class="place-photo" src="${place.image}" alt="${place.name} — фотография Пятигорска" loading="lazy" decoding="async" onerror="this.parentElement.classList.add('photo-failed');this.remove()">
        <span class="photo-number">${String(places.indexOf(place)+1).padStart(2,"0")}</span>
        <span class="photo-category">${place.label}</span>
      </div>
      <div class="place-card-body">
        <span class="place-arrow" aria-hidden="true">↗</span>
        <h3>${place.name}</h3><p>${place.description}</p>
        <a class="photo-credit" href="${place.sourceUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Фото: ${place.photoSource} ↗</a>
      </div>
    </article>`).join("");
}
function selectPlace(id){
  const place=places.find(item=>item.id===id);
  const marker=markers.get(id);
  if(!place||!marker||!map)return;
  map.setView([place.lat,place.lon],16,{animate:true});
  marker.openPopup();
  document.getElementById("map-section").scrollIntoView({behavior:"smooth"});
}
filters.addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");
  if(!button)return;
  activeCategory=button.dataset.category;
  filters.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("active",chip===button));
  renderPlaces();
});
grid.addEventListener("click",event=>{
  const card=event.target.closest("[data-place]");
  if(card&&!event.target.closest(".photo-credit"))selectPlace(card.dataset.place);
});
grid.addEventListener("keydown",event=>{
  if((event.key==="Enter"||event.key===" ")&&event.target.matches("[data-place]")){
    event.preventDefault();selectPlace(event.target.dataset.place);
  }
});
function showMapFallback(){
  const mapElement=document.getElementById("map");
  if(!mapElement||mapElement.dataset.fallbackShown==="true")return;
  mapElement.dataset.fallbackShown="true";
  const points=places.map(place=>`${place.lon}%2C${place.lat}`).join("~");
  const yandexUrl=`https://yandex.ru/map-widget/v1/?ll=43.0594%2C44.0486&z=13&pt=${points}&l=map`;
  mapElement.innerHTML=`<iframe title="Карта достопримечательностей Пятигорска" src="${yandexUrl}" width="100%" height="100%" frameborder="0" allowfullscreen="true" style="display:block;width:100%;height:100%;min-height:360px;border:0"></iframe>`;
}
function initMap(){
  const mapElement=document.getElementById("map");
  if(!window.L){
    showMapFallback();
    return;
  }
  map=L.map("map",{scrollWheelZoom:false}).setView([44.0486,43.0594],13);
  const tiles=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
    maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  let loadedTiles=0;
  tiles.on("tileload",()=>{loadedTiles++;});
  tiles.on("tileerror",()=>{
    if(loadedTiles===0)showMapFallback();
  });
  setTimeout(()=>{
    if(loadedTiles===0)showMapFallback();
    else map.invalidateSize();
  },7000);
  map.whenReady(()=>setTimeout(()=>map.invalidateSize(),300));
  const icon=L.divIcon({className:"custom-map-marker",html:'<span style="display:block;width:15px;height:15px;border:3px solid #102a35;background:#79d4c2;border-radius:50%;box-shadow:0 0 0 5px #79d4c255"></span>',iconSize:[15,15],iconAnchor:[7,7]});
  places.forEach(place=>{
    const marker=L.marker([place.lat,place.lon],{icon}).addTo(map);
    marker.bindPopup(`<strong>${place.name}</strong><br><span>${place.description}</span><br><a href="https://yandex.ru/maps/?rtext=~${place.lat}%2C${place.lon}" target="_blank" rel="noopener">Построить маршрут ↗</a>`);
    markers.set(place.id,marker);
  });
}
const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const opened=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(opened));
  menuToggle.setAttribute("aria-label",opened?"Закрыть меню":"Открыть меню");
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));
renderPlaces();
initMap();
