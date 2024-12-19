<?php
// Include biblioteca pentru scraping (ex: Guzzle pentru HTTP requests și PHP DOM pentru parsing HTML)
require 'vendor/autoload.php'; // Necesită instalare Guzzle cu Composer

use GuzzleHttp\Client;

// URL-ul sursei
$url = "https://www.bnro.ro/Credite-acordate-gospodariilor-populatiei-5771.aspx#";

// Inițializare client HTTP
$client = new Client();

try {
    // Trimite cererea HTTP GET către URL
    $response = $client->request('GET', $url);

    // Obține conținutul paginii
    $htmlContent = $response->getBody()->getContents();

    // Creează un obiect DOM pentru a parsa HTML-ul
    $dom = new DOMDocument();

    // Suprimă erorile din cauza HTML-ului posibil invalid
    libxml_use_internal_errors(true);
    $dom->loadHTML($htmlContent);
    libxml_clear_errors();

    // Creează un XPath pentru a naviga mai ușor în DOM
    $xpath = new DOMXPath($dom);

    // Selectează elementul <tbody>
    $tbody = $xpath->query('//tbody');

    if ($tbody->length > 0) {
        // Preia primul element <tbody>
        $rows = $tbody[0]->getElementsByTagName('tr');

        // Începem generarea HTML-ului pentru afișare
        echo "<table border='1'>";
        echo "<thead><tr><th>Coloana 1</th><th>Coloana 2</th><th>Coloana 3</th></tr></thead><tbody>";

        // Parcurge rândurile din <tbody>
        foreach ($rows as $row) {
            $cells = $row->getElementsByTagName('td');
            echo "<tr>";

            // Parcurge celulele din rând
            foreach ($cells as $cell) {
                echo "<td>" . htmlspecialchars(trim($cell->textContent)) . "</td>";
            }

            echo "</tr>";
        }

        echo "</tbody></table>";

    } else {
        echo "Nu s-a găsit niciun element <tbody> în pagina specificată.";
    }

} catch (Exception $e) {
    echo "A apărut o eroare: " . $e->getMessage();
}
?>
