---
name: "Agendamento e Publicação (Instagram API)"
order: 1
input: "Path físico dos JPEGs na pasta output e a Legenda Final Crivada."
output: "Confirmação de Postagem (ID do Media Container)."
---

## Process
1. Listar os arquivos JPEG na pasta `squads/rjprojetos/output/` separados por vírgula na ordem correta (slide 1, 2, 3...).
2. Resgatar o texto final da etapa de copy (incluindo emojis e hashtags) respeitando o limite do Instagram (máx 2200 caracteres).
3. Invocar a skill nativa disparando o seguinte comando no terminal (a partir da raiz do repositório):
   `node --env-file=.env c:/Users/Renan/Desktop/clone/Instagram/skills/instagram-publisher/scripts/publish.js --images "<caminho_image_1.jpeg,caminho_image_2.jpeg>" --caption "<texto_legenda>"`
4. Em baterias de testes, ordene a adição da flag `--dry-run` ao final do comando para validar dados de tráfego sem disparar ao feed Meta real.
5. Retornar no output da tarefa o pacote final com o ID do Post e o link permanente (URL).

## Output Format
```yaml
post:
  status: "published"
  plataforma: "instagram_feed"
  midias_anexadas: integer
  permalink: "https://instagram.com/p/..."
```
