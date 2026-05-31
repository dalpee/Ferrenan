function crearTabla(){
    const filas = document.getElementById("filas").value;
    const columnas = document.getElementById("columnas").value;
    const resultado = document.getElementById("resultado-tabla");

    if(filas <= 0 || columnas <= 0){
        resultado.innerHTML = "<p>Ingresa una cantidad válida de filas y columnas.</p>";
        return;
    }

    let tabla = "<table>";

    for(let i = 1; i <= filas; i++){
        tabla += "<tr>";

        for(let j = 1; j <= columnas; j++){
            tabla += `<td>Fila ${i}, Col ${j}</td>`;
        }

        tabla += "</tr>";
    }

    tabla += "</table>";

    resultado.innerHTML = tabla;
}

    window.addEventListener("load", function(){
    const loader = document.getElementById("loader");
    const progress = document.getElementById("loaderProgress");

    let width = 0;

    const interval = setInterval(function(){
        width += 5;
        progress.style.width = width + "%";

        if(width >= 100){
            clearInterval(interval);

            setTimeout(function(){
                loader.classList.add("hidden");
            }, 400);
        }
    }, 80);
});

let bannerActual = 0;
const totalBanners = 4;

function mostrarBanner(){
    const track = document.getElementById("bannerTrack");
    const dots = document.querySelectorAll(".dot");

    if(!track){
        return;
    }

    track.style.transform = `translateX(-${bannerActual * 100}%)`;

    dots.forEach(function(dot){
        dot.classList.remove("active");
    });

    if(dots[bannerActual]){
        dots[bannerActual].classList.add("active");
    }
}

function moverBanner(direccion){
    bannerActual += direccion;

    if(bannerActual >= totalBanners){
        bannerActual = 0;
    }

    if(bannerActual < 0){
        bannerActual = totalBanners - 1;
    }

    mostrarBanner();
}

function irBanner(numero){
    bannerActual = numero;
    mostrarBanner();
}

setInterval(function(){
    moverBanner(1);
}, 4000);

document.querySelectorAll(".submenu-productos a").forEach(function(enlace){
    enlace.addEventListener("click", function(e){
        e.preventDefault();

        const idCategoria = this.getAttribute("href");
        const categoria = document.querySelector(idCategoria);

        if(!categoria){
            return;
        }

        document.querySelectorAll(".categoria").forEach(function(item){
            item.removeAttribute("open");
        });

        categoria.setAttribute("open", "");

        categoria.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});