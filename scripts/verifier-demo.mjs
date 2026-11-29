// La démo (booklibre.app/demo/) n'est pas versionnée ici : elle sort de
// `scripts/demo.sh` dans le dépôt booklibre, puis se copie dans public/demo/
// (`npm run demo:copier -- <sortie>`), et se publie en archive pour le workflow
// maj-site du dépôt booklibre (`npm run demo:publier`, release `demo` de ce
// dépôt). Sans ce garde-fou, un déploiement fait
// depuis un clone neuf effacerait la démo en ligne sans un mot.
import { existsSync } from "node:fs";
for (const f of ["public/demo/index.html", "public/demo/credits.html"]) {
  if (!existsSync(f)) {
    console.error(`Démo absente (${f}). Copiez-la d'abord : npm run demo:copier -- <sortie de scripts/demo.sh>`);
    process.exit(1);
  }
}
