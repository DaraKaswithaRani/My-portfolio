// ADD TO CART
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart");
}

// LOAD CART
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;
    let output = "";

    cart.forEach((item, index) => {
        output += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeFromCart(${index})">❌ Remove</button>
            </p>
        `;
        total += item.price;
    });

    document.getElementById("cartItems").innerHTML = output;
    document.getElementById("total").innerText = total;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// PLACE ORDER
function placeOrder() {
    alert("Order Placed Successfully!");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}

// WISHLIST
function addToWishlist(name, price) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    wishlist.push({ name, price });
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("Added to Wishlist");
}

function loadWishlist() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let output = "";

    wishlist.forEach(item => {
        output += `<p>${item.name} - ₹${item.price}</p>`;
    });

    document.getElementById("wishlistItems").innerHTML = output;
}
