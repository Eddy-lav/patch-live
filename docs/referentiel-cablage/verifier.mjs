// Contrôle de cohérence du référentiel de câblage : node docs/referentiel-cablage/verifier.mjs
// Vérifie que les fichiers se lisent, que chaque source citée existe, que chaque protocole cité est connu,
// que les statuts et gravités sont valides et que les identifiants ne se répètent pas.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "donnees");
const lire = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
const P = lire("protocoles.json"), A = lire("appareils.json"), R = lire("regles.json");
const err = [], STATUTS = new Set(["v", "a", "d", "q"]), GRAV = new Set(["bloquant", "alerte", "conseil"]);
const src = new Set(Object.keys(P.sources));
// Protocoles reconnus dans les ports : ceux de protocoles.json, plus les mots qui renvoient à une carte ou un module
const protos = new Set([...Object.keys(P.protocoles), "SANE", "Autre"]);
const okProto = (p) => protos.has(p) || /^selon /.test(p) || p.split(/\s*\/\s*/).some((x) => protos.has(x.replace(/…$/, "")));
const voirSrc = (o, ou) => (o.src || []).forEach((s) => { if (!src.has(s)) err.push(`${ou} : source inconnue « ${s} »`); });
const voirStatut = (o, ou) => { if (!STATUTS.has(o.statut)) err.push(`${ou} : statut « ${o.statut} » invalide`); };
const uniques = (liste, ou) => { const vu = new Set(); liste.forEach((id) => { if (vu.has(id)) err.push(`${ou} : identifiant « ${id} » en double`); vu.add(id); }); };

Object.entries(P.protocoles).forEach(([k, p]) => { voirSrc(p, `protocole ${k}`); voirStatut(p, `protocole ${k}`); });
P.cables.forEach((c) => { voirSrc(c, `câble ${c.id}`); voirStatut(c, `câble ${c.id}`); c.protocoles.forEach((p) => { if (!protos.has(p)) err.push(`câble ${c.id} : protocole inconnu « ${p} »`); }); });
uniques(P.cables.map((c) => c.id), "câbles");
A.appareils.forEach((a) => {
  voirSrc(a, `appareil ${a.id}`); voirStatut(a, `appareil ${a.id}`);
  (a.ports || []).forEach((p) => { if (!okProto(p.proto)) err.push(`appareil ${a.id}, port « ${p.nom} » : protocole inconnu « ${p.proto} »`); if (!["in", "out", "io"].includes(p.sens)) err.push(`appareil ${a.id}, port « ${p.nom} » : sens « ${p.sens} »`); });
});
uniques(A.appareils.map((a) => a.id), "appareils");
R.regles.forEach((r) => { voirSrc(r, `règle ${r.id}`); voirStatut(r, `règle ${r.id}`); if (!GRAV.has(r.gravite)) err.push(`règle ${r.id} : gravité « ${r.gravite} »`); });
uniques(R.regles.map((r) => r.id), "règles");

const n = (o) => Object.keys(o).length;
console.log(`${n(P.protocoles)} protocoles, ${P.cables.length} câbles, ${P.convertisseurs.length} ponts, ${A.appareils.length} appareils, ${R.regles.length} règles, ${n(P.sources)} sources.`);
const parStatut = {}; [...Object.values(P.protocoles), ...P.cables, ...A.appareils, ...R.regles].forEach((o) => { parStatut[o.statut] = (parStatut[o.statut] || 0) + 1; });
console.log("Statuts :", Object.entries(parStatut).map(([k, v]) => `${k} ${v}`).join(", "));
if (err.length) { console.error(err.join("\n")); process.exit(1); }
console.log("Référentiel cohérent.");
