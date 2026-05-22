package cl.nebula.bff.controller;

import cl.nebula.bff.dto.StockUpdateDTO;
import cl.nebula.bff.model.Producto;
import cl.nebula.bff.service.ProductoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/productos")
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Producto> listar() {
        return service.listarTodos();
    }

    @GetMapping("/{sku}")
    public ResponseEntity<Producto> obtener(@PathVariable String sku) {
        return service.buscarPorSku(sku)
                      .map(ResponseEntity::ok)
                      .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{sku}/stock")
    public ResponseEntity<?> actualizarStock(@PathVariable String sku,
                                             @Valid @RequestBody StockUpdateDTO dto) {
        try {
            Producto actualizado = service.actualizarStock(sku, dto.getStock());
            return ResponseEntity.ok(actualizado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Map<String, Object> body) {
        try {
            Producto nuevo = service.crearProducto(
                (String)  body.get("sku"),
                (String)  body.get("nombre"),
                           ((Number) body.getOrDefault("stock",      0)).intValue(),
                           ((Number) body.getOrDefault("stockMinimo",10)).intValue(),
                (String)  body.getOrDefault("bodega",    "Bodega Principal"),
                           ((Number) body.getOrDefault("precio",     0.0)).doubleValue(),
                (String)  body.getOrDefault("categoria", "General")
            );
            return ResponseEntity.status(HttpStatus.CREATED).body(nuevo);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
