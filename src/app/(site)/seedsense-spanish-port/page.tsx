import SeedsenseSpanishPortView from "@/views/seedsense-spanish-port";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("seedsense-spanish-port", "en");

export default function Page() {
  return <SeedsenseSpanishPortView />;
}
