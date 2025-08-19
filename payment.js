   document.addEventListener("DOMContentLoaded", () => {
      const container = document.getElementById("payment-container");
      const purchasedItems = JSON.parse(localStorage.getItem("selectedPaymentItems")) || [];

      if (!purchasedItems.length) {
        container.innerHTML = `
          <p class="text-xl text-red-500 text-center">Tidak ada produk yang dibayar.</p>
        `;
        return;
      }

      purchasedItems.forEach(item => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        const itemHTML = `
          <div class="flex items-center gap-6 bg-white text-black border border-gray-300 rounded-xl shadow-md p-4">
            <img src="${item.image}" alt="${item.name}" class="w-[100px] h-[100px] object-contain rounded-lg" />
            <div class="flex-1">
              <h2 class="text-xl font-bold">${item.name}</h2>
              <p class="text-sm text-gray-600">ID: ${item.id}</p>
              <p class="text-sm"><strong>Size:</strong> ${item.size}</p>
              <p class="text-sm"><strong>Qty:</strong> ${item.quantity}</p>
              <p class="mt-2 font-semibold text-lg text-green-700">Total: $${itemTotal}</p>
            </div>
          </div>
        `;
        container.insertAdjacentHTML("beforeend", itemHTML);
      });

      // Simpan ke histori
      const existingHistory = JSON.parse(localStorage.getItem("historyItems")) || [];
      const updatedHistory = [...existingHistory, ...purchasedItems];
      localStorage.setItem("historyItems", JSON.stringify(updatedHistory));

      // Bersihin selectedPaymentItems setelah checkout
      localStorage.removeItem("selectedPaymentItems");
    });