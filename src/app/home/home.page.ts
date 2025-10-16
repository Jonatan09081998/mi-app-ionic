import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonButtons,
  IonIcon,
  IonLabel,
  IonMenuButton,
  IonButton
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { star, play, share } from 'ionicons/icons';

addIcons({ star, play, share });

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonButtons,
    IonButton,
    IonIcon,
    IonLabel,
    IonMenuButton
  ],
})
export class HomePage {
  constructor() {}
}
