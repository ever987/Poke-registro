<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once "../conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["exito" => false, "mensaje" => "Método no permitido"]);
    exit;
}

$numero_pokedex = $_POST['numero_pokedex'] ?? null;
$nombre = $_POST['nombre'] ?? null;
$tipo = $_POST['tipo'] ?? null;
$ataque_especial = $_POST['ataque_especial'] ?? null;
$historia = $_POST['historia'] ?? null;

if (!$numero_pokedex || !$nombre || !$tipo || !$ataque_especial) {
    echo json_encode(["exito" => false, "mensaje" => "Faltan datos obligatorios"]);
    exit;
}

// Actualiza en la base de datos
$sql = "UPDATE pokemons 
        SET nombre=?, tipo=?, ataque_especial=?, historia=? 
        WHERE numero_pokedex=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssssi", $nombre, $tipo, $ataque_especial, $historia, $numero_pokedex);

if ($stmt->execute()) {
    echo json_encode(["exito" => true]);
} else {
    echo json_encode(["exito" => false, "mensaje" => $conn->error]);
}

$stmt->close();
$conn->close();
?>
