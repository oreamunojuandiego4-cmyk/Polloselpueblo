const WA = '50672673240';
let carrito = [];
let categorias = [];
let productos = [];
let catActiva = 0;

// Iniciar app
document.addEventListener('DOMContentLoaded', () => {
  cargarMenu();
  initScroll();
  initObserver();
});

// Cargar menú desde API
async function cargarMenu() {
  try {
    const [catRes, prodRes] = await Promise.all([
      fetch('/api/categorias'),
      fetch('/api/productos')
    ]);
    const catData = await catRes.json();
    const prodData = await prodRes.json();

    if (catData.ok) categorias = catData.data;
    if (prodData.ok) productos = prodData.data;

    renderTabs();
    if (categorias.length) renderCategoria(categorias[0].id);
  } catch (err) {
    console.error('Error cargando menú:', err);
    cargarMenuLocal();
  }
}

// Menú local si falla la API
function cargarMenuLocal() {
  categorias = [
    { id: 1, nombre: 'Pollo Frito', icono: '🍗' },
    { id: 2, nombre: 'Hamburguesas', icono: '🍔' },
    { id: 3, nombre: 'Alitas', icono: '🔥' },
    { id: 4, nombre: 'Extras', icono: '🍟' },
    { id: 5, nombre: 'Combos', icono: '🎉' },
    { id: 6, nombre: 'Combos Familiares', icono: '👨‍👩‍👧‍👦' }
  ];
  productos = [
    {id:1,categoria_id:1,nombre:'Cuarto - Muslo',descripcion:'Porción de muslo de pollo frito crujiente',precio:1650,categoria_icono:'🍗'},
    {id:2,categoria_id:1,nombre:'Pechuga - Ala',descripcion:'Porción de pechuga con ala, pollo frito crujiente',precio:1850,categoria_icono:'🍗'},
    {id:3,categoria_id:1,nombre:'Super Taco',descripcion:'Taco grande con relleno especial de la casa',precio:1600,categoria_icono:'🌮'},
    {id:4,categoria_id:1,nombre:'Doraditas',descripcion:'Doraditas crujientes recién hechas',precio:800,categoria_icono:'🍟'},
    {id:5,categoria_id:1,nombre:'Burritos',descripcion:'Burrito relleno con los mejores ingredientes',precio:2000,categoria_icono:'🌯'},
    {id:6,categoria_id:1,nombre:'Aros de Cebolla',descripcion:'Aros de cebolla empanizados y fritos',precio:2000,categoria_icono:'🧅'},
    {id:7,categoria_id:1,nombre:'Palitos de Queso',descripcion:'Palitos de queso fundido empanizados',precio:1200,categoria_icono:'🧀'},
    {id:8,categoria_id:1,nombre:'Salchipapas',descripcion:'Papas fritas con salchicha y salsas',precio:1500,categoria_icono:'🌭'},
    {id:9,categoria_id:1,nombre:'Ravioles',descripcion:'Ravioles fritos con salsa especial',precio:1500,categoria_icono:'🥟'},
    {id:10,categoria_id:2,nombre:'Hamburguesa Sencilla',descripcion:'Pan · Torta pequeña · Queso',precio:1000,categoria_icono:'🍔'},
    {id:11,categoria_id:2,nombre:'Hamburguesa Pollo',descripcion:'Pan · Torta de Pollo · Jamón · Cebolla · Pepino · Queso · Salsas',precio:2000,categoria_icono:'🍔'},
    {id:12,categoria_id:2,nombre:'Hamburguesa ¼ Libra',descripcion:'Pan · Torta ¼ Libra · Jamón · Cebolla · Pepino · Queso · Salsas',precio:2000,categoria_icono:'🍔'},
    {id:13,categoria_id:2,nombre:'Hamburguesa ½ Libra',descripcion:'Pan · 2 Tortas · 2 Quesos · 2 Jamón · Cebolla · Pepino · Carne Mechada · Salsas',precio:3500,categoria_icono:'🍔'},
    {id:14,categoria_id:2,nombre:'Hamburguesa ¼ Libra Bacon',descripcion:'Pan · Torta ¼ Libra · Tocino · Queso · Cebolla · Pepino · Salsas',precio:2500,categoria_icono:'🥓'},
    {id:15,categoria_id:3,nombre:'6 Alitas',descripcion:'Salsa a escoger: BBQ · Mostaza Miel · Buffalo',precio:3350,categoria_icono:'🔥'},
    {id:16,categoria_id:3,nombre:'12 Alitas',descripcion:'Salsa a escoger: BBQ · Mostaza Miel · Buffalo',precio:6000,categoria_icono:'🔥'},
    {id:17,categoria_id:3,nombre:'24 Alitas',descripcion:'Salsa a escoger: BBQ · Mostaza Miel · Buffalo',precio:11500,categoria_icono:'🔥'},
    {id:18,categoria_id:4,nombre:'Papas Fritas',descripcion:'Papas fritas crujientes al estilo de la casa',precio:3200,categoria_icono:'🍟'},
    {id:19,categoria_id:4,nombre:'Papa Nachos',descripcion:'Papas estilo nachos con salsas especiales',precio:2500,categoria_icono:'🥔'},
    {id:20,categoria_id:4,nombre:'Nachos con Carne',descripcion:'Nachos cargados con carne mechada y toppings',precio:1900,categoria_icono:'🌽'},
    {id:21,categoria_id:5,nombre:'Combo Pechuga - Ala',descripcion:'Pechuga + Ala · Papas Fritas · Refresco 500ml',precio:3200,categoria_icono:'🍗'},
    {id:22,categoria_id:5,nombre:'Combo Muslo - Cuarto',descripcion:'Muslo + Cuarto · Papas Fritas · Refresco 500ml',precio:2750,categoria_icono:'🍗'},
    {id:23,categoria_id:5,nombre:'Combo Hamburguesa ¼',descripcion:'Hamb. ¼ Libra · Papas Fritas · Refresco 500ml',precio:3100,categoria_icono:'🍔'},
    {id:24,categoria_id:5,nombre:'Combo Taco',descripcion:'Super Taco · Papas Fritas · Refresco 500ml',precio:2300,categoria_icono:'🌮'},
    {id:25,categoria_id:5,nombre:'Combo Ravioli',descripcion:'Ravioles · Papas Fritas · Refresco 500ml',precio:2300,categoria_icono:'🥟'},
    {id:26,categoria_id:6,nombre:'Combo 8 Piezas',descripcion:'8 piezas de pollo · Papa Grande · Platanitos · Refresco 2L',precio:8900,categoria_icono:'🎉'},
    {id:27,categoria_id:6,nombre:'Combo 10 Piezas',descripcion:'10 piezas · Papa Grande · Platanitos · Tortillas · Refresco 2L',precio:13300,categoria_icono:'🎉'},
    {id:28,categoria_id:6,nombre:'Combo 16 Piezas',descripcion:'16 piezas · Papas Fritas · Platanitos · Tortillas · Refresco 2L',precio:4450,categoria_icono:'👨‍👩‍👧‍👦'},
    {id:29,categoria_id:6,nombre:'Combo Alitas Personal',descripcion:'Alitas · Papas Fritas · Refresco 500ml · Salsa a escoger',precio:13500,categoria_icono:'🔥'},
    {id:30,categoria_id:6,nombre:'Combo Alitas Familiar',descripcion:'Alitas · Papas Fritas Grandes · Refresco 2L · Salsa a escoger',precio:13500,categoria_icono:'🏆'}
  ];
  renderTabs();
  if (categorias.length) renderCategoria(categorias[0].id);
}

