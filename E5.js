import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function categoria(edad) {
  let mensaje = ''; 

 
  if (edad >= 0 && edad <= 11) {
    mensaje = 'La categoría es niñez';
  } else if (edad >= 12 && edad <= 17) {
    mensaje = 'La categoría es adolescencia';
  } else if (edad >= 18 && edad <= 59) {
    mensaje = 'La categoría es adultez';
  } else if (edad >= 60) {
    mensaje = 'La categoría es vejez';
  } else {
    mensaje = 'Edad no válida';
  }

  console.log(mensaje);
}


rl.question('Ingresa tu edad: ', (input) => {
  const edad = parseInt(input);
  categoria(edad);
  rl.close();
});
