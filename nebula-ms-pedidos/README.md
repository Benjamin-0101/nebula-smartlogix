# Nebula MS Pedidos

Microservicio independiente de gestión de pedidos.  
**Java 21 + Spring Boot 3.3** · Puerto **8082**

## Responsabilidad
Gestiona el ciclo de vida de los pedidos: creación, seguimiento de estado (PENDIENTE → PROCESANDO → ENVIADO) y prioridades.

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/pedidos` | Lista todos los pedidos |
| GET | `/pedidos/{id}` | Detalle por ID |
| POST | `/pedidos` | Crear nuevo pedido |
| PUT | `/pedidos/{id}/estado` | Cambiar estado |

## Requisitos
- Java 21
- Maven 3.9+

## Ejecución
```bash
mvn spring-boot:run
```
Servicio disponible en http://localhost:8082

## Probar
```bash
# Listar pedidos
curl http://localhost:8082/pedidos

# Cambiar estado de un pedido
curl -X PUT http://localhost:8082/pedidos/{id}/estado \
  -H "Content-Type: application/json" \
  -d '{"estado": "PROCESANDO"}'
```

## Flujo de estados
```
PENDIENTE → PROCESANDO → ENVIADO
                       → CANCELADO
```
