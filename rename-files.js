//Script node pour renommer les fichiers (ici les noms d'images) en remplaçant les espaces par des tirets (-),
import fs from "fs";
import path from "path";

// Dossier contenant les images
const folderPath = path.join(process.cwd(), "public/images/New-images-&-mobile");

// Fonction pour renommer les fichiers
fs.readdir(folderPath, (err, files) => {
  if (err) {
    console.error("Erreur lors de la lecture du dossier :", err);
    return;
  }

  files.forEach((file) => {
    const oldPath = path.join(folderPath, file);
    const newPath = path.join(
      folderPath,
      file.replace(/ /g, "-") // Remplace les espaces par des tirets
    );

    fs.rename(oldPath, newPath, (err) => {
      if (err) {
        console.error(`Erreur lors du renommage de ${file} :`, err);
      } else {
        console.log(`Fichier renommé : ${file} -> ${path.basename(newPath)}`);
      }
    });
  });
});