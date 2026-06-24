import { Component, input, output } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { StudentResponse } from '../../models/student-response.model';

@Component({
  selector: 'app-student-table',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './student-table.component.html'
})
export class StudentTableComponent {
  students = input<StudentResponse[]>([]);
  selectStudent = output<StudentResponse>();
  deleteStudent = output<number>();

  columns = ['id', 'firstName', 'lastName', 'email', 'age', 'grade', 'actions'];

  onSelect(student: StudentResponse): void {
    this.selectStudent.emit(student);
  }

  onDelete(id: number, event: Event): void {
    event.stopPropagation();
    this.deleteStudent.emit(id);
  }
}
