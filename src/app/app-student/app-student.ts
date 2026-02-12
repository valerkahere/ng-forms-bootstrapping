import { Component } from '@angular/core';
import { inject } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Studentservice } from '../services/studentservice';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './app-student.html',
  styleUrl: './app-student.css',
})
export class AppStudent {
    protected firstName: string = '';
    protected lastName: string = '';

    protected studentService = inject(Studentservice);

    protected add() {
        this.studentService.addStudent(this.firstName, this.lastName);

        this.firstName = '';
        this.lastName = '';
    }
}
