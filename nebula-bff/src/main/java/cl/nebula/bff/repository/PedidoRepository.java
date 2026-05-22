package cl.nebula.bff.repository;

import cl.nebula.bff.model.Pedido;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

@Repository
public class PedidoRepository {

    private final List<Pedido> store = new CopyOnWriteArrayList<>();

    public PedidoRepository() {
        seed();
    }

    private void seed() {
        store.add(new Pedido(
            UUID.randomUUID().toString(), "ORD-10000001",
            "TechCorp Ltda",
            List.of(
                new Pedido.Item("LAP-001", "Laptop Gaming Corsair K95", 2),
                new Pedido.Item("RAM-009", "RAM DDR5 32GB Kingston", 4)
            ),
            2759.78, "PENDIENTE", "ALTA"
        ));
        store.add(new Pedido(
            UUID.randomUUID().toString(), "ORD-10000002",
            "Distribuidora Norte",
            List.of(
                new Pedido.Item("CAB-005", "Cable USB-C Premium 2m", 50),
                new Pedido.Item("AUR-014", "Auriculares Sony WH-1000", 3)
            ),
            1462.00, "PENDIENTE", "NORMAL"
        ));
        store.add(new Pedido(
            UUID.randomUUID().toString(), "ORD-10000003",
            "LogiMax SA",
            List.of(
                new Pedido.Item("MON-012", "Monitor 4K Samsung 27\"", 5),
                new Pedido.Item("TEC-003", "Teclado Mecánico Razer", 5)
            ),
            3244.50, "PROCESANDO", "ALTA"
        ));
        store.add(new Pedido(
            UUID.randomUUID().toString(), "ORD-10000004",
            "Retailer Express",
            List.of(
                new Pedido.Item("SSD-007", "SSD NVMe Samsung 1TB", 10)
            ),
            899.90, "ENVIADO", "NORMAL"
        ));
    }

    public List<Pedido> findAll() {
        return new ArrayList<>(store);
    }

    public Optional<Pedido> findById(String id) {
        return store.stream().filter(p -> p.getId().equals(id)).findFirst();
    }

    public Pedido save(Pedido pedido) {
        store.removeIf(p -> p.getId().equals(pedido.getId()));
        store.add(pedido);
        return pedido;
    }
}
