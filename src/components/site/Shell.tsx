import { Header } from "../Header";
import { TopBar } from "../home/TopBar";

/** Every inner page: the header at the top, and the bar that returns on scrolling up. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <div className="relative">
        <Header />
      </div>
      <main>{children}</main>
    </>
  );
}
