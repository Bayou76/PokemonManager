export interface Pokemon {
  id: number;
  numero: string;
  nom: string;
  categorie: string;
  types: string[];
  tailleM: number | null;
  poidsKg: number | null;
}
