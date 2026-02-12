import { Component } from '@angular/core';

// DI
import { inject } from '@angular/core';
import { Studentservice } from '../services/studentservice';

@Component({
  selector: 'app-list-student',
  imports: [],
  templateUrl: './list-student.html',
  styleUrl: './list-student.css',
})
export class ListStudent {
    protected studentService = inject(Studentservice);
}
