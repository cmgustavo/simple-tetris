import { Component, Input } from '@angular/core';
import { ModalController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-version-modal',
  templateUrl: './version-modal.component.html',
  styleUrls: ['./version-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class VersionModalComponent {
  @Input() version: string = '2.0.5';
  @Input() build: string = '0';

  constructor(private modalCtrl: ModalController) {}

  close() {
    this.modalCtrl.dismiss();
  }
}
