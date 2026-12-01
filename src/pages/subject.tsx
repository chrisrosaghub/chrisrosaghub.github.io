import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Shuffle, Star, Zap } from "lucide-react";
import { ACTIVITY_LEARN_DATA } from "@/lib/activity-learn-data";
import {
  useActivities,
  useCompletedActivityIds,
  useProgress,
  useSubject,
  totalActivitiesForSubject,
  useLevel,
  useSetLevel,
} from "@/lib/brainy-hooks";
import { DAILY_CHALLENGE_ID, getActivitiesForLevel, LEVELS, QUESTIONS_PER_ROUND, type Activity, type Level, type SubjectId } from "@/lib/brainy-data";
import { Shimmer } from "@/components/brainy/Shimmer";
import { cn } from "@/lib/utils";

interface SubjectPageProps {
  subjectId: SubjectId;
}

interface ConversationStarter {
  id: string;
  activityTitle: string;
  activityEmoji: string;
  prompt: string;
}

const STARTERS_PER_SET = 5;

const THINKING_FOLLOW_UPS = [
  "What evidence supports your idea?",
  "What might someone who disagrees say?",
  "Can you think of another possible answer?",
  "What is the most important clue here?",
  "How would your answer change in a different situation?",
  "What assumption are we making?",
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getRandomConversationStarters(
  activities: Activity[],
  count: number,
  excludeIds: string[] = [],
): ConversationStarter[] {
  const pool = activities.flatMap((activity) =>
    activity.questions.map((question, index) => {
      const followUp = THINKING_FOLLOW_UPS[index % THINKING_FOLLOW_UPS.length];
      return {
        id: `${activity.id}:${question.id}`,
        activityTitle: activity.title,
        activityEmoji: activity.emoji,
        prompt: `${question.prompt} Follow-up: ${followUp}`,
      };
    }),
  );

  if (pool.length <= count) return shuffle(pool);

  const excluded = new Set(excludeIds);
  const eligible = pool.filter((starter) => !excluded.has(starter.id));
  if (eligible.length >= count) return shuffle(eligible).slice(0, count);

  if (eligible.length > 0) {
    const selected = shuffle(eligible);
    const selectedIds = new Set(selected.map((starter) => starter.id));
    const fill = shuffle(pool.filter((starter) => !selectedIds.has(starter.id))).slice(
      0,
      count - selected.length,
    );
    return shuffle([...selected, ...fill]).slice(0, count);
  }

  return shuffle(pool).slice(0, count);
}

export default function SubjectPage({ subjectId }: SubjectPageProps) {
  const level = useLevel();
  const setLevel = useSetLevel();
  const { data: subject } = useSubject(subjectId);
  const { data: activities, isLoading } = useActivities(subjectId);
  const { data: progress } = useProgress();
  const completedIds = useCompletedActivityIds();
  const [starterSet, setStarterSet] = useState<ConversationStarter[]>([]);

  const total = totalActivitiesForSubject(subjectId);
  const subjectLevels = LEVELS.filter(({ id }) =>
    getActivitiesForLevel(id).some((activity) => activity.subjectId === subjectId),
  );
  const done = activities?.filter((a) => completedIds.has(a.id)).length ?? 0;
  const subjectStars =
    progress?.results
      .filter((r) => r.subjectId === subjectId && r.activityId !== DAILY_CHALLENGE_ID)
      .reduce((s, r) => s + r.starsEarned, 0) ?? 0;
  const hasStarterPool = useMemo(
    () => (activities?.some((activity) => activity.questions.length > 0) ?? false),
    [activities],
  );

  useEffect(() => {
    if (!activities || activities.length === 0) {
      setStarterSet([]);
      return;
    }
    setStarterSet(getRandomConversationStarters(activities, STARTERS_PER_SET));
  }, [activities, subjectId, level]);

  function handleNewStarterSet() {
    if (!activities || activities.length === 0) return;
    setStarterSet((current) =>
      getRandomConversationStarters(
        activities,
        STARTERS_PER_SET,
        current.map((starter) => starter.id),
      ),
    );
  }

  return (
    <div className="space-y-6">
      <header
        className={cn(
          "relative overflow-hidden rounded-3xl border-2 border-white/60 shadow-md p-6 md:p-8 bg-gradient-to-br",
          subject?.gradientClass ?? "from-slate-200 to-slate-300",
        )}
      >
        <div className="absolute -right-6 -bottom-10 text-[12rem] leading-none opacity-25 select-none" aria-hidden>
          {subject?.emoji}
        </div>
        <div className="relative">
          {subject ? (
            <>
              <div className="flex items-center gap-3">
                <span className="text-5xl drop-shadow-sm" aria-hidden>{subject.emoji}</span>
                <div>
                  <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">{subject.name}</h1>
                  <div className="text-sm md:text-base text-slate-900/80 font-medium">with {subject.mascot} — {subject.tagline}</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <label className="inline-flex items-center gap-2 rounded-full bg-white/90 text-slate-900 pl-3 pr-2 py-1.5 text-sm font-bold shadow focus-within:ring-4 focus-within:ring-white/50">
                  <GraduationCap className="size-4 text-violet-600" aria-hidden />
                  <span>Grade</span>
                  <select
                    value={level}
                    onChange={(event) => void setLevel(event.target.value as Level)}
                    aria-label={`Choose grade level for ${subject.name}`}
                    className="cursor-pointer rounded-full border border-slate-200 bg-white px-2 py-1 text-sm font-bold text-slate-800 outline-none"
                  >
                    {subjectLevels.map((option) => (
                      <option key={option.id} value={option.id}>{option.label}</option>
                    ))}
                  </select>
                </label>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 text-slate-900 px-3 py-1.5 text-sm font-bold shadow">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  {done} / {total} activities
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 text-amber-700 px-3 py-1.5 text-sm font-bold shadow">
                  <Star className="size-4 fill-amber-400 text-amber-500" />
                  {subjectStars} stars
                </span>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <Shimmer className="h-8 w-1/3 bg-white/60" />
              <Shimmer className="h-4 w-1/2 bg-white/60" />
            </div>
          )}
        </div>
      </header>

      {/* ── Random Critical Thinking Set ────────────────────────────────── */}
      <section className="rounded-3xl border bg-card shadow-sm p-5 md:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg md:text-xl font-extrabold">Random Critical Thinking Set</h2>
            <p className="text-sm text-muted-foreground">
              Fresh, grade-level questions from {subject?.name ?? "this subject"} to spark deeper conversation.
            </p>
          </div>
          <button
            type="button"
            onClick={handleNewStarterSet}
            disabled={isLoading || !hasStarterPool}
            className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Shuffle className="size-3.5" />
            New Random Set
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Array.from({ length: STARTERS_PER_SET }).map((_, i) => (
              <Shimmer key={i} className="h-28" />
            ))}
          </div>
        ) : starterSet.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {starterSet.map((starter) => (
              <article key={starter.id} className="rounded-2xl border bg-card p-4 shadow-sm space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  {starter.activityEmoji} {starter.activityTitle}
                </p>
                <p className="text-sm leading-relaxed">{starter.prompt}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No starter questions are available for this grade level yet.
          </p>
        )}
      </section>

      {/* ── Learn First ──────────────────────────────────────────────────── */}
      {activities && activities.some((a) => (ACTIVITY_LEARN_DATA[a.id]?.length ?? 0) > 0) && (
        <section>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="size-5 text-primary" />
            <h2 className="text-lg md:text-xl font-extrabold">
              {subjectId === "python" ? "Learn + Try" : "Learn First"}
            </h2>
            <span className="rounded-full bg-primary/10 text-primary px-2 py-0.5 text-[11px] font-bold">
              Recommended
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            {subjectId === "python"
              ? "Learn one coding idea, try it immediately, then bring everything together in the challenge quiz."
              : "Study the key concepts as flashcards, then take the quiz when you feel ready."}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activities
              .filter((a) => (ACTIVITY_LEARN_DATA[a.id]?.length ?? 0) > 0)
              .map((a) => (
                <Link
                  key={a.id}
                  to={`/learn/${a.id}`}
                  className="group flex items-center gap-3 rounded-2xl border-2 border-primary/10 bg-primary/5 hover:bg-primary/10 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                >
                  <span className="text-3xl select-none shrink-0" aria-hidden>
                    {a.emoji}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm truncate">{a.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{a.description}</div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-primary/20 bg-white px-2.5 py-1 text-xs font-semibold text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <BookOpen className="size-3" /> Study
                  </span>
                </Link>
              ))}
          </div>
        </section>
      )}

      {/* ── Quiz Activities ──────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Zap className="size-5 text-amber-500" />
          <h2 className="text-lg md:text-xl font-extrabold">Quiz Activities</h2>
        </div>
        {isLoading || !activities ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Shimmer key={i} className="h-36" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activities.map((a) => {
              const isDone = completedIds.has(a.id);
              const result = progress?.results.find((r) => r.activityId === a.id);
              const hasLearn = (ACTIVITY_LEARN_DATA[a.id]?.length ?? 0) > 0;
              return (
                <div key={a.id} className="flex flex-col gap-1.5">
                  <Link
                    to={`/activity/${a.id}`}
                    className={cn(
                      "group rounded-2xl border-2 bg-white p-4 md:p-5 shadow-sm transition-all",
                      "hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
                      isDone ? "border-emerald-200" : "border-white/70",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          "text-3xl size-12 inline-flex items-center justify-center rounded-2xl shrink-0",
                          subject?.bgSoftClass ?? "bg-muted",
                        )}
                        aria-hidden
                      >
                        {a.emoji}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold">{a.title}</h3>
                          {isDone && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-[10px] font-bold">
                              <CheckCircle2 className="size-3" /> Done
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{a.description}</p>
                        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                          <span>{a.questionsPerRound ?? QUESTIONS_PER_ROUND} questions per round</span>
                          {result ? (
                            <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                              <Star className="size-3.5 fill-amber-400 text-amber-500" />
                              {result.starsEarned}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                              Start <ArrowRight className="size-3.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                  {!isDone && hasLearn && (
                    <Link
                      to={`/learn/${a.id}`}
                      className="text-center text-[11px] text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline py-0.5"
                    >
                      📚 Study {a.title} first →
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
