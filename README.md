# licitacao-14133

[![CI](https://github.com/LEANDRO2025-OFICIAL/licitacao-14133/actions/workflows/ci.yml/badge.svg)](https://github.com/LEANDRO2025-OFICIAL/licitacao-14133/actions/workflows/ci.yml)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-1e3a7b)
![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-1e3a7b)

<p><a href="#português">Português</a> &nbsp;|&nbsp; <a href="#english">English</a></p>

---

## Português

Linha de comando que monta a estrutura dos documentos de uma contratação pública pela **Lei nº 14.133/2021** e indica o tribunal de contas competente para o órgão, com uma lista de verificação dos pontos que esses tribunais costumam examinar.

Feito para o servidor de prefeitura pequena que monta o processo sozinho: em vez de partir de um modelo copiado de outro órgão, ele parte de uma estrutura que segue a ordem dos incisos da lei.

### O que faz

| Comando | Resultado |
| --- | --- |
| `radar gerar etp --dados processo.json` | Estudo Técnico Preliminar na ordem do Art. 18, §1º, com os campos do processo já preenchidos e marcações `[PREENCHER]` onde falta informação. |
| `radar gerar tr`, `edital`, `dfd`, `minuta-contrato`, `minuta-ata` | Demais peças da fase preparatória e do contrato. |
| `radar gerar sugestao-parecer`, `resposta-impugnacao`, `analise-recurso-contraposicoes` | Peças de resposta e de controle. |
| `radar tc-analise --orgao "Município de Exemplo/MS"` | Tribunal de contas competente e pontos a verificar, cada um com o dispositivo legal. |

### Tribunal competente

O tribunal é escolhido pelo nível do órgão e pela UF:

- Órgão federal: TCU.
- Órgão estadual: TCE da UF (TCDF no Distrito Federal).
- Município: em regra o TCE da UF. Os municípios de São Paulo e do Rio de Janeiro têm tribunal próprio (TCM-SP e TCM-RJ), e os da Bahia, de Goiás e do Pará são fiscalizados pelo tribunal estadual dos municípios (TCM-BA, TCM-GO e TCM-PA).
- Quando há recurso federal repassado ao município, a saída lembra que o TCU também fiscaliza.

Os fundamentos citam só a Lei nº 14.133/2021, a LC nº 123/2006, a LGPD e a Constituição, conferidos no texto da lei. Um teste impede que entre citação de acórdão, súmula ou decreto sem conferência.

### Exemplo

```console
$ radar tc-analise --orgao "Município de Exemplo/MS"
# Análise crítica do tribunal de contas competente

**Órgão:** Município de Exemplo/MS
**Tribunal de Contas:** Tribunal de Contas do Estado (TCE-MS)

## Pontos a verificar

- tc-01: Prazo e condições de pagamento idênticos no edital, no termo de referência e na minuta de contrato. (Art. 25, caput, da Lei nº 14.133/2021.)
- tc-02: Justificativa técnica e econômica para o parcelamento ou não do objeto, com o tratamento diferenciado a ME e EPP. (Art. 18, §1º, VIII, e Art. 40, V, b, da Lei nº 14.133/2021; Arts. 47 a 49 da LC nº 123/2006.)
...
```

### Instalação

```sh
git clone https://github.com/LEANDRO2025-OFICIAL/licitacao-14133.git
cd licitacao-14133
python -m pip install -e .
radar gerar etp --dados dados-exemplo.json
python -m pytest -q
```

Python 3.10 ou superior, sem dependências em tempo de execução.

### Limites

Os documentos gerados são estrutura, não texto final: a justificativa da necessidade, as quantidades e a pesquisa de preços continuam sendo trabalho do órgão. A lista de pontos não é exaustiva e não substitui a consulta à jurisprudência e às normas do tribunal competente.

### Contato

Projeto aberto da LS AGI Brasil, sob licença MIT. Outros projetos: [LS Busca](https://github.com/LEANDRO2025-OFICIAL/ls-busca) e [Fiscalize](https://github.com/LEANDRO2025-OFICIAL/fiscalize). Contato: **lslicitacoes22@gmail.com**.

---

## English

Command-line tool that scaffolds the documents of a Brazilian public procurement under **Law 14.133/2021** and identifies the competent Court of Accounts for the contracting body, with a checklist of points those courts usually examine.

- `radar gerar <document>` builds the preliminary study (ETP), terms of reference, notice, contract and registration minutes, and response documents, following the order of the law's provisions, with `[PREENCHER]` markers where data is missing.
- `radar tc-analise` picks the court by government level and state: TCU for federal bodies, the state TCE for state bodies and, as a rule, for municipalities, except São Paulo and Rio de Janeiro cities (own municipal courts) and Bahia, Goiás and Pará (state courts dedicated to municipalities).
- Legal grounds cite only Law 14.133/2021, Complementary Law 123/2006, the LGPD and the Constitution. A test blocks unverified case-law citations.

Output is a scaffold, not a final text, and the checklist is not exhaustive. MIT License. Contact: **lslicitacoes22@gmail.com**.
