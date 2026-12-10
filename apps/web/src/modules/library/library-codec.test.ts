import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { libraryJsonSchema, readLibraryFile } from "./library-codec";
import { fileLimit } from "./library-media";

test("o esquema publicado é produzido pelo modelo v1 de entrada", () => {
  const file = new URL("./library-v1.schema.json", import.meta.url);
  expect(JSON.parse(readFileSync(file, "utf8"))).toEqual(libraryJsonSchema());
});

test("rejeita JSONC, campos repetidos no envelope e IDs duplicados mesmo quando inválidos", async () => {
  for (const source of [
    '{"format":"content-deck.library","version":1,"references":[/* comentário */]}',
    '{"format":"content-deck.library","version":1,"references":[],}',
    '{"format":"content-deck.library","version":1,"version":1,"references":[]}',
    '{"format":"content-deck.library","version":1,"references":[],"__proto__":{}}',
  ]) {
    expect(await readLibraryFile(new Blob([source]))).toMatchObject({
      kind: "invalid-file",
    });
  }

  expect(
    await readLibraryFile(
      new Blob([
        `{
    "format":"content-deck.library","version":1,"references":[
      {"id":"A","kind":"text","text":"Uma entrada"},
      {"id":"A","kind":"text","text":false},
      {"id":"B","kind":"text","text":"Uma nota","title":"Um","title":"Dois"},
      {"id":"C","kind":"text","text":"  Preservar espaços  "}
    ]
  }`,
      ]),
    ),
  ).toMatchObject({
    kind: "ready",
    rows: [
      { id: "A", errors: ["id: A aparece mais de uma vez no arquivo."] },
      {
        id: "A",
        errors: [
          "id: A aparece mais de uma vez no arquivo.",
          "text: valor ausente ou inválido.",
        ],
      },
      { id: "B", errors: ["title: campo repetido."] },
      {
        id: "C",
        errors: [],
        item: { content: { kind: "text", text: "  Preservar espaços  " } },
      },
    ],
  });
});

test("rejeita arquivos maiores que o limite antes de acessar seus bytes", async () => {
  class LargeFile extends Blob {
    override get size() {
      return fileLimit + 1;
    }

    override arrayBuffer(): Promise<ArrayBuffer> {
      throw new Error("Arquivo acima do limite não deve ser lido.");
    }
  }
  expect(await readLibraryFile(new LargeFile())).toEqual({
    kind: "invalid-file",
    errors: ["O arquivo ultrapassa o limite de 32 MiB."],
  });
});
