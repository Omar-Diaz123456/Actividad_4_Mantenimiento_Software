import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { SesionService } from '../../services/sesion';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, Navbar],
  templateUrl: './inicio.html',
})
export class Inicio {
  constructor(public sesion: SesionService) {}
}