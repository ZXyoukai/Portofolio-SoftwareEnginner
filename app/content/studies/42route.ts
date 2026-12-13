import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "Cliente móvel do transporte dos estudantes da 42 Luanda. Cadete, motorista e admin. Mapa, posição GPS e rotas.",
  en: "Mobile client for student transport at 42 Luanda. Cadet, driver and admin. Map, GPS position and routes.",
} as const;

export const route42: CaseStudy = defineStudy({
  id: "42route",
  visibility: "published",
  tags: ["mobile"],
  title: { pt: "42Route", en: "42Route" },
  caseTitle: {
    pt: "42Route — três papéis à volta do mesmo autocarro",
    en: "42Route — three roles around the same bus",
  },
  card,
  kindLabel: {
    pt: "Cliente móvel para a 42 Luanda",
    en: "Mobile client for 42 Luanda",
  },
  context: {
    pt: "Na 42 Luanda, o cadete precisa de saber onde apanhar o autocarro e a que distância ele está. A aplicação mostra a posição do autocarro, a rota e as paragens no mesmo mapa.",
    en: "At 42 Luanda, cadets need to know where to catch the bus and how far away it is. The app shows the bus, its route and its stops on one map.",
  },
  problem: {
    pt: "Cadete, motorista e administração não precisam do mesmo ecrã. O cadete quer a rota, a paragem e onde está o autocarro. O motorista quer a rota que lhe toca e a própria posição a ser enviada. A administração quer criar rotas, paragens e atribuições.",
    en: "A cadet, a driver and an admin do not need the same screen. The cadet wants the route, the stop and where the bus is. The driver wants the assigned route and their own position being sent. The admin wants to create routes, stops and assignments.",
  },
  built: {
    pt: "O cliente móvel usa React Native, Expo, TypeScript e NativeWind. O Expo Location obtém a posição por GPS. A aplicação usa Axios para comunicar com uma API externa e separa as operações de cadetes, motoristas e administração.",
    en: "The mobile client uses React Native, Expo, TypeScript and NativeWind. Expo Location provides GPS coordinates. The app uses Axios to communicate with an external API and separates operations for cadets, drivers and administrators.",
  },
  constraints: {
    pt: [
      "A aplicação depende de uma API externa para consultar rotas e paragens.",
      "O motorista envia a posição do autocarro por GPS.",
    ],
    en: [
      "The app relies on an external API for routes and stops.",
      "The driver shares the bus location using GPS.",
    ],
  },
  stack: [
    "React Native",
    "Expo SDK 54",
    "TypeScript",
    "NativeWind",
    "Google Maps",
    "Axios",
  ],
  result: {
    pt: "A primeira versão reúne o painel de rotas, os perfis e o acompanhamento do autocarro no mapa.",
    en: "The first version brings together the route dashboard, user profiles and live bus tracking on the map.",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama do 42Route: três papéis no cliente móvel, mapas e GPS, API de rotas.",
      en: "42Route diagram: three roles in the mobile client, maps and GPS, a routes API.",
    },
    [
      diagramBar(0, { pt: "Papéis", en: "Roles" }, {
        pt: ["cadete", "motorista", "admin"],
        en: ["cadet", "driver", "admin"],
      }),
      diagramBar(1, { pt: "Mapa", en: "Map" }, {
        pt: ["mapas", "GPS"],
        en: ["maps", "GPS"],
      }),
      diagramBar(2, { pt: "API", en: "API" }, {
        pt: ["API externa"],
        en: ["external API"],
      }),
    ],
  ),
});
