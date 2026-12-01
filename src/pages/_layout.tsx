import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Sparkles, Home, Flame, Star, BookOpenCheck, Globe2, FlaskConical, Calculator, Landmark, Trophy, GraduationCap, BookA, UserRound, Map, Crown, Languages, ChevronDown, Heart, Code2, Car } from "lucide-react";
import { useLevel, useProgress, useSetLevel } from "@/lib/brainy-hooks";
import { LEVELS, type Level } from "@/lib/brainy-data";
import { ProfileSwitcher } from "@/components/brainy/ProfileSwitcher";
import { cn } from "@/lib/utils";

// NOTE(ai): App name lives only in the header; do not repeat in page bodies.
const APP_NAME = "Brainy Buddies";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/math", label: "Math", icon: Calculator },
  { to: "/science", label: "Science", icon: FlaskConical },
  { to: "/history", label: "History", icon: Landmark },
  { to: "/geography", label: "Geography", icon: Globe2 },
  { to: "/states", label: "States & Capitals", icon: Map },
  { to: "/presidents", label: "Presidents", icon: Crown },
  { to: "/language", label: "Language Arts", icon: Languages },
  { to: "/sel", label: "SEL", icon: Heart },
  { to: "/python", label: "Python Coding", icon: Code2, levels: ["grade2", "grade3", "grade4", "grade5", "grade6", "grade7", "grade8", "grade9", "grade10", "grade11", "grade12"] as Level[] },
  { to: "/reading", label: "Sight Words", icon: BookA, levels: ["kindergarten"] as Level[] },
  { to: "/daily", label: "Daily Challenge", icon: Trophy },
  { to: "/parents", label: "Parents", icon: Car },
  { to: "/progress", label: "My Progress", icon: BookOpenCheck },
  { to: "/profiles", label: "Profiles", icon: UserRound },
];

function LevelSwitcher() {
  const level = useLevel();
  const setLevel = useSetLevel();
  const currentLevel = LEVELS.find((option) => option.id === level) ?? LEVELS[0];

  return (
    <label className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/90 py-1.5 pl-3 pr-2 shadow-sm ring-1 ring-violet-200 backdrop-blur focus-within:ring-4 focus-within:ring-violet-200/70">
      <GraduationCap className="size-4 shrink-0 text-violet-600" aria-hidden />
      <span className="hidden text-xs font-bold text-slate-600 md:inline">Grade</span>
      <span className="text-sm" aria-hidden>{currentLevel.emoji}</span>
      <select
        value={level}
        onChange={(event) => void setLevel(event.target.value as Level)}
        aria-label="Choose grade level"
        className="min-w-0 cursor-pointer rounded-full border border-violet-100 bg-violet-50 px-2 py-1 text-sm font-bold text-slate-800 outline-none hover:bg-violet-100"
      >
        {LEVELS.map((lvl) => {
          return (
            <option key={lvl.id} value={lvl.id}>{lvl.label}</option>
          );
        })}
      </select>
    </label>
  );
}

