import type { ActId, BiblicalAct, ChapterSegment, ReadingDay } from "@/types/readingPlan";

interface Book {
  name: string;
  chapters: number;
  /** Minutos médios por capítulo */
  pace: number;
  theme: string;
}

const NT: Book[] = [
  {
    name: "Mateus",
    chapters: 28,
    pace: 4,
    theme: "Jesus, o Rei prometido, anuncia o Reino dos céus.",
  },
  {
    name: "Marcos",
    chapters: 16,
    pace: 4,
    theme: "O Servo que age: Jesus em movimento, curando e ensinando.",
  },
  {
    name: "Lucas",
    chapters: 24,
    pace: 4.5,
    theme: "O Filho do Homem que busca e salva o que se havia perdido.",
  },
  { name: "João", chapters: 21, pace: 4.5, theme: "O Verbo se fez carne: crer para ter vida." },
  {
    name: "Atos",
    chapters: 28,
    pace: 4.5,
    theme: "O Espírito Santo move a Igreja até os confins da terra.",
  },
  { name: "Romanos", chapters: 16, pace: 4, theme: "Justificados pela fé, vivos pela graça." },
  {
    name: "1 Coríntios",
    chapters: 16,
    pace: 3.5,
    theme: "Uma igreja real aprendendo o caminho do amor.",
  },
  { name: "2 Coríntios", chapters: 13, pace: 3.5, theme: "Força que se aperfeiçoa na fraqueza." },
  { name: "Gálatas", chapters: 6, pace: 3, theme: "Liberdade em Cristo e o fruto do Espírito." },
  { name: "Efésios", chapters: 6, pace: 3, theme: "Assentados com Cristo, andando em amor." },
  {
    name: "Filipenses",
    chapters: 4,
    pace: 3,
    theme: "Alegria que não depende das circunstâncias.",
  },
  { name: "Colossenses", chapters: 4, pace: 3, theme: "Cristo, supremo sobre tudo." },
  {
    name: "1 Tessalonicenses",
    chapters: 5,
    pace: 2.5,
    theme: "Esperança viva na volta do Senhor.",
  },
  { name: "2 Tessalonicenses", chapters: 3, pace: 2.5, theme: "Firmes enquanto esperamos." },
  { name: "1 Timóteo", chapters: 6, pace: 3, theme: "Cuidando da casa de Deus com fidelidade." },
  { name: "2 Timóteo", chapters: 4, pace: 3, theme: "Combati o bom combate, guardei a fé." },
  { name: "Tito", chapters: 3, pace: 2.5, theme: "A graça que ensina a viver bem." },
  { name: "Filemom", chapters: 1, pace: 2.5, theme: "O evangelho que reconcilia pessoas." },
  { name: "Hebreus", chapters: 13, pace: 4, theme: "Jesus, superior a tudo: olhos fitos nele." },
  { name: "Tiago", chapters: 5, pace: 3, theme: "Fé que se mostra em obras." },
  { name: "1 Pedro", chapters: 5, pace: 3, theme: "Esperança e santidade em meio ao sofrimento." },
  { name: "2 Pedro", chapters: 3, pace: 3, theme: "Crescer na graça e no conhecimento." },
  { name: "1 João", chapters: 5, pace: 3, theme: "Deus é amor; quem ama permanece nele." },
  { name: "2 João", chapters: 1, pace: 2, theme: "Andar na verdade e no amor." },
  { name: "3 João", chapters: 1, pace: 2, theme: "Hospitalidade que serve à verdade." },
  { name: "Judas", chapters: 1, pace: 3, theme: "Batalhar pela fé entregue aos santos." },
  { name: "Apocalipse", chapters: 22, pace: 4, theme: "O Cordeiro vence: todas as coisas novas." },
];

