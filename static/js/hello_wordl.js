//imprimir por consola de navegador
//console.log('hola mundo');
//declarar variables
let cajavari='soy una variable ejemplo'
//console.log(cajavari)

//mutabilidad de variables
let valor_val=45
valor_val=valor_val+2
//console.log(valor_val)

valor=25

function modif_val(valor){
    valor = valor+1
    console.log(valor)
}
 
//console.log(modif_val(valor))
//console.log(valor)

//vincular parametros de funciones con objetos separados
const owner= 'calvache'
const casa='elizalde y tarqui'


function saludarPerro(casa, owner){
    console.log(`hola me llamo ${this.nameperro} vivo en la casa ${casa} y mi dueño es ${owner}   `)
}

//esto define un objeto de tipo diccionario
const nameperro={nameperro:'Fausto'}

//invocar a la funcion y pasar por parametro el nombre que no es parte de los parametros de funcion
saludarPerro.call(nameperro, casa, owner)
