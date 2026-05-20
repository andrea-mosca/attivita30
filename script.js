let arrayRating = [];
const apiUrl = "https://69f0b583c1533dbedc9d9957.mockapi.io/review/recensioni";
let apiIndex = 0;
const prodottiCreati = [];
const carrello = new Map();

//CLASSE PRODOTTO
class Prodotto {
  constructor(id, nome, prezzo, img, rating) {
    this.id = id;
    this.nome = nome;
    this.prezzo = prezzo;
    this.img = img;
    this.rating = rating;
  }
}

// FETCH API
async function fetchApi() {
  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(response.status);
    }

    return await response.json();
  } catch (error) {
    console.log("Errore API:", error);
    return [];
  }
}

// RECUPERO RECENSIONI API

async function recuperaRecensioni() {
  const recensioni = await fetchApi();
  if (!recensioni) return;

  arrayRating = recensioni.map((recensione) => ({
    productID: recensione.productID,
    rating: recensione.rating,
  }));

  console.log("Array rating:", arrayRating);
}

// CREAZIONE PRODOTTO DA FORM

function creaProdottoDaForm(nome, prezzo, img) {
  try {
    if (apiIndex >= arrayRating.length) {
      throw new Error(
        "Limite API raggiunto, impossibile aggiungere nuovi elementi",
      );
    }
    const { productID, rating } = arrayRating[apiIndex];
    const nuovoProdotto = new Prodotto(productID, nome, prezzo, img, rating);

    apiIndex++;
    prodottiCreati.push(nuovoProdotto);
    console.log(nuovoProdotto);
    return nuovoProdotto;
  } catch (error) {
    console.error(error.message);
  }
}
// RENDER CARD
function renderListaProdotti(lista) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  lista.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.maxWidth = "25rem";

    card.innerHTML = `
        <img src="${p.img}" class="card-img-top" alt="${p.nome}">
        <div class="card-body">
          <h5 class="card-title">${p.nome}</h5>
          <p class="card-text">€ ${p.prezzo}</p>
          <p class="card-text">Rating: ${p.rating} ⭐</p>
          <button href="#" class="btn button-yellow add-cart">Aggiungi al carrello</button>
        </div>
      
      `;
    // aggiungo la card al carrello
    card.querySelector(".add-cart").addEventListener("click", () => {
      aggiungiAlCarrello(p);
    });

    container.appendChild(card);
  });
}

//   FORM EVENT
const formProduct = document.getElementById("form-product");
if (formProduct) {
  formProduct.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const prezzo = Number(document.getElementById("prezzo").value);
    const img = document.getElementById("immagine").value;

    const nuovoProdotto = creaProdottoDaForm(nome, prezzo, img);

    if (nuovoProdotto) {
      renderListaProdotti(prodottiCreati);
      formProduct.reset();
    }
  });
}

// AGGIUNGO ALCUNI PRODOTTI DI DEFAULT
function caricaProdottiDefault() {
  const defaultProducts = [
    {
      nome: "Mouse",
      prezzo: 19.99,
      img: "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_SL1500_.jpg",
    },
    {
      nome: "Tastiera",
      prezzo: 49.99,
      img: "https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-vibrant-rgb-keyboard-design-png-image_14699987.png",
    },
    {
      nome: "Cuffie",
      prezzo: 29.99,
      img: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SL1500_.jpg",
    },
  ];

  defaultProducts.forEach((p) => {
    const prodotto = creaProdottoDaForm(p.nome, p.prezzo, p.img);

    if (prodotto) {
      renderListaProdotti(prodottiCreati);
    }
  });
}

// CARRELLO

// funzioni calcolot totale
function calcolaTotale() {
  return Array.from(carrello.values()).reduce(
    (sum, p) => sum + Number(p.prezzo),
    0,
  );
}
// funzioni aggiorna totale

function aggiornaTotale() {
  const totale = calcolaTotale();
  document.getElementById("totale-carrello").textContent =
    `Totale: € ${totale.toFixed(2)}`;
}

// aggiungi al carrello
function aggiungiAlCarrello(prodotto) {
  if (carrello.has(prodotto.id)) {
    alert("Prodotto già nel carrello");
    return;
  }
  carrello.set(prodotto.id, prodotto);
  renderCarrello();
  aggiornaTotale();
}
// rimuovi dal carrello
function rimuoviDalCarrello(id) {
  carrello.delete(id);
  renderCarrello();
  aggiornaTotale();
}
// render carrello
function renderCarrello() {
  const container = document.getElementById("cart-list");
  container.innerHTML = "";

  const prodottiArray = Array.from(carrello.values());

  prodottiArray.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.width = "12rem";

    card.innerHTML = `
      <img src="${p.img}" class="card-img-top" alt="${p.nome}">
      <div class="card-body">
        <h5 class="card-title">${p.nome}</h5>
        <p class="card-text">€ ${p.prezzo}</p>
        <button class="btn btn-danger remove-cart">Rimuovi</button>
      </div>
    `;

    card.querySelector(".remove-cart").addEventListener("click", () => {
      rimuoviDalCarrello(p.id);
    });

    container.appendChild(card);
  });
}
// alert conferma carrello
const confermaBtn = document.getElementById("conferma-carrello");
if (confermaBtn) {
  confermaBtn.addEventListener("click", confermaCarrello);
}
function confermaCarrello() {
  if (carrello.size === 0) {
    alert("il carrello è vuoto");
    return;
  }
  const conferma = confirm("Vuoi vedere il riepilogo?");
  if (conferma) {
    mostraRiepilogo();
  }
}
function mostraRiepilogo() {
  const prodotti = Array.from(carrello.values());

  let messaggio = "Riepilogo ordine: \n\n";

  prodotti.forEach((p) => {
    messaggio += `- ${p.nome} (€ ${p.prezzo})\n`;
  });

  const totale = calcolaTotale();

  messaggio += `\nTotale: € ${totale.toFixed(2)}`;

  alert(messaggio);
}
// RICERCA+ DEBOUNCE
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
function filtraProdotti(query) {
  const filtrati = prodottiCreati.filter((p) =>
    p.nome.toLowerCase().includes(query.toLowerCase()),
  );

  renderListaProdotti(filtrati);
}
const cercaProdotto = document.getElementById("cerca-prodotto");

if (cercaProdotto) {
  cercaProdotto.addEventListener(
    "input",
    debounce((e) => {
      const query = e.target.value;
      if (!query) {
        renderListaProdotti(prodottiCreati);
        return;
      }
      filtraProdotti(query);
    }, 1000),
  );
}
// aspetto l'api, poi carico i primi elementi
async function init() {
  await recuperaRecensioni(); // prima API
  caricaProdottiDefault(); // poi prodotti
}
document.addEventListener("DOMContentLoaded", init);