export default function Layout() {
  const { data: progress } = useProgress();
  const level = useLevel();
  const location = useLocation();
  const stars = progress?.totalStars ?? 0;
  const streak = progress?.streakDays ?? 0;

  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === "/";
  const navCollapsed = (scrolled || !isHome) && !navOpen;

  // Collapse nav on every navigation
  useEffect(() => { setNavOpen(false); }, [location.pathname]);

  // Collapse nav when user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="text-foreground flex flex-col min-h-svh">
      <header className="border-b sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background/85">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-8 py-3 flex items-center gap-4 flex-wrap">
          <NavLink to="/" className="flex items-center gap-2 group" aria-label={`${APP_NAME} home`}>
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-400 via-violet-400 to-sky-400 text-white shadow-md ring-2 ring-white/60 group-hover:animate-wiggle"
              aria-hidden
            >
              <Sparkles className="size-5" />
            </span>
            <span className="font-extrabold text-lg md:text-xl tracking-tight">
              <span className="bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600 bg-clip-text text-transparent">
                {APP_NAME}
              </span>
            </span>
          </NavLink>

          <div className="order-3 w-full sm:order-2 sm:ml-2 sm:w-auto">
            <LevelSwitcher />
          </div>

          <div className="order-2 sm:order-3 ml-auto flex items-center gap-2">
            <ProfileSwitcher />
            <div
              className="hidden sm:flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-800 px-3 py-1.5 text-sm font-bold shadow-sm ring-1 ring-amber-200"
              aria-label={`${stars} stars earned`}
              title="Stars earned"
            >
              <Star className="size-4 fill-amber-400 text-amber-500" />
              <span>{stars}</span>
            </div>
            <div
              className="flex items-center gap-1.5 rounded-full bg-orange-100 text-orange-800 px-3 py-1.5 text-sm font-bold shadow-sm ring-1 ring-orange-200"
              aria-label={`${streak} day streak`}
              title="Day streak"
            >
              <Flame className="size-4 text-orange-500" />
              <span>{streak}</span>
            </div>
            <button
              type="button"
              onClick={() => setNavOpen(v => !v)}
              aria-label="Toggle navigation"
              className="inline-flex items-center justify-center rounded-full bg-slate-100 text-slate-500 p-2 hover:bg-slate-200 hover:text-slate-700 transition-colors"
            >
              <ChevronDown className={cn("size-4 transition-transform", navOpen && "rotate-180")} />
            </button>
          </div>
        </div>

        {/* Nav — collapses on any non-home page, expands on hover/tap */}
        <div
          onMouseEnter={() => setNavOpen(true)}
          onMouseLeave={() => setNavOpen(false)}
        >
          {/* Animated nav body using grid-template-rows trick */}
          <nav
            aria-label="Primary"
            className="bg-background/60 grid overflow-hidden"
            style={{
              gridTemplateRows: navCollapsed ? "0fr" : "1fr",
              transition: "grid-template-rows 0.25s ease",
            }}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="border-t">
                <div className="mx-auto w-full max-w-7xl px-2 md:px-6">
                  <ul className="flex flex-wrap gap-1 py-2 overflow-x-auto">
                    {NAV_ITEMS.filter((item) => !item.levels || item.levels.includes(level)).map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                              cn(
                                "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-all",
                                "hover:bg-white/70 hover:shadow-sm",
                                isActive
                                  ? "bg-white text-primary shadow-sm ring-2 ring-primary/30"
                                  : "text-muted-foreground",
                              )
                            }
                          >
                            <Icon className="size-4" />
                            <span>{item.label}</span>
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </nav>

          {/* Collapse handle — visible only when nav is collapsed */}
          <button
            aria-label="Show navigation"
            onClick={() => setNavOpen((o) => !o)}
            className={cn(
              "w-full border-t flex items-center justify-center gap-1.5 py-1 text-[11px] text-muted-foreground/60 hover:text-muted-foreground transition-all duration-200",
              navCollapsed ? "opacity-100" : "opacity-0 pointer-events-none h-0 py-0",
            )}
          >
            <ChevronDown className="size-3" />
            <span>Subjects</span>
            <ChevronDown className="size-3" />
          </button>
        </div>
      </header>

      <main
        key={location.pathname}
        className="flex-1 w-full mx-auto max-w-7xl px-4 md:px-8 py-6 animate-float-up"
      >
        <Outlet />
      </main>

      <footer className="border-t bg-background/60 backdrop-blur">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-8 py-4 text-xs text-muted-foreground flex flex-col items-center gap-2">
          <NavLink
            to="/about"
            className={({ isActive }) =>
              cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-all",
                "hover:bg-white/70 hover:shadow-sm",
                isActive
                  ? "bg-white text-primary shadow-sm ring-2 ring-primary/30"
                  : "text-muted-foreground",
              )
            }
          >
            <UserRound className="size-4" />
            About Me
          </NavLink>
          <div className="flex items-center justify-between w-full">
            <span>Made with <span aria-hidden>💜</span> for curious learners big and small.</span>
            <span>Practice a little every day!</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
