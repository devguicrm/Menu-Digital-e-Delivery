# Menu Digital Delivery

Cardápio digital responsivo desenvolvido com HTML, CSS e JavaScript. O projeto simula um sistema simples de delivery com listagem de produtos, filtros por categoria, busca, carrinho de compras, cálculo de subtotal/entrega e envio do pedido formatado pelo WhatsApp.

## Funcionalidades

- Listagem dinâmica de produtos via JavaScript
- Filtro por categoria
- Busca por nome ou descrição
- Carrinho lateral interativo
- Adicionar, remover e alterar quantidade de itens
- Persistência do carrinho com LocalStorage
- Formulário com dados do cliente
- Cálculo de subtotal, taxa de entrega e total
- Envio do pedido pelo WhatsApp
- Layout responsivo
- Animações ao rolar a página

## Tecnologias

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Font Awesome

## Como personalizar

No arquivo `script.js`, altere o número do WhatsApp:

```js
const WHATSAPP_NUMBER = "5541999999999";
```

Também é possível editar os produtos dentro do array `products`.

## Publicação

O projeto pode ser publicado no GitHub Pages usando a branch `main` e a pasta `/root`.
