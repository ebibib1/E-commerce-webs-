let selectedProduct = null;

async function loadDetailItem() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        console.error("ID tidak ditemukan di URL");
        return;
    }

    try {
        const response = await fetch("http://localhost:8010/proxy");
        const data = await response.json();

        const product = data.find(item => item.id == id);
        if (!product) {
            console.error("Produk tidak ditemukan");
            return;
        }

        selectedProduct = product;
        localStorage.setItem("selectedProduct", JSON.stringify(product));

        document.getElementById("product-title").textContent = product.name;
        document.getElementById("product-price").textContent = `$${product.price}`;
        document.getElementById("product-description").textContent = product.description;
        document.getElementById("product-category").textContent = product.category;

        const stock = product.stock ?? product.rating?.count ?? 0;
        document.getElementById("stock-count").textContent = `${stock} pcs`;

        document.getElementById("product-main-img").src = product.image;

        const subImagesContainer = document.getElementById("sub-images-container");
        if (product.images?.length) {
            subImagesContainer.innerHTML = product.images.map(subImage => `
                <div class="w-[150px] h-[150px] p-1 shadow-lg rounded-xl">
                    <a href="${subImage}">
                        <img src="${subImage}" alt="${product.name}" class="w-full h-full object-contain rounded-lg" />
                    </a>
                </div>
            `).join('');
        }

        const sizeContainer = document.getElementById("size-select");
        sizeContainer.innerHTML = "";

        if (Array.isArray(product.sizes) && product.sizes.length > 0) {
            product.sizes.forEach(size => {
                const btn = document.createElement("button");
                btn.className = "size-btn font-bold border-2 px-6 py-2 rounded-full cursor-pointer hover:bg-gray-300 transition flex items-center justify-center h-[48px] w-[48px]";
                btn.textContent = size;
                btn.value = size;

                btn.addEventListener("click", () => {
                    document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("bg-black", "text-white"));
                    btn.classList.add("bg-black", "text-white");
                    localStorage.setItem("selectedSize", size);
                });

                sizeContainer.appendChild(btn);
            });
        }

    } catch (error) {
        console.error("Gagal mengambil data produk:", error);
    }
}

loadDetailItem();

// Handler Add to Cart
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("add-to-cart-btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
        const selectedSize = localStorage.getItem("selectedSize");

        if (!selectedSize) {
            alert("Pilih size dulu bro sebelum masukin ke keranjang!");
            return;
        }

        const cart = JSON.parse(localStorage.getItem("cartItems")) || [];

        const existing = cart.find(item => item.id === selectedProduct.id && item.size === selectedSize);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: selectedProduct.id,
                name: selectedProduct.name,
                image: selectedProduct.image,
                price: selectedProduct.price,
                size: selectedSize,
                quantity: 1
            });
        }

        localStorage.setItem("cartItems", JSON.stringify(cart));
        alert("Produk masuk ke keranjang bro!");
        window.location.href = "#";
    });
});
