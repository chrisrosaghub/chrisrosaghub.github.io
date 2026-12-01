import { useEffect, useMemo, useState } from "react";
import { Car, MessageCircleQuestion, GraduationCap, Sparkles, Shuffle } from "lucide-react";
import { LEVELS, type Level } from "@/lib/brainy-data";
import { useLevel } from "@/lib/brainy-hooks";
import {
  DEFAULT_PARENT_PROMPT_COUNT,
  PARENT_PROMPT_CATEGORIES,
  getRandomParentPromptItems,
  type ParentPromptItem,
  type ParentPromptCategoryId,
} from "@/lib/parent-prompts";
import { cn } from "@/lib/utils";

export default function ParentsPage() {
  const profileLevel = useLevel();
  const [selectedLevel, setSelectedLevel] = useState<Level>(profileLevel);
  const [selectedCategory, setSelectedCategory] = useState<ParentPromptCategoryId>("car-ideas");
  const [ideas, setIdeas] = useState<ParentPromptItem[]>([]);

  useEffect(() => {
    setSelectedLevel(profileLevel);
  }, [profileLevel]);

  const levelInfo = useMemo(
    () => LEVELS.find((level) => level.id === selectedLevel) ?? LEVELS[0],
    [selectedLevel],
  );
  const categoryInfo = useMemo(
    () =>
      PARENT_PROMPT_CATEGORIES.find((category) => category.id === selectedCategory) ??
      PARENT_PROMPT_CATEGORIES[0],
    [selectedCategory],
  );
  useEffect(() => {
    setIdeas(getRandomParentPromptItems(selectedLevel, selectedCategory, DEFAULT_PARENT_PROMPT_COUNT));
  }, [selectedLevel, selectedCategory]);

  function handleNewSet() {
    setIdeas((current) =>
      getRandomParentPromptItems(
        selectedLevel,
        selectedCategory,
        DEFAULT_PARENT_PROMPT_COUNT,
        current.map((item) => item.id),
      ),
    );
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 via-indigo-500 to-violet-500 text-white shadow-lg p-6 md:p-8">
        <div className="absolute -right-8 -top-8 text-[9rem] opacity-20 select-none" aria-hidden>
          🚗
        </div>
        <div className="relative max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wide ring-1 ring-white/30">
            <Sparkles className="size-3.5" /> Parent Support
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Critical Thinking by Grade Level
          </h1>
          <p className="text-white/90 text-base md:text-lg">
            Choose a grade and pick a category for ready-to-use critical-thinking topics and questions.
          </p>
        </div>
      </section>

      <section className="rounded-3xl border bg-card shadow-sm p-5 md:p-6 space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="parent-grade-level"
            className="text-sm font-semibold flex items-center gap-1.5"
          >
            <GraduationCap className="size-4 text-muted-foreground" />
            Child Grade Level
          </label>
          <select
            id="parent-grade-level"
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value as Level)}
            className="w-full cursor-pointer rounded-2xl border bg-background px-3 py-2 text-sm font-medium outline-none focus:ring-4 focus:ring-violet-200"
          >
            {LEVELS.map((level) => (
              <option key={level.id} value={level.id}>
                {level.emoji} {level.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <span className="text-sm font-semibold">Critical Thinking Category</span>
          <div className="flex flex-wrap gap-2">
            {PARENT_PROMPT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold border-2 transition-all",
                  selectedCategory === category.id
                    ? "border-violet-500 bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow"
                    : "border-border text-slate-600 hover:border-violet-300 hover:bg-violet-50",
                )}
              >
                <span aria-hidden>{category.emoji}</span> {category.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            {categoryInfo.description}
          </p>
          <button
            type="button"
            onClick={handleNewSet}
            className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <Shuffle className="size-3.5" />
            New Random Set
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          {selectedCategory === "car-ideas" ? (
            <Car className="size-5 text-indigo-500" />
          ) : (
            <MessageCircleQuestion className="size-5 text-violet-500" />
          )}
          <h2 className="text-lg md:text-xl font-extrabold">
            {categoryInfo.label} for {levelInfo.label}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ideas.map((idea) => (
            <article key={idea.id} className="rounded-2xl border bg-card shadow-sm p-4 space-y-1.5">
              <h3 className="font-bold">{idea.title}</h3>
              <p className="text-sm text-muted-foreground">{idea.prompt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
