async function fetchProductData() {
    const container = document.getElementById("product-container");
    if (!container) return;

    try {
        const response = await fetch("http://localhost:8010/proxy");
        const data = await response.json();

        container.innerHTML = "";

        data.slice(0, 8).forEach((product) => {
            const card = document.createElement("div");
            card.className = "product-card flex flex-col items-center mb-6 w-64 fade-in-up";

            card.innerHTML = `
            <div class="w-full h-55 rounded-xl shadow-lg bg-gradient-to-br from-white to-gray-500 p-2 shadow-black relative items-center justify-center mb-4">
              <a href="detail-item.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}" class="object-contain h-full w-full rounded-lg product-image" />
              </a>
            </div>
            <div class="w-full px-1">
              <h4 class="font-semibold text-[18px] truncate product-title">${product.name}</h4>
            </div>
            <div class="w-full flex justify-between items-center px-2 mt-2">
              <div class="flex items-center space-x-2">
                <img src="assets/Assets/iconmonstr-star-filled.svg" class="w-5 h-5" alt="Star Logo">
                <div class="text-sm">
                  <p class="font-bold leading-none text-[20px] text-amber-300 py-2 product-rating">${product.rating.rate}</p>
                  <p class="text-xs leading-none text-[15px]">(${product.rating.reviews} review)</p>
                </div>
              </div>
              <p class="font-extrabold text-2xl product-price">$${product.price}</p>
            </div>
            <div class="flex w-full space-x-2 mt-4 px-2">
              <button class="w-1/2 py-2 hover:scale-110 transition-all bg-white text-black border border-black rounded-full text-sm">add to cart</button>
              <button class="w-1/2 py-2 hover:scale-110 transition-all bg-gray-400 text-black rounded-full text-sm">buy now</button>
            </div>
            `;

            container.appendChild(card);
        });
    } catch (error) {
        console.error("Gagal mengambil data produk:", error);
        container.innerHTML = `<p class="text-red-500 text-center">Gagal memuat produk.</p>`;
    }
}

fetchProductData();

// Category section
async function fetchCategoryCards() {
  try {
    const response = await fetch('http://localhost:8010/proxy');
    const data = await response.json();

    const allowedIds = [10, 14, 20, 21, 23, 25, 27, 29, 32, 34];
    const filteredData = data.filter(item => allowedIds.includes(item.id));

    const container = document.getElementById('cardContainer');
    container.innerHTML = '';

    // Category card
    filteredData.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'flex-shrink-0 w-[400px] fade-in-up';

      card.innerHTML = `
        <div class="h-64 shadow-lg shadow-black relative rounded-xl bg-gradient-to-t from-gray-500 to-gray-950 flex justify-center items-center">
          <a href="#" class="relative w-full h-full">
            <h1 class="absolute bottom-4 left-6 text-white text-2xl font-bold z-10 opacity-80">${item.category}</h1>
            <img src="${item.image}" alt="${item.category}"
              class="absolute right-4 top-1/2 -translate-y-1/2 w-[200px] z-0">
          </a>
        </div>
      `;

      observeFadeIn();
      container.appendChild(card);
    });

  } catch (error) {
    console.error('Gagal ambil data kategori:', error);
  }
}

// Panggil fungsi saat halaman siap
fetchCategoryCards();

// Toggle mobile
  const hamburger = document.getElementById("hamburger-button");
  const mobileMenu = document.getElementById("mobile-menu");

  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // tombol scroll category
      function scrollCards(direction) {
          const container = document.getElementById("cardContainer");
          const scrollAmount = 300; // Atur berapa banyak scroll per klik

          container.scrollBy({
              left: direction * scrollAmount,
              behavior: "smooth"
          });
      }

// ________________________

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('opacity-0', 'translate-y-10');
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, {
      threshold: 0.1
    });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Animasi pindah html
document.addEventListener('DOMContentLoaded', () => {
  const page = document.getElementById('page');
  if (page) {
    page.classList.remove('opacity-0', 'translate-y-10');
    page.classList.add('opacity-100', 'translate-y-0');
  }

  document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      const isInternal = href && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('#') && !href.startsWith('http');

      if (isInternal) {
        e.preventDefault();
        page.classList.add('opacity-0', 'translate-y-10');
        setTimeout(() => {
          window.location.href = href;
        }, 1000);
      }
    });
  });
});

// load animate
function observeFadeIn() {
  const elements = document.querySelectorAll('.fade-in-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); // biar ga dipanggil terus
      }
    });
  }, {
    threshold: 0.1
  });

  elements.forEach(el => observer.observe(el));
}

// Allert popup
