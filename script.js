let products = [];

// Load saved data
window.onload = function () {
    let saved = localStorage.getItem("products");
    if (saved) {
        products = JSON.parse(saved);
        renderProducts();
    }
};

// Add product (Admin)
function addProduct() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let image = document.getElementById("image").value;
    let status = document.getElementById("status").value;
    let offer = document.getElementById("offer").value;

    let product = { name, price, image, status, offer };

    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));

    renderProducts();
}

// Show products
function renderProducts() {
    let box = document.getElementById("productList");
    box.innerHTML = "";

    products.forEach(p => {
        box.innerHTML += `
        <div class="product">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>Price: ${p.price}</p>
            <p>Status: ${p.status}</p>
            <p>${p.offer}</p>
        </div>
        `;
    });
}

// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}