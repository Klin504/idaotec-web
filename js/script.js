"use strict";

// Configuración y datos de muestra. El catálogo se guarda en el navegador.
const STORAGE_KEY = "idaotec.store.v1";
const DEFAULT_PHONE = "50495873412";
const INITIAL_VISIBLE = 6;
const MAX_QUANTITY = 99;
const DEFAULT_CATEGORIES = {
  celulares: "Celulares",
  accesorios: "Accesorios y Cargadores",
  hogar: "Hogar y Variedades",
};
const CATEGORY_ICONS = { celulares: "phone", accesorios: "plug", hogar: "box" };
const CONDITIONS = ["Nuevo", "Seminuevo", "N/A"];
const SAMPLE_PRODUCTS = [
  ["iphone-13", "iPhone 13 · 128 GB", 7990, "celulares", "Seminuevo", "Apple iPhone 13 con pantalla Super Retina XDR de 6,1 pulgadas, doble cámara y 128 GB de almacenamiento. Consulta por el color, la salud de la batería y las condiciones de garantía del equipo disponible.", "apple ios smartphone teléfono"],
  ["galaxy-a15", "Samsung Galaxy A15 · 128 GB", 3790, "celulares", "Nuevo", "Smartphone Android con pantalla Super AMOLED de 6,5 pulgadas, 128 GB de almacenamiento y batería de 5.000 mAh. Consulta por el color y los accesorios incluidos.", "samsung android smartphone teléfono"],
  ["audifonos-tws", "Audífonos inalámbricos TWS", 690, "accesorios", "Nuevo", "Audífonos Bluetooth compactos con estuche de carga. Úsalos para música y llamadas con equipos compatibles.", "earbuds audífonos auriculares bluetooth audio"],
  ["cargador-25", "Cargador USB-C de 25 W", 490, "accesorios", "Nuevo", "Cargador de pared con cable USB-C removible. Consulta si tu dispositivo admite carga de hasta 25 W.", "carga usb cable adaptador corriente"],
  ["funda", "Funda antigolpes para iPhone", 250, "accesorios", "Nuevo", "Funda negra con bordes elevados y diseño de agarre. Indícanos tu modelo de iPhone para confirmar la compatibilidad.", "case protector carcasa forro"],
  ["iphone-12", "iPhone 12 · 64 GB", 6490, "celulares", "Seminuevo", "Apple iPhone 12 con pantalla OLED de 6,1 pulgadas, doble cámara y 64 GB de almacenamiento. Consúltanos por el color, la salud de batería y la garantía del equipo disponible.", "apple ios smartphone teléfono"],
  ["parlante", "Parlante portátil Bluetooth", 890, "accesorios", "Nuevo", "Parlante inalámbrico compacto con batería recargable. Puedes conectarlo a tu teléfono o a otro dispositivo compatible con Bluetooth.", "altavoz bocina speaker audio inalámbrico"],
  ["licuadora", "Mini licuadora portátil", 590, "hogar", "Nuevo", "Licuadora personal con vaso transparente. Práctica para preparar porciones individuales de batidos con frutas blandas.", "cocina batidos hogar licuadora"],
  ["cubo", "Cubo rompecabezas 3 × 3", 180, "hogar", "N/A", "Cubo de seis colores con piezas giratorias. Un rompecabezas compacto para practicar agilidad y resolución de patrones.", "juguete diversión puzzle cubo rubik"],
].map(([id, name, price, category, condition, description, keywords], index) => ({
  id, name, price, category, condition, description, keywords, image: `img/producto${index + 1}.jpg`, featured: index < 4,
}));

const DEFAULT_CONTENT = {
  "identity": {
    "logo": "img/logo.png",
    "favicon": "img/icono2.png",
    "benefitIcons": ["img/icono1.png", "img/icono2.png", "img/icono3.png"]
  },
  "home": {
    "title": "IDAOTEC",
    "tagline": "Innovación, telefonía y soporte experto al alcance de todos en El Rosario.",
    "slides": [
      "img/slider1.jpg",
      "img/slider2.jpg",
      "img/slider3.jpg"
    ],
    "benefits": [
      {
        "title": "Entregas rápidas y seguras",
        "description": "En El Rosario y con envíos coordinados hacia Comayagua."
      },
      {
        "title": "Equipos probados y garantizados",
        "description": "Revisión técnica de equipos nuevos y seminuevos antes de la entrega."
      },
      {
        "title": "Atención personalizada",
        "description": "Asesoría cercana para elegir lo que de verdad necesitas."
      }
    ]
  },
  "about": {
    "image": "img/tienda.jpg",
    "history": "IDAOTEC nació en El Rosario con una idea sencilla. Queríamos crear una tienda amplia y organizada donde pudieras recorrer los pasillos con calma, ver los equipos de cerca y comparar opciones antes de elegir.\n\nEn un solo espacio reunimos smartphones, accesorios tecnológicos y artículos de uso cotidiano. Si necesitas ayuda, nuestro equipo te asesora de acuerdo con lo que buscas y el presupuesto con el que cuentas.\n\nDesde El Rosario, seguimos acercando nuestra oferta y nuestro servicio técnico a más familias, estudiantes y profesionales en la ciudad de Comayagua.",
    "mission": "Brindar a las familias, estudiantes y profesionales de El Rosario y Comayagua soluciones tecnológicas confiables, accesibles y modernas, ofreciendo teléfonos celulares nuevos y seminuevos certificados, variedad de accesorios y servicio técnico especializado con atención honesta y personalizada.",
    "vision": "Consolidarnos como la tienda de tecnología y variedades líder en la región central de Honduras, expandiendo nuestra presencia en El Rosario y Comayagua mediante una experiencia de compra innovadora, ágil y respaldada por la confianza de nuestros clientes.",
    "values": [
      {
        "title": "Calidad verificada",
        "description": "Revisamos nuestros equipos y explicamos en qué condición se entregan."
      },
      {
        "title": "Variedad integral",
        "description": "Reunimos tecnología, juguetes y artículos útiles para el hogar en un mismo lugar."
      },
      {
        "title": "Atención cercana",
        "description": "Te ayudamos a comparar opciones según tu presupuesto y el uso que le darás al equipo."
      },
      {
        "title": "Respaldo técnico",
        "description": "Ofrecemos diagnóstico y reparación para celulares y computadoras."
      }
    ]
  },
  "services": [
    {
      "title": "Venta de Celulares Nuevos y Seminuevos",
      "summary": "Samsung y Android sellados en caja e iPhone seminuevos inspeccionados.",
      "description": "Te ayudamos a comparar memoria, batería y estado del equipo. Antes de la entrega, revisamos contigo las funciones principales y te explicamos las condiciones de garantía.",
      "image": "img/servicios1.jpg",
      "alt": "Celulares de frente y de espalda en un mostrador de tecnología"
    },
    {
      "title": "Servicio Técnico y Reparación",
      "summary": "Diagnóstico y reparación de celulares y computadoras.",
      "description": "Al recibir tu equipo, te damos un comprobante. Después del diagnóstico, te explicamos la falla, el costo estimado y el tiempo de reparación para que puedas decidir cómo proceder.",
      "image": "img/servicios2.jpg",
      "alt": "Técnico trabajando en un celular abierto con herramientas de precisión"
    },
    {
      "title": "Accesorios Tecnológicos y Variedades",
      "summary": "Cargadores, cables, audífonos, protectores y artículos cotidianos.",
      "description": "Te orientamos para elegir cargadores certificados, cables y protectores compatibles con tu equipo. También puedes consultar por juguetes y artículos útiles para el hogar.",
      "image": "img/servicios3.jpg",
      "alt": "Accesorios, estuches y cargadores organizados sobre una mesa azul"
    }
  ],
  "contact": {
    "address": "El Rosario, Comayagua, Honduras",
    "days": "Lunes a domingo",
    "hours": "7:00 a. m. a 8:00 p. m.",
    "maps": "https://maps.app.goo.gl/7Vs1EmzTe7v2PSzv6",
    "facebook": "https://www.facebook.com/profile.php?id=61579137491866",
    "instagram": "https://www.instagram.com/idao.tec/?__pwa=1",
    "tiktok": "https://www.tiktok.com/@idao.tec"
  }
};

