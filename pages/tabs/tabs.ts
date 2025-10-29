import { Component } from '@angular/core';
import { HomePage } from '../home/home';     // Vai ser as Notícias
import { AboutPage } from '../about/about';   // Pode ser os Jogos
import { ContactPage } from '../contact/contact'; // Pode ser o Elenco

@Component({
  templateUrl: 'tabs.html'
})
export class TabsPage {
  tab1Root = HomePage;    // Notícias
  tab2Root = AboutPage;   // Jogos
  tab3Root = ContactPage; // Elenco

  constructor() {}
}
