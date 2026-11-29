import HomeView from "@/views/home";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("home", "en");

export default function Page() {
  return <HomeView />;
}
