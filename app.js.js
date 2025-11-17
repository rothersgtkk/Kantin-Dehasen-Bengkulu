let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

function updateCart() {
    const list = document.getElementById("cartList");
    list.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - Rp ${item.price}`;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    alert(`Pesanan berhasil!\nTotal: Rp ${total}`);

    cart = [];
    total = 0;
    updateCart();
}
