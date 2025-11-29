//ASYNC AWAIT

function obtenerDatos(){
    return new Promise ((resolve, reject)=>{
        setTimeout(()=> {
            resolve(
            {
                mensaje: "Datos Abiertos",
                timeStamp: Date.now()
            }
        )
        }, 3000)
    })
}

function obtenerDatosConError(){
    return new Promise ((resolve, reject)=>{
        setTimeout(()=>{
            reject(
            {
                mensaje: "Error Super Denso",
                timeStamp: Date.now()
            }
        )
        }, 5000)
    })
}
async function procesarDatos(){
    const datos = await obtenerDatos()
    console.log(`Datos: mensaje => ${datos.mensaje}`)

    try{
        const datosErroneos = await obtenerDatosConError()
        console.log(`Datos: mensaje => ${datosErroneos.mensaje}`)
    }catch (error){
        console.log(error)
    }
    console.log("Ya por fin termine todo")
}
procesarDatos()