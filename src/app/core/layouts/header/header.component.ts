import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AvatarModule } from 'primeng/avatar'
import { MenuModule } from 'primeng/menu'
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  imports: [CommonModule, AvatarModule, MenuModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  //private authService = inject(AuthService);

  userName = 'Admin';
  userRole = 'Administrador';
  userAvatar = 'assets/images/avatar-default.png';

  menuItems: MenuItem[] = [
    {
      label: 'Mi Perfil',
      icon: 'pi pi-user',
      command: () => this.goToProfile()
    },
    {
      label: 'Configuración',
      icon: 'pi pi-cog',
      command: () => this.goToSettings()
    },
    {
      separator: true
    },
    /*{
      label: 'Cerrar Sesión',
      icon: 'pi pi-sign-out',
      command: () => this.logout()
    }*/
  ];

  goToProfile() {
    // Navegar a perfil
  }

  goToSettings() {
    // Navegar a configuración
  }

  /*logout() {
    this.authService.logout();
  }*/

 }