// Render tabs
function renderTabs() {
  const tabs = document.getElementById('tabs');
  if (!tabs) return;
  tabs.innerHTML = categorias.map((cat, i) =>
    `<button class="tab ${i===0?'on':''}" onclick="cambiarTab(${cat.id}, this)">
      ${cat.icono} ${cat.nombre}
    </button>`
  ).join('');
}

// Cambiar tab
function cambiarTab(catId, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('on'));
  btn.classList.add('on');
  renderCategoria(catId);
  catActiva = catId;
}

// Render productos de una categoría
function renderCategoria(catId) {
  const container = document.getElementById('menuContainer');
  if (!container) return;
  const prods = productos.filter(p => p.categoria_id === catId);
  const cat = categorias.find(c => c.id === catId);

  container.innerHTML = `
    <div class="cat show">
      <div class="mgrid">
        ${prods.map(p => `
          <div class="mcard" id="card-${p.id}">
            <div class="mc-ico">${p.categoria_icono || cat?.icono || '🍽️'}</div>
            <div class="mc-tag">${cat?.nombre || ''}</div>
            <div class="mc-name">${p.nombre}</div>
            <div class="mc-desc">${p.descripcion || ''}</div>
            <div class="mc-price">¢${Number(p.precio).toLocaleString('es-CR')}</div>
            <button class="mc-btn" id="btn-${p.id}" onclick="agregarCarrito(${p.id})">
              🛒 Agregar al pedido
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Agregar al carrito
function agregarCarrito(prodId) {
  const prod = productos.find(p => p.id === prodId);
  if (!prod) return;

  const existe = carrito.find(i => i.id === prodId);
  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({ ...prod, cantidad: 1 });
  }

  actualizarCarrito();
  mostrarToast(`✅ ${prod.nombre} agregado`);

  const btn = document.getElementById('btn-' + prodId);
  if (btn) {
    btn.textContent = `✅ En tu pedido (${carrito.find(i=>i.id===prodId).cantidad})`;
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = '🛒 Agregar al pedido';
      btn.classList.remove('added');
    }, 2000);
  }
}

