<?php
// Permitir peticiones desde React o cualquier origen (para desarrollo local)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Incluir la conexión a la base de datos
require_once "../conexion.php";

// Consulta de todos los Pokémon ordenados por número de Pokédex
$sql = "SELECT id, numero_pokedex, nombre, tipo, ataque_especial, historia, ruta_imagen 
        FROM pokemons 
        ORDER BY numero_pokedex ASC";

$result = $conn->query($sql);
$pokemons = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        // Asegurar que los textos estén correctamente codificados en UTF-8
        foreach ($row as $k => $v) {
            // Solo convertir si no está ya en UTF-8
            if (!mb_detect_encoding($v, 'UTF-8', true)) {
                $row[$k] = utf8_encode($v);
            }
        }
        $pokemons[] = $row;
    }
}

// Enviar respuesta JSON sin escapar caracteres especiales
echo json_encode($pokemons, JSON_UNESCAPED_UNICODE);

// Cerrar la conexión
$conn->close();
?>
