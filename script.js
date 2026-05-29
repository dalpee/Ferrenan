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