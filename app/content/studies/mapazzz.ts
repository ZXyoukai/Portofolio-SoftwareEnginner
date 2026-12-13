import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "Protótipo de hackathon contra a malária: reporte com foto e coordenadas, análise Gemini, mapa e zonas de risco, em kikongo, kimbundu e umbundu.",
  en: "A hackathon prototype against malaria: photo and coordinates, Gemini analysis, a map and risk zones, in Kikongo, Kimbundu and Umbundu.",
} as const;

export const mapazzz: CaseStudy = defineStudy({
  id: "mapazzz",
  visibility: "featured",
  tags: ["hackathon", "mobile"],
  title: { pt: "Mapazzz", en: "Mapazzz" },
  caseTitle: {
    pt: "Mapazzz — o reporte chega com foto, sítio e língua",
    en: "Mapazzz — the report arrives with a photo, a place and a language",
  },
  card,
  kindLabel: {
    pt: "Hackathon 42 Luanda × Mapazzz",
    en: "42 Luanda × Mapazzz hackathon",
  },
  context: {
    pt: "No hackathon 42 Luanda × Mapazzz, o desafio era facilitar o reporte de possíveis focos de malária. O protótipo combina uma aplicação React Native com uma API Express.",
    en: "The challenge at the 42 Luanda × Mapazzz hackathon was to make it easier to report potential malaria hotspots. The prototype combines a React Native app with an Express API.",
  },
  problem: {
    pt: "Um foco de risco que só existe num formulário web não chega a quem está no sítio, muitas vezes sem a mesma cobertura, e uma foto sem leitura não chega a quem tem de decidir. A resposta desenhada junta USSD onde não há internet, leitura da imagem e um reporte que leva coordenadas.",
    en: "A risk that only exists on a web form never reaches the person standing there, often without the same coverage, and a photo with no reading never reaches the person who has to decide. The design answers with USSD where there is no internet, with a reading of the image, and with a report that carries coordinates.",
  },
  built: {
    pt: "Na aplicação em Expo, a pessoa tira uma fotografia, descreve o que encontrou e assinala o local. A API Express envia a imagem ao Gemini para análise. O modelo de dados em Prisma e PostgreSQL associa a cada reporte as coordenadas, o estado da verificação e a imagem. Também prevê alertas por região.",
    en: "In the Expo app, a person takes a photo, describes what they found and marks the location. The Express API sends the image to Gemini for analysis. The Prisma and PostgreSQL data model links each report to its coordinates, verification status and image. It also supports regional alerts.",
  },
  constraints: {
    pt: [
      "A análise da imagem envia o ficheiro ao Gemini e espera JSON.",
      "USSD, NestJS, TypeScript e exportação PDF/CSV ficaram no plano da plataforma, fora do protótipo.",
    ],
    en: [
      "Image analysis uploads the file to Gemini and expects JSON.",
      "USSD, NestJS, TypeScript and PDF/CSV export were part of the platform design, not the prototype.",
    ],
  },
  stack: [
    "Expo",
    "React Native",
    "Express",
    "Prisma",
    "PostgreSQL",
    "Gemini",
    "JWT",
  ],
  result: {
    pt: "O protótipo reúne a fotografia, a análise e a localização num único reporte. A interface inclui kikongo, kimbundu e umbundu.",
    en: "The prototype brings the photo, analysis and location together in one report. Interface languages include Kikongo, Kimbundu and Umbundu.",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama do Mapazzz: aplicação móvel, API Express, reporte com foto e coordenadas, análise Gemini, PostgreSQL.",
      en: "Mapazzz diagram: mobile app, Express API, report with photo and coordinates, Gemini analysis, PostgreSQL.",
    },
    [
      diagramBar(0, { pt: "Cliente", en: "Client" }, {
        pt: ["Expo", "React Native"],
        en: ["Expo", "React Native"],
      }),
      diagramBar(1, { pt: "API", en: "API" }, {
        pt: ["Express", "/api"],
        en: ["Express", "/api"],
      }),
      diagramBar(2, { pt: "Dados", en: "Data" }, {
        pt: ["PostgreSQL", "Prisma"],
        en: ["PostgreSQL", "Prisma"],
      }),
      diagramBar(3, { pt: "Leitura", en: "Reading" }, {
        pt: ["Gemini"],
        en: ["Gemini"],
      }),
    ],
  ),
});
