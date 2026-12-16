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

const ALL_BOOKS: Book[] = [...NT, ...OT, ...WISDOM];

const BOOK_THEMES: Record<string, string> = {
  ...Object.fromEntries(ALL_BOOKS.map((b) => [b.name, b.theme])),
  Filemon: "O evangelho que reconcilia pessoas.",
  Cânticos: "A beleza do amor que Deus criou.",
  Miquéias: "Praticar a justiça, amar a misericórdia.",
};

const BOOK_PACES: Record<string, number> = {
  ...Object.fromEntries(ALL_BOOKS.map((b) => [b.name, b.pace])),
  Filemon: 2.5,
  Cânticos: 3,
  Miquéias: 3,
};

export const ACTS: BiblicalAct[] = [
  {
    id: "nt",
    number: 1,
    title: "Novo Testamento",
    subtitle: "Evangelhos a Apocalipse",
    description:
      "Começamos por Jesus. Os Evangelhos geram tração imediata e dão a lente para ler todo o resto.",
    startDay: 1,
    endDay: 80,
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
    startDay: 81,
    endDay: 308,
    totalChapters: 748,
    period: "Mar – Nov",
  },
  {
    id: "sabedoria",
    number: 3,
    title: "Sabedoria & Adoração",
    subtitle: "Salmos e Provérbios",
    description: "Fechamos o ano em louvor e sabedoria prática, coroando dezembro com oração.",
    startDay: 309,
    endDay: 365,
    totalChapters: 181,
    period: "Nov – Dez",
  },
];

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

/**
 * 365 leituras diárias conforme plano revisado e reorganizado.
 */
