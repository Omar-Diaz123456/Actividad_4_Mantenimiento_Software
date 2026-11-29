package com.example.backendVeterinaria.Controladores;

import com.example.backendVeterinaria.Servicios.PdfService;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pdf")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ControladorPdf {

    private final PdfService servicioPdf;

    public ControladorPdf(PdfService servicioPdf) {
        this.servicioPdf = servicioPdf;
    }

    @GetMapping("/carnet-vacunas/{idMascota}")
    public ResponseEntity<byte[]> generarCarnet(@PathVariable Integer idMascota) {
        try {
            byte[] pdfBytes = servicioPdf.generarPdfCarnetVacunas(idMascota);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDisposition(ContentDisposition.inline().filename("carnet-vacunas-" + idMascota + ".pdf").build());

            return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}