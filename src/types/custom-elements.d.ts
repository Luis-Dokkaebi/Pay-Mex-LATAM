import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "venture-n4": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { venture?: string };
    }
  }
}
