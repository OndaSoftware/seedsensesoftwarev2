import { CategoryShell } from "@/views/resources/category-shell";

/** Topic sidebar around every category and article page. */
export default function CategoryLayout({ children }: LayoutProps<"/resources/[category]">) {
  return <CategoryShell locale="en">{children}</CategoryShell>;
}
