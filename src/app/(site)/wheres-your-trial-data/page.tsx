import WheresYourTrialDataView from "@/views/wheres-your-trial-data";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("wheres-your-trial-data", "en");

export default function Page() {
  return <WheresYourTrialDataView />;
}
