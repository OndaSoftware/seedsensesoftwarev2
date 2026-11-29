import AllBlogsView from "@/views/all-blogs";
import { routeMetadata } from "@/views/routes";

export const generateMetadata = () => routeMetadata("all-blogs", "en");

export default function Page() {
  return <AllBlogsView />;
}
