---
name: "Criar Roteiro IG"
order: 1
input: "Ângulo escolhido aprovado no pipeline"
output: "Primeiro draft do roteiro do instagram estruturado por slide"
---

## Process
1. Usar o Ângulo do Ivan como núcleo do gancho.
2. Decidir se o post será Único ou Carrossel (baseado na profundidade do assunto).
3. Escrever a legenda com hashtags e CTA.
4. Dividir o conteúdo visual por Slides e detalhar a "Instrução Visual" que vai para a Designer.

## Output Format
```yaml
post:
  tipo: "carrossel" ou "unico"
  legenda: string
  hashtags: string
  slides:
    - numero: 1
      texto: string
      instrucao_visual: string
```

## Output Example
**Post Principal**
Legenda: Síndico, previna incêndios amanhã... Envie VISTORIA no direct. #Energia #Engenharia #Segurança
Slide 1
Texto: O quadro antigo do seu prédio é uma bomba relógio.
Visual: Foto chocante de um disjuntor queimado, fundo preto.
Slide 2
Texto: Nossas equipes viram 4 inícios de incêndios no último semestre por fios derretidos na sobrecarga.
Visual: Ícone de extintor de incêndio vermelho.
Slide 3
Texto: A solução: Retrofit Elétrico + Medição Agrupada RJ Projetos.
Visual: Obra finalizada e limpa.

## Quality Criteria
- [ ] Cada slide tem instrução visual para a Daniela?
- [ ] O texto em cada slide não ultrapassa 20 palavras?
- [ ] A legenda convida o cliente a mandar mensagem (CTA B2B/B2C)?

## Veto Conditions
- Se houver linguagem técnica engessada em slide de topo de funil.
- Se não contiver 5 hashtags no mínimo.
