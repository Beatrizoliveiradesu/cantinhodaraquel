/**
 * Cantina da Raquel - Arquivo de Configuração Principal
 * Edite os dados abaixo para personalizar as informações do negócio!
 */

const CANTINA_CONFIG = {
  // Identidade do Negócio
  name: "Cantina da Raquel",
  shortName: "Cantina da Raquel",
  slogan: "Comida Caseira | Comida boa e momentos inesquecíveis",
  description: "O verdadeiro sabor da comida feita em casa com ingredientes frescos, tempero artesanal e o carinho que você merece.",

  // Contato e Redes Sociais
  whatsapp: "5511999999999", // Altere para o número real com DDD
  whatsappFormatted: "(11) 99999-9999",
  instagramHandle: "cantinadaraquel_",
  instagramUrl: "https://www.instagram.com/cantinadaraquel_/",

  // Localização & Entrega
  city: "São Paulo - SP",
  neighborhood: "Vila Caseira / Região Central",
  fullAddress: "Consulte sua região de entrega pelo nosso WhatsApp!",
  deliveryFee: 5.00,
  freeDeliveryThreshold: 70.00,
  estimatedDeliveryTime: "35 a 50 min",

  // Pagamentos
  pixDiscountPercent: 5,
  pixKey: "cantinadaraquel@email.com",
  pixKeyType: "E-mail",
  acceptedPayments: [
    { name: "Pix", badge: "5% OFF", icon: "qr-code" },
    { name: "Cartão de Crédito", badge: "", icon: "credit-card" },
    { name: "Cartão de Débito", badge: "", icon: "credit-card" },
    { name: "Vale Refeição (VR / Sodexo / Alelo)", badge: "", icon: "utensils" },
    { name: "Dinheiro", badge: "Com troco", icon: "banknotes" }
  ],

  schedule: {
    1: [{ start: "11:00", end: "15:00" }, { start: "18:30", end: "22:00" }],
    2: [{ start: "11:00", end: "15:00" }, { start: "18:30", end: "22:00" }],
    3: [{ start: "11:00", end: "15:00" }, { start: "18:30", end: "22:00" }],
    4: [{ start: "11:00", end: "15:00" }, { start: "18:30", end: "22:00" }],
    5: [{ start: "11:00", end: "15:30" }, { start: "18:30", end: "22:30" }],
    6: [{ start: "11:00", end: "15:30" }, { start: "18:30", end: "22:30" }],
    0: [{ start: "11:30", end: "15:30" }]
  },

  bannerAnnouncement: "🎉 <strong>Peça online pelo site!</strong> Marmitas quentinhas e pratos caseiros com 5% de desconto no Pix."
};
