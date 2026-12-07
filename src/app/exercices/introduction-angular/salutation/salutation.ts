import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-salutation',
  styleUrl: './salutation.css',
  templateUrl: './salutation.html',
})
export class Salutation {
  nom : string = ""
  clear(){
    this.nom = ""
  }
}
