import { writeFileSync } from "node:fs";
import path from "path";
import * as sass from "sass";
import postcss from "postcss";

import { packageRoot } from "./releaseHelpers.mjs";

const compiled = sass.compile(
  path.resolve(packageRoot, "./scripts/colourLanguage.module.scss"),
);

const root = postcss.parse(compiled.css);
const jsonOutput = {};
root.walkRules(":export", (rule) => {
  rule.walkDecls((decl) => {
    jsonOutput[decl.prop] = decl.value;
  });
});

const outputPath = path.resolve(
  packageRoot,
  "./website/config/data/colour_language.json",
);

const output = JSON.stringify(jsonOutput, null, 2);

writeFileSync(outputPath, output);
