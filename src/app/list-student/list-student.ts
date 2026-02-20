import { Component } from '@angular/core';

// DI
import { inject } from '@angular/core';
import { Studentservice } from '../services/studentservice';

import { AddNote } from '../add-note/add-note';

@Component({
  selector: 'app-list-student',
  imports: [AddNote],
  templateUrl: './list-student.html',
  styleUrl: './list-student.css',
})
export class ListStudent {
    protected studentService = inject(Studentservice);
    students = this.studentService.students;
    protected saveNote(id:number, note:string) {
        this.studentService.saveNote(id, note);
    }
}
