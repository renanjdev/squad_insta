---
name: "Gerar Feedback de Refação"
order: 2
input: "Laudo do Score com lista de erros graves (quando houver)"
output: "Orientações para o ciclo de rejeição de volta pro Carlos."
---

## Process
1. Pegar a lista de coisas falhas detectadas no Score Content.
2. Criar uma To-Do list exata do que o Carlos Carrossel deve re-escrever ("Mude A para B").
3. Finalizar e passar a tocha processual.

## Output Format
```yaml
refacao:
  deve_refazer: boolean
  instrucoes_de_correcao: list of string
```

## Output Example
- Altere o Slide 2: Cortar termos NBR desnecessários que poluem.
- Adicione na Legenda "Agende nossa visita."
(Carlos, repasse essa versão do slide dois e está pronto).

## Quality Criteria
- [ ] A instrução foca no cirúrgico, sem mandar reescrever do zero à toa?

## Veto Conditions
- Dar feedback destrutivo sem a instrução de saída clara pro agente seguinte.
