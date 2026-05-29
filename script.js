
//RELÓGIO E DATA

function atualizarRelogio(){

  const agora = new Date();

  const hora = agora.toLocaleTimeString();

  const data = agora.toLocaleDateString();

  // coloca no HTML
  document.getElementById("relogio").innerHTML =
  `📅 ${data} | ⏰ ${hora}`;
}


// atualiza o relógio a cada 1 segundo
setInterval(atualizarRelogio,1000);

atualizarRelogio();


// BOTÃO DE FAVORITAR
const botoes = document.querySelectorAll(".btn");

botoes.forEach(botao => {

  botao.addEventListener("click",()=>{

    botao.innerHTML = "❤️ Favoritado";

    botao.style.background = "#00c853";

  });


  //AUMENTAR CARD COM O MOUSE

  botao.addEventListener("mouseover",()=>{

    botao.style.transform = "scale(1.1)";

  });

  botao.addEventListener("mouseout",()=>{

    botao.style.transform = "scale(1)";

  });

});



// FOCUS E BLUR 

// pega o input da pesquisa
const pesquisa = document.getElementById("search");


pesquisa.addEventListener("focus",()=>{

  pesquisa.style.background = "#ffe6f0";

  pesquisa.style.transform = "scale(1.05)";

});


pesquisa.addEventListener("blur",()=>{

  pesquisa.style.background = "white";

  pesquisa.style.transform = "scale(1)";

});




//PESQUISAR


pesquisa.addEventListener("keyup",()=>{

  const texto = pesquisa.value.toLowerCase();

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const titulo = card.querySelector("h3")
    .innerText.toLowerCase();

    if(titulo.includes(texto)){

      card.style.display = "block";

    }else{

      card.style.display = "none";

    }

  });

});