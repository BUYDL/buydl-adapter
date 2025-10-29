import { BuydlLogo } from "./custom/Logos";

export default async function Navbar() {
  return (
    <nav className="absolute top-0 w-full">
      <div className="mx-auto flex max-w-(--breakpoint-xl)">
        <div className="w-full items-center justify-between space-x-4 px-3">
          <div className="flex flex-row">
            <BuydlLogo className="h-20 w-[120px] brightness-900 grayscale" />
          </div>
        </div>
      </div>
    </nav>
  );
}
