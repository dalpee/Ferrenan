const formulario = document.getElementById("formCotizacion");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const producto = document.getElementById("producto").value;

    try{
        const respuesta = await fetch("http://localhost:3000/cotizacion", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombre,
                correo,
                producto
            })
        });

        const data = await respuesta.json();

        mensaje.textContent = data.mensaje || "Cotización enviada correctamente.";
        formulario.reset();

    }catch(error){
        mensaje.textContent = "No se pudo enviar la cotización. Revisa que el servidor esté encendido.";
        console.error(error);
    }
});