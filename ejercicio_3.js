//Encadenamiento basico de promesas
function paso1(){
    return new Promise((resolve,reject) => {
        setTimeout(()=>{
            const numero = 5
            console.log(`PASO 1: Obteniendo Número => ${numero}`)
            resolve(5)
        },3000)
    })
}
function paso2(numero){
    return new Promise ((resolve, reject) => {
        setTimeout(() =>{  
            const resultado = numero+4
            console.log(`Sumando 4 al número ${numero}, resultado = ${resultado}`)
            resolve(resultado)
        }, 2000)
    })
}
function paso3(numero){
    return new Promise ((resolve,reject) => {
        setTimeout(() =>{
            const resultado = numero*2
            console.log(`Multiplicando Por 2al número ${numero}, resultado = ${resultado}`)
            resolve(resultado)
        }, 2000)
    })
}

paso1()
.then(numero =>{
    return paso2(numero)
})
.then(numerosumado4 =>{
    return paso3(numerosumado4)
})
.then(numeroMultiplicadox2 => {
    console.log(`El resultado final es: ${numeroMultiplicadox2}`)
}
)
