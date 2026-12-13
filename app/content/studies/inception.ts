import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "Contentores Debian construídos à mão: NGINX com TLS, WordPress, MariaDB, Redis, FTP, Adminer e Portainer. Duas redes separadas, para a base de dados não ficar exposta.",
  en: "Hand-built Debian containers: NGINX with TLS, WordPress, MariaDB, Redis, FTP, Adminer and Portainer. Two separate networks keep the database off the edge.",
} as const;

export const inception: CaseStudy = defineStudy({
  id: "inception",
  visibility: "featured",
  tags: ["infrastructure", "curriculum"],
  title: { pt: "Inception", en: "Inception" },
  caseTitle: {
    pt: "Inception — infraestrutura que se levanta com um make",
    en: "Inception — infrastructure that comes up with make",
  },
  card,
  kindLabel: { pt: "Currículo 42", en: "42 curriculum" },
  context: {
    pt: "Projecto de administração de sistemas da 42. O desafio foi montar uma aplicação web com um contentor por serviço, a partir de imagens Debian Bookworm preparadas à mão.",
    en: "A systems administration project at 42. The challenge was to run a web application with one container per service, using hand-built Debian Bookworm images.",
  },
  problem: {
    pt: "Uma stack de várias peças partilha credenciais, rede e disco. Se a palavra-passe vai numa variável de ambiente, aparece no docker inspect. Se a base de dados está na mesma rede que a borda, qualquer contentor comprometido chega-lhe. Se a imagem é genérica, não se sabe o que está instalado.",
    en: "A multi-part stack shares credentials, network and disk. A password in an environment variable shows up in docker inspect. A database on the same network as the edge is reachable from any compromised container. A generic image hides what is installed.",
  },
  built: {
    pt: "Docker Compose, com ordem de arranque, volumes e um único comando (make, mais up, down, clean, fclean, re). NGINX termina TLS 1.2 e 1.3. WordPress corre com PHP-FPM 8.2. MariaDB guarda os dados. Redis faz cache do WordPress. Há ainda FTP (vsftpd) apontado ao volume do WordPress, Adminer, um site estático em HTML/CSS/JS e Portainer. Duas redes bridge separam o tráfego: a base não fica na rede da borda; os serviços encontram-se pelo nome (wordpress:9000, mariadb:3306). As palavras-passe da base de dados e do WordPress vão em Docker secrets, montadas em memória em /run/secrets/. Portas expostas, segundo o README: 443, 8080, 9443 e 21. Volumes nomeados para Redis, Portainer e Adminer; bind mounts para MariaDB e WordPress, para cópia directa. O domínio de demonstração é dgermano.42.fr, via ficheiro hosts.",
    en: "Docker Compose, with startup order, volumes and one command (make, plus up, down, clean, fclean, re). NGINX terminates TLS 1.2 and 1.3. WordPress runs on PHP-FPM 8.2. MariaDB stores the data. Redis caches WordPress. Also FTP (vsftpd) pointed at the WordPress volume, Adminer, a static HTML/CSS/JS site and Portainer. Two bridge networks split traffic: the database is not on the edge network; services find each other by name (wordpress:9000, mariadb:3306). The database and WordPress passwords go in Docker secrets, mounted in memory at /run/secrets/. Exposed ports, per the README: 443, 8080, 9443 and 21. Named volumes for Redis, Portainer and Adminer; bind mounts for MariaDB and WordPress, so they can be copied directly. The demo domain is dgermano.42.fr, via the hosts file.",
  },
  constraints: {
    pt: [
      "Imagens construídas de raiz a partir de Debian Bookworm, sem imagens pré-feitas do Docker Hub.",
      "Palavras-passe da base de dados e do WordPress em Docker secrets, montadas em /run/secrets/.",
      "Duas redes bridge: a base de dados não fica na rede da borda.",
      "O domínio de demonstração dgermano.42.fr resolve pelo ficheiro hosts.",
    ],
    en: [
      "Images built from scratch on Debian Bookworm, with no pre-built Docker Hub images.",
      "Database and WordPress passwords in Docker secrets, mounted at /run/secrets/.",
      "Two bridge networks: the database is not on the edge network.",
      "The demo domain dgermano.42.fr resolves through the hosts file.",
    ],
  },
  stack: [
    "Docker",
    "Docker Compose",
    "Debian Bookworm",
    "NGINX",
    "TLS",
    "WordPress",
    "PHP-FPM 8.2",
    "MariaDB",
    "Redis",
    "vsftpd",
    "Adminer",
    "Portainer",
    "Makefile",
  ],
  result: {
    pt: "Um único comando arranca os serviços na ordem certa. O WordPress comunica com a MariaDB sem pôr a base de dados na rede do NGINX.",
    en: "One command starts the services in order. WordPress talks to MariaDB without putting the database on the NGINX network.",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama do Inception: NGINX com TLS na borda, WordPress e FTP, Redis, MariaDB em volumes, duas redes separadas.",
      en: "Inception diagram: NGINX with TLS at the edge, WordPress and FTP, Redis, MariaDB on volumes, two separate networks.",
    },
    [
      diagramBar(0, { pt: "Borda", en: "Edge" }, {
        pt: ["NGINX", "TLS"],
        en: ["NGINX", "TLS"],
      }),
      diagramBar(1, { pt: "Aplicação", en: "Application" }, {
        pt: ["WordPress", "PHP-FPM", "FTP", "Adminer", "Portainer"],
        en: ["WordPress", "PHP-FPM", "FTP", "Adminer", "Portainer"],
      }),
      diagramBar(2, { pt: "Dados", en: "Data" }, {
        pt: ["MariaDB", "Redis"],
        en: ["MariaDB", "Redis"],
      }),
      diagramBar(3, { pt: "Operação", en: "Operations" }, {
        pt: ["Docker secrets", "duas redes bridge"],
        en: ["Docker secrets", "two bridge networks"],
      }),
    ],
  ),
});
