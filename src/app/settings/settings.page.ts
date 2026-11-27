import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalController, Platform } from '@ionic/angular';
import {
  IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
  IonList, IonItemGroup, IonItemDivider, IonLabel, IonRadioGroup, IonItem,
  IonRadio, IonIcon, IonToggle, IonRange, IonNote, IonRippleEffect
} from '@ionic/angular/standalone';
import { SettingsService, DifficultyOption } from '../services/settings.service';
import { ScoresService } from '../services/scores.service';
import { AppInfoService } from '../services/app-info.service';
import { HighScoresComponent } from '../components/high-scores/high-scores.component';
import { VersionModalComponent } from '../components/version/version-modal.component';
import { ScoreEntry } from '../services/storage.service';
import { Subject } from 'rxjs';
import { ThemeService, ThemeOption } from '../services/theme.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent,
    IonList, IonItemGroup, IonItemDivider, IonLabel, IonRadioGroup, IonItem,
    IonRadio, IonIcon, IonToggle, IonRange, IonNote, IonRippleEffect
  ],
})
export class SettingsPage implements OnInit, OnDestroy {
  options: ThemeOption[] = this.themeService.getThemeOptions();
  private destroy$ = new Subject<void>();

  difficultyIndex = 1; // 0=Easy, 1=Normal, 2=Hard
  difficultyLabel = 'Normal';

  public appVersion = '';
  public buildCode = '';

  private difficultyMap: DifficultyOption[] = [
    { key: 'easy', label: 'Easy', dropMs: 900 },
    { key: 'normal', label: 'Normal', dropMs: 650 },
    { key: 'hard', label: 'Hard', dropMs: 450 },
  ];

  constructor(
    private settings: SettingsService,
    private scoresService: ScoresService,
    private modalCtrl: ModalController,
    private appInfo: AppInfoService,
    private platform: Platform,
    public themeService: ThemeService
  ) {}

  async ngOnInit() {
    this.options = this.themeService.getThemeOptions();

    // load persisted values
    const storedDiff = await this.settings.getDifficulty();
    const idx = this.difficultyMap.findIndex((d) => d.key === storedDiff.key);
    this.difficultyIndex = idx >= 0 ? idx : 1;
    this.difficultyLabel = this.difficultyMap[this.difficultyIndex].label;

    // version from service (reads environment or package metadata)
    this.appVersion = this.appInfo.getVersion();
    this.buildCode = this.appInfo.getBuildCode();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onThemeChange(ev: CustomEvent) {
    const id = ev.detail?.value as ThemeOption['id'];
    if (id) this.themeService.setTheme(id);
  }

  selectTheme(id: ThemeOption['id']) {
    this.themeService.setTheme(id);
  }

  onDifficultyChange(idx: number) {
    this.difficultyIndex = idx;
    const opt = this.difficultyMap[idx] ?? this.difficultyMap[1];
    this.difficultyLabel = opt.label;
    this.settings.setDifficulty(opt);
  }

  async openHighScores() {
    const scores: ScoreEntry[] = await this.scoresService.getHighScores();
    const modal = await this.modalCtrl.create({
      component: HighScoresComponent,
      canDismiss: true,
      breakpoints: [0, 0.6, 0.95],
      initialBreakpoint: this.platform.is('mobile') ? 0.95 : 0.6,
      handle: true,
      componentProps: {
        scores,
      },
    });
    await modal.present();
  }

  async openVersionModal() {
    const modal = await this.modalCtrl.create({
      component: VersionModalComponent,
      canDismiss: true,
      breakpoints: [0, 0.6, 0.85],
      initialBreakpoint: this.platform.is('mobile') ? 0.85 : 0.6,
      handle: true,
      componentProps: {
        version: this.appVersion,
        build: this.buildCode,
      },
    });
    await modal.present();
  }
}
