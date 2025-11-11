import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout

})

let des;
function descuento(compra){
    if(compra>=100){
        des=0.10;
    }else if(compra>=50 && compra<= 99){
        des=0.05
    }else{
        des=0;
    }
    const total=compra-(compra*des);
return total;
}
rl.question('Ingrese el preciode la compra:',(precio)=>{
    let compra=Number(precio);
    const TotalaPagar=descuento(compra);
    console.log(`El monto de la compra es: $${compra.toFixed(2)}, el total a pagar es $${TotalaPagar.toFixed(2)}`)
    rl.close()
})

 

