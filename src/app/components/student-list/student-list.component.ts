import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { StudentFormComponent } from '../student-form/student-form.component';
import { StudentTableComponent } from '../student-table/student-table.component';
import { StudentResponse } from '../../models/student-response.model';
import { StudentRequest } from '../../models/student-request.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [StudentFormComponent, StudentTableComponent],
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {

  private studentService = inject(StudentService);

  // signal(): estado reactivo, reemplaza a las propiedades normales
  students = signal<StudentResponse[]>([]);
  selectedStudent = signal<StudentResponse | null>(null);
  errorMessage = signal<string | null>(null);

  // computed(): valor derivado, se recalcula solo cuando cambian sus dependencias
  totalStudents = computed(() => this.students().length);

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe({
      next: (data) => this.students.set(data),
      error: () => this.errorMessage.set('No se pudo cargar la lista de alumnos')
    });
  }

  onFormSubmit(request: StudentRequest): void {
    const current = this.selectedStudent();

    if (current) {
      this.studentService.update(current.id, request).subscribe({
        next: () => {
          this.loadStudents();
          this.selectedStudent.set(null);
        },
        error: () => this.errorMessage.set('No se pudo actualizar el alumno')
      });
    } else {
      this.studentService.create(request).subscribe({
        next: () => this.loadStudents(),
        error: () => this.errorMessage.set('No se pudo crear el alumno')
      });
    }
  }

  onSelectStudent(student: StudentResponse): void {
    this.selectedStudent.set(student);
  }

  onDeleteStudent(id: number): void {
    this.studentService.delete(id).subscribe({
      next: () => {
        this.loadStudents();
        if (this.selectedStudent()?.id === id) {
          this.selectedStudent.set(null);
        }
      },
      error: () => this.errorMessage.set('No se pudo eliminar el alumno')
    });
  }

  onCancelEdit(): void {
    this.selectedStudent.set(null);
  }
}
