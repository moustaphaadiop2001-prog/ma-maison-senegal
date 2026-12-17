# Ma maison au Sénégal, en 3D

Outil gratuit pour préparer la construction d'une maison au Sénégal, sur téléphone ou ordinateur :
plan en 3D modifiable, budget en FCFA ajusté par région, risques du terrain (pluie, chaleur, vent, sol),
plan de financement, suivi de chantier, devis d'artisan et démarches.

Le budget est une estimation, pas un devis. Les données viennent de sources publiques citées dans l'outil
(ANSD, NASA POWER, Copernicus, JRC, Overture Maps, sites de la BHS, SEN'EAU et Senelec).

Site statique : `index.html` + `vendor/` (three.js, Leaflet, jsPDF, police Hanken Grotesk) + `donnees-sn/`.
Un service worker (`sw.js`) le rend utilisable sans connexion après une première visite.
