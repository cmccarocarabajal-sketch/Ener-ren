# EnergiAR · App de realidad aumentada sobre energías renovables (Tecnología)

PWA educativa: el estudiante elige una fuente de energía renovable (panel solar, aerogenerador, represa hidroeléctrica o biodigestor), ve su maqueta en 3D, la pone en su mesa o en el piso con «Ver en mi habitación», lee la ficha, ve qué es real y qué es digital, hace un quiz de 3 preguntas y guarda sus notas. Funciona sin internet y no pide datos personales.

## 1. Qué archivos hay y dónde van

Todo va **suelto en la raíz del repositorio** (index.html no puede quedar adentro de otra carpeta):

```
energiar/
├── index.html          pantallas: Temas, Tema, Cuidados y Mis notas
├── styles.css          diseño para el celu: una columna, botones grandes, menú abajo
├── app.js              navegación, visor 3D, RA, quiz, notas, exportar/importar y registro del service worker
├── datos.js            contenido: fichas, quiz y lista de lo real y lo digital (acá se suman temas)
├── manifest.json       identidad de la PWA (nombre, colores, íconos)
├── sw.js               service worker: guarda todo en caché para usar sin conexión
├── icono-192.png       ícono 192 × 192 px
├── icono-512.png       ícono 512 × 512 px
├── lib/
│   ├── model-viewer.min.js         biblioteca <model-viewer> 4.4.0 guardada local
│   └── LICENSE-model-viewer.txt    licencia de la biblioteca (Apache 2.0)
└── modelos/
    ├── panel-solar.glb                  maqueta con carteles de nombres
    ├── panel-solar-sin-nombres.glb      la misma, sin carteles
    ├── aerogenerador.glb                (las palas giran: animación dentro del .glb)
    ├── aerogenerador-sin-nombres.glb
    ├── represa.glb
    ├── represa-sin-nombres.glb
    ├── biodigestor.glb
    └── biodigestor-sin-nombres.glb
```

Las cuatro maquetas `.glb` son modelos simples hechos para esta app (sin derechos de terceros).

## 2. Probarla en la compu

El service worker no anda con doble clic (`file://`). Abrí la carpeta en VS Code y usá **Live Server**, o en una terminal: `python -m http.server 8000` y entrá a `http://localhost:8000`.
En la compu vas a ver el aviso «La RA no está disponible en este dispositivo»: es lo esperado.

## 3. Publicar en GitHub Pages (4 pasos)

1. **Cuenta:** entrá a github.com y creá tu cuenta (Sign up).
2. **Repositorio:** botón ＋ → *New repository*. Nombre `energiar` (minúsculas, sin espacios), *Public*, tildá *Add a README file* y *Create repository*.
3. **Subir archivos:** *Add file → Upload files*. Arrastrá **todo el contenido** de la carpeta (incluidas las carpetas `lib` y `modelos`; desde Chrome o Edge podés arrastrar carpetas enteras). Abajo, *Commit changes*.
   Revisá que en el repositorio se vean `index.html`, `lib/` y `modelos/` en la raíz.
4. **Activar Pages:** *Settings → Pages*, en *Branch* elegí `main` y `/ (root)`, *Save*. A los 1 o 2 minutos aparece la dirección: `https://TUUSUARIO.github.io/energiar/`.

Pasala al celu con un QR (en Chrome de la compu: ⋮ → *Transmitir, guardar y compartir → Crear código QR*).

**Para publicar un cambio:** subí los archivos nuevos y subí la versión en `sw.js` (hoy está en `const VERSION = "v3"`; la próxima es `"v4"`). Si no, los celulares que ya la instalaron siguen viendo la versión vieja. La app muestra «Hay una versión nueva» cuando la detecta.

## 4. Cómo funciona la RA

- `<model-viewer ar ar-modes="webxr scene-viewer quick-look">`: en Android usa WebXR o Scene Viewer (ARCore); en iPhone usa AR Quick Look (ARKit).
- El botón «Ver en mi habitación» solo aparece si `canActivateAR` es verdadero. Si no, se esconde y aparece una caja que explica por qué (compu, navegador que no es Chrome en Android, celular sin ARCore/ARKit, o la app abierta sin https).
- La primera vez que tocás el botón, la app te manda a **Cuidados y permisos** (cámara, seguridad al moverte y consentimiento). Después volvés a la maqueta.
- **Carteles con nombres:** los nombres de las partes están dibujados *dentro* de cada `.glb` (no son HTML), por eso se ven igual en el visor 3D y en la RA de Android (WebXR o Scene Viewer) y de iPhone (Quick Look). El botón «🏷️ Nombres» arriba del visor cambia entre la versión con carteles y la versión sin carteles, y la app recuerda tu elección.
- **Movimiento:** cada maqueta trae una animación dentro del `.glb` y `<model-viewer autoplay>` la reproduce en loop:
  - Panel solar: los rayos del Sol giran y bolitas de energía viajan por el cable del panel al inversor, la batería y la casa.
  - Aerogenerador: las palas giran y la energía baja por la torre.
  - Represa: el agua cae por las compuertas y corre por el río, y la electricidad viaja por los cables.
  - Biodigestor: entran residuos, el biogás sube por el caño naranja, la llama titila y el biol sale hacia la huerta.
  - En la RA de Android (WebXR o Scene Viewer) las animaciones se ven. En iPhone, Quick Look muestra la maqueta quieta, porque model-viewer convierte el modelo a USDZ sin las animaciones.
