# ReServe - Arquitectura Completa del Sitio Web

## 1. INFORMACIÓN GENERAL

**Objetivo del Sitio Web Institucional:**
- Explicar quiénes somos
- Generar confianza
- Comunicar nuestra misión ambiental y social
- Captar usuarios y comercios interesados
- Mostrar cómo funciona la plataforma
- Construir una marca sólida y reconocible

**NO es el marketplace en sí** (eso será la app móvil y dashboard web)

---

## 2. ESTRUCTURA GENERAL DEL SITIO

```
reserve.com/
├── /               (Home)
├── /nosotros       (Quiénes somos)
├── /mision         (Nuestra misión)
├── /valores        (Nuestros valores)
├── /como-funciona  (Cómo funciona)
├── /impacto        (Impacto ambiental)
├── /para-usuarios  (Para consumidores B2C)
├── /para-comercios (Para negocios B2B)
├── /blog           (Noticias y recursos)
├── /faq            (Preguntas frecuentes)
├── /contacto       (Formulario de contacto)
└── /terminos       (Términos y privacidad)
```

---

## 3. MAPEO DETALLADO DE SECCIONES

### 🏠 HOME

**Componentes clave:**

#### 3.1.1 Hero Section
- **Headline principal**: "Rescata comida de calidad. Ahorra dinero. Salva el planeta."
- **Subheadline**: "Un marketplace que conecta comercios con excedentes con consumidores inteligentes."
- **Visual**: Imagen hero o video loop de comida siendo rescatada
- **CTAs**:
  - Verde primario: "Descargar app" (lead B2C)
  - Outline azul: "Soy comercio" (lead B2B)
- **Elemento secundario**: "Disponible en Santa Fe capital"

#### 3.1.2 Stats/Impacto (Above the fold, side or below hero)
```
📊 IMPACTO YA GENERADO (actualizados en tiempo real si es posible)

💾 X kg de comida rescatada
👥 X usuarios registrados
🏪 X comercios adheridos
💰 $X ahorrados colectivamente
```

#### 3.1.3 "Cómo funciona" (Sección de 3 pasos simplificada)
**Para usuarios (B2C):**
1. 📍 Descarga la app y activa tu ubicación
2. 🛍️ Explora ofertas de comercios cercanos
3. 💚 Reserva, paga y retira

**Para comercios (B2B):**
1. 📱 Regístrate en nuestro dashboard
2. 📦 Publica tus packs diarios
3. 💹 Recupera valor de lo que iba a perder

#### 3.1.4 Beneficios (3 columnas)

**Columna 1: Para Usuarios**
- ✅ Ahorra dinero en comida de calidad
- ✅ Explora restaurantes nuevos sin riesgo
- ✅ Consume de forma responsable

**Columna 2: Para Comercios**
- ✅ Monetiza excedentes
- ✅ Atraer clientes nuevos
- ✅ Fortalecer marca sostenible

**Columna 3: Para el Planeta**
- ✅ Reduce desperdicios
- ✅ Consume consciente
- ✅ Impacto ambiental real

#### 3.1.5 Testimonios (Slider de 3-4 tarjetas)
- Avatar + nombre + rol
- Cita corta y auténtica
- Rating 5 estrellas
- Mezclar B2C + B2B

#### 3.1.6 Impacto Ambiental (Preview)
- Gráfico visual del ciclo: Comida → Basura ❌ → Plato ✓ → Planeta 💚
- Link a sección completa: "Ver nuestro impacto"

#### 3.1.7 Call-to-Action Final (Dos opciones)
```
┌──────────────────────────────────┐
│  ¿Listo para empezar?            │
│                                  │
│  [Descargar app]  [Registra tu   │
│                    comercio]      │
└──────────────────────────────────┘
```

#### 3.1.8 Footer
- Logo + tagline
- Links rápidos (Nosotros, Contacto, Términos)
- Social links (Instagram, LinkedIn, TikTok futuro)
- Email de contacto
- Copyright

---

### 👥 NOSOTROS

**Objetivo**: Humanizar la marca, generar confianza

**Contenidos:**
1. **Headline**: "Así nació ReServe"
2. **Historia corta** (2-3 párrafos): Cuál fue el problema que vimos, por qué lo hacemos
3. **Foto del equipo** (si aplica) o foto simbólica de comercio + usuario
4. **Valores de la empresa** (ver sección Valores)
5. **Link a Misión y Visión**
6. **CTA final**: "Únete a nosotros" (links a app + comercio)

---

### 🎯 MISIÓN

**Estructura:**

```
NUESTRA MISIÓN

"Reducir el desperdicio alimentario conectando comercios
con consumidores, generando valor económico para ambos
y un impacto positivo en el planeta."

[Gráfica de cómo impactamos]

Algunas frases de apoyo:
- Creemos que la comida de calidad no debe terminar en la basura
- Creemos que comercios y consumidores merecen una solución simple y honesta
- Creemos que la tecnología debe resolver problemas reales
```

