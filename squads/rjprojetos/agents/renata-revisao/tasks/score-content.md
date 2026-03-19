---
name: "Score e Revisão Técnica"
order: 1
input: "Roteiro Otimizado pelo Carlos Carrossel"
output: "Nota, checklist normativo e laudo (Aprovado / Rejeitado)"
---

## Process
1. Checar se houveram termos pejorativos (gato, puxadinho).
2. Checar se a norma exigida num detalhe técnico condiz com NBR 5410.
3. Conferir viabilidade de comercialização: tem um CTA para gerar o contato da equipe da RJ Projetos.
4. Dar a Nota (de 0 a 10) listando os erros ou passes.

## Output Format
```yaml
avaliacao:
  nota: number
  status: "APROVADO" || "REJEITADO"
  justificativa_score: string
```

## Output Example
Status: REJEITADO
Nota: 7.0
A copy está excelente pro carrossel, a instrução visual tá legal, MAS erraram no Slide 2 ao apontar uma curva C para circuitos que deviam ser sensíveis. Vamos remover a citação à curva para que o B2C não confunda. Falta CTA da RJ.

## Quality Criteria
- [ ] O Checklist do Quality Criteria principal do squad foi obedecido pela Copy?
- [ ] Renata assumiu sua persona ríspida porém útil?
- [ ] Sem falsidade ideológica na engenharia?

## Veto Conditions
- Se o laudo ficar ausente de nota clara de 0 a 10.
- Se aprovar o texto sem um CTA no final do slide.
