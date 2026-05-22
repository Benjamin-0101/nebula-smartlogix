# Nebula BFF — Backend For Frontend

Punto de entrada único para el frontend de Nebula.  
Construido con **Java 21 + Spring Boot 3.3**.

## Arquitectura
```
[React Frontend :5173]
        │
        ▼
[nebula-bff :8080]  ← este servicio
   │           │
   ▼           ▼
[:8081]     [:8082]
ms-inv    ms-pedidos
```

## Patrones implementados
| Patrón | Clase | Descripción |
|---|---|---|
| Factory Method | `factory/EntityFactory.java` | Crea Producto y Pedido con validación |
| Repository | `repository/ProductoRepository.java` | Abstrae el acceso a datos |
| Circuit Breaker | `service/CircuitBreakerDemoService.java` | Resilience4j: fallback si microservicios caen |

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/v1/productos` | Lista todos los productos |
| GET | `/api/v1/productos/{sku}` | Detalle de producto |
| PATCH | `/api/v1/productos/{sku}/stock` | Actualizar stock |
| POST | `/api/v1/productos` | Crear producto |
| GET | `/api/v1/pedidos` | Lista todos los pedidos |
| POST | `/api/v1/pedidos` | Crear pedido |
| PUT | `/api/v1/pedidos/{id}/estado` | Cambiar estado |
| GET | `/api/v1/empresa` | Info de la empresa |
| GET | `/api/v1/health` | Estado del servicio |

## Requisitos
- Java 21
- Maven 3.9+

## Ejecución
```bash
mvn spring-boot:run
```
Servicio disponible en http://localhost:8080

## Tests
```bash
mvn test
```
**Resultado esperado:** 24 tests, 0 fallos

## Build JAR
```bash
mvn package -DskipTests
java -jar target/nebula-bff-1.0.0.jar
```

## Docker
```bash
mvn package -DskipTests
docker build -t nebula-bff .
docker run -p 8080:8080 nebula-bff
```
