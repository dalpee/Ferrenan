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