interface IPersonnage {
  nom: string;
  classe: Enumclasse;
  niveau: number;
  pv: number;
  force: number;
}
export enum Enumclasse {
  Guerrier = 'Guerrier',
  Mage = 'Mage',
  Archer = 'Archer',
  None = '',
}

export class Personnage implements IPersonnage {
  constructor(
    public nom: string,
    public classe: Enumclasse,
    public niveau: number,
    public pv: number,
    public force: number,
  ) {}
  DeterminerStatClass(): void {
    switch (this.classe) {
      case Enumclasse.Guerrier:
        this.pv = 10 + Math.floor(this.niveau / 3);
        this.force = 5 + Math.floor(this.niveau / 10);
        break;
      case Enumclasse.Mage:
        this.pv = 5 + Math.floor(this.niveau / 10);
        this.force = 10 + Math.floor(this.niveau / 3);
        break;
      case Enumclasse.Archer:
        this.pv = 5 + Math.floor(this.niveau / 5);
        this.force = 5 + Math.floor(this.niveau / 5);
        break;
    }
  }
  CalculerPuissance(): number {
    return (this.niveau * (this.force * this.pv)) / 2;
  }
}
