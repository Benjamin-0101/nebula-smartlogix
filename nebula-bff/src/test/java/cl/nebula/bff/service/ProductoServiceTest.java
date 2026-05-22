package cl.nebula.bff.service;

import cl.nebula.bff.model.Producto;
import cl.nebula.bff.repository.ProductoRepository;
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
@DisplayName("ProductoService — Patrón Repository + lógica de negocio")
class ProductoServiceTest {

    @Mock
    private ProductoRepository repository;

    @InjectMocks
    private ProductoService service;

    private Producto productoNormal;
    private Producto productoCritico;

    @BeforeEach
    void setUp() {
        productoNormal = new Producto("1", "MON-012", "Monitor 4K", 25, 5, "Bodega B", 499.0, "Monitores");
        productoNormal.calcularEstado();

        productoCritico = new Producto("2", "LAP-001", "Laptop Gaming", 2, 10, "Bodega A", 1299.0, "Computación");
        productoCritico.calcularEstado();
    }

    @Test
    @DisplayName("listarTodos retorna todos los productos del repositorio")
    void listarTodos_retornaListaCompleta() {
        when(repository.findAll()).thenReturn(List.of(productoNormal, productoCritico));

        List<Producto> resultado = service.listarTodos();

        assertEquals(2, resultado.size());
        verify(repository, times(1)).findAll();
    }

    @Test
    @DisplayName("buscarPorSku retorna el producto correcto")
    void buscarPorSku_productoExistente_retornaProducto() {
        when(repository.findBySku("MON-012")).thenReturn(Optional.of(productoNormal));

        Optional<Producto> resultado = service.buscarPorSku("MON-012");

        assertTrue(resultado.isPresent());
        assertEquals("MON-012", resultado.get().getSku());
    }

    @Test
    @DisplayName("actualizarStock cambia estado a CRÍTICO cuando stock <= mínimo")
    void actualizarStock_nuevoStockBajoMinimo_estadoCritico() {
        when(repository.findBySku("MON-012")).thenReturn(Optional.of(productoNormal));
        when(repository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Producto resultado = service.actualizarStock("MON-012", 3);

        assertEquals("CRÍTICO", resultado.getEstado());
        assertEquals(3, resultado.getStock());
    }

    @Test
    @DisplayName("actualizarStock cambia estado a NORMAL cuando stock > mínimo")
    void actualizarStock_nuevoStockSuficiente_estadoNormal() {
        when(repository.findBySku("LAP-001")).thenReturn(Optional.of(productoCritico));
        when(repository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Producto resultado = service.actualizarStock("LAP-001", 50);

        assertEquals("NORMAL", resultado.getEstado());
        assertEquals(50, resultado.getStock());
    }

    @Test
    @DisplayName("actualizarStock con SKU inexistente lanza excepción")
    void actualizarStock_productoInexistente_lanzaExcepcion() {
        when(repository.findBySku("NOEXISTE")).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
            () -> service.actualizarStock("NOEXISTE", 10));
        verify(repository, never()).save(any());
    }

    @Test
    @DisplayName("crearProducto con SKU duplicado lanza excepción")
    void crearProducto_skuDuplicado_lanzaExcepcion() {
        when(repository.existsBySku("MON-012")).thenReturn(true);

        assertThrows(IllegalArgumentException.class,
            () -> service.crearProducto("MON-012", "Monitor Copy", 10, 5, "Bodega", 100.0, "Cat"));
        verify(repository, never()).save(any());
    }

    @Test
    @DisplayName("crearProducto nuevo se guarda en el repositorio")
    void crearProducto_nuevoProducto_seGuardaCorrectamente() {
        when(repository.existsBySku("NEW-001")).thenReturn(false);
        when(repository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Producto resultado = service.crearProducto("NEW-001", "Producto Nuevo", 20, 5, "Bodega C", 150.0, "General");

        assertNotNull(resultado);
        assertEquals("NEW-001", resultado.getSku());
        verify(repository, times(1)).save(any());
    }
}
