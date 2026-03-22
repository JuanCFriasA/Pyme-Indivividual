# VillaTech 💻

Sitio web de VillaTech, una tienda de componentes y PCs ensambladas en Santo Domingo, República Dominicana. Este proyecto fue creado como parte de la asignacion de la unidad 3 llamado **"Hackeando el Futuro de una Pyme"** de la materia Programacion III, , donde la empresa debía reconstruir su presencia digital desde cero tras un misterioso ataque.

---

## Páginas

| Página | Descripción |
|--------|-------------|
| `index.html` | Inicio — pantalla de error y presentación de la tienda |
| `historia.html` | El Misterio — cronología del Gran Borrado y pruebas del incidente |
| `servicios.html` | Servicios — catálogo de componentes y PCs ensambladas |
| `contacto.html` | Contacto — formulario, información y ubicación en mapa |

---

## Cómo usar el sitio

### 1. Pantalla de error inicial
Al abrir `index.html` aparecerá una pantalla de **ERROR 404** que simula el ataque digital que sufrió VillaTech. Haz clic en el botón **[ INICIAR RECUPERACIÓN ]** para acceder al sitio.

### 2. Navegación
Usa el menú superior para moverte entre las 4 páginas. El logo de VillaTech aparece en todas.

### 3. Catálogo de productos
En `servicios.html` puedes filtrar los componentes por categoría: **CPU, RAM, SSD y Cases**. Las imágenes de cada producto se pueden cambiar editando el campo `img` en el array `productos` dentro de `main.js`.

### 4. Cotización / Contacto
En `contacto.html` puedes enviar un mensaje con tu nombre, email y consulta. También se incluye un mapa con la ubicación aproximada de la tienda.

### 5. Chatbot
En todas las páginas hay un botón 💬 en la esquina inferior derecha. Al hacer clic se abre **VillaBot**, un asistente que responde preguntas sobre productos, precios, ubicación y horario.

Palabras clave que entiende VillaBot:
- `ram`, `cpu`, `ssd`, `pc`, `gaming`
- `precio`, `ubicacion`, `horario`, `contacto`
- `misterio`, `gracias`

### 6. Modo claro
Hay un botón **"Modo Claro"** en el menú de todas las páginas para cambiar el tema visual.

---

## 🥚 Easter Egg

El sitio tiene un secreto oculto. Para activarlo escribe el **Código Konami** con el teclado en cualquier página:

```
↑ ↑ ↓ ↓ ← → ← →
```

Si lo ingresas correctamente, aparecerá un mensaje con el archivo secreto **#VT-001** que revela la verdad detrás del Gran Borrado.

---

## Estructura de archivos

```
villatech/
├── index.html
├── historia.html
├── servicios.html
├── contacto.html
├── style.css
├── main.js
└── img/
    ├── logo.png
    └── favicon.ico
```

---

## Tecnologías usadas

- HTML5
- CSS3
- JavaScript (Vanilla)
- Google Maps Embed API

---

## Créditos

**Estudiante:** Juan Carlos Frias Alfonso  
**Profesor:** Edian Franco
