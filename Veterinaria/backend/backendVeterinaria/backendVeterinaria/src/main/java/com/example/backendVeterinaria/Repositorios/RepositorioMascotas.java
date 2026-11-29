package com.example.backendVeterinaria.Repositorios;

import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Propietarios;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface RepositorioMascotas extends JpaRepository<Mascotas, Integer>, JpaSpecificationExecutor<Mascotas> {
    Mascotas findByidMascota(Integer idMascota);
}
