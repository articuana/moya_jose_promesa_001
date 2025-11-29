//Encadenando Errores

function dividir(a,b){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            if (b==0){
                reject("No se puede dividr por cero")
            } else {
                resolve (a/b)
            }
        },2000)
    })
}

dividir(100, 5 )
.then(resultado =>{
    console.log(`El resultado es: ${resultado}`)
    return dividir(4, 0)
})
.then(resultado =>{
    console.log(`El resultado es: ${resultado}`)
    return dividir(4, 2)
})
.then(resultado =>{
    console.log(`El resultado es: ${resultado}`)
})
.catch(error => console.log(`Error lanzado: ${error} `))