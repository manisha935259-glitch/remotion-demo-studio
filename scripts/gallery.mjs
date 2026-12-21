import fs from "fs";

const dir = "src/components/remocn";
const names = fs
  .readdirSync(dir, { withFileTypes: true })
  .filter((f) => f.isDirectory() || f.name.endsWith(".tsx"))
  .map((f) => f.name.replace(/\.tsx$/, ""))
  .filter((n) => !f_skip(n))
  .sort();

function f_skip(n) {
  return ["caret", "remocn-ui"].includes(n);
}

const imports = names
  .map((n, i) => `import * as C${i} from "@/components/remocn/${n}";`)
  .join("\n");
const items = names.map((n, i) => `  { name: "${n}", mod: C${i} },`).join("\n");

fs.writeFileSync(
  "src/gallery.gen.ts",
  `${imports}\n\nexport const items: { name: string; mod: any }[] = [\n${items}\n];\n`
);
console.log("Gallery:", names.length);
