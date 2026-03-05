<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';
$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo === 'GET') {
    $res = $conn->query("SELECT * FROM galeria ORDER BY id DESC");
    $data = [];
    if ($res && $res->num_rows > 0) { while($row = $res->fetch_assoc()) { $data[] = $row; } }
    echo json_encode($data);
} 
elseif ($metodo === 'POST') {
    
// 1. ¿ES UNA SUBIDA DE ARCHIVO DEL CLIENTE CON COMENTARIO?
    if (isset($_FILES['imagen']) && isset($_POST['comentario'])) {
        $directorio = "uploads/";
        
        // Obtenemos y limpiamos el comentario
        $comentario = $conn->real_escape_string($_POST['comentario']);

        // Generamos nombre único para la foto
        $archivo_nombre = time() . "_" . basename($_FILES["imagen"]["name"]);
        $ruta_archivo = $directorio . $archivo_nombre;
        
        if (move_uploaded_file($_FILES["imagen"]["tmp_name"], $ruta_archivo)) {
            // !!! AQUÍ GUARDAMOS FOTO Y COMENTARIO JUNTOS EN MYSQL !!!
            $sql = "INSERT INTO galeria (img, comentario, estado) VALUES ('$ruta_archivo', '$comentario', 'pendiente')";
            
            if ($conn->query($sql)) {
                echo json_encode(["success" => true]);
            } else {
                echo json_encode(["success" => false, "error" => $conn->error]);
            }
        } else {
            echo json_encode(["success" => false, "error" => "Error al guardar el archivo físico"]);
        }
    }
    // 2. ¿ES UNA ACCIÓN DEL ADMINISTRADOR? (Borrar o Aprobar)
    else {
        $datos = json_decode(file_get_contents('php://input'), true);
        
        if (isset($datos['accion']) && $datos['accion'] === 'borrar') {
            $id = $conn->real_escape_string($datos['id']);
            $conn->query("DELETE FROM galeria WHERE id=$id");
            echo json_encode(["success" => true]);
        } 
        elseif (isset($datos['accion']) && $datos['accion'] === 'aprobar') {
            $id = $conn->real_escape_string($datos['id']);
            $conn->query("UPDATE galeria SET estado='aprobado' WHERE id=$id");
            echo json_encode(["success" => true]);
        } 
        // Si el admin agrega una imagen por URL desde su panel
        elseif (isset($datos['img'])) {
            $img = $conn->real_escape_string($datos['img']);
            $estado = isset($datos['estado']) ? $conn->real_escape_string($datos['estado']) : 'aprobado';
            $conn->query("INSERT INTO galeria (img, estado) VALUES ('$img', '$estado')");
            echo json_encode(["success" => true]);
        }
    }
}
$conn->close();
?>