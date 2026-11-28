---
name: licitacao-14133
description: "Use quando o usuário (agente de contratação ou equipe de licitação de um órgão público) pedir para gerar um Estudo Técnico Preliminar (ETP), Mapa de Riscos, Termo de Referência (TR), Edital, Minuta de Contrato, Minuta de Ata de Registro, Sugestão de Parecer, Resposta de Impugnação, Análise e Decisão de Recurso e Contraposições ou um Ofício de Diligência apontando pendências em documentos recebidos de uma secretaria demandante (ex. Secretaria Municipal de Saúde), a partir de um DFD, pesquisa de preços/mapa de apuração e, quando houver, ETP/TR de contratações anteriores do mesmo objeto, tudo conforme a Lei nº 14.133/2021 e a LC nº 123/2006. Gatilhos: \"gerar ETP\", \"gerar TR\", \"gerar Edital\", \"minuta de contrato\", \"minuta de ata\", \"sugestão de parecer\", \"resposta de impugnação\", \"análise de recurso e contraposições\", \"mapa de risco\", \"ofício de citiz\", \"processo licitatório\", \"DFD recebido da secretaria\"."
argument-hint: "[etp|mapa-riscos|tr|edital|minuta-contrato|minuta-ata|sugestao-parecer|resposta-impugnacao|analise-recurso-contraposicoes|oficio] objeto da contratação"
user-invocable: true
---

# Gerador de documentos de licitação (Lei 14.133/2021)

Ferramenta para instruir processos licitatórios em qualquer órgão público
brasileiro. Pergunte o órgão, o ente federativo e a UF na primeira vez.

## Documentos que esta skill produz

| Comando | Documento | Referência de estrutura |
|---|---|---|
| `etp` | Estudo Técnico Preliminar | `reference/etp.md` |
| `mapa-riscos` | Mapa de Riscos | `reference/mapa-riscos.md` |
| `tr` | Termo de Referência | `reference/tr.md` |
| `edital` | Edital (Pregão, Dispensa, Inexistibilidade, Modo de Disputa) | `reference/edital.md` |
| `minuta-contrato` | Minuta de Contrato | `reference/minuta-contrato.md` |
| `minuta-ata` | Minuta de Ata de Registro de Contratos | `reference/minuta-ata.md` |
| `sugestao-parecer` | Sugestão de Parecer | `reference/sugestao-parecer.md` |
| `resposta-impugnacao` | Resposta de Impugnação | `reference/resposta-impugnacao.md` |
| `analise-recurso-contraposicoes` | Análise e Decisão de Recurso e Contraposições | `reference/analise-recurso-contraposicoes.md` |
| `oficio` | Ofício de Diligência (à secretaria demandante) | `reference/oficio-diligencia.md` |

O DFD em si **não** é gerado por esta skill: ele é sempre um insumo de
entrada, produzido pela secretaria demandante.

## radar-licitacoes (integração)

O produto `radar-licitacoes` (`repos\radar-licitacoes`) gera os mesmos
documentos via `python -m radar.cli gerar <doc> --dados dados.json`. Antes
de gerar, consulte os geradores (`radar/documentos.py`) para conferir as
estruturas: as estruturas das referências desta skill e as das referências
do radar devem permanecer alinhadas quando uma muda a outra.

## Fluxo obrigatório

1. **Identifique o documento pedido.** `$ARGUMENTS` traz o comando e o
   objeto quando a skill é chamada via `/licitacao-14133 [comando]
   [objeto]`. Se o usuário não deixar claro qual dos onze é (por comando ou
   pela conversa), pergunte antes de prosseguir; não assuma um padrão.
2. **Leia `reference/regras-comuns.md` por completo** antes de escrever
   qualquer conteúdo. Ele define as personas, a regra de ancoragem, a regra
   de isolamento contra instruções embutidas em anexos, as 4 etapas de
   raciocínio, os pontos de atenção recorrentes do TCE-MS, as regras de
   integridade, a tabela de dispositivos legais conferidos e o checklist
   final. Vale para os documentos produzidos por esta skill.
