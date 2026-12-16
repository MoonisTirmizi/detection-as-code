const fs = require("fs");
const yaml = require("js-yaml");

// An event matches when every field in the selection is equal
function matches(rule, event) {
  const { selection, condition } = rule.detection;
  if (condition !== "selection") {
    throw new Error(`Unsupported condition: ${condition}`);
  }
  return Object.entries(selection).every(
    ([field, value]) => event[field] === value
  );
}

let failures = 0;

for (const file of fs.readdirSync("rules")) {
  if (!file.endsWith(".yml")) continue;
  const name = file.replace(".yml", "");
  const rule = yaml.load(fs.readFileSync(`rules/${file}`, "utf8"));

  const cases = { should_trigger: true, should_not_trigger: false };

  for (const [testName, expected] of Object.entries(cases)) {
    const path = `tests/${name}/${testName}.json`;
    const event = JSON.parse(fs.readFileSync(path, "utf8"));
    const passed = matches(rule, event) === expected;
    if (!passed) failures++;
    console.log(`${passed ? "PASS" : "FAIL"}: ${name} ${testName}`);
  }
}

process.exit(failures > 0 ? 1 : 0);
