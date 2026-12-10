let cart = [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');

    if (!cartItemsContainer) return;

    const cartHTML = cart.map((item, index) => `
        <li>${item.name} - $${item.price.toFixed(2)}
        <button type="button" class="remove-btn" data-index="${index}">Remove</button></li>`).join("");
        cartItemsContainer.innerHTML = cartHTML;
}
function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    if (product) {
        cart.push(product);
        saveCart();
        renderCart();
    }
}
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('add-to-cart-btn')) {
        const productId = event.target.dataset.productId;
        addToCart(productId);
    }
    if (event.target.classList.contains('remove-btn')) {
        const index = event.target.dataset.index;
        removeFromCart(Number(index));
    }
})
function removeFromCart(index) {
    console.log("remove button clicked");
    cart.splice(index, 1);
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
const allergySelect = document.getElementById('allergy');
const allergyDetails = document.getElementById('allergy-details');
const allergyNotes = document.getElementById('allergy-notes');

allergySelect.addEventListener('change', function() {
    if (allergySelect.value === "Yes") {
        allergyDetails.classList.remove('hidden');
        allergyNotes.required = true;

    } else {
        allergyDetails.classList.add('hidden');
        allergyNotes.required = false;
        allergyNotes.value = "";
    }
})

loadCart();
renderCart();