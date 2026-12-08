import { DemoStoreLoader } from "@/components/prototype/demo-store-loader";
import { PrototypeMotion } from "@/components/prototype/prototype-motion";
import { PrototypeTopBar } from "@/components/prototype/prototype-top-bar";
import { SmallScreenNotice } from "@/components/prototype/small-screen-notice";

// Shared by every prototype screen: the top bar and the saved demo data stay
// mounted while you move between the queue, a record and the audit trail.
export default function PrototypeLayout({ children }: LayoutProps<"/app">) {
  return (
    <PrototypeMotion>
      <DemoStoreLoader />
      <PrototypeTopBar />
      <SmallScreenNotice />
      {children}
    </PrototypeMotion>
  );
}
