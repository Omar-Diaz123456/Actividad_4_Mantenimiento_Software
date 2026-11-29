package com.example.backendVeterinaria.Repositorios;

import com.example.backendVeterinaria.Entidades.Propietarios;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface RepositorioPropietario extends JpaRepository<Propietarios, Integer>, JpaSpecificationExecutor<Propietarios> {
    Propietarios findByidPropietario(Integer idPropietario);
}
