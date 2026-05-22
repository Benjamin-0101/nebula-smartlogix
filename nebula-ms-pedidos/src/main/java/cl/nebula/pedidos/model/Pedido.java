package cl.nebula.pedidos.model;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class Pedido {
    private String id;
    private String numeroOrden;
    private String cliente;
    private List<Item> productos;
    private double total;
    private String estado;
    private String prioridad;
    private String fechaCreacion;

    public Pedido() {}

    public Pedido(String cliente, List<Item> productos, double total, String prioridad) {
        this.id            = UUID.randomUUID().toString();
        this.numeroOrden   = "ORD-" + String.valueOf(System.currentTimeMillis()).substring(5);
        this.cliente       = cliente;
        this.productos     = productos;
        this.total         = total;
        this.estado        = "PENDIENTE";
        this.prioridad     = prioridad != null ? prioridad.toUpperCase() : "NORMAL";
        this.fechaCreacion = Instant.now().toString();
    }

    public static class Item {
        private String sku;
        private String nombre;
        private int cantidad;
        public Item() {}
        public Item(String sku, String nombre, int cantidad) { this.sku=sku; this.nombre=nombre; this.cantidad=cantidad; }
        public String getSku()    { return sku; }
        public String getNombre() { return nombre; }
        public int getCantidad()  { return cantidad; }
        public void setSku(String s)    { this.sku=s; }
        public void setNombre(String n) { this.nombre=n; }
        public void setCantidad(int c)  { this.cantidad=c; }
    }

    public String getId()           { return id; }
    public String getNumeroOrden()  { return numeroOrden; }
    public String getCliente()      { return cliente; }
    public List<Item> getProductos(){ return productos; }
    public double getTotal()        { return total; }
    public String getEstado()       { return estado; }
    public void   setEstado(String e){ this.estado = e; }
    public String getPrioridad()    { return prioridad; }
    public String getFechaCreacion(){ return fechaCreacion; }
    public void setId(String id)    { this.id = id; }
    public void setNumeroOrden(String n){ this.numeroOrden=n; }
    public void setCliente(String c){ this.cliente=c; }
    public void setProductos(List<Item> p){ this.productos=p; }
    public void setTotal(double t)  { this.total=t; }
    public void setPrioridad(String p){ this.prioridad=p; }
    public void setFechaCreacion(String f){ this.fechaCreacion=f; }
}
