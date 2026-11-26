# 🍲 Cantina da Raquel - Cardápio Online & Pedidos WhatsApp

Site oficial e cardápio digital da **Cantina da Raquel | Comida Caseira** ([@cantinadaraquel_](https://www.instagram.com/cantinadaraquel_/)).

Construído com HTML5, CSS3 moderno e JavaScript puro (Vanilla ES6+), sem necessidade de build ou frameworks pesados. Rápido, responsivo para celulares e integrado diretamente com pedidos via WhatsApp.

---

## 🚀 Funcionalidades

- **📱 Design Mobile-First**: Otimizado para celular, simulando um aplicativo de delivery moderno (estilo iFood/Daki).
- **📋 Cardápio Interativo**: Categorias navegáveis (Marmitex, Massas, Porções, Bebidas, Sobremesas).
- **⚙️ Personalizador de Pratos**: Modal para selecionar tamanhos (P, M, G), acompanhamentos e observações personalizadas.
- **🛒 Carrinho em Tempo Real**:
  - Seletor de Entrega / Retirada no Local.
  - Cálculo automático de taxa de entrega e frete grátis acima de valor configurável.
  - Desconto automático no Pix.
  - Armazenamento dos dados do cliente (Nome, Telefone, Endereço) no `localStorage` do navegador para compras futuras.
- **📲 Envio de Pedido 1-Clique no WhatsApp**: Gera uma mensagem detalhada e formatada com o pedido, resumo dos itens, valores e endereço de entrega pronto para enviar no WhatsApp da Raquel.
- **🕒 Indicador de Status em Tempo Real**: Mostra automaticamente se o restaurante está **Aberto Agora** ou **Fechado no Momento** com base nos dias e horários de atendimento.
- **⚡ Deploy Instantâneo**: Pronto para rodar na Vercel, GitHub Pages, Netlify ou servidor estático.

---

## 🛠️ Como Personalizar

Todas as configurações principais do negócio estão centralizadas em `js/config.js`:

```javascript
export const RESTAURANT_CONFIG = {
    name: "Cantina da Raquel",
    tagline: "Comida Caseira & Sabor de Família",
    whatsappNumber: "5511999999999", // <-- Substitua pelo seu WhatsApp com DDD
    phoneDisplay: "(11) 99999-9999",
    instagramUrl: "https://www.instagram.com/cantinadaraquel_/",
    deliveryFee: 5.00,               // Taxa de entrega padrão
    freeDeliveryThreshold: 50.00,    // Frete grátis a partir deste valor
    pixDiscountPercent: 5,           // % de desconto no Pix
    pixKey: "cantinadaraquel@email.com",
    // Horários de funcionamento
};
```

Para editar ou adicionar pratos e preços, edite o arquivo `js/menu-data.js`.

---

## 💻 Como Rodar Localmente

### Opção 1: Arquivo HTML Direto
Basta abrir o arquivo `index.html` em qualquer navegador web moderno.

### Opção 2: Com Servidor Local (Recomendado para suporte completo a módulos ES6)
Se você tiver o Node.js ou Python instalado:

```bash
# Com Python 3:
python -m http.server 3000

# Com Node.js (npx):
npx serve .
```
Ou dê dois cliques no arquivo `abrir_site.bat` no Windows.

---

## 🌐 Publicação no Vercel

O projeto possui configuração `vercel.json` pronta para uso. Basta conectar este repositório no [Vercel](https://vercel.com) e clicar em Deploy.
