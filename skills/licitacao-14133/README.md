# licitacao-14133: skill do Claude para licitações

Skill para gerar, a partir de DFD, pesquisa de preços/mapa de apuração e
(quando houver) ETP/TR de contratações anteriores:

- Estudo Técnico Preliminar (ETP)
- Mapa de Riscos
- Termo de Referência (TR)
- Ofício de Diligência (para devolver pendências à secretaria demandante)

Tudo conforme a Lei nº 14.133/2021 e a LC nº 123/2006, para qualquer órgão
público brasileiro.

Remissões legais conferidas em 22/10/2026, já considerando a LC nº
238/2026 (exclusividade ME/EPP a partir de 1º/1/2027) e o Decreto nº
12.807/2025 (valores de 2026). A cada 1º de janeiro, atualize na tabela
"Dispositivos conferidos" de `reference/regras-comuns.md` o decreto de
valores do ano. A partir de 1º/1/2027, esse decreto define também o limite
de exclusividade ME/EPP (LC 123, art. 48, I, redação da LC 238/2026).

Revisão de 26/10/2026 (auditoria da skill): fonte de recursos e IN SEGES
obrigatórias em transferências voluntárias da União; data de referência do
art. 176; checklist de equipamentos médico-hospitalares; proporcionalidade
do Mapa de Riscos; ajustes de remissão (art. 47, §2º; LC 238, art. 8º).

## Instalar

Claude Desktop ou claude.ai: Customize, Skills, Add, e envie o .zip desta
pasta. Se já existir uma skill com este nome, substitua a antiga.

Claude Code numa máquina nova:

```powershell
cd "$env:USERPROFILE\.claude\skills"
git clone https://github.com/LEANDRO2025-OFICIAL/licitacao-14133.git
Copy-Item -Recurse licitacao-14133\skills\licitacao-14133 .\licitacao-14133
```

Reinicie o Claude Code (ou abra uma sessão nova): a skill `licitacao-14133`
passa a aparecer na lista de skills disponíveis automaticamente.

## Usar

Dentro de uma conversa, cole ou anexe o DFD, a pesquisa de preços e (se
tiver) o ETP/TR anteriores do mesmo objeto, e peça, por exemplo:

> gerar o ETP para [objeto da contratação]

ou aponte diretamente para a skill:

> /licitacao-14133 etp [objeto]

Comandos disponíveis: `etp`, `mapa-riscos`, `tr`, `oficio`.

## Atualizar (sincronizar entre as duas máquinas)

Fonte única: o repositório git. Gere o .zip para o claude.ai a partir dele
e, antes de enviar, confira que o campo `description` do cabeçalho do
`SKILL.md` está entre aspas (sem elas, o YAML fica inválido por causa de
"Gatilhos:" e das aspas internas).

Ao terminar de editar numa máquina:

```powershell
git add -A; git commit -m "..."; git push
```

Ao começar na outra:

```powershell
git pull
```
