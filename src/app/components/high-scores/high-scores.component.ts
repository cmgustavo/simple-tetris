import { Component, Input } from '@angular/core';
import { AlertController, ModalController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ScoreEntry } from 'src/app/services/storage.service';
import { ScoresService } from 'src/app/services/scores.service';

@Component({
  selector: 'app-high-scores',
  templateUrl: './high-scores.component.html',
  styleUrls: ['./high-scores.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class HighScoresComponent {
  @Input() scores: ScoreEntry[] = [];

  constructor(
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private scoresService: ScoresService
  ) {}

  close() {
    this.modalCtrl.dismiss();
  }

  async confirmClearScores() {
    const alert = await this.alertCtrl.create({
      header: 'Clear High Scores',
      message: 'This will permanently delete all stored high scores on this device.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: async () => {
            await this.scoresService.clearScores();
            this.scores = [];
          },
        },
      ],
    });
    await alert.present();
  }
}
