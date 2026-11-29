package com.example.backendVeterinaria.Entidades;

import com.fasterxml.jackson.annotation.JsonGetter;
import com.fasterxml.jackson.annotation.JsonSetter;
import jakarta.persistence.*;

import java.util.Set;

@Entity
@Table(name = "Propietarios")
public class Propietarios {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column()
    private Integer idPropietario;
    @Column()
    private String nombres;
    @Column()
    private String correo;
    @Column()
    private String apellidos;
    @Column()
    private String telefono;
    @Column()
    private String numeroDocumento;
    @Column()
    private String genero;
    @Column()
    private String direccion;
    @OneToMany(mappedBy = "propietarios", fetch = FetchType.LAZY)
    private Set<Mascotas> mascotas;

    public Propietarios(Integer idPropietario, String nombres, String correo, String apellidos, String telefono, String numeroDocumento, String genero, String direccion) {
        this.idPropietario = idPropietario;
        this.nombres = nombres;
        this.correo = correo;
        this.apellidos = apellidos;
        this.telefono = telefono;
        this.numeroDocumento = numeroDocumento;
        this.genero = genero;
        this.direccion = direccion;
    }
    public Propietarios() {
    }

    public Integer getIdPropietario() {
        return idPropietario;
    }

    public void setIdPropietario(Integer idPropietario) {
        this.idPropietario = idPropietario;
    }

    public String getNombres() {
        return nombres;
    }

    public void setNombres(String nombres) {
        this.nombres = nombres;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public String getApellidos() {
        return apellidos;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }

    public String getNumeroDocumento() {
        return numeroDocumento;
    }

    public void setNumeroDocumento(String numeroDocumento) {
        this.numeroDocumento = numeroDocumento;
    }

    public String getGenero() {
        return genero;
    }

    public void setGenero(String genero) {
        this.genero = genero;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public Set<Mascotas> getMascotas() {
        return mascotas;
    }

    public void setMascotas(Set<Mascotas> mascotas) {
        this.mascotas = mascotas;
    }
}
