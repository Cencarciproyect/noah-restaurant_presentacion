<?php
// Le decimos al navegador que le vamos a enviar datos en formato JSON (como le gusta a JavaScript)
header('Content-Type: application/json; charset=utf-8');

// Llamamos a nuestro puente
require 'conexion.php';

// Le pedimos a MySQL todos los platos que estén "activos"
$sql = "SELECT * FROM menu WHERE activo = 1";
$resultado = $conn->query($sql);

$platos = array(); // Creamos una caja vacía

// Si encontró platos, los metemos en la caja
if ($resultado->num_rows > 0) {
    while($fila = $resultado->fetch_assoc()) {
        $platos[] = $fila;
    }
}

// Convertimos la caja a formato JSON y se la enviamos a la web
echo json_encode($platos);

$conn->close(); // Cerramos la conexión
?>