package cl.nebula.pedidos.repository;

import cl.nebula.pedidos.model.Pedido;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.CopyOnWriteArrayList;

@Repository
public class PedidoRepository {

    private final List<Pedido> store = new CopyOnWriteArrayList<>();

    public PedidoRepository() {
        Pedido p1 = new Pedido("TechCorp Ltda",
            List.of(new Pedido.Item("LAP-001","Laptop Gaming Corsair K95",2), new Pedido.Item("RAM-009","RAM DDR5 32GB",4)),
            2759.78, "ALTA");
        Pedido p2 = new Pedido("Distribuidora Norte",
            List.of(new Pedido.Item("CAB-005","Cable USB-C 2m",50), new Pedido.Item("AUR-014","Auriculares Sony",3)),
            1462.00, "NORMAL");
        Pedido p3 = new Pedido("LogiMax SA",
            List.of(new Pedido.Item("MON-012","Monitor 4K Samsung",5)),
            2495.00, "ALTA");
        p3.setEstado("PROCESANDO");
        Pedido p4 = new Pedido("Retailer Express",
            List.of(new Pedido.Item("SSD-007","SSD NVMe 1TB",10)),
            899.90, "NORMAL");
        p4.setEstado("ENVIADO");
        store.addAll(List.of(p1, p2, p3, p4));
    }

    public List<Pedido> findAll()              { return new ArrayList<>(store); }
    public Optional<Pedido> findById(String id){ return store.stream().filter(p->p.getId().equals(id)).findFirst(); }

    public Pedido save(Pedido p) {
        store.removeIf(x -> x.getId().equals(p.getId()));
        store.add(p);
        return p;
    }
}
