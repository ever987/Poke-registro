<?php
// Archivo: conexion.php
$host = "localhost";
$user = "root"; // Usuario por defecto en XAMPP
$pass = "";
$dbname = "pokedex";

// Crear conexión con MySQL
$conn = new mysqli($host, $user, $pass, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Error de conexión: " . $conn->connect_error]);
    exit;
}

// Forzar UTF-8 (para tildes y ñ)
if (!$conn->set_charset("utf8mb4")) {
    echo json_encode(["error" => "Error al configurar UTF-8"]);
    exit;
}
?>
