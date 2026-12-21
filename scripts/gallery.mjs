import fs from "fs";

const dir = "src/components/remocn";
const part = Number(process.env.PART || 1);
const all = JSON.parse(fs.readFileSync("remocn-list.json", "utf8")).filter(
  (n) => fs.existsSync(`${dir}/${n}.tsx`) || fs.existsSync(`${dir}/${n}/index.tsx`)
);
const names = all.slice((part - 1) * 50, part * 50);

const imports = names.map((n, i) => `import * as C${i} from "@/components/remocn/${n}";`).join("\n");
const items = names.map((n, i) => `  { name: "${n}", mod: C${i} },`).join("\n");

fs.writeFileSync(
  "src/gallery.gen.ts",
  `${imports}\n\nexport const items: { name: string; mod: any }[] = [\n${items}\n];\n`
);
console.log(`Part ${part}: ${names.length} of ${all.length}`);