const OT: Book[] = [
  { name: "Gênesis", chapters: 50, pace: 4.5, theme: "Os começos: criação, queda e promessa." },
  { name: "Êxodo", chapters: 40, pace: 4.5, theme: "Deus liberta seu povo e habita no meio dele." },
  {
    name: "Levítico",
    chapters: 27,
    pace: 4,
    theme: "Santidade: como um povo se aproxima de um Deus santo.",
  },
  { name: "Números", chapters: 36, pace: 4.5, theme: "O deserto que forma um povo." },
  { name: "Deuteronômio", chapters: 34, pace: 4.5, theme: "Escolha a vida: a aliança renovada." },
  { name: "Josué", chapters: 24, pace: 4, theme: "Sê forte e corajoso: a terra prometida." },
  { name: "Juízes", chapters: 21, pace: 4.5, theme: "Ciclos de queda e o socorro de Deus." },
  { name: "Rute", chapters: 4, pace: 3.5, theme: "Lealdade, redenção e um novo começo." },
  {
    name: "1 Samuel",
    chapters: 31,
    pace: 4.5,
    theme: "O povo pede um rei; Deus escolhe um coração.",
  },
  {
    name: "2 Samuel",
    chapters: 24,
    pace: 4.5,
    theme: "O reinado de Davi e a promessa de um trono eterno.",
  },
  { name: "1 Reis", chapters: 22, pace: 5, theme: "Sabedoria, templo e o reino dividido." },
  { name: "2 Reis", chapters: 25, pace: 5, theme: "Profetas, reis e o caminho até o exílio." },
  {
    name: "1 Crônicas",
    chapters: 29,
    pace: 4.5,
    theme: "A história revisitada a partir da adoração.",
  },
  {
    name: "2 Crônicas",
    chapters: 36,
    pace: 4.5,
    theme: "Reis que buscaram ou abandonaram o Senhor.",
  },
  { name: "Esdras", chapters: 10, pace: 4, theme: "O retorno e a reconstrução do altar." },
  { name: "Neemias", chapters: 13, pace: 4.5, theme: "Muros reerguidos com oração e trabalho." },
  {
    name: "Ester",
    chapters: 10,
    pace: 3.5,
    theme: "Para um tempo como este: a providência oculta.",
  },
  { name: "Jó", chapters: 42, pace: 3.5, theme: "Fé no meio da dor e o Deus que responde." },
  { name: "Eclesiastes", chapters: 12, pace: 3, theme: "Tudo é passageiro; teme a Deus." },
  { name: "Cantares", chapters: 8, pace: 3, theme: "A beleza do amor que Deus criou." },
  { name: "Isaías", chapters: 66, pace: 4, theme: "Consolai o meu povo: o Servo e a salvação." },
  {
    name: "Jeremias",
    chapters: 52,
    pace: 4.5,
    theme: "Um profeta em lágrimas e uma nova aliança.",
  },
  {
    name: "Lamentações",
    chapters: 5,
    pace: 3.5,
    theme: "As misericórdias se renovam a cada manhã.",
  },
  {
    name: "Ezequiel",
    chapters: 48,
    pace: 4.5,
    theme: "A glória que parte e volta: ossos secos revivem.",
  },
  {
    name: "Daniel",
    chapters: 12,
    pace: 4.5,
    theme: "Fidelidade na Babilônia e o Reino que não passa.",
  },
  { name: "Oseias", chapters: 14, pace: 3, theme: "Um amor que não desiste do infiel." },
  { name: "Joel", chapters: 3, pace: 3, theme: "Derramarei o meu Espírito sobre toda carne." },
  { name: "Amós", chapters: 9, pace: 3, theme: "Corra o juízo como as águas." },
  { name: "Obadias", chapters: 1, pace: 3, theme: "O orgulho humilhado e o Reino do Senhor." },
  { name: "Jonas", chapters: 4, pace: 2.5, theme: "A compaixão de Deus alcança até Nínive." },
  { name: "Miqueias", chapters: 7, pace: 3, theme: "Praticar a justiça, amar a misericórdia." },
  { name: "Naum", chapters: 3, pace: 3, theme: "O Senhor é bom, fortaleza no dia da angústia." },
  { name: "Habacuque", chapters: 3, pace: 3, theme: "O justo viverá pela fé." },
  { name: "Sofonias", chapters: 3, pace: 3, theme: "O Senhor se alegra em ti com júbilo." },
  { name: "Ageu", chapters: 2, pace: 3, theme: "Prioridades: reconstruir a casa de Deus." },
  { name: "Zacarias", chapters: 14, pace: 3.5, theme: "Não por força, mas pelo meu Espírito." },
  { name: "Malaquias", chapters: 4, pace: 3, theme: "O Sol da justiça há de nascer." },
];

const WISDOM: Book[] = [
  {
    name: "Salmos",
    chapters: 150,
    pace: 2.2,
    theme: "Orações e cânticos para todas as estações da alma.",
  },
  { name: "Provérbios", chapters: 31, pace: 3, theme: "Sabedoria prática para a vida diária." },
];

