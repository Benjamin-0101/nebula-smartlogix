package cl.nebula.bff.service;

import cl.nebula.bff.dto.NuevoPedidoDTO;
import cl.nebula.bff.factory.EntityFactory;
import cl.nebula.bff.model.Pedido;
import cl.nebula.bff.repository.PedidoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class PedidoService {

    private static final Set<String> ESTADOS_VALIDOS = Set.of("PENDIENTE", "PROCESANDO", "ENVIADO", "CANCELADO");

    private final PedidoRepository repository;

    public PedidoService(PedidoRepository repository) {
        this.repository = repository;
    }

    public List<Pedido> listarTodos() {
        return repository.findAll();
    }

    public Optional<Pedido> buscarPorId(String id) {
        return repository.findById(id);
    }

    public Pedido crearPedido(NuevoPedidoDTO dto) {
        Pedido pedido = EntityFactory.crearPedido(
            dto.getCliente(),
            dto.getProductos(),
            dto.getTotal(),
            dto.getPrioridad()
        );
        return repository.save(pedido);
    }

    public Pedido cambiarEstado(String id, String nuevoEstado) {
        String estado = nuevoEstado.toUpperCase();
        if (!ESTADOS_VALIDOS.contains(estado)) {
            throw new IllegalArgumentException("Estado inválido: " + nuevoEstado);
        }
        Pedido pedido = repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Pedido no encontrado: " + id));

        pedido.setEstado(estado);
        return repository.save(pedido);
    }
}