const priceFormat = new Intl.NumberFormat("es-HN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const icon = (name) => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-${name}"></use></svg>`;

let store = readStore();

function defaultStore() {
  return {
    version: 2,
    phone: DEFAULT_PHONE,
    categories: Object.entries(DEFAULT_CATEGORIES).map(([id, name]) => ({ id, name })),
    products: SAMPLE_PRODUCTS.map((product) => ({ ...product })),
    content: mergeContent(DEFAULT_CONTENT),
  };
}

// La clave anterior conserva el catálogo y el teléfono guardados por las primeras versiones.
function readLocalData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function readStore() {
  return normalizeStore(readLocalData());
}

function normalizeStore(saved) {
  const defaults = defaultStore();
  if (!saved || !Array.isArray(saved.products)) return defaults;
  const categories = Array.isArray(saved.categories)
    ? saved.categories.filter((category) => category && typeof category.id === "string" && category.id !== "all" && typeof category.name === "string" && category.name.trim())
    : defaults.categories;
  const categoryIds = new Set(categories.map(({ id }) => id));
  const products = saved.products
    .filter((product) => validProduct(product, categoryIds))
    .map((product, index) => ({ ...product, featured: typeof product.featured === "boolean" ? product.featured : index < 4 }));
  return {
    version: 2,
    phone: cleanPhone(saved.phone) || DEFAULT_PHONE,
    categories,
    products,
    content: mergeContent(DEFAULT_CONTENT, saved.content),
  };
}

function mergeContent(defaults, saved) {
  if (Array.isArray(defaults)) return defaults.map((value, index) => mergeContent(value, saved?.[index]));
  if (typeof defaults === "object") {
    return Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, mergeContent(value, saved?.[key])]));
  }
  return typeof saved === "string" && saved.trim() ? saved : defaults;
}

const cloud = {
  config: null, api: null, record: null, cached: null, online: false, loading: false,
  owner: false, account: null, stop: null, stopAccount: null, saving: false, savingAccount: false,
};
let cloudModule;

function firebaseModule() {
  if (!cloudModule) cloudModule = import("./firebase-store.js").catch((error) => {
    cloudModule = undefined;
    throw error;
  });
  return cloudModule;
}

function cloudCacheKey() {
  return "idaotec.firebase.cache.v1." + cloud.config.projectId;
}

function savedDraft() {
  if (!cloud.config) return null;
  const draft = readLocalData()?.firebaseDraft;
  return draft?.projectId === cloud.config.projectId ? draft : null;
}

function currentStore() {
  const admin = Boolean($("#cms-login"));
  if ((admin || !cloud.online) && savedDraft()) return readStore();
  return cloud.record?.store || cloud.cached?.store || readStore();
}

function notifyCloud(refresh = false) {
  store = currentStore();
  if ($("#cms-login")) {
    window.dispatchEvent(new CustomEvent("idaotec-cloud", { detail: { refresh } }));
  } else {
    syncPublicStore(store);
  }
}

function setCloudRecord(record, refresh = true) {
  const changed = cloud.record?.revision !== record?.revision;
  cloud.online = true;
  cloud.loading = false;
  cloud.record = record ? { revision: record.revision, store: normalizeStore(record.store) } : null;
  cloud.cached = cloud.record;
  try {
    if (cloud.record) localStorage.setItem(cloudCacheKey(), JSON.stringify(cloud.record));
    else localStorage.removeItem(cloudCacheKey());
  } catch {
    // El catálogo en la nube puede superar la cuota del respaldo local.
  }
  notifyCloud(refresh && changed);
}

function useFirebase(config, api) {
  if (cloud.config?.projectId === config.projectId && cloud.api === api) return;
  cloud.stop?.();
  cloud.stopAccount?.();
  if (cloud.api && cloud.api !== api) void cloud.api.signOut().catch(() => {});
  Object.assign(cloud, { config, api, online: false, owner: false, account: null, record: null, cached: null });
  try {
    const cache = JSON.parse(localStorage.getItem(cloudCacheKey()));
    if (cache?.revision) cloud.cached = { revision: cache.revision, store: normalizeStore(cache.store) };
  } catch {
    // Puede haber respaldo local o datos iniciales aunque la caché no esté disponible.
  }
  cloud.loading = true;
  notifyCloud(Boolean(cloud.cached));
  const fallbackTimer = window.setTimeout(() => {
    if (cloud.api !== api || !cloud.loading) return;
    cloud.loading = false;
    notifyCloud();
  }, 5000);
  cloud.stop = api.subscribe((record) => {
    window.clearTimeout(fallbackTimer);
    setCloudRecord(record);
  }, () => {
    cloud.online = false;
    notifyCloud();
  });
}

function cloudConnectionLost(error) {
  return navigator.onLine === false || ["unavailable", "deadline-exceeded"].includes(error?.code);
}

function onlyLocal(next, draft) {
  try {
    const payload = JSON.stringify(draft ? { ...next, firebaseDraft: draft } : next);
    try {
      localStorage.setItem(STORAGE_KEY, payload);
    } catch (error) {
      if (error.name !== "QuotaExceededError" || !draft) throw error;
      localStorage.removeItem(cloudCacheKey());
      localStorage.setItem(STORAGE_KEY, payload);
    }
  } catch (error) {
    const message = error.name === "QuotaExceededError"
      ? "El almacenamiento está lleno. Elimina algún producto con foto o reemplaza una imagen antes de volver a guardar."
      : "El navegador bloqueó el almacenamiento local.";
    throw new Error(message, { cause: error });
  }
  store = next;
}

async function updateStore(change) {
  if (cloud.saving) throw new Error("Hay un guardado en curso. Espera a que termine.");
  const draft = savedDraft();
  const base = cloud.record || cloud.cached;
  const next = change(draft || !base ? readStore() : base.store);
  if (cloud.api && cloud.online && cloud.record && !draft) {
    if (!cloud.owner) throw new Error("Conecta tu cuenta de Firebase en Cuenta / Seguridad para publicar cambios.");
    cloud.saving = true;
    try {
      const result = await cloud.api.publish(next, base);
      if (cloud.record?.revision === base.revision) setCloudRecord(result, false);
      return;
    } catch (error) {
      if (!cloudConnectionLost(error)) throw error;
      cloud.online = false;
    } finally {
      cloud.saving = false;
    }
  }
  const localDraft = cloud.config ? draft || { projectId: cloud.config.projectId, baseRevision: base?.revision ?? null } : null;
  onlyLocal(next, localDraft);
  if (cloud.config) window.dispatchEvent(new CustomEvent("idaotec-cloud", { detail: { refresh: false, keepStore: true } }));
}

function setOwnerAccount(value) {
  if (cloud.savingAccount) return;
  if (value && !validCMSAccount(value)) throw new Error("Las credenciales guardadas en Firebase no tienen un formato válido.");
  cloud.account = value;
  if (!value) return;
  const local = readCMSAccount();
  if (value.revision === local.revision && value.digest === local.digest && value.username === local.username) return;
  localStorage.setItem(CMS_ACCOUNT, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("idaotec-cloud-account"));
}

function startOwnerSession(account) {
  setOwnerAccount(account);
  cloud.owner = true;
  cloud.stopAccount?.();
  cloud.stopAccount = cloud.api.subscribeAccount((value) => {
    try {
      setOwnerAccount(value);
    } catch {
      // El cambio seguirá protegido por Firebase Auth y se volverá a leer al conectar.
    }
  });
}

async function closeOwnerSession() {
  cloud.owner = false;
  cloud.stopAccount?.();
  cloud.stopAccount = null;
  if (cloud.api) await cloud.api.signOut().catch(() => {});
}

async function saveCMSAccount(next) {
  if (cloud.api && cloud.online && cloud.record) {
    if (!cloud.owner) throw new Error("Conecta tu cuenta de Firebase para actualizar las credenciales de la tienda.");
    cloud.savingAccount = true;
    try {
      await cloud.api.saveAccount(next, cloud.account?.revision ?? null);
      cloud.account = next;
    } finally {
      cloud.savingAccount = false;
    }
  }
  localStorage.setItem(CMS_ACCOUNT, JSON.stringify(next));
}

function cloudStatus() {
  if (!cloud.config) return "Modo local.";
  if (savedDraft()) return "Hay cambios locales pendientes de sincronización.";
  if (cloud.loading) return "Conectando con Firestore…";
  if (!cloud.online) return "Respaldo local mientras se recupera la conexión.";
  if (!cloud.record) return "Firestore está disponible. Aún no hay datos publicados.";
  return cloud.owner ? "Conectado a Firestore. Los cambios se publican en tiempo real."
    : "Lectura desde Firestore. Conecta la cuenta de Firebase para publicar.";
}

async function prepareInitialCloudStore(state) {
  const next = structuredClone(state);
  async function prepare(container, key) {
    const value = container[key];
    if (!value.startsWith("data:image/")) return;
    container[key] = await optimizeImage({ type: value.slice(5, value.indexOf(";")) }, value);
  }
  const { identity, home, about, services } = next.content;
  const photos = [
    [identity, "logo"], [identity, "favicon"], [about, "image"],
    ...home.slides.map((_, index) => [home.slides, index]),
    ...identity.benefitIcons.map((_, index) => [identity.benefitIcons, index]),
    ...services.map((service) => [service, "image"]),
    ...next.products.map((product) => [product, "image"]),
  ];
  // Reduce el pico de memoria al migrar un catálogo existente.
  for (const [item, key] of photos) await prepare(item, key);
  return next;
}

function withCloudReadLimit(promise) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = window.setTimeout(() => reject(new Error("Firestore no respondió. Los datos locales siguen disponibles.")), 10_000);
  });
  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timer));
}

async function restoreOwnerSession() {
  const api = cloud.api;
  if (!api || cloud.owner) return;
  try {
    const account = await withCloudReadLimit(api.signIn());
    if (cloud.api === api && !$("#cms-mount").hidden) {
      startOwnerSession(account);
      notifyCloud();
    }
  } catch {
    // La lectura pública sigue activa aunque el dueño aún no haya iniciado sesión.
  }
}

async function bootstrapFirebase() {
  try {
    const module = await firebaseModule();
    const config = module.configuredFirebase();
    if (!config) return;
    cloud.config = config;
    cloud.loading = true;
    notifyCloud();
    const api = await withCloudReadLimit(module.openFirebase(config));
    useFirebase(config, api);
    if ($("#cms-login") && !$("#cms-mount").hidden) void restoreOwnerSession();
  } catch {
    if (!cloud.config) return;
    cloud.loading = false;
    notifyCloud();
  }
}

function initFirebaseSettings(form, sessionIsActive) {
  const feedback = $("#cms-firebase-feedback", form);
  const state = $("#cms-firebase-state", form);
  const fields = form.elements;
  const buttons = $$("button", form);
  let running = false;
  let sourceLoaded = false;

  function refresh() {
    setText(state, cloudStatus());
    if (cloud.config && !sourceLoaded && !fields.config.value) {
      fields.config.value = JSON.stringify(cloud.config, null, 2);
      sourceLoaded = true;
    }
  }

  async function run(action) {
    if (running || !sessionIsActive()) return;
    running = true;
    buttons.forEach((button) => { button.disabled = true; });
    feedback.hidden = false;
    feedback.classList.remove("is-error");
    setText(feedback, "Comprobando Firebase…");
    try {
      const module = await firebaseModule();
      const config = fields.config.value.trim() ? module.parseConfig(fields.config.value) : module.configuredFirebase();
      if (!config) throw new Error("Pega primero la configuración web de Firebase.");
      const message = await action(module, config);
      setText(feedback, message);
    } catch (error) {
      feedback.classList.add("is-error");
      let message = error.message;
      if (error.code === "permission-denied") message = "Firestore denegó el acceso. Revisa las reglas y el UID del propietario.";
      else if (error.code?.startsWith("auth/")) message = "Firebase Authentication no pudo verificar tu cuenta. Revisa el correo, la contraseña y la configuración del proveedor.";
      setText(feedback, message);
    } finally {
      fields.firebasePassword.value = "";
      buttons.forEach((button) => { button.disabled = false; });
      running = false;
      refresh();
    }
  }

  $("#cms-firebase-test", form).addEventListener("click", () => {
    void run(async (module, config) => {
      const api = await withCloudReadLimit(module.openFirebase(config));
      const populated = await withCloudReadLimit(api.probe());
      return populated ? "Lectura de Firestore verificada. Hay datos publicados." : "Conexión verificada. Firestore está listo para la primera publicación.";
    });
  });

  $("#cms-firebase-download", form).addEventListener("click", () => {
    void run(async (module, config) => {
      const url = URL.createObjectURL(new Blob([module.configFile(config)], { type: "text/javascript" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "firebase-config.js";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      return "Archivo preparado. Aplícalo en js/firebase-config.js y publica el sitio para activar los demás dispositivos.";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void run(async (module, config) => {
      if (cloud.saving) throw new Error("Hay un guardado en curso. Espera a que termine.");
      const api = cloud.api && JSON.stringify(cloud.config) === JSON.stringify(config)
        ? cloud.api : await withCloudReadLimit(module.openFirebase(config));
      const email = fields.firebaseEmail.value.trim();
      const password = fields.firebasePassword.value;
      if (Boolean(email) !== Boolean(password)) throw new Error("Indica el correo y la contraseña de Firebase Authentication.");
      const account = await withCloudReadLimit(api.signIn(email, password));
      const remote = await withCloudReadLimit(api.readStore());
      if (!sessionIsActive()) return "La sesión del panel terminó. Vuelve a iniciar sesión.";
      cloud.saving = true;
      try {
        const local = readLocalData();
        const draft = local?.firebaseDraft?.projectId === config.projectId ? local.firebaseDraft : null;
        const localAccount = readCMSAccount();
        let result = remote;
        if (!remote) {
          const initial = await prepareInitialCloudStore(readStore());
          if (!sessionIsActive()) return "La sesión del panel terminó. Vuelve a iniciar sesión.";
          result = await api.publish(initial, null, localAccount);
        } else if (draft) {
          if (draft.baseRevision !== remote.revision) {
            throw new Error("La nube cambió mientras editabas sin conexión. Los datos locales se conservaron. Revisa las diferencias antes de volver a publicar.");
          }
          result = await api.publish(readStore(), { ...remote, store: normalizeStore(remote.store) });
        }
        if (draft) onlyLocal(readStore(), null);
        module.rememberFirebase(config);
        useFirebase(config, api);
        setCloudRecord(result);
        startOwnerSession(account || await api.readAccount());
        fields.firebaseEmail.value = "";
        return remote && !draft ? "Conexión activa. Se cargaron los datos que ya estaban publicados."
          : "Datos sincronizados. Los dispositivos conectados ya pueden leer esta publicación.";
      } finally {
        cloud.saving = false;
      }
    });
  });

  refresh();
  void firebaseModule().then((module) => {
    if (!fields.config.value) {
      const config = module.configuredFirebase();
      if (config) fields.config.value = JSON.stringify(config, null, 2);
    }
  }).catch(() => {});
  return refresh;
}

function validProduct(product, categoryIds) {
  return Boolean(product
    && typeof product.id === "string"
    && typeof product.name === "string"
    && typeof product.description === "string"
    && typeof product.image === "string"
    && Number.isFinite(product.price)
    && product.price >= 0
    && categoryIds.has(product.category)
    && CONDITIONS.includes(product.condition));
}

function categoryName(id) {
  return store.categories.find((category) => category.id === id)?.name || "";
}

function cleanPhone(value) {
  if (typeof value !== "string" || !/^\+?[\d\s().-]+$/.test(value)) return "";
  const digits = value.replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : "";
}

function displayedPhone(value) {
  const honduras = value.match(/^504(\d{4})(\d{4})$/);
  return honduras ? `+504 ${honduras[1]}-${honduras[2]}` : `+${value}`;
}

function whatsappLink(message) {
  const url = new URL(`https://wa.me/${store.phone}`);
  if (message) url.searchParams.set("text", message);
  return url.href;
}

