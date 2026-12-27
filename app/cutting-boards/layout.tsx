import { MixingBowlsGuide } from "../product-guide";
import { SiteHeader } from "../site-header";

export default function CuttingBoardsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="story">
      <SiteHeader />
      {children}
      <MixingBowlsGuide />
    </div>
  );
}
