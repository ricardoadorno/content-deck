# Estratégia de verificação

Priorize semanticamente jornadas críticas completas; isso não prescreve proporção de testes ou pirâmide invertida. Defina o menor sistema sob teste que demonstra a propriedade. Uma biblioteca pode ter fronteira completa em sua API; uma jornada web pode exigir navegador, persistência e efeito visível.

| Técnica | Garantia típica |
|---|---|
| E2E | Resultado e efeitos reais de jornada |
| Integração/contrato | Persistência, comunicação e compatibilidade |
| Unitária/property-based | Regras, limites e invariantes |
| Model-based | Transições e comportamento sequencial |
| Simulação/fault injection | Falha, concorrência, interrupção, recuperação |
| Visual/acessibilidade | Representação e interação acessível |
| Análise estática | Tipos, imports e políticas mecânicas |
| Segurança/carga | Propriedades que exigem método específico |
| Mutation testing | Sensibilidade de oráculos quando útil |
| Canary/sintéticos | Evidência operacional complementar autorizada |

Use componentes reais dentro da fronteira testada quando viável. Declare mocks, sandboxes e lacunas. No Content Deck, investigue comandos reais de Node Test Runner e Playwright; não presumir que scripts estejam disponíveis. Use screenshot para representação visual, não como prova única de interação ou persistência. Se não houver ambiente reproduzível, comunique deficiência a Context e não finja evidência.
