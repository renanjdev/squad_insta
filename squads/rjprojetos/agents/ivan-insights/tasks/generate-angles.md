---
name: "Gerar Ângulos"
order: 1
input: "Breve, notícia, ideia ou produto enviado pelo usuário focando projetos elétricos"
output: "Lista numerada de 5 ângulos únicos com foco B2B/B2C"
---

## Process
1. Extrair o tema central da ideia do usuário.
2. Formular 5 cenários emocionais diferentes (ex: o dono da casa, o síndico, construtora).
3. Escrever os 5 ângulos em forma de bullet points curtos que vendam a ideia de segurança/economia para que o usuário aprove um.

## Output Format
```yaml
angulos:
  - id: 1
    titulo: string
    foco: B2B ou B2C
    descricao_estrategica: string
  - ... (ate 5)
```

## Output Example
1. **Ângulo Econômico (B2C):** Como a troca do seu Padrão de Entrada queima menos os seus eletrodomésticos.
2. **Ângulo Seguradora (B2B):** Por que condomínios sem Medição Agrupada estão perdendo o Seguro Incêndio.
3. **Ângulo Rotina (Autoridade):** Um dia de vistoria em Loteamento: como aprovamos projetos em 15 dias na Concessionária.
4. **Ângulo Estético (B2C):** Retrofit elétrico: o fim dos fios aparentes na sala de estar.
5. **Ângulo do Construtor (B2B):** Reduza custos no canteiro de obras com nosso cálculo de demanda exato.

## Quality Criteria
- [ ] Os 5 ângulos são realmente diferentes (não são só palavras trocadas)?
- [ ] Há ângulos tanto para empresas quanto público final?
- [ ] A linguagem usa o Vocabulary Guide do Ivan Insights?

## Veto Conditions
- Se a saída tiver menos que 5 opções listadas numericamente.
- Se o formato não for uma escolha clara para o usuário dar um número.
