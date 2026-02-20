/**
 * Foto Sonido - JavaScript interactivo
 * Carrito, slider, mega menú, búsqueda, productos (imagen + descripción en la misma página)
 */

// ==================== DATOS DE PRODUCTOS (fotos, descripción, todo en la misma página)
// Cada producto tiene images[] para galería interactiva
const PRODUCTS = [
  { id: 1, name: 'Smart TV Samsung 55" 4K UHD', description: 'Pantalla Crystal UHD 4K, Tizen OS, HDR10+, diseño sin bordes. Incluye control remoto solar. Experiencia cinematográfica en casa con colores vivos y sonido envolvente.', price: 649.99, oldPrice: 799.99, discount: 19, category: 'Televisores', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&h=600&fit=crop'] },
  { id: 2, name: 'Soundbar LG SN8YG', description: 'Sonido Dolby Atmos, subwoofer inalámbrico, compatible con Alexa y Google Assistant. Conexión HDMI e inalámbrica. Transforma tu sala en un cine.', price: 299.99, oldPrice: 399.99, discount: 25, category: 'Audio', image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop'] },
  { id: 3, name: 'Nevera Samsung French Door', description: 'Dispensador de agua y hielo, Family Hub con pantalla táctil, tecnología No Frost. Capacidad 623L. Diseño elegante que se integra a tu cocina.', price: 1299.99, oldPrice: 1499.99, discount: 13, category: 'Electrodomésticos', image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc4?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1571175443880-49e1d25b2bc4?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&h=600&fit=crop'] },
  { id: 4, name: 'iPhone 15 Pro 256GB', description: 'Chip A17 Pro, cámara 48MP, titanio, Dynamic Island. iOS 17. Pantalla Super Retina XDR. El smartphone más potente de Apple.', price: 1099.99, oldPrice: 1199.99, discount: 8, category: 'Celulares', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1611472173362-3f53dbd65d80?w=600&h=600&fit=crop'] },
  { id: 5, name: 'PlayStation 5 Slim', description: 'Consola PS5 Slim con 1TB SSD, lector de discos incluido. Incluye un juego digital. Ray tracing y audio 3D. La nueva generación de juegos.', price: 449.99, oldPrice: 499.99, discount: 10, category: 'Gaming', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&h=600&fit=crop'] },
  { id: 6, name: 'Auriculares Sony WH-1000XM5', description: 'Cancelación de ruido líder, 30h de batería, multipoint. Los mejores para viajes. Sonido de estudio y comodidad durante horas.', price: 279.99, oldPrice: 349.99, discount: 20, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop'] },
  { id: 7, name: 'Monitor LG 27" 4K IPS', description: 'Panel IPS 4K UHD, HDR10, 99% sRGB. Ideal para diseño y oficina. Conexión USB-C. Colores precisos y ángulos de visión amplios.', price: 349.99, oldPrice: 429.99, discount: 19, category: 'Accesorios', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=600&h=600&fit=crop'] },
  { id: 8, name: 'Lavadora Samsung 18kg', description: 'Carga frontal, AddWash, tecnología QuickDrive. Ahorro de agua y energía. Panel digital intuitivo y múltiples programas.', price: 599.99, oldPrice: 699.99, discount: 14, category: 'Electrodomésticos', image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop'] },
  { id: 9, name: 'Samsung Galaxy S24 Ultra', description: 'Pantalla Dynamic AMOLED 2X, S Pen incluido, cámara 200MP. IA integrada. Batería de larga duración y carga rápida.', price: 999.99, oldPrice: 1099.99, discount: 9, category: 'Celulares', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop'] },
  { id: 10, name: 'Xbox Series X 1TB', description: 'Consola más potente de Xbox. 4K 120fps, Quick Resume, retrocompatibilidad. Incluye Game Pass trial. Velocidad y potencia.', price: 499.99, oldPrice: 549.99, discount: 9, category: 'Gaming', image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=600&fit=crop'] },
  { id: 11, name: 'Televisor LG OLED 65"', description: 'OLED 4K, Dolby Vision IQ, webOS. Negros perfectos y colores vivos. Alpha 9 Gen6. Diseño ultra delgado.', price: 1499.99, oldPrice: 1799.99, discount: 17, category: 'Televisores', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=600&fit=crop'] },
  { id: 12, name: 'Parlante JBL Charge 5', description: 'Bluetooth 5.1, resistencia al agua IP67, 20h de reproducción. Powerbank integrado. Sonido potente en cualquier lugar.', price: 149.99, oldPrice: 179.99, discount: 17, category: 'Audio', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop', images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&h=600&fit=crop'] },
];

// ==================== ESTADO DEL CARRITO
let cart = [];

// ==================== RENDER PRODUCTOS (misma página: fotos, descripción completa, cantidad, carrito)
function renderProducts() {
  var grid = document.getElementById('productGrid');
  if (!grid) return;

  var html = '';
  PRODUCTS.forEach(function (p) {
    var imgs = p.images && p.images.length ? p.images : [p.image];
    var thumbs = imgs.map(function (url, i) {
      return '<button type="button" class="product-thumb flex-shrink-0 w-14 h-14 md:w-16 md:h-16 border-2 border-border overflow-hidden bg-surface hover:border-gold focus:border-gold transition-colors' + (i === 0 ? ' border-gold' : '') + '" data-id="' + p.id + '" data-index="' + i + '" data-src="' + url + '" aria-label="Ver imagen ' + (i + 1) + '"><img src="' + url + '" alt="" class="w-full h-full object-cover"></button>';
    }).join('');
    html +=
      '<article class="product-block border border-border bg-surface rounded-sm overflow-hidden" data-product-id="' + p.id + '">' +
        '<div class="flex flex-col md:flex-row">' +
          '<div class="product-gallery md:w-2/5 lg:w-2/5 flex flex-col p-4 md:p-6">' +
            '<div class="product-gallery-main relative aspect-square overflow-hidden bg-dark rounded-sm mb-3 cursor-pointer" role="button" tabindex="0" aria-label="Ver información del producto">' +
              '<img src="' + imgs[0] + '" alt="' + p.name + '" class="product-main-img w-full h-full object-cover transition-opacity duration-300">' +
              (p.discount ? '<span class="absolute top-2 left-2 px-2 py-0.5 text-[10px] uppercase tracking-wider bg-gold text-dark font-semibold">-' + p.discount + '%</span>' : '') +
            '</div>' +
            '<div class="flex gap-2 overflow-x-auto pb-1">' + thumbs + '</div>' +
          '</div>' +
          '<div class="product-info flex-1 p-4 md:p-6 flex flex-col">' +
            '<p class="text-gold text-xs uppercase tracking-wider mb-1">' + p.category + '</p>' +
            '<h3 class="font-display text-xl md:text-2xl font-semibold text-stone-100 mb-3">' + p.name + '</h3>' +
            '<p class="product-description-full text-stone-400 text-sm leading-relaxed mb-4">' + p.description + '</p>' +
            '<div class="flex items-baseline gap-2 mb-4">' +
              '<span class="text-stone-100 text-lg font-medium">$' + p.price.toFixed(2) + '</span>' +
              (p.oldPrice ? '<span class="text-stone-600 text-sm line-through">$' + p.oldPrice.toFixed(2) + '</span>' : '') +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-4 mt-auto">' +
              '<div class="flex items-center border border-border">' +
                '<button type="button" class="product-qty-minus w-10 h-10 text-stone-400 hover:text-gold hover:bg-surface transition-colors" data-id="' + p.id + '" aria-label="Menos">−</button>' +
                '<input type="number" min="1" max="99" value="1" class="product-qty-input w-12 h-10 text-center bg-dark border-x border-border text-stone-200 text-sm focus:outline-none focus:border-gold/50" data-id="' + p.id + '">' +
                '<button type="button" class="product-qty-plus w-10 h-10 text-stone-400 hover:text-gold hover:bg-surface transition-colors" data-id="' + p.id + '" aria-label="Más">+</button>' +
              '</div>' +
              '<button type="button" class="add-to-cart-btn px-6 py-3 border border-gold text-gold text-sm uppercase tracking-wider hover:bg-gold hover:text-dark transition-all duration-200" data-id="' + p.id + '">Añadir al carrito</button>' +
              '<span class="product-added-msg hidden text-gold text-sm" data-id="' + p.id + '">✓ Añadido</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
  });
  grid.innerHTML = html;

  // Función: hacer scroll a la información del producto en la página
  function scrollToProductInfo(block) {
    if (!block) return;
    var info = block.querySelector('.product-info');
    if (info) info.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // Galería: clic en miniatura cambia imagen principal y carga/muestra la información en la página
  grid.querySelectorAll('.product-thumb').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = parseInt(btn.getAttribute('data-id'), 10);
      var src = btn.getAttribute('data-src');
      var block = grid.querySelector('.product-block[data-product-id="' + id + '"]');
      if (!block) return;
      var mainImg = block.querySelector('.product-main-img');
      if (mainImg) mainImg.src = src;
      block.querySelectorAll('.product-thumb').forEach(function (t) {
        t.classList.toggle('border-gold', t.getAttribute('data-src') === src);
        t.classList.toggle('border-border', t.getAttribute('data-src') !== src);
      });
      scrollToProductInfo(block);
    });
  });

  // Clic en la imagen principal: cargar y mostrar la información del producto en la página
  grid.addEventListener('click', function (e) {
    var galleryMain = e.target.closest('.product-gallery-main');
    if (galleryMain) {
      var block = galleryMain.closest('.product-block');
      scrollToProductInfo(block);
    }
  });
  grid.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var galleryMain = e.target.closest('.product-gallery-main');
    if (galleryMain) {
      e.preventDefault();
      var block = galleryMain.closest('.product-block');
      scrollToProductInfo(block);
    }
  });

  // Cantidad: +/- y input
  grid.querySelectorAll('.product-qty-minus').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-id');
      var input = grid.querySelector('.product-qty-input[data-id="' + id + '"]');
      if (input) {
        var v = Math.max(1, parseInt(input.value, 10) - 1);
        input.value = v;
      }
    });
  });
  grid.querySelectorAll('.product-qty-plus').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-id');
      var input = grid.querySelector('.product-qty-input[data-id="' + id + '"]');
      if (input) {
        var v = Math.min(99, parseInt(input.value, 10) + 1);
        input.value = v;
      }
    });
  });
  grid.querySelectorAll('.product-qty-input').forEach(function (input) {
    input.addEventListener('change', function () {
      var v = parseInt(this.value, 10);
      if (isNaN(v) || v < 1) this.value = 1;
      else if (v > 99) this.value = 99;
    });
  });

  // Añadir al carrito (con cantidad)
  grid.querySelectorAll('.add-to-cart-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = parseInt(btn.getAttribute('data-id'), 10);
      var block = grid.querySelector('.product-block[data-product-id="' + id + '"]');
      var qtyInput = block ? block.querySelector('.product-qty-input') : null;
      var qty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
      addToCart(id, qty);
      var msg = block ? block.querySelector('.product-added-msg[data-id="' + id + '"]') : null;
      if (msg) {
        msg.classList.remove('hidden');
        setTimeout(function () { msg.classList.add('hidden'); }, 2000);
      }
    });
  });
}

