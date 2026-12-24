import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pokemon } from '../../models/pokemon';

@Component({
  imports: [RouterLink],
  selector: 'app-pokemons',
  styleUrl: './pokemons.css',
  templateUrl: './pokemons.html',
})

export class Pokemons {
  public pokemons: Array<Pokemon>;

  constructor() {
    this.pokemons = [];
    this.addPokemon();
  }

  protected addPokemon() {
    this.pokemons.push(
      {
        id: 1,
        numero: '001',
        nom: 'Bulbizarre',
        categorie: 'graine',
        types: ['plante', 'poison'],
        tailleM: 0.7,
        poidsKg: 6.9,
      },
      {
        id: 2,
        numero: '002',
        nom: 'Herbizarre',
        categorie: 'graine',
        types: ['plante', 'poison'],
        tailleM: 1,
        poidsKg: 13,
      },
      {
        id: 3,
        numero: '003',
        nom: 'Florizarre',
        categorie: 'graine',
        types: ['plante', 'poison'],
        tailleM: 2,
        poidsKg: 100,
      },
      {
        id: 4,
        numero: '004',
        nom: 'Salamèche',
        categorie: 'lézard',
        types: ['feu'],
        tailleM: 0.6,
        poidsKg: 8.5,
      },
      {
        id: 5,
        numero: '005',
        nom: 'Reptincel',
        categorie: 'flamme',
        types: ['feu'],
        tailleM: 1.1,
        poidsKg: 19,
      },
      {
        id: 6,
        numero: '006',
        nom: 'Dracaufeu',
        categorie: 'flamme',
        types: ['feu', 'vol'],
        tailleM: 1.7,
        poidsKg: 90.5,
      },
    );
  }

  protected formatValeur(valeur: number | null, unite: string): string {
    if (valeur === null || valeur === undefined) {
      return 'N/A';
    }
    const formatee = new Intl.NumberFormat('fr-FR', {
      maximumFractionDigits: 2,
    }).format(valeur);
    return `${formatee} ${unite}`;
  }
}
