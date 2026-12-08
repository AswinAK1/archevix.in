import { quizQuestions, services, type Answers, type Service, type ServiceId } from "@/lib/quiz-data";

export type Recommendation = {
  primary: { service: Service; match: number };
  secondary: { service: Service; match: number }[];
};

export function scoreAnswers(answers: Answers): Record<ServiceId, number> {
  const totals = Object.fromEntries(services.map((service) => [service.id, 0])) as Record<
    ServiceId,
    number
  >;

  for (const question of quizQuestions) {
    for (const optionId of answers[question.id] ?? []) {
      const option = question.options.find((item) => item.id === optionId);
      if (!option) continue;
      for (const [serviceId, weight] of Object.entries(option.scores)) {
        totals[serviceId as ServiceId] += weight ?? 0;
      }
    }
  }

  return totals;
}

export function buildRecommendation(answers: Answers): Recommendation {
  const totals = scoreAnswers(answers);
  const totalPoints = Object.values(totals).reduce((sum, value) => sum + value, 0);

  const ranked = services
    .map((service) => ({ service, score: totals[service.id] }))
    .sort((a, b) => b.score - a.score);

  const matchFor = (score: number) => {
    const share = totalPoints > 0 ? score / totalPoints : 0;
    return Math.max(52, Math.min(96, Math.round(50 + share * 110)));
  };

  const [first, ...rest] = ranked;

  return {
    primary: { service: first.service, match: matchFor(first.score) },
    secondary: rest
      .filter((entry) => entry.score > 0)
      .slice(0, 2)
      .map((entry) => ({ service: entry.service, match: matchFor(entry.score) })),
  };
}

export function summariseAnswers(answers: Answers, lang: "en" | "ml"): string[] {
  const wanted: { id: string; limit: number }[] = [
    { id: "business", limit: 1 },
    { id: "goal", limit: 1 },
    { id: "tasks", limit: 2 },
    { id: "team", limit: 1 },
  ];

  return wanted.flatMap(({ id, limit }) => {
    const question = quizQuestions.find((item) => item.id === id);
    if (!question) return [];
    const selected = answers[id] ?? [];
    return selected.slice(0, limit).map((optionId) => {
      const option = question.options.find((item) => item.id === optionId);
      return option ? option.label[lang] : optionId;
    });
  });
}
