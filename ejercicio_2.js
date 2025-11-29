//Promesa con reject

function verificarEdad(edad){
    return new Promise ((resolve, reject) =>{
        setTimeout(()=>{
            if (edad > 18) {
                resolve("Acceso Permitido")
            }else {
                reject("Acceso denegado eres muy guagua")
            }
        }, 3000)
    })
}
console.log("Prueba con edad 20")
verificarEdad(18)
.then(mensaje => console.log(mensaje))
.catch(error => console.log(`ERROR MANEJADO: ${error}`))