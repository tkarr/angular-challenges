import { Injectable, signal } from '@angular/core';
import { Student } from '../model/student.model';
import { CardStore } from './card.store';

@Injectable({
  providedIn: 'root',
})
export class StudentStore implements CardStore {
  public students = signal<Student[]>([]);

  addAll(students: Student[]) {
    this.students.set(students);
  }

  addOne(student: Student) {
    this.students.set([...this.students(), student]);
  }

  deleteOne(id: number) {
    this.students.set(this.students().filter((s) => s.id !== id));
  }
}
