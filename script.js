let cart = [];
let cartCount = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✓ Pridané!';
    btn.style.background = '#27ae60';
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '#3498db';
    }, 1000);
}

function showCart() {
    if (cart.length === 0) {
        alert('Košík je prázdny!');
        return;
    }
    let total = 0;
    let message = 'Váš košík:\n\n';
    cart.forEach(item => {
        message += `• ${item.name} - ${item.price} €\n`;
        total += item.price;
    });
    message += `\nCelkom: ${total} €`;
    alert(message);
}

document.getElementById('cart-icon').addEventListener('click', showCart);
