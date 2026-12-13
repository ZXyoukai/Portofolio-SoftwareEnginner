import type { CaseStudy } from "@/app/types/content";

import { defineStudy } from "./define";

const card = {
  pt: "Exercícios de TCP/IP: sub-redes, encaminhamento, máscaras e falhas de conectividade.",
  en: "TCP/IP drills: subnets, routing, masks and connectivity failures.",
} as const;

export const netpractice: CaseStudy = defineStudy({
  id: "netpractice",
  visibility: "published",
  tags: ["curriculum"],
  title: { pt: "NetPractice", en: "NetPractice" },
  caseTitle: {
    pt: "NetPractice — TCP/IP em exercícios",
    en: "NetPractice — TCP/IP drills",
  },
  card,
  kindLabel: { pt: "Currículo 42", en: "42 curriculum" },
  context: {
    pt: "Projecto do currículo 42. São exercícios de configuração TCP/IP, feitos na mesma aprendizagem por projectos que o Inception e o WebServ.",
    en: "A 42 curriculum project. These are TCP/IP configuration drills, done in the same project-based learning as Inception and WebServ.",
  },
  problem: {
    pt: "Uma sub-rede, uma máscara ou uma rota mal fechada parte a conectividade sem uma mensagem clara. O exercício pede encontrar essa falha.",
    en: "A subnet, a mask or a route closed badly breaks connectivity without a clear message. The drill asks you to find that failure.",
  },
  built: {
    pt: "Subnetting, encaminhamento, máscaras e resolução de falhas de conectividade. Não há diagrama: o projecto é o conjunto de exercícios, não uma stack de serviços.",
    en: "Subnetting, routing, masks and resolving connectivity failures. There is no diagram: the project is the set of drills, not a stack of services.",
  },
  constraints: {
    pt: [
      "Conjunto de exercícios de configuração TCP/IP.",
      "A fonte nomeia sub-redes, encaminhamento, máscaras e falhas de conectividade.",
    ],
    en: [
      "A set of TCP/IP configuration drills.",
      "The source names subnets, routing, masks and connectivity failures.",
    ],
  },
  stack: ["TCP/IP"],
  result: {
    pt: "A aprendizagem é ler uma rede: máscara, sub-rede, rota e o sítio onde a conectividade parte.",
    en: "The lesson is reading a network: mask, subnet, route and the place where connectivity breaks.",
  },
  repos: [],
  diagram: null,
});
