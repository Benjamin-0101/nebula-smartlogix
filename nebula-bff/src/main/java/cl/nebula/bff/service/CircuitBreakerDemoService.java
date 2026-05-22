package cl.nebula.bff.service;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

/**
 * Patrón Circuit Breaker (Resilience4j).
 * Protege las llamadas a los microservicios: si fallan repetidamente,
 * el circuit breaker se abre y retorna datos de fallback automáticamente.
 */
@Service
public class CircuitBreakerDemoService {

    @CircuitBreaker(name = "inventario", fallbackMethod = "fallbackInventario")
    public Object consultarInventario() {
        throw new RuntimeException("ms-inventario no disponible (simulación)");
    }

    @CircuitBreaker(name = "pedidos", fallbackMethod = "fallbackPedidos")
    public Object consultarPedidos() {
        throw new RuntimeException("ms-pedidos no disponible (simulación)");
    }

    public Object fallbackInventario(Exception ex) {
        return Map.of(
            "source",  "BFF-FALLBACK",
            "message", "ms-inventario no disponible — datos locales en uso",
            "estado",  "CIRCUIT_OPEN"
        );
    }

    public Object fallbackPedidos(Exception ex) {
        return Map.of(
            "source",  "BFF-FALLBACK",
            "message", "ms-pedidos no disponible — datos locales en uso",
            "estado",  "CIRCUIT_OPEN"
        );
    }
}
