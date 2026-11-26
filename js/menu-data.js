/**
 * Cantina da Raquel - Cardápio Completo
 */

const MENU_CATEGORIES = [
  { id: "todos", name: "Todos os Pratos", icon: "🍽️" },
  { id: "marmitas", name: "Marmitex do Dia", icon: "🍲" },
  { id: "massas", name: "Massas & Especiais", icon: "🍝" },
  { id: "porcoes", name: "Guarnições & Extras", icon: "🍟" },
  { id: "sobremesas", name: "Sobremesas Caseiras", icon: "🍰" },
  { id: "bebidas", name: "Bebidas Geladas", icon: "🥤" }
];

const MENU_ITEMS = [
  {
    id: "marmita-bife-acebolado",
    category: "marmitas",
    name: "Marmitex Bife Acebolado da Casa",
    description: "Bife suculento acebolado, arroz branquinho soltinho, feijão caseiro temperado no alho, farofa artesanal crocante e salada fresca do dia.",
    price: 24.00,
    badge: "Campeão de Vendas",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    sizes: [
      { name: "Média (Padrão)", priceAdd: 0 },
      { name: "Grande (Super Farta)", priceAdd: 6.00 }
    ],
    options: ["Carne bem passada", "Carne ao ponto", "Sem cebola", "Feijão por cima do arroz", "Feijão separado (+R$ 1,50)"]
  },
  {
    id: "marmita-frango-grelhado",
    category: "marmitas",
    name: "Marmitex Filé de Frango Douradinho",
    description: "Filé de peito de frango marinado no limão e ervas finas, grelhado douradinho. Acompanha arroz, feijão caseiro, farofa crocante e salada de legumes.",
    price: 22.00,
    badge: "Mais Leve",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80",
    sizes: [
      { name: "Média (Padrão)", priceAdd: 0 },
      { name: "Grande (Super Farta)", priceAdd: 5.00 }
    ]
  },
  {
    id: "marmita-parmegiana-frango",
    category: "marmitas",
    name: "Parmegiana da Raquel no Capricho",
    description: "Filé empanado crocante coberto com molho de tomate rústico artesanal da Raquel e queijo mussarela gratinado. Acompanha arroz soltinho e batatas fritas.",
    price: 29.90,
    badge: "Favorito da Casa",
    image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=800&q=80",
    sizes: [
      { name: "Individual Farto", priceAdd: 0 },
      { name: "Para Compartilhar (2 Pessoas)", priceAdd: 18.00 }
    ]
  },
  {
    id: "marmita-strogonoff-frango",
    category: "marmitas",
    name: "Strogonoff Cremoso Especial",
    description: "Cubos tenros de frango cozidos em molho cremoso aveludado com champignon. Acompanha arroz e batata palha artesanal crocante.",
    price: 26.50,
    badge: "Super Cremoso",
    image: "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "marmita-feijoada-completa",
    category: "marmitas",
    name: "Feijoada Completa Tradicional",
    description: "Feijão preto encorpado com carnes nobres selecionadas. Acompanha arroz, couve na manteiga, farofa e torresmo pururuca.",
    price: 32.00,
    badge: "Especial da Semana",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "massa-macarrao-especial-raquel",
    category: "massas",
    name: "Macarrão Especial com Queijo e Bacon",
    description: "A receita mais pedida da Raquel no Instagram! Macarrão servido com molho aveludado de queijos especiais da casa, generosos pedacinhos de bacon crocante e cheiro-verde.",
    price: 28.00,
    badge: "⭐ Destaque do Instagram",
    image: "assets/images/dish-featured.png",
    options: ["Bacon extra (+R$ 4,00)", "Queijo parmesão extra (+R$ 3,00)"]
  },
  {
    id: "massa-lasanha-bolonhesa",
    category: "massas",
    name: "Lasanha Artesanal à Bolonhesa",
    description: "Massa fresca em camadas com generoso molho de carne moída, presunto e mussarela gratinada no forno.",
    price: 31.90,
    badge: "Receita de Domingo",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "massa-nhoque-molho-caseiro",
    category: "massas",
    name: "Nhoque da Fortuna com Carne de Panela",
    description: "Nhoque artesanal leve de batata que derrete na boca, com molho de carne de panela desfiada bem suculenta.",
    price: 30.00,
    badge: "Feito à Mão",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "porcao-batata-frita",
    category: "porcoes",
    name: "Porção de Batatas Fritas Crocantes",
    description: "Batatas sequinhas, douradinhas e super crocantes com leve toque de sal marinho e ervas finas.",
    price: 16.00,
    badge: "Crocante",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "porcao-torresmo-pururuca",
    category: "porcoes",
    name: "Torresmo Sequinho Pururuca",
    description: "Pedaços dourados fritos até pururucar, sequinhos por fora e macios por dentro. Acompanha limão fresco.",
    price: 18.00,
    badge: "Petisco Raiz",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "porcao-feijao-tropeiro",
    category: "porcoes",
    name: "Porção Extra de Feijão Tropeiro",
    description: "Feijão com farinha na medida certa, calabresa, bacon crocante, ovos e couve refogada.",
    price: 14.00,
    badge: "Tradicional",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "porcao-ovo-frito-adicional",
    category: "porcoes",
    name: "Ovo Frito Caipira (Gema Mole ou Firme)",
    description: "Ovo caipira frito na hora com bordinha rendada para completar sua marmita.",
    price: 3.50,
    badge: "",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sobremesa-pudim-leite-condensado",
    category: "sobremesas",
    name: "Pudim de Leite Condensado da Raquel",
    description: "Fatia farta do clássico pudim aveludado, textura lisinha sem furinhos e muita calda dourada de caramelo.",
    price: 10.00,
    badge: "Irresistível",
    image: "https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sobremesa-mousse-maracuja",
    category: "sobremesas",
    name: "Mousse Cremoso de Maracujá da Fruta",
    description: "Feito com polpa natural da fruta, aerado e coberto com calda artesanal com sementinhas.",
    price: 9.00,
    badge: "Refrescante",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sobremesa-bolo-cenoura-chocolate",
    category: "sobremesas",
    name: "Bolo de Cenoura com Vulcão de Brigadeiro",
    description: "Bolo fofinho e úmido com cobertura de brigadeiro cremoso feito na panela.",
    price: 11.00,
    badge: "Receita de Vó",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bebida-suco-natural-laranja",
    category: "bebidas",
    name: "Suco Natural de Laranja 500ml",
    description: "Laranja espremida na hora do pedido. 100% pura fruta.",
    price: 9.00,
    badge: "100% Natural",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bebida-coca-cola-lata",
    category: "bebidas",
    name: "Coca-Cola Lata 350ml (Geladíssima)",
    description: "Lata bem gelada. Escolha entre Tradicional ou Zero Açúcar.",
    price: 6.00,
    badge: "",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    options: ["Original", "Zero Açúcar"]
  },
  {
    id: "bebida-guarana-antarctica-lata",
    category: "bebidas",
    name: "Guaraná Antarctica Lata 350ml",
    description: "O sabor clássico brasileiro estupidamente gelado.",
    price: 6.00,
    badge: "",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bebida-agua-mineral",
    category: "bebidas",
    name: "Água Mineral 500ml",
    description: "Garrafa de água mineral bem gelada.",
    price: 4.00,
    badge: "",
    image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=800&q=80",
    options: ["Sem gás", "Com gás"]
  }
];

