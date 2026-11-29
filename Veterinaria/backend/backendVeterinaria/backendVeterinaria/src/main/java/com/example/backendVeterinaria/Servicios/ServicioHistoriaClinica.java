package com.example.backendVeterinaria.Servicios;

import com.example.backendVeterinaria.Entidades.HistoriaClinica;
import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Veterinario;
import com.example.backendVeterinaria.Repositorios.RepositorioHistoriaClinica;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ServicioHistoriaClinica {
    private RepositorioHistoriaClinica repositorioHistoriaClinica;
    private ServicioPropietario servicioPropietario;
    private ServicioMascotas servicioMascotas;
    private ServicioVeterinario servicioVeterinario;

    public ServicioHistoriaClinica(RepositorioHistoriaClinica repositorioHistoriaClinica, ServicioPropietario servicioPropietario, ServicioMascotas servicioMascotas, ServicioVeterinario servicioVeterinario) {
        this.repositorioHistoriaClinica = repositorioHistoriaClinica;
        this.servicioPropietario = servicioPropietario;
        this.servicioMascotas = servicioMascotas;
        this.servicioVeterinario = servicioVeterinario;
    }

    public Page<HistoriaClinica> ListarHistoriaClinica(HistoriaClinica historiaFiltro, Integer pagina, Integer size){
        Pageable pageable = PageRequest.of(pagina, size, Sort.by("idHisotira").ascending());
        return repositorioHistoriaClinica.findAll(byFiltro(historiaFiltro), pageable);
    }

    public static Specification<HistoriaClinica> byFiltro(HistoriaClinica historiaFiltro){
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }

    public String InsertarHistoria(Veterinario Veterinario, Mascotas mascota){
        String mensaje;
        try {
            ArrayList<HistoriaClinica> ListatoHistorias = new ArrayList<>(Veterinario.getHistoriaClinicas());

            if (ListatoHistorias.size() > 0){

                for (HistoriaClinica registro : ListatoHistorias){
                    Mascotas mascotaSave = new Mascotas();
                    Veterinario doctor = new Veterinario();

                    registro.setMascotas(mascotaSave);
                    registro.setVeterinario(doctor);

                    repositorioHistoriaClinica.save(registro);
                }
                mensaje = "HISTORIAS GUARDADAS CON EXITO";
            }else {
                mensaje  = "NO SE RECIBIO NINGUN REGISTRO";
            }
            return mensaje;
        }catch (Exception e){
            mensaje  = "OCURRIO UN ERROR INGRESANDO HISTORIAS CLINICAS";

            return mensaje;
        }
    }
}
