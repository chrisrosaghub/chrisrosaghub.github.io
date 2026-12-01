import type { Level } from "@/lib/brainy-data";

export type ParentPromptCategoryId = "car-ideas" | "prompts-questions";

export interface ParentPromptCategory {
  id: ParentPromptCategoryId;
  label: string;
  description: string;
  emoji: string;
}

export interface ParentPromptItem {
  id: string;
  title: string;
  prompt: string;
}

type GradeBand = "early" | "elementary" | "middle" | "high";
export const DEFAULT_PARENT_PROMPT_COUNT = 5;

export const PARENT_PROMPT_CATEGORIES: ParentPromptCategory[] = [
  {
    id: "car-ideas",
    label: "Critical Thinking in the Car",
    description: "Quick critical-thinking topics and questions for short drives.",
    emoji: "🚗",
  },
  {
    id: "prompts-questions",
    label: "Critical Thinking Prompts",
    description: "Open-ended topics and questions to build reasoning and reflection.",
    emoji: "💬",
  },
];

const CAR_IDEAS_BY_BAND: Record<GradeBand, ParentPromptItem[]> = {
  early: [
    { id: "car-early-1", title: "Topic: Patterns", prompt: "Question: What pattern do you notice in the cars or signs we pass?" },
    { id: "car-early-2", title: "Topic: Prediction", prompt: "Question: What do you think we will see next, and why do you think that?" },
    { id: "car-early-3", title: "Topic: Compare", prompt: "Question: Which is bigger or smaller, and how can you tell?" },
    { id: "car-early-4", title: "Topic: Cause and Effect", prompt: "Question: Why do you think people use umbrellas when it rains?" },
    { id: "car-early-5", title: "Topic: Choices", prompt: "Question: If you could choose one safe route, which would you pick and why?" },
    { id: "car-early-6", title: "Topic: Sorting Rules", prompt: "Question: How could we sort the things we see into groups, and what rule are we using?" },
    { id: "car-early-7", title: "Topic: Best Guess", prompt: "Question: What do you think is inside that building, and what clues helped your guess?" },
    { id: "car-early-8", title: "Topic: If/Then Thinking", prompt: "Question: If the light turns red, then what usually happens next?" },
  ],
  elementary: [
    { id: "car-elem-1", title: "Topic: Evidence", prompt: "Question: What clues tell you a business might be busy today?" },
    { id: "car-elem-2", title: "Topic: Problem Solving", prompt: "Question: If traffic is heavy, what are two smart options and which is best?" },
    { id: "car-elem-3", title: "Topic: Point of View", prompt: "Question: How might a bus driver and a biker see this street differently?" },
    { id: "car-elem-4", title: "Topic: Trade-Offs", prompt: "Question: Is it better to take a shorter route or a safer route? Why?" },
    { id: "car-elem-5", title: "Topic: Classification", prompt: "Question: How could we group the vehicles we see into useful categories?" },
    { id: "car-elem-6", title: "Topic: Hypothesis", prompt: "Question: What do you predict happens to traffic near schools at pickup time, and why?" },
    { id: "car-elem-7", title: "Topic: Fairness", prompt: "Question: What would be a fair way for drivers, bikers, and walkers to share the road?" },
    { id: "car-elem-8", title: "Topic: Decision Making", prompt: "Question: If we could only improve one road sign, which one should it be and why?" },
  ],
  middle: [
    { id: "car-mid-1", title: "Topic: Claim and Evidence", prompt: "Question: What claim can you make about our city, and what evidence supports it?" },
    { id: "car-mid-2", title: "Topic: Systems Thinking", prompt: "Question: How do roads, buses, and bike lanes work together as one system?" },
    { id: "car-mid-3", title: "Topic: Assumptions", prompt: "Question: What assumption are we making, and what might prove it wrong?" },
    { id: "car-mid-4", title: "Topic: Decision Criteria", prompt: "Question: What criteria should we use to choose the best route?" },
    { id: "car-mid-5", title: "Topic: Data Interpretation", prompt: "Question: What does the traffic pattern suggest about time of day and behavior?" },
    { id: "car-mid-6", title: "Topic: Constraint Solving", prompt: "Question: If we must arrive in 20 minutes and avoid highways, what strategy would you use?" },
    { id: "car-mid-7", title: "Topic: Risk Analysis", prompt: "Question: Which driving behaviors around us look highest-risk, and what evidence supports that?" },
    { id: "car-mid-8", title: "Topic: Scenario Planning", prompt: "Question: If road construction starts tomorrow, what second-best plan should we prepare?" },
  ],
  high: [
    { id: "car-high-1", title: "Topic: Policy Analysis", prompt: "Question: Which transportation policy would improve safety most, and why?" },
    { id: "car-high-2", title: "Topic: Opportunity Cost", prompt: "Question: What is the opportunity cost of choosing convenience over sustainability?" },
    { id: "car-high-3", title: "Topic: Ethical Reasoning", prompt: "Question: How should fairness and efficiency be balanced in public planning?" },
    { id: "car-high-4", title: "Topic: Source Evaluation", prompt: "Question: What evidence would you need before trusting a traffic claim online?" },
    { id: "car-high-5", title: "Topic: Counterargument", prompt: "Question: What is the strongest counterargument to your view, and how do you respond?" },
    { id: "car-high-6", title: "Topic: Cost-Benefit", prompt: "Question: Which transport investment has the best cost-benefit ratio for our community?" },
    { id: "car-high-7", title: "Topic: Unintended Consequences", prompt: "Question: What unintended consequence might follow from banning cars in downtown areas?" },
    { id: "car-high-8", title: "Topic: Decision Frameworks", prompt: "Question: Which framework (equity, efficiency, safety, climate) should carry the most weight, and why?" },
  ],
};

