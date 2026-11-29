import SoftwareValueB1View from "@/views/software-value-b1";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("software-value-b1", "en");

export default function Page() {
  return <SoftwareValueB1View />;
}
