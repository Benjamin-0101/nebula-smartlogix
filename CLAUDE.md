# NEBULA — DSY1106 Desarrollo Fullstack III
## Proyecto para SmartLogix · Evaluación Parcial N°2

---

## 0. Leer siempre al iniciar sesión
Este archivo es el script maestro del proyecto. Léelo completo antes de tocar cualquier archivo.
Los documentos oficiales están en `requerimientos/`:
- `CASO SEMESTRAL A EFT.docx` — caso semestral completo
- `Fullstack3_Evaluacion2.pdf` — rúbrica y requisitos de la evaluación
- `CLAUDE.md` — guía de diseño frontend (tipografía, colores, estructura de carpetas)

---

## 1. Contexto — Problemas de SmartLogix que Nebula resuelve

| # | Problema | Cómo lo resuelve Nebula |
|---|---|---|
| 1 | Inventario desincronizado entre bodegas | Microservicio de Inventario con actualizaciones en tiempo real vía API REST |
| 2 | Pedidos duplicados o mal asignados | Microservicio de Pedidos con validación automática y trazabilidad completa |
| 3 | Coordinación manual con transportistas | Módulo de envíos integrado en el BFF (Parcial 3) |
| 4 | Sistema monolítico sin escalabilidad | Arquitectura de microservicios desacoplados |
| 5 | Picos de demanda causan caídas | Circuit Breaker entre servicios para tolerancia a fallos |
| 6 | Sin integración con marketplaces | API Gateway (BFF) como punto único de entrada |

---

## 2. Stack Tecnológico

| Capa | Tecnología | Versión mínima |
|---|---|---|
| Frontend | React (NPM package) | Node 18+ |
| BFF | Java + Spring Boot | Java 21, Spring Boot 3.x |
| Microservicio Inventario | Java + Spring Boot + JPA | Java 21 |
| Microservicio Pedidos | Java + Spring Boot + JPA | Java 21 |
| Base de datos | PostgreSQL en Supabase | (online, sin instalación) |
| Arquetipos | Maven Archetype | Maven 3.9+ |
| Versionamiento | Git Flow en GitHub | Git 2.x |

---

## 3. Rúbrica — Siempre apuntar al 100%

### Encargo grupal (30% de la parcial)

| Indicador | Qué necesita para 100% | Dónde está en el proyecto |
|---|---|---|
| 1. ≥3 patrones de diseño | Implementados en frontend Y backend, justificados | Ver sección 5 |
| 2. Arquetipos + patrones arquitectónicos | BFF + 2 microservicios escalables, decisiones justificadas | Ver sección 6 |
| 3. Estrategia de branching | Git Flow documentado, evidencia de merges y resolución de conflictos | Ver sección 7 |
| 4. Buenas prácticas + pruebas unitarias | Código limpio, tests unitarios en backend | Ver sección 8 |

### Defensa oral individual (70% de la parcial)

| Indicador | Qué explicar | Peso |
|---|---|---|
| 5. Patrones de diseño (elección y aplicación) | Por qué cada patrón, cómo mejora la mantenibilidad | 20% |
| 6. Arquetipos y patrones arquitectónicos | Por qué BFF + microservicios, cómo garantizan escalabilidad | 20% |
| 7. Estrategia de branching | Cómo las ramas favorecieron la colaboración, ejemplos de conflictos | 15% |
| 8. Buenas prácticas y pruebas unitarias | Resultados de tests, cobertura de código | 15% |

---

## 4. Estructura de Carpetas del Proyecto

```
Nebula/
├── CLAUDE.md                        ← este archivo (leer siempre)
├── requerimientos/                  ← documentos oficiales (no modificar)
│   ├── CASO SEMESTRAL A EFT.docx
│   ├── Fullstack3_Evaluacion2.pdf
│   └── CLAUDE.md
│
├── nebula-frontend/                 ← React empaquetado como NPM
│   ├── src/
│   │   ├── f-componentes/
│   │   │   ├── f-comun/             ← botones, cards, inputs reutilizables
│   │   │   └── f-vistas/            ← páginas completas
│   │   ├── f-estilos/
│   │   ├── m-modelos/               ← tipos e interfaces
│   │   ├── s-servicios/             ← llamadas a la API (axios)
│   │   ├── u-utils/                 ← helpers y funciones puras
│   │   └── c-config/                ← variables de entorno, constantes
│   ├── package.json
│   └── README.md
│
├── nebula-bff/                      ← Backend For Frontend (Spring Boot)
│   ├── src/main/java/
│   ├── pom.xml
│   └── README.md
│
├── nebula-ms-inventario/            ← Microservicio Inventario (Spring Boot + JPA)
│   ├── src/main/java/
│   ├── pom.xml
│   └── README.md
│
├── nebula-ms-pedidos/               ← Microservicio Pedidos (Spring Boot + JPA)
│   ├── src/main/java/
│   ├── pom.xml
│   └── README.md
│
├── nebula-archetype/                ← Arquetipo Maven base para microservicios
│   ├── src/
│   ├── pom.xml
│   └── README.md
│
└── docs/                            ← Documentación entregable
    ├── analisis-patrones.pdf
    ├── plan-branching.pdf
    └── repositorios.txt
```

