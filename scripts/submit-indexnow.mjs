// Script séparé du build pour soumettre les URLs à IndexNow après déploiement en production.
// Usage: INDEXNOW_KEY=votre_cle node scripts/submit-indexnow.mjs

const key = process.env.INDEXNOW_KEY;
if (!key) {
  console.log("INDEXNOW_KEY non défini — aucune soumission effectuée.");
  process.exit(0);
}

const host = "hydraclair.com";
const urlList = [
  `https://${host}/`,
  `https://${host}/calculateur-filtration`,
  `https://${host}/categorie/osmoseurs-sous-evier`,
  `https://${host}/categorie/filtres-robinet`,
  `https://${host}/categorie/filtres-gravite`,
  `https://${host}/categorie/carafes-filtrantes`,
  `https://${host}/categorie/filtres-douche`,
];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList,
  }),
});

console.log("IndexNow status:", res.status);
