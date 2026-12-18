import { APP_URL } from "../url/app-url";
import { Icon } from "./icon";
import arrowRightIcon from "../icons/arrow-right.svg";

export function LoginButton() {
  return (
    <a className="button" href={APP_URL}>
      <span className="label">Login / Register</span>
      <Icon src={arrowRightIcon} width={24} height={24} />
    </a>
  );
}
