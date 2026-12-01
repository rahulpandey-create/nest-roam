const assert = require("node:assert/strict");
const { parseSchemaValue, validateSchemaSettings } = require("../utils/schemaSettings");

assert.deepEqual(validateSchemaSettings({}).data, {
  schema_enabled: 1,
  schema_mode: "auto",
  schema_custom_json: null,
});

const validSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Smoke test article",
};
const valid = validateSchemaSettings({
  schema_mode: "custom",
  schema_custom_json: JSON.stringify(validSchema),
});
assert.equal(valid.error, undefined);
assert.deepEqual(valid.data.schema_custom_json, validSchema);

assert.match(validateSchemaSettings({
  schema_mode: "custom",
  schema_custom_json: "{invalid-json}",
}).error, /not valid JSON/i);

assert.match(validateSchemaSettings({
  schema_mode: "custom",
  schema_custom_json: JSON.stringify({ "@type": "BlogPosting" }),
}).error, /@context/i);

assert.equal(validateSchemaSettings({
  schema_enabled: "false",
  schema_mode: "custom",
  schema_custom_json: "",
}).data.schema_enabled, 0);

assert.deepEqual(parseSchemaValue(JSON.stringify(validSchema)), validSchema);
console.log("Schema settings smoke tests passed.");
