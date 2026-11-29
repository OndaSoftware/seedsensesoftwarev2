import MeetTheVarietyCatalogView from "@/views/meet-the-variety-catalog";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("meet-the-variety-catalog", "en");

export default function Page() {
  return <MeetTheVarietyCatalogView />;
}
