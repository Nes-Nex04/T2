console.log("Bienvenido a la página del espacio");

window.addEventListener('load', function() {
    alert("¡Explora el universo con nosotros!");
});

const button = document.getElementById('galeriaBtn');
if (button) {
    button.addEventListener('click', function() {
        alert("¡El espacio es infinito y fascinante!");
    });
}
