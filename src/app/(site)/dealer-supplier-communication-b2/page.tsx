import DealerSupplierCommunicationB2View from "@/views/dealer-supplier-communication-b2";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("dealer-supplier-communication-b2", "en");

export default function Page() {
  return <DealerSupplierCommunicationB2View />;
}
