package cl.nebula.inventario.repository;

import cl.nebula.inventario.model.Producto;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.CopyOnWriteArrayList;

@Repository
public class ProductoRepository {

    private final List<Producto> store = new CopyOnWriteArrayList<>();

    public ProductoRepository() {
        store.add(new Producto("LAP-001", "Laptop Gaming Corsair K95",  2,  10, "Bodega A", 1299.99, "Computación"));
        store.add(new Producto("TEC-003", "Teclado Mecánico Razer",     8,  15, "Bodega A", 149.90,  "Periféricos"));
        store.add(new Producto("SSD-007", "SSD NVMe Samsung 1TB",       3,  10, "Bodega B", 89.99,   "Almacenamiento"));
        store.add(new Producto("MON-012", "Monitor 4K Samsung 27\"",    25,  5, "Bodega B", 499.00,  "Monitores"));
        store.add(new Producto("CAB-005", "Cable USB-C Premium 2m",    150, 20, "Bodega C", 12.50,   "Accesorios"));
        store.add(new Producto("RAM-009", "RAM DDR5 32GB Kingston",     45, 10, "Bodega A", 179.90,  "Componentes"));
        store.add(new Producto("AUR-014", "Auriculares Sony WH-1000",   18,  8, "Bodega C", 279.00,  "Audio"));
    }

    public List<Producto> findAll()                  { return new ArrayList<>(store); }
    public Optional<Producto> findBySku(String sku)  { return store.stream().filter(p -> p.getSku().equalsIgnoreCase(sku)).findFirst(); }

    public Producto save(Producto p) {
        store.removeIf(x -> x.getSku().equalsIgnoreCase(p.getSku()));
        store.add(p);
        return p;
    }
}
