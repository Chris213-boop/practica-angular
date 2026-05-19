import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Producto {
  nombre: string;
  descripcion: string;
  img: string;
  precio: number;
  cantidad: number;
}

@Component({
  selector: 'app-punto2',
  imports: [CommonModule],
  templateUrl: './componentePunto2.html',
  styleUrl: './componentePunto2.css',
})

export class ComponentePunto2 {

  public productos: Producto[] = [
    {
      nombre: 'Neceser',
      descripcion: 'Ideal para organizar maquillaje, accesorios y esenciales del día a día con estilo y practicidad.',
      img: 'https://i.pinimg.com/1200x/f0/47/02/f04702700695e91374aec194ee011a5e.jpg',
      precio: 4000,
      cantidad: 0,
    },
    {
      nombre: 'Funda de carpeta',
      descripcion: 'Protegé tus apuntes y documentos con una funda práctica, resistente y con diseño único.',
      img: 'https://i.pinimg.com/1200x/85/5a/71/855a7166d1299121941777127ab5b7d7.jpg',
      precio: 12000,
      cantidad: 0,
    },
    {
      nombre: 'Funda de computadora',
      descripcion: 'Llevá tu notebook protegida con comodidad, seguridad y mucho estilo.',
      img: 'https://i.pinimg.com/1200x/d5/78/97/d578971694c58c8d9104d1303f18b008.jpg',
      precio: 10000,
      cantidad: 0,
    },
    {
      nombre: 'Set de bebé',
      descripcion: 'Un set tierno y delicado, pensado para acompañar los primeros momentos del bebé.',
      img: 'https://i.pinimg.com/1200x/32/49/33/324933534d5f5683b52aaeff64472e68.jpg',
      precio: 6000,
      cantidad: 0,
    },
    {
      nombre: 'Scrunchies',
      descripcion: 'Suaves, cómodos y perfectos para darle un toque especial a cualquier peinado.',
      img: 'https://i.pinimg.com/1200x/e1/bc/ef/e1bcefcf201bbc1568118a2058eb58eb.jpg',
      precio: 1000,
      cantidad: 0,
    },
    {
      nombre: 'Cartuchera',
      descripcion: 'Compacta, práctica y perfecta para llevar pequeños esenciales siempre organizados.',
      img: 'https://i.pinimg.com/736x/e3/81/2f/e3812ff2e3b2f5fd1e0376c9708191a9.jpg',
      precio: 2000,
      cantidad: 0,
    },
    {
      nombre: 'Desmaquillantes',
      descripcion: 'Limpieza suave para tu piel con una alternativa práctica y amigable con el ambiente.',
      img: 'https://i.pinimg.com/1200x/13/3a/6a/133a6a25ec66c723c6537ca0ab56b25f.jpg',
      precio: 1000,
      cantidad: 0,
    },
    {
      nombre: 'Toallitas Intimas',
      descripcion: 'Absorbentes, delicadas y reutilizables, ideales para sentirte cómoda y segura.',
      img: 'https://i.pinimg.com/1200x/1e/2d/d7/1e2dd7ec4ef8a1e4c2ac81b0d4364d22.jpg',
      precio: 4000,
      cantidad: 0,
    },
    {
      nombre: 'Protectores Diarios',
      descripcion: 'Suaves, cómodos y reutilizables, pensados para tu cuidado diario de forma consciente.',
      img: 'https://i.pinimg.com/1200x/e0/f4/ac/e0f4acba658238943823d02ba06062d1.jpg',
      precio: 2500,
      cantidad: 0,
    },
    {
      nombre: 'Yerbero y Azucarero',
      descripcion: 'Practicidad y diseño para acompañar cada momento matero, en casa o donde vayas.',
      img: 'https://i.pinimg.com/736x/ba/54/c8/ba54c8ca4bd0a9b8484616006ade7814.jpg',
      precio: 4000,
      cantidad: 0,
    },
    {
      nombre: 'Extensores de body Bebé',
      descripcion: 'Más comodidad y mayor duración para la ropa del bebé, adaptándose a su crecimiento.',
      img: 'https://i.pinimg.com/736x/c8/0a/f9/c80af9c62eee6520c83822d2fb51e5b5.jpg',
      precio: 2000,
      cantidad: 0,
    },

  ];

  public arrayCarrito: Producto[] = [];

  public total: number = 0;

  agregarProducto(producto: Producto) {
    const productoExistente = this.arrayCarrito.find(
      p => p.nombre === producto.nombre
    );
    if(productoExistente !== undefined){
      productoExistente.cantidad++;
    }else{
      producto.cantidad = 1;
      this.arrayCarrito.push(producto);
    }
    
    this.total += producto.precio;
  }




}
