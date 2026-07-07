async function buscarPokemon(nombre) {
    const url = `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`;
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        console.log("Error:", respuesta.status);
        return null;
    }
    return await respuesta.json();
}
async function probar() {

    const pokemon1 = await buscarPokemon("pikachu");
    const pokemon2 = await buscarPokemon("charizard");
    const pokemon3 = await buscarPokemon("bulbasaur");
    const pokemon4 = await buscarPokemon("Pedrito");

    console.log(pokemon1.name, pokemon1.id);
    console.log(pokemon2.name, pokemon2.id);
    console.log(pokemon3.name, pokemon3.id);
    if (pokemon4 !== null) {
    console.log(pokemon4.name, pokemon4.id);
}
}

probar();

//Parte 3

function mostrarFicha(datos) {

    console.log("Nombre:", datos.name);
    console.log("ID:", datos.id);

    console.log("Tipos:");

    for (let tipo of datos.types) {
        console.log(tipo.type.name);
    }
}










