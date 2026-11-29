package com.example.backendVeterinaria.Repositorios;

import com.example.backendVeterinaria.Entidades.Veterinario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface RepositorioVeterinario extends JpaRepository<Veterinario, Integer>, JpaSpecificationExecutor<Veterinario> {
    Veterinario findByidVeterinario(Integer idVeterinario);
}
