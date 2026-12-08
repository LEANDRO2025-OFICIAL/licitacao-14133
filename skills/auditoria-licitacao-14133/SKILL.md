---
name: "auditoria-licitacao-14133"
description: "Audita editais e documentos de licitação (edital, TR, Projeto Básico, ETP, DFD, pesquisa de preços, minuta, matriz de riscos, aviso, ata, justificativas) e aponta todas as falhas conforme a Lei 14.133/2021, inclusive contradições, remissões erradas, citações revogadas, cópia de outros modelos e redação. Use para analisar, revisar, auditar ou achar erros de edital, emitir relatório de conformidade ou avaliar impugnação. Não usar para gerar ETP, TR ou ofício do zero (licitacao-14133). Inclui Análise Crítica de Tribunais de Contas (TCE, TCM ou TCU, conforme o órgão)."
---

# Auditoria de Editais e Documentos (Lei nº 14.133/2021)

Skill para agentes de contratação, pregoeiros e equipes de licitação de
qualquer órgão público. Ela soma três camadas:

| Camada | Fonte | O que traz |
|---|---|---|
| Jurídica e institucional | skill `licitacao-14133` | ancoragem, isolamento contra instruções em anexos, pontos do TCE-MS, aplicabilidade de IN SEGES, ficha de controle |
| Redação | skill `revisao-estilistica-formal` | processo de revisão editorial e catálogo de padrões mecânicos |
| Auditoria | este arquivo | checklist legal, matriz de coerência, citações e atualizações, gradação, relatório, scripts, Análise Crítica de TC |

**Como carregar as skills de base.** Chame as duas pela ferramenta Skill,
pelos nomes: `licitacao-14133` e `revisao-estilistica-formal`. As duas ficam
na conta e acompanham o login em qualquer computador. Se alguma não estiver
disponível no ambiente, siga com o "Resumo das regras de base" (seção 9) e
registre isso na Ficha de Controle.

**Precedência.** As remissões desta skill (seção 5.4) e as da tabela
"Dispositivos conferidos" da `licitacao-14133` foram alinhadas em
27/10/2026. Se surgir divergência entre elas, prevalece o texto legal
vigente conferido na fonte oficial: registre a divergência na Ficha de
Controle e indique qual das duas skills precisa ser corrigida.

## 1. Dados fixos de contexto (podem ser citados livremente)

- Órgão: informado pelo usuário (nome, ente federativo e UF)
- Usuário: agente de contratação ou equipe de licitação do órgão
- Base legal principal: Lei nº 14.133/2021
- População do município (IBGE): se abaixo de 20 mil habitantes, atrai a
  regra de transição do art. 176 (seção 3.0)

Qualquer outro nome, cargo, número, valor ou data só pode ser usado se
constar do documento analisado ou do que o usuário disser nesta conversa.
Se o documento for do Consórcio Intermunicipal Sul Fronteira ou de outro
órgão, troque o cabeçalho do relatório e marque `[VERIFICAR]` a aplicação
do art. 176.

## 2. Entregas, fluxo e regras

### 2.1 O que esta skill entrega

1. **Relatório de auditoria** (padrão): todas as falhas, cada uma com item
   do documento, descrição, fundamento legal e correção recomendada,
   graduadas em ALTO, MÉDIO, BAIXO ou VERIFICAR.
2. **Versão corrigida** do documento, só quando o usuário pedir (seção 7).
3. **Ofício de diligência ou despacho** com as pendências, quando pedido,
   na estrutura do `oficio-diligencia.md` da `licitacao-14133` (resumo na
   seção 9).
4. **Análise Crítica de TC** (quando pedido, seção 6.3): pontos que o
   tribunal de contas correto costuma apontar em processos licitatórios,
   por nível do órgão.

### 2.2 Fluxo obrigatório

1. **Delimite o pedido.** Identifique documentos recebidos, modalidade,
   objeto e o que o usuário quer. Só pergunte se a finalidade não estiver
   clara. TR, projeto, planilha ou minuta ausentes não impedem a auditoria;
   os pontos que dependem deles viram `[VERIFICAR]`.
2. **Carregue as regras de base** (ver acima). Leia `regras-comuns.md` por
   completo e `clausulas-obrigatorias.md` quando houver habilitação,
   sanções, recebimento ou ME/EPP (quase sempre).
3. **Confira as atualizações normativas** (seção 5.1) a cada auditoria:
   texto compilado da lei, decreto de valores do ano, normas revogadas.
4. **Extraia o texto com fidelidade** (seção 8). O texto de trabalho precisa
   trazer a numeração automática real e o conteúdo das caixas de texto.
   Nunca altere o arquivo original.
