import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab3',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {
  user = {
    nome: 'Maria Eduarda Araujo de Carvalho',
    matricula: '24104930',
    turma: 'ADS0301N',
    unidade: 'Campo Grande - RJ',
    horario: 'Noite',
    foto: 'assets/foto.jpg'
  };
}


