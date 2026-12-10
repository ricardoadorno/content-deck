import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { compareInstants, parseInstant } from "../../packages/rfc3339";
import { parseStudioFile, studioJsonSchema } from "./studio-codec";

test("o esquema publicado corresponde ao modelo de entrada do Studio", () => {
  const published = readFileSync(
    new URL("./studio-v1.schema.json", import.meta.url),
    "utf-8",
  );
  expect(JSON.parse(published)).toEqual(studioJsonSchema());
});

test("diagnostica chaves especiais ou repetidas antes da conversão dos objetos", () => {
  expect(
    parseStudioFile(`{
    "format": "content-deck.studio", "version": 1, "items": [],
    "__proto__": { "unrecognized": true }
  }`),
  ).toMatchObject({
    kind: "invalid-file",
    errors: ["__proto__: campo não permitido."],
  });
  expect(
    parseStudioFile(`{
    "format": "content-deck.studio", "version": 1, "version": 1, "items": []
  }`),
  ).toMatchObject({
    kind: "invalid-file",
    errors: ["version: campo repetido no envelope."],
  });
  const result = parseStudioFile(`{
    "format": "content-deck.studio",
    "version": 1,
    "items": [
      {"id": "A", "status": "draft", "title": "Primeiro", "title": "Segundo"},
      {"id": "B", "status": "draft", "__proto__": null},
      {"id": "C", "status": "draft", "tags": [{"name":"a", "name":"b"}]},
      {"id": "D", "status": "review", "reviewDate": "2024-02-29"}
    ]
  }`);
  expect(result).toMatchObject({
    kind: "ready",
    rows: [
      { id: "A", errors: ["title: campo repetido."], item: undefined },
      { id: "B", errors: ["__proto__: campo não permitido."], item: undefined },
      {
        id: "C",
        errors: [
          "tags[0].name: campo repetido.",
          "tags.0: valor ausente ou inválido.",
        ],
        item: undefined,
      },
      {
        id: "D",
        errors: [],
        item: { reviewDate: "2024-02-29", body: "", tags: [] },
      },
    ],
  });
});

test("valida datas por estado, calendário e fuso sem normalizar os instantes", () => {
  const result = parseStudioFile(
    JSON.stringify({
      format: "content-deck.studio",
      version: 1,
      items: [
        { id: "draft-with-date", status: "draft", reviewDate: "2024-02-29" },
        { id: "null", status: "draft", title: null },
        { id: "no-offset", status: "draft", createdAt: "2026-12-01T12:30:00" },
        {
          id: "invalid-day",
          status: "draft",
          createdAt: "2026-02-29T12:30:00Z",
        },
        {
          id: "with-offset",
          status: "done",
          createdAt: "2026-12-01T12:30:00-03:00",
          publicationDate: "2026-12-12",
        },
      ],
    }),
  );
  expect(result).toMatchObject({
    kind: "ready",
    rows: [
      { errors: ["reviewDate: campo não permitido."], item: undefined },
      { errors: ["title: valor ausente ou inválido."], item: undefined },
      { errors: ["createdAt: valor ausente ou inválido."], item: undefined },
      { errors: ["createdAt: valor ausente ou inválido."], item: undefined },
      {
        errors: [],
        item: {
          createdAt: "2026-12-01T12:30:00-03:00",
          publicationDate: "2026-12-12",
        },
      },
    ],
  });
});

test("compara o segundo intercalar, a fração e offsets equivalentes", () => {
  const ordered = [
    "2016-12-31T23:59:59.9999Z",
    "2016-12-31T23:59:60Z",
    "2016-12-31T23:59:60.9Z",
    "2017-01-01T00:00:00Z",
  ].map((value) => {
    const result = parseInstant(value);
    if (result.kind !== "valid") throw new Error(value);
    return result.key;
  });
  for (let index = 1; index < ordered.length; index++) {
    expect(compareInstants(ordered[index - 1], ordered[index])).toBeLessThan(0);
  }
  const equivalent = parseInstant("2017-01-01T00:59:60.9000+01:00");
  if (equivalent.kind !== "valid")
    throw new Error("Segundo intercalar esperado");
  expect(compareInstants(equivalent.key, ordered[2])).toBe(0);
});