- Es **RA sin marcador**: detecta el piso o la mesa, no hace falta imprimir nada.

## 5. Datos del estudiante

- Notas y resultados del quiz se guardan en `localStorage` con la clave `energiAR_v1`, solo en ese dispositivo.
- **Mis notas → Exportar JSON** descarga `energiar-notas-AAAA-MM-DD.json`. En celulares que lo admiten aparece además **Compartir JSON** (WhatsApp, correo, Drive).
- **Importar JSON** suma lo del archivo; si hay una nota del mismo tema, la reemplaza. Un archivo de otra app se rechaza.
- La app no pide nombre, cuenta, ubicación ni fotos.

## 6. Lista de pruebas

**Pantallas móviles**
- [ ] En Chrome de la compu, F12 → modo dispositivo (ícono del celular) → probá 360 px, 390 px y una tablet: sin scroll horizontal, botones cómodos, menú fijo abajo.
- [ ] Los carteles con nombres se leen en las 4 maquetas, y el botón «🏷️ Nombres» los saca y los vuelve a poner.
- [ ] En la RA se ven los carteles. En Android, además, las maquetas se mueven (en iPhone se ven quietas: es lo esperado).
- [ ] En el visor 3D se ven los movimientos de las 4 maquetas.
- [ ] El visor 3D ocupa todo el ancho, se gira con un dedo y hace zoom con dos; la ficha queda debajo.
- [ ] F12 → *Application → Manifest*: nombre, colores y los 2 íconos sin advertencias en rojo.
- [ ] F12 → *Application → Service workers*: dice «activated and is running».

**Instalar en Android (Chrome)**
- [ ] Abrí la dirección https, menú ⋮ → *Instalar app* (o *Agregar a la pantalla principal*).
- [ ] Abrí desde el ícono: pantalla completa, sin barra de direcciones, con pantalla de carga azul.
- [ ] Tocá un tema → «Ver en mi habitación»: primero aparecen los Cuidados; aceptalos, volvé a tocar el botón, aceptá la cámara y apoyá el modelo en el piso o la mesa.

**Instalar en iPhone (Safari)**
- [ ] Abrí la dirección en **Safari** → botón Compartir → *Agregar a inicio*.
- [ ] Abrí desde el ícono y probá «Ver en mi habitación»: se abre AR Quick Look.
- [ ] Ojo: en algunas versiones de iOS, Quick Look no abre desde la app instalada. Si pasa, probalo desde Safari (sin instalar) y anotalo como limitación.
- [ ] Recordá que en iPhone la app instalada tiene datos separados de Safari: pasalos con Exportar/Importar.

**Modo avión**
- [ ] Con la app ya abierta una vez con internet, activá el modo avión.
- [ ] Cerrala del todo y abrila desde el ícono: tiene que abrir, mostrar el aviso «Sin conexión» y cargar las 4 maquetas 3D, con y sin nombres.
- [ ] Escribí una nota, hacé un quiz y cerrá: al volver a abrir siguen ahí.
- [ ] Probá la RA sin conexión. En iPhone y en Android con WebXR debería andar. Si el Android usa Scene Viewer puede necesitar internet: la app lo avisa y el visor 3D sigue funcionando.

**Dispositivo sin soporte de RA**
- [ ] En una compu, o en un celular sin ARCore/ARKit: el botón «Ver en mi habitación» **no aparece** y se ve la caja amarilla con el motivo y la alternativa (usar el visor 3D, la ficha y el quiz).
- [ ] Abrila con doble clic en index.html (`file://`): no se instala ni anda sin conexión. Es lo esperado; siempre usá la dirección https.

**Datos**
- [ ] Exportá el JSON en el celu, mandalo a la compu e importalo: aparecen las notas y los puntajes.
- [ ] Probá importar un JSON cualquiera: muestra «Ese archivo no es un JSON exportado desde esta app».
- [ ] «Borrar todo» pide un segundo toque antes de borrar.

**Actualización**
- [ ] Cambiá un texto, subí la VERSION en `sw.js` (de `"v3"` a `"v4"`) y publicá. En el celu abrí la app con internet: aparece «Hay una versión nueva», tocalo y se ve el cambio; las notas siguen intactas.
