import { Component } from '@angular/core';
import { IonicPage, NavController } from 'ionic-angular';

@IonicPage()
@Component({
  selector: 'page-about',
  templateUrl: 'about.html'
})
export class AboutPage {
  jogos: any[] = [];

  constructor(public navCtrl: NavController) {
    this.carregarJogos();
  }

  carregarJogos() {
    this.jogos = [
      { adversario: 'Grêmio',        local: 'Neo Química Arena',    data: '02/11/2025', hora: '16:00', competicao: 'Campeonato Brasileiro' },
      { adversario: 'Red Bull Bragantino', local: 'Estádio Nabi Abi Chedid', data: '05/11/2025', hora: '19:00', competicao: 'Campeonato Brasileiro' },
      { adversario: 'Ceará',         local: 'Neo Química Arena',    data: '09/11/2025', hora: '16:00', competicao: 'Campeonato Brasileiro' },
      { adversario: 'São Paulo',     local: 'Neo Química Arena',    data: '19/11/2025', hora: '—',   competicao: 'Campeonato Brasileiro' },
      { adversario: 'Cruzeiro',      local: 'Mineirão',            data: '23/11/2025', hora: '—',   competicao: 'Campeonato Brasileiro' },
      { adversario: 'Botafogo',      local: 'Neo Química Arena',    data: '30/11/2025', hora: '—',   competicao: 'Campeonato Brasileiro' },
      { adversario: 'Fortaleza',     local: 'Castelão',            data: '03/12/2025', hora: '—',   competicao: 'Campeonato Brasileiro' },
      { adversario: 'Juventude',     local: 'Neo Química Arena',    data: '07/12/2025', hora: '—',   competicao: 'Campeonato Brasileiro' }
    ];
  }
}