const PROMPTS_BY_BAND: Record<GradeBand, ParentPromptItem[]> = {
  early: [
    { id: "prompt-early-1", title: "Topic: Observation", prompt: "Question: What did you notice today that other people might have missed?" },
    { id: "prompt-early-2", title: "Topic: Reasoning", prompt: "Question: Why do you think that happened?" },
    { id: "prompt-early-3", title: "Topic: Evidence", prompt: "Question: What makes you think that is true?" },
    { id: "prompt-early-4", title: "Topic: Alternative Ideas", prompt: "Question: Can you think of another way to do it?" },
    { id: "prompt-early-5", title: "Topic: Reflection", prompt: "Question: What would you try differently next time?" },
    { id: "prompt-early-6", title: "Topic: Sequencing", prompt: "Question: What happened first, next, and last?" },
    { id: "prompt-early-7", title: "Topic: Rule Finding", prompt: "Question: What rule do you think this game or activity is using?" },
    { id: "prompt-early-8", title: "Topic: Prediction", prompt: "Question: What do you think will happen if we change one part?" },
  ],
  elementary: [
    { id: "prompt-elem-1", title: "Topic: Explain Your Thinking", prompt: "Question: How did you reach that answer step by step?" },
    { id: "prompt-elem-2", title: "Topic: Compare and Contrast", prompt: "Question: How are these two ideas similar, and how are they different?" },
    { id: "prompt-elem-3", title: "Topic: Inference", prompt: "Question: What can you infer from what you learned, even if it was not directly stated?" },
    { id: "prompt-elem-4", title: "Topic: Prioritization", prompt: "Question: Which part is most important, and what makes it the priority?" },
    { id: "prompt-elem-5", title: "Topic: Justification", prompt: "Question: If someone disagreed, how would you defend your answer?" },
    { id: "prompt-elem-6", title: "Topic: Cause and Effect", prompt: "Question: What caused this outcome, and what effect did it have?" },
    { id: "prompt-elem-7", title: "Topic: Criteria", prompt: "Question: What criteria should we use to decide which idea is strongest?" },
    { id: "prompt-elem-8", title: "Topic: Better Questions", prompt: "Question: What is a better question we could ask to understand this topic?" },
  ],
  middle: [
    { id: "prompt-mid-1", title: "Topic: Evidence Quality", prompt: "Question: Which piece of evidence is strongest, and why is it stronger?" },
    { id: "prompt-mid-2", title: "Topic: Bias Check", prompt: "Question: What bias might influence this opinion?" },
    { id: "prompt-mid-3", title: "Topic: Causation vs Correlation", prompt: "Question: Did one thing cause the other, or did they just happen together?" },
    { id: "prompt-mid-4", title: "Topic: Counterexamples", prompt: "Question: Can you think of an example that challenges this idea?" },
    { id: "prompt-mid-5", title: "Topic: Transfer", prompt: "Question: Where else could you apply this same thinking skill?" },
    { id: "prompt-mid-6", title: "Topic: Assumption Audit", prompt: "Question: Which hidden assumption matters most here?" },
    { id: "prompt-mid-7", title: "Topic: Criteria Weighting", prompt: "Question: If all criteria cannot be met, which two should be prioritized and why?" },
    { id: "prompt-mid-8", title: "Topic: Revision", prompt: "Question: What new information would make you revise your conclusion?" },
  ],
  high: [
    { id: "prompt-high-1", title: "Topic: Argument Structure", prompt: "Question: What is your claim, evidence, and reasoning?" },
    { id: "prompt-high-2", title: "Topic: Assumption Testing", prompt: "Question: Which assumption is most fragile, and how could we test it?" },
    { id: "prompt-high-3", title: "Topic: Trade-Off Analysis", prompt: "Question: What are the short-term and long-term trade-offs of this choice?" },
    { id: "prompt-high-4", title: "Topic: Source Credibility", prompt: "Question: Which source is most credible here, and what criteria are you using?" },
    { id: "prompt-high-5", title: "Topic: Synthesis", prompt: "Question: How would you combine ideas from different subjects to solve this problem?" },
    { id: "prompt-high-6", title: "Topic: Decision Robustness", prompt: "Question: Which option still works best under uncertainty, and why?" },
    { id: "prompt-high-7", title: "Topic: Ethical Trade-Offs", prompt: "Question: Which value should dominate when equity conflicts with efficiency?" },
    { id: "prompt-high-8", title: "Topic: Perspective Taking", prompt: "Question: How would different stakeholders judge this same decision?" },
  ],
};

