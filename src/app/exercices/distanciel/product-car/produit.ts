interface IProduit {
  readonly nom: string;
  readonly description: string;
  readonly urlImage: string;
  readonly prix: number;
  readonly stock: number;
}
export class Produit implements IProduit {
  constructor(
    public readonly nom: string,
    private _prix: number,
    private _stock: number,
    public readonly description: string,
    public readonly urlImage: string,
  ) {}

  get prix(): number {
    return this._prix;
  }

  get stock(): number {
    return this._stock;
  }
  RetirerStock(quantite: number): void {
    if (quantite > 0 && quantite <= this._stock) {
      this._stock -= quantite;
    }

    console.log(this._stock);
  }
  RajouterStock(quantite: number): void {
    this._stock += quantite;
  }
}
