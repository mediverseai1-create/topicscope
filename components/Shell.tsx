import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
export default function Shell({ children }: { children: React.ReactNode }) {
  return (<><SiteHeader /><main>{children}</main><SiteFooter /></>);
}
