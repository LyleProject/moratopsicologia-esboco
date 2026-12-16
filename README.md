# Morato Psicologia (esboço)

Site de uma página da Morato Psicologia, em Francisco Morato/SP. HTML, CSS e JavaScript puros, sem framework e sem etapa de build.

Publicado em: https://lyleproject.github.io/moratopsicologia-esboco/

## Estrutura

- `index.html`: todo o conteúdo, os dados de SEO (título, descrição, Open Graph, Schema.org `MedicalClinic`) e o script que escolhe a versão de época.
- `css/estilo.css`: estilos. As versões de época ficam no fim do arquivo, em "VERSÕES DE ÉPOCA".
- `js/site.js`: menu, animações ao rolar, fotos ampliadas, confete do Ano Novo e seletor "Prévia".
- `img/`: fotos da clínica em WebP, com JPG de reserva.
- `deco/`: artes de Natal e de Ano Novo (só são baixadas na versão que as usa).
- `fonts/`: fontes Petrona (títulos) e Figtree (textos), hospedadas no próprio site.
- `og.jpg`: imagem de compartilhamento (1200 × 630).

## Versões de época

A troca é automática, pela data de quem visita:

| Versão   | Período                    |
|----------|----------------------------|
| Natal    | 20 de novembro a 25 de dezembro |
| Ano Novo | 26 a 31 de dezembro        |
| Normal   | restante do ano            |

Para ver qualquer versão fora da data, use o botão "Prévia" (canto inferior esquerdo) ou o endereço:

- `?tema=natal`
- `?tema=ano-novo`
- `?tema=normal`

## WhatsApp

Todos os botões abrem `https://wa.me/5511964582762` com uma mensagem já escrita. Para trocar o número, procure por `5511964582762` no `index.html`. As mensagens ficam no parâmetro `text` de cada link, codificadas para URL.

## Cuidados com o conteúdo (CFP)

- Sem depoimento de paciente, nota de avaliação, promessa de resultado, preço ou "melhor".
- Sem afirmar convênio nem horários específicos: apenas "Atendimento com hora marcada".
- Nome e CRP da psicóloga no rodapé, junto do aviso do CVV (188).
- Sem fotos com rosto de paciente ou de criança.

## Ao mudar de endereço

Se o site for para um domínio próprio, atualize o endereço em `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image` e os dois blocos de Schema.org), em `sitemap.xml` e em `robots.txt`.

Site desenvolvido por Lyle.