// ==================== CARRITO: agregar (con cantidad)
function addToCart(productId, qty) {
  if (qty == null || qty < 1) qty = 1;
  var product = PRODUCTS.find(function (p) { return p.id === productId; });
  if (!product) return;
  var existing = cart.find(function (i) { return i.id === productId; });
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push(Object.assign({}, product, { qty: qty }));
  }
  updateCartUI();
  openCart();
}

// ==================== CARRITO: eliminar
function removeFromCart(productId) {
  cart = cart.filter(function (i) { return i.id !== productId; });
  updateCartUI();
}

// ==================== CARRITO: actualizar cantidad
function updateQty(productId, delta) {
  var item = cart.find(function (i) { return i.id === productId; });
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else updateCartUI();
}

// ==================== CARRITO: UI
function updateCartUI() {
  var countEl = document.getElementById('cartCount');
  var itemsEl = document.getElementById('cartItems');
  var emptyEl = document.getElementById('cartEmpty');
  var footerEl = document.getElementById('cartFooter');
  var subtotalEl = document.getElementById('cartSubtotal');
  if (!countEl || !itemsEl) return;

  var totalQty = cart.reduce(function (sum, i) { return sum + i.qty; }, 0);
  countEl.textContent = totalQty;

  if (cart.length === 0) {
    emptyEl.classList.remove('hidden');
    footerEl.classList.add('hidden');
    itemsEl.innerHTML = '<p class="text-stone-500 text-center py-12 text-sm" id="cartEmpty">Tu carrito está vacío</p>';
    return;
  }

  emptyEl.classList.add('hidden');
  footerEl.classList.remove('hidden');
  var subtotal = cart.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
  subtotalEl.textContent = '$' + subtotal.toFixed(2);
  itemsEl.innerHTML = cart.map(function (item) {
    return (
      '<div class="flex gap-4 py-4 border-b border-border last:border-0" data-id="' + item.id + '">' +
        '<img src="' + item.image + '" alt="" class="w-20 h-20 object-cover flex-shrink-0 bg-dark">' +
        '<div class="flex-1 min-w-0">' +
          '<h4 class="font-medium text-stone-200 truncate text-sm">' + item.name + '</h4>' +
          '<p class="text-gold font-medium text-sm">$' + item.price.toFixed(2) + '</p>' +
          '<div class="flex items-center gap-2 mt-1">' +
            '<button type="button" class="cart-qty-minus w-7 h-7 border border-border text-stone-400 hover:text-gold flex items-center justify-center text-sm" data-id="' + item.id + '">−</button>' +
            '<span class="cart-qty font-medium w-6 text-center text-stone-300 text-sm">' + item.qty + '</span>' +
            '<button type="button" class="cart-qty-plus w-7 h-7 border border-border text-stone-400 hover:text-gold flex items-center justify-center text-sm" data-id="' + item.id + '">+</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="cart-remove text-stone-500 hover:text-gold p-1 text-sm" data-id="' + item.id + '" aria-label="Eliminar">✕</button>' +
      '</div>'
    );
  }).join('');

  itemsEl.querySelectorAll('.cart-qty-minus').forEach(function (btn) {
    btn.addEventListener('click', function () { updateQty(parseInt(btn.getAttribute('data-id'), 10), -1); });
  });
  itemsEl.querySelectorAll('.cart-qty-plus').forEach(function (btn) {
    btn.addEventListener('click', function () { updateQty(parseInt(btn.getAttribute('data-id'), 10), 1); });
  });
  itemsEl.querySelectorAll('.cart-remove').forEach(function (btn) {
    btn.addEventListener('click', function () { removeFromCart(parseInt(btn.getAttribute('data-id'), 10)); });
  });
}

