import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {
  noticias: any[] = [];

  constructor(public navCtrl: NavController) {
    this.carregarNoticias();
  }

  carregarNoticias() {
    this.noticias = [
      {
        titulo: 'Corinthians Soberano.',
        resumo: 'Corinthians vence todos os jogos contra o palmeiras no ano!',
        imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaHqrOy5RrACW6-WRitp0ftPkynwuL82oeKA&s'
      },
      {
        titulo: 'Novo Reforço Anunciado!',
        resumo: 'Palmeiras anuncia Ramon Ajuda Abel como reforço pro restante da temporada.',
        imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_yqbZyN6dXCgQbLO0oqBwp7Z0iAXoJsqbVQ&s'
      },
      {
        titulo: 'Torcida Faz a Festa!',
        resumo: 'Lula promete quitar todas as dividas do timão até 2026 com os impostos arrecadados pelo governo.',
        imagem: 'https://s2-oglobo.glbimg.com/jBZj8amW-3xlWjw86Sovqi2DgT4=/0x0:680x533/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2024/F/c/BWJMEjQYKDgoiVBrseGA/gskwrqdwgaadlz1.jpg'
      },
      {
        titulo: 'Chuteira Ergonômica!',
        resumo: 'Jogadores do São Paulo adotam um novo estilo de chuteira!',
        imagem: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhdmpSxWPu6YDBFPAIBil_qGHeulOg_QJdaIfCPRGrAnc2h3-OVs1sJcmX_VhvoD0Hfjh0cOXjP9yfBPY5oMPZuVO8b0HIi0M7-w75JFUQ_LO8O47wn9PsBugIgDCU_agDGWK_vL7ejtqM/s1600/11251730_938716196222615_6230423276629751907_n.png'
      }
    ];
  }

  atualizarNoticias(refresher) {
    setTimeout(() => {
      this.carregarNoticias();
      refresher.complete();
    }, 1500);
  }
}
