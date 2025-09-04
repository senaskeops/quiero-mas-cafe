document.getElementById('btn').addEventListener('click', function() {
  alert('¡bienvenido a la tienda 😎🔥');
});
// Cuando se haga clic en cualquier botón de comprar
const botonesComprar = document.querySelectorAll('.btn-comprar');

botonesComprar.forEach(boton => {
  boton.addEventListener('click', () => {
    alert('¡Producto agregado al carrito! 🛒');
  });
});
