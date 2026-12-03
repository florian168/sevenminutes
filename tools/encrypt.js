// Erzeugt den SECRET-Block für public/index.html.
// Aufruf: node tools/encrypt.js PASSWORT "https://youtu.be/NEUER-LINK"
const c = require("crypto");
const [pw, url] = process.argv.slice(2);
if (!pw || !url) { console.error("Aufruf: node tools/encrypt.js PASSWORT URL"); process.exit(1); }
const salt = c.randomBytes(16), iv = c.randomBytes(12);
const key = c.pbkdf2Sync(pw, salt, 200000, 32, "sha256");
const ci = c.createCipheriv("aes-256-gcm", key, iv);
const ct = Buffer.concat([ci.update(url, "utf8"), ci.final(), ci.getAuthTag()]);
console.log(`const SECRET={s:"${salt.toString("base64")}",i:"${iv.toString("base64")}",c:"${ct.toString("base64")}"};`);
