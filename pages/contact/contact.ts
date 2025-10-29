import { Component } from '@angular/core';
import { IonicPage, NavController } from 'ionic-angular';

@IonicPage()
@Component({
  selector: 'page-contact',
  templateUrl: 'contact.html'
})
export class ContactPage {
  elenco = {
    goleiros: [
      { nome: 'Hugo Souza', posicao: 'Goleiro', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Hugo_Souza_2023.jpg' },
      { nome: 'Matheus Donelli', posicao: 'Goleiro', foto: 'https://s2-ge.glbimg.com/7JQ2oZ7K7MZ7Hfy4zfrh7HJw9Ag=/0x0:2000x1333/fit-in/1200x900/filters:format(webp)/s.glbimg.com/es/ge/f/original/2023/03/25/matheus_donelli_corinthians.webp' },
      { nome: 'Felipe Longo', posicao: 'Goleiro', foto: 'https://example.com/felipe-longo.jpg' },
      { nome: 'Kaue Vinicius de Souza Camargo', posicao: 'Goleiro', foto: 'https://example.com/kaue.jpg' }
    ],
    zagueiros: [
      { nome: 'Fabrizio Angileri', posicao: 'Lateral', foto: 'https://example.com/angileri.jpg' },
      { nome: 'Félix Torres', posicao: 'Zagueiro', foto: 'https://example.com/felix-torres.jpg' },
      { nome: 'Cacá', posicao: 'Zagueiro', foto: 'https://example.com/caca.jpg' },
      { nome: 'Matheus Bidu', posicao: 'Lateral Esquerdo', foto: 'https://example.com/matheus-bidu.jpg' },
      { nome: 'Renato Santos', posicao: 'Zagueiro', foto: 'https://example.com/renato-santos.jpg' },
      { nome: 'André Ramalho', posicao: 'Zagueiro', foto: 'https://example.com/andre-ramalho.jpg' },
      { nome: 'Léo Mana', posicao: 'Lateral Direito', foto: 'https://example.com/leo-mana.jpg' },
      { nome: 'Murillo', posicao: 'Zagueiro', foto: 'https://example.com/murillo.jpg' },
      { nome: 'Gustavo Henrique', posicao: 'Zagueiro', foto: 'https://example.com/gustavo-henrique.jpg' },
      { nome: 'Fagner', posicao: 'Lateral Direito', foto: 'https://example.com/fagner.jpg' },
      { nome: 'Diego Palacios', posicao: 'Lateral Esquerdo', foto: 'https://example.com/diego-palacios.jpg' }
    ],
    meias: [
      { nome: 'Maycon', posicao: 'Volante', foto: 'https://example.com/maycon.jpg' },
      { nome: 'José Andrés Martínez', posicao: 'Volante', foto: 'https://example.com/jose-martinez.jpg' },
      { nome: 'Rodrigo Garro', posicao: 'Meia', foto: 'https://example.com/rodrigo-garro.jpg' },
      { nome: 'Raniele', posicao: 'Volante', foto: 'https://example.com/raniele.jpg' },
      { nome: 'Luiz Gustavo', posicao: 'Volante', foto: 'https://example.com/luiz-gustavo.jpg' },
      { nome: 'André Carrillo', posicao: 'Meia Ofensivo', foto: 'https://example.com/andre-carrillo.jpg' },
      { nome: 'Breno Bidon', posicao: 'Meia', foto: 'https://example.com/breno-bidon.jpg' }
    ],
    atacantes: [
      { nome: 'Yuri Alberto', posicao: 'Centroavante', foto: 'https://example.com/yuri-alberto.jpg' },
      { nome: 'Pedro Raul', posicao: 'Centroavante', foto: 'https://example.com/pedro-raul.jpg' },
      { nome: 'Talles Magno', posicao: 'Atacante', foto: 'https://example.com/talles-magno.jpg' },
      { nome: 'Ángel Romero', posicao: 'Atacante', foto: 'https://example.com/angel-romero.jpg' },
      { nome: 'Memphis Depay', posicao: 'Atacante', foto: 'https://example.com/memphis-depay.jpg' }
    ]
  };

  constructor(public navCtrl: NavController) {}
}
