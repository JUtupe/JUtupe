import {renderToString} from "react-dom/server";
import {Root} from "./Root.tsx";

export function render(): string {
  return renderToString(<Root/>);
}
