document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("cart-container");
    const subtotalEl = document.getElementById("subtotal");
    const totalEl = document.getElementById("total");

    let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

    if (!cart.length) {
        container.innerHTML = "<p class='text-xl text-red-500'>Keranjang kosong.</p>";
        return;
    }

    const updateSummary = () => {
        let total = 0;
        document.querySelectorAll(".item-checkbox").forEach((checkbox, i) => {
            if (checkbox.checked) {
                const item = cart[i];
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
            }
        });

        subtotalEl.textContent = `$${total.toFixed(2)}`;
        totalEl.textContent = `$${total.toFixed(2)}`;
    };

    const renderItems = () => {
        container.innerHTML = "";

        cart.forEach((item, index) => {
            if (!item.quantity) item.quantity = 1;

            const itemTotal = (item.price * item.quantity).toFixed(2);
            const itemHTML = `
                <div class="flex items-center gap-6 border rounded-xl p-4 shadow-md mb-4 w-full justify-between">
                    <div class="flex items-center gap-4">
                        <input type="checkbox" class="w-5 h-5 accent-black item-checkbox" data-index="${index}" />
                        <img src="${item.image}" alt="${item.name}" class="w-[100px] h-[100px] object-contain rounded-lg">
                    </div>

                    <div class="flex-1">
                        <h2 class="text-xl font-semibold">${item.name}</h2>
                        <p class="text-md">Size: <span class="font-bold">${item.size}</span></p>
                        <p class="text-gray-500 text-sm">ID: ${item.id}</p>
                    </div>

                    <div class="flex flex-col items-end gap-2">
                        <div class="flex items-center gap-2">
                            <button class="decrease px-2 py-1 bg-gray-200 rounded-full" data-index="${index}">-</button>
                            <span class="text-lg font-bold quantity">${item.quantity}</span>
                            <button class="increase px-2 py-1 bg-gray-200 rounded-full" data-index="${index}">+</button>
                        </div>
                        <div class="text-right font-bold text-lg text-black item-total" id="item-total-${index}">
                            $${itemTotal}
                        </div>
                    </div>

                    <button class="delete ml-4" data-index="${index}">
                        <img src="assets/Assets/iconmonstr-trash-can-filled.svg" class="w-6 h-6" alt="Hapus">
                    </button>
                </div>
            `;
            container.insertAdjacentHTML("beforeend", itemHTML);
        });

        // Event listeners
        document.querySelectorAll(".increase").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = btn.dataset.index;
                cart[idx].quantity++;
                localStorage.setItem("cartItems", JSON.stringify(cart));
                renderItems();
                updateSummary();
            });
        });

        document.querySelectorAll(".decrease").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = btn.dataset.index;
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity--;
                    localStorage.setItem("cartItems", JSON.stringify(cart));
                    renderItems();
                    updateSummary();
                }
            });
        });

        document.querySelectorAll(".delete").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = btn.dataset.index;
                cart.splice(idx, 1);
                localStorage.setItem("cartItems", JSON.stringify(cart));
                renderItems();
                updateSummary();
            });
        });

        document.querySelectorAll(".item-checkbox").forEach(checkbox => {
            checkbox.addEventListener("change", () => {
                updateSummary();
            });
        });
    };

    renderItems();
    updateSummary();
});

document.getElementById("checkout-btn").addEventListener("click", () => {
    const checkboxes = document.querySelectorAll("#cart-container input[type='checkbox']");
    let cart = JSON.parse(localStorage.getItem("cartItems")) || [];
    const selectedItems = [];

    checkboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
            selectedItems.push(cart[index]);
        }
    });

    if (selectedItems.length === 0) {
        alert("Pilih produk terlebih dahulu untuk checkout!");
        return;
    }

    const confirmCheckout = confirm("Are you sure to checkout?");
    if (!confirmCheckout) return;

    // Simpan produk yang akan dibayar
    localStorage.setItem("selectedPaymentItems", JSON.stringify(selectedItems));

    // Filter produk yang belum dipilih untuk tetap ada di cart
    const remainingItems = cart.filter((item, index) => !checkboxes[index].checked);
    localStorage.setItem("cartItems", JSON.stringify(remainingItems));

    // Redirect ke halaman pembayaran
    window.location.href = "payment.html";
});

function saveToHistory(products) {
    const existing = JSON.parse(localStorage.getItem("historyItems")) || [];
    const updated = [...existing, ...products];
    localStorage.setItem("historyItems", JSON.stringify(updated));
}