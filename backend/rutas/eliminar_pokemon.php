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

if (!$numero_pokedex) {
    echo json_encode(["exito" => false, "mensaje" => "Falta número de pokédex"]);
    exit;
}

$sql = "DELETE FROM pokemons WHERE numero_pokedex=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $numero_pokedex);

if ($stmt->execute()) {
    echo json_encode(["exito" => true]);
} else {
    echo json_encode(["exito" => false, "mensaje" => $conn->error]);
}

$stmt->close();
$conn->close();
?>
