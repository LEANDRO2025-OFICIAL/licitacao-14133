# licitacao-14133

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/)

CLI em Python, de código aberto, que monta a estrutura de nove documentos do processo licitatório brasileiro a partir de um arquivo JSON, conforme a Lei nº 14.133/2021, e lista pontos de conferência de acordo com a esfera do órgão (municipal, estadual ou federal).

- Site do projeto, com demonstração: https://leandro2025-oficial.github.io/licitacao-14133/
- Página do produto no site da LS AGI Brasil: https://leandro2025-oficial.github.io/LS-AGI-BRASIL/produtos/licitacao-14133.html
- Contato: lslicitacoes22@gmail.com

> **EN** — Open-source Python CLI that drafts the skeleton of nine Brazilian public procurement documents (Law 14.133/2021) from a small JSON file and prints a fixed checklist of review points for the contracting body's tier (municipal, state or federal). Output is a Markdown working draft with `[PREENCHER]` ("fill in") markers. It does not write the merits, does not search case law and is not legal advice.

## O que faz

- Gera nove documentos em Markdown: DFD, ETP, TR, edital, minuta de contrato, minuta de ata de registro de preços, sugestão de parecer, resposta de impugnação e análise de recurso e contraposições.
- Repete órgão, processo, objeto, modalidade, valor e prazo em todos os documentos, a partir de um único arquivo.
- Estrutura o ETP pelos 13 incisos do art. 18, §1º, e o TR pelas alíneas "a" a "j" do art. 6º, XXIII, da Lei nº 14.133/2021.
- Classifica a esfera do órgão pelo nome e lista pontos de conferência com o dispositivo legal de cada um: seis comuns e um bloco por esfera (14 no catálogo).
- Python 3.10 ou superior, só biblioteca padrão em tempo de execução, sem acesso à rede.
- 32 testes em pytest, executados na integração contínua.

## O que não faz

- Não redige o mérito. O que depende de decisão da equipe sai marcado com `[PREENCHER]`.
- Não pesquisa jurisprudência nem consulta decisões de tribunal. Os pontos de conferência são um catálogo fixo em `radar/tc_analise.py`.
- Não distingue por estado. A saída rotula a esfera municipal como "Tribunal de Contas Municipal"; na maior parte dos estados, quem fiscaliza os municípios é o Tribunal de Contas do Estado.
- Não valida valor, prazo ou modalidade: entram como texto e saem como vieram. O campo `data_edital` é aceito, mas ainda não é usado pelos geradores.
- Não substitui a análise jurídica do órgão. Toda saída é rascunho.

## Início rápido

```sh
git clone https://github.com/LEANDRO2025-OFICIAL/licitacao-14133.git
cd licitacao-14133
python -m pip install -e .
```

Listar os documentos, gerar um deles e listar os pontos de conferência:

```sh
licitacao-14133 docs
licitacao-14133 gerar etp --dados dados-exemplo.json > etp.md
licitacao-14133 tc-analise --dados dados-exemplo.json
```

O mesmo programa também responde pelo nome `radar`. Sem instalar, use `python -m radar.cli` no lugar de `licitacao-14133`.

## Demonstração

Entrada, [`dados-exemplo.json`](./dados-exemplo.json). Órgão, processo e valores são fictícios.

```json
{
    "orgao": "Município Exemplo/MS",
    "objeto": "Suprimentos e materiais de limpeza",
    "modalidade": "Pregão",
    "valor": "R$ 1.000.000,00",
    "prazo": "90 dias",
    "numero_processo": "000/2026",
    "data_edital": "10/12/2026"
}
```

Início da saída real de `licitacao-14133 gerar etp --dados dados-exemplo.json` (versão 0.1.0):