function getGradeBand(level: Level): GradeBand {
  if (level === "kindergarten" || level === "grade1") return "early";
  if (level === "grade2" || level === "grade3" || level === "grade4" || level === "grade5") return "elementary";
  if (level === "grade6" || level === "grade7" || level === "grade8") return "middle";
  return "high";
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getRandomParentPromptItems(
  level: Level,
  categoryId: ParentPromptCategoryId,
  count: number = DEFAULT_PARENT_PROMPT_COUNT,
  excludeIds: string[] = [],
): ParentPromptItem[] {
  const band = getGradeBand(level);
  const pool = categoryId === "car-ideas" ? CAR_IDEAS_BY_BAND[band] : PROMPTS_BY_BAND[band];
  if (pool.length <= count) return shuffle(pool);

  const uniqueExclusions = new Set(excludeIds);
  const eligible = pool.filter((item) => !uniqueExclusions.has(item.id));
  if (eligible.length >= count) {
    return shuffle(eligible).slice(0, count);
  }

  if (eligible.length > 0) {
    const mustInclude = shuffle(eligible);
    const selectedIds = new Set(mustInclude.map((item) => item.id));
    const fill = shuffle(pool.filter((item) => !selectedIds.has(item.id))).slice(
      0,
      count - mustInclude.length,
    );
    return shuffle([...mustInclude, ...fill]).slice(0, count);
  }

  return shuffle(pool).slice(0, count);
}
