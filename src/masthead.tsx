import type { ReactNode } from "react";
import { Icon } from "./icon";
import logoIcon from "./icons/logo-small.svg";

type MastheadProperties = {
  tagline: string;
  children?: ReactNode;
};

export function Masthead({ tagline, children }: MastheadProperties) {
  return (
    <header className="masthead">
      <div className="masthead-row">
        <a className="brand" href="/">
          <Icon src={logoIcon} width={24} height={24} />
          <span className="label">FidesLayer</span>
        </a>
        <span className="label muted">{tagline}</span>
        {children}
      </div>
    </header>
  );
}
