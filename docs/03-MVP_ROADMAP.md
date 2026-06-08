# ReServe - MVP Roadmap

## FASE 1: Sitio Web Institucional (4-6 semanas)

### Semana 1-2: Diseño y Prototipado
- [ ] Crear design system en Figma
- [ ] Diseñar todas las páginas en Figma
- [ ] Prototype interactivo para testeo
- [ ] Feedback loops con stakeholders

### Semana 2-4: Desarrollo Frontend
- [ ] Setup: Next.js + Tailwind
- [ ] Estructura de carpetas
- [ ] Componentes reutilizables
- [ ] Home completo
- [ ] Subpáginas (Nosotros, Cómo funciona, Para usuarios, Para comercios)
- [ ] Contacto con integración de email
- [ ] Responsive design (mobile-first)

### Semana 4-6: Testing y Deploy
- [ ] Testing funcional
- [ ] Testing de performance (PageSpeed)
- [ ] Testing de accesibilidad (WCAG)
- [ ] SEO checks
- [ ] Deploy en Vercel
- [ ] Domain setup

---

## FASE 2: Backend MVP (6-8 semanas)

### Semana 1-2: Setup e Infraestructura
- [ ] Setup Node.js + Express
- [ ] Database: PostgreSQL + PostGIS (geolocalización)
- [ ] JWT authentication
- [ ] Environment variables
- [ ] Deployment en Railway/Render

### Semana 2-4: APIs Core
- [ ] Auth endpoints (registro, login, verify)
- [ ] Comercios: CRUD básico
- [ ] Packs: CRUD básico
- [ ] Usuarios: Perfil, preferencias
- [ ] Geolocalización: Search by distance

### Semana 4-6: Pagos y Notificaciones
- [ ] Integración Mercado Pago API
- [ ] Transacciones básicas
- [ ] Email notifications (SendGrid)
- [ ] Push notifications (Firebase Cloud Messaging)

### Semana 6-8: Testing
- [ ] Unit tests (Jest)
- [ ] Integration tests
- [ ] Load testing
- [ ] Security testing

---

## FASE 3: App Móvil MVP - B2C (8-10 semanas)

### Tech Stack
- React Native / Expo (para lanzar rápido, iOS + Android simultáneamente)
- Redux para state management
- React Navigation
- Integración con APIs del backend

### Semana 1-2: Setup
- [ ] Proyecto Expo
- [ ] Navigation structure
- [ ] Design system React Native
- [ ] Setup con APIs backend

### Semana 2-4: Autenticación y Ubicación
- [ ] Sign up / Login
- [ ] Permisos de ubicación
- [ ] Geolocalización en tiempo real
- [ ] Almacenamiento de token (Secure Storage)

### Semana 4-6: Marketplace
- [ ] Map view de comercios
- [ ] Listado de packs disponibles (con filtros)
- [ ] Detalle de pack (imagen, precio, horario)
- [ ] Detalle de comercio (nombre, ubicación, rating)

### Semana 6-8: Compra y Transacción
- [ ] Carrito simple (1 pack por vez)
- [ ] Checkout flow
- [ ] Integración Mercado Pago (SDK mobile)
- [ ] Confirmación de compra
- [ ] Código QR para retiro

### Semana 8-10: Perfil y Extras
- [ ] Mi perfil
- [ ] Mi historial de compras
- [ ] Mi impacto (kg rescatados, $ ahorrados)
- [ ] Favoritos
- [ ] Push notifications
- [ ] Rating de comercios

---

## FASE 4: Dashboard Comercios - B2B (6-8 semanas)

### Tech Stack
- Next.js / React
- TypeScript
- Tailwind CSS
- Gráficos: Recharts

### Semana 1-2: Setup y Auth
- [ ] Proyecto Next.js
- [ ] Authentication flow (login/signup)
- [ ] Verificación de comercios (admin)
- [ ] Rol-based access

### Semana 2-4: Gestión de Packs
- [ ] Crear pack (nombre, descripción, foto, precio original, precio final, horario)
- [ ] Listar packs publicados
- [ ] Editar pack
- [ ] Eliminar pack
- [ ] Cambiar estado (activo/inactivo)

### Semana 4-6: Pedidos y Reportes
- [ ] Ver pedidos del día (en tiempo real)
- [ ] Marcar como listo para retiro
- [ ] Marcar como entregado
- [ ] Historial de pedidos
- [ ] Reporte de ventas (diario, semanal, mensual)

### Semana 6-8: Perfil y Setup
- [ ] Mi negocio (editar datos)
- [ ] Horarios de funcionamiento
- [ ] Métodos de pago (cuenta bancaria para cobro)
- [ ] Documentación para verificación
- [ ] Configuración de notificaciones

---

## Timeline Total

```
Fase 1 (Web):      Semanas 1-6
Fase 2 (Backend):  Semanas 1-8 (en paralelo)
Fase 3 (App B2C): Semanas 7-16 (después de backend MVP)
Fase 4 (Dashboard B2B): Semanas 10-17 (después de backend MVP)

LANZAMIENTO MVP COMPLETO: Semana 17 (~4 meses)
```

---

## Dependencias

```
        [Sitio Web]
             ↓
        [Backend]
        /        \
       /          \
   [App B2C]  [Dashboard B2B]
       ↓            ↓
  [Lanzamiento Beta]
       ↓
  [Recolectar Feedback]
       ↓
  [Iteraciones Fase 2]
```

---

## QA y Testing

**Por fase:**
- Web: Lighthouse, WCAG, cross-browser
- Backend: Unit + integration + load tests
- App: iOS + Android, diferentes tamaños, notificaciones
- Dashboard: Usabilidad, casos edge

**Antes de lanzamiento:**
- [ ] Testing beta con 20-30 usuarios reales
- [ ] Feedback iterations (bug fixes)
- [ ] Monitoring setup (error tracking, analytics)

---

## Equipo Mínimo Requerido

- 1 Full Stack Dev (Backend + Web)
- 1 Mobile Dev (React Native)
- 1 Product Designer
- 1 Product Manager / Founder

**Total: 4 personas**

---

## Recursos

- Figma (Design)
- GitHub (Versionado)
- Vercel (Web hosting)
- Railway (Backend hosting)
- Expo (Mobile development)
- Sentry (Error tracking)
- Hotjar (Analytics + heatmaps)
- SendGrid (Email)
- Firebase (Push notifications)
- Mercado Pago (Pagos)

---

## KPIs para Medir Éxito

**Sitio Web:**
- Bounce rate < 40%
- Avg time on page > 1 min
- CTA click-through rate > 10%

**App (primeras semanas):**
- DAU > 50
- Retention D7 > 30%
- Conversion (download → first purchase) > 20%

**Comercios:**
- Adhesión: 10+ comercios en mes 1
- Actividad: 80%+ publican al menos 1 pack/semana
- Satisfaction: NPS > 50

**Negocio:**
- Transacciones por día > 20 (mes 1)
- GMV > $5,000 (mes 1)
- Costo de adquisición < 10% del ticket promedio
