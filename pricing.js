function buy(event){
    event.stopPropagation();
    alert("Success! Purchase completed.");
}

function selectCard(card){
    document.querySelectorAll(".card")
        .forEach(c => c.classList.remove("selected"));

    card.classList.add("selected");

    alert("Card selected!");
}