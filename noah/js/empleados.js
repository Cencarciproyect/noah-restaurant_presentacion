document.addEventListener('DOMContentLoaded', () => {
    
    let todasLasReservas = []; // Guardamos todas las reservas aquí para poder filtrarlas
// ==========================================
    // 0. GUARDIA DE SEGURIDAD (LOGIN CHECK)
    // ==========================================
    if (localStorage.getItem('noah_logged_in') !== 'true') {
        alert("Acceso denegado. Debes iniciar sesión.");
        window.location.href = 'login.html';
        return; 
    }
    // Función creadora de tarjetas
    function renderGrid(containerId, listaReservas) {
        const container = document.getElementById(containerId);
        container.innerHTML = ''; 

        if (listaReservas.length === 0) {
            container.innerHTML = '<p class="empty-msg">No hay reservas aquí.</p>';
            return;
        }

        listaReservas.forEach(res => {
            const zonaTexto = res.zona === 'salon' ? 'Salón Principal' : 'Terraza';
            const fechaParts = res.fecha.split('-');
            const fechaFormat = `${fechaParts[2]}/${fechaParts[1]}/${fechaParts[0]}`;

            const card = document.createElement('div');
            card.className = `res-card`;
            card.innerHTML = `
                <div class="res-header">
                    <h3 class="res-name">${res.nombre}</h3>
                    <span class="res-zone">${zonaTexto}</span>
                </div>
                
                <div class="badge ${res.estado}"><i class="fas fa-circle" style="font-size: 0.5rem; margin-right: 5px;"></i> ${res.estado.toUpperCase()}</div>
                
                <div class="res-details">
                    <div><i class="fas fa-phone"></i> ${res.telefono || 'Sin teléfono'}</div>
                    <div><i class="far fa-calendar"></i> ${fechaFormat}</div>
                    <div><i class="far fa-clock"></i> ${res.hora}</div>
                    <div><i class="fas fa-user-friends"></i> ${res.personas} personas</div>
                </div>

                <select class="action-select" onchange="cambiarEstadoReserva(${res.id}, this.value)">
                    <option value="pendiente" ${res.estado === 'pendiente' ? 'selected' : ''}>Pendiente (Esperando)</option>
                    <option value="completada" ${res.estado === 'completada' ? 'selected' : ''}>En Mesa (Completada)</option>
                    <option value="cancelada" ${res.estado === 'cancelada' ? 'selected' : ''}>Cancelada (No asistió)</option>
                </select>
            `;
            container.appendChild(card);
        });
    }

    // EL BUSCADOR INTELIGENTE
    window.aplicarFiltro = function() {
        const buscador = document.getElementById('buscador-reservas');
        if(!buscador) return;
        
        const termino = buscador.value.toLowerCase(); // Lo que el mesero escribe
        
        // Filtramos las reservas por nombre o por teléfono
        const reservasFiltradas = todasLasReservas.filter(r => 
            r.nombre.toLowerCase().includes(termino) || 
            (r.telefono && r.telefono.includes(termino))
        );

        // Separamos las filtradas en sus 3 secciones
        renderGrid('grid-pendientes', reservasFiltradas.filter(r => r.estado === 'pendiente'));
        renderGrid('grid-completadas', reservasFiltradas.filter(r => r.estado === 'completada'));
        renderGrid('grid-canceladas', reservasFiltradas.filter(r => r.estado === 'cancelada'));
    };

    // Función principal para buscar datos
    function cargarReservas() {
        fetch('api_reservas.php')
            .then(res => res.json())
            .then(reservas => {
                todasLasReservas = reservas;
                aplicarFiltro(); // Aplicamos filtros inmediatamente
            })
            .catch(error => console.error("Error:", error));
    }

    // Función para cambiar estado en MySQL
    window.cambiarEstadoReserva = function(idReserva, nuevoEstado) {
        fetch('api_reservas.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ accion: 'cambiar_estado', id: idReserva, estado: nuevoEstado })
        })
        .then(res => res.json())
        .then(data => {
            if(data.success) cargarReservas(); 
            else alert("Error al actualizar la reserva.");
        });
    };

    // Escuchamos cada vez que el mesero teclea algo en el buscador
    const inputBuscador = document.getElementById('buscador-reservas');
    if(inputBuscador) {
        inputBuscador.addEventListener('input', aplicarFiltro);
    }

    // Arrancamos el motor
    cargarReservas();
    setInterval(cargarReservas, 30000); // Recarga automática cada 30 seg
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