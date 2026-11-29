package com.example.backendVeterinaria.Controladores;

import com.example.backendVeterinaria.Entidades.HistoriaClinica;
import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Veterinario;
import com.example.backendVeterinaria.Servicios.ServicioHistoriaClinica;
import com.example.backendVeterinaria.Servicios.ServicioMascotas;
import com.example.backendVeterinaria.Servicios.ServicioVeterinario;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;

@RestController
@CrossOrigin(origins = "*", maxAge = 3600)
public class ControladorHistoriaClinica {
    private ServicioHistoriaClinica servicioHistoriaClinica;
    private ServicioMascotas servicioMascotas;
    private ServicioVeterinario servicioVeterinario;

    public ControladorHistoriaClinica(ServicioHistoriaClinica servicioHistoriaClinica, ServicioMascotas servicioMascotas, ServicioVeterinario servicioVeterinario) {
        this.servicioHistoriaClinica = servicioHistoriaClinica;
        this.servicioMascotas = servicioMascotas;
        this.servicioVeterinario = servicioVeterinario;
    }

    @PostMapping("/InsertarHistoriaClinica/{CodigoMascota}/{CodigoVeterinario}")
    public String IngresarHistoriaClinica(@RequestBody ArrayList<HistoriaClinica> ListadoRegistros, @PathVariable("CodigoMascota")Integer CodigoMascota, @PathVariable("CodigoVeterinario")Integer CodigoVeterinario){
        Mascotas mascota = new Mascotas();
        mascota.setIdMascota(CodigoMascota);
        mascota = servicioMascotas.ObtenerMascota(mascota);

        Veterinario veterinario = new Veterinario();
        veterinario.setIdVeterinario(CodigoVeterinario);
        veterinario = servicioVeterinario.ObtenerVeterinario(veterinario);

        return servicioHistoriaClinica.InsertarHistoria(ListadoRegistros, mascota, veterinario);
    }
}
