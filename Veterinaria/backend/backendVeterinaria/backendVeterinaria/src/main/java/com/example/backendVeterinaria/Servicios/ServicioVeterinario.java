package com.example.backendVeterinaria.Servicios;

import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Propietarios;
import com.example.backendVeterinaria.Entidades.Veterinario;
import com.example.backendVeterinaria.Repositorios.RepositorioVeterinario;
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
public class ServicioVeterinario {
    private RepositorioVeterinario repositorioVeterinario;

    public ServicioVeterinario(RepositorioVeterinario repositorioVeterinario) {
        this.repositorioVeterinario = repositorioVeterinario;
    }

    public Veterinario ObtenerVeterinario(Veterinario veterinario){
        return repositorioVeterinario.findByidVeterinario(veterinario.getIdVeterinario());
    }




    public String InsertarVeterinario(ArrayList<Veterinario> ListatoVeterinario){
        String mensaje;
        try {
            if (ListatoVeterinario.size() > 0){
                for (Veterinario doctor : ListatoVeterinario){

                    repositorioVeterinario.save(doctor);
                }
                mensaje = "VETERINARIOS GUARDADOS CON EXITO";
            }else {
                mensaje  = "NO SE RECIBIO NINGUN VETERINARIO";
            }
            return mensaje;
        }catch (Exception e){
            mensaje  = "OCURRIO UN ERROR INSERTANDO VETERINARIOS";

            return mensaje;
        }
    }


    

    public Page<Veterinario> ListarVeterinarios(Veterinario veterinarioFiltro, int pagina, int tamañoPagina) {
        //Pageable pageable = PageRequest.of(pagina, tamañoPagina, Sort.by("nomcompleto").ascending());
        Pageable pageable = PageRequest.of(pagina, tamañoPagina, Sort.by("idVeterinario").ascending());
        return repositorioVeterinario.findAll(byFiltro(veterinarioFiltro), pageable);
    }

    public static Specification<Veterinario> byFiltro(Veterinario veterinarioFiltro){
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (veterinarioFiltro.getNombre() != null && veterinarioFiltro.getNombre() != ""){
                String like = "%" + veterinarioFiltro.getNombre() + "%";
                predicates.add(criteriaBuilder.like(root.get("nombre"), like));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
