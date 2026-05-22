package cl.nebula.bff.model;

import java.time.Instant;

public class Producto {

    private String id;
    private String sku;
    private String nombre;
    private int    stock;
    private int    stockMinimo;
    private String bodega;
    private double precio;
    private String categoria;
    private String estado;
    private String ultimaActualizacion;

    public Producto() {}

    public Producto(String id, String sku, String nombre, int stock, int stockMinimo,
                    String bodega, double precio, String categoria) {
        this.id                   = id;
        this.sku                  = sku.toUpperCase();
        this.nombre               = nombre;
        this.stock                = stock;
        this.stockMinimo          = stockMinimo;
        this.bodega               = bodega;
        this.precio               = precio;
        this.categoria            = categoria;
        this.ultimaActualizacion  = Instant.now().toString();
        calcularEstado();
    }

    public void calcularEstado() {
        this.estado = this.stock <= this.stockMinimo ? "CRÍTICO" : "NORMAL";
    }

    // Getters & Setters
    public String getId()                     { return id; }
    public void   setId(String id)            { this.id = id; }

    public String getSku()                    { return sku; }
    public void   setSku(String sku)          { this.sku = sku; }

    public String getNombre()                 { return nombre; }
    public void   setNombre(String nombre)    { this.nombre = nombre; }

    public int  getStock()                    { return stock; }
    public void setStock(int stock)           { this.stock = stock; calcularEstado(); }

    public int  getStockMinimo()              { return stockMinimo; }
    public void setStockMinimo(int stockMinimo){ this.stockMinimo = stockMinimo; calcularEstado(); }

    public String getBodega()                 { return bodega; }
    public void   setBodega(String bodega)    { this.bodega = bodega; }

    public double getPrecio()                 { return precio; }
    public void   setPrecio(double precio)    { this.precio = precio; }

    public String getCategoria()              { return categoria; }
    public void   setCategoria(String c)      { this.categoria = c; }

    public String getEstado()                 { return estado; }
    public void   setEstado(String estado)    { this.estado = estado; }

    public String getUltimaActualizacion()               { return ultimaActualizacion; }
    public void   setUltimaActualizacion(String t)       { this.ultimaActualizacion = t; }
}