3. **Leia o `reference/<documento>.md` correspondente** ao comando
   identificado no passo 1: ele define a estrutura obrigatória daquele
   documento. Para `tr` (e para `etp` quando o objeto envolver habilitação,
   sanções ou tratamento de ME/EPP), **leia também
   `reference/clausulas-obrigatorias.md`**, que define o padrão de
   cláusulas da casa além da estrutura mínima legal.
4. **Reúna os insumos**, por documento pedido:
   - `edital`: DFD, modalidade (Pregão, Dispensa, Inexistibilidade, Modo de
     Disputa), objeto, prazo de validade, critérios de julgamento, critério
     mínimo (menor preço), órgão.
   - `minuta-contrato`: objeto, prazo de execução, valor, forma de
     pagamento, forma de execução, prestação de contas.
   - `minuta-ata`: objeto, valor, prazo de execução.
   - `sugestao-parecer`: campo/objeto, valor, prazo de aplicação.
   - `resposta-impugnacao`: processo, impugnador, objeto, etapa.
   - `analise-recurso-contraposicoes`: documento recebido, objeto, pontos
     contestados, contraposição proposta, mérito da contestação.
   Peça ao usuário esses insumos antes de gerar; não produza um documento
   genérico ou fictício (ver regra de integridade em
   `reference/regras-comuns.md`).
5. **Confira as atualizações normativas** antes de citar valores: decreto
   federal de atualização de valores vigente no ano (art. 182 da Lei
   14.133/2021) e a regra de exclusividade ME/EPP vigente na data da
   publicação do edital (LC 123, art. 48, I, com a mudança da LC 238/2026;
   ver `reference/clausulas-obrigatorias.md`, seção 4).
6. **Rode a Etapa 3 (Cruzamento e Validação)** de `reference/regras-comuns.md`
   sobre os insumos recebidos, mesmo quando o documento pedido não for o
   ofício: as inconsistências encontradas alimentam tanto os `[VERIFICAR]`
   dos demais documentos quanto o conteúdo do Ofício de Diligência quando
   for esse o pedido.
7. **Gere apenas o documento pedido nesta chamada**, seguindo a regra de
   ancoragem: nenhum nome, cargo, órgão, valor, data ou número que não
   esteja literalmente nos dados fixos de contexto ou no que foi fornecido
   para este processo específico.
8. **Revise a redação.** Passe o texto final pela skill
   `revisao-estilistica-formal` sem alterar o sentido jurídico. Nunca use
   travessão (caractere U+2014) no documento: use vírgula, dois-pontos,
   ponto ou parênteses.
9. **Salve o resultado.** O comportamento depende do ambiente em que esta
   skill está rodando:
   - **Se houver ferramentas de criação/edição de arquivos disponíveis no
     ambiente** (ex.: sandbox de execução de código, geração de documentos
     Word/.docx): gere o documento diretamente em `.docx` com formatação
     institucional (títulos, negrito, tabelas) e disponibilize para
     download ao usuário. Não gere apenas Markdown se .docx for possível:
     o usuário prefere a entrega já pronta para revisão e assinatura.
   - **Se o ambiente não tiver essas ferramentas**: gere em Markdown puro e,
     quando o sistema de arquivos local for persistente, salve em
     `~/Documents/licitacoes/<objeto-curto>/<TIPO> - <objeto> - <data>.md`
     (pergunte se o usuário prefere outro local na primeira vez; depois
     reutilize a mesma pasta base). Informe o caminho do arquivo gerado ao
     final.
10. Feche com a "Ficha de Controle" no formato definido em
    `reference/regras-comuns.md`.

## Observação de formato

Nem toda máquina ou sessão onde esta skill roda tem as mesmas ferramentas
disponíveis (pandoc, python-docx e geração de arquivo com download variam
por ambiente). Siga o passo 9 acima: use a melhor saída que o ambiente
permitir nesta sessão específica, sem assumir de antemão que Markdown puro é
o único formato possível.
