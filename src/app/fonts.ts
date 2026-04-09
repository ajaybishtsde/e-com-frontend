import { Poppins } from "next/font/google";

export const popins = Poppins({
  variable: "--font-popins",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "400", "500", "800", "900"],
});
