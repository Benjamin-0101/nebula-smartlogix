package cl.nebula.bff.controller;

import cl.nebula.bff.service.CircuitBreakerDemoService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class HealthController {

    private final CircuitBreakerDemoService cbService;

    public HealthController(CircuitBreakerDemoService cbService) {
        this.cbService = cbService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of(
            "status",  "UP",
            "service", "nebula-bff",
            "version", "1.0.0",
            "patron",  "BFF + Circuit Breaker (Resilience4j)"
        );
    }

    @GetMapping("/circuit/inventario")
    public Object circuitInventario() { return cbService.consultarInventario(); }

    @GetMapping("/circuit/pedidos")
    public Object circuitPedidos()    { return cbService.consultarPedidos(); }
}
