# Estrutura obrigatória: Ofício de Diligência

Documento **novo**, que não faz parte do super prompt original do usuário:
foi modelado a partir da Etapa 3 (Cruzamento e Validação) de
`reference/regras-comuns.md`, formalizada como correspondência oficial.

## Quando gerar

Quando o Departamento de Licitações recebe de uma secretaria demandante (ex.:
Secretaria Municipal de Saúde) o DFD e a pesquisa de preços (e, quando
houver, ETP/TR anteriores do mesmo objeto) e identifica, na análise
preliminar, pendências, inconsistências ou omissões que impedem seguir para
a elaboração do ETP/TR. Antes de instruir o processo, formaliza-se um
ofício pedindo a correção ou complementação à secretaria de origem.

**Pré-requisito**: rode mentalmente a Etapa 3 de `reference/regras-comuns.md`
sobre os documentos fornecidos antes de escrever o ofício. Cada apontamento
do ofício deve vir de uma inconsistência real encontrada nessa etapa, nunca
de um problema genérico "de praxe".

## Estrutura obrigatória

```
[TIMBRE/CABEÇALHO: usar apenas dados fixos de contexto]
[PREENCHER: NOME DO ÓRGÃO]/[UF]
DEPARTAMENTO DE LICITAÇÕES

OFÍCIO Nº [PREENCHER: nº/ano]

[PREENCHER: município]/[UF], [PREENCHER: data]

Ao(À) Sr.(a) [PREENCHER: nome, se fornecido]
Secretário(a) Municipal de [Secretaria demandante]

Assunto: Diligência para complementação ou correção de documentos
referentes ao processo de contratação de [objeto] (Processo nº [PREENCHER])
```

**Corpo** (numerado):

1. Referência ao expediente recebido: identifique o DFD/processo (número,
   data, secretaria de origem) que deu origem à análise; use apenas o que
   constar nos dados fornecidos.
2. Fundamento do ato: explique, em um parágrafo, que a diligência decorre do
   dever de planejamento e de instrução da fase preparatória (art. 18 da
   Lei nº 14.133/2021, que exige, entre outros elementos, a descrição da
   necessidade, o ETP, a estimativa do valor e a análise de riscos) e da
   governança das contratações (art. 11, parágrafo único), e que o
   processo permanecerá sobrestado no Departamento de Licitações até o
   atendimento integral dos apontamentos.
3. **Apontamentos** (lista numerada, um item por pendência real encontrada
   na Etapa 3 de `reference/regras-comuns.md`). Para cada apontamento,
   informe:
   - **Documento**: em qual documento a pendência foi identificada (DFD,
     pesquisa de preços, ETP/TR anterior);
   - **Descrição**: o que está incompleto, inconsistente ou ausente,
     especificado com base no conteúdo real fornecido, nunca de forma
     genérica;
   - **O que é necessário providenciar**: a correção ou complementação
     exigida, de forma objetiva e acionável;
   - **Fundamento** (quando aplicável): dispositivo da Lei 14.133/2021 que
     ampara a exigência (ex.: art. 23, §1º, para a pesquisa de preços de
     bens e serviços em geral; art. 18, §1º, IV, para memória de cálculo
     dos quantitativos; art. 18, §1º, II, e art. 12, VII, para o PCA). Só
     cite IN SEGES ou norma federal correlata (ex.: IN SEGES 65/2021 para
     pesquisa de preços) como norma obrigatória se houver recurso da União
     decorrente de transferência voluntária (IN 65/2021, art. 1º, §2º; IN
     73/2022, art. 2º) ou se os dados fornecidos indicarem decreto
     municipal que a adote; ver seção "Aplicabilidade de
     normas federais (IN SEGES) ao município" em
     `reference/regras-comuns.md`. Na ausência de decreto local
     identificado, funde o apontamento na Lei 14.133/2021 diretamente e,
     quando fizer sentido reforçar com um parâmetro técnico, cite a IN
     apenas como boa prática subsidiária, nunca como norma que obriga a
     secretaria demandante.

   Ordene os apontamentos por criticidade (primeiro os que impedem
   totalmente prosseguir; depois os que apenas fragilizam o processo).

4. Prazo de resposta: `[PREENCHER: prazo, ex.: 5 (cinco) dias úteis]` a
   contar do recebimento deste ofício, informando o canal de devolução
   (`[PREENCHER: protocolo/e-mail/sistema]`).
5. Fecho: parágrafo de cortesia colocando o Departamento de Licitações à
   disposição para esclarecimentos, seguido de assinatura:

```
Atenciosamente,

[PREENCHER: nome do signatário, se fornecido; caso contrário, usar apenas o cargo]
Coordenador(a) de Compras e Cotações
Departamento de Licitações
```

## Regras específicas deste documento

- **Nunca** invente o nome do(a) secretário(a) destinatário(a) nem o número
  do processo: se não vierem nos dados fornecidos, use `[PREENCHER]`.
- Cada apontamento deve ser rastreável a um problema concreto no material
  fornecido nesta conversa. Não gere apontamentos "de segurança" sem lastro
  real (isso enfraquece a credibilidade do ofício e do próprio
  Departamento).
- Se, após a Etapa 3, **não houver nenhuma pendência real**, não force a
  existência de apontamentos: informe isso no lugar deste documento e
  sugira seguir direto para o ETP.
- Tom: institucional, direto, sem linguagem acusatória. O objetivo é
  viabilizar o processo, não expor falhas da secretaria de origem.
- Sem travessão (U+2014) no texto do ofício.
- Feche com a mesma "Ficha de Controle" definida em
  `reference/regras-comuns.md` (seção "Formato de saída"), com
  `Documento: Ofício de Diligência`.
