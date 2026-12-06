import { firebaseConfig } from "./firebase-config.js";

const SDK = "https://www.gstatic.com/firebasejs/10.14.1/";
const CONFIG_KEY = "idaotec.firebase.web.v1";
const CONFIG_FIELDS = ["apiKey", "authDomain", "projectId", "storageBucket", "messagingSenderId", "appId"];
const VERSION = 1;

export function normalizeConfig(value) {
  if (!value || typeof value !== "object") return null;
  const config = Object.fromEntries(CONFIG_FIELDS.map((key) => [key, typeof value[key] === "string" ? value[key].trim() : ""]));
  if (!/^[A-Za-z0-9_-]{15,150}$/.test(config.apiKey)
      || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(config.authDomain)
      || !/^[a-z][a-z0-9-]{4,62}$/.test(config.projectId)
      || !/^\d+$/.test(config.messagingSenderId)
      || !/^1:\d+:web:[a-z0-9]+$/i.test(config.appId)) return null;
  return config;
}

export function parseConfig(text) {
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    // Acepta el fragmento copiado de Firebase Console sin ejecutar código.
    value = {};
    for (const key of CONFIG_FIELDS) {
      const pattern = new RegExp('(?:^|[{,])\\s*["\\\']?' + key + '["\\\']?\\s*:\\s*(["\\\'])([^"\\\'\\r\\n]*)\\1', "m");
      const match = pattern.exec(text);
      if (match) value[key] = match[2];
    }
  }
  const config = normalizeConfig(value);
  if (!config) throw new Error("Pega la configuración de una aplicación web válida de Firebase.");
  return config;
}

export function configuredFirebase() {
  try {
    const saved = normalizeConfig(JSON.parse(localStorage.getItem(CONFIG_KEY)));
    if (saved) return saved;
  } catch {
    // El archivo publicado sigue disponible si el navegador bloquea el almacenamiento.
  }
  return normalizeConfig(firebaseConfig);
}

export function rememberFirebase(config) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch {
    // La conexión activa también puede utilizarse sin persistencia local.
  }
}

export function configFile(config) {
  return "// Configuración web de Firebase para IDAOTEC.\nexport const firebaseConfig = " + JSON.stringify(config, null, 2) + ";\n";
}

let sdkPromise;
async function firebaseSDK() {
  if (!sdkPromise) {
    sdkPromise = Promise.all([import(SDK + "firebase-app.js"), import(SDK + "firebase-firestore.js")]).catch((error) => {
      sdkPromise = undefined;
      throw error;
    });
  }
  return sdkPromise;
}

export async function openFirebase(config) {
  const [apps, sdk] = await firebaseSDK();
  const name = "idaotec-" + config.projectId + "-" + config.appId + "-" + config.apiKey.slice(-8);
  const app = apps.getApps().find((entry) => entry.name === name) || apps.initializeApp(config, name);
  const db = sdk.getFirestore(app);
  const data = firestoreStore(db, sdk);
  let authentication;

  async function authClient() {
    if (!authentication) {
      authentication = import(SDK + "firebase-auth.js").then(async (api) => {
        const auth = api.getAuth(app);
        await api.setPersistence(auth, api.browserSessionPersistence);
        await auth.authStateReady();
        return { api, auth };
      }).catch((error) => {
        authentication = undefined;
        throw error;
      });
    }
    return authentication;
  }

  return {
    ...data,
    async signIn(email, password) {
      const { api, auth } = await authClient();
      if (email && password) await api.signInWithEmailAndPassword(auth, email, password);
      if (!auth.currentUser) throw new Error("Inicia sesión con el correo y la contraseña de Firebase Authentication.");
      try {
        return await data.readAccount();
      } catch (error) {
        if (error.code === "permission-denied") await api.signOut(auth);
        throw error;
      }
    },
    async signOut() {
      if (!authentication) return;
      const { api, auth } = await authentication;
      await api.signOut(auth);
    },
  };
}

function splitContent(content) {
  const { home, about, identity, services, contact } = content;
  const { slides, ...homeText } = home;
  const { image, ...aboutText } = about;
  const images = {
    historia: image,
    logotipo: identity.logo,
    favicon: identity.favicon,
    ...Object.fromEntries(slides.map((item, index) => ["slider-" + index, item])),
    ...Object.fromEntries(identity.benefitIcons.map((item, index) => ["garantia-" + index, item])),
    ...Object.fromEntries(services.map((item, index) => ["servicio-" + index, item.image])),
  };
  return {
    text: { home: homeText, about: aboutText, contact, services: services.map(({ image: omitted, ...text }) => text) },
    images,
  };
}

