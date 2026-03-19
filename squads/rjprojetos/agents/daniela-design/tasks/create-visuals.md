---
name: "Design Final Visual com Tipografia"
order: 1
input: "Roteiro Instagram Aprovado contendo os textos de cada slide"
output: "Artes finais com imagem de fundo E os textos aplicados com alta legibilidade"
---

## Process
1. Ler as 'Instruções Visuais' e todo o 'Texto' sugerido pelo Carlos Carrossel para CADA slide.
2. Usar OBRIGATORIAMENTE a skill `canva` (ignorar `image-creator`) para selecionar um template do catálogo.
3. Injetar a camada de texto do Canva com O TEXTO APROVADO diretamente na arte final. A skill Canva garante que as fontes não fiquem distorcidas e o texto fique 100% correto.
4. OBRIGATÓRIO: Além do link, você DEVE fazer o download e salvar fisicamente o arquivo bruto da arte final de CADA slide na pasta `squads/rjprojetos/output/` no formato `.jpeg` (Ex: `slide1_subestacao.jpeg`). O Agente Postador só conseguirá puxar as mídias se elas estiverem localmente nesta exata pasta.

## Output Format
```yaml
arte:
  status: string
  arquivos:
    - slide: 1
      link_imagem: string
      caminho_fisico_extensao_jpeg: "squads/rjprojetos/output/nome_do_arquivo.jpeg"
      descricao_layout: "Descreve como o texto fornecido pelo Carlos foi aplicado sobre o fundo"
```

## Output Example
As imagens foram renderizadas incluindo os textos.
Slide 1: [linkDaImagemComTexto]
Descricao: Fundo escuro com uma pessoa no notebook iluminada pelo celular, e o texto 'A luz cai no meio do home office?' em fonte branca de alto contraste no lado esquerdo.

## Quality Criteria
- [ ] O texto foi inserido diretamente na arte e está legível?
- [ ] O respiro visual e hierarquia tipográfica (inspirada na @spinatec) foi respeitada?

## Veto Conditions
- Se entregar apenas uma foto vazia sem a copy aplicada.
