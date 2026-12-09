let cart = [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
