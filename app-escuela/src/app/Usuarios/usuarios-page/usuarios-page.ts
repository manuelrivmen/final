import { Component, inject, OnInit, signal } from '@angular/core';
import { AlumnosApi } from '../../Servicios/alumnos-api';
import { CarrerasApi } from '../../Servicios/carreras-api';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Carrera } from '../../Modelos/carrera';
import { Alumno } from '../../Modelos/alumno';
import { HttpErrorResponse } from '@angular/common/http';
import { mensajeError } from '../../Utils/errores';
import { createFind } from 'rxjs/internal/operators/find';
import { UsuariosApi } from '../../Servicios/usuarios-api';
import { Usuarios } from '../../Modelos/usuarios';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-usuarios-page',
  styleUrl: './usuarios-page.css',
  templateUrl: './usuarios-page.html',
})
export class UsuariosPage implements OnInit {
 
  private servicioUsuarios = inject(UsuariosApi);
  private fb = inject(NonNullableFormBuilder);

  usuarios = signal<Usuarios[]>([]);
  error = signal('');

  form = this.fb.group({
    id: [0],
    nombre: ['',[Validators.required, Validators.maxLength(100)]],
    usuario: ['',[Validators.required, Validators.maxLength(50)]],
    contrasena: ['',[Validators.required, Validators.maxLength(100)]]
  });
   ngOnInit(): void {
    this.servicioUsuarios.listar().subscribe({
      next: datos => {
        this.usuarios.set(datos)
        console.log(this.usuarios())
      },
      error: (e: HttpErrorResponse)=> this.error.set(mensajeError(e))
    });
    this.cargarUsuarios();
  }
  guardar() : void {
    if (this.form.invalid) 
      return;
      
    const datosUsuario = this.form.getRawValue();
    this.servicioUsuarios.crear(datosUsuario).subscribe({
      next: () => this.form.reset(),
      error: (e: HttpErrorResponse ) => this.error.set(mensajeError(e)),
      complete: () => this.cargarUsuarios()
    });
  }

  cargarUsuarios(): void{
    this.servicioUsuarios.listar().subscribe({
      next: datos =>{
        this.usuarios.set(datos);
        this.error.set('');
      },
      error: (e: HttpErrorResponse ) => this.error.set(mensajeError(e))
    })
  }

  eliminar(id: number){
    this.servicioUsuarios.eliminar(id).subscribe({
      next: () => this.cargarUsuarios(),
      error: (e: HttpErrorResponse ) => this.error.set(mensajeError(e))
    })
  }
  
}



