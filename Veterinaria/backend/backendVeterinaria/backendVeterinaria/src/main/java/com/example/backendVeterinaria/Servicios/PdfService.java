package com.example.backendVeterinaria.Servicios;

import com.example.backendVeterinaria.Entidades.Mascotas;
import com.example.backendVeterinaria.Entidades.Veterinario;
import com.example.backendVeterinaria.Entidades.HistoriaClinica;
import com.example.backendVeterinaria.Repositorios.RepositorioHistoriaClinica;
import com.example.backendVeterinaria.Repositorios.RepositorioMascotas;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.pdf.*;

import org.springframework.stereotype.Service;

import java.awt.*;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;

@Service
public class PdfService {

    private final RepositorioMascotas repositorioMascotas;
    private final RepositorioHistoriaClinica repositorioHistoriaClinica;

    // VARIABLE BaseColor (no regenerar en cada celda)
    private static final Color COLOR_ENCABEZADO = new Color(22, 96, 170);

    public PdfService(RepositorioMascotas repositorioMascotas, RepositorioHistoriaClinica repositorioHistoriaClinica) {
        this.repositorioMascotas = repositorioMascotas;
        this.repositorioHistoriaClinica = repositorioHistoriaClinica;
    }

    public byte[] generarPdfCarnetVacunas(Integer idMascota) throws Exception {
        Mascotas mascota = repositorioMascotas.findById(idMascota)
                .orElseThrow(() -> new IllegalArgumentException("Mascota no encontrada: " + idMascota));

        List<HistoriaClinica> registros = repositorioHistoriaClinica.ListadoRegsitroMascota(idMascota);


        registros.sort(Comparator.comparing(HistoriaClinica::getFecha, Comparator.nullsLast(Comparator.naturalOrder())));

        ByteArrayOutputStream out = new ByteArrayOutputStream();

        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, out);

        document.open();

        // ===== Título =====
        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16, Color.BLACK);
        Paragraph title = new Paragraph("CARNET DE VACUNAS", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);
        document.add(Chunk.NEWLINE);

        // Datos de la mascota
        PdfPTable mascotaTable = new PdfPTable(2);
        mascotaTable.setWidthPercentage(100);

        mascotaTable.addCell(celdaHeader("ID Mascota"));
        mascotaTable.addCell(celdaValor(String.valueOf(mascota.getIdMascota())));

        mascotaTable.addCell(celdaHeader("Nombre"));
        mascotaTable.addCell(celdaValor(mascota.getNombre()));

        mascotaTable.addCell(celdaHeader("Raza"));
        mascotaTable.addCell(celdaValor(mascota.getRaza()));

        mascotaTable.addCell(celdaHeader("Edad"));
        mascotaTable.addCell(celdaValor(String.valueOf(mascota.getEdad())));

        mascotaTable.addCell(celdaHeader("Color"));
        mascotaTable.addCell(celdaValor(mascota.getColor()));

        mascotaTable.addCell(celdaHeader("Peso"));
        mascotaTable.addCell(celdaValor(String.valueOf(mascota.getPeso())));

        mascotaTable.addCell(celdaHeader("Género"));
        mascotaTable.addCell(celdaValor(mascota.getGenero()));

        mascotaTable.addCell(celdaHeader("Especie"));
        mascotaTable.addCell(celdaValor(mascota.getEspecie()));

        document.add(mascotaTable);
        document.add(Chunk.NEWLINE);
        document.add(Chunk.NEWLINE);

        // Subtítulo
        Paragraph subTitle = new Paragraph("Historial de vacunas", FontFactory.getFont(FontFactory.HELVETICA_BOLD, 13));
        document.add(subTitle);
        document.add(Chunk.NEWLINE);

        // Registros de vacunas
        PdfPTable vacunaTable = new PdfPTable(5);
        vacunaTable.setWidthPercentage(100);

        vacunaTable.addCell(celdaHeader("Fecha"));
        vacunaTable.addCell(celdaHeader("Vacuna"));
        vacunaTable.addCell(celdaHeader("Veterinario"));
        vacunaTable.addCell(celdaHeader("Observación"));

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd");

        if (registros == null || registros.isEmpty()) {
            PdfPCell cell = new PdfPCell(new Phrase("No hay registros de vacunas para esta mascota."));
            cell.setColspan(5);
            cell.setHorizontalAlignment(Element.ALIGN_CENTER);
            cell.setPadding(10);
            vacunaTable.addCell(cell);
        } else {
            for (HistoriaClinica rv : registros) {

                Veterinario vet = null;
                try {
                    vet = rv.getVeterinario();
                } catch (Exception ignored) {}

                vacunaTable.addCell(celdaValor(
                        rv.getFecha() != null ? rv.getFecha().format(fmt) : ""
                ));

                vacunaTable.addCell(celdaValor(rv.getObservacion()));

                vacunaTable.addCell(celdaValor(vet != null ? vet.getNombre() : ""));
                vacunaTable.addCell(celdaValor(rv.getObservacion()));
            }
        }

        document.add(vacunaTable);

        document.close();
        return out.toByteArray();
    }

    // ===== Helpers =====
    private PdfPCell celdaHeader(String texto) {
        Font font = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11, Color.WHITE);
        PdfPCell cell = new PdfPCell(new Phrase(texto, font));
        cell.setBackgroundColor(COLOR_ENCABEZADO);
        cell.setPadding(6);
        return cell;
    }

    private PdfPCell celdaValor(String texto) {
        Font font = FontFactory.getFont(FontFactory.HELVETICA, 10, Color.BLACK);
        PdfPCell cell = new PdfPCell(new Phrase(texto == null ? "" : texto, font));
        cell.setPadding(6);
        return cell;
    }
}
