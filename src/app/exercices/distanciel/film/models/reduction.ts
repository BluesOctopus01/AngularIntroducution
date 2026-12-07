export type Reduction = (montant: number) => number;
export const reduction10: Reduction = (montant) => montant * 0.9;
export const reduction20: Reduction = (montant) => montant * 0.8;
export const reduction30: Reduction = (montant) => montant * 0.7;
