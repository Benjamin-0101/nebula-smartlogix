package cl.nebula.inventario.model;

import java.time.Instant;
import java.util.UUID;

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

    public Producto(String sku, String nombre, int stock, int stockMinimo,
                    String bodega, double precio, String categoria) {
        this.id                  = UUID.randomUUID().toString();
        this.sku                 = sku.toUpperCase();
        this.nombre              = nombre;
        this.stock               = stock;
        this.stockMinimo         = stockMinimo;
        this.bodega              = bodega;
        this.precio              = precio;
        this.categoria           = categoria;
        this.ultimaActualizacion = Instant.now().toString();
        recalcularEstado();
    }

    public void recalcularEstado() {
        this.estado = this.stock <= this.stockMinimo ? "CRÍTICO" : "NORMAL";
    }

    public String getId()   { return id; }
    public String getSku()  { return sku; }
    public String getNombre() { return nombre; }
    public int    getStock()  { return stock; }
    public void   setStock(int s) { this.stock = s; this.ultimaActualizacion = Instant.now().toString(); recalcularEstado(); }
    public int    getStockMinimo() { return stockMinimo; }
    public String getBodega()  { return bodega; }
    public double getPrecio()  { return precio; }
    public String getCategoria() { return categoria; }
    public String getEstado()  { return estado; }
    public String getUltimaActualizacion() { return ultimaActualizacion; }
}
