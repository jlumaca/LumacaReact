import notebook from '../assets/notebook.jpeg';
import auriculares from '../assets/auriculares.jpeg';
import mouse from '../assets/mouse.jpeg';
import epson from '../assets/epson.jpg';
import teclado from '../assets/hyperx.jpg';

const productos = [
  {
    id: 1,
    categoria: 'notebooks',
    nombre: 'Notebook Gamer',
    precio: 1200,
    descripcion: 'Ryzen 7 - RTX',
    imagen: notebook
  },
  {
    id: 2,
    categoria: 'audio',
    nombre: 'Auriculares',
    precio: 80,
    descripcion: 'Auriculares inalámbricos',
    imagen: auriculares
  },
  {
    id: 3,
    categoria: 'perifericos',
    nombre: 'Mouse RGB',
    precio: 45,
    descripcion: 'Mouse gamer',
    imagen: mouse
  },
  {
    id: 4,
    categoria: 'impresoras',
    nombre: 'Impresora EPSON',
    precio: 110,
    descripcion: 'Impresora multifuncion',
    imagen: epson
  },
  {
    id: 5,
    categoria: 'perifericos',
    nombre: 'Teclado HyperX RGB',
    precio: 120,
    descripcion: 'Teclado gamer',
    imagen: teclado
  }
];

export default productos;