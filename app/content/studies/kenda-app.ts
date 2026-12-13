import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "API de transporte de pessoas e de cargas. O motorista aceita a viagem, actualiza a posição, e o pagamento está modelado em numerário ou Multicaixa Express.",
  en: "An API for moving people and cargo. The driver accepts the trip, updates their position, and payment is modelled as cash or Multicaixa Express.",
} as const;

export const kenda: CaseStudy = defineStudy({
  id: "kenda-app",
  visibility: "published",
  tags: ["api"],
  title: { pt: "Kenda", en: "Kenda" },
  caseTitle: {
    pt: "Kenda — a viagem, o preço e o pagamento na mesma API",
    en: "Kenda — the trip, the price and the payment in one API",
  },
  card,
  kindLabel: { pt: "API de transporte", en: "Transport API" },
  context: {
    pt: "O Kenda usa a mesma API para transportar passageiros e cargas. A API calcula uma estimativa de preço e distingue dois métodos de pagamento: numerário e Multicaixa Express.",
    en: "Kenda uses one API for passenger trips and cargo deliveries. The API estimates fares and distinguishes between two payment methods: cash and Multicaixa Express.",
  },
  problem: {
    pt: "Uma viagem muda de mãos e de estado — pedida, aceite, a decorrer, concluída, cancelada — e o dinheiro não pode ser um campo livre no fim. Passageiro, motorista e admin não vêem a mesma coisa. A posição do motorista só interessa se chegar ao cliente enquanto a viagem existe.",
    en: "A trip changes hands and state — requested, accepted, in progress, completed, cancelled — and the money cannot be a free-text field at the end. Passenger, driver and admin do not see the same thing. The driver's position only matters if it reaches the customer while the trip exists.",
  },
  built: {
    pt: "A API em TypeScript e Express separa as rotas, as regras da viagem e o acesso ao PostgreSQL com Prisma. O motorista indica se está disponível, aceita o pedido e actualiza a posição por Socket.IO. A API regista a conclusão ou o cancelamento da viagem, o método de pagamento e a avaliação.",
    en: "The TypeScript and Express API separates routes, trip rules and access to PostgreSQL through Prisma. Drivers set their availability, accept requests and share their location over Socket.IO. The API records whether the trip ended or was cancelled, the payment method and the rating.",
  },
  constraints: {
    pt: [
      "Papéis separados: passageiro, motorista e admin.",
      "O pagamento está modelado como numerário ou Multicaixa Express.",
      "A posição segue por Socket.IO enquanto a viagem existe.",
    ],
    en: [
      "Separate roles: passenger, driver and admin.",
      "Payment is modelled as cash or Multicaixa Express.",
      "Position travels over Socket.IO while the trip exists.",
    ],
  },
  stack: [
    "TypeScript",
    "Express",
    "Prisma",
    "PostgreSQL",
    "JWT",
    "Socket.IO",
    "Swagger",
  ],
  result: {
    pt: "O domínio da viagem está no estado — pedida, aceite, a decorrer, concluída, cancelada — e no método de pagamento, numerário ou Multicaixa Express. O seed de desenvolvimento nomeia motas (CG 160, Factor, Biz).",
    en: "The trip domain lives in the state — requested, accepted, in progress, completed, cancelled — and in the payment method, cash or Multicaixa Express. The development seed names motorcycles (CG 160, Factor, Biz).",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama da API Kenda: papéis passageiro, motorista e admin; estados da viagem; pagamentos em numerário e Multicaixa Express; Socket.IO para a posição.",
      en: "Kenda API diagram: passenger, driver and admin roles; trip states; cash and Multicaixa Express payments; Socket.IO for position.",
    },
    [
      diagramBar(0, { pt: "Papéis", en: "Roles" }, {
        pt: ["passageiro", "motorista", "admin"],
        en: ["passenger", "driver", "admin"],
      }),
      diagramBar(1, { pt: "Viagem", en: "Trip" }, {
        pt: ["estados da viagem", "preço"],
        en: ["trip states", "price"],
      }),
      diagramBar(2, { pt: "Pagamento", en: "Payment" }, {
        pt: ["numerário", "Multicaixa Express"],
        en: ["cash", "Multicaixa Express"],
      }),
      diagramBar(3, { pt: "Tempo real", en: "Realtime" }, {
        pt: ["Socket.IO"],
        en: ["Socket.IO"],
      }),
    ],
  ),
});
