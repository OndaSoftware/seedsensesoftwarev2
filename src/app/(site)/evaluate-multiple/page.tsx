import EvaluateMultipleView from "@/views/evaluate-multiple";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("evaluate-multiple", "en");

export default function Page() {
  return <EvaluateMultipleView />;
}
