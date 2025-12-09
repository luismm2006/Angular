import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

interface Drink{
  id: number;
  name: string;
  grades: number;
}


@Component({
  selector: 'app-my-first-component',
  imports: [NgFor],
  templateUrl: './my-first-component.html',
})
export class MyFirstComponent {
  christmasMeal : string[] = ["Gambas", "Jamón", "Ensaladilla", "Empanadilla"];
  christmasDrinks : Drink[] = [{id: 0, name: "Beer", grades: 4.5}, {id: 1, name: "Wine", grades: 5.5}, {id: 2, name: "Beer", grades: 4.5}]
}
