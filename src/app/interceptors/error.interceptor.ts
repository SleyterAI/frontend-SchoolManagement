import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

// Desde Angular 15+ los interceptors pueden ser funciones puras
// Angular 20 ya no soporta bien el estilo de clase + NgModule, así que usamos esto
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Error desconocido';
      if (error.status === 404) message = 'Alumno no encontrado';
      if (error.status === 400) message = 'Datos inválidos';
      if (error.status === 0)   message = 'No se puede conectar al servidor';
      console.error(message, error);
      return throwError(() => new Error(message));
    })
  );
};
