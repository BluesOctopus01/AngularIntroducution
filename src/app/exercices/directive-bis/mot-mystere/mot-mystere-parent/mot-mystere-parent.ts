import { Component } from '@angular/core';
import { MotMystereEnfant } from '../mot-mystere-enfant/mot-mystere-enfant';

@Component({
  imports: [MotMystereEnfant],
  selector: 'app-mot-mystere-parent',
  styleUrl: './mot-mystere-parent.css',
  templateUrl: './mot-mystere-parent.html',
})
export class MotMystereParent {
  motParent = 'pomme de terre';
  indiceParent = 'Quand il est frit, il devient belge.. Ou francais ?';
}
