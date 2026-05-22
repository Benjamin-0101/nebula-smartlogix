package cl.nebula.bff.factory;

import cl.nebula.bff.model.Pedido;
import cl.nebula.bff.model.Producto;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * Factory Method pattern.
 * Centraliza la creación de entidades del dominio con validación y valores por defecto.
 */
public class EntityFactory {

    private EntityFactory() {}

    public static Producto crearProducto(String sku, String nombre, int stock, int stockMinimo,
                                         String bodega, double precio, String categoria) {
        if (sku == null || sku.isBlank()) throw new IllegalArgumentException("SKU requerido");
        if (nombre == null || nombre.isBlank()) throw new IllegalArgumentException("Nombre requerido");
        if (stock < 0) throw new IllegalArgumentException("Stock no puede ser negativo");
        if (precio < 0) throw new IllegalArgumentException("Precio no puede ser negativo");

        return new Producto(
            UUID.randomUUID().toString(),
            sku.toUpperCase(),
            nombre,
            stock,
            stockMinimo,
            bodega != null ? bodega : "Bodega Principal",
            precio,
            categoria != null ? categoria : "General"
        );
    }

    public static Pedido crearPedido(String cliente, List<Pedido.Item> productos,
                                     double total, String prioridad) {
        if (cliente == null || cliente.isBlank()) throw new IllegalArgumentException("Cliente requerido");
        if (productos == null || productos.isEmpty()) throw new IllegalArgumentException("El pedido debe tener al menos un producto");

        String id          = UUID.randomUUID().toString();
        String numeroOrden = "ORD-" + String.valueOf(System.currentTimeMillis()).substring(5);
        String prio        = (prioridad != null) ? prioridad.toUpperCase() : "NORMAL";

        return new Pedido(id, numeroOrden, cliente, productos, total, "PENDIENTE", prio);
    }

    public static String timestamp() {
        return Instant.now().toString();
    }
}