function updateWhatsAppLinks() {
  $$("[data-whatsapp]").forEach((link) => { link.href = whatsappLink(link.dataset.message); });
  $$("[data-phone-display]").forEach((element) => { element.textContent = displayedPhone(store.phone); });
}

function priceLabel(price) {
  return `L ${priceFormat.format(price)}`;
}

function normalize(text) {
  return String(text).toLocaleLowerCase("es-HN").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function imageSource(value) {
  const source = typeof value === "string" ? value.trim() : "";
  if (!source) return "";
  if (/^data:image\/(?:jpeg|webp);base64,[a-z\d+/=]+$/i.test(source)) return source;
  try {
    const url = new URL(source, document.baseURI);
    if (url.username || url.password) return "";
    if (["https:", "http:"].includes(url.protocol)) return source;
    if (location.protocol === "file:" && !/^(?:[a-z][\w+.-]*:|\/\/)/i.test(source)) return source;
  } catch {
    return "";
  }
  return "";
}

// Alternativas locales que conservan el tipo de producto si una imagen falla.
function imageFallback(category) {
  const illustrations = {
    celulares: '<rect x="87" y="25" width="106" height="170" rx="17" fill="#233d6c"/><rect x="97" y="38" width="86" height="143" rx="10" fill="url(#g)"/><path d="M97 142c30-3 38-45 86-60m-86 85c30-3 38-45 86-60" stroke="#a5d3ff" opacity=".55" stroke-width="5"/><path d="M128 45h24" stroke="#233d6c" stroke-width="4" stroke-linecap="round"/>',
    accesorios: '<path d="M91 130V91a49 49 0 0 1 98 0v39" fill="none" stroke="#2c4776" stroke-width="14"/><rect x="77" y="101" width="36" height="57" rx="13" fill="url(#g)"/><rect x="167" y="101" width="36" height="57" rx="13" fill="url(#g)"/>',
    hogar: '<path d="m140 40 69 38-69 39-69-39 69-38Z" fill="#b8d7fa"/><path d="m71 78 69 39v78l-69-39V78Z" fill="#588dd0"/><path d="m209 78-69 39v78l69-39V78Z" fill="#2d5088"/><path d="m103 60 69 39v30" fill="none" stroke="#e3f1ff" stroke-width="5"/>',
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220"><defs><linearGradient id="g" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#9bd2ff"/><stop offset="1" stop-color="#3879cf"/></linearGradient></defs><rect width="280" height="220" fill="#edf3fa"/>${Object.hasOwn(illustrations, category) ? illustrations[category] : illustrations.hogar}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function setProductImage(image, product) {
  const fallback = imageFallback(product.category);
  image.addEventListener("error", () => { image.src = fallback; }, { once: true });
  image.src = imageSource(product.image) || fallback;
  image.alt = product.name;
}

function initNavigation() {
  const nav = $("#main-nav");
  const button = $(".menu-toggle");
  const current = location.pathname.split("/").pop() || "index.html";

  $$("a", nav).forEach((link) => {
    if (link.getAttribute("href") === current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const toggle = (open) => {
    nav.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    button.innerHTML = icon(open ? "close" : "menu");
  };
  button.addEventListener("click", () => toggle(button.getAttribute("aria-expanded") === "false"));
  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      toggle(false);
      button.focus();
    }
  });
}

function initHiddenAdminAccess() {
  const openAdmin = () => location.assign("admin.html");

  window.addEventListener("keydown", (event) => {
    const isA = event.key ? event.key.toLowerCase() === "a" : event.code === "KeyA";
    if (!isA || !event.ctrlKey || !event.shiftKey || event.altKey || event.metaKey || event.repeat || event.isComposing) return;
    event.preventDefault();
    openAdmin();
  }, { capture: true });

  const copyright = $("[data-admin-copyright]");
  if (!copyright) return;

  const maxClickGap = 500;
  let clicks = 0;
  let lastClick = 0;
  document.addEventListener("click", (event) => {
    if (!copyright.contains(event.target)) {
      clicks = 0;
      return;
    }
    const now = performance.now();
    clicks = now - lastClick <= maxClickGap ? clicks + 1 : 1;
    lastClick = now;
    if (clicks === 5) {
      clicks = 0;
      openAdmin();
    }
  }, { capture: true });
}

function initSlider() {
  const slides = $$(".hero-slide");
  if (!slides.length) return;
  const dots = $$(".slider-dot");
  const control = $(".slider-pause");
  let current = 0;
  let paused = prefersReducedMotion.matches;
  let interval;

  function show(index) {
    current = index;
    slides.forEach((image, position) => image.classList.toggle("is-visible", position === index));
    dots.forEach((button, position) => {
      button.classList.toggle("is-current", position === index);
      button.setAttribute("aria-pressed", String(position === index));
    });
  }

  function start() {
    window.clearInterval(interval);
    control.setAttribute("aria-label", paused ? "Reanudar diapositivas" : "Pausar diapositivas");
    control.innerHTML = icon(paused ? "play" : "pause");
    if (!paused) interval = window.setInterval(() => show((current + 1) % slides.length), 5000);
  }

  dots.forEach((button) => button.addEventListener("click", () => {
    show(Number(button.dataset.slide));
    start();
  }));
  control.addEventListener("click", () => {
    paused = !paused;
    start();
  });
  prefersReducedMotion.addEventListener("change", (event) => {
    paused = event.matches;
    start();
  });
  start();
}

function initReveal() {
  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.remove("is-pending");
      observer.unobserve(target);
    });
  }, { threshold: 0.08 });
  $$(".reveal").forEach((element) => {
    if (element.getBoundingClientRect().top >= window.innerHeight) element.classList.add("is-pending");
    observer.observe(element);
  });
}

