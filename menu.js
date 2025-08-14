
async function renderMenu(){
  const data = await fetch('menu.json').then(r=>r.json());
  const root = document.getElementById('menu-root');
  data.forEach(cat=>{
    const div = document.createElement('div');
    div.className='menu-cat';
    const h = document.createElement('h3');
    h.textContent = cat.category;
    div.appendChild(h);
    cat.items.forEach(it=>{
      const row = document.createElement('div');
      row.className='menu-item';
      const left = document.createElement('div');
      left.innerHTML = `<strong>${it.name}</strong><div class="micro">${it.desc||''}</div>`;
      const right = document.createElement('div');
      right.className='price';
      right.textContent = `$${it.price.toFixed(2)}`;
      row.append(left,right);
      div.appendChild(row);
    });
    root.appendChild(div);
  });
}
renderMenu();
