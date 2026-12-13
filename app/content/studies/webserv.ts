import type { CaseStudy } from "@/app/types/content";

import { defineStudy, diagram, diagramBar } from "./define";

const card = {
  pt: "Servidor HTTP/1.1 escrito do zero em C++98. Sockets, I/O não bloqueante, GET, POST e DELETE, virtual hosts, upload, download e CGI.",
  en: "An HTTP/1.1 server written from scratch in C++98. Sockets, non-blocking I/O, GET, POST and DELETE, virtual hosts, upload, download and CGI.",
} as const;

export const webserv: CaseStudy = defineStudy({
  id: "webserv",
  visibility: "published",
  tags: ["curriculum"],
  title: { pt: "WebServ", en: "WebServ" },
  caseTitle: {
    pt: "WebServ — o HTTP por baixo do framework",
    en: "WebServ — the HTTP underneath the framework",
  },
  card,
  kindLabel: { pt: "Currículo 42", en: "42 curriculum" },
  context: {
    pt: "Projecto do currículo 42, concluído. É o que existe por baixo dos frameworks: o intervalo entre o accept do socket e a resposta.",
    en: "A 42 curriculum project, finished. It is what sits underneath the frameworks: the interval between the socket accept and the response.",
  },
  problem: {
    pt: "Um framework esconde o que acontece entre o accept do socket e a resposta. O projecto pede esse intervalo por escrito: pedido concorrente, mais do que um host na mesma porta, ficheiro a subir e a descer, e um CGI a correr ao lado do estático.",
    en: "A framework hides what happens between the socket accept and the response. The project asks for that interval in the open: concurrent requests, more than one host on the same port, a file going up and down, and a CGI running beside the static handler.",
  },
  built: {
    pt: "Servidor HTTP/1.1 em C++98, I/O não bloqueante via sockets, métodos GET, POST e DELETE, virtual hosting, upload e download de ficheiros, CGI. As ligações concorrentes são o mesmo tipo de problema que aparece num gateway. O diagrama segue o caminho de um pedido: entrada no socket, parser HTTP/1.1, virtual hosts com GET, POST e DELETE, ficheiros estáticos e CGI.",
    en: "An HTTP/1.1 server in C++98, non-blocking I/O over sockets, GET, POST and DELETE, virtual hosting, file upload and download, CGI. Concurrent connections are the same class of problem a gateway has. The diagram follows one request: arrival on the socket, the HTTP/1.1 parser, virtual hosts with GET, POST and DELETE, static files and CGI.",
  },
  constraints: {
    pt: [
      "Escrito em C++98, sem framework por cima do socket.",
      "I/O não bloqueante, com GET, POST e DELETE.",
      "Virtual hosting, upload, download e CGI no mesmo servidor.",
    ],
    en: [
      "Written in C++98, with no framework above the socket.",
      "Non-blocking I/O, with GET, POST and DELETE.",
      "Virtual hosting, upload, download and CGI in the same server.",
    ],
  },
  stack: ["C++98", "sockets", "HTTP/1.1", "CGI"],
  result: {
    pt: "A aprendizagem: os fundamentos de um gateway — concorrência, virtual host, CGI — ficam visíveis quando se escreve o servidor em vez de se configurar um.",
    en: "The lesson: the foundations of a gateway — concurrency, virtual host, CGI — stay visible when the server is written instead of configured.",
  },
  repos: [],
  diagram: diagram(
    {
      pt: "Diagrama do WebServ: cliente TCP, parser HTTP, virtual hosts, ficheiros estáticos e CGI.",
      en: "WebServ diagram: TCP client, HTTP parser, virtual hosts, static files and CGI.",
    },
    [
      diagramBar(0, { pt: "Pedido", en: "Request" }, {
        pt: ["pedido HTTP", "socket"],
        en: ["HTTP request", "socket"],
      }),
      diagramBar(1, { pt: "Parser", en: "Parser" }, {
        pt: ["parser HTTP/1.1"],
        en: ["HTTP/1.1 parser"],
      }),
      diagramBar(2, { pt: "Hosts", en: "Hosts" }, {
        pt: ["virtual hosts", "GET", "POST", "DELETE"],
        en: ["virtual hosts", "GET", "POST", "DELETE"],
      }),
      diagramBar(3, { pt: "Resposta", en: "Response" }, {
        pt: ["ficheiros estáticos", "CGI"],
        en: ["static files", "CGI"],
      }),
    ],
  ),
});
