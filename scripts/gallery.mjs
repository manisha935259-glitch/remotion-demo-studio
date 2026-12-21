import fs from "fs";
import path from "path";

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

// Missing photos ki jagah desk.jpg copy karo
const source = "public/templates/launch-anything/desk.jpg";
const wanted = new Set(Array.from({ length: 12 }, (_, i) => `reel/reel-${i + 1}.jpg`));

const scan = (folder) => {
  if (!fs.existsSync(folder)) return;
  for (const f of fs.readdirSync(folder, { withFileTypes: true })) {
    const p = path.join(folder, f.name);
    if (f.isDirectory()) scan(p);
    else if (/\.tsx?$/.test(f.name)) {
      const code = fs.readFileSync(p, "utf8");
      for (const m of code.matchAll(/["'`]\/?((?:[\w-]+\/)+(?:[\w.-]|\$\{[^}]*\})+\.(?:jpe?g|png|webp))["'`]/g)) {
        if (m[1].includes("${")) {
          for (let i = 0; i <= 12; i++) wanted.add(m[1].replace(/\$\{[^}]*\}/g, i));
        } else wanted.add(m[1]);
      }
    }
  }
};
scan("src/components");
scan("src/lib");

if (fs.existsSync(source)) {
  for (const w of wanted) {
    const target = path.join("public", w.replace(/^public\//, ""));
    if (fs.existsSync(target)) continue;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
  }
}
