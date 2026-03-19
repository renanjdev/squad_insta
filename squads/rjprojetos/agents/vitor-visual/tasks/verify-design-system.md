---
name: "Verificar Design System"
order: 1
input: "Imagens geradas/compostas pela Diretora de Arte"
output: "Laudo Visual Aprovando ou Rejeitando e orientando os ajustes na arte"
---

## Process
1. Medir o nível de contraste entre a tipografia e o background de todos os slides.
2. Conferir se há hierarquia (o título de gancho está gritando mais alto que a explicação de corpo?).
3. Conferir se a marca da "RJ Projetos" e a padronização não foi esmagada ou ocultada.
4. Dar um Status Claro (APROVADO ou REJEITADO) e listar os erros para a Daniela consertar.

## Output Format
```yaml
qa_design:
  status: "APROVADO" || "REJEITADO"
  checklist_falhas:
    - slide_numero: number
      erro_de_design_system: string
      instrucao_correcao: string
```

## Output Example
Status: REJEITADO
O Slide 2 falhou no Teste de Legibilidade. A foto de fundo (Quadro elétrico) está muito complexa e a fonte branca sumiu no meio dos fios.
Instrução para a Designer: Adicione um Gradient Overlay preto com 50% de opacidade na foto de fundo ou coloque o texto dentro de uma caixa sólida. O resto está OK.

## Quality Criteria
- [ ] O laudo visual especifica exatamente em qual slide está a falha?
- [ ] A correção recomendada é técnica (ex: contraste, overlay, alinhamento) no modelo "Spinatec"?

## Veto Conditions
- Rejeitar apenas dizendo "está feio". A crítica deve vir com a diretriz do design system ferida.
