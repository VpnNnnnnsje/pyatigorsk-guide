const places = [
  {id:"park-tsvetnik",name:"Парк «Цветник»",category:"parks",label:"ПАРКИ И СКВЕРЫ",icon:"❋",description:"Исторический парк и одно из самых узнаваемых мест города.",lat:44.0398,lon:43.0824},
  {id:"proval",name:"Озеро Провал",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"◉",description:"Подземное озеро в пещере на склоне Машука.",lat:44.0468,lon:43.0991},
  {id:"place-duel",name:"Место дуэли Лермонтова",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"✦",description:"Мемориальное место у подножия горы Машук.",lat:44.0598,lon:43.0792},
  {id:"mashuk",name:"Гора Машук",category:"leisure",label:"ОТДЫХ И РАЗВЛЕЧЕНИЯ",icon:"△",description:"Панорамные виды на город и Кавказские горы.",lat:44.0603,lon:43.0944},
  {id:"lermontov-gallery",name:"Галерея Лермонтова",category:"museums",label:"МУЗЕИ",icon:"▧",description:"Архитектурная достопримечательность в парке «Цветник».",lat:44.0394,lon:43.0820},
  {id:"academic-gallery",name:"Академическая галерея",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"⌂",description:"Историческое здание на склоне горы Горячей.",lat:44.0392,lon:43.0858},
  {id:"lermontov-house",name:"Домик Лермонтова",category:"museums",label:"МУЗЕИ",icon:"⌑",description:"Музей-заповедник, посвящённый последним месяцам жизни поэта.",lat:44.0416,lon:43.0776},
  {id:"eolova-harp",name:"Эолова арфа",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"♫",description:"Беседка-ротонда с видом на город и окрестности.",lat:44.0410,lon:43.0869},
  {id:"kira",name:"Парк Кирова",category:"parks",label:"ПАРКИ И СКВЕРЫ",icon:"♧",description:"Зелёная территория для прогулок и отдыха.",lat:44.0338,lon:43.0668}
];
const grid = document.getElementById("placesGrid");
const filters = document.getElementById("categoryFilters");
let activeCategory = "all";
let map;
const markers = new Map();

function renderPlaces(){
  const visible = places.filter(place => activeCategory === "all" || place.category === activeCategory);
  grid.innerHTML = visible.map(place => `
    <article class="place-card" tabindex="0" data-place="${place.id}" aria-label="Показать на карте: ${place.name}">
      <span class="place-arrow">↗</span><div class="place-icon">${place.icon}</div>
      <div class="place-type">${place.label}</div><h3>${place.name}</h3><p>${place.description}</p>
    </article>`).join("");
}
function selectPlace(id){
  const place = places.find(item => item.id === id);
  const marker = markers.get(id);
  if(!place || !marker || !map) return;
  map.setView([place.lat,place.lon],16,{animate:true});
  marker.openPopup();
  document.getElementById("map-section").scrollIntoView({behavior:"smooth"});
}
filters.addEventListener("click",event=>{
  const button = event.target.closest("[data-category]");
  if(!button) return;
  activeCategory = button.dataset.category;
  filters.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("active",chip===button));
  renderPlaces();
});
grid.addEventListener("click",event=>{
  const card = event.target.closest("[data-place]");
  if(card) selectPlace(card.dataset.place);
});
grid.addEventListener("keydown",event=>{
  if((event.key==="Enter"||event.key===" ") && event.target.matches("[data-place]")){
    event.preventDefault();selectPlace(event.target.dataset.place);
  }
});
function initMap(){
  if(!window.L) {
    document.getElementById("map").innerHTML='<p style="padding:24px;color:#edf4f2">Не удалось загрузить карту. Проверь подключение к интернету.</p>';
    return;
  }
  map = L.map("map",{scrollWheelZoom:false}).setView([44.0486,43.0594],13);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",{
    maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);
  const icon = L.divIcon({className:"custom-map-marker",html:'<span style="display:block;width:15px;height:15px;border:3px solid #102a35;background:#79d4c2;border-radius:50%;box-shadow:0 0 0 5px #79d4c255"></span>',iconSize:[15,15],iconAnchor:[7,7]});
  places.forEach(place=>{
    const marker=L.marker([place.lat,place.lon],{icon}).addTo(map);
    marker.bindPopup(`<strong>${place.name}</strong><br><span>${place.description}</span><br><a href="https://www.openstreetmap.org/directions?to=${place.lat}%2C${place.lon}" target="_blank" rel="noopener">Построить маршрут ↗</a>`);
    markers.set(place.id,marker);
  });
}
const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const opened=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(opened));
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));
renderPlaces();
initMap();
