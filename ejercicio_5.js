//Promise ALL( Todas al mismo tiempo)
//Promise Race (La primera que resuelve)

function obtenerUsuario(){
    return new Promise ((resolve, reject) =>{
        setTimeout(() =>{
            resolve({
                id: 1,
                nombre: "Jorge"
            })
        }, 2000)
    })
}
function obtenerPost(){
    return new Promise ((resolve, reject) =>{
        setTimeout(() =>{
            resolve ([
                {
                id: 1,
                content: "Hola"
            },
            {
                id: 2,
                content: "Chao"
            }
        ])
        }, 10000)
    })
}
function obtenerComentarios(){
    return new Promise ((resolve, reject) =>{
        setTimeout(() =>{
            resolve ([
                {
                id: 1,
                content: "Que bonito"
            },
            {
                id: 2,
                content: "Que feo"
            }
        ])
        }, 5000)
    })
}
//Promise.race([
//    obtenerUsuario(), obtenerPost(), obtenerComentarios()
//]) Este solo devuelkve el primer obejto que entra en el loop por eso no es iterable, en este caos el primero en entrar es el obtenerUsuario
Promise.all([
    obtenerUsuario(), obtenerPost(), obtenerComentarios()
])
//.then(resultado)  Para race
.then(([usuario, post, comment])=>{
    console.log(JSON.stringify(usuario))
    console.log(JSON.stringify(post))
    console.log(JSON.stringify(comment))
})