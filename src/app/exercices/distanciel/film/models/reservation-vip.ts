import { reduction20 } from './reduction';
import { Reservation } from './reservation';

export class ReservationVip extends Reservation {
  override CalculerTotal(): number {
    return reduction20(super.CalculerTotal());
  }
}