import AboutView from "@/views/about";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("about", "en");

export default function Page() {
  return <AboutView />;
}
