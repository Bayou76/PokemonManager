import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Generations} from './components/generations/generations';
import {Pokemons} from './components/pokemons/pokemons';

@Component({
  imports: [RouterOutlet, Generations, Pokemons],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('PokemonManager');
}