// ==================== CARRITO: abrir/cerrar
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// ==================== BÚSQUEDA
function initSearch() {
  var form = document.getElementById('searchForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = document.getElementById('searchInput').value.trim();
      if (q) {
        var productosEl = document.getElementById('productos');
        if (productosEl) productosEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

// ==================== MEGA MENÚ
function initMegaMenu() {
  var categoriesTrigger = document.getElementById('categoriesTrigger');
  var megaMenu = document.getElementById('megaMenu');
  if (categoriesTrigger && megaMenu) {
    categoriesTrigger.addEventListener('click', function () { megaMenu.classList.toggle('open'); });
    categoriesTrigger.addEventListener('mouseenter', function () { megaMenu.classList.add('open'); });
    megaMenu.addEventListener('mouseleave', function () { megaMenu.classList.remove('open'); });
  }
}

// ==================== HERO SLIDER
function initHeroSlider() {
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.slider-dot');
  var currentSlide = 0;
  var totalSlides = slides.length;

  function goToSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === currentSlide);
      s.classList.add('hero-slide');
    });
    dots.forEach(function (d, i) {
      d.classList.toggle('bg-opacity-100', i === currentSlide);
      d.classList.toggle('bg-opacity-50', i !== currentSlide);
    });
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goToSlide(i); });
  });
  setInterval(function () { goToSlide(currentSlide + 1); }, 5000);
}

// ==================== FILTRO PRECIO (visual)
function initPriceFilter() {
  var priceRange = document.querySelector('input[type="range"]');
  var priceRangeValue = document.getElementById('priceRangeValue');
  if (priceRange && priceRangeValue) {
    priceRange.addEventListener('input', function () {
      priceRangeValue.textContent = '$' + Number(priceRange.value).toLocaleString();
    });
  }
}

// ==================== NEWSLETTER
function initNewsletter() {
  var form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('¡Gracias por suscribirte! Te enviaremos las mejores ofertas.');
    });
  }
}

// ==================== EVENTOS CARRITO
function initCartEvents() {
  var cartToggle = document.getElementById('cartToggle');
  var cartClose = document.getElementById('cartClose');
  var cartOverlay = document.getElementById('cartOverlay');
  if (cartToggle) cartToggle.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
}

// ==================== INICIO
function init() {
  renderProducts();
  initCartEvents();
  initSearch();
  initMegaMenu();
  initHeroSlider();
  initPriceFilter();
  initNewsletter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
