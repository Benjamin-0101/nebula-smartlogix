package cl.nebula.pedidos.service;

import cl.nebula.pedidos.model.Pedido;
import cl.nebula.pedidos.repository.PedidoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class PedidoService {

    private static final Set<String> ESTADOS = Set.of("PENDIENTE","PROCESANDO","ENVIADO","CANCELADO");
    private final PedidoRepository repository;

    public PedidoService(PedidoRepository repository) { this.repository = repository; }

    public List<Pedido> listarTodos() { return repository.findAll(); }

    public Optional<Pedido> buscarPorId(String id) { return repository.findById(id); }

    public Pedido crear(Pedido pedido) {
        if (pedido.getCliente() == null || pedido.getCliente().isBlank())
            throw new IllegalArgumentException("Cliente requerido");
        if (pedido.getProductos() == null || pedido.getProductos().isEmpty())
            throw new IllegalArgumentException("Debe incluir al menos un producto");
        return repository.save(pedido);
    }

    public Pedido cambiarEstado(String id, String estado) {
        String e = estado.toUpperCase();
        if (!ESTADOS.contains(e)) throw new IllegalArgumentException("Estado inválido: " + estado);
        Pedido p = repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Pedido no encontrado: " + id));
        p.setEstado(e);
        return repository.save(p);
    }
}
