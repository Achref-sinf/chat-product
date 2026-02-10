const unitPrice = 7500;
const quantityInput = document.getElementById("quantity");
const totalPriceEl = document.getElementById("totalPrice");
const form = document.getElementById("orderForm");

// Calcul du prix total
quantityInput.addEventListener("input", () => {
    const quantity = parseInt(quantityInput.value);
    totalPriceEl.textContent = unitPrice * quantity;
});

// Envoi vers Google Sheets
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("prix_total", totalPriceEl.textContent);

    fetch("https://docs.google.com/spreadsheets/d/1i3tWzreVCcQRyFvI4_6n9642Kk8TdCgTroqwZVW1gcc/edit?usp=sharing", {
        method: "POST",
        body: formData
    })
    .then(response => alert("Commande envoyée avec succès !"))
    .catch(error => alert("Erreur lors de l'envoi"));
});
