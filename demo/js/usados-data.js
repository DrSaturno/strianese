/* ============================================================
   STRIANESE — Capa de datos de Usados
   Almacenamiento provisorio en localStorage.
   Cuando se defina la base de datos definitiva, alcanza con
   reemplazar la implementación de estas funciones por llamadas
   a la API (los nombres y firmas quedan iguales).
   ============================================================ */

const UsadosData = (() => {
  const KEY = 'strianese_usados_v1';

  const seed = [
    {
      id: 'u-hilux-srv-2019',
      marca: 'Toyota', modelo: 'Hilux', version: '2.8 SRV 4x4 AT',
      anio: 2019, km: 65000, precio: 38000000, moneda: 'ARS',
      color: 'Blanco', tipo: 'Pick up', combustible: 'Diésel', transmision: 'Automática',
      descripcion: 'Toyota Hilux SRV 4x4 automática. Un dueño. Service oficial al día. Excelente estado general. Lista para transferir.',
      equipamiento: ['4x4', 'Control de estabilidad', 'Pantalla táctil', 'Cámara de retroceso', 'Sensores de estacionamiento'],
      fotos: ['img/used-hilux.jpg'],
      financiacion: true, tomaUsado: true, destacado: true,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000001',
      estado: 'publicado',
      creado: '2026-06-10T10:00:00', actualizado: '2026-06-28T11:32:00'
    },
    {
      id: 'u-ranger-xlt-2019',
      marca: 'Ford', modelo: 'Ranger', version: '3.2 XLT 4x4 MT',
      anio: 2019, km: 78000, precio: 32900000, moneda: 'ARS',
      color: 'Gris', tipo: 'Pick up', combustible: 'Diésel', transmision: 'Manual',
      descripcion: 'Ford Ranger XLT 4x4 con motor 3.2 diésel. Muy buen estado, cubiertas nuevas y service al día.',
      equipamiento: ['4x4', 'Control de descenso', 'Bluetooth', 'Llantas de aleación'],
      fotos: ['img/pickup-d.svg'],
      financiacion: true, tomaUsado: true, destacado: true,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000002',
      estado: 'publicado',
      creado: '2026-06-08T09:15:00', actualizado: '2026-06-25T16:45:00'
    },
    {
      id: 'u-tucson-crdi-2022',
      marca: 'Hyundai', modelo: 'Tucson', version: '2.0 CRDi AT',
      anio: 2022, km: 34000, precio: 19600000, moneda: 'ARS',
      color: 'Negro', tipo: 'SUV', combustible: 'Diésel', transmision: 'Automática',
      descripcion: 'Hyundai Tucson diésel automática, único dueño, mantenimiento en concesionario oficial.',
      equipamiento: ['Climatizador automático', 'Pantalla táctil', 'Cámara de retroceso', 'Techo panorámico'],
      fotos: ['img/suv-d.svg'],
      financiacion: true, tomaUsado: false, destacado: false,
      mlLink: '',
      estado: 'publicado',
      creado: '2026-06-05T14:20:00', actualizado: '2026-06-20T10:15:00'
    },
    {
      id: 'u-kuga-titanium-2018',
      marca: 'Ford', modelo: 'Kuga', version: '1.5 EcoBoost Titanium',
      anio: 2018, km: 89000, precio: 21500000, moneda: 'ARS',
      color: 'Blanco', tipo: 'SUV', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Ford Kuga Titanium full. Tapizados de cuero, muy cuidada, lista para transferir.',
      equipamiento: ['Cuero', 'Climatizador automático', 'Sensores de estacionamiento', 'Encendido sin llave'],
      fotos: ['img/suv-d.svg'],
      financiacion: true, tomaUsado: true, destacado: false,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000004',
      estado: 'publicado',
      creado: '2026-06-02T11:00:00', actualizado: '2026-06-18T09:30:00'
    },
    {
      id: 'u-taos-highline-2022',
      marca: 'Volkswagen', modelo: 'Taos', version: '1.4 Highline 250 TSI',
      anio: 2022, km: 41000, precio: 25200000, moneda: 'ARS',
      color: 'Gris', tipo: 'SUV', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Volkswagen Taos Highline con techo panorámico y asistencias de manejo. Impecable.',
      equipamiento: ['Techo panorámico', 'ACC', 'Pantalla táctil', 'Cámara de retroceso', 'Llantas de aleación'],
      fotos: ['img/used-taos.jpg'],
      financiacion: true, tomaUsado: true, destacado: true,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000005',
      estado: 'publicado',
      creado: '2026-05-30T10:45:00', actualizado: '2026-06-15T13:00:00'
    },
    {
      id: 'u-ecosport-titanium-2021',
      marca: 'Ford', modelo: 'EcoSport', version: '1.5 Titanium AT',
      anio: 2021, km: 55000, precio: 17900000, moneda: 'ARS',
      color: 'Rojo', tipo: 'SUV', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Ford EcoSport Titanium automática. Muy buen estado general, service oficial.',
      equipamiento: ['Pantalla táctil', 'Cámara de retroceso', 'Control de estabilidad'],
      fotos: ['img/suv-d.svg'],
      financiacion: true, tomaUsado: true, destacado: false,
      mlLink: '',
      estado: 'publicado',
      creado: '2026-05-28T15:30:00', actualizado: '2026-06-12T10:00:00'
    },
    {
      id: 'u-cruze-ltz-2020',
      marca: 'Chevrolet', modelo: 'Cruze', version: '1.4 LTZ AT',
      anio: 2020, km: 62000, precio: 18800000, moneda: 'ARS',
      color: 'Plateado', tipo: 'Sedán', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Chevrolet Cruze LTZ turbo automático. Full equipo, muy cuidado.',
      equipamiento: ['Cuero', 'Pantalla táctil', 'Sensores de estacionamiento'],
      fotos: ['img/sedan-d.svg'],
      financiacion: true, tomaUsado: false, destacado: false,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000007',
      estado: 'publicado',
      creado: '2026-05-25T09:00:00', actualizado: '2026-06-10T14:20:00'
    },
    {
      id: 'u-logan-intens-2021',
      marca: 'Renault', modelo: 'Logan', version: '1.6 Intens',
      anio: 2021, km: 48000, precio: 12500000, moneda: 'ARS',
      color: 'Blanco', tipo: 'Sedán', combustible: 'Nafta', transmision: 'Manual',
      descripcion: 'Renault Logan Intens, ideal primer auto o trabajo. Económico y confiable.',
      equipamiento: ['Pantalla táctil', 'Bluetooth', 'Aire acondicionado'],
      fotos: ['img/sedan-d.svg'],
      financiacion: true, tomaUsado: true, destacado: false,
      mlLink: '',
      estado: 'publicado',
      creado: '2026-05-22T10:10:00', actualizado: '2026-06-08T09:45:00'
    },
    {
      id: 'u-compass-longitude-2021',
      marca: 'Jeep', modelo: 'Compass', version: '2.4 Longitude AT',
      anio: 2021, km: 52000, precio: 27500000, moneda: 'ARS',
      color: 'Gris', tipo: 'SUV', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Jeep Compass Longitude automática. Excelente estado, único dueño.',
      equipamiento: ['Climatizador automático', 'Pantalla táctil', 'Cámara de retroceso', 'Llantas de aleación'],
      fotos: ['img/suv-d.svg'],
      financiacion: false, tomaUsado: true, destacado: false,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000009',
      estado: 'publicado',
      creado: '2026-05-20T16:00:00', actualizado: '2026-06-05T11:30:00'
    },
    {
      id: 'u-territory-trend-2023',
      marca: 'Ford', modelo: 'Territory', version: '1.5T Trend AT',
      anio: 2023, km: 22000, precio: 28900000, moneda: 'ARS',
      color: 'Azul', tipo: 'SUV', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Ford Territory Trend casi nueva, garantía de fábrica vigente. Oportunidad.',
      equipamiento: ['Pantalla táctil', 'Cámara 360', 'Climatizador automático', 'Encendido sin llave'],
      fotos: ['img/suv-d.svg'],
      financiacion: true, tomaUsado: true, destacado: true,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000010',
      estado: 'publicado',
      creado: '2026-05-18T12:00:00', actualizado: '2026-06-02T15:10:00'
    },
    {
      id: 'u-creta-premium-2022',
      marca: 'Hyundai', modelo: 'Creta', version: '1.6 Premium AT',
      anio: 2022, km: 32600, precio: 26900000, moneda: 'ARS',
      color: 'Gris', tipo: 'SUV', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Hyundai Creta Premium automática. Falta completar fotos del interior.',
      equipamiento: ['Pantalla táctil', 'Cámara de retroceso', 'Climatizador automático'],
      fotos: ['img/used-creta.jpg'],
      financiacion: true, tomaUsado: true, destacado: false,
      mlLink: '',
      estado: 'borrador',
      creado: '2026-06-28T09:00:00', actualizado: '2026-06-28T09:00:00'
    },
    {
      id: 'u-focus-se-2017',
      marca: 'Ford', modelo: 'Focus', version: '2.0 SE Plus AT',
      anio: 2017, km: 94000, precio: 14800000, moneda: 'ARS',
      color: 'Negro', tipo: 'Hatchback', combustible: 'Nafta', transmision: 'Automática',
      descripcion: 'Ford Focus SE Plus. Pausado hasta finalizar el service de entrega.',
      equipamiento: ['Pantalla táctil', 'Sensores de estacionamiento', 'Bluetooth'],
      fotos: ['img/used-focus.jpg'],
      financiacion: true, tomaUsado: false, destacado: false,
      mlLink: 'https://auto.mercadolibre.com.ar/MLA-000000012',
      estado: 'pausado',
      creado: '2026-06-14T10:30:00', actualizado: '2026-06-26T09:20:00'
    },
    {
      id: 'u-onix-lt-2022',
      marca: 'Chevrolet', modelo: 'Onix', version: '1.2 LT MT',
      anio: 2022, km: 24000, precio: 15900000, moneda: 'ARS',
      color: 'Blanco', tipo: 'Hatchback', combustible: 'Nafta', transmision: 'Manual',
      descripcion: 'Chevrolet Onix LT. Pendiente de definir precio final con administración.',
      equipamiento: ['Pantalla táctil', 'Bluetooth', 'Aire acondicionado'],
      fotos: ['img/used-onix.jpg'],
      financiacion: true, tomaUsado: true, destacado: false,
      mlLink: '',
      estado: 'borrador',
      creado: '2026-06-30T14:30:00', actualizado: '2026-06-30T14:30:00'
    }
  ];

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) return list;
      }
    } catch (e) { /* datos corruptos: se re-inicializa con el seed */ }
    localStorage.setItem(KEY, JSON.stringify(seed));
    return JSON.parse(JSON.stringify(seed));
  }

  function save(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function all() {
    return load().sort((a, b) => (b.actualizado || '').localeCompare(a.actualizado || ''));
  }

  function published() {
    return all().filter(v => v.estado === 'publicado');
  }

  function get(id) {
    return load().find(v => v.id === id) || null;
  }

  function create(data) {
    const list = load();
    const now = new Date().toISOString();
    const item = Object.assign({
      id: 'u-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      equipamiento: [], fotos: [], financiacion: false, tomaUsado: false,
      destacado: false, mlLink: '', estado: 'borrador'
    }, data, { creado: now, actualizado: now });
    list.push(item);
    save(list);
    return item;
  }

  function update(id, patch) {
    const list = load();
    const i = list.findIndex(v => v.id === id);
    if (i === -1) return null;
    list[i] = Object.assign({}, list[i], patch, { actualizado: new Date().toISOString() });
    save(list);
    return list[i];
  }

  function remove(id) {
    const list = load().filter(v => v.id !== id);
    save(list);
  }

  function resetDemo() {
    localStorage.removeItem(KEY);
    return load();
  }

  /* ── Helpers de presentación ── */

  function fmtPrecio(v) {
    const n = Number(v.precio) || 0;
    const s = n.toLocaleString('es-AR');
    return v.moneda === 'USD' ? 'U$S ' + s : '$' + s;
  }

  function fmtKm(km) {
    return (Number(km) || 0).toLocaleString('es-AR') + ' km';
  }

  function fmtFecha(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    const p = (n) => String(n).padStart(2, '0');
    return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function titulo(v) {
    return [v.marca, v.modelo, v.version].filter(Boolean).join(' ');
  }

  // Las fotos cargadas desde el panel son dataURLs; las del seed son rutas
  // relativas a la carpeta demo. `prefix` ajusta la ruta según la página.
  function fotoSrc(path, prefix) {
    if (!path) return '';
    if (path.startsWith('data:') || path.startsWith('http')) return path;
    return (prefix || '') + path;
  }

  const ESTADOS = {
    borrador:  { label: 'Borrador',  cls: 'badge-borrador' },
    publicado: { label: 'Publicado', cls: 'badge-publicado' },
    pausado:   { label: 'Pausado',   cls: 'badge-pausado' }
  };

  return { all, published, get, create, update, remove, resetDemo,
           fmtPrecio, fmtKm, fmtFecha, titulo, fotoSrc, ESTADOS };
})();
