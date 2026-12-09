# Persistência local

## Unidade de autoridade

IndexedDB persiste dados por origem do navegador. Dexie é o acesso proposto para leitura, escrita, índices, transações e migrações. Cada Module define o significado, as operações e as invariantes dos dados sob sua responsabilidade. O App pode coordenar composição e acesso compartilhado. A adoção de uma abstração técnica de persistência depende de comportamento reutilizado que não esteja já atendido pelo Dexie.

| Pressão do primeiro recorte | Direção para o desenho |
| --- | --- |
| Escrita e revisão | Auto-save deve diferenciar mudança pendente, escrita confirmada e erro. Uma confirmação atrasada de edição anterior não representa o texto mais recente. |
| Escolha | Preferências devem reaparecer em sessões futuras. Dados derivados de prioridade e paginação são recalculados segundo a política vigente. |
| Arquivos | Conflitos usam identidade estável. A confirmação relê o estado atual junto à escrita. Datas fornecidas e permitidas pelo contrato são preservadas. |
| Library e tags | Tags têm identidade estável compartilhada pelo Studio e pela Library. Operações de renomeação precisam conservar associações. Referências de imagem devem ser avaliadas com binários reais. |

O [contrato do acervo local](../contracts/acervo-local.md#fronteiras-e-autoridade) fixa as superfícies e o versionamento para o primeiro recorte.

## Evolução e falhas

Schema, índices e migrações surgem com o primeiro dado real. Migrar de uma versão anterior exige preservar os dados válidos e verificar as invariantes na origem já existente. Operações com múltiplas escritas usam transações quando as alterações precisam acontecer em conjunto. Uma falha de armazenamento deve chegar à operação que responde ao usuário, incluindo falta de espaço, indisponibilidade e conflito da versão do banco entre abas. Consultas reativas com `dexie-react-hooks` entram onde a interface precisar acompanhar alterações.

Retenção depende do perfil, da origem e das políticas do navegador. Trocar de origem ou limpar os dados do site pode tornar o acervo inacessível. A troca seletiva de arquivos tem seus próprios contratos. Backup integral e sincronização exigem garantias adicionais quando entrarem no escopo. [Compromissos compartilhados](../../changes/refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados)