export const ACTS: BiblicalAct[] = [
  {
    id: "nt",
    number: 1,
    title: "Novo Testamento",
    subtitle: "Evangelhos a Apocalipse",
    description:
      "Começamos por Jesus. Os Evangelhos geram tração imediata e dão a lente para ler todo o resto.",
    startDay: 1,
    endDay: 90,
    totalChapters: 260,
    period: "Jan – Mar",
  },
  {
    id: "at",
    number: 2,
    title: "Antigo Testamento",
    subtitle: "Gênesis a Malaquias",
    description:
      "Com Cristo no centro, mergulhamos na história da redenção: lei, reis, profetas e promessas.",
    startDay: 91,
    endDay: 315,
    totalChapters: 748,
    period: "Abr – Nov",
  },
  {
    id: "sabedoria",
    number: 3,
    title: "Sabedoria & Adoração",
    subtitle: "Salmos e Provérbios",
    description: "Fechamos o ano em louvor e sabedoria prática, coroando dezembro com oração.",
    startDay: 316,
    endDay: 365,
    totalChapters: 181,
    period: "Nov – Dez",
  },
];

const ACT_BOOKS: Record<ActId, Book[]> = { nt: NT, at: OT, sabedoria: WISDOM };

export const TOTAL_DAYS = 365;
export const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

interface Chapter {
  book: Book;
  n: number;
}

function flatten(books: Book[]): Chapter[] {
  return books.flatMap((book) =>
    Array.from({ length: book.chapters }, (_, i) => ({ book, n: i + 1 })),
  );
}

function dateOf(day: number): { month: number; date: number } {
  let rest = day;
  for (let m = 0; m < 12; m++) {
    const dim = DAYS_IN_MONTH[m] ?? 31;
    if (rest <= dim) return { month: m, date: rest };
    rest -= dim;
  }
  return { month: 11, date: 31 };
}

function formatRef(segments: ChapterSegment[]): string {
  return segments
    .map((s) => (s.from === s.to ? `${s.book} ${s.from}` : `${s.book} ${s.from}–${s.to}`))
    .join(" • ");
}

function chapterMinutes(c: Chapter): number {
  // Salmo 119 é o capítulo mais longo da Bíblia.
  if (c.book.name === "Salmos" && c.n === 119) return 12;
  return c.book.pace;
}

function buildPlan(): ReadingDay[] {
  const days: ReadingDay[] = [];
  for (const act of ACTS) {
    const chapters = flatten(ACT_BOOKS[act.id]);
    const span = act.endDay - act.startDay + 1;
    for (let i = 0; i < span; i++) {
      const start = Math.floor((i * chapters.length) / span);
      const end = Math.floor(((i + 1) * chapters.length) / span);
      const slice = chapters.slice(start, end);
      const segments: ChapterSegment[] = [];
      for (const c of slice) {
        const last = segments[segments.length - 1];
        if (last && last.book === c.book.name && last.to === c.n - 1) last.to = c.n;
        else segments.push({ book: c.book.name, from: c.n, to: c.n });
      }
      const dayNumber = act.startDay + i;
      const { month, date } = dateOf(dayNumber);
      const firstBook = slice[0]?.book ?? ACT_BOOKS[act.id][0];
      const minutes = Math.max(5, Math.round(slice.reduce((sum, c) => sum + chapterMinutes(c), 0)));
      days.push({
        day: dayNumber,
        isoDate: `2027-${String(month + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`,
        dateLabel: `${date} de ${MONTHS[month] ?? ""}`,
        month,
        act: act.id,
        segments,
        reference: formatRef(segments),
        chapterCount: slice.length,
        minutes,
        theme: firstBook?.theme ?? "",
      });
    }
  }
  return days;
}

export const READING_PLAN: ReadingDay[] = buildPlan();

export function getDay(day: number): ReadingDay {
  const clamped = Math.min(TOTAL_DAYS, Math.max(1, Math.round(day)));
  const found = READING_PLAN[clamped - 1];
  if (!found) throw new Error(`Dia inválido: ${day}`);
  return found;
}

export function getAct(id: ActId): BiblicalAct {
  const act = ACTS.find((a) => a.id === id);
  if (!act) throw new Error(`Fase inválida: ${id}`);
  return act;
}

/** Dia da jornada para uma data; null antes de 2027, 365 depois. */
export function journeyDayFor(now: Date): number | null {
  const y = now.getFullYear();
  if (y < 2027) return null;
  if (y > 2027) return TOTAL_DAYS;
  const start = new Date(2027, 0, 1);
  const today = new Date(2027, now.getMonth(), now.getDate());
  return Math.round((today.getTime() - start.getTime()) / 86_400_000) + 1;
}
