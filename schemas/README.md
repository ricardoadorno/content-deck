# Formato de rascunhos

`content-drafts.schema.json` descreve uma coleção JSON versionada, independente do armazenamento do app. Cada rascunho tem identificador único na coleção, título, estado, texto em Markdown e referência à origem. Idioma e tags são opcionais; não foram inferidos na conversão. A unicidade de identificadores deve ser verificada pelo consumidor, pois o schema não a impõe entre objetos.

`drafts.json`, na raiz, é a conversão de `drafts.txt`: os títulos vêm dos itens de primeiro nível, as linhas de origem são contadas a partir de 1 e os identificadores seguem a ordem original. A indentação comum e os separadores entre grupos foram removidos; o texto e a ordem foram preservados. Datas, autoria e outros metadados não foram inventados.

Este é um formato de intercâmbio proposto para futura formatação; não há servidor, importação ou persistência de conteúdos implementados no app.
