package cl.nebula.bff.service;

import cl.nebula.bff.dto.NuevoPedidoDTO;
import cl.nebula.bff.model.Pedido;
import cl.nebula.bff.repository.PedidoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("PedidoService — flujo de estados y creación")
class PedidoServiceTest {

    @Mock
    private PedidoRepository repository;

    @InjectMocks
    private PedidoService service;

    private Pedido pedidoPendiente;

    @BeforeEach
    void setUp() {
        pedidoPendiente = new Pedido(
            "uuid-123", "ORD-10000001", "TechCorp Ltda",
            List.of(new Pedido.Item("LAP-001", "Laptop", 2)),
            2500.0, "PENDIENTE", "ALTA"
        );
    }

    @Test
    @DisplayName("listarTodos retorna todos los pedidos")
    void listarTodos_retornaListaCompleta() {
        when(repository.findAll()).thenReturn(List.of(pedidoPendiente));

        List<Pedido> resultado = service.listarTodos();

        assertEquals(1, resultado.size());
        verify(repository, times(1)).findAll();
    }

    @Test
    @DisplayName("cambiarEstado PENDIENTE → PROCESANDO exitosamente")
    void cambiarEstado_pendienteAProcesando_exitoso() {
        when(repository.findById("uuid-123")).thenReturn(Optional.of(pedidoPendiente));
        when(repository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Pedido resultado = service.cambiarEstado("uuid-123", "PROCESANDO");

        assertEquals("PROCESANDO", resultado.getEstado());
        verify(repository, times(1)).save(any());
    }

    @Test
    @DisplayName("cambiarEstado PROCESANDO → ENVIADO exitosamente")
    void cambiarEstado_procesandoAEnviado_exitoso() {
        pedidoPendiente.setEstado("PROCESANDO");
        when(repository.findById("uuid-123")).thenReturn(Optional.of(pedidoPendiente));
        when(repository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Pedido resultado = service.cambiarEstado("uuid-123", "ENVIADO");

        assertEquals("ENVIADO", resultado.getEstado());
    }

    @Test
    @DisplayName("cambiarEstado con estado inválido lanza excepción")
    void cambiarEstado_estadoInvalido_lanzaExcepcion() {
        assertThrows(IllegalArgumentException.class,
            () -> service.cambiarEstado("uuid-123", "FLOTANDO"));
        verify(repository, never()).save(any());
    }

    @Test
    @DisplayName("cambiarEstado de pedido inexistente lanza excepción")
    void cambiarEstado_pedidoNoExiste_lanzaExcepcion() {
        when(repository.findById("noexiste")).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
            () -> service.cambiarEstado("noexiste", "PROCESANDO"));
    }

    @Test
    @DisplayName("crearPedido genera número de orden y estado PENDIENTE")
    void crearPedido_datosValidos_creaCorrectamente() {
        NuevoPedidoDTO dto = new NuevoPedidoDTO();
        dto.setCliente("Nuevo Cliente");
        dto.setProductos(List.of(new Pedido.Item("SKU-001", "Producto", 3)));
        dto.setTotal(300.0);
        dto.setPrioridad("NORMAL");

        when(repository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Pedido resultado = service.crearPedido(dto);

        assertEquals("PENDIENTE", resultado.getEstado());
        assertNotNull(resultado.getNumeroOrden());
        assertEquals("Nuevo Cliente", resultado.getCliente());
    }

    @Test
    @DisplayName("cambiarEstado acepta minúsculas (normalización)")
    void cambiarEstado_enMinusculas_seNormaliza() {
        when(repository.findById("uuid-123")).thenReturn(Optional.of(pedidoPendiente));
        when(repository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Pedido resultado = service.cambiarEstado("uuid-123", "procesando");

        assertEquals("PROCESANDO", resultado.getEstado());
    }
}
