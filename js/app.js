let amigosIncluidos = [];

function adicionar() {

    let nomeAmigo = document.getElementById('nome-amigo');
    let listaAmigos = document.getElementById('lista-amigos');

    if (nomeAmigo.value === '') {
    alert('Digite um nome!');
    return;
    }

    if (nomeIgual(amigosIncluidos, nomeAmigo.value)) {
    alert('Esse nome já foi adicionado!');
    nomeAmigo.value = '';
    nomeAmigo.focus();
    return;
    }

    amigosIncluidos.push(nomeAmigo.value);
    listaAmigos.innerText = amigosIncluidos.join(', ');

    nomeAmigo.value = '';
    nomeAmigo.focus();

    atualizarLista();
    atualizarSorteio();
}

function sortear() {

    let listaSorteio = document.getElementById('lista-sorteio');

     if (amigosIncluidos.length < 3) {
    alert('Adicione pelo menos 3 nomes');
    atualizarSorteio();
    return;
    }

    embaralhar(amigosIncluidos);
    listaEmbaralhada(amigosIncluidos);
}

function excluirAmigo(nomeAmigo) {

    if (confirm('Excluir este amigo?')) {
        let posicao = amigosIncluidos.indexOf(nomeAmigo);
        amigosIncluidos.splice(posicao, 1);
        atualizarLista();
        atualizarSorteio();
    }
}

function embaralhar(amigosIncluidos) {
    
    for (let i = amigosIncluidos.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [amigosIncluidos[i], amigosIncluidos[j]] = [amigosIncluidos[j], amigosIncluidos[i]];
    }
}

function listaEmbaralhada(amigosIncluidos) {

    let listaSorteio = document.getElementById('lista-sorteio');

    for (let i = 0; i < amigosIncluidos.length; i++) {
        if (i == amigosIncluidos.length - 1) {
            listaSorteio.innerHTML = listaSorteio.innerHTML + amigosIncluidos[i] + ' --> ' + amigosIncluidos[0] + '<br>';
        } else {
           listaSorteio.innerHTML = listaSorteio.innerHTML + amigosIncluidos[i] + ' --> ' + amigosIncluidos[i + 1] + '<br>'; 
        }
    }
}

function atualizarSorteio() {

    let listaSorteio = document.getElementById('lista-sorteio');
    listaSorteio.innerHTML = '';
}

function atualizarLista() {
   
    let texto = '';

    for (let i = 0; i < amigosIncluidos.length; i++) {
        texto += `<span onclick="excluirAmigo('${amigosIncluidos[i]}')">${amigosIncluidos[i]}</span><br>`;
    }

    document.getElementById('lista-amigos').innerHTML = texto;
}

function reiniciar() {

    amigosIncluidos = [];                                    
    document.getElementById('lista-amigos').innerHTML = '';  
    document.getElementById('lista-sorteio').innerHTML = ''; 
}

function normalizarTexto(nomeAmigo) {

  return nomeAmigo
    .toLowerCase()                    
    .normalize('NFD')                 
    .replace(/[\u0300-\u036f]/g, '');
}

function nomeIgual(amigosIncluidos, nomeAmigo) {

  let palavraNormalizada = normalizarTexto(nomeAmigo);

  return amigosIncluidos.some(item => normalizarTexto(item) === palavraNormalizada);
}