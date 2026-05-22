package cl.nebula.inventario.controller;

import cl.nebula.inventario.model.Producto;
import cl.nebula.inventario.service.ProductoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/inventario/productos")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174","http://localhost:8080"})
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Producto> listar() { return service.listarTodos(); }

    @GetMapping("/{sku}")
    public ResponseEntity<Producto> obtener(@PathVariable String sku) {
        return service.buscarPorSku(sku).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{sku}/stock")
    public ResponseEntity<?> actualizarStock(@PathVariable String sku,
                                             @RequestBody Map<String, Integer> body) {
        try {
            return ResponseEntity.ok(service.actualizarStock(sku, body.get("stock")));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
