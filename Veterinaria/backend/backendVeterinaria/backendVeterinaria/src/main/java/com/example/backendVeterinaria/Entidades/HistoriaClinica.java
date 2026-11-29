package com.example.backendVeterinaria.Entidades;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "HistoriaClinica")
public class HistoriaClinica {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column()
    private Integer idHisotira;
    @Column()
    private String observacion;
    @Column()
    private LocalDate fecha;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "idMascota", referencedColumnName = "idMascota", nullable = false)
    @JsonIgnore
    private Mascotas mascotas;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "idVeterinario", referencedColumnName = "idVeterinario", nullable = false)
    @JsonIgnore
    private Veterinario veterinario;

    public HistoriaClinica(Integer idHisotira, String observacion, LocalDate fecha, Mascotas mascotas, Veterinario veterinario) {
        this.idHisotira = idHisotira;
        this.observacion = observacion;
        this.fecha = fecha;
        this.mascotas = mascotas;
        this.veterinario = veterinario;
    }

    public HistoriaClinica() {
    }

    public Integer getIdHisotira() {
        return idHisotira;
    }

    public void setIdHisotira(Integer idHisotira) {
        this.idHisotira = idHisotira;
    }

    public String getObservacion() {
        return observacion;
    }

    public void setObservacion(String observacion) {
        this.observacion = observacion;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

    public Mascotas getMascotas() {
        return mascotas;
    }

    public void setMascotas(Mascotas mascotas) {
        this.mascotas = mascotas;
    }

    public Veterinario getVeterinario() {
        return veterinario;
    }
    public void setVeterinario(Veterinario veterinario) {
        this.veterinario = veterinario;
    }
}
