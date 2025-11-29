function esperarDosSegundos() {
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            resolve("Este mensaje es de mi promesa resuleta")
        }, 3000);
    })
}
console.log("Iniciando...")
esperarDosSegundos()
.then(mensajito =>{
    console.log(mensajito)
})
console.log("Ya termine...")
