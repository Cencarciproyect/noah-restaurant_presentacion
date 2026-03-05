<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';

$metodo = $_SERVER['REQUEST_METHOD'];

// Para que los meseros vean las reservas
if ($metodo === 'GET') {
    $sql = "SELECT * FROM reservas ORDER BY fecha ASC, hora ASC";
    $resultado = $conn->query($sql);
    $reservas = array();
    if ($resultado && $resultado->num_rows > 0) {
        while($fila = $resultado->fetch_assoc()) { $reservas[] = $fila; }
    }
    echo json_encode($reservas);
} 
// Para guardar o actualizar reservas
elseif ($metodo === 'POST') {
    $datos = json_decode(file_get_contents('php://input'), true);

    // Si el mesero cambia el estado (ej: de "pendiente" a "completada")
    if (isset($datos['accion']) && $datos['accion'] === 'cambiar_estado') {
        $id = $conn->real_escape_string($datos['id']);
        $estado = $conn->real_escape_string($datos['estado']);
        $conn->query("UPDATE reservas SET estado='$estado' WHERE id=$id");
        echo json_encode(["success" => true]);
    } 
    // Si el cliente envía una reserva nueva
  // Si el cliente envía una reserva nueva
    else {
        $nombre = $conn->real_escape_string($datos['nombre']);
        $telefono = $conn->real_escape_string($datos['telefono']); // ¡NUEVO!
        $fecha = $conn->real_escape_string($datos['fecha']);
        $hora = $conn->real_escape_string($datos['hora']);
        $personas = $conn->real_escape_string($datos['personas']);
        $zona = $conn->real_escape_string($datos['zona']);

        $sql = "INSERT INTO reservas (nombre, telefono, fecha, hora, personas, zona) VALUES ('$nombre', '$telefono', '$fecha', '$hora', '$personas', '$zona')";
        
        if ($conn->query($sql) === TRUE) {
            echo json_encode(["success" => true]);
        } else {
            echo json_encode(["success" => false, "error" => $conn->error]);
        }
    }
}
$conn->close();
?>