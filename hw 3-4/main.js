const productsContainer = document.getElementById('products');
let allProducts = [];

fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => {
    allProducts = data;
    renderProducts(allProducts);
});

function renderProducts(products) {
    productsContainer.innerHTML = '';
    products.map(product => {
    const div = document.createElement('div');
    div.className = 'product';

    div.innerHTML = `
        <h3>${product.title}</h3>
        <img src="${product.image}" alt="">
        <p>Цена: ${product.price} $</p>
        <button onclick="addToCart(${product.id})">Добавить в корзину</button>
        <button onclick="editProduct(${product.id})">Редактировать</button>
        `;

        productsContainer.appendChild(div);
    });
}



document.getElementById('createForm').addEventListener('submit', e => {
    e.preventDefault();

const newProduct = {
    title: title.value,
    description: description.value,
    price: price.value
};

fetch('https://fakestoreapi.com/products', {
    method: 'POST',
    body: JSON.stringify(newProduct),
    headers: {
    'Content-Type': 'application/json'
}
    })
    .then(res => res.json())
    .then(() => {
        alert('Товар успешно добавлен');
    });
});




function editProduct(id) {
    const newPrice = prompt('Введите новую цену');
    if (!newPrice) return;

    fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ price: newPrice }),
        headers: {
        'Content-Type': 'application/json'
    }
    })
        .then(res => res.json())
        .then(() => {
        alert('Цена обновлена');
    });
}




function filterProducts() {
    const min = Number(document.getElementById('minPrice').value) || 0;
    const max = Number(document.getElementById('maxPrice').value) || Infinity;

    const filtered = allProducts.filter(p =>
    p.price >= min && p.price <= max
    );

    renderProducts(filtered);
}

