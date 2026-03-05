<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';

$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo === 'GET') {
    $sql = "SELECT * FROM categorias ORDER BY id ASC";
    $resultado = $conn->query($sql);
    $cats = array();
    if ($resultado && $resultado->num_rows > 0) {
        while($fila = $resultado->fetch_assoc()) { $cats[] = $fila; }
    }
    echo json_encode($cats);
} 
elseif ($metodo === 'POST') {
    $datos = json_decode(file_get_contents('php://input'), true);
    
    // Si la orden es BORRAR
    if (isset($datos['accion']) && $datos['accion'] === 'borrar') {
        $codigo = $conn->real_escape_string($datos['codigo']);
        $conn->query("DELETE FROM categorias WHERE codigo = '$codigo'");
        echo json_encode(["success" => true]);
    } 
    // Si la orden es CREAR o EDITAR
    else {
        $nombre = $conn->real_escape_string($datos['nombre']);
        // Genera el código interno automáticamente (Ej: "Bebidas Frías" -> "bebidas_frias")
        $codigo_nuevo = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '_', trim($nombre)));
        
        if (isset($datos['id_editar']) && $datos['id_editar'] != '') {
            $id = $conn->real_escape_string($datos['id_editar']);
            $codigo_viejo = $conn->real_escape_string($datos['codigo_viejo']);
            
            // Actualiza la categoría
            $conn->query("UPDATE categorias SET nombre='$nombre', codigo='$codigo_nuevo' WHERE id=$id");
            // ¡Magia! Actualiza los platos que tenían esa categoría para que sigan vinculados
            $conn->query("UPDATE menu SET categoria='$codigo_nuevo' WHERE categoria='$codigo_viejo'");
            echo json_encode(["success" => true]);
        } else {
            $conn->query("INSERT INTO categorias (codigo, nombre) VALUES ('$codigo_nuevo', '$nombre')");
            echo json_encode(["success" => true]);
        }
    }
}
$conn->close();
?>