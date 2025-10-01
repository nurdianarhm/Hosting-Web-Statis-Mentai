const cart = [];
const cartList = document.getElementById("cart");
const totalElement = document.getElementById("total");

function renderCart() {
  cartList.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - Rp ${item.price.toLocaleString()}`;
    // tombol hapus
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.style.marginLeft = "10px";
    removeBtn.onclick = () => {
      cart.splice(index, 1);
      renderCart();
    };
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });
  totalElement.textContent = total.toLocaleString();
}

document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    cart.push({ name, price });
    renderCart();
  });
});

document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }
  alert("Pesanan berhasil! Kami akan hubungi Anda via WhatsApp.");
  cart.length = 0;
  renderCart();
  e.target.reset();
});
