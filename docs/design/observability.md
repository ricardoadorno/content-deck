# Observabilidade local

Instrumentação é adicionada junto aos mecanismos que precisem de diagnóstico. A primeira fundação pode usar o console para eventos operacionais e a Performance API para trabalho mensurável. Serviços remotos de telemetria ficam fora do escopo do scaffold.

| Sinal | Campos apropriados quando houver necessidade | Exemplo de uso |
| --- | --- | --- |
| Operação e resultado | Nome técnico, identificador efêmero e categoria de resultado. | Acompanhar confirmação de importação e seus efeitos. |
| Estado | Categoria da transição e resultado observável. | Distinguir escrita pendente, confirmada ou com erro. |
| Persistência | Tipo de operação, versão de schema e categoria de falha. | Diagnosticar uma falha de migração ou indisponibilidade. |
| Desempenho | Duração, contagem de entradas e etapa medida. | Acompanhar o custo da prévia de um conjunto de itens. |

Mensagens operacionais excluem títulos, textos, tags privadas, nomes de arquivo, imagens e payloads. Falhas de bibliotecas podem carregar dados de entrada no objeto de erro. A instrumentação seleciona campos conhecidos antes de emitir o evento. A mensagem de interface explica a consequência relevante ao usuário. Métricas e diagnósticos permanecem no navegador até existir um escopo explícito para compartilhá-los.
