import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';

interface Contacto {
  nombre: string;
  email: string;
  contrasena: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data: Contacto;
}

interface ApiResponseList {
  success: boolean;
  message: string;
  data: Contacto[];
}

@Injectable({
  providedIn: 'root',
})
export class ContactoServicio {
  private url = "http://localhost:3000/api/users";
  private usersCache$: Observable<Contacto[]> | null = null;

  constructor(private http: HttpClient) {}

  getUsers(): Observable<Contacto[]> {
    if (!this.usersCache$) {
      this.usersCache$ = this.http.get<ApiResponseList>(this.url).pipe(
        map(response => {
          if (!response.success) {
            throw new Error(response.message || 'Error en la respuesta del servidor');
          }
          return response.data;
        }),
        shareReplay(1)
      );
    }
    return this.usersCache$;
  }

  getUsuarios(): Observable<Contacto[]> {
    return this.http.get<ApiResponse>(`${this.url}/1`).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.message || 'Error en la respuesta del servidor');
        }
        return [response.data];
      })
    );
  }
}

