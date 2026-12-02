const dbDeportes = {
  futbol: {
    recomendaciones: [
      { prenda: "Tachones de Fútbol Pro", talla: "26", precio: 1200, desc: "Kit Pro: Tachones en número 26 + Jersey Transpirable + Shorts." },
      { prenda: "Jersey Deportivo DryFit", talla: "CH", precio: 450, desc: "Kit Entrenamiento: Playera en talla chica + Espinilleras + Tenis." }
    ],
    items: [
      { id: 1, name: "Tachones de Fútbol Pro", price: 1200, img: "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=400&q=80" },
      { id: 2, name: "Jersey Deportivo DryFit", price: 450, img: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&q=80" },
      { id: 3, name: "Espinilleras Anatómicas", price: 280, img: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=400&q=80" },
      { id: 4, name: "Balón de Fútbol Profesional", price: 650, img: "https://images.unsplash.com/photo-1614632537456-7468770f7d91?auto=format&fit=crop&w=400&q=80" },
      { id: 5, name: "Shorts de Fútbol Ligeros", price: 320, img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=400&q=80" },
      { id: 6, name: "Medias de Compresión Largas", price: 180, img: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=400&q=80" },
      { id: 7, name: "Guantes de Portero Pro", price: 850, img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80" },
      { id: 8, name: "Camiseta Térmica Interior", price: 400, img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=400&q=80" },
      { id: 9, name: "Mochila Porta Balón", price: 700, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  basketball: {
    recomendaciones: [
      { prenda: "Tenis High-Top Basket", talla: "26", precio: 1650, desc: "Kit Superior: Tenis número 26 con amortiguación + Jersey." },
      { prenda: "Short Holgado Malla", talla: "M", precio: 350, desc: "Kit Urbano: Short holgado de malla + Sudadera ligera." }
    ],
    items: [
      { id: 3, name: "Short Holgado Malla", price: 350, img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  running: {
    recomendaciones: [
      { prenda: "Playera Reflectante", talla: "CH", precio: 380, desc: "Kit Maratón: Playera reflectante talla chica + Tenis ligeros." },
      { prenda: "Tenis Running Carbono", talla: "26", precio: 1550, desc: "Kit Ligero: Tenis número 26 + Shorts con malla interna." }
    ],
    items: [
      { id: 6, name: "Playera Reflectante", price: 380, img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  gym: {
    recomendaciones: [
      { prenda: "Guantes de Entrenamiento", talla: "M", precio: 250, desc: "Kit Fuerza: Guantes con agarre + Playera de compresión." },
      { prenda: "Camiseta Tank Gym", talla: "CH", precio: 340, desc: "Kit Hypertrophy: Camiseta sin mangas talla chica + Pants." }
    ],
    items: [
      { id: 8, name: "Guantes de Entrenamiento", price: 250, img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  tenis: {
    recomendaciones: [
      { prenda: "Polo Deportivo Tenis", talla: "M", precio: 550, desc: "Kit Pro Court: Polo antisudor + Shorts con bolsas." },
      { prenda: "Tenis Corte Lateral", talla: "26", precio: 1150, desc: "Kit Ajustado: Tenis número 26 + Gorra visera." }
    ],
    items: [
      { id: 9, name: "Polo Deportivo Tenis", price: 550, img: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  natacion: {
    recomendaciones: [
      { prenda: "Goggles de Natación Antiempañante", talla: "Unitalla", precio: 300, desc: "Kit Hidrodinámico: Goggles antirreflejo + Gorro de silicona." },
      { prenda: "Traje de Baño Pro", talla: "CH", precio: 520, desc: "Kit Entrenamiento: Traje resistencia al cloro talla chica." }
    ],
    items: [
      { id: 10, name: "Goggles de Natación Antiempañante", price: 300, img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  ciclismo: {
    recomendaciones: [
      { prenda: "Jersey Ciclismo Aerodinámico", talla: "M", precio: 850, desc: "Kit Ruta: Jersey con bolsillos traseros + Bib short." },
      { prenda: "Guantes Ciclismo Gel", talla: "CH", precio: 390, desc: "Kit MTB: Guantes acolchados talla chica + Rompevientos." }
    ],
    items: [
      { id: 11, name: "Jersey Ciclismo Aerodinámico", price: 850, img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=400&q=80" }
    ]
  }
};

const dbCuidadoPerro = {
  camisas: {
    recomendaciones: [
      { prenda: "Camisa Cuadros Cuidado con el Perro", talla: "CH", precio: 490, desc: "Marca Mexicana: Camisa casual talla chica de algodón." },
      { prenda: "Camisa Oxford Clásica CCP", talla: "M", precio: 540, desc: "Estilo casual mexicano para uso diario." }
    ],
    items: [
      { id: 201, name: "Camisa Cuadros Cuidado con el Perro", price: 490, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80" },
      { id: 202, name: "Camisa Franela Roja CCP", price: 520, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80" },
      { id: 203, name: "Camisa Manga Corta Estampada CCP", price: 420, img: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  pantalones: {
    recomendaciones: [
      { prenda: "Jeans Mezclilla Slim CCP", talla: "28", precio: 680, desc: "Marca Mexicana: Mezclilla resistente en talla 28." },
      { prenda: "Pantalón Cargo Gabardina CCP", talla: "30", precio: 720, desc: "Estilo urbano con bolsas laterales." }
    ],
    items: [
      { id: 204, name: "Jeans Mezclilla Slim CCP", price: 680, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80" },
      { id: 205, name: "Pantalón Cargo Gabardina CCP", price: 720, img: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=400&q=80" },
      { id: 206, name: "Jogger Algodón Cuidado con el Perro", price: 560, img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  chamarras: {
    recomendaciones: [
      { prenda: "Chamarra Mezclilla Clásica CCP", talla: "M", precio: 990, desc: "Marca Mexicana: Chamarra de mezclilla con botones metálicos." },
      { prenda: "Sudadera Hoodie CCP", talla: "CH", precio: 640, desc: "Sudadera con gorro en talla chica." }
    ],
    items: [
      { id: 207, name: "Chamarra Mezclilla Clásica CCP", price: 990, img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=400&q=80" },
      { id: 208, name: "Sudadera Hoodie CCP", price: 640, img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80" },
      { id: 209, name: "Tenis Urbanos CCP", price: 890, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80" }
    ]
  }
};

const dbModa = {
  casual: {
    recomendaciones: [
      { prenda: "Playera Básica de Algodón", talla: "CH", precio: 300, desc: "Kit Casual: Playera básica en talla chica + Pants." },
      { prenda: "Tenis Urbanos Blancos", talla: "26", precio: 900, desc: "Kit Diario: Tenis en número 26 + Sudadera Hoodie." }
    ],
    items: [
      { id: 101, name: "Sudadera Hoodie Urban", price: 750, img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80" },
      { id: 102, name: "Pants Casual Sport", price: 600, img: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=400&q=80" },
      { id: 103, name: "Playera Básica de Algodón", price: 300, img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80" },
      { id: 104, name: "Chamarra de Mezclilla Casual", price: 1100, img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=400&q=80" },
      { id: 105, name: "Tenis Urbanos Blancos", price: 900, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80" },
      { id: 106, name: "Jogger de Felpa Cómodo", price: 550, img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80" },
      { id: 107, name: "Gorra Casual Trucker", price: 250, img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80" },
      { id: 108, name: "Camisa Casual de Lino", price: 650, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80" },
      { id: 109, name: "Mochila Casual Escolar", price: 800, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  urbano: {
    recomendaciones: [
      { prenda: "Chamarra Bomber Estilo Urbano", talla: "M", precio: 950, desc: "Kit Streetwear: Chamarra Bomber + Pantalón Cargo." },
      { prenda: "Gorra Casual Trucker", talla: "CH", precio: 250, desc: "Kit Nocturno: Gorra en talla chica + Sudadera." }
    ],
    items: [
      { id: 110, name: "Chamarra Bomber Estilo Urbano", price: 950, img: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=400&q=80" }
    ]
  }
};

let ventasTotalesSerie = [0, 0, 0, 0];
let reembolsosSerie = [0, 0, 0, 0];

let deporteActual = 'futbol';
let indexRecSports = 0;

let ccpActual = 'camisas';
let indexRecCcp = 0;

let modaActual = 'casual';
let indexRecFashion = 0;

let carritoCompras = [];
let comprasRealizadas = [];
let registroVentasTabla = [];
let contadorFolioVenta = 1;
let usuarioActivo = 'Cliente';

function entrarTienda() {
  let inputUser = document.getElementById('username');
  if (inputUser && inputUser.value.trim()) {
    usuarioActivo = inputUser.value.trim();
  }

  let loginScreen = document.getElementById('login-screen');
  let appScreen = document.getElementById('app-screen');
  if (loginScreen) loginScreen.style.display = 'none';
  if (appScreen) {
    appScreen.classList.add('visible');
    appScreen.style.display = 'block';
  }
  cambiarVista('hub');
  renderizarGraficas();
  renderizarTablaVentas();
}

document.addEventListener('DOMContentLoaded', () => {
  let loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      entrarTienda();
    });
  }
  renderizarTablaVentas();
});

function cambiarVista(vistaDestino) {
  let vHub = document.getElementById('view-hub');
  let vSports = document.getElementById('view-sports');
  let vCcp = document.getElementById('view-ccp');
  let vFashion = document.getElementById('view-fashion');

  if (vHub) vHub.style.display = 'none';
  if (vSports) vSports.style.display = 'none';
  if (vCcp) vCcp.style.display = 'none';
  if (vFashion) vFashion.style.display = 'none';

  if (vistaDestino === 'hub' && vHub) {
    vHub.style.display = 'block';
    renderizarTablaVentas();
  } else if (vistaDestino === 'deportiva' && vSports) {
    vSports.style.display = 'block';
    seleccionarDeporte('futbol');
  } else if (vistaDestino === 'ccp' && vCcp) {
    vCcp.style.display = 'block';
    seleccionarCcp('camisas');
  } else if (vistaDestino === 'moda' && vFashion) {
    vFashion.style.display = 'block';
    seleccionarModa('casual');
  }
}

function seleccionarDeporte(keyDeporte, eventoClick) {
  deporteActual = keyDeporte;
  indexRecSports = 0;

  document.querySelectorAll('#view-sports .sport-tab').forEach(el => el.classList.remove('active'));
  if (eventoClick && eventoClick.target) {
    eventoClick.target.classList.add('active');
  } else {
    let t = document.querySelector(`#view-sports .sport-tab[onclick*="'${keyDeporte}'"]`);
    if (t) t.classList.add('active');
  }

  refrescarRecSports();
  pintarCatalogo(dbDeportes[keyDeporte].items, 'products-container-sports', 'deportiva');
}

function refrescarRecSports() {
  let rec = dbDeportes[deporteActual].recomendaciones[indexRecSports];
  let titleEl = document.getElementById('rec-title-sports');
  let descEl = document.getElementById('rec-desc-sports');
  if (titleEl) titleEl.innerText = `Recomendación: ${rec.prenda} (Talla/No. ${rec.talla}) - $${rec.precio}`;
  if (descEl) descEl.innerText = rec.desc;
}

function seleccionarCcp(keyCcp, eventoClick) {
  ccpActual = keyCcp;
  indexRecCcp = 0;

  document.querySelectorAll('#view-ccp .sport-tab').forEach(el => el.classList.remove('active'));
  if (eventoClick && eventoClick.target) {
    eventoClick.target.classList.add('active');
  } else {
    let t = document.querySelector(`#view-ccp .sport-tab[onclick*="'${keyCcp}'"]`);
    if (t) t.classList.add('active');
  }

  refrescarRecCcp();
  pintarCatalogo(dbCuidadoPerro[keyCcp].items, 'products-container-ccp', 'ccp');
}

function refrescarRecCcp() {
  let rec = dbCuidadoPerro[ccpActual].recomendaciones[indexRecCcp];
  let titleEl = document.getElementById('rec-title-ccp');
  let descEl = document.getElementById('rec-desc-ccp');
  if (titleEl) titleEl.innerText = `Cuidado con el Perro: ${rec.prenda} (Talla/No. ${rec.talla}) - $${rec.precio}`;
  if (descEl) descEl.innerText = rec.desc;
}

function seleccionarModa(keyModa, eventoClick) {
  modaActual = keyModa;
  indexRecFashion = 0;

  document.querySelectorAll('#view-fashion .sport-tab').forEach(el => el.classList.remove('active'));
  if (eventoClick && eventoClick.target) {
    eventoClick.target.classList.add('active');
  } else {
    let t = document.querySelector(`#view-fashion .sport-tab[onclick*="'${keyModa}'"]`);
    if (t) t.classList.add('active');
  }

  refrescarRecFashion();
  pintarCatalogo(dbModa[keyModa].items, 'products-container-fashion', 'moda');
}

function refrescarRecFashion() {
  let rec = dbModa[modaActual].recomendaciones[indexRecFashion];
  let titleEl = document.getElementById('rec-title-fashion');
  let descEl = document.getElementById('rec-desc-fashion');
  if (titleEl) titleEl.innerText = `Ropa a la Moda: ${rec.prenda} (Talla/No. ${rec.talla}) - $${rec.precio}`;
  if (descEl) descEl.innerText = rec.desc;
}

function generateAlternativeRecommendation(seccion) {
  if (seccion === 'sports') {
    let recs = dbDeportes[deporteActual].recomendaciones;
    indexRecSports = (indexRecSports + 1) % recs.length;
    refrescarRecSports();
  } else if (seccion === 'ccp') {
    let recs = dbCuidadoPerro[ccpActual].recomendaciones;
    indexRecCcp = (indexRecCcp + 1) % recs.length;
    refrescarRecCcp();
  } else {
    let recs = dbModa[modaActual].recomendaciones;
    indexRecFashion = (indexRecFashion + 1) % recs.length;
    refrescarRecFashion();
  }
}

function toggleEditarRecomendacion(seccion) {
  let panel = document.getElementById(`rec-edit-${seccion}`);
  if (!panel) return;
  let recActual = obtenerRecomendacionActiva(seccion);

  let prendaInput = document.getElementById(`rec-input-prenda-${seccion}`);
  let tallaInput = document.getElementById(`rec-input-talla-${seccion}`);
  let precioInput = document.getElementById(`rec-input-precio-${seccion}`);

  if (prendaInput) prendaInput.value = recActual.prenda;
  if (tallaInput) tallaInput.value = recActual.talla;
  if (precioInput) precioInput.value = recActual.precio;

  panel.style.display = panel.style.display === 'flex' ? 'none' : 'flex';
}

function obtenerRecomendacionActiva(seccion) {
  if (seccion === 'sports') {
    return dbDeportes[deporteActual].recomendaciones[indexRecSports];
  } else if (seccion === 'ccp') {
    return dbCuidadoPerro[ccpActual].recomendaciones[indexRecCcp];
  }
  return dbModa[modaActual].recomendaciones[indexRecFashion];
}

function guardarModificacionRecomendacion(seccion) {
  let recActual = obtenerRecomendacionActiva(seccion);
  let nuevaPrenda = document.getElementById(`rec-input-prenda-${seccion}`).value.trim();
  let nuevaTalla = document.getElementById(`rec-input-talla-${seccion}`).value.trim();
  let nuevoPrecio = parseFloat(document.getElementById(`rec-input-precio-${seccion}`).value);

  if (nuevaPrenda) recActual.prenda = nuevaPrenda;
  if (nuevaTalla) recActual.talla = nuevaTalla;
  if (!isNaN(nuevoPrecio) && nuevoPrecio > 0) recActual.precio = nuevoPrecio;
  recActual.desc = `Recomendación actualizada: ${recActual.prenda} en talla/número ${recActual.talla}.`;

  if (seccion === 'sports') refrescarRecSports();
  else if (seccion === 'ccp') refrescarRecCcp();
  else refrescarRecFashion();

  document.getElementById(`rec-edit-${seccion}`).style.display = 'none';
}

function aceptarYAgregarRecomendacion(seccion) {
  let recActual = obtenerRecomendacionActiva(seccion);
  let categoriaVenta = seccion === 'sports' ? 'deportiva' : (seccion === 'ccp' ? 'ccp' : 'moda');

  let existente = carritoCompras.find(
    item => item.name === recActual.prenda && item.size === recActual.talla && item.category === categoriaVenta
  );

  if (existente) {
    existente.qty += 1;
  } else {
    carritoCompras.push({
      id: `rec-${seccion}-${Date.now()}`,
      name: recActual.prenda,
      price: recActual.precio,
      size: recActual.talla,
      qty: 1,
      category: categoriaVenta
    });
  }

  actualizarUIcarrito();
  alert(`Recomendación confirmada: "${recActual.prenda}" (${recActual.talla}) enviada al carrito.`);
}

function pintarCatalogo(listaItems, contenedorId, categoriaVenta) {
  let caja = document.getElementById(contenedorId);
  if (!caja) return;
  let htmlContenido = "";

  for (let i = 0; i < listaItems.length; i++) {
    let prod = listaItems[i];
    htmlContenido += `
      <div class="product-card">
        <img src="${prod.img}" alt="${prod.name}">
        <div class="product-info">
          <h4>${prod.name}</h4>
          <div class="price">$${prod.price}</div>
        </div>
        <div class="product-controls">
          <div class="inline-controls">
            <select id="size-${categoriaVenta}-${prod.id}" class="select-custom">
              <option value="CH">Talla CH</option>
              <option value="S">Talla S</option>
              <option value="M" selected>Talla M</option>
              <option value="L">Talla L</option>
              <option value="XL">Talla XL</option>
              <option value="26">Número 26</option>
              <option value="27">Número 27</option>
              <option value="28">Número 28</option>
            </select>
            <input type="number" id="qty-${categoriaVenta}-${prod.id}" value="1" min="1" class="select-custom" style="width: 70px;">
          </div>
          <button type="button" class="btn" onclick="agregarAlCarro(${prod.id}, '${prod.name.replace(/'/g, "\\'")}', ${prod.price}, '${categoriaVenta}')">Agregar al Carrito</button>
        </div>
      </div>
    `;
  }
  caja.innerHTML = htmlContenido;
}

function filterProducts(tipoSeccion) {
  if (tipoSeccion === 'sports') {
    let texto = document.getElementById('search-input-sports').value.toLowerCase();
    let filtrados = dbDeportes[deporteActual].items.filter(x => x.name.toLowerCase().includes(texto));
    pintarCatalogo(filtrados, 'products-container-sports', 'deportiva');
  } else if (tipoSeccion === 'ccp') {
    let texto = document.getElementById('search-input-ccp').value.toLowerCase();
    let filtrados = dbCuidadoPerro[ccpActual].items.filter(x => x.name.toLowerCase().includes(texto));
    pintarCatalogo(filtrados, 'products-container-ccp', 'ccp');
  } else {
    let texto = document.getElementById('search-input-fashion').value.toLowerCase();
    let filtrados = dbModa[modaActual].items.filter(x => x.name.toLowerCase().includes(texto));
    pintarCatalogo(filtrados, 'products-container-fashion', 'moda');
  }
}

function agregarAlCarro(idItem, nombreItem, precioItem, categoriaVenta) {
  let tallaSeleccionada = document.getElementById(`size-${categoriaVenta}-${idItem}`).value;
  let cantidadSeleccionada = parseInt(document.getElementById(`qty-${categoriaVenta}-${idItem}`).value);

  let encontrado = carritoCompras.find(
    x => x.id === idItem && x.size === tallaSeleccionada && x.category === categoriaVenta
  );

  if (encontrado) {
    encontrado.qty += cantidadSeleccionada;
  } else {
    carritoCompras.push({
      id: idItem,
      name: nombreItem,
      price: precioItem,
      size: tallaSeleccionada,
      qty: cantidadSeleccionada,
      category: categoriaVenta
    });
  }
  actualizarUIcarrito();
  alert(`Se añadió "${nombreItem}" (${tallaSeleccionada}) al carrito.`);
}

function cambiarCantidadItem(indice, nuevaCantidad) {
  let cantidadVal = parseInt(nuevaCantidad);
  if (cantidadVal <= 0) {
    eliminarItemCarro(indice);
  } else {
    carritoCompras[indice].qty = cantidadVal;
    actualizarUIcarrito();
  }
}

function eliminarItemCarro(indice) {
  carritoCompras.splice(indice, 1);
  actualizarUIcarrito();
}

function solicitarReembolsoCarro(indice) {
  let item = carritoCompras[indice];
  if (!item) return;
  let monto = item.price * item.qty;
  carritoCompras.splice(indice, 1);
  reembolsosSerie[reembolsosSerie.length - 1] += monto;
  comprasRealizadas.push({
    ...item,
    status: 'Reembolsado',
    note: 'Reembolso registrado'
  });
  actualizarUIcarrito();
  renderizarComprasRealizadas();
  renderizarGraficas();
}

function reportarDanadoCarro(indice) {
  let item = carritoCompras[indice];
  if (!item) return;
  let monto = item.price * item.qty;
  carritoCompras.splice(indice, 1);
  reembolsosSerie[reembolsosSerie.length - 1] += monto;
  comprasRealizadas.push({
    ...item,
    status: 'Producto dañado',
    note: 'Producto dañado registrado en reembolsos'
  });
  actualizarUIcarrito();
  renderizarComprasRealizadas();
  renderizarGraficas();
}

function actualizarUIcarrito() {
  let cajaItems = document.getElementById('cart-items-container');
  let badgeContador = document.getElementById('cart-count');
  let textoTotal = document.getElementById('cart-total');

  let piezasTotales = 0;
  let dineroTotal = 0;

  if (!cajaItems) return;

  if (carritoCompras.length === 0) {
    cajaItems.innerHTML = '<p style="color: var(--text-muted);">Tu carrito está vacío.</p>';
  } else {
    let htmlGeneradoCarro = "";
    for (let k = 0; k < carritoCompras.length; k++) {
      let item = carritoCompras[k];
      piezasTotales += item.qty;
      dineroTotal += (item.price * item.qty);

      htmlGeneradoCarro += `
        <div class="cart-item">
          <div>
            <h4>${item.name}</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Detalle: ${item.size} | $${item.price} c/u</p>
          </div>
          <div class="cart-actions">
            <input type="number" value="${item.qty}" min="1" onchange="cambiarCantidadItem(${k}, this.value)">
            <button type="button" class="btn btn-warning btn-small" onclick="reportarDanadoCarro(${k})">Dañado</button>
            <button type="button" class="btn btn-danger btn-small" onclick="solicitarReembolsoCarro(${k})">Reembolso</button>
            <button type="button" class="btn btn-secondary btn-small" onclick="eliminarItemCarro(${k})">Quitar</button>
          </div>
        </div>
      `;
    }
    cajaItems.innerHTML = htmlGeneradoCarro;
  }

  if (badgeContador) badgeContador.innerText = piezasTotales;
  if (textoTotal) textoTotal.innerText = dineroTotal.toFixed(2);
}

function registrarVentaEnTabla(item, totalItem, fechaStr) {
  let folio = `V-${String(contadorFolioVenta).padStart(4, '0')}`;
  contadorFolioVenta += 1;

  registroVentasTabla.push({
    folio: folio,
    fecha: fechaStr,
    usuario: usuarioActivo,
    producto: item.name,
    talla: item.size,
    cantidad: item.qty,
    total: totalItem
  });
}

function renderizarTablaVentas() {
  let cuerpos = [
    document.getElementById('sales-table-body'),
    document.getElementById('sales-modal-table-body')
  ];

  let filasHtml = "";
  if (registroVentasTabla.length === 0) {
    filasHtml = `
      <tr>
        <td colspan="7" style="text-align: center;">Aún no hay ventas registradas.</td>
      </tr>
    `;
  } else {
    for (let i = 0; i < registroVentasTabla.length; i++) {
      let v = registroVentasTabla[i];
      filasHtml += `
        <tr>
          <td>${v.folio}</td>
          <td>${v.fecha}</td>
          <td>${v.usuario}</td>
          <td>${v.producto}</td>
          <td>${v.talla}</td>
          <td>${v.cantidad}</td>
          <td>$${v.total.toFixed(2)}</td>
        </tr>
      `;
    }
  }

  cuerpos.forEach(tbody => {
    if (tbody) tbody.innerHTML = filasHtml;
  });
}

function exportarVentasPDF() {
  let filas = "";
  if (registroVentasTabla.length === 0) {
    filas = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 10px; border: 1px solid #000;">Aún no hay ventas registradas.</td>
      </tr>
    `;
  } else {
    let sumaGeneral = 0;
    for (let i = 0; i < registroVentasTabla.length; i++) {
      let v = registroVentasTabla[i];
      sumaGeneral += v.total;
      filas += `
        <tr>
          <td style="padding: 8px; border: 1px solid #000;">${v.folio}</td>
          <td style="padding: 8px; border: 1px solid #000;">${v.fecha}</td>
          <td style="padding: 8px; border: 1px solid #000;">${v.usuario}</td>
          <td style="padding: 8px; border: 1px solid #000;">${v.producto}</td>
          <td style="padding: 8px; border: 1px solid #000;">${v.talla}</td>
          <td style="padding: 8px; border: 1px solid #000;">${v.cantidad}</td>
          <td style="padding: 8px; border: 1px solid #000;">$${v.total.toFixed(2)}</td>
        </tr>
      `;
    }
    filas += `
      <tr>
        <td colspan="6" style="padding: 8px; border: 1px solid #000; text-align: right; font-weight: bold;">Total Ventas</td>
        <td style="padding: 8px; border: 1px solid #000; font-weight: bold;">$${sumaGeneral.toFixed(2)}</td>
      </tr>
    `;
  }

  let ventanaPdf = window.open("", "_blank", "width=850,height=600");
  if (!ventanaPdf) {
    alert("Permite las ventanas emergentes para generar el PDF de la tabla.");
    return;
  }

  ventanaPdf.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Registro de Ventas - PDF</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #ffffff;
          color: #000000;
          margin: 24px;
        }
        h2 {
          margin-bottom: 14px;
          font-size: 18px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }
        th {
          background: #f2f2f2;
          padding: 8px;
          border: 1px solid #000;
          text-align: left;
        }
      </style>
    </head>
    <body>
      <h2>Registro de Ventas - La Pato Sport</h2>
      <table>
        <thead>
          <tr>
            <th>Folio</th>
            <th>Fecha</th>
            <th>Usuario</th>
            <th>Productos</th>
            <th>Talla</th>
            <th>Cantidad</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${filas}
        </tbody>
      </table>
      <script>
        window.onload = function() {
          window.print();
        };
      <\/script>
    </body>
    </html>
  `);
  ventanaPdf.document.close();
}

function checkout() {
  if (carritoCompras.length === 0) {
    alert("Sin artículos en el carrito.");
    return;
  }

  let fechaActual = new Date().toLocaleString("es-MX");
  let totalCompra = 0;

  for (let i = 0; i < carritoCompras.length; i++) {
    let item = carritoCompras[i];
    let subtotal = item.price * item.qty;
    totalCompra += subtotal;

    comprasRealizadas.push({
      ...item,
      status: 'Comprado',
      note: 'Venta registrada en La Pato Sport'
    });

    registrarVentaEnTabla(item, subtotal, fechaActual);
  }

  ventasTotalesSerie[ventasTotalesSerie.length - 1] += totalCompra;
  carritoCompras = [];
  actualizarUIcarrito();
  renderizarComprasRealizadas();
  renderizarTablaVentas();
  renderizarGraficas();
  alert("Compra registrada en la tabla de ventas y reflejada en las gráficas.");
}

function procesarCompraRealizada(indexCompra, nuevoEstado) {
  let compra = comprasRealizadas[indexCompra];
  if (!compra || compra.status !== 'Comprado') return;

  let monto = compra.price * compra.qty;
  let ultimo = ventasTotalesSerie.length - 1;
  ventasTotalesSerie[ultimo] = Math.max(0, ventasTotalesSerie[ultimo] - monto);
  reembolsosSerie[reembolsosSerie.length - 1] += monto;

  compra.status = nuevoEstado;
  compra.note = nuevoEstado === 'Reembolsado'
    ? 'Reembolso registrado'
    : 'Producto dañado registrado en reembolsos';

  renderizarComprasRealizadas();
  renderizarGraficas();
}

function renderizarComprasRealizadas() {
  let cont = document.getElementById('orders-history-container');
  if (!cont) return;

  if (comprasRealizadas.length === 0) {
    cont.innerHTML = '<p style="color: var(--text-muted);">Aún no hay compras registradas.</p>';
    return;
  }

  let html = "";
  for (let i = 0; i < comprasRealizadas.length; i++) {
    let c = comprasRealizadas[i];
    let claseBadge = c.status === 'Comprado'
      ? 'status-active'
      : (c.status === 'Reembolsado' ? 'status-refund' : 'status-damaged');

    let botonesAccion = c.status === 'Comprado'
      ? `
        <button type="button" class="btn btn-warning btn-small" onclick="procesarCompraRealizada(${i}, 'Producto dañado')">Producto llegó dañado</button>
        <button type="button" class="btn btn-danger btn-small" onclick="procesarCompraRealizada(${i}, 'Reembolsado')">Solicitar reembolso</button>
      `
      : '';

    html += `
      <div class="order-item">
        <div>
          <h4>${c.name} (${c.size}) x${c.qty} - $${c.price * c.qty}</h4>
          <span class="status-badge ${claseBadge}">${c.status}</span>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">${c.note}</p>
        </div>
        <div class="cart-actions">
          ${botonesAccion}
        </div>
      </div>
    `;
  }
  cont.innerHTML = html;
}

function sumarArreglo(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

function pintarGraficaSimple(contenedorId, totalId, valores) {
  let cont = document.getElementById(contenedorId);
  let totalEl = document.getElementById(totalId);
  if (totalEl) totalEl.innerText = `${sumarArreglo(valores)}`;
  if (!cont) return;

  let maxVal = Math.max(...valores, 1);
  let etiquetas = ['1', '2', '3', '4'];
  let html = "";

  for (let i = 0; i < valores.length; i++) {
    let alturaPx = valores[i] > 0 ? Math.max(8, Math.round((valores[i] / maxVal) * 75)) : 0;
    html += `
      <div class="simple-bar-col">
        <span class="simple-bar-val">${valores[i]}</span>
        <div class="simple-bar-rect" style="height: ${alturaPx}px;"></div>
        <span class="simple-bar-lbl">${etiquetas[i]}</span>
      </div>
    `;
  }
  cont.innerHTML = html;
}

function renderizarGraficas() {
  pintarGraficaSimple('chart-bars-total', 'chart-total-amount', ventasTotalesSerie);
  pintarGraficaSimple('chart-bars-refund', 'chart-refund-amount', reembolsosSerie);
}

function toggleGraficasModal() {
  let modal = document.getElementById('charts-modal');
  if (!modal) return;
  if (modal.style.display === 'flex') {
    modal.style.display = 'none';
  } else {
    renderizarGraficas();
    modal.style.display = 'flex';
  }
}

function toggleVentasModal() {
  let modal = document.getElementById('sales-modal');
  if (!modal) return;
  if (modal.style.display === 'flex') {
    modal.style.display = 'none';
  } else {
    renderizarTablaVentas();
    modal.style.display = 'flex';
  }
}

function toggleCart() {
  let modalCarro = document.getElementById("cart-modal");
  if (!modalCarro) return;
  if (modalCarro.style.display === "flex") {
    modalCarro.style.display = "none";
  } else {
    renderizarComprasRealizadas();
    modalCarro.style.display = "flex";
  }
}
