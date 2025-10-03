// importamos la libreria de pila que esta en la carpeta librerias
import Stack from './librerias/stack.js';

// clase convertidor que usa la pila para hacer las transformaciones
export default class Convertidor {
  constructor() {
    // se crea una pila vacia usando la libreria
    this.pila = new Stack();
  }

  // funcion para dar prioridad a los operadores
  prioridad(op) {
    switch (op) {
      case '^': return 3; // mayor prioridad
      case '*':
      case '/': return 2;
      case '+':
      case '-': return 1;
      default: return 0; // si no es operador
    }
  }

  // funcion para revisar si el caracter es un operador
  esOperador(c) {
    return ['+', '-', '*', '/', '^'].includes(c);
  }

  // funcion para revisar si el caracter es un operando (letra o numero)
  esOperando(c) {
    return /[a-zA-Z0-9]/.test(c);
  }

  // conversion de infija a postfija
  aPostfija(expresion) {
    let salida = "";

    for (let simbolo of expresion) {
      if (simbolo === '(') {
        // si es parentesis que abre se mete a la pila
        this.pila.push(simbolo);
      } else if (simbolo === ')') {
        // si es parentesis que cierra se sacan elementos hasta encontrar '('
        while (!this.pila.isEmpty() && this.pila.peek() !== '(') {
          salida += this.pila.pop();
        }
        this.pila.pop(); // quitar el parentesis que abre
      } else if (this.esOperando(simbolo)) {
        // si es operando se agrega directo a la salida
        salida += simbolo;
      } else if (this.esOperador(simbolo)) {
        // si es operador se comparan prioridades y se sacan los que correspondan
        while (!this.pila.isEmpty() && this.esOperador(this.pila.peek()) &&
              this.prioridad(this.pila.peek()) >= this.prioridad(simbolo)) {
          salida += this.pila.pop();
        }
        // al final se mete el operador actual
        this.pila.push(simbolo);
      }
    }

    // sacar lo que quede en la pila
    while (!this.pila.isEmpty()) {
      salida += this.pila.pop();
    }

    return salida;
  }

  // conversion de infija a prefija
  aPrefija(expresion) {
    // se invierte la expresion y se cambian los parentesis
    let invertida = expresion.split('').reverse().map(c => {
      if (c === '(') return ')';
      if (c === ')') return '(';
      return c;
    }).join('');

    // se convierte la invertida a postfija
    let postfijaInvertida = this.aPostfija(invertida);

    // se invierte el resultado y se devuelve
    return postfijaInvertida.split('').reverse().join('');
  }
}
