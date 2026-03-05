document.addEventListener('DOMContentLoaded', () => {

    // 1. OCULTAR LOADER
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }
    }, 1000);

    // 2. RENDERIZAR MENÚ
    const menuGrid = document.getElementById('menu-grid');
    const filterContainer = document.getElementById('contenedor-filtros');
    let platos = []; 

    function cargarCategoriasPublicas() {
        fetch('api_categorias.php').then(res => res.json()).then(categorias => {
            if (!filterContainer) return;
            filterContainer.innerHTML = `<button class="filter-btn active" data-filter="todos">Todo</button>`;
            categorias.forEach(cat => { filterContainer.innerHTML += `<button class="filter-btn" data-filter="${cat.codigo}">${cat.nombre}</button>`; });
            activarBotonesFiltro();
        }).catch(error => console.error(error));
    }

    function cargarMenu() {
        fetch('api_menu.php').then(res => res.json()).then(datosSQL => {
            platos = datosSQL; 
            renderMenu('todos'); 
        }).catch(error => console.error(error));
    }

    function renderMenu(filtro = 'todos') {
        if (!menuGrid) return; 
        menuGrid.innerHTML = '';
        const filtrados = filtro === 'todos' ? platos : platos.filter(p => p.categoria === filtro);
        
        if (filtrados.length === 0) {
            menuGrid.innerHTML = '<p style="color: white; text-align: center; width: 100%; grid-column: 1 / -1;">No hay platos disponibles en esta categoría aún.</p>';
            return;
        }

        filtrados.forEach(plato => {
            const item = document.createElement('div');
            item.className = 'menu-item';
            const estrella = plato.destacado == 1 ? '<i class="fas fa-star" style="color: var(--gold); font-size: 0.8rem; margin-left: 8px;"></i>' : '';
            item.innerHTML = `
                <img src="${plato.img}" alt="${plato.nombre}" class="menu-img">
                <div class="menu-overlay"></div>
                <div class="menu-info">
                    <div class="menu-text">
                        <span class="menu-category">${plato.categoria.toUpperCase().replace('_', ' ')}</span>
                        <h3>${plato.nombre} ${estrella}</h3>
                        <p>${plato.descripcion}</p>
                    </div>
                    <div class="menu-price">RD$ ${plato.precio}</div>
                </div>
            `;
            menuGrid.appendChild(item);
        });
    }

    function activarBotonesFiltro() {
        const botonesFiltro = document.querySelectorAll('.filter-btn');
        botonesFiltro.forEach(btn => {
            btn.addEventListener('click', (e) => {
                botonesFiltro.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                renderMenu(e.target.dataset.filter);
            });
        });
    }

    cargarCategoriasPublicas();
    cargarMenu();

    // 3. RENDERIZAR GALERÍA
    function cargarGaleriaPublica() {
        const galleryContainer = document.querySelector('.masonry-grid');
        if (!galleryContainer) return;

        fetch('api_galeria.php')
        .then(res => res.json())
        .then(imagenes => {
            galleryContainer.innerHTML = ''; 
            const aprobadas = imagenes.filter(img => img.estado === 'aprobado');
            
            if(aprobadas.length === 0) {
                galleryContainer.innerHTML = '<p style="color:white; text-align:center; grid-column: 1/-1;">Aún no hay momentos compartidos.</p>';
                return;
            }

            aprobadas.forEach(item => {
                galleryContainer.innerHTML += `
                    <div class="galeria-card-public">
                        <div class="masonry-item" onclick="abrirLightbox('${item.img}')">
                            <img src="${item.img}" alt="Momento Noah" class="masonry-img">
                            <div class="masonry-overlay"><div class="plus-btn">+</div></div>
                        </div>
                        <div class="galeria-info-public">
                            <p class="galeria-comentario-public">${item.comentario || 'Sin comentario.'}</p>
                        </div>
                    </div>
                `;
            });
        }).catch(e => console.error("Error galería:", e));
    }
    cargarGaleriaPublica();

    // 4. RENDERIZAR RESEÑAS
    function cargarResenasPublicas() {
        const reviewsContainer = document.querySelector('.reviews-grid');
        const overallRatingContainer = document.querySelector('.overall-rating');
        if (!reviewsContainer) return;

        fetch('api_resenas.php')
        .then(res => res.json())
        .then(resenas => {
            reviewsContainer.innerHTML = '';
            let totalStars = 0;

            if(resenas.length === 0) {
                reviewsContainer.innerHTML = '<p style="color:white; text-align: center; width: 100%; grid-column: 1/-1;">Aún no hay testimonios.</p>';
                if(overallRatingContainer) overallRatingContainer.style.display = 'none';
                return;
            }

            resenas.forEach(res => {
                totalStars += parseInt(res.estrellas);
                let estrellasHTML = '';
                for(let i=0; i<5; i++) { estrellasHTML += i < res.estrellas ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>'; }
                
                // Formateamos el nombre para que la API de la foto no se rompa si tiene espacios
                const nombreSeguro = encodeURIComponent(res.nombre);
                const fotoPerfil = res.img || `https://ui-avatars.com/api/?name=${nombreSeguro}&background=c9a227&color=000`;

                reviewsContainer.innerHTML += `
                    <div class="review-card">
                        <div class="stars-small">${estrellasHTML}</div>
                        <p class="review-text">"${res.comentario}"</p>
                        <div class="review-author">
                            <img src="${fotoPerfil}" alt="${res.nombre}" class="author-avatar">
                            <div class="author-info">
                                <h4>${res.nombre}</h4>
                                <span>Cliente verificado</span>
                            </div>
                        </div>
                    </div>
                `;
            });

            if (overallRatingContainer) {
                overallRatingContainer.style.display = 'flex';
                let average = (totalStars / resenas.length).toFixed(1);
                let fullStars = Math.floor(average);
                let halfStar = (average - fullStars) >= 0.5;
                let emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
                
                let starsHTML = '';
                for(let i=0; i<fullStars; i++) starsHTML += '<i class="fas fa-star"></i>';
                if(halfStar) starsHTML += '<i class="fas fa-star-half-alt"></i>';
                for(let i=0; i<emptyStars; i++) starsHTML += '<i class="far fa-star"></i>';

                overallRatingContainer.innerHTML = `
                    <div class="stars">${starsHTML}</div>
                    <span class="rating-number">${average}</span>
                    <span class="rating-count">(${resenas.length} reseñas)</span>
                `;
            }
        }).catch(err => {
            console.error("Error al cargar reseñas:", err);
            reviewsContainer.innerHTML = '<p style="color:#e74c3c; text-align: center; width: 100%; grid-column: 1/-1;">Error de conexión.</p>';
        });
    }
    cargarResenasPublicas();

    // 5. SISTEMA DE RESERVAS
    const formReserva = document.getElementById('res-form');
    if (formReserva) {
        formReserva.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const btnReserva = formReserva.querySelector('button[type="submit"]');
            btnReserva.innerText = "PROCESANDO..."; 
            
            const reservaData = {
                nombre: document.getElementById('res-name').value,
                telefono: document.getElementById('res-phone').value,
                fecha: document.getElementById('res-date').value,
                hora: document.getElementById('res-time').value,
                personas: document.getElementById('res-people').value,
                zona: document.getElementById('res-zona').value
            };
            
            fetch('api_reservas.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(reservaData)
            })
            .then(res => res.json())
            .then(data => {
                if(data.success) {
                    alert('¡Reserva confirmada! Te esperamos en Noah Restaurant.');
                    const zonaTexto = reservaData.zona === 'salon' ? 'Salón Principal' : 'Terraza';
                    const mensaje = `Hola Noah Restaurant, deseo confirmar mi reserva.%0A%0A*Nombre:* ${reservaData.nombre}%0A*Teléfono:* ${reservaData.telefono}%0A*Fecha:* ${reservaData.fecha}%0A*Hora:* ${reservaData.hora}%0A*Personas:* ${reservaData.personas}%0A*Zona:* ${zonaTexto}`;
                    const numeroWA = "18292577638"; 
                    window.open(`https://wa.me/${numeroWA}?text=${mensaje}`, '_blank');
                    formReserva.reset();
                } else {
                    alert('Hubo un problema al guardar la reserva.');
                }
                btnReserva.innerText = "RESERVAR AHORA";
            }).catch(error => {
                console.error("Error:", error);
                btnReserva.innerText = "RESERVAR AHORA";
            });
        });
    }

    // 6. VALIDACIÓN Y ENVÍO DE FOTO DEL CLIENTE
    const formClienteFoto = document.getElementById('form-cliente-foto');
    const textAreaComentario = document.getElementById('c-foto-comentario');
    const countDisplay = document.getElementById('conteo-palabras');
    const MINIMO_PALABRAS = 5; 

    if(textAreaComentario && countDisplay) {
        textAreaComentario.addEventListener('input', function() {
            const texto = this.value.trim();
            const palabras = texto === "" ? 0 : texto.split(/\s+/).filter(p => p.length > 0).length;
            countDisplay.innerText = `${palabras} palabras`;
            countDisplay.style.color = (palabras >= MINIMO_PALABRAS) ? '#2ecc71' : '#e74c3c';
        });
    }

    if (formClienteFoto) {
        formClienteFoto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const texto = textAreaComentario ? textAreaComentario.value.trim() : "";
            const palabras = texto === "" ? 0 : texto.split(/\s+/).filter(p => p.length > 0).length;

            if (textAreaComentario && palabras < MINIMO_PALABRAS) {
                alert(`¡Por favor! Tu comentario es muy corto. Escribe al menos ${MINIMO_PALABRAS} palabras sobre tu experiencia.`);
                textAreaComentario.focus();
                return; 
            }

            const fileInput = document.getElementById('c-foto-file');
            const file = fileInput.files[0];
            if (!file) {
                alert("Por favor selecciona una imagen primero.");
                return;
            }
            
            const formData = new FormData();
            formData.append('imagen', file);
            formData.append('comentario', texto);

            const btnSubmit = formClienteFoto.querySelector('.btn-submit-public');
            const textoOriginal = btnSubmit.innerText;
            btnSubmit.innerText = "Subiendo Momentos...";
            btnSubmit.disabled = true;

            fetch('api_galeria.php', {
                method: 'POST',
                body: formData 
            })
            .then(res => res.json())
            .then(data => {
                if(data.success) {
                    alert('¡Gracias de corazón! Tu momento Noah ha sido enviado y está en revisión.');
                    cerrarModalClienteFoto();
                } else {
                    alert('Hubo un error: ' + data.error);
                }
                btnSubmit.innerText = textoOriginal;
                btnSubmit.disabled = false;
            }).catch(err => {
                console.error("Error:", err);
                alert("Hubo un error de conexión.");
                btnSubmit.innerText = textoOriginal;
                btnSubmit.disabled = false;
            });
        });
    }

    // 7. ESTRELLAS Y ENVÍO DE RESEÑAS
    const stars = document.querySelectorAll('#star-selector i');
    if(stars.length > 0) {
        stars.forEach(star => {
            star.addEventListener('click', (e) => {
                let val = parseInt(e.target.dataset.val);
                document.getElementById('c-resena-estrellas').value = val;
                stars.forEach(s => {
                    if(parseInt(s.dataset.val) <= val) {
                        s.classList.remove('far');
                        s.classList.add('fas');
                    } else {
                        s.classList.remove('fas');
                        s.classList.add('far');
                    }
                });
            });
        });
    }

    const formClienteResena = document.getElementById('form-cliente-resena');
    if (formClienteResena) {
        formClienteResena.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const data = {
                nombre: document.getElementById('c-resena-nombre').value,
                estrellas: document.getElementById('c-resena-estrellas').value,
                comentario: document.getElementById('c-resena-comentario').value,
                img: '' 
            };

            const btnSubmit = formClienteResena.querySelector('.btn-submit-public');
            const textoOriginal = btnSubmit.innerText;
            btnSubmit.innerText = "Enviando...";
            btnSubmit.disabled = true;

            fetch('api_resenas.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(res => res.json())
            .then(dataResponse => {
                if(dataResponse.success) {
                    alert('¡Gracias por compartir tu experiencia con nosotros!');
                    cerrarModalClienteResena();
                    cargarResenasPublicas(); // Actualizamos la lista sin recargar toda la página
                } else {
                    alert('Hubo un error: ' + dataResponse.error);
                }
                btnSubmit.innerText = textoOriginal;
                btnSubmit.disabled = false;
            }).catch(err => {
                console.error("Error:", err);
                alert("Hubo un error de conexión.");
                btnSubmit.innerText = textoOriginal;
                btnSubmit.disabled = false;
            });
        });
    }

}); // FIN DEL DOMContentLoaded

