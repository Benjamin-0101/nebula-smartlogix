package cl.nebula.bff.factory;

import cl.nebula.bff.model.Pedido;
import cl.nebula.bff.model.Producto;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DisplayName("EntityFactory — Patrón Factory Method")
class EntityFactoryTest {

    @Test
    @DisplayName("Producto con stock bajo mínimo → estado CRÍTICO")
    void crearProducto_stockBajoMinimo_estadoCritico() {
        Producto p = EntityFactory.crearProducto("LAP-001", "Laptop Test", 2, 10, "Bodega A", 999.0, "Tech");
        assertEquals("CRÍTICO", p.getEstado());
        assertEquals(2, p.getStock());
    }

    @Test
    @DisplayName("Producto con stock suficiente → estado NORMAL")
    void crearProducto_stockSuficiente_estadoNormal() {
        Producto p = EntityFactory.crearProducto("MON-012", "Monitor Test", 25, 5, "Bodega B", 499.0, "Monitores");
        assertEquals("NORMAL", p.getEstado());
    }

    @Test
    @DisplayName("SKU se guarda en mayúsculas")
    void crearProducto_skuEnMinusculas_seConvierteAMayusculas() {
        Producto p = EntityFactory.crearProducto("lap-001", "Laptop", 5, 3, "Bodega", 100.0, "Cat");
        assertEquals("LAP-001", p.getSku());
    }

    @Test
    @DisplayName("SKU nulo → IllegalArgumentException")
    void crearProducto_skuNulo_lanzaExcepcion() {
        assertThrows(IllegalArgumentException.class,
            () -> EntityFactory.crearProducto(null, "Producto", 5, 3, "Bodega", 100.0, "Cat"));
    }

    @Test
    @DisplayName("Nombre vacío → IllegalArgumentException")
    void crearProducto_nombreVacio_lanzaExcepcion() {
        assertThrows(IllegalArgumentException.class,
            () -> EntityFactory.crearProducto("SKU-001", "  ", 5, 3, "Bodega", 100.0, "Cat"));
    }

    @Test
    @DisplayName("Stock negativo → IllegalArgumentException")
    void crearProducto_stockNegativo_lanzaExcepcion() {
        assertThrows(IllegalArgumentException.class,
            () -> EntityFactory.crearProducto("SKU-001", "Producto", -1, 10, "Bodega", 100.0, "Cat"));
    }

    @Test
    @DisplayName("Pedido creado con estado PENDIENTE por defecto")
    void crearPedido_estadoInicial_esPendiente() {
        List<Pedido.Item> items = List.of(new Pedido.Item("SKU-001", "Producto", 2));
        Pedido p = EntityFactory.crearPedido("Cliente Test", items, 200.0, "NORMAL");
        assertEquals("PENDIENTE", p.getEstado());
        assertNotNull(p.getNumeroOrden());
        assertNotNull(p.getId());
    }

    @Test
    @DisplayName("Pedido sin productos → IllegalArgumentException")
    void crearPedido_sinProductos_lanzaExcepcion() {
        assertThrows(IllegalArgumentException.class,
            () -> EntityFactory.crearPedido("Cliente", List.of(), 100.0, "NORMAL"));
    }

    @Test
    @DisplayName("Pedido sin cliente → IllegalArgumentException")
    void crearPedido_clienteNulo_lanzaExcepcion() {
        List<Pedido.Item> items = List.of(new Pedido.Item("SKU-001", "Producto", 1));
        assertThrows(IllegalArgumentException.class,
            () -> EntityFactory.crearPedido(null, items, 100.0, "NORMAL"));
    }

    @Test
    @DisplayName("Producto tiene ID único generado")
    void crearProducto_generaIdUnico() {
        Producto p1 = EntityFactory.crearProducto("SKU-A", "Prod A", 5, 3, "B", 10.0, "C");
        Producto p2 = EntityFactory.crearProducto("SKU-B", "Prod B", 5, 3, "B", 10.0, "C");
        assertNotEquals(p1.getId(), p2.getId());
    }
}
