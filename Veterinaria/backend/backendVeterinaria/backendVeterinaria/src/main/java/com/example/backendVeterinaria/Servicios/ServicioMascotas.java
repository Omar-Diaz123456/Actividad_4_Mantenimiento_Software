package com.example.backendVeterinaria.Servicios;

import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Propietarios;
import com.example.backendVeterinaria.Repositorios.RepositorioMascotas;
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
public class ServicioMascotas {
    private RepositorioMascotas repositorioMascotas;

    public ServicioMascotas(RepositorioMascotas repositorioMascotas) {
        this.repositorioMascotas = repositorioMascotas;
    }

    public Mascotas ObtenerMascota(Mascotas mascota){
        return repositorioMascotas.findByidMascota(mascota.getIdMascota());
    }

    public String InsertarMascotas(ArrayList<Mascotas> ListatoMascotas, Propietarios Propietario){
        String mensaje;
        try {
            if (ListatoMascotas.size() > 0){
                for (Mascotas mascota : ListatoMascotas){

                    mascota.setPropietarios(Propietario);

                    repositorioMascotas.save(mascota);
                }
                mensaje = "MASCOTAS GUARDADOS CON EXITO";
            }else {
                mensaje  = "NO SE RECIBIO NINGUN PROPIETARIO";
            }
            return mensaje;
        }catch (Exception e){
            mensaje  = "OCURRIO UN ERROR INSERTANDO PROPIETARIOS";

            return mensaje;
        }
    }

    public Page<Mascotas> ListarMascotas(Mascotas mascotaFiltro, int pagina, int tamañoPagina) {
        //Pageable pageable = PageRequest.of(pagina, tamañoPagina, Sort.by("nomcompleto").ascending());
        Pageable pageable = PageRequest.of(pagina, tamañoPagina, Sort.by("idMascota").ascending());
        return repositorioMascotas.findAll(byFiltro(mascotaFiltro), pageable);
    }

    public static Specification<Mascotas> byFiltro(Mascotas MascotaFiltro){
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (MascotaFiltro.getNombre() != null && MascotaFiltro.getNombre() != ""){
                predicates.add(criteriaBuilder.equal(root.get("nombre"), MascotaFiltro.getNombre()));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
