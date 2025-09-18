const pokemonName = document.querySelector('.pokemon_name');
const pokemonNumber = document.querySelector('.pokemon_number');
const pokemonImage = document.querySelector('.pokemon_image');

const form = document.querySelector('.form');
const input = document.querySelector('.input_search');
const btnPrev = document.querySelector('.btn-prev');
const btnNext = document.querySelector('.btn-next');

let searchPokemon = 1;

const fetchPokemon = async (pokemon) => {
    const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`); //vai pesquisar com letras minusculas
    if (APIResponse.status == 200) {
        const data = await APIResponse.json();
        return data;
    }
}

const renderPokemon = async (pokemon) => {

    pokemonName.innerHTML = 'Loading...'; //enquanto carrega aparece loading
    pokemonNumber.innerHTML = '';

    const data = await fetchPokemon(pokemon);

    if (data) {
        pokemonImage.style.display = 'block';
        pokemonName.innerHTML = data.name;
        pokemonNumber.innerHTML = data.id;
        pokemonImage.src = data['sprites']['versions']['generation-v']['black-white']
        ['animated']['front_default'];
        input.value = '';
        searchPokemon = data.id; //atualiza o numero do pokemon na variavel
    } else {
        pokemonImage.style.display = 'none'; //se n encontrar o pokemon a imagem desaparece
        pokemonName.innerHTML = 'Not Found :c';
        pokemonNumber.innerHTML = '';
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderPokemon(input.value.toLowerCase()); //o que eu escrever na pesquisa ele vai procurar
    input.value = '';

});

btnPrev.addEventListener('click', () => {
    if (searchPokemon > 1) {
    searchPokemon -= 1;
   renderPokemon(searchPokemon);
    }
});

btnNext.addEventListener('click', () => {
   searchPokemon += 1;
   renderPokemon(searchPokemon);
});


renderPokemon(searchPokemon); //carrega o primeiro pokemon ao iniciar a pagina