const DAILY_REFERENCES: readonly string[] = [
  // JANEIRO (1–31)
  "Mateus 1–4",
  "Mateus 5–8",
  "Mateus 9–12",
  "Mateus 13–16",
  "Mateus 17–20",
  "Mateus 21–24",
  "Mateus 25–28",
  "Marcos 1–4",
  "Marcos 5–8",
  "Marcos 9–12",
  "Marcos 13–16",
  "Lucas 1–4",
  "Lucas 5–8",
  "Lucas 9–12",
  "Lucas 13–16",
  "Lucas 17–20",
  "Lucas 21–24",
  "João 1–4",
  "João 5–8",
  "João 9–12",
  "João 13–15",
  "João 16–18",
  "João 19–21",
  "Atos 1–3",
  "Atos 4–6",
  "Atos 7–9",
  "Atos 10–12",
  "Atos 13–15",
  "Atos 16–18",
  "Atos 19–21",
  "Atos 22–24",

  // FEVEREIRO (32–59)
  "Atos 25–28",
  "Romanos 1–3",
  "Romanos 4–6",
  "Romanos 7–9",
  "Romanos 10–12",
  "Romanos 13–16",
  "1 Coríntios 1–2",
  "1 Coríntios 3–4",
  "1 Coríntios 5–7",
  "1 Coríntios 8–10",
  "1 Coríntios 11–13",
  "1 Coríntios 14–16",
  "2 Coríntios 1–3",
  "2 Coríntios 4–6",
  "2 Coríntios 7–9",
  "2 Coríntios 10–13",
  "Gálatas 1–3",
  "Gálatas 4–6",
  "Efésios 1–3",
  "Efésios 4–6",
  "Filipenses 1–2",
  "Filipenses 3–4",
  "Colossenses 1–4",
  "1 Tessalonicenses 1–3",
  "1 Tessalonicenses 4–5",
  "2 Tessalonicenses 1–3",
  "1 Timóteo 1–3",
  "1 Timóteo 4–6",

  // MARÇO (60–90)
  "2 Timóteo 1–4",
  "Tito 1–3; Filemon 1",
  "Hebreus 1–3",
  "Hebreus 4–6",
  "Hebreus 7–9",
  "Hebreus 10–13",
  "Tiago 1–3",
  "Tiago 4–5",
  "1 Pedro 1–2",
  "1 Pedro 3–5",
  "2 Pedro 1–3",
  "1 João 1–3",
  "1 João 4–5",
  "2 João 1; 3 João 1; Judas 1",
  "Apocalipse 1–4",
  "Apocalipse 5–7",
  "Apocalipse 8–10",
  "Apocalipse 11–13",
  "Apocalipse 14–16",
  "Apocalipse 17–19",
  "Apocalipse 20–22",
  "Gênesis 1–4",
  "Gênesis 5–8",
  "Gênesis 9–12",
  "Gênesis 13–16",
  "Gênesis 17–20",
  "Gênesis 21–24",
  "Gênesis 25–28",
  "Gênesis 29–32",
  "Gênesis 33–36",
  "Gênesis 37–40",

  // ABRIL (91–120)
  "Gênesis 41–44",
  "Gênesis 45–47",
  "Gênesis 48–50",
  "Êxodo 1–4",
  "Êxodo 5–8",
  "Êxodo 9–12",
  "Êxodo 13–16",
  "Êxodo 17–20",
  "Êxodo 21–24",
  "Êxodo 25–28",
  "Êxodo 29–32",
  "Êxodo 33–36",
  "Êxodo 37–40",
  "Levítico 1–4",
  "Levítico 5–8",
  "Levítico 9–12",
  "Levítico 13–16",
  "Levítico 17–20",
  "Levítico 21–24",
  "Levítico 25–27",
  "Números 1–4",
  "Números 5–8",
  "Números 9–12",
  "Números 13–16",
  "Números 17–20",
  "Números 21–24",
  "Números 25–28",
  "Números 29–32",
  "Números 33–36",
  "Deuteronômio 1–4",

  // MAIO (121–151)
  "Deuteronômio 5–8",
  "Deuteronômio 9–12",
  "Deuteronômio 13–16",
  "Deuteronômio 17–20",
  "Deuteronômio 21–24",
  "Deuteronômio 25–28",
  "Deuteronômio 29–32",
  "Deuteronômio 33–34; Josué 1–2",
  "Josué 3–6",
  "Josué 7–10",
  "Josué 11–14",
  "Josué 15–18",
  "Josué 19–22",
  "Josué 23–24; Juízes 1–2",
  "Juízes 3–6",
  "Juízes 7–10",
  "Juízes 11–14",
  "Juízes 15–18",
  "Juízes 19–21",
  "Rute 1–4",
  "1 Samuel 1–4",
  "1 Samuel 5–8",
  "1 Samuel 9–12",
  "1 Samuel 13–15",
  "1 Samuel 16–18",
  "1 Samuel 19–21",
  "1 Samuel 22–24",
  "1 Samuel 25–28",
  "1 Samuel 29–31",
  "2 Samuel 1–3",
  "2 Samuel 4–6",

  // JUNHO (152–181)
  "2 Samuel 7–9",
  "2 Samuel 10–12",
  "2 Samuel 13–15",
  "2 Samuel 16–18",
  "2 Samuel 19–21",
  "2 Samuel 22–24",
  "1 Reis 1–3",
  "1 Reis 4–6",
  "1 Reis 7–9",
  "1 Reis 10–12",
  "1 Reis 13–15",
  "1 Reis 16–18",
  "1 Reis 19–22",
  "2 Reis 1–3",
  "2 Reis 4–6",
  "2 Reis 7–9",
  "2 Reis 10–12",
  "2 Reis 13–15",
  "2 Reis 16–18",
  "2 Reis 19–21",
  "2 Reis 22–25",
  "1 Crônicas 1–3",
  "1 Crônicas 4–6",
  "1 Crônicas 7–9",
  "1 Crônicas 10–12",
  "1 Crônicas 13–15",
  "1 Crônicas 16–18",
  "1 Crônicas 19–21",
  "1 Crônicas 22–24",
  "1 Crônicas 25–27",

  // JULHO (182–212)
  "1 Crônicas 28–29",
  "2 Crônicas 1–3",
  "2 Crônicas 4–6",
  "2 Crônicas 7–9",
  "2 Crônicas 10–12",
  "2 Crônicas 13–15",
  "2 Crônicas 16–18",
  "2 Crônicas 19–21",
  "2 Crônicas 22–24",
  "2 Crônicas 25–27",
  "2 Crônicas 28–30",
  "2 Crônicas 31–33",
  "2 Crônicas 34–36",
  "Esdras 1–3",
  "Esdras 4–6",
  "Esdras 7–10",
  "Neemias 1–3",
  "Neemias 4–6",
  "Neemias 7–9",
  "Neemias 10–13",
  "Ester 1–3",
  "Ester 4–6",
  "Ester 7–10",
  "Jó 1–3",
  "Jó 4–6",
  "Jó 7–9",
  "Jó 10–12",
  "Jó 13–15",
  "Jó 16–18",
  "Jó 19–21",
  "Jó 22–24",

  // AGOSTO (213–243)
  "Jó 25–27",
  "Jó 28–30",
  "Jó 31–33",
  "Jó 34–36",
  "Jó 37–39",
  "Jó 40–42",
  "Eclesiastes 1–3",
  "Eclesiastes 4–6",
  "Eclesiastes 7–9",
  "Eclesiastes 10–12",
  "Cânticos 1–3",
  "Cânticos 4–6",
  "Cânticos 7–8",
  "Isaías 1–3",
  "Isaías 4–6",
  "Isaías 7–9",
  "Isaías 10–12",
  "Isaías 13–15",
  "Isaías 16–18",
  "Isaías 19–21",
  "Isaías 22–24",
  "Isaías 25–27",
  "Isaías 28–30",
  "Isaías 31–33",
  "Isaías 34–36",
  "Isaías 37–39",
  "Isaías 40–42",
  "Isaías 43–45",
  "Isaías 46–48",
  "Isaías 49–51",
  "Isaías 52–54",

  // SETEMBRO (244–273)
  "Isaías 55–57",
  "Isaías 58–60",
  "Isaías 61–63",
  "Isaías 64–66",
  "Jeremias 1–3",
  "Jeremias 4–6",
  "Jeremias 7–9",
  "Jeremias 10–12",
  "Jeremias 13–15",
  "Jeremias 16–18",
  "Jeremias 19–21",
  "Jeremias 22–24",
  "Jeremias 25–27",
  "Jeremias 28–30",
  "Jeremias 31–33",
  "Jeremias 34–36",
  "Jeremias 37–39",
  "Jeremias 40–42",
  "Jeremias 43–45",
  "Jeremias 46–48",
  "Jeremias 49–50",
  "Jeremias 51–52",
  "Lamentações 1–3",
  "Lamentações 4–5",
  "Ezequiel 1–4",
  "Ezequiel 5–7",
  "Ezequiel 8–10",
  "Ezequiel 11–13",
  "Ezequiel 14–16",
  "Ezequiel 17–19",

  // OUTUBRO (274–304)
  "Ezequiel 20–22",
  "Ezequiel 23–25",
  "Ezequiel 26–28",
  "Ezequiel 29–31",
  "Ezequiel 32–34",
  "Ezequiel 35–37",
  "Ezequiel 38–40",
  "Ezequiel 41–43",
  "Ezequiel 44–46",
  "Ezequiel 47–48",
  "Daniel 1–4",
  "Daniel 5–8",
  "Daniel 9–12",
  "Oseias 1–3",
  "Oseias 4–6",
  "Oseias 7–9",
  "Oseias 10–12",
  "Oseias 13–14",
  "Joel 1–3",
  "Amós 1–3",
  "Amós 4–6",
  "Amós 7–9; Obadias 1",
  "Jonas 1–4",
  "Miquéias 1–3",
  "Miquéias 4–7",
  "Naum 1–3",
  "Habacuque 1–3",
  "Sofonias 1–3",
  "Ageu 1–2",
  "Zacarias 1–3",
  "Zacarias 4–6",

  // NOVEMBRO (305–334)
  "Zacarias 7–9",
  "Zacarias 10–12",
  "Zacarias 13–14",
  "Malaquias 1–4",
  "Salmos 1–3",
  "Salmos 4–6",
  "Salmos 7–9",
  "Salmos 10–12",
  "Salmos 13–16",
  "Salmos 17–20",
  "Salmos 21–24",
  "Salmos 25–28",
  "Salmos 29–32",
  "Salmos 33–36",
  "Salmos 37–40",
  "Salmos 41–44",
  "Salmos 45–48",
  "Salmos 49–51",
  "Salmos 52–54",
  "Salmos 55–57",
  "Salmos 58–60",
  "Salmos 61–63",
  "Salmos 64–66",
  "Salmos 67–69",
  "Salmos 70–72",
  "Salmos 73–75",
  "Salmos 76–78",
  "Salmos 79–81",
  "Salmos 82–84",
  "Salmos 85–87",

  // DEZEMBRO (335–365)
  "Salmos 88–90",
  "Salmos 91–93",
  "Salmos 94–96",
  "Salmos 97–99",
  "Salmos 100–102",
  "Salmos 103–106",
  "Salmos 107–110",
  "Salmos 111–114",
  "Salmos 115–118",
  "Salmos 119: 1 ao 88",
  "Salmos 119: 89 ao 176",
  "Salmos 120–123",
  "Salmos 124–127",
  "Salmos 128–131",
  "Salmos 132–135",
  "Salmos 136–139",
  "Salmos 140–143",
  "Salmos 144–147",
  "Salmos 148–150",
  "Provérbios 1–3",
  "Provérbios 4–5",
  "Provérbios 6–8",
  "Provérbios 9–10",
  "Provérbios 11–13",
  "Provérbios 14–16",
  "Provérbios 17–19",
  "Provérbios 20–22",
  "Provérbios 23–24",
  "Provérbios 25–26",
  "Provérbios 27–28",
  "Provérbios 29–31",
];

