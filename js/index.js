const cajita = document.getElementById("cajita")

const foto = document.createElement("img");
const nombre = document.createElement("h1");
const correo = document.createElement("p");
const pais = document.createElement("p");
const boton = document.createElement("button");

boton.textContent = "Nuevo Usuario";

cajita.appendChild(foto);
cajita.appendChild(nombre);
cajita.appendChild(correo);
cajita.appendChild(pais);
cajita.appendChild(boton);

async function Perfilramdom() {
    try {
        const peticion = await fetch("https://randomuser.me/api/ ")
        const respuesta = await peticion.json();

        const perfil = respuesta.results[0];

        foto.src = perfil.picture.large;
        nombre.textContent = `${perfil.name.first} ${perfil.name.last}`;
        correo.textContent = `Correo: ${perfil.email}`;
        pais.textContent = `País: ${perfil.location.country}`;

    } catch (error) {
        console.log("La conexion fallo");
    }


}

Perfilramdom()
boton.addEventListener("click", Perfilramdom)