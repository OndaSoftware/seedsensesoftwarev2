import AutomatedReportsView from "@/views/automated-reports";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("automated-reports", "en");

export default function Page() {
  return <AutomatedReportsView />;
}