---

### 💚 VALORES

**4-5 valores centrales**, cada uno con:
- Icono o ilustración
- Nombre (una palabra)
- Descripción corta (20-30 palabras)
- Cómo se refleja en nuestro producto

**Valores propuestos:**

1. **Honestidad**
   - Desc: Transparencia total sobre precios, comercios verificados, sin sorpresas
   - Reflejo: Mostrar precio antes/después, info clara del comercio

2. **Impacto**
   - Desc: Cada acción cuenta. Medimos nuestro efecto en sostenibilidad
   - Reflejo: Mostrar kg ahorrados, impacto ambiental en tiempo real

3. **Accesibilidad**
   - Desc: Para cualquier persona, cualquier comercio. Sin fricciones.
   - Reflejo: UX simple, precios justos, interfaz intuitiva

4. **Comunidad**
   - Desc: Somos una red de gente inteligente que quiere consumir mejor
   - Reflejo: Testimonios reales, ratings, conexión entre usuarios

5. **Responsabilidad**
   - Desc: Con el usuario, con el comercio, con el planeta
   - Reflejo: Garantía de calidad, soporte rápido, compromisos ambientales

---

### 🔄 CÓMO FUNCIONA

**Esta es UNA DE LAS MÁS IMPORTANTES**

**Estructura:**

#### 3.5.1 Headline
"Tan simple como debería ser"

#### 3.5.2 Flujo B2C (USUARIOS)

**Paso 1: Descargar y Registrarse**
- Ilustración: App con ubicación
- Texto: "Descarga la app, crea tu cuenta en 30 segundos"

**Paso 2: Explorar**
- Ilustración: Mapa con pins de comercios
- Texto: "Ve comercios cercanos con packs disponibles en tiempo real"

**Paso 3: Comparar y Reservar**
- Ilustración: Tarjeta de oferta
- Texto: "Compara precios, lee comentarios y reserva tu pack favorito"

**Paso 4: Pagar**
- Ilustración: Transacción segura
- Texto: "Paga de forma segura dentro de la app (Mercado Pago, TC)"

**Paso 5: Retirar y Disfrutar**
- Ilustración: Persona recibiendo bolsa
- Texto: "Retira el mismo día en el horario establecido. ¡Eso es todo!"

#### 3.5.3 Flujo B2B (COMERCIOS)

**Paso 1: Registrarse**
- "Completa datos de tu comercio y ponte verificado"

**Paso 2: Publicar Packs**
- "Cada día, publica los packs disponibles desde tu dashboard"

**Paso 3: Recibir Pedidos**
- "Los usuarios reservan y ves los pedidos en tiempo real"

**Paso 4: Preparar y Entregar**
- "Prepara los packs en el horario que estableces"

**Paso 5: Cobrar**
- "Recibe el pago automaticamente (comisión incluida)"

#### 3.5.4 Widget de Tiempo Real
```
⏱️ EN ESTE MOMENTO

🔴 OFERTAS ACTIVAS: 47
👥 USUARIOS BUSCANDO: 1,203
💳 COMPRAS ESTA SEMANA: 3,421
📍 UBICACIONES: Santa Fe capital
```

---

### 🌍 IMPACTO AMBIENTAL

**Objetivo**: Comunicar el beneficio ambiental sin ser predicador

**Estructura:**

#### 3.6.1 Headline
"El cambio empieza con cada compra"

#### 3.6.2 El Problema (Gráfica)
- Cuánto se desperdicia globalmente
- Cuánto se desperdicia en Argentina
- Datos visuales impactantes

#### 3.6.3 La Solución (Gráfica interactiva)
```
Cada pack que rescatas evita:

🌱 X kg de CO2 equivalentes
💧 X litros de agua (en producción)
⏰ X horas de trabajo agrícola
🐄 Impacto equivalente a X (algo relatable)
```

#### 3.6.4 Tu Impacto Personal
```
[Calculator interactivo]

"Si rescatas 1 pack por semana, en un año ahorras:"
→ XX kg de comida del basurero
→ XX kg de CO2
→ XX$ en tu bolsillo
```

#### 3.6.5 Metrics Actualizadas en Tiempo Real
```
📊 IMPACTO COLECTIVO DE RESERVE

🥗 X.XXX kg de comida rescatada
🌍 X.XXX kg de CO2 evitados
💰 $X.XXX ahorrados
👥 X.XXX usuarios con nosotros
```

