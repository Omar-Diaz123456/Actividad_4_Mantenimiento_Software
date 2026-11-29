import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Propietarios {
    private UrlInsertarPropietario = "http://localhost:8080/InsertarPropietarios"

    constructor(private http: HttpClient) {}

    InsertarPropietario(datos: any) {
        return this.http.post(this.UrlInsertarPropietario, datos);
    }
}