```text
# Estudo Técnico Preliminar (ETP)

**Órgão:** Município Exemplo/MS
**Processo:** 000/2026
**Objeto:** Suprimentos e materiais de limpeza
**Modalidade:** Pregão

Base legal: Art. 6º, XX, e Art. 18, caput e §§1º e 2º, da Lei nº 14.133/2021.

1. Descrição da necessidade da contratação, considerado o problema a ser
   resolvido sob a perspectiva do interesse público.
   - Necessidade: Suprimentos e materiais de limpeza

2. Demonstração da previsão da contratação no Plano de Contratações Anual,
   indicando o alinhamento com o planejamento da Administração.
   - [PREENCHER: PCA vigente]

3. Requisitos da contratação.
   - [PREENCHER]
```

Início da saída real de `licitacao-14133 tc-analise --dados dados-exemplo.json`:

```text
# Análise Crítica do TC aplicável

**Órgão:** Município Exemplo/MS
**Tribunal de Contas:** Tribunal de Contas Municipal

## Pontos que seriam apontados:

- tc-01: Definir o prazo de pagamento coerente e uniforme entre EDITAL, TR, Minuta e Contrato. (Art. 92, V e VI, e art. 141 da Lei nº 14.133/2021.)
- tc-02: Exigir justificativa técnica e econômica para o parcelamento ou não do objeto e conferir o tratamento diferenciado a ME/EPP. (Art. 18, §1º, VIII, art. 40, V, 'b', e art. 47, II, da Lei nº 14.133/2021; Súmula TCU nº 247; arts. 47 a 49 da LC nº 123/2006.)
- tc-03: Designar fiscal do contrato e conferir as cláusulas de gestão e fiscalização da execução. (Art. 117 da Lei nº 14.133/2021.)
```

A saída completa tem nove pontos para a esfera municipal. Confira cada dispositivo na fonte oficial antes de usá-lo em um processo.

## Estrutura

| Caminho | Função |
|---|---|
| `radar/cli.py` | Linha de comando (`docs`, `gerar`, `tc-analise`) e leitura do JSON com limite de tamanho |
| `radar/documentos.py` | Um gerador por documento |
| `radar/entidade.py` | Classificação da esfera do órgão |
| `radar/tc_analise.py` | Catálogo de pontos de conferência |
| `tests/` | Testes em pytest |
| `skills/` | Dois roteiros para o Claude, independentes da CLI |
| `docs/` | Site do projeto (GitHub Pages) |

## Skills do Claude

A pasta [`skills/`](./skills) traz dois roteiros em texto para quem usa o Claude (Claude Code, Claude Desktop ou claude.ai). Eles não são executados pela CLI.

- [`licitacao-14133`](./skills/licitacao-14133): orienta a redação de ETP, mapa de riscos, TR, edital, minutas, parecer, resposta de impugnação, análise de recurso e ofício de diligência a partir de um DFD e de uma pesquisa de preços.
- [`auditoria-licitacao-14133`](./skills/auditoria-licitacao-14133): orienta a auditoria de editais e documentos conforme a Lei nº 14.133/2021.

Para instalar no Claude Code, copie a pasta da skill para `~/.claude/skills/`. No Claude Desktop ou claude.ai, compacte a pasta em .zip e envie em Customize, Skills. Os roteiros citam uma terceira skill de revisão de texto (`revisao-estilistica-formal`) que não faz parte deste repositório.

## Testes

```sh
python -m pip install pytest
python -m pytest tests -q
```

## Contribuição

Abra uma issue descrevendo a mudança antes do pull request. Correções de fundamento legal são bem-vindas, sempre com a fonte oficial.

## Licença

MIT. Veja [LICENSE](./LICENSE).

## Mantenedor e outros produtos

Leandro Santos, LS AGI Brasil. Contato: lslicitacoes22@gmail.com

- [LS AGI Brasil](https://leandro2025-oficial.github.io/LS-AGI-BRASIL/): site institucional.
- [CicloGov](https://leandro2025-oficial.github.io/fiscalize/): suíte para o órgão público.
- [LS Licitante](https://leandro2025-oficial.github.io/ls-busca/): produto comercial para empresas que vendem ao governo, com acesso por convite.

Os documentos gerados são minutas e exigem revisão jurídica do órgão.