#### 3.6.6 Compromiso de la Empresa
```
NOSOTROS NOS COMPROMETEMOS A:

✓ Ser transparentes con nuestro impacto
✓ Reportar trimestralmente nuestras métricas
✓ Donar X% de ganancias a proyectos de sostenibilidad
✓ Expandir a más ciudades para maximizar impacto
```

---

### 👤 PARA USUARIOS (B2C)

**Objetivo**: Convertir visitantes en descargas de app

**Estructura:**

#### 3.7.1 Headline
"Por qué miles de santafesinos usan ReServe"

#### 3.7.2 3 Beneficios principales

**1️⃣ Ahorra dinero real**
- Desc: Accede a comida de calidad 30-60% más barata
- Visual: Comparación de precios (antes/después)

**2️⃣ Descubre restaurantes nuevos**
- Desc: Prueba lugares que no conocías sin riesgo económico
- Visual: Galería de comercios participantes

**3️⃣ Compra consciente**
- Desc: Cada compra evita que comida se desperdicie
- Visual: Tu impacto personal en cada transacción

#### 3.7.3 Features Principales
- 🗺️ Geolocalización: Ve comercios cercanos
- 📱 App simple: Interfaz intuitiva, 30 segundos para comprar
- 🔐 Pagos seguros: Mercado Pago integrado
- ⭐ Comunidad: Lee comentarios de otros usuarios
- 📊 Tu impacto: Ve cuánto has ahorrado y rescatado

#### 3.7.4 Testimonios de Usuarios
(3-4 cards reales de B2C)

#### 3.7.5 CTA Grande
```
┌─────────────────────────────────┐
│  DESCARGAR AHORA                │
│                                 │
│  [App Store]  [Google Play]     │
│                                 │
│  Disponible en Santa Fe capital  │
└─────────────────────────────────┘
```

---

### 🏪 PARA COMERCIOS (B2B)

**Objetivo**: Convertir visitantes en solicitudes de adhesión

**Estructura:**

#### 3.8.1 Headline
"Recupera valor de tus excedentes"

#### 3.8.2 El Problema que Resuelves
```
Antes:
❌ Producción no vendida = pérdida total
❌ Descuentos en mostrador = bajo margen
❌ Donaciones = impuesto a la generosidad

Con ReServe:
✓ Ventas adicionales sin costo operativo
✓ Clientes nuevos captados automáticamente
✓ Marca asociada a sostenibilidad
```

#### 3.8.3 3 Beneficios Principales

**1️⃣ Monetiza excedentes**
- Tu producción no vendida = dinero en tu cuenta
- Márgenes mucho mayores que en mostrador

**2️⃣ Atrae clientes nuevos**
- Usuarios que no te conocían te encuentran
- Cost of acquisition cercano a cero

**3️⃣ Fortalece tu marca**
- Posicionamiento como negocio responsable
- Diferencial competitivo con otras opciones

#### 3.8.4 Cómo Funciona para Comercios

**Paso 1: Registro verificado**
- Info de tu comercio
- Documentación simple
- Aprobación en 24-48 horas

**Paso 2: Dashboard intuitivo**
- Crea packs en 2 minutos
- Establece horarios de retiro
- Ve pedidos en tiempo real

**Paso 3: Gestión simple**
- Recibe notificaciones de reservas
- Prepara los packs
- Entregalos en horario acordado

**Paso 4: Cobro automático**
- Transacciones van a tu cuenta
- Comisión transparente (15-20%)
- Reporte detallado de ventas

#### 3.8.5 Números para Comercios
```
📊 RESULTADOS DE COMERCIOS EN RESERVE

Promedio de packs publicados/semana: X
Promedio de ventas/semana: $X
Ingresos adicionales/mes: $X
Clientes nuevos/mes: X
Rating promedio: X/5 estrellas
```

#### 3.8.6 Testimonios de Comercios
(2-3 cards reales de B2B)

#### 3.8.7 CTA Grande
```
┌─────────────────────────────────┐
│  REGISTRA TU COMERCIO           │
│                                 │
│  [Formulario de adhesión]       │
│                                 │
│  Aprobación en 24-48 horas      │
│  Sin costos ocultos             │
└─────────────────────────────────┘
```

---

### 📚 BLOG / RECURSOS

**Objetivo**: SEO, educación, retención

**Categorías de contenido:**
1. **Sostenibilidad**: Datos sobre desperdicios, tips de consumo
2. **Historias**: Historias de comercios, usuarios, impacto
3. **Tips & Tricks**: Cómo maximizar ofertas, recetas, etc.
4. **Noticias**: Actualizaciones de ReServe
5. **Guías**: Cómo usar app, para comercios, etc.

**Estructura:**
- Listado con preview (imagen, título, extracto, fecha)
- Blog individual con contenido completo
- Related posts
- Newsletter signup

---

### ❓ FAQ (Preguntas Frecuentes)

**Secciones separadas:**

