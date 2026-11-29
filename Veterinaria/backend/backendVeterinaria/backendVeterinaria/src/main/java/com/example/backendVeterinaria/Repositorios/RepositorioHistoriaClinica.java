package com.example.backendVeterinaria.Repositorios;

import com.example.backendVeterinaria.Entidades.HistoriaClinica;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface RepositorioHistoriaClinica extends JpaRepository<HistoriaClinica, Integer>, JpaSpecificationExecutor<HistoriaClinica> {
}