---

## 5. Patrones de Diseño (Indicadores 1 y 5 — 100%)

### Patrón 1: Repository Pattern (Backend)
- **Dónde:** `ms-inventario` y `ms-pedidos`, capa de persistencia
- **Por qué:** Abstrae el acceso a base de datos. El servicio no sabe si usa JPA, SQL o cualquier otro origen. Facilita los tests unitarios con mocks.
- **Cómo se ve:** `InventarioRepository extends JpaRepository<Producto, Long>`

### Patrón 2: Factory Method (Backend)
- **Dónde:** `nebula-bff`, creación de respuestas estandarizadas y objetos de dominio
- **Por qué:** Centraliza la creación de objetos complejos. Si cambia la estructura de un Pedido, se cambia en un solo lugar.
- **Cómo se ve:** `PedidoFactory.crearPedido(datos)` devuelve el objeto correcto según el tipo

### Patrón 3: Circuit Breaker (Backend)
- **Dónde:** `nebula-bff`, llamadas a los microservicios
- **Por qué:** Si el microservicio de inventario cae, el BFF no colapsa. Devuelve un fallback y sigue funcionando.
- **Cómo se ve:** Usando Resilience4j con `@CircuitBreaker(name = "inventario", fallbackMethod = "fallback")`

### Patrón 4: Observer / Custom Hook (Frontend)
- **Dónde:** `nebula-frontend`, gestión de estado
- **Por qué:** Los componentes reaccionan a cambios de datos sin estar acoplados entre sí.
- **Cómo se ve:** Custom hooks como `useInventario()`, `usePedidos()` que encapsulan lógica de estado

### Patrón 5: Container / Presenter (Frontend)
- **Dónde:** `nebula-frontend`, separación de lógica y UI
- **Por qué:** El componente Container maneja datos; el Presenter solo renderiza. Mejora la mantenibilidad y los tests.
- **Cómo se ve:** `InventarioContainer.jsx` (lógica) + `InventarioVista.jsx` (UI)

---

## 6. Arquitectura — BFF + Microservicios (Indicadores 2 y 6 — 100%)

```
[React Frontend]
       │
       ▼
[nebula-bff :8080]          ← API Gateway + Circuit Breaker + Factory
       │              │
       ▼              ▼
[ms-inventario :8081]  [ms-pedidos :8082]
       │                    │
       ▼                    ▼
[Supabase PostgreSQL]  [Supabase PostgreSQL]
```

### Por qué esta arquitectura:
- **BFF (Backend For Frontend):** Un único punto de entrada para el frontend. Agrega, transforma y protege. Evita que el frontend hable directo con múltiples servicios.
- **Microservicios independientes:** Inventario y Pedidos pueden escalar por separado. Si hay pico de pedidos, solo se escala ese servicio.
- **Base de datos por servicio:** Cada microservicio tiene su propia DB. Desacoplamiento total.
- **Circuit Breaker en el BFF:** Si un microservicio falla, el sistema no colapsa. Respuesta de fallback controlada.

---

## 7. Estrategia de Branching — Git Flow (Indicadores 3 y 7 — 100%)

```
main           ← producción, solo merges desde release
develop        ← integración, rama base del equipo
feature/       ← desarrollo de funcionalidades
  feature/frontend-inventario
  feature/ms-inventario
  feature/ms-pedidos
  feature/bff-gateway
release/       ← preparación de entrega
  release/v1.0
hotfix/        ← correcciones urgentes en main
```

### Reglas:
1. Nunca hacer commit directo a `main` ni `develop`
2. Cada feature tiene su propia rama `feature/nombre-descriptivo`
3. PR (Pull Request) para mergear a `develop`, con al menos 1 revisión
4. Al momento de entregar: rama `release/v1.0` desde `develop`, merge a `main` y `develop`
5. Documentar conflictos resueltos en el mensaje del merge commit

---

## 8. Pruebas Unitarias y Buenas Prácticas (Indicadores 4 y 8 — 100%)

