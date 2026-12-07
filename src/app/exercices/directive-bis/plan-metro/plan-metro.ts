import { Component, OnInit } from '@angular/core';
interface Station {
  id: number;
  nom: string;
}

interface Ligne {
  id: number;
  nom: string;
  stations: Station[];
}
@Component({
  imports: [],
  selector: 'app-plan-metro',
  styleUrl: './plan-metro.css',
  templateUrl: './plan-metro.html',
})
export class PlanMetro implements OnInit {
  lignes: Ligne[] = [];
  ligneSelectionnee: Ligne | null = null;
  ngOnInit(): void {
    this.lignes = [
      {
        id: 1,
        nom: 'Ligne A',
        stations: [
          { id: 1, nom: 'Gare Centrale' },
          { id: 2, nom: 'Grand-Place' },
          { id: 3, nom: 'Université' },
        ],
      },
      {
        id: 2,
        nom: 'Ligne B',
        stations: [
          { id: 4, nom: 'Aéroport' },
          { id: 5, nom: 'Parc' },
          { id: 6, nom: 'Hôpital' },
        ],
      },
    ];

    this.ligneSelectionnee = this.lignes[0];
  }

  selectionnerLigne(ligne: Ligne): void {
    this.ligneSelectionnee = ligne;
  }
}
