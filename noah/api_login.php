<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';

$datos = json_decode(file_get_contents('php://input'), true);

if (isset($datos['usuario']) && isset($datos['password'])) {
    
    // Limpiamos el usuario para evitar inyecciones SQL
    $usuario = $conn->real_escape_string($datos['usuario']);
    
    // NO limpiamos la contraseña ingresada, password_verify la necesita exacta
    $password_ingresada = $datos['password']; 

    // 1. Buscamos SOLO por el nombre de usuario
    $sql = "SELECT * FROM usuarios WHERE usuario = '$usuario'";
    $resultado = $conn->query($sql);

    if ($resultado && $resultado->num_rows > 0) {
        $user = $resultado->fetch_assoc();
        
        // 2. Magia Negra: Comparamos la clave escrita con el Hash de MySQL
        if (password_verify($password_ingresada, $user['password'])) {
            // ¡Coinciden! Le damos pase libre
            echo json_encode(["success" => true, "rol" => $user['rol']]);
        } else {
            // Clave incorrecta
            echo json_encode(["success" => false, "error" => "Contraseña incorrecta."]);
        }
    } else {
        // El usuario no existe
        echo json_encode(["success" => false, "error" => "El usuario no existe."]);
    }
} else {
    echo json_encode(["success" => false, "error" => "Por favor, llena todos los campos."]);
}

$conn->close();
?>