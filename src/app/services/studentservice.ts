import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Studentservice {
  private _students = signal<{firstname: string, lastname: string}[]>([
    {firstname:"walter", lastname:"mitty"}
  ]);

  public students = this._students.asReadonly();

  addStudent(firstName: string, lastName: string) {
    const newStudent = {
        firstname:firstName,
        lastname:lastName
    }

    this._students.update(students => [...students, newStudent]);
  }

  getStudents() {
    return this.students;
  }
}
