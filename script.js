
let data = [];
const playersDiv = document.getElementById('players');
const search = document.getElementById('search');
const filterPrice = document.getElementById('filterPrice');

fetch('players.json').then(r=>r.json()).then(d=>{
  data=d;
  render(d);
});

function render(list){
  playersDiv.innerHTML=list.map(p=>`
    <div class="card">
      <img src="images/${p.image}">
      <h3>${p.name}</h3>
      <p>${p.price}M</p>
    </div>
  `).join('');
}

function applyFilters(){
  let list=data;

  const s = search.value.toLowerCase();
  if(s) list=list.filter(p=>p.name.toLowerCase().includes(s));

  const fp = filterPrice.value;
  if(fp){
    if(fp=="200") list=list.filter(p=>p.price>=150);
    else list=list.filter(p=>p.price<=parseInt(fp));
  }

  render(list);
}

search.oninput = applyFilters;
filterPrice.onchange = applyFilters;
