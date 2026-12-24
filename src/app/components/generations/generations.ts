import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-generations',
  styleUrl: './generations.css',
  templateUrl: './generations.html',
})
export class Generations {
  generations: string[] = [
    "Génération I",
    "Génération II",
    "Génération III",
    "Génération IV",
    "Génération V",
    "Génération VI",
    "Génération VII"
  ]
}
