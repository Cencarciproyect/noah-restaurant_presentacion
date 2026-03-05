<?php
require 'conexion.php';

// 1. Vaciamos la tabla de usuarios vieja
$conn->query("TRUNCATE TABLE usuarios");

// 2. Encriptamos las contraseñas usando Bcrypt (El estándar más seguro)
$hash_admin = password_hash('admin', PASSWORD_DEFAULT);
$hash_mesero = password_hash('123', PASSWORD_DEFAULT);

// 3. Guardamos los usuarios con sus armaduras puestas
$sql_admin = "INSERT INTO usuarios (usuario, password, rol) VALUES ('admin', '$hash_admin', 'admin')";
$sql_mesero = "INSERT INTO usuarios (usuario, password, rol) VALUES ('mesero', '$hash_mesero', 'mesero')";

if ($conn->query($sql_admin) && $conn->query($sql_mesero)) {
    echo "<h1>¡Éxito!</h1>";
    echo "<p>Los usuarios han sido encriptados y guardados en la base de datos.</p>";
    echo "<p><strong>Hash del Admin:</strong> " . $hash_admin . "</p>";
    echo "<p style='color:red;'>Por seguridad, ya puedes borrar este archivo (setup_seguridad.php).</p>";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>