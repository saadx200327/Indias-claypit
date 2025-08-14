
// Load config and render dynamic parts
async function loadConfig(){
  const cfg = await fetch('config.json').then(r=>r.json());
  // Hours
  const hours = document.getElementById('hours');
  for(const [k,v] of Object.entries(cfg.hours)){
    const li = document.createElement('li');
    li.textContent = `${k}: ${v}`;
    hours.appendChild(li);
  }
  // Order links
  const order = document.getElementById('order-links');
  for(const [label, href] of Object.entries(cfg.order_links)){
    const a = document.createElement('a');
    a.href = href; a.className='order-card'; a.target='_blank'; a.rel='noopener';
    a.textContent = label;
    order.appendChild(a);
  }
  // Year
  const y = new Date().getFullYear();
  document.querySelectorAll('#year').forEach(n=>n.textContent=y);
}
loadConfig();
