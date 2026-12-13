import type { CaseStudy } from "@/app/types/content";

import { route42 } from "./42route";
import { born2beroot } from "./born2beroot";
import { inception } from "./inception";
import { kenda } from "./kenda-app";
import { mapazzz } from "./mapazzz";
import { netpractice } from "./netpractice";
import { rcsBi } from "./rcs-bi";
import { rcsNetworkMonitor } from "./rcs-network-monitor";
import { webserv } from "./webserv";

const archive: readonly CaseStudy[] = [
  inception,
  mapazzz,
  rcsBi,
  webserv,
  rcsNetworkMonitor,
  born2beroot,
  netpractice,
  route42,
  kenda,
];

export function getFeaturedStudies(): readonly CaseStudy[] {
  return [inception, mapazzz, rcsBi];
}

export function getArchiveStudies(): readonly CaseStudy[] {
  return archive;
}

export function getStudy(slug: string): CaseStudy | undefined {
  return archive.find((study) => study.id === slug);
}

export function listIndexableSlugs(): readonly string[] {
  return archive.map((study) => study.id);
}