function createProductCard(product, animate = false) {
  const card = document.createElement("article");
  card.className = animate ? "product-card is-added" : "product-card";
  card.innerHTML = `
    <div class="product-art"><img width="500" height="500" loading="lazy" decoding="async"><span class="condition"></span></div>
    <div class="product-info"><p class="product-category"></p><h3></h3><p class="product-price"></p><button class="product-details" type="button">Ver detalles</button></div>`;
  setProductImage($("img", card), product);
  setCondition($(".condition", card), product, true);
  $("h3", card).textContent = product.name;
  $(".product-category", card).textContent = categoryName(product.category);
  $(".product-price", card).textContent = priceLabel(product.price);
  const button = $(".product-details", card);
  button.setAttribute("aria-label", `Ver detalles de ${product.name}`);
  button.addEventListener("click", () => openProduct(product));
  return card;
}

function setCondition(badge, product, hideNotApplicable = false) {
  badge.textContent = product.condition;
  badge.classList.toggle("used", product.condition === "Seminuevo");
  badge.hidden = hideNotApplicable && product.condition === "N/A";
}

function renderFeatured() {
  const featured = $("#featured-grid");
  if (!featured) return;
  featured.setAttribute("aria-busy", String(cloud.loading));
  const featuredProducts = store.products.filter((product) => product.featured);
  if (!featuredProducts.length) {
    const text = document.createElement("p");
    text.textContent = "Aún no hay productos destacados. Puedes explorar el catálogo completo.";
    featured.replaceChildren(text);
    return;
  }
  featured.replaceChildren(...featuredProducts.map((product) => createProductCard(product)));
}

let refreshCatalog;
function initCatalog() {
  const grid = $("#catalog-grid");
  if (!grid) return;
  const search = $("#catalog-search");
  const count = $("#catalog-count");
  const empty = $("#catalog-empty");
  const more = $("#catalog-more");
  const filters = $("#catalog-filters");
  let filterSignature;
  let category = "all";
  let expanded = false;
  let transition;

  function render() {
    window.clearTimeout(transition);
    if (category !== "all" && !store.categories.some(({ id }) => id === category)) category = "all";
    const signature = JSON.stringify(store.categories);
    if (signature !== filterSignature) {
      const entries = [{ id: "all", name: "Todos" }, ...store.categories];
      filters.replaceChildren(...entries.map(({ id, name }) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-button";
        button.dataset.category = id;
        const categoryIcon = Object.hasOwn(CATEGORY_ICONS, id) ? CATEGORY_ICONS[id] : id === "all" ? "grid" : "box";
        button.innerHTML = icon(categoryIcon);
        button.append(document.createTextNode(name));
        return button;
      }));
      filterSignature = signature;
    }
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    const filtering = terms.length > 0 || category !== "all";
    const matches = store.products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      const searchable = normalize([
        product.name, product.description, product.condition, categoryName(product.category), product.keywords || "",
      ].join(" "));
      return terms.every((term) => searchable.includes(term));
    });
    const visible = expanded || filtering ? matches : matches.slice(0, INITIAL_VISIBLE);
    grid.replaceChildren(...visible.map((product, index) => createProductCard(product, index >= INITIAL_VISIBLE)));
    empty.hidden = matches.length > 0;
    count.textContent = `Mostrando ${visible.length} de ${matches.length} ${matches.length === 1 ? "producto" : "productos"}`;
    if (cloud.loading) count.textContent += " · Actualizando catálogo…";
    grid.setAttribute("aria-busy", String(cloud.loading));
    more.hidden = filtering || matches.length <= INITIAL_VISIBLE;
    more.setAttribute("aria-expanded", String(expanded && !filtering));
    more.innerHTML = expanded && !filtering
      ? `${icon("minus")}<span>Ver Menos</span>`
      : `${icon("plus")}<span>Ver Más Productos</span>`;
    $$("button", filters).forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.category === category)));
  }

  search.addEventListener("input", () => {
    expanded = false;
    render();
  });
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    category = button.dataset.category;
    expanded = false;
    render();
  });
  $("#clear-filters").addEventListener("click", () => {
    search.value = "";
    category = "all";
    expanded = false;
    render();
    search.focus();
  });
  more.addEventListener("click", () => {
    window.clearTimeout(transition);
    expanded = !expanded;
    if (expanded || prefersReducedMotion.matches) {
      render();
      return;
    }
    [...grid.children].slice(INITIAL_VISIBLE).forEach((card) => {
      card.classList.remove("is-added");
      card.classList.add("is-removing");
    });
    transition = window.setTimeout(() => {
      render();
      more.scrollIntoView({ block: "nearest" });
    }, 200);
  });

  refreshCatalog = render;
  render();
}

function createDialog(id, className, titleId, content) {
  const dialog = document.createElement("dialog");
  dialog.id = id;
  dialog.className = className;
  dialog.setAttribute("aria-labelledby", titleId);
  dialog.innerHTML = `<button type="button" class="icon-button dialog-close" aria-label="Cerrar ventana">${icon("close")}</button>${content}`;
  document.body.append(dialog);
  $(".dialog-close", dialog).addEventListener("click", () => dialog.close());
  let startedOutside = false;
  dialog.addEventListener("pointerdown", (event) => { startedOutside = event.target === dialog; });
  dialog.addEventListener("click", (event) => {
    if (startedOutside && event.target === dialog) dialog.close();
    startedOutside = false;
  });
  return dialog;
}

let activeProduct;
let quantity = 1;
let productDialog;

function openProduct(product) {
  activeProduct = product;
  quantity = 1;
  if (!productDialog) {
    productDialog = createDialog("product-dialog", "product-dialog", "product-title", `
      <div class="product-dialog-layout">
        <figure class="product-dialog-art"></figure>
        <div class="product-dialog-info">
          <div class="product-meta"><span class="product-category"></span><span class="condition"></span></div>
          <h2 id="product-title"></h2>
          <p class="product-price"></p>
          <p class="product-description"></p>
          <div class="quantity">
            <span id="quantity-label">Cantidad</span>
            <div class="quantity-stepper" role="group" aria-labelledby="quantity-label">
              <button type="button" data-quantity="-1" aria-label="Reducir cantidad">${icon("minus")}</button>
              <output aria-live="polite">1</output>
              <button type="button" data-quantity="1" aria-label="Aumentar cantidad">${icon("plus")}</button>
            </div>
          </div>
          <a class="button button-whatsapp product-order" target="_blank" rel="noopener noreferrer">${icon("chat")} Pedir por WhatsApp</a>
        </div>
      </div>`);
    $$("[data-quantity]", productDialog).forEach((button) => button.addEventListener("click", () => {
      quantity = Math.min(MAX_QUANTITY, Math.max(1, quantity + Number(button.dataset.quantity)));
      updateOrderLink();
    }));
  }

  renderProductDetail(product);
  productDialog.showModal();
}

function renderProductDetail(product) {
  const photo = document.createElement("img");
  setProductImage(photo, product);
  $(".product-dialog-art", productDialog).replaceChildren(photo);
  $("#product-title", productDialog).textContent = product.name;
  $(".product-category", productDialog).textContent = categoryName(product.category);
  $(".product-price", productDialog).textContent = priceLabel(product.price);
  $(".product-description", productDialog).textContent = product.description;
  setCondition($(".condition", productDialog), product);
  updateOrderLink();
}

function updateOrderLink() {
  if (!productDialog || !activeProduct) return;
  const { name, condition, price } = activeProduct;
  $("output", productDialog).textContent = quantity;
  $('[data-quantity="-1"]', productDialog).disabled = quantity === 1;
  $('[data-quantity="1"]', productDialog).disabled = quantity === MAX_QUANTITY;
  const message = `Hola IDAOTEC, me interesa hacer el siguiente pedido: ${name} | Estado: ${condition} | Cantidad: ${quantity} | Precio unitario: ${priceLabel(price)}. ¿Tienen disponibilidad?`;
  $(".product-order", productDialog).href = whatsappLink(message);
}

function initServiceTabs() {
  const tabs = $$(".service-tab");
  function activate(index, focus = false) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(index));
    tab.addEventListener("keydown", (event) => {
      const indices = {
        ArrowUp: (index - 1 + tabs.length) % tabs.length,
        ArrowDown: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(indices, event.key)) return;
      event.preventDefault();
      activate(indices[event.key], true);
    });
  });
}

function initContact() {
  const form = $("#contact-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("nombre").trim();
    const phone = data.get("telefono").trim();
    const type = data.get("tipo");
    const message = data.get("mensaje").trim();
    const fields = [[form.elements.nombre, name], [form.elements.telefono, phone], [form.elements.mensaje, message]];
    fields.forEach(([field, value]) => field.setCustomValidity(value ? "" : "Completa este campo."));
    if (!form.reportValidity()) return;

    const link = document.createElement("a");
    link.href = whatsappLink(`Hola IDAOTEC, quisiera hacer una consulta.\nNombre: ${name}\nTeléfono: ${phone}\nTipo de consulta: ${type}\nMensaje: ${message}`);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
  });
  form.addEventListener("input", (event) => event.target.setCustomValidity(""));
}

