document.addEventListener('DOMContentLoaded', () => {
    
    let platos = []; 
    let categoriasDB = []; 
// ==========================================
    // 0. GUARDIA DE SEGURIDAD (LOGIN CHECK)
    // ==========================================
    if (localStorage.getItem('noah_logged_in') !== 'true' || localStorage.getItem('noah_rol') !== 'admin') {
        alert("Acceso denegado. Debes iniciar sesión como Administrador.");
        window.location.href = 'login.html';
        return; // Detiene la carga del resto del código
    }
    // ==========================================
    // 1. CARGAR DATOS DESDE MYSQL (API)
    // ==========================================
    window.cargarCategorias = function() {
        fetch('api_categorias.php').then(res => res.json()).then(datos => {
            categoriasDB = datos;
            const select = document.getElementById('p-cat');
            if(select) {
                select.innerHTML = '';
                categoriasDB.forEach(cat => { select.innerHTML += `<option value="${cat.codigo}">${cat.nombre}</option>`; });
            }
            renderListaCategoriasModal(); 
            renderAdminMenu();            
        });
    };

    window.cargarAdminMenu = function() {
        fetch('api_admin_menu.php').then(res => res.json()).then(datos => {
            platos = datos;
            cargarCategorias(); 
        });
    };

    window.cargarAdminResenas = function() {
        fetch('api_resenas.php').then(res => res.json()).then(datos => { renderAdminResenas(datos); });
    };

    window.cargarAdminGaleria = function() {
        fetch('api_galeria.php').then(res => res.json()).then(datos => { renderAdminGaleria(datos); });
    };

    // ==========================================
    // 2. SISTEMA DE TABS
    // ==========================================
    window.cambiarTab = function(panelId, btnElement) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('active'));
        btnElement.classList.add('active');
        document.getElementById(panelId).classList.add('active');
    };

    // ==========================================
    // 3. RENDERIZADO (PINTAR EN PANTALLA)
    // ==========================================
    window.renderAdminMenu = function() {
        const container = document.getElementById('admin-menu-container');
        container.innerHTML = '';
        categoriasDB.forEach(cat => {
            const platosCategoria = platos.filter(p => p.categoria === cat.codigo);
            if (platosCategoria.length > 0) {
                container.innerHTML += `<div class="category-title">${cat.nombre}</div>`;
                const listDiv = document.createElement('div');
                listDiv.className = 'menu-list';
                platosCategoria.forEach(plato => {
                    const estrella = plato.destacado == 1 ? '<i class="fas fa-star"></i>' : '';
                    const opacidad = plato.activo == 1 ? '1' : '0.5';
                    listDiv.innerHTML += `
                        <div class="menu-row" style="opacity: ${opacidad};">
                            <img src="${plato.img}" class="row-img">
                            <div class="row-info"><h4>${plato.nombre} ${estrella}</h4><p>${plato.descripcion}</p></div>
                            <div class="row-price">RD$ ${plato.precio}</div>
                            <div class="row-actions">
                                <button class="btn-icon" title="Editar" onclick="editarPlato(${plato.id})"><i class="fas fa-pen"></i></button>
                                <button class="btn-icon delete" title="Eliminar" onclick="borrarPlato(${plato.id})"><i class="fas fa-trash-alt"></i></button>
                            </div>
                        </div>`;
                });
                container.appendChild(listDiv);
            }
        });
    }

    window.renderAdminResenas = function(resenas) {
        const container = document.getElementById('admin-resenas-container');
        container.innerHTML = '';
        resenas.forEach(res => {
            let estrellasHTML = '';
            for(let i=0; i<5; i++) { estrellasHTML += i < res.estrellas ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>'; }
            const fotoPerfil = res.img || `https://ui-avatars.com/api/?name=${res.nombre}&background=c9a227&color=000`;
            container.innerHTML += `
                <div class="menu-row">
                    <img src="${fotoPerfil}" class="review-avatar">
                    <div class="row-info"><h4>${res.nombre}</h4><div class="review-stars">${estrellasHTML}</div><p>"${res.comentario}"</p></div>
                    <div class="row-actions"><button class="btn-icon delete" onclick="borrarResena(${res.id})"><i class="fas fa-trash-alt"></i></button></div>
                </div>`;
        });
    }

 window.renderAdminGaleria = function(galeria) {
        const container = document.getElementById('admin-galeria-container');
        container.className = ''; 
        const pendientes = galeria.filter(g => g.estado === 'pendiente');
        const aprobadas = galeria.filter(g => g.estado !== 'pendiente');

        let html = '';

        // SECCIÓN PENDIENTES MEJORADA (Muestra foto + comentario)
        if (pendientes.length > 0) {
            html += `<div class="category-title title-pending" style="width: 100%; margin-top: 10px; margin-bottom: 15px;"><i class="fas fa-exclamation-circle"></i> FOTOS PENDIENTES DE REVISIÓN</div>`;
            html += `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; margin-bottom: 40px;">`;
            
            pendientes.forEach(imgData => {
                html += `
                    <div class="admin-res-card" style="background: #111; border: 2px solid #e74c3c; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column;">
                        <div style="aspect-ratio: 1/1; overflow: hidden;">
                            <img src="${imgData.img}" alt="Pendiente" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                        
                        <div style="padding: 15px; flex-grow: 1; border-top: 1px solid #333;">
                            <p style="color: #eee; font-size: 0.9rem; margin: 0; line-height: 1.4;">"${imgData.comentario || 'Sin comentario.'}"</p>
                        </div>

                        <div style="background: rgba(0,0,0,0.9); padding: 15px; display: flex; justify-content: space-around; border-top: 1px solid #333;">
                            <button onclick="aprobarImagen(${imgData.id})" style="background: #2ecc71; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: bold; transition: 0.3s;"><i class="fas fa-check"></i> Aprobar Todo</button>
                            <button onclick="borrarImagen(${imgData.id})" style="background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: bold; transition: 0.3s;"><i class="fas fa-times"></i> Rechazar</button>
                        </div>
                    </div>`;
            });
            html += `</div>`;
        }

        // SECCIÓN PUBLICADAS (Igual pero con object-fit uniforme)
        html += `<div class="category-title" style="width: 100%; margin-top: 10px; margin-bottom: 15px;"><i class="fas fa-check-circle"></i> FOTOS PUBLICADAS EN WEB</div>`;
        html += `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px;">`;
        aprobadas.forEach(imgData => {
            html += `
                <div style="position: relative; border-radius: 8px; overflow: hidden; aspect-ratio: 1/1; border: 1px solid #333;">
                    <img src="${imgData.img}" style="width: 100%; height: 100%; object-fit: cover;">
                    <button onclick="borrarImagen(${imgData.id})" style="position: absolute; top: 10px; right: 10px; background: #e74c3c; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; transition: 0.3s;"><i class="fas fa-trash-alt"></i></button>
                </div>`;
        });
        html += `</div>`;

        container.innerHTML = html;
    };

    // ==========================================
    // 4. ACCIONES (MYSQL)
    // ==========================================
    window.aprobarImagen = function(id) { fetch('api_galeria.php', { method: 'POST', body: JSON.stringify({ accion: 'aprobar', id: id }) }).then(()=> cargarAdminGaleria()); };
    window.borrarImagen = function(id) { if(confirm('¿Borrar imagen?')) fetch('api_galeria.php', { method: 'POST', body: JSON.stringify({ accion: 'borrar', id: id }) }).then(()=> cargarAdminGaleria()); };
    window.borrarResena = function(id) { if(confirm('¿Borrar reseña?')) fetch('api_resenas.php', { method: 'POST', body: JSON.stringify({ accion: 'borrar', id: id }) }).then(()=> cargarAdminResenas()); };

    document.getElementById('form-resena').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = { nombre: document.getElementById('r-nombre').value, estrellas: document.getElementById('r-estrellas').value, comentario: document.getElementById('r-comentario').value, img: document.getElementById('r-img').value };
        fetch('api_resenas.php', { method: 'POST', body: JSON.stringify(data) }).then(()=> { cerrarModalResena(); cargarAdminResenas(); });
    });

    document.getElementById('form-galeria').addEventListener('submit', (e) => {
        e.preventDefault();
        fetch('api_galeria.php', { method: 'POST', body: JSON.stringify({ img: document.getElementById('g-img').value, estado: 'aprobado' }) }).then(()=> { cerrarModalGaleria(); cargarAdminGaleria(); });
    });

    // ==========================================
    // 5. INICIALIZAR MODALES Y CATEGORÍAS
    // ==========================================
    window.abrirModalMenu = () => document.getElementById('modal-menu').classList.add('active');
    window.cerrarModalMenu = () => { document.getElementById('modal-menu').classList.remove('active'); document.getElementById('form-plato').reset(); document.getElementById('p-id').value = ''; document.getElementById('modal-title-menu').innerText = 'Nuevo Plato'; document.getElementById('btn-submit-menu').innerText = 'Crear'; };
    
    window.abrirModalResena = () => document.getElementById('modal-resena').classList.add('active');
    window.cerrarModalResena = () => { document.getElementById('modal-resena').classList.remove('active'); document.getElementById('form-resena').reset(); };
    
    window.abrirModalGaleria = () => document.getElementById('modal-galeria').classList.add('active');
    window.cerrarModalGaleria = () => { document.getElementById('modal-galeria').classList.remove('active'); document.getElementById('form-galeria').reset(); };

    window.abrirModalCategorias = () => document.getElementById('modal-categorias').classList.add('active');
    window.cerrarModalCategorias = () => { document.getElementById('modal-categorias').classList.remove('active'); document.getElementById('form-categoria').reset(); document.getElementById('c-id').value = ''; document.getElementById('c-codigo-viejo').value = ''; document.getElementById('btn-submit-cat').innerText = 'Guardar'; };

    window.renderListaCategoriasModal = function() {
        const container = document.getElementById('lista-categorias-container');
        if(!container) return;
        container.innerHTML = '';
        categoriasDB.forEach(cat => {
            container.innerHTML += `
                <div style="display: flex; justify-content: space-between; align-items: center; background: #000; padding: 12px; border-radius: 6px; border: 1px solid #333;">
                    <strong style="color: white; font-size: 0.9rem;">${cat.nombre}</strong>
                    <div>
                        <button class="btn-icon" title="Editar" onclick="editarCategoria(${cat.id}, '${cat.codigo}', '${cat.nombre}')"><i class="fas fa-pen"></i></button>
                        <button class="btn-icon delete" title="Eliminar" onclick="borrarCategoria('${cat.codigo}')"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </div>`;
        });
    };

    document.getElementById('form-categoria').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = { id_editar: document.getElementById('c-id').value, codigo_viejo: document.getElementById('c-codigo-viejo').value, nombre: document.getElementById('c-nombre').value };
        fetch('api_categorias.php', { method: 'POST', body: JSON.stringify(data) }).then(()=> { cerrarModalCategorias(); cargarAdminMenu(); });
    });

    window.editarCategoria = function(id, codigo, nombre) { document.getElementById('c-id').value = id; document.getElementById('c-codigo-viejo').value = codigo; document.getElementById('c-nombre').value = nombre; document.getElementById('btn-submit-cat').innerText = 'Actualizar'; };
    window.borrarCategoria = function(codigo) { if(confirm('¿Seguro?')) { fetch('api_categorias.php', { method: 'POST', body: JSON.stringify({ accion: 'borrar', codigo: codigo }) }).then(()=> cargarAdminMenu()); } };

    // ==========================================
    // 6. GUARDAR/EDITAR/BORRAR PLATOS (MYSQL)
    // ==========================================
    document.getElementById('form-plato').addEventListener('submit', (e) => {
        e.preventDefault();
        const platoData = { id: document.getElementById('p-id').value, nombre: document.getElementById('p-nombre').value, descripcion: document.getElementById('p-desc').value, precio: document.getElementById('p-precio').value, categoria: document.getElementById('p-cat').value, img: document.getElementById('p-img').value || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=600&fit=crop', destacado: document.getElementById('p-destacado').checked, activo: document.getElementById('p-activo').checked };
        fetch('api_admin_menu.php', { method: 'POST', body: JSON.stringify(platoData) }).then(()=> { cerrarModalMenu(); cargarAdminMenu(); });
    });

    window.editarPlato = function(id) {
        const plato = platos.find(p => p.id == id);
        if(!plato) return;
        document.getElementById('p-id').value = plato.id; document.getElementById('p-nombre').value = plato.nombre; document.getElementById('p-desc').value = plato.descripcion; document.getElementById('p-precio').value = plato.precio; document.getElementById('p-cat').value = plato.categoria; document.getElementById('p-img').value = plato.img; document.getElementById('p-destacado').checked = (plato.destacado == 1); document.getElementById('p-activo').checked = (plato.activo == 1);
        document.getElementById('modal-title-menu').innerText = 'Editar Plato'; document.getElementById('btn-submit-menu').innerText = 'Guardar Cambios'; abrirModalMenu();
    };

    window.borrarPlato = function(id) { if(confirm('¿Seguro?')) { fetch('api_admin_menu.php', { method: 'POST', body: JSON.stringify({ accion: 'borrar', id: id }) }).then(()=> cargarAdminMenu()); } };

    // Arrancar Motores Principales
    cargarAdminMenu();
    cargarAdminResenas();
    cargarAdminGaleria();
});
// ==========================================
// CERRAR SESIÓN
// ==========================================
window.cerrarSesion = function(e) {
    if(e) e.preventDefault();
    localStorage.removeItem('noah_logged_in');
    localStorage.removeItem('noah_rol');
    window.location.href = 'login.html';
};

// Buscamos los botones de salir y les conectamos la función
const btnLogoutAdmin = document.querySelector('.btn-logout');
if (btnLogoutAdmin) {
    btnLogoutAdmin.addEventListener('click', cerrarSesion);
}