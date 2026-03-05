<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';
$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo === 'GET') {
    $res = $conn->query("SELECT * FROM resenas ORDER BY id DESC");
    $data = [];
    if ($res && $res->num_rows > 0) { while($row = $res->fetch_assoc()) { $data[] = $row; } }
    echo json_encode($data);
} elseif ($metodo === 'POST') {
    $datos = json_decode(file_get_contents('php://input'), true);
    
    if (isset($datos['accion']) && $datos['accion'] === 'borrar') {
        $id = $conn->real_escape_string($datos['id']);
        $conn->query("DELETE FROM resenas WHERE id=$id");
        echo json_encode(["success" => true]);
    } else {
        $nombre = $conn->real_escape_string($datos['nombre']);
        $estrellas = (int)$datos['estrellas'];
        $comentario = $conn->real_escape_string($datos['comentario']);
        $img = $conn->real_escape_string($datos['img']);
        
        $sql = "INSERT INTO resenas (nombre, estrellas, comentario, img) VALUES ('$nombre', $estrellas, '$comentario', '$img')";
        
        if ($conn->query($sql) === TRUE) {
            echo json_encode(["success" => true]);
        } else {
            // Si hay un error en la base de datos, lo enviamos de vuelta
            echo json_encode(["success" => false, "error" => $conn->error]);
        }
    }
}
$conn->close();
?>