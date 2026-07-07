


async function explorarPokemon() {                          //se coloca asincrono porque puede que falle el intermet y no arroje la información del API
    const averiguarmensajedeapi= await fetch("https://pokeapi.co/api/v2/pokemon/lucario");         //con fetch se trae la informaci´´on del APIs
    console.log("status: " + averiguarmensajedeapi.status);                     //imprimir el status, si tiene error o no
    const datos = await averiguarmensajedeapi.json();   //traducir la información del API a un idioma entendible a traves json
    // console.log(datos);        //para imprimir el json
    // console.log(datos.types[0].type.name);
    console.log("Nombre del pokemón: " + datos.name);
    // console.log(datos.id);
    // console.log(datos.weight);
    for (let d = 0; d <= 1; d++){                      //se usa for para recorrer las posiciones del arreglo datos.types; con for recorre posición por posición; es ciclico
        console.log("Tipo de pokemon : " + datos.types[d].type.name);    //para imprimir los tipos de pokemon en todas sus posiciones 
    
    }
    
}
explorarPokemon()





//  console.log(respuesta);            para imprimir toda la información de la API
