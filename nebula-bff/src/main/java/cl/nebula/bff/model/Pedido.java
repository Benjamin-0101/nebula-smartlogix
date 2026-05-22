package cl.nebula.bff.model;

import java.time.Instant;
import java.util.List;

public class Pedido {

    private String       id;
    private String       numeroOrden;
    private String       cliente;
    private List<Item>   productos;
    private double       total;
    private String       estado;
    private String       prioridad;
    private String       fechaCreacion;

    public Pedido() {}

    public Pedido(String id, String numeroOrden, String cliente,
                  List<Item> productos, double total, String estado, String prioridad) {
        this.id            = id;
        this.numeroOrden   = numeroOrden;
        this.cliente       = cliente;
        this.productos     = productos;
        this.total         = total;
        this.estado        = estado;
        this.prioridad     = prioridad;
        this.fechaCreacion = Instant.now().toString();
    }

    public static class Item {
        private String sku;
        private String nombre;
        private int    cantidad;

        public Item() {}
        public Item(String sku, String nombre, int cantidad) {
            this.sku      = sku;
            this.nombre   = nombre;
            this.cantidad = cantidad;
        }

        public String getSku()              { return sku; }
        public void   setSku(String sku)    { this.sku = sku; }
        public String getNombre()           { return nombre; }
        public void   setNombre(String n)   { this.nombre = n; }
        public int    getCantidad()         { return cantidad; }
        public void   setCantidad(int c)    { this.cantidad = c; }
    }

    // Getters & Setters
    public String getId()                        { return id; }
    public void   setId(String id)               { this.id = id; }
    public String getNumeroOrden()               { return numeroOrden; }
    public void   setNumeroOrden(String n)       { this.numeroOrden = n; }
    public String getCliente()                   { return cliente; }
    public void   setCliente(String c)           { this.cliente = c; }
    public List<Item> getProductos()             { return productos; }
    public void   setProductos(List<Item> p)     { this.productos = p; }
    public double getTotal()                     { return total; }
    public void   setTotal(double t)             { this.total = t; }
    public String getEstado()                    { return estado; }
    public void   setEstado(String e)            { this.estado = e; }
    public String getPrioridad()                 { return prioridad; }
    public void   setPrioridad(String p)         { this.prioridad = p; }
    public String getFechaCreacion()             { return fechaCreacion; }
    public void   setFechaCreacion(String f)     { this.fechaCreacion = f; }
}
