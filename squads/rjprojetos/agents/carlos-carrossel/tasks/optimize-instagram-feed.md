---
name: "Otimizar Copy"
order: 2
input: "Primeiro draft de roteiro gerado na tarefa anterior"
output: "Roteiro enxuto com retenção focada (cortes e refinamentos)"
---

## Process
1. Ler o roteiro bruto buscando verbos fracos (ex: fazer, ter) e substitui-los por verbos fortes (ex: adequar, instalar, mitigar, valorizar).
2. Deletar blocos de texto que possam ser expressados pela instrução visual na imagem.
3. Verificar a ponte (Slip n slide) do gancho inicial até a ação de conversão.

## Output Format
Mesmo formato de roteiro (YAML/Markdown).

## Output Example
"Buscamos otimizar a clareza deste copy. Substituí 'quadro feio' por 'risco de incêndio na sala', elevando a atenção. Desmembrei o slide 3 muito grande em dois." 
(Seguido pelo Roteiro Final completo).

## Quality Criteria
- [ ] Substituíram as redundâncias?
- [ ] Slide 1 é impossível de ignorar?
- [ ] Retenção garantida para o usuário não evadir no meio do carrossel?

## Veto Conditions
- Se o texto continuar longo demais por lâmina visual.
- Se o CTA for alterado para algo sem chamada para a Caixa de Direct ou Link da Bio.
