# GIDEX — Sitio web institucional

Sitio web estático de **GIDEX REDCORP S.A.S.**, empresa ecuatoriana de importación, distribución y comercio exterior con sede en Cuenca.

---

## 📁 Estructura del proyecto

```
gidex-website/
├── index.html          ← Página principal (todo en una página)
├── styles.css          ← Todos los estilos (sin frameworks)
├── script.js           ← Toda la interactividad (sin librerías)
├── sitemap.xml         ← Mapa del sitio para SEO
├── robots.txt          ← Reglas para crawlers
├── README.md           ← Este archivo
└── assets/
    ├── logo-gidex.png            ← Logo navy transparente
    ├── logo-gidex-white.png      ← Logo blanco transparente
    ├── logo-gidex-isotipo.png    ← Solo isotipo navy
    ├── logo-gidex-isotipo-white.png
    ├── favicon-16.png            ← Favicon 16×16
    ├── favicon-32.png            ← Favicon 32×32
    ├── favicon-192.png           ← Favicon 192×192 (Android)
    ├── apple-touch-icon.png      ← 180×180 (iOS)
    ├── hero.jpg                  ← Imagen hero (1920×1080)
    ├── hero-light.jpg            ← Hero claro
    ├── section-bone.jpg          ← Fondo sección
    ├── section-paper.jpg         ← Fondo sección
    ├── section-ash.jpg           ← Fondo sección
    ├── og-image.jpg              ← Open Graph (1200×630)
    └── og-twitter.jpg            ← Twitter card (1200×600)
```

---

## ⚙️ Configuración inicial — IMPORTANTE

Antes de publicar el sitio, **edita estas variables** en `script.js` (líneas 8-22):

```javascript
const CONFIG = {
  WHATSAPP_NUMBER: "593978961466",                  // ← Ya configurado
  WHATSAPP_MESSAGE: "Hola, estoy interesado...",    // ← Mensaje por defecto
  EMAIL: "daniel@gidex.company",
  PHONE: "",                                         // ← Agregar cuando exista
  INSTAGRAM: "https://instagram.com/be.gidex",
  FACEBOOK: "https://facebook.com/GIDEX",
  TIKTOK: "https://tiktok.com/@gidex",
  LINKEDIN: "",                                      // ← Cuando esté disponible
  GOOGLE_MAPS_URL: "",                               // ← URL del mapa
  FORMSPREE_ID: "XXXXXXXX",                          // ← REEMPLAZAR (ver abajo)
};
```

### Formspree (formulario de contacto) — gratis

El formulario usa **Formspree** para enviar correos sin servidor backend:

