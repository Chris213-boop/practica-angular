import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-punto3',
  imports: [CommonModule],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css',
})
export class Punto3 {

  public elementos = [
    {
      id: 1,
      img: 'https://i.pinimg.com/736x/22/0a/d6/220ad6803faae7e85ffaba5685247e8a.jpg',
      volteada: false,
      encontrada: false,
    },
    {
      id: 2,
      img: 'https://i.pinimg.com/1200x/3e/20/8c/3e208ce58302d6f1e329483fde3ade6e.jpg',
      volteada: false,
      encontrada: false,
    },
    {
      id: 3,
      img: 'https://i.pinimg.com/1200x/25/f0/e4/25f0e4619f1698236862c75923518678.jpg',
      volteada: false,
      encontrada: false,
    },
    {
      id: 4,
      img: 'https://i.pinimg.com/736x/cc/8b/7f/cc8b7f2357cd88b69fec54903223c95b.jpg',
      volteada: false,
      encontrada: false,
    },
    {
      id: 5,
      img: 'https://i.pinimg.com/736x/7e/c6/14/7ec6142a176092331b693e9a98ec3317.jpg',
      volteada: false,
      encontrada: false,
    },
    {
      id: 6,
      img: 'https://i.pinimg.com/1200x/28/e2/77/28e277788ea94b0032dae18134e2d7d3.jpg',
      volteada: false,
      encontrada: false,
    }
  ];

  imgIncognita = 'https://png.pngtree.com/png-clipart/20240817/original/pngtree-pink-question-mark-cartoon-style-png-image_15790525.png';

  tablero: any[] = [];

  intentos: number = 10;

  juegoIniciado: boolean = false;

  puedeIntentar: boolean = false;

  cartasSeleccionadas: any[] = [];

  iniciarJuego() {

    this.armarTablero();

    this.intentos = 10;

    this.juegoIniciado = true;

    this.cartasSeleccionadas = [];

    this.puedeIntentar = false;

  }

  reiniciarJuego() {

    this.tablero = [];

    this.intentos = 10;

    this.juegoIniciado = false;

    this.cartasSeleccionadas = [];

    this.puedeIntentar = false;

  }

  intentar() {

    this.puedeIntentar = true;

  }

  armarTablero() {

    this.tablero = [];

    for (let i = 0; i < this.elementos.length; i++) {

      this.tablero.push({
        ...this.elementos[i],
        volteada: false,
        encontrada: false
      });

      this.tablero.push({
        ...this.elementos[i],
        volteada: false,
        encontrada: false
      });

    }

    this.tablero.sort(() => Math.random() - 0.5);

  }

  voltearCarta(carta: any) {

    if (!this.puedeIntentar) {
      return;
    }

    if (carta.volteada || carta.encontrada) {
      return;
    }

    carta.volteada = true;

    this.cartasSeleccionadas.push(carta);

    if (this.cartasSeleccionadas.length === 2) {

      this.puedeIntentar = false;

      this.compararCartas();

    }

  }

  compararCartas() {

    const [carta1, carta2] = this.cartasSeleccionadas;

    if (carta1.id === carta2.id) {

      carta1.encontrada = true;
      carta2.encontrada = true;

      this.cartasSeleccionadas = [];

      this.verificarFinJuego();

    } else {

      this.intentos--;

      setTimeout(() => {

        carta1.volteada = false;
        carta2.volteada = false;

        this.cartasSeleccionadas = [];

        this.verificarFinJuego();

      }, 1000);

    }

  }

  verificarFinJuego() {

    const todasEncontradas = this.tablero.every(
      carta => carta.encontrada
    );

    if (todasEncontradas) {

      alert('¡Ganaste!');

      this.reiniciarJuego();

    }
    else if (this.intentos <= 0) {

      alert('¡Perdiste!');

      this.reiniciarJuego();

    }

  }

}