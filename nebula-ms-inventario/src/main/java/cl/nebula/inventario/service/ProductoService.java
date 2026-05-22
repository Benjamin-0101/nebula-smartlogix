package cl.nebula.inventario.service;

import cl.nebula.inventario.model.Producto;
import cl.nebula.inventario.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    private final ProductoRepository repository;

    public ProductoService(ProductoRepository repository) {
        this.repository = repository;
    }

    public List<Producto> listarTodos() { return repository.findAll(); }

    public Optional<Producto> buscarPorSku(String sku) { return repository.findBySku(sku); }

    public Producto actualizarStock(String sku, int nuevoStock) {
        if (nuevoStock < 0) throw new IllegalArgumentException("El stock no puede ser negativo");
        Producto p = repository.findBySku(sku)
            .orElseThrow(() -> new IllegalArgumentException("Producto no encontrado: " + sku));
        p.setStock(nuevoStock);
        return repository.save(p);
    }
}
