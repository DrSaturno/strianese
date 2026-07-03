/* =========================================================
   Gama Hyundai Argentina — datos de modelos (demo)
   Fuente de gama e imágenes: https://www.hyundai.com.ar/
   Especificaciones indicativas de la gama AR 2026.
   Precios de referencia internos (no se muestran en la web).
   ========================================================= */
const HyundaiData = (() => {

  const MODELOS = [
    /* ---------------- Autos ---------------- */
    {
      id: 'hb20',
      nombre: 'HB20',
      categoria: 'auto',
      cats: ['auto'],
      badge: 'Entrega inmediata',
      desc: 'Hatchback ágil y moderno, ideal para la ciudad.',
      descLarga: 'El HB20 es el hatchback de Hyundai pensado para la ciudad: diseño moderno, motor eficiente y un equipamiento de seguridad y conectividad completo. Ágil en el tránsito, cómodo en ruta y con el respaldo de la red oficial Hyundai.',
      motor: '1.6L MPI 16v',
      potencia: '123 CV',
      transmision: 'Manual 6 vel. / Automática 6 vel.',
      traccion: 'Delantera',
      combustible: 'Nafta',
      plazas: 5,
      versiones: ['Comfort Plus', 'Premium'],
      destacados: ['Pantalla táctil con Apple CarPlay / Android Auto', 'Control de estabilidad', '6 airbags', 'Cámara de retroceso', 'Bajo consumo'],
      precio: 17900,
      img: 'img/hyundai/hb20.png',
      urlMarca: 'https://www.hyundai.com.ar/modelo/hb20'
    },
    {
      id: 'hb20s',
      nombre: 'HB20s',
      categoria: 'auto',
      cats: ['auto'],
      badge: 'Sedán',
      desc: 'Sedán compacto con gran baúl, tecnología y eficiencia.',
      descLarga: 'El HB20s suma al diseño y la tecnología del HB20 un baúl amplio y una silueta sedán elegante. Motor 1.6 eficiente, conectividad total y seguridad completa para la familia que busca su primer 0 km con respaldo oficial.',
      motor: '1.6L MPI 16v',
      potencia: '123 CV',
      transmision: 'Manual 6 vel. / Automática 6 vel.',
      traccion: 'Delantera',
      combustible: 'Nafta',
      plazas: 5,
      versiones: ['Comfort Plus', 'Premium'],
      destacados: ['Baúl de 475 litros', 'Apple CarPlay / Android Auto', '6 airbags', 'Llantas de aleación', 'Bajo costo de mantenimiento'],
      precio: 19500,
      img: 'img/hyundai/hb20s.jpg',
      urlMarca: 'https://www.hyundai.com.ar/modelo/hb20sedan'
    },

    /* ---------------- SUVs ---------------- */
    {
      id: 'creta',
      nombre: 'Nueva Creta',
      categoria: 'suv',
      cats: ['suv'],
      badge: 'Más vendido',
      desc: 'El SUV compacto de Hyundai: diseño renovado y gran equipamiento.',
      descLarga: 'La Nueva Creta renueva por completo el SUV compacto más elegido de Hyundai: diseño frontal de nueva generación, interior con doble pantalla, asistencias a la conducción y un motor eficiente con caja CVT. Tu primera gran experiencia SUV.',
      motor: '1.5L MPI',
      potencia: '115 CV',
      transmision: 'CVT (automática)',
      traccion: 'Delantera',
      combustible: 'Nafta',
      plazas: 5,
      versiones: ['Comfort', 'Premium'],
      destacados: ['Doble pantalla 10,25"', 'Asistencias de manejo (ADAS)', 'Techo panorámico', 'Cargador inalámbrico', 'Caja CVT eficiente'],
      precio: 26800,
      img: 'img/hyundai/creta.png',
      urlMarca: 'https://www.hyundai.com.ar/modelo/nuevacreta'
    },
    {
      id: 'tucson',
      nombre: 'Nueva Tucson',
      categoria: 'suv',
      cats: ['suv'],
      badge: 'Nueva',
      desc: 'Diseño audaz, interior premium y tecnología de vanguardia.',
      descLarga: 'La Nueva Tucson es el SUV mediano de Hyundai con el diseño paramétrico que marcó tendencia, ahora renovado: interior premium con doble pantalla curva, asistencias de última generación y el confort que la hizo famosa en todo el mundo.',
      motor: '2.0L MPI',
      potencia: '156 CV',
      transmision: 'Automática 6 vel.',
      traccion: 'Delantera / AWD',
      combustible: 'Nafta',
      plazas: 5,
      versiones: ['GL', 'Style'],
      destacados: ['Diseño paramétrico', 'Doble pantalla curva', 'Smart Sense (ADAS)', 'Portón trasero eléctrico', 'Climatizador bizona'],
      precio: 36800,
      img: 'img/hyundai/tucson.png',
      urlMarca: 'https://www.hyundai.com.ar/modelo/newtucson'
    },
    {
      id: 'santa-fe',
      nombre: 'Santa Fe',
      categoria: 'suv',
      cats: ['suv', 'electrificado'],
      badge: 'Híbrida',
      desc: 'SUV premium de 7 plazas con motorización híbrida HEV.',
      descLarga: 'La nueva Santa Fe redefine el SUV premium de Hyundai: diseño robusto de líneas rectas, 7 plazas reales y motorización híbrida HEV que combina el 1.6 turbo con motor eléctrico para máxima eficiencia. Tracción integral HTRAC y lujo en cada detalle.',
      motor: '1.6L T-GDI HEV híbrido',
      potencia: '~230 CV combinados',
      transmision: 'Automática 6 vel.',
      traccion: 'Integral HTRAC',
      combustible: 'Híbrido HEV',
      plazas: 7,
      versiones: ['HEV 7 plazas'],
      destacados: ['Motorización híbrida HEV', '7 plazas en 3 filas', 'Doble pantalla panorámica', 'Smart Sense (ADAS)', 'Portón manos libres'],
      precio: 55200,
      img: 'img/hyundai/santa-fe.png',
      urlMarca: 'https://www.hyundai.com.ar/modelo/santafe'
    },

    /* ---------------- Comerciales ---------------- */
    {
      id: 'staria',
      nombre: 'Staria',
      categoria: 'comercial',
      cats: ['comercial'],
      badge: 'Van premium',
      desc: 'La van del futuro: diseño único y espacio excepcional.',
      descLarga: 'La Staria rompe el molde de las vans: diseño futurista, interior tipo lounge con múltiples configuraciones de asientos y un nivel de confort inédito en el segmento. Ideal para familias numerosas, empresas y transporte ejecutivo.',
      motor: '2.2L CRDi Turbo diésel',
      potencia: '177 CV · 430 Nm',
      transmision: 'Automática 8 vel.',
      traccion: 'Delantera',
      combustible: 'Diésel',
      plazas: 9,
      versiones: ['9 plazas'],
      destacados: ['Diseño futurista', 'Interior tipo lounge', 'Puertas laterales corredizas', 'Smart Sense (ADAS)', 'Ideal empresas y familia'],
      precio: 62000,
      img: 'img/hyundai/staria.png',
      urlMarca: 'https://www.hyundai.com.ar/modelo/staria'
    },
    {
      id: 'hd78',
      nombre: 'HD-78',
      categoria: 'comercial',
      cats: ['comercial'],
      badge: 'Camión liviano',
      desc: 'El camión liviano confiable para hacer crecer tu negocio.',
      descLarga: 'El HD-78 es el camión liviano de Hyundai: chasis robusto listo para carrozar, motor diésel confiable y una cabina cómoda para la jornada de trabajo. La herramienta ideal para logística, reparto y todo tipo de carrozados.',
      motor: '3.9L D4DD Turbo diésel',
      potencia: '140 CV',
      transmision: 'Manual 5 vel.',
      traccion: 'Trasera (rodado dual)',
      combustible: 'Diésel',
      plazas: 3,
      versiones: ['Chasis cabina'],
      destacados: ['Apto para todo tipo de carrozado', 'Gran capacidad de carga', 'Motor diésel confiable', 'Cabina confortable', 'Red de servicio oficial'],
      precio: 45000,
      img: 'img/hyundai/hd78.png',
      urlMarca: 'https://www.hyundai.com.ar/modelo/hd78'
    }
  ];

  const CATEGORIAS = [
    { id: 'todos', label: 'Todos' },
    { id: 'auto', label: 'Autos' },
    { id: 'suv', label: 'SUVs' },
    { id: 'comercial', label: 'Comerciales' },
    { id: 'electrificado', label: 'Electrificados' }
  ];

  const fmtPrecio = (m) => 'USD ' + m.precio.toLocaleString('es-AR');
  const get = (id) => MODELOS.find(m => m.id === id) || null;
  const byCat = (cat) => cat === 'todos' ? MODELOS : MODELOS.filter(m => m.cats.includes(cat));

  return { MODELOS, CATEGORIAS, get, byCat, fmtPrecio };
})();
