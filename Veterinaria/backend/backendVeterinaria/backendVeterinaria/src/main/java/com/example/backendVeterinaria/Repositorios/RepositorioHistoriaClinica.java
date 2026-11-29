package com.example.backendVeterinaria.Repositorios;

import com.example.backendVeterinaria.Entidades.HistoriaClinica;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;

@Repository
public interface RepositorioHistoriaClinica extends JpaRepository<HistoriaClinica, Integer>, JpaSpecificationExecutor<HistoriaClinica> {

    @Query(value = "select \n" +
            "hicl.fecha, \n" +
            "hicl.id_hisotira, \n" +
            "hicl.id_mascota, \n" +
            "hicl.id_veterinario,\n" +
            "hicl.observacion from historia_clinica as hicl where id_mascota = :IdMascota;", nativeQuery = true)
    ArrayList<HistoriaClinica> ListadoRegsitroMascota(@Param("IdMascota")Integer IdMascota);
}
