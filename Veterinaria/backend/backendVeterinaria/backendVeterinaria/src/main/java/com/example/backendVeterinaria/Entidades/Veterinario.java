package com.example.backendVeterinaria.Entidades;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.Set;

@Entity
@Table(name = "Veterinario")
public class Veterinario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column()
    private Integer idVeterinario;
    @Column()
    private String nombre;
    @Column()
    private String numeroDocumento;
    @Column()
    private LocalDate fechaContrato;
    @Column()
    private String cargo;
    @Column()
    private String numeroTarjetaProfesional;
    @OneToMany(mappedBy = "veterinario", fetch = FetchType.LAZY)
    private Set<HistoriaClinica> historiaClinicas;

    public Veterinario(Integer idVeterinario, String nombre, String numeroDocumento, LocalDate fechaContrato, String cargo, String numeroTarjetaProfesional) {
        this.idVeterinario = idVeterinario;
        this.nombre = nombre;
        this.numeroDocumento = numeroDocumento;
        this.fechaContrato = fechaContrato;
        this.cargo = cargo;
        this.numeroTarjetaProfesional = numeroTarjetaProfesional;
    }

    public Veterinario() {
    }

    public Integer getIdVeterinario() {
        return idVeterinario;
    }

    public void setIdVeterinario(Integer idVeterinario) {
        this.idVeterinario = idVeterinario;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getNumeroDocumento() {
        return numeroDocumento;
    }

    public void setNumeroDocumento(String numeroDocumento) {
        this.numeroDocumento = numeroDocumento;
    }

    public LocalDate getFechaContrato() {
        return fechaContrato;
    }

    public void setFechaContrato(LocalDate fechaContrato) {
        this.fechaContrato = fechaContrato;
    }

    public String getCargo() {
        return cargo;
    }

    public void setCargo(String cargo) {
        this.cargo = cargo;
    }

    public String getNumeroTarjetaProfesional() {
        return numeroTarjetaProfesional;
    }

    public void setNumeroTarjetaProfesional(String numeroTarjetaProfesional) {
        this.numeroTarjetaProfesional = numeroTarjetaProfesional;
    }

    public Set<HistoriaClinica> getHistoriaClinicas() {
        return historiaClinicas;
    }

    public void setHistoriaClinicas(Set<HistoriaClinica> historiaClinicas) {
        this.historiaClinicas = historiaClinicas;
    }
}
