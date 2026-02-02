// Data produk VW Parcel
const products = [
    {
        id: 1,
        name: "Parcel Lebaran Premium 2025",
        category: "lebaran",
        price: "Rp 350.000",
        image: "images/parcel1.jpg",
        description: "Parcel spesial Lebaran dengan design eksklusif tahun ini, berisi aneka kue kering premium, coklat import, dan aksesoris cantik."
    },
    {
        id: 2,
        name: "Parcel Natal Keluarga",
        category: "natal",
        price: "Rp 420.000",
        image: "images/parcel2.jpg",
        description: "Parcel Natal dengan tema merah-hijau, berisi cookies spesial, coklat bentuk pohon natal, dan hadiah kecil untuk keluarga."
    },
    {
        id: 3,
        name: "Parcel Imlek Keberuntungan",
        category: "imlek",
        price: "Rp 380.000",
        image: "images/parcel3.jpg",
        description: "Parcel merah dengan motif naga, berisi kue keranjang, jeruk mandarin, dan angpao eksklusif."
    },
    {
        id: 4,
        name: "Parcel Tahun Baru Elegant",
        category: "tahun-baru",
        price: "Rp 400.000",
        image: "images/parcel4.jpg",
        description: "Parcel dengan design metalik elegan, cocok untuk hadiah tahun baru dengan isi champagne mini dan snack premium."
    },
    {
        id: 5,
        name: "Parcel Lebaran Ekonomis",
        category: "lebaran",
        price: "Rp 250.000",
        image: "images/parcel5.jpg",
        description: "Parcel Lebaran dengan harga terjangkau namun tetap berkualitas, isi lengkap untuk bersilaturahmi."
    }
];

const productsContainer = document.querySelector('.products-container');
const categoryBtns = document.querySelectorAll('.category-btn');

// Fungsi untuk menampilkan produk
function displayProducts(category = 'all') {
    productsContainer.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = '<p class="no-product">Tidak ada produk dalam kategori ini</p>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product-card';
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <span class="price">${product.price}</span>
                <a href="https://wa.me/6281348999917?text=Saya%20tertarik%20dengan%20produk%20${encodeURIComponent(product.name)}%20(%20${encodeURIComponent(product.price)}%20)" 
                   class="cta-button" target="_blank">Pesan via WhatsApp</a>
            </div>
        `;
        productsContainer.appendChild(productElement);
    });
}

// Event listener untuk filter kategori
categoryBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        categoryBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        displayProducts(this.dataset.category);
    });
});

// Tampilkan semua produk saat pertama kali load
displayProducts();