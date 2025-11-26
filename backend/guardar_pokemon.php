<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

require_once "conexion.php";

// Validar campos obligatorios
if (
    !isset($_POST['numero_pokedex']) ||
    !isset($_POST['nombre']) ||
    !isset($_POST['tipo']) ||
    !isset($_POST['ataque_especial'])
) {
    echo json_encode(["exito" => false, "mensaje" => "Faltan datos obligatorios."]);
    exit;
}

$numero = $_POST['numero_pokedex'];
$nombre = $_POST['nombre'];
$tipo = $_POST['tipo'];
$ataque = $_POST['ataque_especial'];
$historia = $_POST['historia'] ?? "";

// Procesar imagen
$ruta_imagen = null;
if (!empty($_FILES['imagen']['name'])) {
    $carpeta = "../imagenes/";
    if (!file_exists($carpeta)) {
        mkdir($carpeta, 0777, true);
    }

    $nombreArchivo = uniqid() . "_" . basename($_FILES["imagen"]["name"]);
    $rutaDestino = $carpeta . $nombreArchivo;

    if (move_uploaded_file($_FILES["imagen"]["tmp_name"], $rutaDestino)) {
        $ruta_imagen = "imagenes/" . $nombreArchivo;
    }
}

// Insertar datos
$stmt = $conn->prepare("INSERT INTO pokemons (numero_pokedex, nombre, tipo, ataque_especial, historia, ruta_imagen) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("isssss", $numero, $nombre, $tipo, $ataque, $historia, $ruta_imagen);

if ($stmt->execute()) {
    echo json_encode(["exito" => true, "mensaje" => "Pokémon registrado exitosamente."]);
} else {
    echo json_encode(["exito" => false, "mensaje" => "Error al guardar el Pokémon."]);
}

$stmt->close();
$conn->close();
?>
