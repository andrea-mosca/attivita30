# 🛒 Carrello Prodotti - Web App (OOP, Async, Debounce)

## 📌 Descrizione

Questa applicazione web simula un **carrello e-commerce dinamico**, permettendo all’utente di aggiungere, visualizzare e gestire prodotti, con calcolo automatico del totale.

Il progetto integra concetti fondamentali di sviluppo frontend moderno:

- Programmazione ad oggetti (OOP)
- Gestione asincrona con `fetch`
- Ottimizzazione input tramite **debounce**
- Manipolazione avanzata del DOM

---

## 🎯 Obiettivi del progetto

- Implementare una struttura dati efficiente con `Map`
- Gestire prodotti tramite classi JavaScript
- Integrare dati esterni asincroni (recensioni)
- Ottimizzare la ricerca con debounce
- Aggiornare dinamicamente il DOM

---

## ⚙️ Funzionalità principali

### ➕ Inserimento prodotti

L’utente può aggiungere un prodotto tramite un form composto da:

- Nome articolo
- Prezzo
- URL immagine

#### Validazione:

- Tutti i campi devono essere compilati
- Il prezzo deve essere numerico

Una volta validato, il prodotto viene:

- salvato nella struttura dati
- renderizzato come **card grafica**

---

### 🧱 Visualizzazione prodotti

Ogni prodotto viene mostrato come card contenente:

- Immagine
- Nome
- Prezzo
- Rating (recuperato via API)
- Pulsante **"Aggiungi al carrello"**

---

### ❌ Rimozione prodotto nel carrello

- Ogni prodotto è identificato da un `productID`
- Il click su "Rimuovi":
  - elimina il prodotto dalla `Map`
  - aggiorna automaticamente il totale
  - rimuove la card dal DOM

---

### 💰 Calcolo totale

Il totale viene calcolato tramite un algoritmo che:

- converte la `Map` in array:
  ````js
  Array.from(productsMap.values())
  ``` id="n8y2wf"
  ````
- scorre i prodotti
- somma i prezzi

#### Aggiornamento automatico:

- all’aggiunta di un prodotto
- alla rimozione di un prodotto

---

### ✅ Conferma carrello

Pulsante **"Conferma carrello"**:

- apre un `confirm()`
- se OK:
  - mostra riepilogo con:
    - lista prodotti
    - totale
- se Annulla:
  - permette di continuare le modifiche

---

## 🌐 Gestione asincrona (Fetch API)

Le recensioni dei prodotti vengono recuperate tramite:
https://69f0b583c1533dbedc9d9957.mockapi.io/review/recensioni

![Screenshot](img/Screenshot%202026-05-20%20114006.png)
![Screenshot](img/Screenshot%202026-05-20%20114037.png)