1. Ve a [formspree.io](https://formspree.io) y crea una cuenta gratis
2. Click en **"New Form"**, ingresa tu correo `daniel@gidex.company`
3. Copia el ID del formulario (algo como `xpznvjkr`)
4. Pégalo en `CONFIG.FORMSPREE_ID` en `script.js`
5. ¡Listo! Las respuestas llegarán al correo configurado

> Si NO configuras Formspree, el formulario abrirá el cliente de correo del usuario como fallback automático.

---

## 🚀 Desarrollo local

### Con Live Server (VS Code) — recomendado

1. Abre VS Code en la carpeta del proyecto
2. Instala la extensión **"Live Server"** (Ritwick Dey)
3. Click derecho sobre `index.html` → "Open with Live Server"
4. El sitio se abrirá en `http://127.0.0.1:5500`

### Con Python (sin VS Code)

```bash
cd gidex-website
python3 -m http.server 8000
# Abrir: http://localhost:8000
```

### Con Node.js

```bash
npx serve .
```

---

## 🌐 Publicación gratuita (4 opciones)

### 1. Cloudflare Pages — RECOMENDADO ⭐

**Por qué:** CDN global, SSL gratis, dominio personalizado gratis, sin límite de tráfico.

1. Sube el proyecto a GitHub (público o privado)
2. Entra a [pages.cloudflare.com](https://pages.cloudflare.com)
3. Click en **"Create a project"** → conecta GitHub
4. Selecciona el repositorio
5. En "Build settings": deja vacío (es estático)
6. Click en **"Save and Deploy"**
7. Tu sitio estará en `gidex.pages.dev`
8. Para usar `gidex.company`: en "Custom domains" → agregar dominio

### 2. Netlify

1. Ve a [app.netlify.com](https://app.netlify.com)
2. Arrastra la carpeta del proyecto a la página de drop
3. Listo, te dan una URL automática como `gidex-xxx.netlify.app`
4. Para dominio: Settings → Domain management → Add custom domain

### 3. GitHub Pages

1. Crea repositorio público en GitHub
2. Settings → Pages → Source: `main` branch, folder: `/ (root)`
3. Tu sitio en: `https://[usuario].github.io/gidex-website/`

### 4. Vercel

```bash
npm i -g vercel
vercel
```

---

## 🌐 Conectar dominio gidex.company

Una vez publicado en Cloudflare Pages (o cualquier servicio):

1. Compra el dominio donde lo registraste (Namecheap, GoDaddy, etc.)
2. En Cloudflare Pages → tu proyecto → **Custom domains** → "Set up a custom domain"
3. Ingresa: `gidex.company`
4. Te dan los registros DNS (CNAME o A) para configurar
5. Pega esos registros en el panel de tu registrar
6. Espera 5-30 minutos para que propague
7. SSL se activa automáticamente

---

## 🎨 Personalización rápida

### Cambiar imágenes

Reemplaza los archivos en `assets/` manteniendo los mismos nombres. El sitio los toma automáticamente.

### Cambiar textos

Todos los textos están directamente en `index.html`. No hay base de datos.

### Agregar logos de aliados

En `index.html`, busca `<!-- Grid de placeholders -->` (sección de Aliados). Reemplaza cada `<div class="partner-card">` por un `<img>` con el logo real:

```html
<div class="partner-card">
  <img src="assets/aliados/marca1.png" alt="Marca 1"/>
</div>
```

### Cambiar el WhatsApp

Solo edita `CONFIG.WHATSAPP_NUMBER` en `script.js`. Se actualiza en todos los botones automáticamente.

### Agregar Google Maps

En `script.js`, edita `CONFIG.GOOGLE_MAPS_URL` con el embed de Google Maps de tu ubicación.

---

## ✅ Checklist antes de publicar

- [ ] `CONFIG.WHATSAPP_NUMBER` con número real
- [ ] `CONFIG.FORMSPREE_ID` con ID válido de Formspree
- [ ] Probar formulario de contacto (enviar uno de prueba)
- [ ] Verificar que el WhatsApp abre correctamente
- [ ] Revisar el sitio en móvil (DevTools → vista móvil)
- [ ] Verificar que las imágenes carguen
- [ ] Probar todos los links del menú
- [ ] Comprobar OG image: [opengraph.xyz/url/https://gidex.company](https://opengraph.xyz)

---

## 🔧 Tecnologías

- **HTML5** semántico
- **CSS3** puro con custom properties
- **JavaScript ES6+** vanilla (sin frameworks)
- **Google Fonts**: Archivo, Manrope, JetBrains Mono
- **Formspree**: para formulario
- **0 dependencias** externas adicionales

## 📐 Diseño

Basado en el **Brand Identity System** de GIDEX:

| Color | Hex | Uso |
|---|---|---|
| Deep Ink | `#0A1628` | Color primario (70% del sitio) |
| Ash | `#F2EFEA` | Fondos de secciones alternadas |
| Paper | `#F8F6F2` | Fondo principal |
| Bone | `#EDEAE3` | Fondos secundarios |
| Titanium | `#8B95A1` | Textos secundarios |

### Tipografía
- **Display:** Archivo (300-900)
- **Body:** Manrope (300-700)
- **Mono:** JetBrains Mono (400-500)

---

## 📞 Contacto

**GIDEX REDCORP S.A.S.**
- 📍 Av. Ordóñez Lasso y Los Álamos, Cuenca, Ecuador
- 📧 daniel@gidex.company
- 📱 +593 978 961 466
- 🕐 Lunes a sábado · 10:00 — 19:00
- 🌐 gidex.company

**RUC:** 0195180156001

---

© 2026 GIDEX REDCORP S.A.S. — Todos los derechos reservados.
