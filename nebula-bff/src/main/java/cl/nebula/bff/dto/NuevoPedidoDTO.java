package cl.nebula.bff.dto;

import cl.nebula.bff.model.Pedido;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public class NuevoPedidoDTO {

    @NotBlank(message = "El cliente es requerido")
    private String cliente;

    @NotEmpty(message = "Debe incluir al menos un producto")
    private List<Pedido.Item> productos;

    private double total;
    private String prioridad = "NORMAL";

    public String          getCliente()           { return cliente; }
    public void            setCliente(String c)   { this.cliente = c; }
    public List<Pedido.Item> getProductos()        { return productos; }
    public void            setProductos(List<Pedido.Item> p) { this.productos = p; }
    public double          getTotal()             { return total; }
    public void            setTotal(double t)     { this.total = t; }
    public String          getPrioridad()         { return prioridad; }
    public void            setPrioridad(String p) { this.prioridad = p; }
}
