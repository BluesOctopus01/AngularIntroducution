import { Component } from '@angular/core';
interface Utilisateur{
  nom : string;
  age : number;
  email : string;
}
@Component({
  imports: [],
  selector: 'app-profil',
  styleUrl: './profil.css',
  templateUrl: './profil.html',
})
export class Profil {


u1 : Utilisateur = {
  nom : "Marie",
  age : 17,
  email : "marie@outlook.be"
}
estMineur(){
  console.log("Mineur ?",this.u1.age <18)
  return this.u1.age <18
}
}