import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Studentservice {
  private _students = signal<{id:number, firstname:string, lastname:string, note:string}[]>([
    {
        id:1,
        firstname:"walter",
        lastname:"mitty",
        note:"bruh"
    }
  ]);

  public students = this._students.asReadonly();

  addStudent(firstName: string, lastName: string) {
    const newStudent = {
        id:this._students().length + 1,
        firstname:firstName,
        lastname:lastName,
        note:""
    }

    this._students.update(students => [...students, newStudent]);
  }

  getStudents() {
    return this.students;
  }

  saveNote(studentId: number, newNote: string) {
    this._students.update(allStudents =>
        allStudents.map(student =>
            student.id === studentId
            ? {...student, note: newNote}
            : student
        )
    )
  }
}
