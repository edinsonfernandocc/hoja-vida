import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Contacto } from './component/contacto/contacto';
import { Educacion } from './component/educacion/educacion';
import { Header } from './component/header/header';
import { Perfil } from './component/perfil/perfil';
@Component({
  selector: 'app-root',
  imports: [
    Contacto,
    Educacion,
    Header,
    Perfil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hoja-vida');
}