// Contenido editable y enlaces compartidos por las páginas de la tienda.
function webURL(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

function googleMapsURL(value) {
  const url = webURL(value);
  if (!url || url.protocol !== "https:") return null;
  if (url.hostname === "maps.app.goo.gl") return url;
  if (url.hostname === "goo.gl" && url.pathname.startsWith("/maps/")) return url;
  if (url.hostname === "maps.google.com") return url;
  if (["www.google.com", "google.com"].includes(url.hostname) && /^\/maps(?:\/|$)/.test(url.pathname)) return url;
  return null;
}

function mapEmbedURL(contact) {
  const url = googleMapsURL(contact.maps);
  if (url?.pathname.startsWith("/maps/embed") && url.searchParams.has("pb")) return url.href;

  const fallbackAddress = contact.address === DEFAULT_CONTENT.contact.address && contact.maps === DEFAULT_CONTENT.contact.maps
    ? "14.580071,-87.727351"
    : contact.address;
  const pathCoordinates = url?.pathname.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  const pinCoordinates = url?.pathname.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  const searchCoordinates = url?.pathname.match(/\/search\/(-?\d+(?:\.\d+)?),\+?(-?\d+(?:\.\d+)?)/);
  const coordinates = pinCoordinates || pathCoordinates || searchCoordinates;
  const place = url?.searchParams.get("q") || url?.searchParams.get("query")
    || (coordinates ? coordinates.slice(1).join(",") : fallbackAddress);
  if (place === "14.580071,-87.727351") {
    return "https://www.google.com/maps?q=14.580071,-87.727351&z=16&output=embed";
  }
  const query = new URLSearchParams({ q: place, z: "16", output: "embed" });
  return "https://www.google.com/maps?" + query;
}

function setText(element, value) {
  if (element && element.textContent !== value) element.textContent = value;
}

function setImageAttribute(image, value, fallback) {
  if (!image) return;
  const brandText = $(".brand-fallback", image.parentElement);
  const hasBackup = brandText || image.matches(".hero-slide, [data-icon-fallback]");
  const setVisible = (visible) => {
    image.hidden = !visible;
    if (brandText) brandText.hidden = visible;
  };
  const recover = () => {
    if (image.getAttribute("src") !== fallback) image.src = fallback;
    else if (hasBackup) setVisible(false);
  };
  if (!image.dataset.cmsFallback) {
    image.dataset.cmsFallback = fallback;
    image.addEventListener("error", recover);
  }
  const source = imageSource(value) || fallback;
  if (image.getAttribute("src") !== source) {
    setVisible(true);
    image.src = source;
  } else if (image.complete && !image.naturalWidth) {
    recover();
  }
}

function renderVisualIdentity() {
  const { logo, favicon, benefitIcons } = store.content.identity;
  const defaults = DEFAULT_CONTENT.identity;
  const customLogo = imageSource(logo);
  $$(".brand img").forEach((image) => {
    const customized = customLogo && customLogo !== defaults.logo;
    image.style.maxHeight = customized ? "69px" : "";
    image.style.objectFit = customized ? "contain" : "";
    setImageAttribute(image, logo, defaults.logo);
  });
  $$("[data-icon-fallback]").forEach((image, index) => {
    setImageAttribute(image, benefitIcons[index], defaults.benefitIcons[index]);
  });
  const tabIcon = $('link[rel="icon"]');
  if (tabIcon) {
    const source = imageSource(favicon) || defaults.favicon;
    tabIcon.href = source;
    tabIcon.type = /^data:(image\/(?:webp|jpeg));/.exec(source)?.[1] || "image/png";
  }

  const footer = $(".footer-brand");
  if (!footer) return;
  let footerLogo = $("[data-cms-footer-logo]", footer.parentElement);
  if (!customLogo || customLogo === defaults.logo) {
    footerLogo?.remove();
    footer.hidden = false;
    return;
  }
  if (!footerLogo) {
    footerLogo = document.createElement("img");
    footerLogo.setAttribute("data-cms-footer-logo", "");
    footerLogo.alt = "IDAOTEC Technology Solutions";
    footerLogo.style.cssText = "width:145px;height:60px;object-fit:contain;background:#fff;border-radius:8px;margin-bottom:.8rem";
    footerLogo.hidden = true;
    const showLogo = (visible) => {
      footerLogo.hidden = !visible;
      footer.hidden = visible;
    };
    footerLogo.addEventListener("load", () => showLogo(true));
    footerLogo.addEventListener("error", () => showLogo(false));
    footer.before(footerLogo);
  }
  if (footerLogo.getAttribute("src") !== customLogo) footerLogo.src = customLogo;
}

function applyCards(elements, values, heading) {
  elements.forEach((card, index) => {
    setText($(heading, card), values[index].title);
    setText($("p", card), values[index].description);
  });
}

function renderPublicContent() {
  const { home, about, services, contact } = store.content;
  renderVisualIdentity();
  setImageAttribute($("[data-story-image]"), about.image, DEFAULT_CONTENT.about.image);
  const title = $(".hero-copy h1");
  setText(title, home.title);
  title?.toggleAttribute("data-custom-title", home.title !== DEFAULT_CONTENT.home.title);
  setText($(".hero-tagline"), home.tagline);
  setText($("[data-home-location]"), contact.address === DEFAULT_CONTENT.contact.address ? "El Rosario, Comayagua" : contact.address);
  $$(".hero-slide").forEach((image, index) => setImageAttribute(image, home.slides[index], DEFAULT_CONTENT.home.slides[index]));
  applyCards($$(".benefit"), home.benefits, "h2");

  const history = $(".story > div");
  if (history && $$("p", history).map((paragraph) => paragraph.textContent).join("\n\n") !== about.history) {
    $$("p", history).forEach((paragraph) => paragraph.remove());
    const paragraphs = about.history.split(/\n\s*\n/).map((value) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = value;
      paragraph.className = "cms-published-history";
      return paragraph;
    });
    history.append(...paragraphs);
  }
  const mission = $$(".mission-card p");
  setText(mission[0], about.mission);
  setText(mission[1], about.vision);
  applyCards($$(".value-card"), about.values, "h3");

  $$(".service-tab").forEach((tab, index) => {
    const service = services[index];
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    const image = $("img", panel);
    setText($("strong", tab), service.title);
    setText($("small", tab), service.summary);
    setText($("h2", panel), service.title);
    setText($("p", panel), service.description);
    setImageAttribute(image, service.image, DEFAULT_CONTENT.services[index].image);
    image.alt = service.image === DEFAULT_CONTENT.services[index].image ? service.alt : service.title;
    const link = $("[data-whatsapp]", panel);
    link.dataset.message = "Hola IDAOTEC, quisiera consultar sobre " + service.title.toLocaleLowerCase("es-HN") + ". ¿Me podrían brindar más información?";
  });
  setImageAttribute($(".service-banner img"), services[1].image, DEFAULT_CONTENT.services[1].image);

  $$("[data-store-address]").forEach((element) => setText(element, contact.address));
  $$("[data-store-days]").forEach((element) => setText(element, contact.days));
  $$("[data-store-hours]").forEach((element) => setText(element, contact.hours));
  $$("[data-store-schedule]").forEach((element) => setText(element, contact.days + ", " + contact.hours));
  const mapLink = googleMapsURL(contact.maps)?.href || DEFAULT_CONTENT.contact.maps;
  $$("[data-map-link]").forEach((link) => { link.href = mapLink; });
  const embedded = mapEmbedURL(contact);
  $$("[data-store-map]").forEach((frame) => {
    if (frame.getAttribute("src") !== embedded) frame.src = embedded;
  });
  $$("[data-social]").forEach((link) => {
    const key = link.dataset.social;
    link.href = webURL(contact[key])?.href || DEFAULT_CONTENT.contact[key];
  });
  updateWhatsAppLinks();
}

function syncPublicStore(next = currentStore()) {
  store = next;
  renderPublicContent();
  refreshCatalog?.();
  renderFeatured();
  if (!productDialog?.open) return;
  const current = store.products.find((product) => product.id === activeProduct.id);
  if (!current) {
    productDialog.close();
    return;
  }
  activeProduct = current;
  renderProductDetail(current);
}

const CMS_ACCOUNT = "idaotec.cms.account.v1";
const CMS_SESSION = "idaotec.cms.session";
const CMS_ATTEMPTS = "idaotec.cms.attempts";
const CMS_IDLE_MS = 30 * 60 * 1000;
const CMS_LOCK_MS = 60 * 1000;
const DEFAULT_CMS_ACCOUNT = {
  username: "admin",
  digest: "5c872c16dd28d805dafd37a13841893bbdc37955de52af359f90bf2ca0c526b8",
  revision: "default"
};

// La cuenta se valida en el cliente y se guarda por origen, aparte del catálogo.
function readCMSAccount() {
  const raw = localStorage.getItem(CMS_ACCOUNT);
  if (raw === null) return DEFAULT_CMS_ACCOUNT;
  const account = JSON.parse(raw);
  if (!validCMSAccount(account)) throw new Error("Los datos de la cuenta local no se pudieron leer.");
  return account;
}

function validCMSAccount(value) {
  return Boolean(value && typeof value.username === "string" && value.username.trim()
    && typeof value.digest === "string" && /^[a-f0-9]{64}$/.test(value.digest)
    && typeof value.revision === "string" && value.revision);
}

async function hashCMSPassword(password) {
  const bytes = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

const MAX_IMAGE_SIDE = 600;
const IMAGE_QUALITY = .65;
// Se limita también el tamaño codificado para fotos con mucho detalle.
const MAX_IMAGE_CHARS = 150_000;

async function optimizeImage(file, url) {
  if (file.type && (!file.type.startsWith("image/") || file.type === "image/svg+xml")) {
    throw new Error("Selecciona una foto en un formato compatible, como JPEG, PNG o WebP.");
  }
  const image = new Image();
  image.src = url;
  await image.decode();
  if (!image.naturalWidth || !image.naturalHeight) throw new Error("La imagen no se pudo abrir.");

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) throw new Error("El navegador no pudo procesar la imagen.");
  let scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
  let encoded;
  do {
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    encoded = canvas.toDataURL("image/webp", IMAGE_QUALITY);
    if (!encoded.startsWith("data:image/webp;")) encoded = canvas.toDataURL("image/jpeg", IMAGE_QUALITY);
    if (encoded.length < MAX_IMAGE_CHARS && imageSource(encoded)) return encoded;
    scale *= .8;
  } while (Math.max(canvas.width, canvas.height) > 120);
  throw new Error("La imagen supera el tamaño compatible.");
}

