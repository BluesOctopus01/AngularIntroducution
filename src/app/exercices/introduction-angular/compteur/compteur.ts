import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-compteur',
  styleUrl: './compteur.css',
  templateUrl: './compteur.html',
})
export class Compteur {
  compteur : number = 0 

  AddOne(){
    this.compteur++;
  }
  SubOne(){
    this.compteur--;
  }
  
}
