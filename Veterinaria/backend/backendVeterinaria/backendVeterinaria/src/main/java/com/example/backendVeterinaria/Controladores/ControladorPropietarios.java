package com.example.backendVeterinaria.Controladores;

import com.example.backendVeterinaria.Entidades.Propietarios;
import com.example.backendVeterinaria.Servicios.ServicioPropietario;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;

@RestController
@CrossOrigin(origins = "*", maxAge = 3600)
public class ControladorPropietarios {
    private ServicioPropietario servicioPropietario;

    public ControladorPropietarios(ServicioPropietario servicioPropietario) {
        this.servicioPropietario = servicioPropietario;
    }

    @GetMapping("/ListarPropietarios/{Pagina}/{Size}")
    public Page<Propietarios> ListarPropietarios(@RequestBody Propietarios PropietarioFiltro, @PathVariable("Pagina")Integer Pagina, @PathVariable("Size")Integer Size){
        return servicioPropietario.ListarPropietarios(PropietarioFiltro, Pagina, Size);
    }

    @PostMapping("/InsertarPropietarios")
    public String InsertarPropietarios(@RequestBody ArrayList<Propietarios> ListarPropietarios){
        return servicioPropietario.InsertarPropietarios(ListarPropietarios);
    }

    @PutMapping("/ModificarPropietario")
    public String ModificarPropietario(@RequestBody Propietarios pro){
        return servicioPropietario.ModificarPropietario(pro);
    }
}
