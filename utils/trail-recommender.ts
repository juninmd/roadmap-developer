export type TrailId =
  | "frontend"
  | "backend"
  | "fullstack"
  | "mobile"
  | "devops"
  | "data"
  | "security"
  | "ai"
  | "qa";

export interface Trail {
  id: TrailId;
  name: string;
  emoji: string;
  path: string;
  description: string;
}

export type Answer = number | null | undefined;

export interface QuizOption {
  label: string;
  scores: Partial<Record<TrailId, number>>;
}

export interface QuizQuestion {
  id: string;
  title: string;
  options: QuizOption[];
}

export interface TrailMatch {
  trail: Trail;
  score: number;
  maxScore: number;
  compatibility: number;
}

export const TRAILS: readonly Trail[] = [
  {
    id: "frontend",
    name: "Frontend",
    emoji: "🎨",
    path: "/roadmaps/frontend/frontend",
    description:
      "Interfaces acessíveis, performance no navegador e UI moderna.",
  },
  {
    id: "backend",
    name: "Backend",
    emoji: "⚙️",
    path: "/roadmaps/backend/backend",
    description:
      "APIs, bancos de dados, arquitetura e sistemas distribuídos.",
  },
  {
    id: "fullstack",
    name: "Full Stack",
    emoji: "🧩",
    path: "/roadmaps/fullstack/fullstack",
    description: "Produto de ponta a ponta, unindo interface e servidor.",
  },
  {
    id: "mobile",
    name: "Mobile",
    emoji: "📱",
    path: "/roadmaps/mobile/mobile",
    description: "Apps Android/iOS, Kotlin Multiplatform e IA no dispositivo.",
  },
  {
    id: "devops",
    name: "DevOps",
    emoji: "🚀",
    path: "/roadmaps/devops/devops",
    description:
      "CI/CD, Kubernetes, platform engineering e observabilidade.",
  },
  {
    id: "data",
    name: "Engenharia de Dados",
    emoji: "📊",
    path: "/roadmaps/data/data-engineering",
    description: "Pipelines, Lakehouse, streaming e Data Contracts.",
  },
  {
    id: "security",
    name: "Cybersecurity",
    emoji: "🛡️",
    path: "/roadmaps/security/cybersecurity",
    description: "Zero Trust, DevSecOps e segurança de IA.",
  },
  {
    id: "ai",
    name: "Inteligência Artificial",
    emoji: "🤖",
    path: "/roadmaps/ai/artificial-intelligence",
    description: "RAG, agentes, evals e LLMOps.",
  },
  {
    id: "qa",
    name: "QA & Testing",
    emoji: "🧪",
    path: "/roadmaps/qa/qa-testing",
    description: "Testes automatizados, Playwright e Shift-Left Testing.",
  },
];

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: "paixao",
    title: "O que mais te dá satisfação no dia a dia?",
    options: [
      {
        label: "Criar interfaces bonitas, acessíveis e rápidas",
        scores: { frontend: 3, fullstack: 1, mobile: 1 },
      },
      {
        label: "Desenhar APIs, bancos e sistemas escaláveis",
        scores: { backend: 3, fullstack: 1, data: 1 },
      },
      {
        label: "Investigar falhas e proteger sistemas",
        scores: { security: 3, qa: 1, devops: 1 },
      },
      {
        label: "Transformar dados e construir soluções com IA",
        scores: { ai: 3, data: 2 },
      },
    ],
  },
  {
    id: "problema",
    title: "Que tipo de problema você gosta de resolver?",
    options: [
      {
        label: "Experiência do usuário e performance no navegador",
        scores: { frontend: 3, mobile: 1 },
      },
      {
        label: "Confiabilidade, deploy e infraestrutura",
        scores: { devops: 3, security: 1, backend: 1 },
      },
      {
        label: "Qualidade, testes e prevenção de regressões",
        scores: { qa: 3, backend: 1, frontend: 1 },
      },
      {
        label: "Apps para Android/iOS e IA no dispositivo",
        scores: { mobile: 3, frontend: 1, ai: 1 },
      },
    ],
  },
  {
    id: "curiosidade",
    title: "Qual tema te desperta mais curiosidade?",
    options: [
      {
        label: "LLMs, RAG e agentes",
        scores: { ai: 3, data: 1 },
      },
      {
        label: "Containers, Kubernetes e observabilidade",
        scores: { devops: 3, security: 1 },
      },
      {
        label: "Pipelines, Lakehouse e streaming",
        scores: { data: 3, backend: 1 },
      },
      {
        label: "Pentest, Zero Trust e DevSecOps",
        scores: { security: 3, devops: 1 },
      },
    ],
  },
  {
    id: "estilo",
    title: "Como você prefere trabalhar?",
    options: [
      {
        label: "Do design ao código, cuidando da interface",
        scores: { frontend: 2, mobile: 1 },
      },
      {
        label: "Do banco de dados à API, pensando em arquitetura",
        scores: { backend: 2, data: 1 },
      },
      {
        label: "De ponta a ponta, tocando front e back",
        scores: { fullstack: 3, frontend: 1, backend: 1 },
      },
      {
        label: "Garantindo que tudo funcione com testes e automação",
        scores: { qa: 2, devops: 1 },
      },
      {
        label: "Integrando IA e dados para resolver problemas",
        scores: { ai: 2, data: 2 },
      },
    ],
  },
];

function isValidAnswer(
  answer: Answer,
  question: QuizQuestion,
): answer is number {
  return (
    typeof answer === "number" &&
    Number.isInteger(answer) &&
    answer >= 0 &&
    answer < question.options.length
  );
}

export function isQuizComplete(answers: readonly Answer[]): boolean {
  return QUIZ_QUESTIONS.every((question, index) =>
    isValidAnswer(answers[index], question),
  );
}

export function recommendTrails(
  answers: readonly Answer[],
): TrailMatch[] {
  const scores = new Map<TrailId, number>(TRAILS.map((trail) => [trail.id, 0]));

  QUIZ_QUESTIONS.forEach((question, index) => {
    const answer = answers[index];
    if (!isValidAnswer(answer, question)) return;
    const option = question.options[answer];
    for (const [trailId, points] of Object.entries(option.scores) as [
      TrailId,
      number,
    ][]) {
      scores.set(trailId, (scores.get(trailId) as number) + points);
    }
  });

  return TRAILS.map((trail, order) => {
    const score = scores.get(trail.id) as number;
    const maxScore = QUIZ_QUESTIONS.reduce((total, question) => {
      const best = Math.max(
        ...question.options.map((option) => option.scores[trail.id] ?? 0),
      );
      return total + best;
    }, 0);
    return { trail, score, maxScore, order };
  })
    .filter((match) => match.score > 0)
    .sort(
      (a, b) =>
        b.score / b.maxScore - a.score / a.maxScore ||
        b.score - a.score ||
        a.order - b.order,
    )
    .map(({ trail, score, maxScore }) => ({
      trail,
      score,
      maxScore,
      compatibility: Math.round((score / maxScore) * 100),
    }));
}
