import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { LoginComponent } from './components/layout/login/login.component';
import { PrincipalComponent } from './components/layout/principal/principal.component';
import { UsuariolistComponent } from './components/usuarios/usuariolist/usuariolist.component';
import { UsuariosdetailsComponent } from './components/usuarios/usuariosdetails/usuariosdetails.component';

export const routes: Routes = [
  {path: "", redirectTo: "login", pathMatch: "full"},
  {path: "login", component: LoginComponent},
  {path: "admin", component:PrincipalComponent, children: [
    {path: "usuarios", component: UsuariolistComponent},
    {path: "usuarios/new", component: UsuariosdetailsComponent},
    {path: "usuarios/edit/:id", component: UsuariosdetailsComponent},
  ]}
];