function dateOf(dayNumber: number): { month: number; date: number } {
  let rest = dayNumber;
  for (let m = 0; m < 12; m++) {
    const dim = DAYS_IN_MONTH[m] ?? 31;
    if (rest <= dim) return { month: m, date: rest };
    rest -= dim;
  }
  return { month: 11, date: 31 };
}

function parseSegments(rawRef: string): { segments: ChapterSegment[]; count: number; minutes: number } {
  const parts = rawRef.split(";").map((s) => s.trim());
  const segments: ChapterSegment[] = [];
  let count = 0;
  let minutes = 0;

  for (const part of parts) {
    if (part.includes("Salmos 119:")) {
      segments.push({ book: "Salmos", from: 119, to: 119 });
      count += 1;
      minutes += 12;
      continue;
    }

    const match = part.match(/^(.+?)\s+(\d+)(?:[–\-](\d+))?$/);
    if (!match) {
      segments.push({ book: part, from: 1, to: 1 });
      count += 1;
      minutes += 4;
      continue;
    }

    const book = match[1]?.trim() ?? "";
    const from = parseInt(match[2] ?? "1", 10);
    const to = match[3] ? parseInt(match[3], 10) : from;
    segments.push({ book, from, to });
    const cCount = to - from + 1;
    count += cCount;
    const pace = BOOK_PACES[book] ?? 4;
    minutes += cCount * pace;
  }

  return { segments, count, minutes };
}

function buildPlan(): ReadingDay[] {
  return DAILY_REFERENCES.map((rawRef, idx) => {
    const dayNumber = idx + 1;
    const { month, date } = dateOf(dayNumber);
    const mStr = String(month + 1).padStart(2, "0");
    const dStr = String(date).padStart(2, "0");
    const isoDate = `2027-${mStr}-${dStr}`;
    const dateLabel = `${date} de ${MONTHS[month] ?? ""}`;

    let act: ActId = "nt";
    if (dayNumber >= 81 && dayNumber <= 308) act = "at";
    else if (dayNumber >= 309) act = "sabedoria";

    const { segments, count, minutes } = parseSegments(rawRef);
    const firstBook = segments[0]?.book ?? "";
    const theme = BOOK_THEMES[firstBook] ?? "";

    return {
      day: dayNumber,
      isoDate,
      dateLabel,
      month,
      act,
      segments,
      reference: rawRef,
      chapterCount: count,
      minutes: Math.max(5, Math.round(minutes)),
      theme,
    };
  });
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
