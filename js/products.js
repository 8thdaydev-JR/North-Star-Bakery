let products = [
    //Loaves
    { id: "a1", name: "Signature Loaf", price: 9, description: "Freshly baked signature loaf." },
    { id: "a2", name: "Sourdough Loaf", price: 8, description: "Tangy and crusty sourdough loaf." },
    { id: "a3", name: "Rye Loaf", price: 7, description: "Hearty rye loaf with a rich flavor." },
    { id: "a4", name: "Potato Loaf", price: 6, description: "Soft and fluffy potato loaf." },
    { id: "a5", name: "Cuban Loaf", price: 5, description: "Cuban-style loaf with a unique taste." },
    //Pastries
    { id: "b1", name: "Croissant", price: 3.5, description: "Buttery and flaky croissant." },
    { id: "b2", name: "Cinnamon Roll", price: 4, description: "Sweet and gooey cinnamon roll." },
    { id: "b3", name: "Muffin, assorted", price: 3, description: "Assorted muffins with various flavors." },
    { id: "b4", name: "Danish", price: 3.75, description: "Delicious Danish pastry with fruit filling." },
    { id: "b5", name: "turnover, assorted", price: 3.5, description: "Assorted turnovers with different fillings." },
    //Cakes
    { id: "c1", name: "Chocolate Cake", price: 28, description: "Rich and moist chocolate cake." },
    { id: "c2", name: "Vanilla Cake", price: 25, description: "Classic vanilla cake with buttercream frosting." },
    { id: "c3", name: "Red Velvet Cake", price: 35, description: "Decadent red velvet cake with cream cheese frosting." },
    { id: "c4", name: "Carrot Cake", price: 35, description: "Moist carrot cake with cream cheese frosting." },
    { id: "c5", name: "Strawberry Shortcake", price: 35, description: "Light and fluffy strawberry shortcake with fresh strawberries." }
]

function displayProducts(categoryLetter, containerId) {
    const productCards = products.filter(product => product.id.startsWith(categoryLetter))
    .map(product => `
        <div class="product-card">
            <h4>${product.name}</h4>
            <p>${product.description}</p>
            <p>Price: $${product.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
            </div>
            `).join("");
            document.getElementById(containerId).innerHTML = productCards;
}
displayProducts("a", "loaf-products");
displayProducts("b", "pastry-products");
displayProducts("c", "cake-products");

const headers = document.querySelectorAll(".accordion-btn");
const accordionContent = document.querySelectorAll(".accordion-content");

headers.forEach((header, index) => {
    header.addEventListener('click', function() {
        const body =accordionContent[index];
        const isActive = body.classList.contains('active');
        accordionContent.forEach(content => {
            content.classList.remove('active');
        });
    headers.forEach(item => {
        item.querySelector('.accordion-icon').textContent = '＋';
        item.querySelector('.accordion-text').textContent = 'click to expand';
    })
    if (!isActive) {
        body.classList.add('active');
        header.querySelector('.accordion-icon').textContent = 'x';
        header.querySelector('.accordion-text').textContent = 'click to Collapse';
    }
    });
});
console.log(headers.length);
console.log(accordionContent.length);