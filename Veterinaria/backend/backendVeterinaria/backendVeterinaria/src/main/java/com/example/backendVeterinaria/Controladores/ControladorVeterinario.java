package com.example.backendVeterinaria.Controladores;

import com.example.backendVeterinaria.Entidades.Propietarios;
import com.example.backendVeterinaria.Entidades.Veterinario;
import com.example.backendVeterinaria.Servicios.ServicioPropietario;
import com.example.backendVeterinaria.Servicios.ServicioVeterinario;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;

@RestController
@CrossOrigin(origins = "*", maxAge = 3600)
public class ControladorVeterinario {
    private ServicioVeterinario servicioVeterinario;

    public ControladorVeterinario(ServicioVeterinario servicioVeterinario) {
        this.servicioVeterinario = servicioVeterinario;
    }

    @GetMapping("/ListarVeterinario/{Pagina}/{Size}")
    public Page<Veterinario> ListarVeterinario(@RequestBody Veterinario VeterinarioFiltro, @PathVariable("Pagina")Integer Pagina, @PathVariable("Size")Integer Size){
        return servicioVeterinario.ListarVeterinarios(VeterinarioFiltro, Pagina, Size);
    }

    @PostMapping("/InsertarVeterinario")
    public String InsertarVeterinarios(@RequestBody ArrayList<Veterinario> ListadoVeterinario){
        return servicioVeterinario.InsertarVeterinario(ListadoVeterinario);
    }
}
