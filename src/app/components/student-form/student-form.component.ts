import { Component, input, output, effect } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { StudentRequest } from '../../models/student-request.model';
import { StudentResponse } from '../../models/student-response.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent {
  studentToEdit = input<StudentResponse | null>(null);
  formSubmit = output<StudentRequest>();
  cancelEdit = output<void>();

  private fb = new FormBuilder();

  form = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName:  ['', [Validators.required]],
    email:     ['', [Validators.required, Validators.email]],
    age:       [0,  [Validators.required, Validators.min(5), Validators.max(100)]],
    grade:     ['', [Validators.required]]
  });

  constructor() {
    effect(() => {
      const student = this.studentToEdit();
      this.form.patchValue(student ?? { age: 0 });
    });
  }

  get isEditMode(): boolean {
    return !!this.studentToEdit();
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.formSubmit.emit(this.form.value as StudentRequest);
      this.form.reset({ age: 0 });
    }
  }

  onCancel(): void {
    this.form.reset({ age: 0 });
    this.cancelEdit.emit();
  }
}
