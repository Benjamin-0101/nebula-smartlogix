package cl.nebula.bff.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/empresa")
public class EmpresaController {

    @GetMapping
    public Map<String, Object> info() {
        return Map.of(
            "nombre",    "SmartLogix",
            "dominio",   "smartlogix.cl",
            "plan",      "Empresarial",
            "region",    "Región Metropolitana, Chile",
            "rut",       "76.123.456-7",
            "contacto",  "ops@smartlogix.cl",
            "sistema",   "Nebula v1.0",
            "modulos",   new String[]{"Inventario", "Pedidos", "Dashboard"}
        );
    }
}
