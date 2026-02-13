let cartCount = 0;

const cartBadge = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

document.addEventListener("click", function(e) {
    if (e.target.classList.contains("add-to-cart")) {
        cartCount++;
        cartBadge.textContent = cartCount;

        if (cartTotal) {
            cartTotal.textContent = cartCount;
        }
    }
});
