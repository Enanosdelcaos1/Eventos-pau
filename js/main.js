document.addEventListener('DOMContentLoaded', () => {
    const miBoton = document.createElement('button');
    miBoton.textContent = "Soy un botón";
    miBoton.classList.add('mi-super-boton'); 
    
    document.body.appendChild(miBoton);

    miBoton.addEventListener('click', () => {
        miBoton.textContent = "Hemos hecho click en el botón";
    });

    miBoton.addEventListener('mouseleave', () => {
        miBoton.textContent = "No estoy en el botón";
    });

    miBoton.addEventListener('mouseenter', () => {
        if (miBoton.textContent === "No estoy en el botón") {
            miBoton.textContent = "Soy un botón";
        }
    });
});