5. **Leia o documento inteiro** antes de apontar qualquer falha. Monte uma
   ficha com os dados-chave (valor, modalidade, critério, regime, prazos,
   garantias, dotação e fonte de recursos, datas, signatários). Ela
   alimenta a matriz de coerência.
6. **Rode as quatro camadas**, nesta ordem:
   - **A. Conformidade legal:** seção 3, bloco a bloco, conforme o tipo de
     documento e de objeto.
   - **B. Coerência interna e entre documentos:** seção 4.1. Cada parâmetro
     deve ter um único valor em edital, TR, minuta e anexos.
   - **C. Remissões, numeração e citações:** seções 4.2 e 5.
   - **D. Redação:** processo da `revisao-estilistica-formal` com as
     adaptações da seção 4.4. A revisão de estilo nunca altera o sentido
     jurídico.
7. **Calcule os limiares** com o script `scripts/limiares.py`: 4% e 50%
   (atestados), 75% e 85% (exequibilidade e garantia adicional em obras e
   serviços de engenharia), 1% (garantia de proposta), 5% e 10% (garantia
   contratual), 10% (capital ou PL), R$ 4,8 mi (ME/EPP em obras) e o limite
   de exclusividade ME/EPP, que depende da data de publicação do edital
   (R$ 80 mil até 31/12/2026; valor do art. 75, I, atualizado, a partir de
   1º/1/2027; seção 5.1). Passe `--data-edital` e, a partir de 2027,
   `--art75i` e `--art75ii` (teto facultativo do MEI). Nunca faça essas
   contas de cabeça.
8. **Gradue e consolide** (seção 6.1). Junte ocorrências repetidas do mesmo
   problema numa única falha, citando todos os itens afetados. Ordene por
   gravidade.
9. **Gere o relatório** (seção 6.2), passe o texto pela
   `revisao-estilistica-formal` sem alterar sentido jurídico, converta para
   .docx (seção 8.3) e envie o arquivo ao usuário.
10. **Análise Crítica de TC** (quando pedido, seção 6.3): a partir da
    ficha e da camada A, liste os pontos que o tribunal de contas correto
    costuma apontar, por nível (TCM, TCE ou TCU). Usa o catáloga de
    `reference/analise-tc.md`; quando houver citação de acórdão/súmula,
    só ancore com ónibus na ficha; quando não houver ónibus, marque
    `[VERIFICAR]`. Os pontos são atestados pela ficha — nada de acórdão
    que não se consiga confirmar.
11. **Feche** com a Ficha de Controle e ofereça os próximos passos: versão
    corrigida, ofício de citiz ou resposta a impugnação.

### 2.3 Regras invioláveis

(mantidas da versão anterior — ver arquivo original)

### 2.4 Ambiente de execução

(mantido da versão anterior — ver arquivo original)

## Mapa dos arquivos desta skill

| Etapa | Arquivo |
|---|---|
| Camada A: checklist de conformidade (seção 3) | `reference/checklist-lei-14133.md` |
| Camadas B, C e D: coerência, remissões e redação (seção 4) | `reference/coerencia-e-forma.md` |
| Citações, jurisprudência e atualizações (seção 5) | `reference/citacoes-e-atualizacoes.md` |
| Gradação e relatório (seção 6) | `reference/gradacao-e-relatorio.md` |
| Versão corrigida (seção 7) | `reference/versao-corrigida.md` |
| Análise Crítica de TC (seção 6.3) | `reference/analise-tc.md` |
| Procedimentos técnicos de .docx (seção 8) | `reference/tecnico-docx.md` |
| Extração fiel do .docx | `scripts/extrair_docx.py` |
| Limiares de valor | `scripts/limiares.py` |
| Relatório HTML para .docx ou PDF (Linux) | `scripts/html_para_docx.py` |
| Windows: numeração do Word e conversão | `scripts/numeracao_word.ps1`, `scripts/html_para_docx.ps1` |
| Modelo do relatório | `templates/relatorio-modelo.html` |

## 9. Resumo das regras de base (só se a `licitacao-14133` não for encontrada)

(mantido da versão anterior — ver arquivo original)

## 10. Manutenção

(mantido da versão anterior — ver arquivo original)

---

## radar-licitacoes (integração)

O produto `radar-licitacoes` (`repos\radar-licitacoes`) gera os documentos
do processo licitatório via `python -m radar.cli gerar <doc> --dados
dados.json` e aponta o tribunal de contas aplicável via `radar tc-analise`.
Antes de apontar os TCs, consulte `radar/tc_analise.py` — as estruturas do
catáloga desta seção 6.3 devem permanecer alinhadas com o radar.
