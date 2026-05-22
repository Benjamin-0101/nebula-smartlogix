# Nebula MS Inventario

Microservicio independiente de gestión de inventario.  
**Java 21 + Spring Boot 3.3** · Puerto **8081**

## Responsabilidad
Gestiona el ciclo de vida de los productos: stock, estado (CRÍTICO/NORMAL), bodegas y precios. Opera de forma autónoma e independiente del resto del sistema.

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/inventario/productos` | Lista todos los productos |
| GET | `/inventario/productos/{sku}` | Detalle por SKU |
| PATCH | `/inventario/productos/{sku}/stock` | Actualizar stock |

## Requisitos
- Java 21
- Maven 3.9+

## Ejecución
```bash
mvn spring-boot:run
```
Servicio disponible en http://localhost:8081

## Probar
```bash
# Listar productos
curl http://localhost:8081/inventario/productos

# Actualizar stock de LAP-001
curl -X PATCH http://localhost:8081/inventario/productos/LAP-001/stock \
  -H "Content-Type: application/json" \
  -d '{"stock": 50}'
```

## Datos de demostración precargados
| SKU | Producto | Stock | Mínimo | Estado |
|---|---|---|---|---|
| LAP-001 | Laptop Gaming Corsair K95 | 2 | 10 | CRÍTICO |
| TEC-003 | Teclado Mecánico Razer | 8 | 15 | CRÍTICO |
| SSD-007 | SSD NVMe Samsung 1TB | 3 | 10 | CRÍTICO |
| MON-012 | Monitor 4K Samsung 27" | 25 | 5 | NORMAL |
| CAB-005 | Cable USB-C Premium 2m | 150 | 20 | NORMAL |
| RAM-009 | RAM DDR5 32GB Kingston | 45 | 10 | NORMAL |
| AUR-014 | Auriculares Sony WH-1000 | 18 | 8 | NORMAL |
