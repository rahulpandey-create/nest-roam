const { validateSchemaSettings, parseSchemaValue } = require("../utils/schemaSettings");

describe("schema settings validation", () => {
  test("defaults existing content to enabled automatic schema", () => {
    const result = validateSchemaSettings({});
    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({
      schema_enabled: 1,
      schema_mode: "auto",
      schema_custom_json: null,
    });
  });

  test("accepts valid custom JSON-LD and returns an object for the JSON column", () => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Test article",
    };
    const result = validateSchemaSettings({
      schema_enabled: "true",
      schema_mode: "custom",
      schema_custom_json: JSON.stringify(schema),
    });
    expect(result.error).toBeUndefined();
    expect(result.data.schema_custom_json).toEqual(schema);
  });

  test("rejects malformed custom JSON", () => {
    const result = validateSchemaSettings({
      schema_mode: "custom",
      schema_custom_json: '{"@context":"https://schema.org",',
    });
    expect(result.error).toMatch(/not valid JSON/i);
  });

  test("rejects JSON-LD without context or type/graph", () => {
    expect(validateSchemaSettings({
      schema_mode: "custom",
      schema_custom_json: JSON.stringify({ "@type": "BlogPosting" }),
    }).error).toMatch(/@context/i);

    expect(validateSchemaSettings({
      schema_mode: "custom",
      schema_custom_json: JSON.stringify({ "@context": "https://schema.org" }),
    }).error).toMatch(/@type|@graph/i);
  });

  test("does not require custom JSON when schema is disabled", () => {
    const result = validateSchemaSettings({
      schema_enabled: "false",
      schema_mode: "custom",
      schema_custom_json: "",
    });
    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({
      schema_enabled: 0,
      schema_mode: "custom",
      schema_custom_json: null,
    });
  });

  test("parses JSON column values safely", () => {
    expect(parseSchemaValue('{"@context":"https://schema.org","@type":"WebPage"}')).toEqual({
      "@context": "https://schema.org",
      "@type": "WebPage",
    });
    expect(parseSchemaValue("invalid json")).toBeNull();
  });
});
