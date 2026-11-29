import FieldTrialToSalesPitchView from "@/views/field-trial-to-sales-pitch";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("field-trial-to-sales-pitch", "en");

export default function Page() {
  return <FieldTrialToSalesPitchView />;
}
