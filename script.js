const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newBtn = document.getElementById("newBtn");
const prevBtn = document.getElementById("prevBtn");


let quotes = [];
let currentIndex = -1;
async function getQuote() {

    quoteEl.textContent = "Loading...";
    authorEl.textContent = "";

    newBtn.disabled = true;

    try {

        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("HTTP Error " + response.status);
        }

        const data = await response.json();

// Save the quote
quotes.push(data);
currentIndex = quotes.length - 1;

displayQuote();
        

    } catch (error) {

        quoteEl.textContent = "❌ Unable to load a quote.";
        authorEl.textContent = "Please check your internet connection.";

        console.error(error);

    } finally {

        newBtn.disabled = false;

    }

}

newBtn.addEventListener("click", getQuote);
prevBtn.addEventListener("click", () => {

    if(currentIndex > 0){

        currentIndex--;

        displayQuote();
    }

});




function displayQuote(){

    const quote = quotes[currentIndex];

    quoteEl.classList.remove("fade");
    authorEl.classList.remove("fade");

    void quoteEl.offsetWidth;

    quoteEl.textContent = `"${quote.quote}"`;
    authorEl.textContent = `— ${quote.author}`;

    quoteEl.classList.add("fade");
    authorEl.classList.add("fade");

    prevBtn.disabled = currentIndex === 0;
}

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️ ";
    }else{
        themeBtn.textContent = "🌙 ";
    }

});
getQuote();