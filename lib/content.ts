export type ProgramIcon = "scissors" | "palette" | "wand";

export interface Program {
  number: string;
  name: string;
  detail: string;
  icon: ProgramIcon;
  tone: "sage" | "plum";
}

/** مسیرهای یادگیری؛ همین محتوا در صفحهٔ اصلی و صفحهٔ دوره‌ها استفاده می‌شود. */
export const programs: Program[] = [
  {
    number: "01",
    name: "کوتاهی و استایل",
    detail: "از تکنیک‌های پایه تا فرم‌دهی حرفه‌ای",
    icon: "scissors",
    tone: "sage",
  },
  {
    number: "02",
    name: "رنگ و لایت",
    detail: "شناخت رنگ، ترکیب‌سازی و اجرای دقیق",
    icon: "palette",
    tone: "sage",
  },
  {
    number: "03",
    name: "میکاپ و گریم",
    detail: "هماهنگی چهره، پوست و سبک شخصی",
    icon: "wand",
    tone: "plum",
  },
];

export const valueStrip = [
  { title: "یادگیری", detail: "با تمرین واقعی" },
  { title: "همراهی", detail: "استادهای باتجربه" },
  { title: "رزرو", detail: "ساده و آنلاین" },
  { title: "پیشرفت", detail: "قدم‌به‌قدم" },
];

export const steps = [
  {
    number: "۱",
    title: "استاد و خدمتت را انتخاب کن",
    text: "مسیر آموزشی مناسب خودت را پیدا کن و با نمونه‌کار مدرس‌ها آشنا شو.",
  },
  {
    number: "۲",
    title: "زمان تمرینت را رزرو کن",
    text: "از بین زمان‌های آزاد، ساعتی را انتخاب کن که با برنامه‌ات هماهنگ است.",
  },
  {
    number: "۳",
    title: "با خیال راحت شروع کن",
    text: "در فضای حرفه‌ای و کنار یک مربی باتجربه، مهارتت را جدی‌تر بساز.",
  },
];