function createUploader(element) {
  const input = $('input[type="file"]', element);
  const preview = $("img", element);
  const status = $("[role=status]", element);
  let current = "";
  let sequence = 0;
  let pending = false;
  let error = "";

  function show(src) {
    preview.hidden = !src;
    if (src) preview.src = src;
    else preview.removeAttribute("src");
  }

  function report(message, invalid = false) {
    status.textContent = message;
    status.classList.toggle("is-error", invalid);
    status.hidden = !message;
  }

  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    const request = ++sequence;
    pending = true;
    error = "";
    report("Optimizando imagen…");
    let original;
    try {
      original = URL.createObjectURL(file);
      show(original);
      const optimized = await optimizeImage(file, original);
      if (request !== sequence) return;
      current = optimized;
      show(current);
      report("Imagen lista para guardar.");
    } catch {
      if (request !== sequence) return;
      error = "No se pudo procesar la foto. Selecciona un archivo JPEG, PNG o WebP válido.";
      input.value = "";
      show(current);
      report(error, true);
    } finally {
      if (original) URL.revokeObjectURL(original);
      if (request === sequence) pending = false;
    }
  });

  return {
    reset(src = "") {
      sequence += 1;
      current = imageSource(src);
      pending = false;
      error = "";
      input.value = "";
      report("");
      show(current);
    },
    value() {
      if (pending) throw new Error("Espera a que termine la optimización de la imagen.");
      if (error) throw new Error(error);
      return current;
    },
  };
}

// El acceso y la caducidad se aplican en el cliente. El contenido vive en este navegador.
function initCMSLogin() {
  const login = $("#cms-login");
  const loginScreen = $("#cms-sign-in");
  const mount = $("#cms-mount");
  const template = $("#cms-template");
  const toggle = $("#cms-password-toggle");
  const password = $("#cms-password");
  const submit = $('button[type="submit"]', login);
  const error = $("#cms-login-error");
  const countdown = $("#cms-lockout");
  const cryptoReady = Boolean(window.crypto?.subtle && window.TextEncoder);
  let memoryAttempts = { failed: 0, until: 0 };
  let busy = false;
  let lockTimer;
  let idleTimer;
  let lastWrite = 0;
  let syncDashboard;

  renderVisualIdentity();

  function showError(message, success = false) {
    error.classList.toggle("cms-error", !success);
    error.classList.toggle("cms-status", success);
    error.textContent = message;
    error.hidden = !message;
  }

  function hidePassword() {
    password.type = "password";
    toggle.setAttribute("aria-pressed", "false");
    toggle.setAttribute("aria-label", "Mostrar contraseña");
    toggle.innerHTML = icon("eye");
  }

  toggle.addEventListener("click", () => {
    if (password.type === "text") {
      hidePassword();
      return;
    }
    password.type = "text";
    toggle.setAttribute("aria-pressed", "true");
    toggle.setAttribute("aria-label", "Ocultar contraseña");
    toggle.innerHTML = icon("eye-off");
  });

  function attempts() {
    let record = memoryAttempts;
    try {
      record = JSON.parse(localStorage.getItem(CMS_ATTEMPTS));
    } catch {
      // Se conserva un contador en memoria si el navegador bloquea el almacenamiento.
    }
    if (!record || !Number.isFinite(record.failed) || !Number.isFinite(record.until) || (record.until && record.until <= Date.now())) {
      return { failed: 0, until: 0 };
    }
    return record;
  }

  function setAttempts(record) {
    memoryAttempts = record;
    try {
      localStorage.setItem(CMS_ATTEMPTS, JSON.stringify(record));
    } catch {
      // El bloqueo de esta pestaña sigue funcionando en memoria.
    }
  }

  function tickLock() {
    const remaining = Math.max(0, Math.ceil((attempts().until - Date.now()) / 1000));
    countdown.hidden = !remaining;
    setText(countdown, remaining ? "Acceso bloqueado. Intenta de nuevo en " + remaining + " s." : "");
    submit.disabled = busy || !cryptoReady || remaining > 0;
    if (remaining && !lockTimer) lockTimer = window.setInterval(tickLock, 250);
    if (!remaining && lockTimer) {
      window.clearInterval(lockTimer);
      lockTimer = undefined;
    }
    return remaining;
  }

  function sessionActivity() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(CMS_SESSION));
      const session = typeof saved === "number" ? { lastActivity: saved, revision: "default" } : saved;
      const age = Date.now() - session?.lastActivity;
      return age >= 0 && age < CMS_IDLE_MS && session.revision === readCMSAccount().revision ? session : null;
    } catch {
      return null;
    }
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(CMS_SESSION);
    } catch {
      // La interfaz se cierra aunque la API de almacenamiento no esté disponible.
    }
    window.clearTimeout(idleTimer);
    lastWrite = 0;
  }

  function showLogin(message, success = false) {
    clearSession();
    syncDashboard = undefined;
    mount.hidden = true;
    mount.replaceChildren();
    loginScreen.hidden = false;
    login.reset();
    hidePassword();
    tickLock();
    showError(message, success);
    $("#cms-user").focus();
  }

  function sessionIsActive() {
    if (mount.hidden) return false;
    const session = sessionActivity();
    if (session) return session;
    if (cloud.owner) void closeOwnerSession();
    showLogin("La sesión expiró por inactividad. Inicia sesión de nuevo.");
    return false;
  }

  function scheduleExpiry(lastActivity) {
    window.clearTimeout(idleTimer);
    const wait = Math.max(0, CMS_IDLE_MS - (Date.now() - lastActivity));
    idleTimer = window.setTimeout(() => {
      const session = sessionIsActive();
      if (session) scheduleExpiry(session.lastActivity);
    }, wait);
  }

  function trackActivity() {
    const session = sessionIsActive();
    if (!session) return;
    const now = Date.now();
    if (now - lastWrite < 1000) return;
    try {
      sessionStorage.setItem(CMS_SESSION, JSON.stringify({ ...session, lastActivity: now }));
      lastWrite = now;
      scheduleExpiry(now);
    } catch {
      showLogin("El navegador bloqueó el almacenamiento de la sesión.");
    }
  }

  function showDashboard(lastActivity) {
    lastWrite = lastActivity;
    mount.replaceChildren(template.content.cloneNode(true));
    store = currentStore();
    renderVisualIdentity();
    syncDashboard = initCMSDashboard(mount, sessionIsActive, showLogin);
    loginScreen.hidden = true;
    mount.hidden = false;
    $("#cms-logout", mount).addEventListener("click", () => {
      clearSession();
      syncDashboard = undefined;
      mount.hidden = true;
      mount.replaceChildren();
      if (cloud.api) void closeOwnerSession().finally(() => location.replace("index.html"));
      else location.replace("index.html");
    });
    if (cloud.api) void restoreOwnerSession();
    $("#cms-tab-categories", mount).focus();
    scheduleExpiry(lastActivity);
  }

  async function validate(event) {
    event.preventDefault();
    if (busy || tickLock() || !cryptoReady) return;
    busy = true;
    showError("");
    tickLock();
    try {
      const username = login.elements.username.value.trim();
      const hex = await hashCMSPassword(password.value);
      const account = readCMSAccount();
      password.value = "";
      hidePassword();
      if (attempts().until > Date.now()) return;
      if (username !== account.username || hex !== account.digest) {
        const failed = attempts().failed + 1;
        setAttempts({ failed, until: failed >= 3 ? Date.now() + CMS_LOCK_MS : 0 });
        if (failed < 3) showError("Usuario o contraseña incorrectos. Intentos restantes: " + (3 - failed) + ".");
        password.focus();
        return;
      }
      const now = Date.now();
      sessionStorage.setItem(CMS_SESSION, JSON.stringify({ lastActivity: now, revision: account.revision }));
      setAttempts({ failed: 0, until: 0 });
      login.reset();
      showDashboard(now);
    } catch {
      showError("No se pudo iniciar sesión. Verifica que el navegador permita almacenar la sesión.");
    } finally {
      busy = false;
      tickLock();
    }
  }

  login.addEventListener("submit", validate);
  ["pointerdown", "keydown", "input", "wheel"].forEach((event) => mount.addEventListener(event, trackActivity, { capture: true, passive: true }));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sessionIsActive(); });
  window.addEventListener("pageshow", () => sessionIsActive());
  window.addEventListener("storage", (event) => {
    if (event.key === CMS_ATTEMPTS || event.key === null) tickLock();
    if (event.key === CMS_ACCOUNT && !mount.hidden && !sessionActivity()) {
      showLogin("La cuenta cambió. Inicia sesión con las credenciales actuales.");
    }
    if (event.key === STORAGE_KEY || event.key === null) {
      store = currentStore();
      renderVisualIdentity();
      if (sessionIsActive()) syncDashboard();
    }
  });
  window.addEventListener("idaotec-cloud", ({ detail }) => {
    if (!detail.keepStore) store = currentStore();
    renderVisualIdentity();
    if (sessionIsActive()) syncDashboard(detail.refresh);
  });
  window.addEventListener("idaotec-cloud-account", () => {
    if (!mount.hidden && !sessionActivity()) showLogin("La cuenta se sincronizó. Inicia sesión con las credenciales actuales.", true);
  });

  const active = sessionActivity();
  if (cryptoReady && active) showDashboard(active.lastActivity);
  else if (!cryptoReady) showError("Para iniciar sesión, abre la tienda mediante HTTPS o en localhost.");
  tickLock();
}

