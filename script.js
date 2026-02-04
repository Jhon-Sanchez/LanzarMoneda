const monedaImg = document.getElementById("moneda");
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("jugar");

const caraImg = "imagen/cara.png";
const cruzImg = "imagen/cruz.png";

let intervalo;

boton.addEventListener("click", () => {
    const opcionJugador = document.querySelector('input[name="opcion"]:checked');

    if (!opcionJugador) {
        mensaje.textContent = "Debes elegir cara o cruz";
        return;
    }

    mensaje.textContent = "Lanzando la moneda...";
    boton.disabled = true;

    let mostrandoCara = true;

    // Alternar imágenes cada 200 ms
    intervalo = setInterval(() => {
        monedaImg.src = mostrandoCara ? caraImg : cruzImg;
        mostrandoCara = !mostrandoCara;
    }, 200);

    // Tiempo aleatorio entre 1000 y 2000 ms
    const tiempo = Math.floor(Math.random() * 1000) + 1000;

    setTimeout(() => {
        clearInterval(intervalo);

        const resultado = Math.random() < 0.5 ? "cara" : "cruz";
        monedaImg.src = resultado === "cara" ? caraImg : cruzImg;

        if (resultado === opcionJugador.value) {
            mensaje.textContent = "🎉 Has ganado";
        } else {
            mensaje.textContent = "😢 Has perdido";
        }

        boton.disabled = false;
    }, tiempo);
});
