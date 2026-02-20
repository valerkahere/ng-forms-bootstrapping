import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-note',
  imports: [FormsModule],
  templateUrl: './add-note.html',
  styleUrl: './add-note.css',
})
export class AddNote {
// addnotevisisble decides when the button is visible
    AddNoteVisible = signal<boolean>(false);

    // student number as input FROM list-student
    studentNumber = input<number>(0);

    // newNote as output TO list-student c
    newNote = output<string>();

    // currentNote wil be the note itself
    protected currentNote:string = "";

    // submit will emit the value to the calling component?
    protected submit() {
        this.newNote.emit(this.currentNote);
        this.AddNoteVisible.set(false);
    }

    protected update() {
        this.AddNoteVisible.set(true);
    }
}