// Actualizar carrito UI
function actualizarCarrito() {
  const badge = document.getElementById('cbadge');
  const cart = document.getElementById('floatCart');
  const total = carrito.reduce((s, i) => s + i.cantidad, 0);
  if (badge) badge.textContent = total;
  if (cart) cart.classList.toggle('show', total > 0);
}

// Limpiar carrito
function limpiarCarrito() {
  carrito = [];
  actualizarCarrito();
  mostrarToast('🗑️ Carrito limpiado');
}

// Enviar pedido por WhatsApp
function enviarPedido() {
  if (!carrito.length) return;
  let msg = 'Hola! Quiero hacer un pedido 🍗%0A%0A';
  let total = 0;
  carrito.forEach((item, i) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    msg += `${i+1}. ${item.nombre} x${item.cantidad} - ¢${subtotal.toLocaleString('es-CR')}%0A`;
  });
  msg += `%0A💰 Total estimado: ¢${total.toLocaleString('es-CR')}%0A%0A¡Gracias!`;
  window.open(`https://wa.me/${WA}?text=${msg}`, '_blank');
}

// Enviar formulario contacto
function sendWA() {
  const name = document.getElementById('cname')?.value.trim();
  const tel = document.getElementById('ctel')?.value.trim();
  const dir = document.getElementById('cdir')?.value.trim();
  const msg = document.getElementById('cmsg')?.value.trim();
  if (!name || !msg) { alert('Por favor completá tu nombre y pedido'); return; }
  const text = `Hola Pollos El Pueblo! 🍗%0A%0ANombre: ${encodeURIComponent(name)}%0ATel: ${encodeURIComponent(tel)}%0ADirección: ${encodeURIComponent(dir)}%0A%0APedido:%0A${encodeURIComponent(msg)}%0A%0A¡Gracias!`;
  window.open(`https://wa.me/${WA}?text=${text}`, '_blank');
}

// Menú móvil
function toggleMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

// Toast
function mostrarToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// Scroll navbar
function initScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.style.boxShadow = window.scrollY > 50 ? '0 4px 20px rgba(230,48,0,0.3)' : 'none';
  });
}

// Animaciones al hacer scroll
function initObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.why-card, .mcard, .citem').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}
