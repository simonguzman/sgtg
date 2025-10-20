import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

interface MenuItemCustom extends MenuItem {
  routerLink?: string;
  isActive?: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule, MenuModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  menuItems: MenuItemCustom[] = [
    {
      label: 'Bandeja de entrada',
      routerLink: '/bandeja-entrada',
      icon: 'pi pi-check-circle'
    },
    {
      label: 'Usuarios',
      routerLink: '/usuarios',
      icon: 'pi pi-check-circle'
    },
    {
      label: 'Propuesta',
      routerLink: '/propuesta',
      icon: 'pi pi-check-circle'
    },
    {
      label: 'Anteproyecto',
      routerLink: '/anteproyecto',
      icon: 'pi pi-check-circle'
    },
    {
      label: 'Trabajo de grado',
      routerLink: '/trabajo-grado',
      icon: 'pi pi-check-circle'
    },
    {
      label: 'Estadísticas',
      routerLink: '/estadisticas',
      icon: 'pi pi-check-circle'
    }
  ];
 }