function initCMSDashboard(mount, sessionIsActive, showLogin) {
  const uploaderTemplate = $("#cms-image-uploader");
  $$("[data-cms-image]", mount).forEach((host) => {
    const uploader = uploaderTemplate.content.firstElementChild.cloneNode(true);
    uploader.dataset.upload = host.dataset.cmsImage;
    $("strong", uploader).textContent = host.dataset.label;
    const input = $("input", uploader);
    input.name = host.dataset.cmsImage;
    input.setAttribute("aria-label", host.dataset.label);
    host.replaceChildren(uploader);
  });

  const find = (selector) => $(selector, mount);
  const status = find("#cms-status");
  const tabs = $$('[role="tab"]', mount);
  const categoryForm = find("#cms-category-form");
  const categoryNameField = categoryForm.elements.categoryName;
  const categoryList = find("#cms-category-list");
  const productForm = find("#cms-product-form");
  const product = productForm.elements;
  const productSearch = find("#cms-product-search");
  const productList = find("#cms-product-list");
  const homeForm = find("#cms-home-form");
  const aboutForm = find("#cms-about-form");
  const serviceForm = find("#cms-service-form");
  const contactForm = find("#cms-contact-form");
  const accountForm = find("#cms-account-form");
  const refreshFirebase = initFirebaseSettings(find("#cms-firebase-form"), sessionIsActive);
  const dirtyForms = new Set();
  for (const type of ["input", "change"]) {
    mount.addEventListener(type, (event) => { if (event.target.form) dirtyForms.add(event.target.form); });
  }
  const confirmation = find("#cms-confirm");
  const confirmForm = find("#cms-confirm-form");
  const replacement = confirmForm.elements.replacement;
  const uploads = new Map($$("[data-upload]", mount).map((element) => [element.dataset.upload, createUploader(element)]));
  let editedCategory = "";
  let editedProduct = "";
  let confirmAction;

  function announce(message = "", invalid = false) {
    const pending = !invalid && message && savedDraft() ? " Guardado en este navegador. Sincroniza desde Cuenta / Seguridad." : "";
    status.textContent = message + pending;
    status.hidden = !message;
    status.classList.toggle("is-error", invalid);
    if (message) status.scrollIntoView({ block: "nearest" });
  }

  function activateTab(index, focus = false) {
    tabs.forEach((tab, position) => {
      const selected = index === position;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    });
    announce();
    if (focus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(index));
    tab.addEventListener("keydown", (event) => {
      const keys = {
        ArrowUp: (index - 1 + tabs.length) % tabs.length,
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowDown: (index + 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      activateTab(keys[event.key], true);
    });
  });

  function onSubmit(form, action) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!sessionIsActive()) return;
      try {
        await action(form.elements);
        dirtyForms.delete(form);
      } catch (error) {
        announce(error.message, true);
      }
    });
  }

  function requiredText(field) {
    const value = field.value.trim();
    if (!value) {
      field.focus();
      const label = field.labels?.[0] || field.closest("label");
      throw new Error("Completa el campo «" + (label?.textContent.trim() || "obligatorio") + "».");
    }
    return value;
  }

  function newID() {
    return window.crypto.randomUUID?.() || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  }

  function options(select, entries, placeholder) {
    select.replaceChildren(...(placeholder ? [new Option(placeholder, "")] : []),
      ...entries.map(({ id, name }) => new Option(name, id)));
  }

  function actionButtons(name, id) {
    const actions = document.createElement("div");
    actions.className = "cms-row-actions";
    actions.innerHTML = '<button type="button" class="icon-button" data-edit>' + icon("edit")
      + '</button><button type="button" class="icon-button" data-remove>' + icon("trash") + "</button>";
    const edit = $("[data-edit]", actions);
    const remove = $("[data-remove]", actions);
    edit.dataset.edit = id;
    remove.dataset.remove = id;
    edit.setAttribute("aria-label", "Editar " + name);
    remove.setAttribute("aria-label", "Eliminar " + name);
    return actions;
  }

  function renderCategories() {
    categoryList.replaceChildren(...store.categories.map(({ id, name }) => {
      const row = document.createElement("li");
      const title = document.createElement("span");
      title.textContent = name;
      row.append(title, actionButtons(name, id));
      return row;
    }));
    if (!store.categories.length) {
      const empty = document.createElement("li");
      empty.className = "cms-empty";
      empty.textContent = "Todavía no hay categorías.";
      categoryList.append(empty);
    }

    const selected = product.category.value;
    const placeholder = store.categories.length ? "Selecciona una categoría" : "Crea una categoría primero";
    options(product.category, store.categories, placeholder);
    product.category.value = store.categories.some(({ id }) => id === selected) ? selected : "";
    $('button[type="submit"]', productForm).disabled = !store.categories.length;
  }

  function renderProducts() {
    const query = normalize(productSearch.value).trim();
    const rows = store.products.filter((entry) => normalize(entry.name + " " + categoryName(entry.category)).includes(query));
    productList.replaceChildren(...rows.map((entry) => {
      const row = document.createElement("tr");
      [entry.name, categoryName(entry.category), entry.condition, priceLabel(entry.price), entry.featured ? "Sí" : "—"].forEach((text, index) => {
        const cell = row.insertCell();
        cell.textContent = text;
        if (index === 3) cell.className = "cms-price";
      });
      row.insertCell().append(actionButtons(entry.name, entry.id));
      return row;
    }));
    if (!rows.length) {
      const cell = productList.insertRow().insertCell();
      cell.colSpan = 6;
      cell.className = "cms-empty";
      cell.textContent = query ? "No hay productos que coincidan." : "Todavía no hay productos.";
    }
  }

  function resetCategoryForm() {
    categoryForm.reset();
    editedCategory = "";
    find("#cms-category-form-title").textContent = "Nueva categoría";
    find("#cms-category-cancel").hidden = true;
  }

  function resetProductForm() {
    productForm.reset();
    product.category.value = "";
    editedProduct = "";
    uploads.get("productImage").reset();
    find("#cms-product-form-title").textContent = "Nuevo producto";
    find("#cms-product-cancel").hidden = true;
  }

  function askConfirmation(title, message, label, action, destinations = null) {
    find("#cms-confirm-title").textContent = title;
    find("#cms-confirm-copy").textContent = message;
    find("#cms-confirm-action").textContent = label;
    find("#cms-confirm-reassign").hidden = !destinations;
    replacement.required = Boolean(destinations);
    options(replacement, destinations || [], destinations ? "Selecciona una categoría" : "");
    confirmAction = action;
    confirmation.showModal();
    find("#cms-confirm-cancel").focus();
  }

  find("#cms-confirm-cancel").addEventListener("click", () => confirmation.close());
  confirmation.addEventListener("close", () => { confirmAction = null; });
  onSubmit(confirmForm, async () => {
    const action = confirmAction;
    const newCategory = replacement.value;
    confirmation.close();
    await action?.(newCategory);
  });

  onSubmit(categoryForm, async () => {
    const name = requiredText(categoryNameField);
    const id = editedCategory || newID();
    const editing = Boolean(editedCategory);
    await updateStore((current) => {
      if (current.categories.some((category) => category.id !== id && normalize(category.name) === normalize(name))) {
        throw new Error("Ya hay una categoría con ese nombre.");
      }
      if (editing && !current.categories.some((category) => category.id === id)) {
        throw new Error("Esta categoría se eliminó en otra pestaña.");
      }
      const categories = editing
        ? current.categories.map((category) => category.id === id ? { id, name } : category)
        : [...current.categories, { id, name }];
      return { ...current, categories };
    });
    resetCategoryForm();
    renderCategories();
    renderProducts();
    announce(editing ? "Categoría actualizada." : "Categoría creada.");
  });

  find("#cms-category-cancel").addEventListener("click", () => {
    resetCategoryForm();
    categoryNameField.focus();
  });

  categoryList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !sessionIsActive()) return;
    const entry = store.categories.find(({ id }) => id === (button.dataset.edit || button.dataset.remove));
    if (!entry) return;
    if (button.dataset.edit) {
      editedCategory = entry.id;
      categoryNameField.value = entry.name;
      find("#cms-category-form-title").textContent = "Editar categoría";
      find("#cms-category-cancel").hidden = false;
      categoryNameField.focus();
      announce();
      return;
    }

    const alternatives = store.categories.filter(({ id }) => id !== entry.id);
    const needsDestination = store.products.some((item) => item.category === entry.id);
    if (needsDestination && !alternatives.length) {
      announce("Crea otra categoría para poder reasignar los productos de esta categoría.", true);
      return;
    }
    askConfirmation("Eliminar categoría", "¿Eliminar «" + entry.name + "»?"
      + (needsDestination ? " Sus productos se moverán a la categoría que elijas." : ""), "Eliminar categoría", async (destination) => {
      await updateStore((current) => {
        const categories = current.categories.filter(({ id }) => id !== entry.id);
        const hasProducts = current.products.some((item) => item.category === entry.id);
        if (hasProducts && !categories.some(({ id }) => id === destination)) {
          throw new Error("La categoría necesita un destino válido. Abre otra vez la confirmación.");
        }
        const products = current.products.map((item) => item.category === entry.id ? { ...item, category: destination } : item);
        return { ...current, categories, products };
      });
      if (editedCategory === entry.id) resetCategoryForm();
      renderCategories();
      renderProducts();
      announce("Categoría eliminada.");
    }, needsDestination ? alternatives : null);
  });

  onSubmit(productForm, async () => {
    const id = editedProduct || newID();
    const editing = Boolean(editedProduct);
    const image = uploads.get("productImage").value();
    if (!image) throw new Error("Selecciona una foto del producto antes de guardarlo.");
    const entry = {
      id, image,
      name: requiredText(product.productName),
      price: product.price.valueAsNumber,
      condition: product.condition.value,
      category: product.category.value,
      description: requiredText(product.description),
      featured: product.featured.checked,
    };
    if (!Number.isFinite(entry.price) || entry.price < 0 || entry.price > 99999999) throw new Error("Ingresa un precio válido en lempiras.");
    await updateStore((current) => {
      if (!current.categories.some(({ id }) => id === entry.category)) throw new Error("Selecciona una categoría del catálogo.");
      if (editing && !current.products.some((item) => item.id === id)) throw new Error("Este producto se eliminó en otra pestaña.");
      const products = editing
        ? current.products.map((item) => item.id === id ? { ...item, ...entry } : item)
        : [...current.products, entry];
      return { ...current, products };
    });
    resetProductForm();
    renderProducts();
    announce(editing ? "Producto actualizado." : "Producto agregado.");
  });

  find("#cms-product-cancel").addEventListener("click", () => {
    resetProductForm();
    product.productName.focus();
  });
  productSearch.addEventListener("input", renderProducts);
  productList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !sessionIsActive()) return;
    const entry = store.products.find(({ id }) => id === (button.dataset.edit || button.dataset.remove));
    if (!entry) return;
    if (button.dataset.edit) {
      editedProduct = entry.id;
      product.productName.value = entry.name;
      ["price", "condition", "category", "description"].forEach((key) => { product[key].value = entry[key]; });
      product.featured.checked = entry.featured;
      uploads.get("productImage").reset(entry.image);
      find("#cms-product-form-title").textContent = "Editar producto";
      find("#cms-product-cancel").hidden = false;
      product.productName.focus();
      announce();
      return;
    }
    askConfirmation("Eliminar producto", "¿Eliminar «" + entry.name + "» del catálogo?", "Eliminar producto", async () => {
      await updateStore((current) => ({ ...current, products: current.products.filter(({ id }) => id !== entry.id) }));
      if (editedProduct === entry.id) resetProductForm();
      renderProducts();
      announce("Producto eliminado.");
    });
  });

  function setFields(form, values) {
    Object.entries(values).forEach(([name, value]) => { form.elements[name].value = value; });
  }

  function cardFields(form, prefix, cards) {
    cards.forEach(({ title, description }, index) => {
      const key = prefix + (index + 1);
      setFields(form, { [key + "_title"]: title, [key + "_description"]: description });
    });
  }

  function readCards(fields, prefix, total) {
    return Array.from({ length: total }, (_, index) => {
      const key = prefix + (index + 1);
      return { title: requiredText(fields[key + "_title"]), description: requiredText(fields[key + "_description"]) };
    });
  }

  function loadHome() {
    const { title, tagline, slides } = store.content.home;
    setFields(homeForm, { title, tagline });
    slides.forEach((image, index) => uploads.get("slide" + (index + 1)).reset(image));
  }

  function loadAbout() {
    const { history, mission, vision, image, values } = store.content.about;
    const { logo, favicon, benefitIcons } = store.content.identity;
    uploads.get("storyImage").reset(image);
    uploads.get("logoImage").reset(logo);
    uploads.get("faviconImage").reset(favicon);
    benefitIcons.forEach((source, index) => uploads.get("benefitImage" + (index + 1)).reset(source));
    setFields(aboutForm, { history, mission, vision });
    cardFields(aboutForm, "benefit", store.content.home.benefits);
    cardFields(aboutForm, "value", values);
  }

  function loadServices() {
    store.content.services.forEach(({ title, summary, description, image }, index) => {
      const key = "service" + (index + 1);
      setFields(serviceForm, { [key + "_title"]: title, [key + "_summary"]: summary, [key + "_description"]: description });
      uploads.get(key + "Image").reset(image);
    });
  }

  function loadContact() {
    setFields(contactForm, { phone: store.phone, ...store.content.contact });
  }

  onSubmit(homeForm, async (fields) => {
    const slides = [1, 2, 3].map((index) => uploads.get("slide" + index).value());
    const title = requiredText(fields.title);
    const tagline = requiredText(fields.tagline);
    await updateStore((current) => ({
      ...current,
      content: { ...current.content, home: { ...current.content.home, title, tagline, slides } },
    }));
    loadHome();
    announce("Portada actualizada.");
  });

  onSubmit(aboutForm, async (fields) => {
    const about = {
      history: requiredText(fields.history),
      mission: requiredText(fields.mission),
      vision: requiredText(fields.vision),
      image: uploads.get("storyImage").value(),
      values: readCards(fields, "value", DEFAULT_CONTENT.about.values.length),
    };
    const benefits = readCards(fields, "benefit", DEFAULT_CONTENT.home.benefits.length);
    const identity = {
      logo: uploads.get("logoImage").value(),
      favicon: uploads.get("faviconImage").value(),
      benefitIcons: benefits.map((_, index) => uploads.get("benefitImage" + (index + 1)).value()),
    };
    await updateStore((current) => ({
      ...current,
      content: { ...current.content, about, identity, home: { ...current.content.home, benefits } },
    }));
    renderVisualIdentity();
    loadAbout();
    announce("Textos e imágenes actualizados.");
  });

  onSubmit(serviceForm, async (fields) => {
    const services = DEFAULT_CONTENT.services.map((service, index) => {
      const key = "service" + (index + 1);
      return {
        ...service,
        title: requiredText(fields[key + "_title"]),
        summary: requiredText(fields[key + "_summary"]),
        description: requiredText(fields[key + "_description"]),
        image: uploads.get(key + "Image").value(),
      };
    });
    await updateStore((current) => ({ ...current, content: { ...current.content, services } }));
    loadServices();
    announce("Servicios actualizados.");
  });

  onSubmit(contactForm, async (fields) => {
    const phone = cleanPhone(fields.phone.value.trim());
    if (!phone) throw new Error("Ingresa un número internacional de WhatsApp de 8 a 15 dígitos.");
    const maps = googleMapsURL(fields.maps.value.trim());
    if (!maps) throw new Error("Ingresa una dirección HTTPS de Google Maps.");
    const contact = {
      address: requiredText(fields.address),
      days: requiredText(fields.days),
      hours: requiredText(fields.hours),
      maps: maps.href,
    };
    ["facebook", "instagram", "tiktok"].forEach((key) => {
      const url = webURL(fields[key].value.trim());
      if (!url) throw new Error("Revisa las URLs de Facebook, Instagram y TikTok.");
      contact[key] = url.href;
    });
    await updateStore((current) => ({ ...current, phone, content: { ...current.content, contact } }));
    loadContact();
    announce("Contacto y redes actualizados.");
  });

  accountForm.elements.accountUsername.value = readCMSAccount().username;
  accountForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = $('button[type="submit"]', accountForm);
    if (button.disabled || !sessionIsActive()) return;
    button.disabled = true;
    const fields = accountForm.elements;
    try {
      const account = readCMSAccount();
      const username = requiredText(fields.accountUsername);
      const newPassword = fields.newPassword.value;
      const confirmation = fields.confirmPassword.value;
      if (newPassword || confirmation) {
        if (newPassword.length < 6) throw new Error("La contraseña nueva debe tener al menos 6 caracteres.");
        if (newPassword !== confirmation) throw new Error("Las contraseñas nuevas no coinciden.");
      }
      const currentDigest = await hashCMSPassword(fields.currentPassword.value);
      if (!sessionIsActive()) return;
      if (currentDigest !== account.digest) throw new Error("La contraseña actual es incorrecta.");
      const digest = newPassword ? await hashCMSPassword(newPassword) : account.digest;
      if (!sessionIsActive()) return;
      if (account.revision !== readCMSAccount().revision) {
        throw new Error("La cuenta cambió en otra pestaña. Vuelve a iniciar sesión.");
      }
      if (username === account.username && digest === account.digest) {
        announce("Las credenciales ya están actualizadas.");
        return;
      }
      await saveCMSAccount({ username, digest, revision: newID() });
      accountForm.reset();
      showLogin("Credenciales guardadas. Inicia sesión con los nuevos datos.", true);
    } catch (error) {
      announce(error.message, true);
    } finally {
      fields.currentPassword.value = "";
      button.disabled = false;
    }
  });

  function loadDashboard() {
    resetCategoryForm();
    resetProductForm();
    productSearch.value = "";
    renderCategories();
    renderProducts();
    loadHome();
    loadAbout();
    loadServices();
    loadContact();
  }

  loadDashboard();
  return (refresh) => {
    refreshFirebase();
    renderCategories();
    renderProducts();
    if (refresh) {
      for (const [form, load] of [[homeForm, loadHome], [aboutForm, loadAbout], [serviceForm, loadServices], [contactForm, loadContact]]) {
        if (!dirtyForms.has(form)) load();
      }
    }
  };
}

