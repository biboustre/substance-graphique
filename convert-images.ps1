# Chemin du dossier contenant les images
$inputDir = "C:\Users\bibou\substance-graphique\public\images"
# Chemin du dossier de sortie pour les images WebP
$outputDir = "C:\Users\bibou\substance-graphique\public\converted"

# Créer le dossier de sortie s'il n'existe pas
if (-Not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir
}

# Fonction pour convertir les images
function Convert-Images {
    param (
        [string]$inputPath,
        [string]$outputPath
    )

    # Convertir chaque image (y compris les sous-dossiers)
    Get-ChildItem -Path $inputPath -Recurse -Include *.jpg, *.jpeg, *.png | ForEach-Object {
        # Chemin relatif pour conserver la structure des sous-dossiers
        $relativePath = $_.FullName.Substring($inputPath.Length)
        $outputFile = Join-Path $outputPath ($relativePath -replace '\.[^.]*$', '.webp')

        # Créer le sous-dossier de sortie s'il n'existe pas
        $outputSubDir = Split-Path $outputFile -Parent
        if (-Not (Test-Path $outputSubDir)) {
            New-Item -ItemType Directory -Path $outputSubDir
        }

        # Convertir l'image en WebP
        cwebp $_.FullName -o $outputFile
        Write-Host "Converti : $($_.FullName) -> $outputFile"
    }
}

# Lancer la conversion
Convert-Images -inputPath $inputDir -outputPath $outputDir