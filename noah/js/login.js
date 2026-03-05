document.addEventListener('DOMContentLoaded', () => {
    
    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('login-error');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btnSubmit = loginForm.querySelector('button[type="submit"]');
            const textoOriginal = btnSubmit.innerText;
            btnSubmit.innerText = "Verificando...";
            errorMsg.style.display = 'none'; // Ocultamos errores previos
            
            const usuario = document.getElementById('user').value.trim();
            const pass = document.getElementById('pass').value.trim();
            
            // Enviamos los datos al portero PHP
            fetch('api_login.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuario: usuario, password: pass })
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    // Guardamos una marca temporal de seguridad en el navegador
                    localStorage.setItem('noah_logged_in', 'true');
                    localStorage.setItem('noah_rol', data.rol);
                    
                    // Abrimos la puerta correcta según quién sea
                    if (data.rol === 'admin') {
                        window.location.href = 'admin.html';
                    } else if (data.rol === 'mesero') {
                        window.location.href = 'empleados.html';
                    }
                } else {
                    // Rechazado: Mostramos el mensaje de error de MySQL
                    errorMsg.innerText = data.error;
                    errorMsg.style.display = 'block';
                    btnSubmit.innerText = textoOriginal;
                }
            })
            .catch(err => {
                console.error("Error de login:", err);
                errorMsg.innerText = "Error de conexión con el servidor.";
                errorMsg.style.display = 'block';
                btnSubmit.innerText = textoOriginal;
            });
        });
    }
});