document.documentElement.classList.add("js");
if ($("#cms-login")) {
  initCMSLogin();
} else {
  initNavigation();
  initHiddenAdminAccess();
  initSlider();
  initReveal();
  initCatalog();
  initServiceTabs();
  initContact();
  renderFeatured();
  renderPublicContent();
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY || event.key === null) syncPublicStore();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) syncPublicStore();
  });
}

window.addEventListener("offline", () => {
  if (!cloud.config) return;
  cloud.online = false;
  cloud.loading = false;
  notifyCloud();
});
window.addEventListener("online", () => {
  if (!cloud.api) void bootstrapFirebase();
});
void bootstrapFirebase();
// Eliminar iframe flotante de insignia de Netlify
(function eliminarIframeNetlify() {
  const borrar = () => {
    document.querySelectorAll("iframe, #nl-badge, .nl-wrap").forEach((el) => {
      const src = (el.getAttribute("src") || "").toLowerCase();
      const title = (el.getAttribute("title") || "").toLowerCase();
      const id = (el.id || "").toLowerCase();
      const estilo = getComputedStyle(el);
      const esFlotanteEsquina =
        estilo.position === "fixed" &&
        parseInt(estilo.bottom || "999", 10) <= 40 &&
        parseInt(estilo.right || "999", 10) <= 40;

      if (
        src.includes("netlify") ||
        title.includes("netlify") ||
        id.includes("netlify") ||
        id === "nl-badge" ||
        esFlotanteEsquina
      ) {
        el.remove();
      }
    });
  };
  borrar();
  new MutationObserver(borrar).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
