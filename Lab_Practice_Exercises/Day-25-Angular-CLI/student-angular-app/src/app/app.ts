import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Header } from './header/header';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, MatButtonModule, MatSidenavModule, MatToolbarModule, Header, Footer],
  template: `
    <mat-toolbar><button mat-button (click)="nav.toggle()">Menu</button> Student Portal</mat-toolbar>
    <mat-sidenav-container style="min-height:80vh">
      <mat-sidenav #nav mode="side" opened style="width:180px">
        <a mat-button routerLink="/home">Home</a><br />
        <a mat-button routerLink="/students">Students</a><br />
        <a mat-button routerLink="/add-student">Add Student</a><br />
        <a mat-button routerLink="/dashboard">Dashboard</a>
      </mat-sidenav>
      <mat-sidenav-content style="padding:16px">
        <app-header />
        <router-outlet />
        <app-footer />
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
})
export class App {}