const REVIEWS = [
  {
    author: "Patrícia Mendes",
    role: "Cliente fiel do almoço",
    rating: 5,
    date: "Há 2 dias",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    text: "O macarrão com queijo e bacon da Cantina da Raquel é simplesmente surreal de bom! Comida chega quentinha, bem embalada e com gostinho verdadeiro de casa. Recomendo de olhos fechados!"
  },
  {
    author: "Rodrigo Almeida",
    role: "Pede marmita executiva",
    rating: 5,
    date: "Há 4 dias",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    text: "Peço quase todo dia no trabalho. A quantidade é muito generosa, o bife acebolado é macio e o feijão tem aquele temperinho no alho que lembra o da minha avó. O atendimento no WhatsApp também é nota 10."
  },
  {
    author: "Juliana Castro",
    role: "Cliente de fim de semana",
    rating: 5,
    date: "Há 1 semana",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    text: "A parmegiana e o pudim de leite são espetaculares! Toda a família amou o almoço de domingo. Já viramos clientes fiéis da Raquel!"
  }
];

const FAQS = [
  {
    question: "Como faço para pedir?",
    answer: "Navegue pelo cardápio no site, adicione seus pratos à sacola, clique em 'Finalizar Pedido' e você será direcionado para o WhatsApp com seu pedido já digitado e pronto para envio."
  },
  {
    question: "Quais os horários de entrega?",
    answer: "Atendemos de Segunda a Sábado no almoço das 11:00 às 15:30 e no jantar das 18:30 às 22:30. Aos Domingos, almoço das 11:30 às 15:30."
  },
  {
    question: "Quais são as formas de pagamento aceitas?",
    answer: "Aceitamos Pix (com 5% de desconto automático no total dos itens!), Cartão de Crédito e Débito na maquininha na entrega, Vales Refeição (VR, Sodexo, Alelo) e Dinheiro físico."
  },
  {
    question: "Fazem marmitas corporativas ou planos mensais para empresas?",
    answer: "Sim! Fornecemos refeições em pacotes semanais e mensais com descontos especiais para empresas e escritórios. Fale conosco pelo WhatsApp para montar seu plano sob medida."
  }
];
