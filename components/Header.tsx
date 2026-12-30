import Link from "next/link";
import { LogoIcon } from "./Logo";
import HeaderNav from "./HeaderNav";

type Props = {
  role: "employee" | "manager" | "admin";
  name: string;
};

const staffLinks = [
  { href: "/employee", label: "Home" },
  { href: "/request", label: "Request" },
];
const managerLinks = [
  { href: "/manager", label: "Dashboard" },
  { href: "/planner", label: "Planner" },
  { href: "/employee", label: "My holidays" },
  { href: "/request", label: "Request" },
];

// Top bar shown on every screen after sign-in. Managers get extra links.
export default function Header({ role, name }: Props) {
  const links =
    role === "employee"
      ? staffLinks
      : role === "admin"
        ? [...managerLinks.slice(0, 2), { href: "/admin/employees", label: "Employees" }, { href: "/admin/settings", label: "Settings" }, ...managerLinks.slice(2)]
        : managerLinks;
  return (
    <header className="bg-navy text-white print:hidden">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-3 px-4 py-2">
        <Link href="/home" className="flex items-center gap-2 py-2 font-semibold">
          <LogoIcon size={28} />
          <span className="max-[359px]:sr-only">Holiday Planner</span>
        </Link>
        <HeaderNav links={links} />
      </div>
      <p className="bg-teal px-4 py-1 text-center text-xs">
        Signed in as {name}
      </p>
    </header>
  );
}
