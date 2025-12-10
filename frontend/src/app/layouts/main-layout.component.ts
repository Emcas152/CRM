import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../core/material.module';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, MaterialModule],
  template: `
  <mat-sidenav-container class="sidenav-container">
    <mat-sidenav #drawer class="sidenav" mode="side" opened>
      <mat-nav-list>
        <a mat-list-item routerLink="/dashboard">Dashboard</a>
        <a mat-list-item routerLink="/patients">Pacientes</a>
        <a mat-list-item routerLink="/appointments">Citas</a>
        <a mat-list-item routerLink="/products">Productos</a>
        <a mat-list-item routerLink="/documents">Documentos</a>
      </mat-nav-list>
    </mat-sidenav>

    <mat-sidenav-content>
      <mat-toolbar color="primary">
        <button mat-icon-button (click)="drawer.toggle()" class="menu-button">
          <mat-icon>menu</mat-icon>
        </button>
        <span class="toolbar-title">CRM Spa Médico</span>
        <span class="spacer"></span>
        <button mat-button>Perfil</button>
      </mat-toolbar>

      <div class="content">
        <router-outlet></router-outlet>
      </div>
    </mat-sidenav-content>
  </mat-sidenav-container>
  `,
  styles: [
    `.sidenav-container { height: 100vh; }
     .sidenav { width: 220px }
     .menu-button { margin-right: 12px }
     .toolbar-title { font-weight: 600 }
     .spacer { flex: 1 1 auto }
     .content { padding: 16px }
    `
  ]
})
export class MainLayoutComponent {}
