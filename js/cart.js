let cart = [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartHTML = cart.map(item => `
        <li>${item.name} - $${item.price.toFixed(2)}</li>`).join("");
        cartItemsContainer.innerHTML = cartHTML;
}
function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    cart.push(product);
    saveCart();
    renderCart();
}
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}
function clearCart() {
    cart = [];
    localStorage.removeItem('cart');
    renderCart();
}