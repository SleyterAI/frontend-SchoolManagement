import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IStudentService } from './student.service.interface';
import { StudentRequest } from '../models/student-request.model';
import { StudentResponse } from '../models/student-response.model';

@Injectable({
  providedIn: 'root'
})

export class StudentService implements IStudentService {

  private readonly API = 'http://localhost:8080/api/students';

  // inject() es la forma recomendada en Angular 20 para servicios HTTP
  private readonly http = inject(HttpClient);

  getAll(): Observable<StudentResponse[]> {
    return this.http.get<StudentResponse[]>(this.API);
  }

  getById(id: number): Observable<StudentResponse> {
    return this.http.get<StudentResponse>(`${this.API}/${id}`);
  }

  create(student: StudentRequest): Observable<StudentResponse> {
    return this.http.post<StudentResponse>(this.API, student);
  }

  update(id: number, student: StudentRequest): Observable<StudentResponse> {
    return this.http.put<StudentResponse>(`${this.API}/${id}`, student);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
