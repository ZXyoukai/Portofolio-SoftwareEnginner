import { Funnel_Sans } from "next/font/google";

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-funnel-sans",
});

export const fontVariables = funnelSans.variable;
