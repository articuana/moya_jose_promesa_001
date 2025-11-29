//Llamado a un API con promesas

const baseURl = "https://pokeapi.co/api/v2/pokemon/"


async function makecall (url){
    try {
        const response = await fetch(url)

        const status = response.status

        if (status!= 200){
            throw new Error(`Error, El status es: ${status}`)
        }
        return response.json()
    } catch (error){
        console.log(error.message)
    }
}

async function verMiPokemon(nombreDelPokemon) {
    const respuesta = await makecall(baseURl+nombreDelPokemon)

    console.log(respuesta)
}

verMiPokemon("ditto")