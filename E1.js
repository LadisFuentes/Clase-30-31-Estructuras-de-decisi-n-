import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout

})
const contra='Mined2022';
let mensaje;

rl.question('Ingrese una contrasena',(pass)=>{
    if(pass===contra){
        mensaje='Contrasena correcta. Acceso concedido ';
    }else{
        mensaje='contrasena incorrecta';
    }
    console.log('${mensaje}');
    rl.close();
})