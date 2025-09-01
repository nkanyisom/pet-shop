// Sample data for categories and products
const categories = [
    { id: 'dogs', name: 'Dogs' },
    { id: 'cats', name: 'Cats' },
    { id: 'hamsters', name: 'Hamsters' },
    { id: 'parrots', name: 'Parrots' },
];

const products = {
    dogs: [
        { name: 'Dog Food Premium', price: 299.99, image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80' },
        { name: 'Chew Toy', price: 89.99, image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=400&q=80' },
        { name: 'Dog Bed', price: 499.99, image: 'https://images.unsplash.com/photo-1518715308788-3005759c61d3?auto=format&fit=crop&w=400&q=80' },
        { name: 'Dog Shampoo', price: 109.99, image: 'https://images.unsplash.com/photo-1518715308788-3005759c61d3?auto=format&fit=crop&w=400&q=80' },
        { name: 'Dog Collar', price: 59.99, image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80' },
        { name: 'Dog Leash', price: 79.99, image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
    ],
    cats: [
        { name: 'Cat Litter', price: 129.99, image: 'https://images.unsplash.com/photo-1518715308788-3005759c61d3?auto=format&fit=crop&w=400&q=80' },
        { name: 'Cat Scratching Post', price: 349.99, image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80' },
        { name: 'Cat Food Deluxe', price: 259.99, image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=400&q=80' },
        { name: 'Cat Collar', price: 49.99, image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
        { name: 'Cat Toy Mouse', price: 39.99, image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=400&q=80' },
        { name: 'Cat Blanket', price: 99.99, image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=400&q=80' },
    ],
    hamsters: [
        { name: 'Hamster Wheel', price: 149.99, image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80' },
        { name: 'Hamster Cage', price: 599.99, image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=400&q=80' },
        { name: 'Hamster Food', price: 79.99, image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=400&q=80' },
        { name: 'Hamster Tunnel', price: 89.99, image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80' },
        { name: 'Hamster Bedding', price: 59.99, image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
        { name: 'Hamster Treats', price: 29.99, image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=400&q=80' },
    ],
    parrots: [
        { name: 'Parrot Cage', price: 899.99, image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
        { name: 'Parrot Food', price: 199.99, image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=400&q=80' },
        { name: 'Parrot Toy', price: 119.99, image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=400&q=80' },
        { name: 'Parrot Perch', price: 79.99, image: 'https://images.unsplash.com/photo-1518715308788-3005759c61d3?auto=format&fit=crop&w=400&q=80' },
        { name: 'Parrot Mirror', price: 49.99, image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80' },
        { name: 'Parrot Vitamins', price: 59.99, image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=400&q=80' },
    ],
};

function renderCategories() {
    const catList = document.getElementById('categories');
    catList.innerHTML = '';
    categories.forEach(cat => {
        const li = document.createElement('li');
        li.textContent = cat.name;
        li.onclick = () => renderProducts(cat.id);
        catList.appendChild(li);
    });
}

function renderProducts(categoryId) {
    const productSection = document.getElementById('products');
    productSection.innerHTML = '';
    products[categoryId].forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${prod.image}" alt="${prod.name}">
            <h3>${prod.name}</h3>
            <p>R ${prod.price.toFixed(2)}</p>
        `;
        productSection.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts('dogs'); // Show dogs by default
});
