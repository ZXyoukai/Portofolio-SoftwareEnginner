/// <reference types="react/canary" />
import { ViewTransition } from "react";

export interface ProjectTransitionProps {
  name: string;
  children: React.ReactNode;
}

/**
 * Shared drawing between a project and its case study.
 * `default="none"` keeps unrelated navigations from animating this name.
 */
export default function ProjectTransition({
  name,
  children,
}: Readonly<ProjectTransitionProps>) {
  return (
    <ViewTransition name={name} share="auto" default="none">
      {children}
    </ViewTransition>
  );
}
