import { Observable } from 'rxjs';
import { StudentRequest } from '../models/student-request.model';
import { StudentResponse } from '../models/student-response.model';

export interface IStudentService {
  getAll(): Observable<StudentResponse[]>;
  getById(id: number): Observable<StudentResponse>;
  create(student: StudentRequest): Observable<StudentResponse>;
  update(id: number, student: StudentRequest): Observable<StudentResponse>;
  delete(id: number): Observable<void>;
}
