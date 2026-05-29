const formulario = document.getElementById("formCotizacion") as HTMLFormElement | null;
const mensaje = document.getElementById("mensaje") as HTMLElement | null;

if (formulario && mensaje) {
    formulario.addEventListener("submit", async (e: SubmitEvent) => {
        e.preventDefault();

        const nombreInput = document.getElementById("nombre") as HTMLInputElement | null;
        const correoInput = document.getElementById("correo") as HTMLInputElement | null;
        const productoInput = document.getElementById("producto") as HTMLTextAreaElement | null;

        if (!nombreInput || !correoInput || !productoInput) {
            mensaje.textContent = "Error: faltan campos en el formulario.";
            return;
        }

        const nombre = nombreInput.value.trim();
        const correo = correoInput.value.trim();
        const producto = productoInput.value.trim();

        if (!nombre || !correo || !producto) {
            mensaje.textContent = "Por favor completa todos los campos.";
            return;
        }

        try {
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

            if (!respuesta.ok) {
                throw new Error("Error en la respuesta del servidor");
            }

            const data = await respuesta.json();

            mensaje.textContent = data.mensaje || "Cotización enviada correctamente.";
            formulario.reset();

        } catch (error) {
            mensaje.textContent = "No se pudo enviar la cotización. Verifica que el servidor esté encendido.";
            console.error(error);
        }
    });
}