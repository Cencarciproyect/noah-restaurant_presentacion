<?php
// Credenciales por defecto de XAMPP
$servidor = "localhost";
$usuario = "root";
$password = ""; // En XAMPP la contraseña viene vacía por defecto
$base_datos = "noah_db"; // El nombre de la base de datos que creamos

// 1. Intentar establecer la conexión
$conn = new mysqli($servidor, $usuario, $password, $base_datos);

// 2. Comprobar si hubo algún error
if ($conn->connect_error) {
    die("Error crítico: No se pudo conectar a la base de datos. Detalles: " . $conn->connect_error);
}

// 3. Configurar el formato de texto para que las tildes (á, é) y la 'ñ' se guarden bien
$conn->set_charset("utf8mb4");

// OJO: Esta línea de abajo es solo para hacer una prueba.
//echo "¡Conexión a la base de datos de Noah establecida con éxito!";
?>