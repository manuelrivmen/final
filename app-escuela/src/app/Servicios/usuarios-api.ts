import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Usuarios } from '../Modelos/usuarios';


@Service()
export class UsuariosApi {
    private http = inject(HttpClient);
    private url = `${environment.apiURL}/Usuarios`;

    listar() : Observable<Usuarios[]>{
        return this.http.get<Usuarios[]>(this.url);
    }

    crear(usuario : Usuarios) : Observable<Usuarios>{
        return this.http.post<Usuarios>(this.url, usuario);
    }

    actualizar(id: number, usuario : Usuarios) : Observable<void>{
        return this.http.put<void>(`${this.url}?id=${id}`, usuario);
    }

    eliminar(id : number) : Observable<void>{
        return this.http.delete<void>(`${this.url}?id=${id}`);
    }

}
