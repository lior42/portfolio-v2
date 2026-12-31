export type Lang = "en" | "he";

export const dirs = { en: "ltr", he: "rtl" } as const satisfies Record<
  Lang,
  "ltr" | "rtl"
>;

export const ui = {
  en: {
    resume: "Resume - Lior Lander",
    print: "Print",
    present: "Present",
    email: "Email",
    phone: "Phone",
    website: "Website",
    github: "GitHub",
    linkedIn: "LinkedIn",
    git: "Git",
    gitLabel: "Git repository",
    demo: "Demo",
    demoLabel: "Live demo",
  },
  he: {
    resume: "קורות חיים - ליאור לנדר",
    print: "הדפסה",
    present: "היום",
    email: "אימייל",
    phone: "טלפון",
    website: "אתר",
    github: "GitHub",
    linkedIn: "LinkedIn",
    git: "Git",
    gitLabel: "מאגר הקוד ב-Git",
    demo: "הדגמה",
    demoLabel: "הדגמה חיה",
  },
} as const satisfies Record<Lang, Record<string, string>>;

// Dates like `new Date("2022-03-22")` are UTC midnight, so they are formatted in
// UTC too. Otherwise a build machine west of UTC could print the previous month.
const dateFormats: Record<Lang, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
  he: new Intl.DateTimeFormat("he-IL", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
};

export const formatDate = (date: Date, lang: Lang) =>
  dateFormats[lang].format(date);

/**
 * Direction for a short label. Text with no Hebrew in it, such as "B.Sc.", needs
 * an explicit `ltr` on the Hebrew page or its trailing punctuation jumps sides.
 */
export const labelDir = (text: string, lang: Lang) =>
  lang === "he" && !/\p{Script=Hebrew}/u.test(text) ? "ltr" : undefined;
