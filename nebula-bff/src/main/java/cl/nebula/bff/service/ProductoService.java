package cl.nebula.bff.service;

import cl.nebula.bff.factory.EntityFactory;
import cl.nebula.bff.model.Producto;
import cl.nebula.bff.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    private final ProductoRepository repository;

    public ProductoService(ProductoRepository repository) {
        this.repository = repository;
    }

    public List<Producto> listarTodos() {
        return repository.findAll();
    }

    public Optional<Producto> buscarPorSku(String sku) {
        return repository.findBySku(sku);
    }

    public Producto actualizarStock(String sku, int nuevoStock) {
        Producto producto = repository.findBySku(sku)
            .orElseThrow(() -> new IllegalArgumentException("Producto no encontrado: " + sku));

        producto.setStock(nuevoStock);
        producto.setUltimaActualizacion(EntityFactory.timestamp());
        return repository.save(producto);
    }

    public Producto crearProducto(String sku, String nombre, int stock, int stockMinimo,
                                  String bodega, double precio, String categoria) {
        if (repository.existsBySku(sku)) {
            throw new IllegalArgumentException("Ya existe un producto con SKU: " + sku);
        }
        Producto nuevo = EntityFactory.crearProducto(sku, nombre, stock, stockMinimo, bodega, precio, categoria);
        return repository.save(nuevo);
    }
}