// ==========================================
// 8. FUNCIONES GLOBALES (Modales y Lightbox)
// ==========================================
window.abrirLightbox = function(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    if (lightbox && lightboxImg) {
        lightbox.style.display = 'flex';
        lightboxImg.src = imageSrc;
        document.body.style.overflow = 'hidden'; 
    }
};

window.cerrarLightbox = function() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; 
    }
};

const lightboxElement = document.getElementById('lightbox');
if (lightboxElement) {
    lightboxElement.addEventListener('click', function(e) {
        if (e.target === this) cerrarLightbox();
    });
}

window.abrirModalClienteFoto = function() {
    const modal = document.getElementById('modal-cliente-foto');
    if(modal) { modal.classList.remove('hidden'); modal.style.display = 'flex'; }
};

window.cerrarModalClienteFoto = function() {
    const modal = document.getElementById('modal-cliente-foto');
    const form = document.getElementById('form-cliente-foto');
    if(modal) { modal.classList.add('hidden'); modal.style.display = 'none'; }
    if(form) form.reset();
    const countDisplay = document.getElementById('conteo-palabras');
    if(countDisplay) { countDisplay.innerText = "0 palabras"; countDisplay.style.color = '#888'; }
};

window.abrirModalClienteResena = function() {
    const modal = document.getElementById('modal-cliente-resena');
    if(modal) { modal.classList.remove('hidden'); modal.style.display = 'flex'; }
};

window.cerrarModalClienteResena = function() {
    const modal = document.getElementById('modal-cliente-resena');
    const form = document.getElementById('form-cliente-resena');
    if(modal) { modal.classList.add('hidden'); modal.style.display = 'none'; }
    if(form) {
        form.reset();
        const inputEstrellas = document.getElementById('c-resena-estrellas');
        if(inputEstrellas) inputEstrellas.value = 5;
        document.querySelectorAll('#star-selector i').forEach(s => {
            s.classList.remove('far'); s.classList.add('fas');
            
        });
    }
};
