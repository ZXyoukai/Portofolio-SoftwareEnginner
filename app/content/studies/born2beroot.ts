import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "Hardening de um Debian em máquina virtual: política de palavras-passe, auditoria, firewall UFW, SSH e LVM.",
  en: "Hardening a Debian virtual machine: password policy, auditing, UFW firewall, SSH and LVM.",
} as const;

export const born2beroot: CaseStudy = defineStudy({
  id: "born2beroot",
  visibility: "published",
  tags: ["infrastructure", "curriculum"],
  title: { pt: "Born2beRoot", en: "Born2beRoot" },
  caseTitle: {
    pt: "Born2beRoot — um Debian endurecido na máquina virtual",
    en: "Born2beRoot — a hardened Debian virtual machine",
  },
  card,
  kindLabel: { pt: "Currículo 42", en: "42 curriculum" },
  context: {
    pt: "Projecto de administração de sistemas do currículo 42, concluído. O trabalho é o hardening de um Debian em máquina virtual.",
    en: "A 42 curriculum system-administration project, finished. The work is hardening a Debian virtual machine.",
  },
  problem: {
    pt: "Uma máquina com SSH aberto, palavras-passe fracas e disco sem volumes separados fica exposta no primeiro acesso. O projecto pede política, auditoria, firewall e LVM no mesmo sistema.",
    en: "A machine with SSH open, weak passwords and a disk without separate volumes is exposed on the first login. The project asks for policy, auditing, a firewall and LVM on the same system.",
  },
  built: {
    pt: "Política de palavras-passe forte, auditoria, firewall UFW, SSH e LVM, num Debian em máquina virtual.",
    en: "A strong password policy, auditing, the UFW firewall, SSH and LVM, on a Debian virtual machine.",
  },
  constraints: {
    pt: [
      "O hardening corre numa máquina virtual.",
      "A fonte nomeia política de palavras-passe, auditoria, UFW, SSH e LVM.",
    ],
    en: [
      "The hardening runs on a virtual machine.",
      "The source names a password policy, auditing, UFW, SSH and LVM.",
    ],
  },
  stack: ["Debian", "LVM", "UFW", "SSH"],
  result: {
    pt: "A aprendizagem é a política de acesso: palavra-passe, auditoria, firewall e volumes LVM no mesmo Debian.",
    en: "The lesson is the access policy: password, auditing, firewall and LVM volumes on the same Debian.",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama do Born2beRoot: UFW e SSH, política de palavras-passe e auditoria, LVM.",
      en: "Born2beRoot diagram: UFW and SSH, password policy and auditing, LVM.",
    },
    [
      diagramBar(0, { pt: "Acesso", en: "Access" }, {
        pt: ["UFW", "SSH"],
        en: ["UFW", "SSH"],
      }),
      diagramBar(1, { pt: "Política", en: "Policy" }, {
        pt: ["palavras-passe", "auditoria"],
        en: ["password policy", "auditing"],
      }),
      diagramBar(2, { pt: "Disco", en: "Disk" }, {
        pt: ["LVM"],
        en: ["LVM"],
      }),
    ],
  ),
});
