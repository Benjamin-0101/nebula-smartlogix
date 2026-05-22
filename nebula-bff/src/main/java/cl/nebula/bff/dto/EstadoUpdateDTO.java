package cl.nebula.bff.dto;

import jakarta.validation.constraints.NotBlank;

public class EstadoUpdateDTO {

    @NotBlank(message = "El estado es requerido")
    private String estado;

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}
