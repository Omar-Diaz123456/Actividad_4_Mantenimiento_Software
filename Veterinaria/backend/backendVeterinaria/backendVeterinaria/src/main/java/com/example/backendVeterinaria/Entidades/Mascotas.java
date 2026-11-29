package com.example.backendVeterinaria.Entidades;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.Set;

@Entity
@Table(name = "Mascotas")
public class Mascotas {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column()
    private Integer idMascota;
    @Column()
    private String nombre;
    @Column()
    private String raza;
    @Column()
    private Integer edad;
    @Column()
    private String color;
    @Column()
    private Integer peso;
    @Column()
    private String genero;
    @Column()
    private String especie;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "idPropietario", referencedColumnName = "idPropietario", nullable = false)
    @JsonIgnore
    private Propietarios propietarios;
    @OneToMany(mappedBy = "mascotas", fetch = FetchType.LAZY)
    private Set<HistoriaClinica> historiaClinicas;

    public Mascotas(Integer idMascota, String nombre, String raza, Integer edad, String color, Integer peso, String genero, String especie, Propietarios propietarios) {
        this.idMascota = idMascota;
        this.nombre = nombre;
        this.raza = raza;
        this.edad = edad;
        this.color = color;
        this.peso = peso;
        this.genero = genero;
        this.especie = especie;
        this.propietarios = propietarios;
    }

    public Mascotas() {
    }

    public Integer getIdMascota() {
        return idMascota;
    }

    public void setIdMascota(Integer idMascota) {
        this.idMascota = idMascota;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getRaza() {
        return raza;
    }

    public void setRaza(String raza) {
        this.raza = raza;
    }

    public Integer getEdad() {
        return edad;
    }

    public void setEdad(Integer edad) {
        this.edad = edad;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public Integer getPeso() {
        return peso;
    }

    public void setPeso(Integer peso) {
        this.peso = peso;
    }

    public String getGenero() {
        return genero;
    }

    public void setGenero(String genero) {
        this.genero = genero;
    }

    public String getEspecie() {
        return especie;
    }

    public void setEspecie(String especie) {
        this.especie = especie;
    }

    public Propietarios getPropietarios() {
        return propietarios;
    }

    public void setPropietarios(Propietarios propietarios) {
        this.propietarios = propietarios;
    }
}
