package cl.nebula.bff.repository;

import cl.nebula.bff.factory.EntityFactory;
import cl.nebula.bff.model.Producto;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Repository pattern — almacenamiento en memoria.
 * Precargado con productos de demostración para SmartLogix.
 */
@Repository
public class ProductoRepository {

    private final List<Producto> store = new CopyOnWriteArrayList<>();

    public ProductoRepository() {
        seed();
    }

    private void seed() {
        // Productos CRÍTICOS (sin stock suficiente)
        store.add(EntityFactory.crearProducto("LAP-001", "Laptop Gaming Corsair K95", 2,  10, "Bodega A", 1299.99, "Computación"));
        store.add(EntityFactory.crearProducto("TEC-003", "Teclado Mecánico Razer",    8,  15, "Bodega A", 149.90,  "Periféricos"));
        store.add(EntityFactory.crearProducto("SSD-007", "SSD NVMe Samsung 1TB",      3,  10, "Bodega B", 89.99,   "Almacenamiento"));

        // Productos NORMALES (con stock)
        store.add(EntityFactory.crearProducto("MON-012", "Monitor 4K Samsung 27\"",   25,  5, "Bodega B", 499.00,  "Monitores"));
        store.add(EntityFactory.crearProducto("CAB-005", "Cable USB-C Premium 2m",   150, 20, "Bodega C", 12.50,   "Accesorios"));
        store.add(EntityFactory.crearProducto("RAM-009", "RAM DDR5 32GB Kingston",    45, 10, "Bodega A", 179.90,  "Componentes"));
        store.add(EntityFactory.crearProducto("AUR-014", "Auriculares Sony WH-1000",  18,  8, "Bodega C", 279.00,  "Audio"));
    }

    public List<Producto> findAll() {
        return new ArrayList<>(store);
    }

    public Optional<Producto> findBySku(String sku) {
        return store.stream()
                    .filter(p -> p.getSku().equalsIgnoreCase(sku))
                    .findFirst();
    }

    public Optional<Producto> findById(String id) {
        return store.stream()
                    .filter(p -> p.getId().equals(id))
                    .findFirst();
    }

    public Producto save(Producto producto) {
        store.removeIf(p -> p.getSku().equalsIgnoreCase(producto.getSku()));
        store.add(producto);
        return producto;
    }

    public boolean existsBySku(String sku) {
        return store.stream().anyMatch(p -> p.getSku().equalsIgnoreCase(sku));
    }
}
