import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ComponentePunto1',
  imports: [CommonModule],
  templateUrl: './ComponentePunto1.html',
  styleUrl: './ComponentePunto1.css',
})
export class ComponentePunto1 {
  public eventos = [
    {
      nombre: 'Hecho a mano',
      descripcion: 'Diseños únicos, confeccionados con amor y dedicación.',
      img: 'https://i.pinimg.com/1200x/b2/ec/e2/b2ece276adc2106714fbf4e7ce6e6c09.jpg'
    },
    {
      nombre: 'Cada detalle cuenta',
      descripcion: 'Productos confeccionados artesanalmente para acompañar tu día a día.',
      img: 'https://i.pinimg.com/1200x/54/45/e7/5445e7de05eaabdfe6e35bfb15712951.jpg'
    },
    {
      nombre: 'Pequeños detalles para grandes momentos',
      descripcion: 'Accesorios suaves, delicados y hechos con amor.',
      img: 'https://i.pinimg.com/1200x/7c/fa/52/7cfa5257e79137c61962b7486f7c459f.jpg'
    }
  ]

  pos: number = 0;

  anteriorImagen(){
    if(this.pos > 0){
      this.pos--;
    }
    else{
      this.pos = this.eventos.length-1;
    }
  }

  siguienteImagen(){
    if(this.pos < this.eventos.length-1){
      this.pos++;
    }
    else{
      this.pos = 0;
    }

  }



}
