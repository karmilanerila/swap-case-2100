import fs from "fs";
const path = fs.globSync("/input/*")[0];
const data = fs.readFileSync(path, "utf8");
fs.writeFileSync("/output/" + path.slice(7, -2) + "out", data.replace(/[a-z]/gi, c => String.fromCharCode(c.charCodeAt() ^ 32)));
