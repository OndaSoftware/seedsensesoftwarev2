import BenefitsView from "@/views/benefits";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("benefits", "en");

export default function Page() {
  return <BenefitsView />;
}