### Tests obligatorios por componente:
- `ms-inventario`: tests de servicio (mocking del repositorio con Mockito)
- `ms-pedidos`: tests de servicio y validaciones
- `nebula-bff`: tests de controladores con MockMvc

### Herramientas:
- JUnit 5 + Mockito (ya incluido en Spring Boot Test)
- Cobertura mínima: 60% (para Parcial 3 con SonarQube)

### Buenas prácticas a demostrar:
- Nombres descriptivos en clases, métodos y variables
- Sin lógica de negocio en los controladores (va en el servicio)
- DTOs para comunicación entre capas (no exponer entidades JPA directamente)
- Validaciones con `@Valid` y `@NotNull` en los DTOs
- Manejo de errores con `@ControllerAdvice`

---

## 9. Base de Datos — Supabase (Online, sin instalación)

### Pasos para configurar:
1. Ir a supabase.com → crear cuenta gratis → nuevo proyecto
2. Copiar la connection string: `Settings > Database > Connection string > Java`
3. Pegar en `application.properties` de cada microservicio

### Schema Inventario:
```sql
CREATE TABLE productos (
  id BIGSERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  sku VARCHAR(50) UNIQUE NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  bodega VARCHAR(50),
  precio DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Schema Pedidos:
```sql
CREATE TABLE pedidos (
  id BIGSERIAL PRIMARY KEY,
  cliente VARCHAR(100) NOT NULL,
  estado VARCHAR(20) DEFAULT 'PENDIENTE',
  total DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE detalle_pedido (
  id BIGSERIAL PRIMARY KEY,
  pedido_id BIGINT REFERENCES pedidos(id),
  producto_sku VARCHAR(50),
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2)
);
```

---

## 10. Diseño Visual — Reglas del CLAUDE.md de requerimientos/

Ver `requerimientos/CLAUDE.md` para la guía completa de diseño. Resumen:
- Tipografía: Outfit o Plus Jakarta Sans (NO Inter/Roboto)
- Colores: paleta de 2-3 colores, carácter (azul profundo, verde apagado)
- Espaciado generoso, layout limpio
- Mobile-first, responsive siempre
- Prefijos de carpetas: f-, b-, u-, m-, s-, c-
- Sin gradientes de neón ni efectos genéricos de IA

---

## 11. Orden de Construcción (paso a paso)

1. [ ] Crear arquetipo Maven base (`nebula-archetype`)
2. [ ] Crear `ms-inventario` desde el arquetipo, conectar Supabase, CRUD básico
3. [ ] Crear `ms-pedidos` desde el arquetipo, conectar Supabase, CRUD básico
4. [ ] Crear `nebula-bff`, integrar Circuit Breaker, Factory Method, rutas proxy
5. [ ] Crear `nebula-frontend` React, componentes NPM, conectar al BFF
6. [ ] Configurar Git Flow, crear todos los branches, documentar merges
7. [ ] Escribir tests unitarios (JUnit + Mockito) en los microservicios
8. [ ] Generar documentación PDF (patrones + branching)
9. [ ] Crear repositorios.txt con links de GitHub
10. [ ] Comprimir todo en ZIP para entrega en Blackboard

---

## 12. API Endpoints (referencia rápida)

### BFF (puerto 8080)
```
GET  /api/inventario          → lista todos los productos
GET  /api/inventario/{sku}    → detalle de producto
POST /api/inventario          → agregar producto
PUT  /api/inventario/{sku}    → actualizar stock
GET  /api/pedidos             → lista todos los pedidos
GET  /api/pedidos/{id}        → detalle de pedido
POST /api/pedidos             → crear pedido
PUT  /api/pedidos/{id}/estado → cambiar estado (PENDIENTE → PROCESANDO → ENVIADO)
```

### Microservicio Inventario (puerto 8081, interno)
```
GET  /productos
GET  /productos/{sku}
POST /productos
PUT  /productos/{sku}
DELETE /productos/{sku}
```

### Microservicio Pedidos (puerto 8082, interno)
```
GET  /pedidos
GET  /pedidos/{id}
POST /pedidos
PUT  /pedidos/{id}
```

---

## 13. Recuerda siempre

- El objetivo es el **100% de la rúbrica**, no solo que funcione
- Cada patrón debe estar **visible en el código** y **justificado en el PDF**
- La defensa oral evalúa comprensión individual: entiende cada decisión técnica
- El diseño visual debe verse hecho por un humano con buen gusto (ver requerimientos/CLAUDE.md)
- Consultar este archivo al inicio de CADA sesión de trabajo
