import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "Plataforma backend em Go para monitorizar dispositivos de rede por SNMP e ICMP ping, com visibilidade em tempo real.",
  en: "A Go backend that monitors network devices over SNMP and ICMP ping, with real-time visibility.",
} as const;

export const rcsNetworkMonitor: CaseStudy = defineStudy({
  id: "rcs-network-monitor",
  visibility: "published",
  tags: ["hackathon"],
  title: { pt: "RCS — Network Monitoring", en: "RCS — Network Monitoring" },
  caseTitle: {
    pt: "RCS — monitorizar a rede por SNMP e ICMP",
    en: "RCS — monitor the network over SNMP and ICMP",
  },
  card,
  kindLabel: {
    pt: "Hackathon 42 Luanda × RCS",
    en: "42 Luanda × RCS hackathon",
  },
  context: {
    pt: "Hackathon 42 Luanda × RCS. A solução é uma plataforma backend para monitorizar dispositivos de rede.",
    en: "42 Luanda × RCS hackathon. The solution is a backend platform that monitors network devices.",
  },
  problem: {
    pt: "Um dispositivo que cai só aparece quando alguém repara. O hackathon pede visibilidade sobre a rede: o que responde ao ping e o que o SNMP consegue ler.",
    en: "A device that falls over only shows up when someone notices. The hackathon asks for visibility over the network: what answers a ping, and what SNMP can read.",
  },
  built: {
    pt: "Plataforma backend em Go que monitoriza dispositivos de rede por SNMP e ICMP ping, com visibilidade em tempo real.",
    en: "A Go backend that monitors network devices over SNMP and ICMP ping, with real-time visibility.",
  },
  constraints: {
    pt: [
      "Backend em Go.",
      "Sondas nomeadas: SNMP e ICMP ping.",
      "Visibilidade em tempo real sobre os dispositivos monitorizados.",
    ],
    en: [
      "A Go backend.",
      "Named probes: SNMP and ICMP ping.",
      "Real-time visibility over the monitored devices.",
    ],
  },
  stack: ["Go", "SNMP", "ICMP"],
  result: {
    pt: "Participação no hackathon 42 Luanda × RCS. O resultado é visibilidade em tempo real sobre a rede, lida por SNMP e por ICMP.",
    en: "Participation in the 42 Luanda × RCS hackathon. The result is real-time visibility over the network, read over SNMP and ICMP.",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama da monitorização RCS: sondas SNMP e ICMP, backend Go.",
      en: "RCS monitoring diagram: SNMP and ICMP probes, Go backend.",
    },
    [
      diagramBar(0, { pt: "Sonda", en: "Probe" }, {
        pt: ["SNMP", "ICMP"],
        en: ["SNMP", "ICMP"],
      }),
      diagramBar(1, { pt: "Backend", en: "Backend" }, {
        pt: ["Go"],
        en: ["Go"],
      }),
    ],
  ),
});
