import fs from "fs";

const res = await fetch("https://remocn.dev/llms-components.txt");
if (!res.ok) throw new Error("List nahi mili: " + res.status);
const text = await res.text();
const names = [...new Set([...text.matchAll(/\/docs\/typography\/([a-z0-9-]+)/g)].map((m) => m[1]))].sort();
if (!names.length) throw new Error("List khali hai");
fs.writeFileSync("remocn-list.json", JSON.stringify(names, null, 2));
console.log("Text effects:", names.length);