function joinContent(text, images) {
  const imageList = (prefix) => [0, 1, 2].map((index) => images[prefix + index]);
  return {
    ...text,
    home: { ...text.home, slides: imageList("slider-") },
    about: { ...text.about, image: images.historia },
    identity: { logo: images.logotipo, favicon: images.favicon, benefitIcons: imageList("garantia-") },
    services: text.services.map((item, index) => ({ ...item, image: images["servicio-" + index] })),
  };
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function conflict(message) {
  return Object.assign(new Error(message), { code: "idaotec/conflict" });
}

export function firestoreStore(db, sdk) {
  const { collection, doc, getDocFromServer, getDocsFromServer, onSnapshot, runTransaction, serverTimestamp } = sdk;
  const publication = doc(db, "idaotec_config", "publicacion");
  const images = collection(publication, "idaotec_imagenes");
  const products = collection(db, "idaotec_productos");
  const account = doc(db, "idaotec_config", "credenciales");

  async function readStore(snapshot) {
    let marker = snapshot || await getDocFromServer(publication);
    // Verifica la revisión antes y después de leer ambas colecciones.
    for (let attempt = 0; attempt < 4; attempt += 1) {
      if (!marker.exists()) return null;
      const { schema, revision, phone, categories, content } = marker.data();
      if (schema !== VERSION || typeof revision !== "string" || !Array.isArray(content?.services)) {
        throw new Error("La publicación de Firestore tiene un formato incompatible.");
      }
      const [photoDocs, productDocs] = await Promise.all([getDocsFromServer(images), getDocsFromServer(products)]);
      marker = await getDocFromServer(publication);
      if (marker.data()?.revision !== revision) continue;
      const photos = Object.fromEntries(photoDocs.docs.map((item) => [item.id, item.data().image]));
      const catalog = productDocs.docs.map((item) => ({ ...item.data(), id: item.id }))
        .sort((left, right) => left.order - right.order || left.id.localeCompare(right.id))
        .map(({ order, ...product }) => product);
      return { revision, store: { phone, categories, products: catalog, content: joinContent(content, photos) } };
    }
    throw conflict("Hay otras publicaciones en curso. Vuelve a intentar.");
  }

  function subscribe(onRecord, onLocal) {
    let generation = 0;
    const unsubscribe = onSnapshot(publication, { includeMetadataChanges: true }, (snapshot) => {
      if (snapshot.metadata.hasPendingWrites) return;
      const request = ++generation;
      if (snapshot.metadata.fromCache) {
        onLocal();
        return;
      }
      readStore(snapshot).then(
        (record) => { if (request === generation) onRecord(record); },
        () => { if (request === generation) onLocal(); },
      );
    }, () => onLocal());
    return () => {
      generation += 1;
      unsubscribe();
    };
  }

  async function publish(next, previous, firstAccount = null) {
    const revision = crypto.randomUUID?.() || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    const { text, images: uploads } = splitContent(next.content);
    const oldUploads = previous ? splitContent(previous.store.content).images : {};
    const oldProducts = new Map((previous?.store.products || []).map((product, order) => [product.id, { ...product, order }]));
    await runTransaction(db, async (transaction) => {
      const current = await transaction.get(publication);
      if ((current.data()?.revision ?? null) !== (previous?.revision ?? null) || (!previous && current.exists())) {
        throw conflict("La tienda cambió en otro dispositivo. Revísala antes de guardar de nuevo.");
      }
      const privateAccount = firstAccount ? await transaction.get(account) : null;
      transaction.set(publication, {
        schema: VERSION, revision, phone: next.phone, categories: next.categories, content: text, updatedAt: serverTimestamp(),
      });
      for (const [name, image] of Object.entries(uploads)) {
        if (image !== oldUploads[name]) transaction.set(doc(images, name), { image });
      }
      const remaining = new Map(oldProducts);
      next.products.forEach((product, order) => {
        const record = { ...product, order };
        const old = remaining.get(product.id);
        if (!same(record, old)) {
          const reference = doc(products, product.id);
          if (old && old.image === record.image) {
            const { image, ...fields } = record;
            transaction.update(reference, fields);
          } else transaction.set(reference, record);
        }
        remaining.delete(product.id);
      });
      for (const id of remaining.keys()) transaction.delete(doc(products, id));
      if (privateAccount && !privateAccount.exists()) transaction.set(account, firstAccount);
    });
    return { revision, store: next };
  }

  return {
    readStore: () => readStore(),
    probe: async () => (await getDocFromServer(publication)).exists(),
    subscribe,
    publish,
    async readAccount() {
      return (await getDocFromServer(account)).data() || null;
    },
    subscribeAccount(listener) {
      return onSnapshot(account, { includeMetadataChanges: true }, (snapshot) => {
        if (!snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites) listener(snapshot.data() || null);
      }, () => {});
    },
    async saveAccount(next, expectedRevision) {
      await runTransaction(db, async (transaction) => {
        const current = await transaction.get(account);
        if ((current.data()?.revision ?? null) !== expectedRevision) {
          throw conflict("Las credenciales cambiaron en otro dispositivo. Vuelve a conectar el panel.");
        }
        transaction.set(account, next);
      });
    },
  };
}
