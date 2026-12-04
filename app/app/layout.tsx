import { DemoStoreLoader } from "@/components/prototype/demo-store-loader";
import { PrototypeTopBar } from "@/components/prototype/prototype-top-bar";

// Shared by every prototype screen: the top bar and the saved demo data stay
// mounted while you move between the queue, a record and the audit trail.
export default function PrototypeLayout({ children }: LayoutProps<"/app">) {
  return (
    <>
      <DemoStoreLoader />
      <PrototypeTopBar />
      {children}
    </>
  );
}
