package com.example.backendVeterinaria.Controladores;

import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Propietarios;
import com.example.backendVeterinaria.Servicios.ServicioMascotas;
import com.example.backendVeterinaria.Servicios.ServicioPropietario;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;

@RestController
@CrossOrigin(origins = "*", maxAge = 3600)
public class ControladorMascota {
    private ServicioMascotas servicioMascotas;


    public ControladorMascota(ServicioMascotas servicioMascotas) {
        this.servicioMascotas = servicioMascotas;
    }

    @GetMapping("/ListarMascotas/{Pagina}/{Size}")
    public Page<Mascotas> ListarMascotas(@RequestBody Mascotas MascotaFiltro, @PathVariable("Pagina")Integer Pagina, @PathVariable("Size")Integer Size){
        return servicioMascotas.ListarMascotas(MascotaFiltro, Pagina, Size);
    }
}
