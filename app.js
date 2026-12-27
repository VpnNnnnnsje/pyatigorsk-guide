const places = [
  {id:"park-tsvetnik",name:"Парк «Цветник»",category:"parks",label:"ПАРКИ И СКВЕРЫ",icon:"❋",description:"Исторический парк, аллеи, клумбы и уютные прогулочные дорожки.",highlight:"Один из самых известных прогулочных уголков города: здесь можно увидеть историческую застройку, клумбы и атмосферу курортного Пятигорска.",tip:"Подойдёт для неспешной прогулки и начала знакомства с центром. Удобно совместить с посещением расположенной рядом Галереи Лермонтова.",duration:"Ориентир: 30–60 минут",lat:44.0398,lon:43.0824,image:"https://commons.wikimedia.org/wiki/Special:FilePath/Парк%20%27Цветник%27%20Пятигорск.jpg?width=1100",photoSource:"Wikimedia Commons",sourceUrl:"https://commons.wikimedia.org/wiki/File:Парк_%27Цветник%27_Пятигорск.jpg"},
  {id:"proval",name:"Озеро Провал",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"◉",description:"Знаменитое подземное озеро с яркой бирюзовой водой внутри пещеры.",highlight:"Природная пещера с подземным озером — одна из узнаваемых достопримечательностей Пятигорска.",tip:"Перед поездкой проверь актуальную доступность объекта и условия посещения. Поездку удобно совместить с прогулкой по склону Машука.",duration:"Ориентир: 20–40 минут",lat:44.0468,lon:43.0991,image:"https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Proval_Lake_in_Pyatigorsk_%28October_2023%29_-_1.jpg/1280px-Proval_Lake_in_Pyatigorsk_%28October_2023%29_-_1.jpg",photoSource:"Wikimedia Commons",sourceUrl:"https://commons.wikimedia.org/wiki/File:Proval_Lake_in_Pyatigorsk_(October_2023)_-_1.jpg"},
  {id:"place-duel",name:"Место дуэли Лермонтова",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"✦",description:"Мемориальное место на склоне Машука, связанное с историей поэта.",highlight:"Мемориальная точка, напоминающая о последних событиях жизни Михаила Лермонтова и истории города.",tip:"Можно включить в отдельную историческую прогулку. Учитывай рельеф и выбирай удобную обувь.",duration:"Ориентир: 20–40 минут",lat:44.0598,lon:43.0792,image:"https://fs.tonkosti.ru/sized/f700x700/6u/kz/6ukzmrz0ymkoo8gkw8sgw0o08.jpg",photoSource:"Тонкости туризма",sourceUrl:"https://tonkosti.ru/Пятигорск"},
  {id:"mashuk",name:"Гора Машук",category:"leisure",label:"ОТДЫХ И РАЗВЛЕЧЕНИЯ",icon:"△",description:"Зелёные склоны, канатная дорога и панорамы Пятигорска и окрестностей.",highlight:"Гора — природная доминанта города и известная смотровая точка с видами на Пятигорск и Кавказские горы.",tip:"Погода и видимость сильно влияют на впечатления. Перед поездкой проверь работу канатной дороги и состояние маршрутов.",duration:"Ориентир: 1–2 часа",lat:44.0603,lon:43.0944,image:"https://commons.wikimedia.org/wiki/Special:FilePath/Пятигорск%20-%20вид%20с%20Машука%20(2).jpg?width=1100",photoSource:"Wikimedia Commons",sourceUrl:"https://commons.wikimedia.org/wiki/File:Пятигорск_-_вид_с_Машука_(2).jpg"},
  {id:"lermontov-gallery",name:"Галерея Лермонтова",category:"museums",label:"МУЗЕИ И КУЛЬТУРА",icon:"▧",description:"Знаменитый ажурный павильон из стекла и металла в парке «Цветник».",highlight:"Необычное историческое здание из стекла и металла, ставшее одним из архитектурных символов курортной части города.",tip:"Обрати внимание на архитектуру павильона и окружение парка «Цветник». Если планируешь попасть внутрь на мероприятие, уточни афишу отдельно.",duration:"Ориентир: 15–30 минут снаружи",lat:44.0394,lon:43.0820,image:"https://cdn-processed.tmatic.travel/23f28b89-a991-4b9a-b31b-7b48f53226eb.jpg",photoSource:"Tmatic Travel",sourceUrl:"https://tmatic.travel/ru/view/story/lermontovskaa-galerea_PZQt0zZ/ru"},
  {id:"academic-gallery",name:"Академическая галерея",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"⌂",description:"Историческая галерея с арочными переходами на склоне Горячей горы.",highlight:"Историческое здание курортного города, которое интересно архитектурой и расположением на возвышенности.",tip:"Совмести посещение с прогулкой по окрестным терренкурам. Учитывай подъёмы и лестницы.",duration:"Ориентир: 20–40 минут",lat:44.0392,lon:43.0858,image:"https://www.pyatigorsk.online/content/wtsee/image_66.jpg",photoSource:"Туристический портал Пятигорска",sourceUrl:"https://www.pyatigorsk.online/tosee/akademicheskaya_galereya/"},
  {id:"lermontov-house",name:"Домик Лермонтова",category:"museums",label:"МУЗЕИ И КУЛЬТУРА",icon:"⌑",description:"Мемориальный музей в небольшом доме, где поэт провёл последние месяцы жизни.",highlight:"Мемориальный музей-заповедник, связанный с жизнью и творчеством Михаила Лермонтова.",tip:"Если хочешь посетить музей внутри, заранее проверь расписание, билеты и возможные санитарные дни на официальных ресурсах.",duration:"Ориентир: 45–90 минут",lat:44.0416,lon:43.0776,image:"https://opis-cdn.tinkoffjournal.ru/mercury/pyatigorsk-one-day-17.jpg",photoSource:"Т—Ж",sourceUrl:"https://t-j.ru/pyatigorsk-one-day/"},
  {id:"eolova-harp",name:"Эолова арфа",category:"sights",label:"ДОСТОПРИМЕЧАТЕЛЬНОСТИ",icon:"♫",description:"Классическая ротонда на возвышенности с красивым видом на город.",highlight:"Изящная ротонда на возвышенности — популярная точка для панорамных видов и фотографий.",tip:"Лучше заложить время на прогулку вокруг и осмотр панорамы. В ветреную погоду наверху может быть прохладнее.",duration:"Ориентир: 15–30 минут",lat:44.0410,lon:43.0869,image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/da/14/82/caption.jpg?h=-1&s=1&w=1400",photoSource:"Tripadvisor",sourceUrl:"https://www.tripadvisor.ru/Attraction_Review-g298534-d3638012-Reviews-Aeolian_Harp-Pyatigorsk_Stavropol_Krai_North_Caucasian_District.html"},
  {id:"kira",name:"Парк Кирова",category:"parks",label:"ПАРКИ И СКВЕРЫ",icon:"♧",description:"Большой городской парк с прогулочными аллеями и аттракционами.",highlight:"Зелёная зона для спокойной прогулки и отдыха от городских улиц.",tip:"Подойдёт для семейной прогулки и отдыха. Доступность отдельных развлечений и их график лучше уточнить перед визитом.",duration:"Ориентир: 30–60 минут",lat:44.0338,lon:43.0668,image:"https://www.pyatigorsk.online/content/wtsee/image_18.jpg",photoSource:"Туристический портал Пятигорска",sourceUrl:"https://www.pyatigorsk.online/tosee/park_kul_turyi_i_otdyiha_im_kirova/"},
  {id:"diana-grotto",name:"Грот Дианы",category:"hidden",label:"СЕКРЕТНЫЕ МЕСТА",icon:"◌",description:"Уютный исторический грот в парке «Цветник», скрытый у подножия Горячей горы.",highlight:"Грот построили в 1830–1831 годах по проекту Джузеппе Бернардацци. Его создание связано с первым восхождением на Эльбрус экспедиции генерала Емануеля в 1829 году. Позже здесь проходил бал, который устроил Михаил Лермонтов с друзьями.",tip:"Ищи его в парке «Цветник», за Лермонтовской галереей. Осмотреть можно снаружи; перед посещением учитывай возможные ограничения доступа.",duration:"Ориентир: 10–20 минут",lat:44.035778,lon:43.081726,image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/1f/a6/7d/img-1359-largejpg.jpg?h=-1&s=1&w=1200",photoSource:"Tripadvisor",sourceUrl:"https://www.pyatigorsk.online/tosee/grot_dianyi/"},
  {id:"chinese-gazebo",name:"Китайская беседка",category:"hidden",label:"СЕКРЕТНЫЕ МЕСТА",icon:"⌂",description:"Ажурная беседка на Горячей горе с панорамой Пятигорска и окрестных вершин.",highlight:"Современная металлическая беседка появилась в 1976 году. Это одна из красивых обзорных точек города: отсюда видны Пятигорск, Машук и Бештау, а в ясную погоду — дальние горные вершины.",tip:"Поднимайся по оборудованным дорожкам со стороны парка «Цветник». На площадке может быть ветрено, поэтому выбирай удобную обувь.",duration:"Ориентир: 15–30 минут",lat:44.035486,lon:43.083037,image:"https://tripse.ru/media/sight/2308/kitaiskaia-besedka-original.jpeg",photoSource:"Трипсе",sourceUrl:"https://club-voshod.com/info/pohodnoe_info/dostoprimechatelnosti/kavminvody/pyatigorsk_kitayskaya_besedka/"},
  {id:"lermontov-grotto",name:"Грот Лермонтова",category:"hidden",label:"СЕКРЕТНЫЕ МЕСТА",icon:"⌑",description:"Небольшой исторический грот в Емануэлевском парке на склоне Машука.",highlight:"В 1829 году природный грот благоустроили братья Бернардацци. Сначала его называли гротом Калипсо, а позднее — Лермонтовским. Место также появилось в известной экранизации «12 стульев».",tip:"Грот находится на прогулочной территории склона Машука. Вход может быть закрыт решёткой — осматривай его с доступной дорожки и не пытайся проходить за ограждения.",duration:"Ориентир: 10–20 минут",lat:44.039993,lon:43.087123,image:"https://moya-planeta.ru/upload/images/xl/9c/aa/9caaabe1882422cd7a3bc120abdf8455a9525830.jpg",photoSource:"Моя Планета",sourceUrl:"https://nashaplaneta.net/europe/russia/stavropolskiy-krai-pyatigorsk-dostoprimechatelnosti-grot-lermontova"}
];

const grid=document.getElementById("placesGrid");
const filters=document.getElementById("categoryFilters");
const todayGrid=document.getElementById("todayGrid");
const modal=document.getElementById("placeModal");
let activeCategory="all";
let lastFocused=null;

function renderCard(place,compact=false){
  const number=String(places.indexOf(place)+1).padStart(2,"0");
  return `<article class="place-card ${compact?"today-card":""}" tabindex="0" data-place="${place.id}" aria-label="Подробнее: ${place.name}">
    <div class="place-photo-wrap">
      <img class="place-photo" src="${place.image}" alt="${place.name} — фотография Пятигорска" loading="lazy" decoding="async" onerror="this.parentElement.classList.add('photo-failed');this.remove()">
      <span class="photo-number">${number}</span><span class="photo-category">${place.label}</span>
    </div>
    <div class="place-card-body">
      <span class="place-arrow" aria-hidden="true">↗</span>
      <h3>${place.name}</h3><p>${place.description}</p>
      <span class="card-more">Подробнее о месте <span>↗</span></span>
      ${compact?"":`<a class="photo-credit" href="${place.sourceUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Фото: ${place.photoSource} ↗</a>`}
    </div>
  </article>`;
}
function renderPlaces(){
  const visible=places.filter(place=>activeCategory==="all"||place.category===activeCategory);
  grid.innerHTML=visible.map(place=>renderCard(place)).join("");
}
function renderToday(){
  const date=new Date();
  const dateLabel=new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"long",weekday:"long"}).format(date);
  document.getElementById("todayDate").textContent=dateLabel.charAt(0).toUpperCase()+dateLabel.slice(1);
  const dayOfYear=Math.floor((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(date.getFullYear(),0,0))/86400000);
  const rotation=[places.filter(p=>["park-tsvetnik","proval","mashuk","eolova-harp","lermontov-house","kira","diana-grotto","chinese-gazebo","lermontov-grotto"].includes(p.id)),places];
  const pool=rotation[dayOfYear%rotation.length];
  const start=(dayOfYear*2)%pool.length;
  const picks=[pool[start%pool.length],pool[(start+2)%pool.length],pool[(start+4)%pool.length]];
  todayGrid.innerHTML=picks.map(place=>renderCard(place,true)).join("");
}
function openPlace(id){
  const place=places.find(item=>item.id===id);
  if(!place)return;
  lastFocused=document.activeElement;
  document.getElementById("modalImage").src=place.image;
  document.getElementById("modalImage").alt=place.name;
  document.getElementById("modalCategory").textContent=place.label;
  document.getElementById("modalTitle").textContent=place.name;
  document.getElementById("modalDescription").textContent=place.description;
  document.getElementById("modalHighlight").textContent=place.highlight;
  document.getElementById("modalTip").textContent=place.tip;
  document.getElementById("modalDuration").textContent=place.duration;
  document.getElementById("modalCoords").textContent=`Координаты: ${place.lat.toFixed(4)}, ${place.lon.toFixed(4)}`;
  document.getElementById("modalMapLink").href=`https://yandex.ru/maps/?pt=${place.lon}%2C${place.lat}&z=16&l=map`;
  const source=document.getElementById("modalSource");
  source.href=place.sourceUrl;
  source.textContent=`Фото: ${place.photoSource} ↗`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
  document.getElementById("modalClose").focus();
}
function closeModal(){
  if(!modal.classList.contains("open"))return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
  if(lastFocused&&typeof lastFocused.focus==="function")lastFocused.focus();
}
function showOnMap(id){
  const place=places.find(item=>item.id===id);
  if(!place)return;
  const marker=`${place.lon},${place.lat},pm2rdm`;
  const src=`https://yandex.ru/map-widget/v1/?ll=${place.lon}%2C${place.lat}&z=16&l=map&pt=${encodeURIComponent(marker)}`;
  document.querySelector("#map iframe").src=src;
  document.getElementById("openFullMap").href=`https://yandex.ru/maps/?pt=${place.lon}%2C${place.lat}&z=16&l=map`;
  document.querySelector(".map-caption span:last-child").textContent=`${place.lat.toFixed(4)}° N / ${place.lon.toFixed(4)}° E · ${place.name}`;
  closeModal();
  document.getElementById("map-section").scrollIntoView({behavior:"smooth"});
}
function selectTodayRoute(type){
  const ids=type==="green"?["kira","park-tsvetnik","mashuk"]:["park-tsvetnik","lermontov-gallery","eolova-harp","proval"];
  const first=places.find(p=>p.id===ids[0]);
  if(!first)return;
  const points=ids.map(id=>places.find(p=>p.id===id)).filter(Boolean);
  const route=points.map(p=>`${p.lat},${p.lon}`).join("~");
  document.getElementById("openFullMap").href=`https://yandex.ru/maps/?rtext=${encodeURIComponent(route)}&rtt=pedestrian`;
  showOnMap(first.id);
  window.open(`https://yandex.ru/maps/?rtext=${encodeURIComponent(route)}&rtt=pedestrian`,"_blank","noopener");
}
filters.addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");
  if(!button)return;
  activeCategory=button.dataset.category;
  filters.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("active",chip===button));
  renderPlaces();
});
document.addEventListener("click",event=>{
  const card=event.target.closest("[data-place]");
  if(card&&!event.target.closest(".photo-credit"))openPlace(card.dataset.place);
  if(event.target.closest("[data-close-modal]")||event.target.id==="modalClose")closeModal();
  const route=event.target.closest("[data-route]");
  if(route){event.preventDefault();selectTodayRoute(route.dataset.route);}
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")closeModal();
  if((event.key==="Enter"||event.key===" ")&&event.target.matches("[data-place]")){
    event.preventDefault();openPlace(event.target.dataset.place);
  }
});
document.getElementById("modalMapLink").addEventListener("click",event=>{
  event.preventDefault();
  const id=document.getElementById("modalTitle").textContent;
  const place=places.find(p=>p.name===id);
  if(place)showOnMap(place.id);
});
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
document.querySelector("#map iframe").src=`https://yandex.ru/map-widget/v1/?ll=43.0594%2C44.0486&z=13&l=map&pt=${encodeURIComponent(places.map(p=>`${p.lon},${p.lat},pm2rdm`).join("~"))}`;
renderPlaces();
renderToday();
