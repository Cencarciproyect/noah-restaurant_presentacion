<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';

$metodo = $_SERVER['REQUEST_METHOD'];

// Si el método es GET, devolvemos todos los platos (incluso los inactivos para que el admin los vea)
if ($metodo === 'GET') {
    $sql = "SELECT * FROM menu";
    $resultado = $conn->query($sql);
    $platos = array();
    if ($resultado->num_rows > 0) {
        while($fila = $resultado->fetch_assoc()) {
            $platos[] = $fila;
        }
    }
    echo json_encode($platos);
} 
// Si el método es POST, vamos a Crear, Editar o Borrar
elseif ($metodo === 'POST') {
    // Recibimos los datos que nos manda JavaScript en formato JSON
    $datos = json_decode(file_get_contents('php://input'), true);
    
    // 1. ¿Es una orden de BORRAR?
    if (isset($datos['accion']) && $datos['accion'] === 'borrar') {
        $id = $conn->real_escape_string($datos['id']);
        $sql = "DELETE FROM menu WHERE id = $id";
        
        if ($conn->query($sql) === TRUE) {
            echo json_encode(["success" => true, "mensaje" => "Plato eliminado"]);
        } else {
            echo json_encode(["success" => false, "error" => $conn->error]);
        }
    } 
    // 2. ¿Es una orden de EDITAR? (Trae un ID)
    elseif (isset($datos['id']) && $datos['id'] != '') {
        $id = $conn->real_escape_string($datos['id']);
        $nombre = $conn->real_escape_string($datos['nombre']);
        $desc = $conn->real_escape_string($datos['descripcion']);
        $precio = $conn->real_escape_string($datos['precio']);
        $cat = $conn->real_escape_string($datos['categoria']);
        $img = $conn->real_escape_string($datos['img']);
        $destacado = $datos['destacado'] ? 1 : 0;
        $activo = $datos['activo'] ? 1 : 0;

        $sql = "UPDATE menu SET nombre='$nombre', descripcion='$desc', precio='$precio', categoria='$cat', img='$img', destacado=$destacado, activo=$activo WHERE id=$id";
        
        if ($conn->query($sql) === TRUE) {
            echo json_encode(["success" => true, "mensaje" => "Plato actualizado correctamente"]);
        } else {
            echo json_encode(["success" => false, "error" => $conn->error]);
        }
    } 
    // 3. Entonces es una orden de CREAR NUEVO
    else {
        $nombre = $conn->real_escape_string($datos['nombre']);
        $desc = $conn->real_escape_string($datos['descripcion']);
        $precio = $conn->real_escape_string($datos['precio']);
        $cat = $conn->real_escape_string($datos['categoria']);
        $img = $conn->real_escape_string($datos['img']);
        $destacado = $datos['destacado'] ? 1 : 0;
        $activo = $datos['activo'] ? 1 : 0;

        $sql = "INSERT INTO menu (nombre, descripcion, precio, categoria, img, destacado, activo) VALUES ('$nombre', '$desc', '$precio', '$cat', '$img', $destacado, $activo)";
        
        if ($conn->query($sql) === TRUE) {
            echo json_encode(["success" => true, "mensaje" => "Plato agregado al menú"]);
        } else {
            echo json_encode(["success" => false, "error" => $conn->error]);
        }
    }
}

$conn->close();
?>