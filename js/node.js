const apiURL = "https://api.jikan.moe/v4/seasons/2011/fall?sfw";

        async function cargarAnimes() {
            try {
                const respuesta = await fetch(apiURL);
                const datos = await respuesta.json();

                const tbody = document.querySelector("#animeTable tbody");

                datos.data.forEach(anime => {
                    const fila = document.createElement("tr");

                    const imagen = anime.images?.jpg?.image_url || anime.images?.jpg?.large_imagen_url || "";

                    fila.innerHTML = `
                        <td>${anime.title_english || "No disponible"}</td>
                        <td>${anime.synopsis || "Sinopsis no disponible"}</td>
                        <td>${anime.year || "N/A"}</td>
                        <td>
                            <img src="${imagen}" alt="${anime.title}">
                        </td>
                        <td>${anime.episodes || "N/A"}</td>
                    `;

                    tbody.appendChild(fila);
                });

            } catch (error) {
                console.error("Error al cargar:", error);
            }
        }

        cargarAnimes();