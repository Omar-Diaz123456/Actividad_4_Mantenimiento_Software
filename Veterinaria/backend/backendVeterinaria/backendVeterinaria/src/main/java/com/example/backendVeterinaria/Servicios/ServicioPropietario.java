package com.example.backendVeterinaria.Servicios;

import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Propietarios;
import com.example.backendVeterinaria.Repositorios.RepositorioPropietario;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import tools.jackson.databind.annotation.JsonAppend;

import java.util.ArrayList;
import java.util.List;

@Service
public class ServicioPropietario {
    private RepositorioPropietario repositorioPropietario;

    public ServicioPropietario(RepositorioPropietario repositorioPropietario) {
        this.repositorioPropietario = repositorioPropietario;
    }

    public Propietarios ObtenerPropietario(Propietarios propietario){
        return repositorioPropietario.findByidPropietario(propietario.getIdPropietario());
    }


    public String InsertarPropietarios(ArrayList<Propietarios> ListatoPropietarios){
        String mensaje;
        try {
            if (ListatoPropietarios.size() > 0){
                for (Propietarios prop : ListatoPropietarios){

                    ArrayList<Mascotas> ListadoMascotas = new ArrayList<>(prop.getMascotas());

                    Propietarios pro = repositorioPropietario.save(prop);

                    //GUARDAR SERVICIO MASCOTAS
                }
                mensaje = "PROPIETARIOS GUARDADOS CON EXITO";
            }else {
                mensaje  = "NO SE RECIBIO NINGUN PROPIETARIO";
            }
            return mensaje;
        }catch (Exception e){
            mensaje  = "OCURRIO UN ERROR INSERTANDO PROPIETARIOS";

            return mensaje;
        }
    }

    public Page<Propietarios> ListarPropietarios(Propietarios propietarios, int pagina, int tamañoPagina) {
        //Pageable pageable = PageRequest.of(pagina, tamañoPagina, Sort.by("nomcompleto").ascending());
        Pageable pageable = PageRequest.of(pagina, tamañoPagina, Sort.by("idPropietario").ascending());
        return repositorioPropietario.findAll(byFiltro(propietarios), pageable);
    }

    public static Specification<Propietarios> byFiltro(Propietarios propietarioFiltro){
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (propietarioFiltro.getNombres() != null && propietarioFiltro.getNombres() != ""){
                String like = "%" + propietarioFiltro.getNombres() + "%";
                predicates.add(criteriaBuilder.like(root.get("nombre"), like));
            }
            if (propietarioFiltro.getNumeroDocumento() != null && propietarioFiltro.getNumeroDocumento() != ""){
                predicates.add(criteriaBuilder.equal(root.get("nombre"), propietarioFiltro.getNumeroDocumento()));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
