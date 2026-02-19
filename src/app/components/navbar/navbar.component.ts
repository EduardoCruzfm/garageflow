import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  tipoUsuarioPefil: string = '';

  userLoggedIn: boolean = false;      
  userEmail: string | null = null; 
  usuarioActual: any | null = "";

  constructor(private router: Router) {
    // Suscribirse a los cambios de estado de autenticación
   
    
  }
  
  async ngOnInit(): Promise<void> {
  }
  
  async cargarUsuarioActual() {
  
  }

  home() { 
  }

  misturnos() {

    if (this.tipoUsuarioPefil == 'pacientes') {
      this.router.navigate(['/mis-turnos']); // paciente
    }
    else if (this.tipoUsuarioPefil == 'especialistas') {
      this.router.navigate(['/mis-turnos-especilista']); // para el especialista crear******
    }
  }

  clients() {
  }

  vehicles() {
  }

  orders() {
  }

  miPerfil(usuario: any) {
  }

  scrollToSection(sectionId: string) {
    this.router.navigate([], { fragment: sectionId }).then(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  register() {
    this.router.navigate(['/registro']); 
  }
  
  startSession() {
    this.router.navigate(['/login']); 
  }
  
  closeSession() {
  }
}