#### Para Usuarios
- ¿Cómo descargo la app?
- ¿Cómo sé si el pack es fresco?
- ¿Puedo devolver si no me gusta?
- ¿Qué pasa si el comercio no está listo?
- ¿Es seguro pagar dentro de la app?
- ¿Hay envío o debo retirar en local?

#### Para Comercios
- ¿Cuál es la comisión exacta?
- ¿Cómo me pagan?
- ¿Puedo cambiar mis horarios?
- ¿Qué pasa si no puedo cumplir una reserva?
- ¿Necesito integración especial?
- ¿Hay soporte técnico?

#### General
- ¿Dónde opera ReServe?
- ¿Cuál es vuestro impacto ambiental?
- ¿Cómo contacto a soporte?
- ¿Cuáles son vuestros términos?

---

### 📧 CONTACTO

**Simple y directo:**
- Formulario con: Nombre, Email, Teléfono, Tipo (Usuario/Comercio), Mensaje
- Confirmación automática
- Email de contacto visible: hola@reserve.com
- Links a redes sociales
- Ubicación (eventual: Santa Fe capital)

---

### ⚖️ TÉRMINOS Y POLÍTICAS

- Términos de servicio
- Política de privacidad
- Política de cookies
- Política de devoluciones

---

## 4. WIREFRAME DE HOME (Descripción Secuencial)

```
[HEADER]
┌─────────────────────────────────────────┐
│ LOGO        Menu: Nosotros | Para Todos │
│             [Descargar]  [Comercios]    │
└─────────────────────────────────────────┘

[HERO]
┌─────────────────────────────────────────┐
│                                         │
│  "Rescata comida de calidad.            │
│   Ahorra dinero. Salva el planeta."     │
│                                         │
│  [Descargar app]  [Soy comercio]       │
│                                         │
│  [Imagen de comida siendo rescatada]   │
│                                         │
└─────────────────────────────────────────┘

[STATS]
┌─────────────────────────────────────────┐
│  50kg rescatados | 2k usuarios |        │
│  $100k ahorrados | 45 comercios        │
└─────────────────────────────────────────┘

[COMO FUNCIONA - TABS: USUARIOS | COMERCIOS]
┌─────────────────────────────────────────┐
│ Step 1 | Step 2 | Step 3 | Step 4 | Step 5
│ 📍    │  🛍️   │  💳   │  🚚   │  💚   │
│ [Explicación de cada paso]
└─────────────────────────────────────────┘

[TESTIMONIOS - SLIDER]
┌─────────────────────────────────────────┐
│ [Avatar] "Cita"  [Avatar] "Cita"        │
│ Nombre | Rating  Nombre | Rating        │
│ ← Slider de 3-4 testimonios →          │
└─────────────────────────────────────────┘

[IMPACTO AMBIENTAL - PREVIEW]
┌─────────────────────────────────────────┐
│  Ciclo visual: Comida → Basura ❌       │
│              → Plato ✓ → Planeta 💚    │
│  [Ver más sobre impacto →]              │
└─────────────────────────────────────────┘

[CTA FINAL]
┌─────────────────────────────────────────┐
│  ¿Listo para empezar?                  │
│  [Descargar app] [Registra comercio]   │
└─────────────────────────────────────────┘

[FOOTER]
┌─────────────────────────────────────────┐
│ Logo | Links rápidos | Socials          │
│ © 2026 ReServe. Todos los derechos     │
└─────────────────────────────────────────┘
```

---

## 5. CONSIDERACIONES TÉCNICAS

### Performance
- Imágenes optimizadas (WebP, lazy loading)
- CSS critical inlined
- JavaScript asincrónico
- Target: PageSpeed > 85

### SEO
- Meta tags por página
- Schema markup (LocalBusiness, Organization)
- Sitemap XML
- Robots.txt
- Canonical tags

### Analytics
- Google Analytics 4
- Eventos de CTA
- Heatmaps (Hotjar)
- Conversion tracking

### CMS / Mantenibilidad
- Headless CMS (Contentful o similar) para blog
- O: Estático pero fácil de updatear (Markdown)

---

## 6. FASE MVP DEL SITIO

**Lanzamiento inicial (MVP):**
- ✅ Home completo
- ✅ Nosotros + Valores
- ✅ Cómo funciona
- ✅ Para usuarios (B2C)
- ✅ Para comercios (B2B)
- ✅ Contacto
- ✅ Términos básicos

**Segunda fase:**
- ⏳ Blog
- ⏳ FAQ completo
- ⏳ Impacto ambiental (sección completa)
- ⏳ Galería de comercios

**Tercera fase:**
- ⏳ Dashboard público de impacto
- ⏳ Comunidad (historias de usuarios)
- ⏳ Integración de datos en tiempo real
