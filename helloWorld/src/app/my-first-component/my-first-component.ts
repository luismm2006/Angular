import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TareaMantenimiento{
  id: number;
  descripcion: String;
  urgente: boolean;
  completada: boolean;
}


@Component({
  selector: 'app-my-first-component',
  imports: [FormsModule],
  templateUrl: './my-first-component.html',
  styleUrl: './my-first-component.css',
})
export class MyFirstComponent {
  textInput : String = "";
  registrarTarea(){
    let crearTarea = {
        id: Date.now(),
        descripcion: this.textInput,
        urgente: false,
        completada: false
      };
      this.textInput = "";
      this.tareaMantenimiento.push(crearTarea);
  }
  deleteTareas(id : number){
    this.tareaMantenimiento = this.tareaMantenimiento.filter(t => t.id!==id);
  }
  //christmasMeal : string[] = ["Gambas", "Jamón", "Ensaladilla", "Empanadilla"];
  //christmasDrinks : Drink[] = [{id: 0, name: "Beer", grades: 4.5}, {id: 1, name: "Wine", grades: 5.5}, {id: 2, name: "Beer", grades: 4.5}]
  tareaMantenimiento : TareaMantenimiento[] = [{id: 1, descripcion: "Reparar filtro de aire", urgente: true, completada: true}, {id: 2, descripcion: "Reparar filtro de gas", urgente: false, completada: false}];
}
