import "server-only";

import type {
  PersianProductCopyOverlay,
  ProductCopyParagraph,
} from "./product-copy.types";

/**
 * Draft and review entries remain declarations in an array so duplicate IDs
 * are observable by validation. Entries stay private until complete coverage
 * and current linguistic and technical approvals permit activation.
 */
const cpu1211Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-1200 CPU 1211C DC/DC/DC",
  },
  { kind: "text", value: "، یک " },
  { kind: "technical", value: "CPU" },
  {
    kind: "text",
    value: " کامپکت با ورودی‌ها و خروجی‌های داخلی شامل ",
  },
  { kind: "technical", value: "6" },
  { kind: "text", value: " ورودی دیجیتال، " },
  { kind: "technical", value: "4" },
  { kind: "text", value: " خروجی دیجیتال و " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " ورودی آنالوگ " },
  { kind: "technical", value: "0-10 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const cpu1212Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-1200 CPU 1212C DC/DC/DC",
  },
  { kind: "text", value: "، یک " },
  { kind: "technical", value: "CPU" },
  {
    kind: "text",
    value: " کامپکت با ورودی‌ها و خروجی‌های داخلی شامل ",
  },
  { kind: "technical", value: "8" },
  { kind: "text", value: " ورودی دیجیتال، " },
  { kind: "technical", value: "6" },
  { kind: "text", value: " خروجی دیجیتال و " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " ورودی آنالوگ " },
  { kind: "technical", value: "0-10 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const cpu1214Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-1200 CPU 1214C DC/DC/DC",
  },
  { kind: "text", value: "، یک " },
  { kind: "technical", value: "CPU" },
  {
    kind: "text",
    value: " کامپکت با ورودی‌ها و خروجی‌های داخلی شامل ",
  },
  { kind: "technical", value: "14" },
  { kind: "text", value: " ورودی دیجیتال، " },
  { kind: "technical", value: "10" },
  { kind: "text", value: " خروجی دیجیتال و " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " ورودی آنالوگ " },
  { kind: "technical", value: "0-10 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const cpu1215Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-1200 CPU 1215C DC/DC/DC",
  },
  { kind: "text", value: "، یک " },
  { kind: "technical", value: "CPU" },
  {
    kind: "text",
    value: " کامپکت با ورودی‌ها و خروجی‌های داخلی شامل ",
  },
  { kind: "technical", value: "14" },
  { kind: "text", value: " ورودی دیجیتال، " },
  { kind: "technical", value: "10" },
  { kind: "text", value: " خروجی دیجیتال، " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " ورودی آنالوگ " },
  { kind: "technical", value: "0-10 V DC" },
  { kind: "text", value: " و " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " خروجی آنالوگ " },
  { kind: "technical", value: "0-20 mA DC" },
  { kind: "text", value: " است و " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " پورت " },
  { kind: "technical", value: "PROFINET" },
  { kind: "text", value: " دارد." },
] as const satisfies ProductCopyParagraph;

const cpu1217Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-1200 CPU 1217C DC/DC/DC",
  },
  { kind: "text", value: "، یک " },
  { kind: "technical", value: "CPU" },
  {
    kind: "text",
    value: " کامپکت با ورودی‌ها و خروجی‌های داخلی شامل ",
  },
  { kind: "technical", value: "10" },
  { kind: "text", value: " ورودی دیجیتال و " },
  { kind: "technical", value: "6" },
  {
    kind: "text",
    value: " خروجی دیجیتال است. برای توابع فناوری نیز چهار ورودی ",
  },
  { kind: "technical", value: "RS-422/485" },
  { kind: "text", value: " و چهار خروجی " },
  { kind: "technical", value: "RS-422/485" },
  { kind: "text", value: " دارد. همچنین دارای " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " ورودی آنالوگ " },
  { kind: "technical", value: "0-10 V DC" },
  { kind: "text", value: " و " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " خروجی آنالوگ " },
  { kind: "technical", value: "0-20 mA DC" },
  { kind: "text", value: " است و " },
  { kind: "technical", value: "2" },
  { kind: "text", value: " پورت " },
  { kind: "technical", value: "PROFINET" },
  { kind: "text", value: " دارد." },
] as const satisfies ProductCopyParagraph;

const cpu315f2DpCopy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 CPU 315F-2 DP",
  },
  {
    kind: "text",
    value: "، یک واحد پردازش مرکزی ایمن در برابر خطا با حافظه کاری ",
  },
  { kind: "technical", value: "384 KB" },
  { kind: "text", value: " است. دارای رابط‌های " },
  { kind: "technical", value: "MPI" },
  { kind: "text", value: " و " },
  { kind: "technical", value: "PROFIBUS DP" },
  {
    kind: "text",
    value: " است و رابط دوم می‌تواند در نقش اصلی یا تابع کار کند.",
  },
] as const satisfies ProductCopyParagraph;

const cpu315f2PnDpCopy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 CPU 315F-2 PN/DP",
  },
  {
    kind: "text",
    value: "، یک واحد پردازش مرکزی ایمن در برابر خطا با حافظه کاری ",
  },
  { kind: "technical", value: "512 KB" },
  { kind: "text", value: " است. دارای رابط‌های " },
  { kind: "technical", value: "MPI/DP" },
  { kind: "text", value: " و " },
  { kind: "technical", value: "PROFINET" },
  { kind: "text", value: " مبتنی بر اترنت با سوئیچ دو پورت است." },
] as const satisfies ProductCopyParagraph;

const cpu317f2DpCopy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 CPU 317F-2 DP",
  },
  {
    kind: "text",
    value: "، یک واحد پردازش مرکزی ایمن در برابر خطا با حافظه کاری ",
  },
  { kind: "technical", value: "1.5 MB" },
  { kind: "text", value: " است. دارای رابط‌های " },
  { kind: "technical", value: "MPI/DP" },
  { kind: "text", value: " و " },
  { kind: "technical", value: "PROFIBUS DP" },
  {
    kind: "text",
    value: " است و رابط دوم می‌تواند در نقش اصلی یا تابع کار کند.",
  },
] as const satisfies ProductCopyParagraph;

const cpu317f2PnDpCopy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 CPU 317F-2 PN/DP",
  },
  {
    kind: "text",
    value: "، یک واحد پردازش مرکزی ایمن در برابر خطا با حافظه کاری ",
  },
  { kind: "technical", value: "1.5 MB" },
  { kind: "text", value: " است. دارای رابط‌های " },
  { kind: "technical", value: "MPI/DP" },
  { kind: "text", value: " و " },
  { kind: "technical", value: "PROFINET" },
  { kind: "text", value: " مبتنی بر اترنت با سوئیچ دو پورت است." },
] as const satisfies ProductCopyParagraph;

const cpu319f3PnDpCopy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 CPU 319F-3 PN/DP",
  },
  {
    kind: "text",
    value: "، یک واحد پردازش مرکزی ایمن در برابر خطا با حافظه کاری ",
  },
  { kind: "technical", value: "2.5 MB" },
  { kind: "text", value: " است. دارای رابط‌های " },
  { kind: "technical", value: "MPI/DP" },
  { kind: "text", value: "، " },
  { kind: "technical", value: "PROFIBUS DP" },
  { kind: "text", value: " با امکان کار در نقش اصلی یا تابع، و " },
  { kind: "technical", value: "PROFINET" },
  { kind: "text", value: " مبتنی بر اترنت است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24Vdc1Bh02Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 321 16 DI 24 V DC",
  },
  { kind: "text", value: "، یک ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی و ولتاژ ورودی " },
  { kind: "technical", value: "24 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24Vdc1Bh10Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 321 16 DI 24 V DC HF",
  },
  { kind: "text", value: "، یک ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی و ولتاژ ورودی " },
  { kind: "technical", value: "24 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const sm321Di32_24Vdc1Bl00Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 321 32 DI 24 V DC",
  },
  { kind: "text", value: "، یک ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "32" },
  { kind: "text", value: " ورودی و ولتاژ ورودی " },
  { kind: "technical", value: "24 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const sm321Di64_24Vdc1Bp00Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 321 64 DI 24 V DC",
  },
  { kind: "text", value: "، یک ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "64" },
  { kind: "text", value: " ورودی و ولتاژ ورودی " },
  { kind: "technical", value: "24 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_48_125Vdc1Ch20Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 321 16 DI 48-125 V DC",
  },
  { kind: "text", value: "، یک ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی و ولتاژ ورودی " },
  { kind: "technical", value: "48-125 V DC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24_48Vacdc1Ch00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 16 DI 24-48 V AC/DC" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm321Di32_120Vac1El00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 32 DI 120 V AC" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "32" },
  { kind: "text", value: " ورودی است. ولتاژ نامی ورودی آن " },
  { kind: "technical", value: "120 V AC" },
  { kind: "text", value: " است." },
] as const satisfies ProductCopyParagraph;

const sm321Di8_120_230Vac1Ff01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 8 DI 120/230 V AC" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " ورودی است. ولتاژهای نامی ورودی آن " },
  { kind: "technical", value: "120/230 V AC" },
  { kind: "text", value: " هستند." },
] as const satisfies ProductCopyParagraph;

const sm321Di8_120_230Vac1Ff10Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 8 DI 120/230 V AC" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " ورودی است. ولتاژهای نامی ورودی آن " },
  { kind: "technical", value: "120/230 V AC" },
  { kind: "text", value: " هستند." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_120_230Vac1Fh00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 16 DI 120/230 V AC" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی است. ولتاژهای نامی ورودی آن " },
  { kind: "technical", value: "120/230 V AC" },
  { kind: "text", value: " هستند." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24Vdc7Bh01Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 321 16 DI 24 V DC HF Diagnostics",
  },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24_125Vdc7Eh00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 16 DI 24/125 V DC" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24Vdc7Th00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 16 DI 24 V DC NAMUR" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24Vdc1Bh50Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 16 DI 24 V DC Sourcing" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm321Di16_24Vdc7Bh00Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 321 16 DI 24 V DC Diagnostics",
  },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm321Di4_24VdcNamur7Rd00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 321 4 DI 24 V DC NAMUR" },
  { kind: "text", value: "، ماژول ورودی دیجیتال با " },
  { kind: "technical", value: "4" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do8_24Vdc1Bf01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 8 DO 24 V DC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do16_24Vdc1Bh01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 16 DO 24 V DC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do16_24Vdc1Bh10Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 322 High Speed 16 DO 24 V DC",
  },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do32_24Vdc1Bl00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 32 DO 24 V DC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "32" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do16_120_230Vac1Fh00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 16 DO 120/230 V AC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do16_24_48VacDc5Gh00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 16 DO 24-48 V AC/DC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do8Relay1Hf01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 8 DO Relay" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do8Relay5A1Hf10Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 8 DO Relay 5 A" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do16Relay1Hh01Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 322 16 DO Relay 120 V DC / 230 V AC",
  },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do8_120_230Vac5Ff00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 8 DO 120/230 V AC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do32_120_230Vac1Fl00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 32 DO 120/230 V AC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "32" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do64_24Vdc1Bp00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 64 DO 24 V DC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "64" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do64_24VdcSinking1Bp50Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 64 DO 24 V DC Sinking" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "64" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do16_24VdcDiagnostics8Bh10Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 322 16 DO 24 V DC Diagnostics",
  },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do4Ex5Rd00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 4 DO 15 V / 20 mA Ex" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "4" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do4Ex5Sd00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 4 DO 24 V DC / 10 mA Ex" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "4" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do8Diagnostics8Bf00Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 322 8 DO 24 V DC Diagnostics",
  },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do8_48_125Vdc1Cf00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 322 8 DO 48/125 V DC" },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm322Do8RelayRc5Hf00Copy = [
  { kind: "text", value: "مدل " },
  {
    kind: "technical",
    value: "SIMATIC S7-300 SM 322 8 DO Relay 230 V AC 5 A RC",
  },
  { kind: "text", value: "، ماژول خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm323Di8Do8_1Bh01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 323 8 DI / 8 DO 24 V DC" },
  { kind: "text", value: "، ماژول ورودی و خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " ورودی و " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm323Di16Do16_1Bl00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 323 16 DI / 16 DO 24 V DC" },
  { kind: "text", value: "، ماژول ورودی و خروجی دیجیتال با " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " ورودی و " },
  { kind: "technical", value: "16" },
  { kind: "text", value: " خروجی است." },
] as const satisfies ProductCopyParagraph;

const sm327Di8Dx8_1Bh00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 327 8 DI / 8 DX 24 V DC" },
  { kind: "text", value: "، ماژول ورودی و خروجی دیجیتال با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " ورودی ثابت و " },
  { kind: "technical", value: "8" },
  {
    kind: "text",
    value: " کانال قابل پیکربندی به‌صورت ورودی یا خروجی است.",
  },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Kb02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7KB02-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331Ai8_13Bit1Kf01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "SIMATIC S7-300 SM 331 8 AI 13 Bit" },
  { kind: "text", value: "، ماژول ورودی آنالوگ با " },
  { kind: "technical", value: "8" },
  { kind: "text", value: " ورودی است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly1Kf02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-1KF02-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Kf02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7KF02-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Hf01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7HF01-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Nf00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7NF00-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Nf10Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7NF10-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Pf01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7PF01-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Pe10Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7PE10-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Pf11Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7PF11-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Rd00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7RD00-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Sf00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7SF00-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Tb00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7TB00-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm331MlfbOnly7Tf01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7331-7TF01-0AB0" },
  { kind: "text", value: "، ماژول ورودی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm332MlfbOnly5Hb01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7332-5HB01-0AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm332MlfbOnly5Hd01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7332-5HD01-0AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm332MlfbOnly5Hf00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7332-5HF00-0AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm332MlfbOnly7Nd02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7332-7ND02-0AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm332MlfbOnly5Rd00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7332-5RD00-0AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm332MlfbOnly5Tb00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7332-5TB00-0AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm332MlfbOnly8Tf01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7332-8TF01-0AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const siplusSm332MlfbOnly5Hb01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1332-5HB01-2AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const siplusSm332MlfbOnly5Hf00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1332-5HF00-2AB0" },
  { kind: "text", value: "، ماژول خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm334MlfbOnly0Ce01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7334-0CE01-0AA0" },
  { kind: "text", value: "، ماژول ورودی و خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm334MlfbOnly0Ke00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7334-0KE00-0AB0" },
  { kind: "text", value: "، ماژول ورودی و خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const siplusSm334MlfbOnly0Ke00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1334-0KE00-7AB0" },
  { kind: "text", value: "، ماژول ورودی و خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm335MlfbOnly7Hg01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7335-7HG01-0AB0" },
  { kind: "text", value: "، ماژول ورودی و خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const sm335MlfbOnly7Hg02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7335-7HG02-0AB0" },
  { kind: "text", value: "، ماژول ورودی و خروجی آنالوگ است." },
] as const satisfies ProductCopyParagraph;

const im360MlfbOnly3Aa01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7360-3AA01-0AA0" },
  { kind: "text", value: "، ماژول رابط است." },
] as const satisfies ProductCopyParagraph;

const im361MlfbOnly3Ca01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7361-3CA01-0AA0" },
  { kind: "text", value: "، ماژول رابط است." },
] as const satisfies ProductCopyParagraph;

const im365MlfbOnly0Ba01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7365-0BA01-0AA0" },
  { kind: "text", value: "، ماژول رابط است." },
] as const satisfies ProductCopyParagraph;

const im365MlfbOnly0Ba81Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7365-0BA81-0AA0" },
  { kind: "text", value: "، ماژول رابط است." },
] as const satisfies ProductCopyParagraph;

const siplusIm365MlfbOnly2Aa0Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1365-0BA01-2AA0" },
  { kind: "text", value: "، ماژول رابط است." },
] as const satisfies ProductCopyParagraph;

const im174MlfbOnly0Aa10Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7174-0AA10-0AA0" },
  { kind: "text", value: "، ماژول رابط است." },
] as const satisfies ProductCopyParagraph;

const im1784MlfbOnly4Bh00Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7178-4BH00-0AE0" },
  { kind: "text", value: "، ماژول رابط درایو است." },
] as const satisfies ProductCopyParagraph;

const cp340MlfbOnly1Ah02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7340-1AH02-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp340MlfbOnly1Bh02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7340-1BH02-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp340MlfbOnly1Ch02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7340-1CH02-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp341MlfbOnly1Ah01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7341-1AH01-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp341MlfbOnly1Ah02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7341-1AH02-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp341MlfbOnly1Bh01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7341-1BH01-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp341MlfbOnly1Bh02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7341-1BH02-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp341MlfbOnly1Ch01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7341-1CH01-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp341MlfbOnly1Ch02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7341-1CH02-0AE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp3425MlfbOnly5Da01Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7342-5DA01-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp3425MlfbOnly5Da02Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7342-5DA02-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const cp3425MlfbOnly5Da03Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7342-5DA03-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position135Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7342-5DF00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position136Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1342-5DA03-7XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position137Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1EX11-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position138Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1EX21-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position139Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1EX30-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position140Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1CX10-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position141Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1GX30-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position142Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1GX31-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position143Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-5FA00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch19Position144Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-5FA01-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position145Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-2AH00-0XA0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position146Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-2AH01-0XA0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position147Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-2AH10-0XA0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position148Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-2AH11-0XA0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position149Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7342-2AH00-0XA0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position150Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7342-2AH01-0XA0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position151Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1BA00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position152Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1GX00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position153Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1GX11-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch20Position154Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1GX20-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position155Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1GX21-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position156Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1FX00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position157Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6FL4343-1CX10-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position158Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1CX00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position159Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1343-1CX10-2XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position160Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1EX00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position161Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1EX10-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position162Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1EX20-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position163Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6GK7343-1HX00-0XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch21Position164Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1343-1EX30-7XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch22Position165Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1343-1GX31-4XE0" },
  { kind: "text", value: "، پردازندهٔ ارتباطی است." },
] as const satisfies ProductCopyParagraph;

const batch22Position166Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7350-1AH03-0AE0" },
  { kind: "text", value: "، ماژول شمارنده است." },
] as const satisfies ProductCopyParagraph;

const batch22Position167Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7350-2AH00-0AE0" },
  { kind: "text", value: "، ماژول شمارنده است." },
] as const satisfies ProductCopyParagraph;

const batch22Position168Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7350-2AH01-0AE0" },
  { kind: "text", value: "، ماژول شمارنده است." },
] as const satisfies ProductCopyParagraph;

const batch22Position169Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6AG1350-2AH01-4AE0" },
  { kind: "text", value: "، ماژول شمارنده است." },
] as const satisfies ProductCopyParagraph;

const batch22Position170Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7351-1AH01-0AE0" },
  { kind: "text", value: "، ماژول موقعیت‌دهی است." },
] as const satisfies ProductCopyParagraph;

const batch22Position171Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7351-1AH02-0AE0" },
  { kind: "text", value: "، ماژول موقعیت‌دهی است." },
] as const satisfies ProductCopyParagraph;

const batch22Position172Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7352-1AH02-0AE0" },
  { kind: "text", value: "، کنترل‌کنندهٔ الکترونیکی بادامک است." },
] as const satisfies ProductCopyParagraph;

const batch22Position173Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7353-1AH01-0AE0" },
  { kind: "text", value: "، ماژول موقعیت‌دهی است." },
] as const satisfies ProductCopyParagraph;

const batch22Position174Copy = [
  { kind: "text", value: "مدل " },
  { kind: "technical", value: "6ES7354-1AH01-0AE0" },
  { kind: "text", value: "، ماژول موقعیت‌دهی سروو است." },
] as const satisfies ProductCopyParagraph;

const batch23Position175Copy = [
  { kind: "technical", value: "6ES7355-0VH10-0AE0" },
  { kind: "text", value: "، ماژول کنترل حلقه‌بسته" },
] as const satisfies ProductCopyParagraph;

const batch23Position176Copy = [
  { kind: "technical", value: "6ES7355-1VH10-0AE0" },
  { kind: "text", value: "، ماژول کنترل حلقه‌بسته" },
] as const satisfies ProductCopyParagraph;

const batch23Position177Copy = [
  { kind: "technical", value: "6ES7355-2CH00-0AE0" },
  { kind: "text", value: "، ماژول کنترل دما" },
] as const satisfies ProductCopyParagraph;

const batch23Position178Copy = [
  { kind: "technical", value: "6ES7355-2SH00-0AE0" },
  { kind: "text", value: "، ماژول کنترل دما" },
] as const satisfies ProductCopyParagraph;

const batch23Position179Copy = [
  { kind: "technical", value: "6ES7352-5AH01-0AE0" },
  { kind: "text", value: "، پردازندهٔ منطقی بولی" },
] as const satisfies ProductCopyParagraph;

const batch23Position180Copy = [
  { kind: "technical", value: "6AT1735-0AA01-0AA0" },
  { kind: "text", value: "، ماژول شمارنده" },
] as const satisfies ProductCopyParagraph;

const batch23Position181Copy = [
  { kind: "technical", value: "6ES7352-5AH00-0AE0" },
  { kind: "text", value: "، پردازندهٔ منطقی بولی" },
] as const satisfies ProductCopyParagraph;

const batch23Position182Copy = [
  { kind: "technical", value: "6ES7352-5AH10-0AE0" },
  { kind: "text", value: "، پردازندهٔ منطقی بولی" },
] as const satisfies ProductCopyParagraph;

const batch23Position183Copy = [
  { kind: "technical", value: "6ES7352-5AH11-0AE0" },
  { kind: "text", value: "، پردازندهٔ منطقی بولی" },
] as const satisfies ProductCopyParagraph;

const batch23Position184Copy = [
  { kind: "technical", value: "6ES7356-4BN00-0AE0" },
  { kind: "text", value: "، ماژول تابع کاربردی" },
] as const satisfies ProductCopyParagraph;

const batch23Entry21536617Evidence =
  "Siemens Entry 21536617, 28 February 2011, printed p. 1/1. Reviewed parsed module-name and exact order-number rows for identity and type. Compatibility columns and speed wording are outside the reviewed scope. https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf";
const batch23Cm35Evidence =
  "Siemens CM35 manual, June 2000, cover and foreword (printed p. i), with figure 1-1 (printed p. 1-6). Reviewed parsed text for the exact 6AT order and counter-module type. https://cache.industry.siemens.com/dl/files/297/1911297/att_59462/v1/HB_CM35_d.pdf";
const batch23Fm356Evidence =
  "Siemens FM 356 manual C79000-G7076-C356-01, scope table on printed p. iii. Reviewed parsed text for the exact 4BN00 order and application function module type. The manufacturer's M7-300 naming is evidence context only. https://cache.industry.siemens.com/dl/files/369/1109369/att_21519/v1/Fm356_e.pdf";

function createBatch23Approvals(
  partNumber: string,
  reviewedContentHash: string,
  technicalEvidence: string
) {
  const reviewReference =
    `for ${partNumber} in the supplied Batch 23 approval request, citing draft commit a69bd823dfc020e4023827607375d33884739d0a. The UTC timestamp records entry of this approval. Registry approvals are separate from GitHub reviews.`;

  return {
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-26T18:46:48.627Z",
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact Persian wording, punctuation, NFC normalization, and MLFB segmentation in the identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-26T18:46:48.974Z",
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} ${technicalEvidence}`,
      note: "Approved exact MLFB identity and module type only. Speed, performance, compatibility, interfaces, protocols, lifecycle, certification, and availability are outside the reviewed scope.",
    },
  } as const;
}

const batch24Position185Copy = [
  { kind: "technical", value: "6ES7356-4BM00-0AE0" },
  { kind: "text", value: "، ماژول تابع کاربردی" },
] as const satisfies ProductCopyParagraph;

const batch24Position186Copy = [
  { kind: "technical", value: "6ES7357-4AH01-0AE0" },
  { kind: "text", value: "، ماژول موقعیت‌دهی چندمحوره" },
] as const satisfies ProductCopyParagraph;

const batch24Position187Copy = [
  { kind: "technical", value: "6ES7338-4BC01-0AB0" },
  { kind: "text", value: "، ماژول ورودی موقعیت" },
] as const satisfies ProductCopyParagraph;

const batch24Position188Copy = [
  { kind: "technical", value: "7MH4950-1AA01" },
  { kind: "text", value: "، ماژول توزین" },
] as const satisfies ProductCopyParagraph;

const batch24Position189Copy = [
  { kind: "technical", value: "7MH4950-2AA01" },
  { kind: "text", value: "، ماژول توزین" },
] as const satisfies ProductCopyParagraph;

const batch24Position190Copy = [
  { kind: "technical", value: "6AG1950-2AA01-4AA0" },
  { kind: "text", value: "، ماژول توزین" },
] as const satisfies ProductCopyParagraph;

const batch24Position191Copy = [
  { kind: "technical", value: "7MH4900-2AA01" },
  { kind: "text", value: "، ماژول توزین و دوزینگ" },
] as const satisfies ProductCopyParagraph;

const batch24Position192Copy = [
  { kind: "technical", value: "7MH4900-3AA01" },
  { kind: "text", value: "، ماژول توزین پیوسته" },
] as const satisfies ProductCopyParagraph;

const batch24Position193Copy = [
  { kind: "technical", value: "7MH4421-1AA01" },
  { kind: "text", value: "، ماژول دوزینگ" },
] as const satisfies ProductCopyParagraph;

const batch24Position194Copy = [
  { kind: "technical", value: "7MH4910-0AA01" },
  { kind: "text", value: "، ماژول توزین" },
] as const satisfies ProductCopyParagraph;

const batch24TechnicalEvidence = {
  fm356:
    "Siemens FM 356 manual C79000-G7076-C356-01, scope table on printed p. iii, lists 4BM00 as a separate order from Batch 23's 4BN00 and supports the application function module type. Siemens uses M7-300 naming in the manual. The internal grouping remains S7-300 and the manufacturer family name is evidence context only. https://cache.industry.siemens.com/dl/files/369/1109369/att_21519/v1/Fm356_e.pdf",
  fm357:
    "Siemens FM 357-2 manual, Product Summary and Fig. 1-6 on printed p. 1-11, supports the exact 4AH01 order and multi-axis positioning module type. The repository support attachment returned reader HTTP 403 during readiness. This Siemens-hosted alternative supplied parsed evidence. https://cache.industry.siemens.com/dl/files/537/1803537/att_58245/v1/FM357_2_b.pdf",
  sm338:
    "Siemens SM 338 product information A5E00409892-01, section 1, supports the exact order and position-input module type. https://cache.industry.siemens.com/dl/files/879/21145879/att_64144/v1/pi_sm388_e.pdf",
  siwarexU:
    "Siemens SIWAREX U device manual, section 1.3, Table 1-1 on printed p. 1-1, lists both standard orders explicitly and describes the weighing electronics. The approval binds the exact order stated above. https://cache.industry.siemens.com/dl/files/477/28392477/att_110626/v1/Manual_U_en_38.pdf?download=true",
  siplusU:
    "Siemens ST 70 2023, SIPLUS SIWAREX U overview and ordering data on printed p. 5/170, supplies a separate exact 6AG order row and establishes the weighing module type. https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf",
  fta:
    "The exact FTA row in the Siemens STEP 7 V5.6 SP1 module table identifies a weighing and dosing module. Section 1 of the Siemens FTA guide corroborates the exact order. The repository support attachment returned reader HTTP 403 during readiness. These Siemens-hosted alternatives supplied parsed evidence. https://cache.industry.siemens.com/dl/files/423/109760423/att_965430/v1/STEP_7_-_Neue_Baugruppen.pdf https://cache.industry.siemens.com/dl/files/673/28998673/att_118267/v1/siwarex_fta-en_v01_3.pdf",
  ftc:
    "The exact FTC row in the Siemens STEP 7 V5.6 SP1 module table identifies a continuous-weighing module. The Siemens FTC-B quick guide cover corroborates the exact order. The repository support attachment returned reader HTTP 403 during readiness. These Siemens-hosted alternatives supplied parsed evidence. https://cache.industry.siemens.com/dl/files/423/109760423/att_965430/v1/STEP_7_-_Neue_Baugruppen.pdf https://cache.industry.siemens.com/dl/files/861/44016861/att_108639/v1/SIWAREX_FTC_B_Quick_Guide_V3_3_Siwatool_V2.pdf",
  siwarexA:
    "The exact SIWAREX A row in the Siemens STEP 7 V5.6 SP1 module table identifies a dosing module. The Siemens SIWAREX A manual corroborates the exact order in Fig. 10-3 on printed p. 10-7. The internal weighing-electronics variant is binding metadata. The repository support attachment returned reader HTTP 403 during readiness. These Siemens-hosted alternatives supplied parsed evidence. https://cache.industry.siemens.com/dl/files/423/109760423/att_965430/v1/STEP_7_-_Neue_Baugruppen.pdf https://cache.industry.siemens.com/dl/files/356/7787356/att_51395/v1/manual_a_de_04072001.pdf",
  siwarexCS:
    "The Siemens SIWAREX CS quick guide cover identifies the exact order and weighing module type. https://cache.industry.siemens.com/dl/files/418/37733418/att_36796/v1/SIWAREX_CS_Quick_Guide_V4_0.pdf",
} as const;

function createBatch24Approvals(
  partNumber: string,
  reviewedContentHash: string,
  technicalEvidence: string
) {
  const reviewReference =
    `for ${partNumber} in the supplied Batch 24 approval request, citing draft commit 541f72f8234fa128362ca5d0e05b3e97d966dbd3. The UTC timestamp records entry of this approval in the registry. Registry approvals are separate from GitHub reviews.`;

  return {
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-26T19:47:24.786Z",
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact Persian wording, punctuation, NFC normalization, and MLFB segmentation in the identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-26T19:47:25.249Z",
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} ${technicalEvidence} The review uses parsed Siemens evidence. Indexed results were used for discovery. Visual inspection was not observed.`,
      note: "Approved exact order identity and module type only. Family, capacity, performance, compatibility, interfaces, lifecycle, certification, and availability are outside the reviewed copy scope.",
    },
  } as const;
}

const batch25Position195Copy = [
  { kind: "technical", value: "6AG1350-1AH03-2AE0" },
  { kind: "text", value: "، ماژول شمارنده" },
] as const satisfies ProductCopyParagraph;

const batch25Position196Copy = [
  { kind: "technical", value: "6ES7357-4AH03-0AE0" },
  { kind: "text", value: "، ماژول موقعیت‌دهی چندمحوره" },
] as const satisfies ProductCopyParagraph;

const batch25Position197Copy = [
  { kind: "technical", value: "6EP1332-1SH71" },
  { kind: "text", value: "، ماژول منبع تغذیه" },
] as const satisfies ProductCopyParagraph;

const batch25Position198Copy = [
  { kind: "technical", value: "6AG1332-1SH71-4AA0" },
  { kind: "text", value: "، ماژول منبع تغذیه" },
] as const satisfies ProductCopyParagraph;

const batch25Position199Copy = [
  { kind: "technical", value: "6AG1332-1SH71-7AA0" },
  { kind: "text", value: "، ماژول منبع تغذیه" },
] as const satisfies ProductCopyParagraph;

const batch25Position200Copy = [
  { kind: "technical", value: "6EP3333-4SB00-3AX0" },
  { kind: "text", value: "، ماژول منبع تغذیه" },
] as const satisfies ProductCopyParagraph;

const batch25Position201Copy = [
  { kind: "technical", value: "6EP3333-4SC00-3AX0" },
  { kind: "text", value: "، ماژول منبع تغذیه" },
] as const satisfies ProductCopyParagraph;

const batch25Position202Copy = [
  { kind: "technical", value: "6ES7212-1AG50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch25Position203Copy = [
  { kind: "technical", value: "6ES7212-1BG50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch25Position204Copy = [
  { kind: "technical", value: "6ES7212-1HG50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch25CatalogReference =
  "https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf";
const batch25CatalogAccessLimit =
  "The direct catalog fetch hit the reader size limit. The reader's indexed-document view supplied the parsed page.";
const batch25G2PmReference =
  "https://cache.industry.siemens.com/dl/files/715/109987715/att_1328598/v1/A5E53972465-1-76_MANUAL_SIMATIC-PM1207-G2_en-US.pdf#page=4";

const batch25TechnicalEvidence = {
  siplusFm:
    `Parsed Siemens ST 70 2023, printed p. 5/166, identifies the exact SIPLUS counter-module order in its own ordering row. ${batch25CatalogReference} ${batch25CatalogAccessLimit} Visual inspection was not observed.`,
  positioningFm:
    "Parsed Siemens A0359, Appendix Table 3, PDF p. 24, identifies the exact 4AH03-0AE0 module order in the FM357 group. Visual inspection was reported for this row during readiness. The parsed Siemens FM 357-2 product brief, printed p. 4, supplies the model-level multi-axis positioning type. The brief lists 4AH01 hardware and 4AH03-3AE0 firmware separately in its ordering data. The repository FM 357 attachment and the support-hosted A0359 screenshot request returned reader HTTP 403. The Siemens cache copy supplied the usable A0359 evidence. https://cache.industry.siemens.com/dl/files/374/90468374/att_83125/v1/a0359.pdf#page=24 https://cache.industry.siemens.com/dl/files/071/2614071/att_24167/v1/Product_Brief_FM357-2_01_2003.pdf#page=4",
  classicPm:
    `Parsed Siemens ST 70 2023, printed p. 3/175, identifies the exact classic PM 1207 power-module order. ${batch25CatalogReference} ${batch25CatalogAccessLimit} Visual inspection was not observed.`,
  siplusPm4Aa0:
    `Parsed Siemens ST 70 2023, printed p. 3/177, identifies the SIPLUS PM 1207 power supply in the separate -4AA0 article-number column. ${batch25CatalogReference} ${batch25CatalogAccessLimit} Visual inspection was not observed.`,
  siplusPm7Aa0:
    `Parsed Siemens ST 70 2023, printed p. 3/177, identifies the SIPLUS PM 1207 power supply in the separate -7AA0 article-number column. ${batch25CatalogReference} ${batch25CatalogAccessLimit} Visual inspection was not observed.`,
  g2Pm4Sb00:
    `Parsed Siemens G2 PM 1207 equipment manual A5E53972465-1-76, printed p. 4, identifies the exact power-module order in the first ordering table. Visual inspection was reported for this row during readiness. ${batch25G2PmReference}`,
  g2Pm4Sc00:
    `Parsed Siemens G2 PM 1207 equipment manual A5E53972465-1-76, printed p. 4, identifies the exact power-module order in the second ordering table. Visual inspection was reported for this row during readiness. The pm-1207-ex canonical variant is binding metadata only. ${batch25G2PmReference}`,
  g2Cpu1Ag50:
    "Parsed exact-order Siemens datasheet, printed p. 1, identifies this order as a compact CPU. Visual inspection was not observed. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7212-1AG50-0XB0",
  g2Cpu1Bg50:
    "Parsed exact-order Siemens datasheet, printed p. 1, identifies this order as a compact CPU. Visual inspection was not observed. https://apim.industry.siemens.cloud/ted/datasheet?caller=PDPS&format=PDF&language=en&mlfbs=6ES72121BG500XB0",
  g2Cpu1Hg50:
    "Parsed exact-order Siemens datasheet, printed p. 1, identifies this order as a compact CPU. Visual inspection was not observed. https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=pdf&language=en&mlfbs=6ES7212-1HG50-0XB0",
} as const;

function createBatch25Approvals(
  partNumber: string,
  reviewedContentHash: string,
  technicalEvidence: string
) {
  const reviewReference =
    `for ${partNumber} in the supplied Batch 25 approval request, citing draft commit d499bed2b712f91d77bdf9a8cefc9a808e50b4d9. The UTC timestamp records entry of this approval in the registry. Registry approvals are separate from GitHub reviews.`;

  return {
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-27T07:54:26.515Z",
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact Persian wording, punctuation, NFC normalization, and MLFB segmentation in the identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-27T07:54:26.764Z",
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} ${technicalEvidence} Indexed results were used for discovery. Several alternate catalog or datasheet requests were inaccessible or returned JavaScript-only shells during readiness.`,
      note: "Approved exact order identity and product type only.",
    },
  } as const;
}

const batch26Position205Copy = [
  { kind: "technical", value: "6ES7214-1AH50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch26Position206Copy = [
  { kind: "technical", value: "6ES7214-1BH50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch26Position207Copy = [
  { kind: "technical", value: "6ES7214-1HH50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch26Position208Copy = [
  { kind: "technical", value: "6ES7212-1AF50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch26Position209Copy = [
  { kind: "technical", value: "6ES7212-1HF50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch26Position210Copy = [
  { kind: "technical", value: "6ES7214-1AF50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch26Position211Copy = [
  { kind: "technical", value: "6ES7214-1HF50-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch26Position213Copy = [
  { kind: "technical", value: "6ES7211-1HE40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch26Position214Copy = [
  { kind: "technical", value: "6ES7211-1BE40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch26Position216Copy = [
  { kind: "technical", value: "6ES7212-1HE40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch26TechnicalEvidence = {
  position205: {
    evidence: "Parsed page 1 of the exact-order Siemens datasheet identifies the compact CPU 1214C DC/DC/DC. Visual inspection was reported during readiness. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1AH50-0XB0",
    visualInspectionReported: true,
    failSafe: false,
  },
  position206: {
    evidence: "Parsed page 1 of the Siemens-authored datasheet mirrored by DigiKey identifies the compact CPU 1214C AC/DC/RLY. https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/7134/6ES72141BH500XB0datasheeten.pdf Separately, the parsed official Siemens S7-1200 G2 V20 ordering information, Table 1, lists the CPU 1214C AC/DC/RLY row for this order. https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/ordering-information/cpus The direct Siemens datasheet request was inaccessible to the reader. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1BH50-0XB0",
    visualInspectionReported: false,
    failSafe: false,
  },
  position207: {
    evidence: "Parsed page 1 of the exact-order Siemens datasheet identifies the compact CPU 1214C DC/DC/RLY. Visual inspection was reported during readiness. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1HH50-0XB0",
    visualInspectionReported: true,
    failSafe: false,
  },
  position208: {
    evidence: "Parsed official Siemens S7-1200 G2 V20 ordering information, Table 2 (Fail-safe CPUs), lists the exact CPU 1212FC DC/DC/DC row for 6ES7212-1AF50-0XB0. https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/ordering-information/cpus",
    visualInspectionReported: false,
    failSafe: true,
  },
  position209: {
    evidence: "Parsed official Siemens S7-1200 G2 V20 ordering information, Table 2 (Fail-safe CPUs), lists the exact CPU 1212FC DC/DC/RLY row for 6ES7212-1HF50-0XB0. https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/ordering-information/cpus",
    visualInspectionReported: false,
    failSafe: true,
  },
  position210: {
    evidence: "Parsed official Siemens S7-1200 G2 V20 ordering information, Table 2 (Fail-safe CPUs), lists the exact CPU 1214FC DC/DC/DC row for 6ES7214-1AF50-0XB0. https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/ordering-information/cpus",
    visualInspectionReported: false,
    failSafe: true,
  },
  position211: {
    evidence: "Parsed official Siemens S7-1200 G2 V20 ordering information, Table 2 (Fail-safe CPUs), lists the exact CPU 1214FC DC/DC/RLY row for 6ES7214-1HF50-0XB0. https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/ordering-information/cpus",
    visualInspectionReported: false,
    failSafe: true,
  },
  position213: {
    evidence: "Parsed official Siemens S7-1200 V20 CPU module ordering information, Table 1, lists the CPU 1211C DC/DC/Relay row for this compact CPU order. https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/cpu-modules Direct Siemens datasheet requests were inaccessible to the reader. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7211-1HE40-0XB0",
    visualInspectionReported: false,
    failSafe: false,
  },
  position214: {
    evidence: "Parsed official Siemens S7-1200 V20 CPU module ordering information, Table 1, lists the CPU 1211C AC/DC/Relay row for this compact CPU order. https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/cpu-modules Direct Siemens datasheet requests were inaccessible to the reader. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7211-1BE40-0XB0",
    visualInspectionReported: false,
    failSafe: false,
  },
  position216: {
    evidence: "Parsed official Siemens S7-1200 V20 CPU module ordering information, Table 1, lists the CPU 1212C DC/DC/Relay row for this compact CPU order. https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/cpu-modules Direct Siemens datasheet requests were inaccessible to the reader. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7212-1HE40-0XB0",
    visualInspectionReported: false,
    failSafe: false,
  },
} as const;

function createBatch26Approvals(
  partNumber: string,
  reviewedContentHash: string,
  technicalEvidence: (typeof batch26TechnicalEvidence)[keyof typeof batch26TechnicalEvidence]
) {
  const reviewReference =
    `for ${partNumber} in the supplied Batch 26 approval review, citing draft commit 4d9ef9d33249f9ea431e3ace193e68b9054af0bf. The UTC timestamp records entry of this approval in the registry. Registry approvals are separate from GitHub reviews.`;
  const visualInspection = technicalEvidence.visualInspectionReported
    ? ""
    : " Visual inspection was not reported.";

  return {
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-27T12:54:53.814Z",
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact Persian wording, punctuation, NFC normalization, and MLFB segmentation in the identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-27T12:54:53.827Z",
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} ${technicalEvidence.evidence}${visualInspection} Indexed results were used for discovery only.`,
      note: technicalEvidence.failSafe
        ? "Approved exact order identity and CPU type only. The fail-safe label carries no safety rating, certification, or application suitability claim."
        : "Approved exact order identity and CPU type only.",
    },
  } as const;
}

const batch27Position217Copy = [
  { kind: "technical", value: "6ES7212-1BE40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch27Position219Copy = [
  { kind: "technical", value: "6ES7214-1HG40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch27Position220Copy = [
  { kind: "technical", value: "6ES7214-1BG40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch27Position222Copy = [
  { kind: "technical", value: "6ES7215-1HG40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch27Position223Copy = [
  { kind: "technical", value: "6ES7215-1BG40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی کامپکت" },
] as const satisfies ProductCopyParagraph;

const batch27Position225Copy = [
  { kind: "technical", value: "6ES7212-1AF40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch27Position226Copy = [
  { kind: "technical", value: "6ES7212-1HF40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch27Position227Copy = [
  { kind: "technical", value: "6ES7214-1AF40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch27Position228Copy = [
  { kind: "technical", value: "6ES7214-1HF40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch27Position229Copy = [
  { kind: "technical", value: "6ES7215-1AF40-0XB0" },
  { kind: "text", value: "، واحد پردازش مرکزی ایمن در برابر خطا" },
] as const satisfies ProductCopyParagraph;

const batch27St70Reference =
  "https://cache.industry.siemens.com/dl/files/167/109744167/att_1289050/v1/simatic-st70-complete-english-2024.pdf";
const batch27ClassicCpuReference =
  "https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/cpu-modules";
const batch27FailSafeCpuReference =
  "https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/fail-safe-cpus-and-signal-modules";
const batch27DetailAccessLimit =
  "The exact Siemens SiePortal detail page returned a JavaScript-only shell.";
const batch27DatasheetAndDetailAccessLimit =
  `The direct exact Siemens datasheet request was inaccessible to the reader. ${batch27DetailAccessLimit}`;

const batch27TechnicalEvidence = {
  position217: {
    parsed: `Parsed Siemens ST 70 2024, printed p. 3/9, identifies this exact order as a compact CPU 1212C. ${batch27St70Reference} Parsed classic V20 CPU modules, Table 1, corroborates the exact 6ES7212-1BE40-0XB0 order row. ${batch27ClassicCpuReference}`,
    variantId: "compact",
    accessLimit: batch27DatasheetAndDetailAccessLimit,
  },
  position219: {
    parsed: `Parsed Siemens ST 70 2024, printed p. 3/14, identifies this exact order as a compact CPU 1214C. ${batch27St70Reference} Parsed classic V20 CPU modules, Table 1, corroborates the exact 6ES7214-1HG40-0XB0 order row. ${batch27ClassicCpuReference} Parsed page 1 of the exact Siemens datasheet identifies this order as a compact CPU. https://apim.industry.siemens.cloud/ted/datasheet?caller=SiePortal&format=PDF&language=en&mlfbs=6ES7214-1HG40-0XB0`,
    variantId: "compact",
    accessLimit: batch27DetailAccessLimit,
  },
  position220: {
    parsed: `Parsed Siemens ST 70 2024, printed p. 3/14, identifies this exact order as a compact CPU 1214C. ${batch27St70Reference} Parsed classic V20 CPU modules, Table 1, corroborates the exact 6ES7214-1BG40-0XB0 order row. ${batch27ClassicCpuReference}`,
    variantId: "compact",
    accessLimit: batch27DatasheetAndDetailAccessLimit,
  },
  position222: {
    parsed: `Parsed Siemens ST 70 2024, printed p. 3/19, identifies this exact order as a compact CPU 1215C. ${batch27St70Reference} Parsed classic V20 CPU modules, Table 1, corroborates the exact 6ES7215-1HG40-0XB0 order row. ${batch27ClassicCpuReference}`,
    variantId: "compact",
    accessLimit: batch27DatasheetAndDetailAccessLimit,
  },
  position223: {
    parsed: `Parsed Siemens ST 70 2024, printed p. 3/19, identifies this exact order as a compact CPU 1215C. ${batch27St70Reference} Parsed classic V20 CPU modules, Table 1, corroborates the exact 6ES7215-1BG40-0XB0 order row. ${batch27ClassicCpuReference}`,
    variantId: "compact",
    accessLimit: batch27DatasheetAndDetailAccessLimit,
  },
  position225: {
    parsed: `Parsed classic V20 Fail-safe CPUs, Table 1, identifies the exact 6ES7212-1AF40-0XB0 order row as CPU 1212FC in the fail-safe CPU group. ${batch27FailSafeCpuReference}`,
    variantId: "fail-safe",
  },
  position226: {
    parsed: `Parsed classic V20 Fail-safe CPUs, Table 1, identifies the exact 6ES7212-1HF40-0XB0 order row as CPU 1212FC in the fail-safe CPU group. ${batch27FailSafeCpuReference}`,
    variantId: "fail-safe",
  },
  position227: {
    parsed: `Parsed classic V20 Fail-safe CPUs, Table 1, identifies the exact 6ES7214-1AF40-0XB0 order row as CPU 1214FC in the fail-safe CPU group. ${batch27FailSafeCpuReference}`,
    variantId: "fail-safe",
  },
  position228: {
    parsed: `Parsed classic V20 Fail-safe CPUs, Table 1, identifies the exact 6ES7214-1HF40-0XB0 order row as CPU 1214FC in the fail-safe CPU group. ${batch27FailSafeCpuReference}`,
    variantId: "fail-safe",
  },
  position229: {
    parsed: `Parsed classic V20 Fail-safe CPUs, Table 1, identifies the exact 6ES7215-1AF40-0XB0 order row as CPU 1215FC in the fail-safe CPU group. ${batch27FailSafeCpuReference}`,
    variantId: "fail-safe",
  },
} as const;

function createBatch27Approvals(
  partNumber: string,
  reviewedContentHash: string,
  technicalEvidence: {
    parsed: string;
    variantId: "compact" | "fail-safe";
    accessLimit?: string;
  }
) {
  const reviewReference =
    `for ${partNumber} in the supplied Batch 27 approval review, citing draft commit 419b31ed93f1d7f91c9f0b9bdeebe87f6f95cedd. The UTC timestamp records entry of this approval in the registry. Registry approvals are separate from GitHub reviews.`;
  const accessLimit = technicalEvidence.accessLimit
    ? ` ${technicalEvidence.accessLimit}`
    : "";

  return {
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-27T14:39:19.074Z",
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact Persian wording, punctuation, NFC normalization, and MLFB segmentation in the identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-27T14:39:19.088Z",
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} ${technicalEvidence.parsed} Indexed search snippets were used for discovery only.${accessLimit} No visual inspection was performed.`,
      note: technicalEvidence.variantId === "fail-safe"
        ? "Approved exact order identity and CPU type only. The fail-safe label carries no safety rating, certification, or application suitability claim."
        : "Approved exact order identity and CPU type only.",
    },
  } as const;
}

const batch28TechnicalEvidence = {
  classic1215fc: { source: "Classic V20 Fail-safe CPUs, Table 1", cpuType: "CPU 1215FC" },
  siplus1214fc: { source: "ST 70 2024, p. 3/56", cpuType: "SIPLUS CPU 1214 FC" },
  siplus1215fc: { source: "ST 70 2024, p. 3/56", cpuType: "SIPLUS CPU 1215 FC" },
  siplus1212cPage28: { source: "ST 70 2024, p. 3/28", cpuType: "SIPLUS CPU 1212C" },
  siplus1212cPage29: { source: "ST 70 2024, p. 3/29", cpuType: "SIPLUS CPU 1212C" },
  siplus1214cPage33: { source: "ST 70 2024, p. 3/33", cpuType: "SIPLUS CPU 1214C" },
  siplus1214cPage34: { source: "ST 70 2024, p. 3/34", cpuType: "SIPLUS CPU 1214C" },
  siplus1215cPage40: { source: "ST 70 2024, p. 3/40", cpuType: "SIPLUS CPU 1215C" },
} as const;

const batch28ApprovalsRecordedAt = "2026-11-28T19:46:09.708Z";

function createBatch28ApprovedDraft(
  productId: string,
  partNumber: string,
  variantId: "fail-safe" | "compact",
  reviewedContentHash: string,
  evidence: { source: string; cpuType: string }
) {
  const typeLabel =
    variantId === "fail-safe"
      ? "واحد پردازش مرکزی ایمن در برابر خطا"
      : "واحد پردازش مرکزی کامپکت";
  const copy = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${typeLabel}` },
  ] as const satisfies ProductCopyParagraph;

  const reviewReference =
    `for ${partNumber} in the supplied Batch 28 approval review, citing draft commit 9d0767a1090181746fa4a40c5c39efe13c50565e. The UTC timestamp records entry of this approval in the registry. Registry approvals are separate from GitHub reviews.`;
  const exactOrderEvidence =
    `Parsed ${evidence.source} exact order ${partNumber}: ${evidence.cpuType}.`;
  const evidenceAccess = evidence === batch28TechnicalEvidence.classic1215fc
    ? "Parsed Siemens Classic V20 HTML ordering table. https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/fail-safe-cpus-and-signal-modules"
    : "Parsed catalog ordering rows supplied the evidence. Search indexing located the sections. The direct Siemens PDF returned HTTP 403, the older Siemens cache URL returned HTTP 404, and the English edition mirror transfer timed out during rendering. https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2024.pdf https://dev.lp-form.com/alfa-tech/wp-content/uploads/2025/02/Siemens-catalogue-complete-english-2024.pdf";

  return {
    productId,
    shortDescription: copy,
    description: [copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch28ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact Persian wording, punctuation, NFC normalization, and MLFB segmentation in the identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch28ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} ${exactOrderEvidence} ${evidenceAccess} Visual inspection was unavailable.`,
      note: "Approved exact order identity and CPU type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

const batch29TypeLabels = {
  compact: "واحد پردازش مرکزی کامپکت",
  moduleDigitalOutput: "ماژول سیگنال خروجی دیجیتال",
  moduleDigitalIo: "ماژول سیگنال ورودی و خروجی دیجیتال",
  moduleAnalogInput: "ماژول سیگنال ورودی آنالوگ",
  moduleAnalogOutput: "ماژول سیگنال خروجی آنالوگ",
  moduleAnalogIo: "ماژول سیگنال ورودی و خروجی آنالوگ",
  boardDigitalInput: "برد سیگنال ورودی دیجیتال",
  boardDigitalOutput: "برد سیگنال خروجی دیجیتال",
  boardDigitalIo: "برد سیگنال ورودی و خروجی دیجیتال",
  boardAnalogInput: "برد سیگنال ورودی آنالوگ",
  boardAnalogOutput: "برد سیگنال خروجی آنالوگ",
  boardAnalogIo: "برد سیگنال ورودی و خروجی آنالوگ",
} as const;

const batch29ReviewedDraftCommit = "bc8c599f12871d98e10808e27fc01a4247f5ec4e";
const batch29ApprovalsRecordedAt = "2026-11-30T18:01:18.113Z";

const batch29EvidenceAccess = {
  st70: "Search indexing located the catalog sections. The direct ST 70 PDF returned HTTP 403 during readiness.",
  ic12: "Direct SiePortal reads for the two 6AG2 orders exposed only page shells during readiness.",
  g2: "The G2 PDF screenshot requests returned HTTP 404 during readiness.",
} as const;

const batch29TechnicalEvidence = {
  st1215: [
    "ST 70 2024, p. 3/41, SIPLUS CPU 1215C ordering data",
    batch29EvidenceAccess.st70,
  ],
  st1217: [
    "ST 70 2024, p. 3/47, SIPLUS CPU 1217C ordering data",
    batch29EvidenceAccess.st70,
  ],
  ic1212: [
    "IC 12 2023, p. 6/5, SIPLUS CPU 1212C ordering data",
    batch29EvidenceAccess.ic12,
  ],
  ic1214: [
    "IC 12 2023, p. 6/9, SIPLUS CPU 1214C ordering data",
    batch29EvidenceAccess.ic12,
  ],
  modules: [
    "G2 V4.1 §B.2, p. 498 and Siemens HTML Signal modules Table 1",
    batch29EvidenceAccess.g2,
  ],
  boards: [
    "G2 V4.1 §B.3, p. 499 and Siemens HTML Signal boards Table 1",
    batch29EvidenceAccess.g2,
  ],
} as const;

function createBatch29ApprovedDraft(
  productId: string,
  partNumber: string,
  typeLabel: string,
  reviewedContentHash: string,
  evidence: keyof typeof batch29TechnicalEvidence,
  orderingRows?: readonly [pdf: number, html: number]
) {
  const copy = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${typeLabel}` },
  ] as const satisfies ProductCopyParagraph;

  const reviewReference = `for ${partNumber} in the supplied Batch 29 review, citing draft commit ${batch29ReviewedDraftCommit}. The UTC timestamp records registry entry. Registry approvals are separate from GitHub reviews.`;
  const [source, access] = batch29TechnicalEvidence[evidence];
  const rowReference = orderingRows
    ? ` PDF data row ${orderingRows[0]}, HTML Table 1 data row ${orderingRows[1]}.`
    : "";

  return {
    productId,
    shortDescription: copy,
    description: [copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch29ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact NFC Persian label and punctuation, verbatim MLFB and type-label segments, and identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch29ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} Parsed ${source}. Exact order ${partNumber}.${rowReference} ${access} Visual inspection was NOT OBSERVED.`,
      note: "Approved exact order identity and supported product type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

const batch30TypeLabels = {
  digitalInput: "ماژول سیگنال ورودی دیجیتال",
  digitalOutput: "ماژول سیگنال خروجی دیجیتال",
  digitalIo: "ماژول سیگنال ورودی و خروجی دیجیتال",
  failSafeInput: "ماژول سیگنال ورودی دیجیتال ایمن در برابر خطا",
  failSafeOutput: "ماژول سیگنال خروجی دیجیتال ایمن در برابر خطا",
  analogInput: "ماژول سیگنال ورودی آنالوگ",
  analogOutput: "ماژول سیگنال خروجی آنالوگ",
  analogIo: "ماژول سیگنال ورودی و خروجی آنالوگ",
} as const;

const batch30ReviewedDraftCommit = "eb56299a58805f2316a85bf9e68245a48b9e8f70";
const batch30ApprovalsRecordedAt = "2026-12-01T17:17:45.477Z";

const batch30TechnicalTables = {
  A: "Classic S7-1200 V20 Signal modules, Table 1",
  B: "Classic S7-1200 V20 Fail-safe signal modules, Table 1",
} as const;

function createBatch30ApprovedDraft(
  productId: string,
  partNumber: string,
  typeLabel: string,
  reviewedContentHash: string,
  evidence: readonly [table: "A" | "B", dataRow: number] | readonly ["C"]
) {
  const copy = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${typeLabel}` },
  ] as const satisfies ProductCopyParagraph;

  const reviewReference = `for ${partNumber} in the supplied Batch 30 review, citing draft commit ${batch30ReviewedDraftCommit}. The UTC timestamp records registry entry. Registry approvals are separate from GitHub reviews.`;
  const [source, dataRow] = evidence;
  const orderEvidence =
    source === "C"
      ? "Parsed PDF Siemens Product Information A5E31295273-AA, p. 1, Old order number column, printed as 6ES7 234-4HE30-0XB0. Parsed HTML Classic S7-1200 V20 S7-1200 SMs V3.0 and earlier, Table 2, data row 14 corroborates the exact old order. The PDF screenshot request returned HTTP 403. Visual inspection was NOT OBSERVED."
      : `Parsed HTML ${batch30TechnicalTables[source]}, data row ${dataRow}.`;

  return {
    productId,
    shortDescription: copy,
    description: [copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch30ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact NFC Persian wording and punctuation, verbatim technical MLFB and two-segment structure, and identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch30ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} Exact order ${partNumber}. ${orderEvidence}`,
      note:
        source === "B"
          ? "Approved exact order identity and supported product type only. The fail-safe label carries no rating, certification, or suitability claim."
          : "Approved exact order identity and supported product type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

const batch31TypeLabels = {
  moduleAnalogIo: "ماژول سیگنال ورودی و خروجی آنالوگ",
  moduleDigitalInput: "ماژول سیگنال ورودی دیجیتال",
  moduleDigitalOutput: "ماژول سیگنال خروجی دیجیتال",
  moduleDigitalIo: "ماژول سیگنال ورودی و خروجی دیجیتال",
  boardDigitalInput: "برد سیگنال ورودی دیجیتال",
  boardDigitalOutput: "برد سیگنال خروجی دیجیتال",
  boardDigitalIo: "برد سیگنال ورودی و خروجی دیجیتال",
  boardAnalogInput: "برد سیگنال ورودی آنالوگ",
  boardAnalogOutput: "برد سیگنال خروجی آنالوگ",
} as const;

const batch31ReviewedDraftCommit = "d45505605bcea58ad044715724305a9ac6f99d94";
const batch31ApprovalsRecordedAt = "2026-12-01T18:38:08.483Z";

function createBatch31ApprovedDraft(
  productId: string,
  partNumber: string,
  typeLabel: string,
  reviewedContentHash: string,
  evidence: readonly [source: "classicV20" | "st70", locator: string, dataRow: number]
) {
  const copy = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${typeLabel}` },
  ] as const satisfies ProductCopyParagraph;

  const reviewReference = `for ${partNumber} in the supplied Batch 31 review, citing draft commit ${batch31ReviewedDraftCommit}. The UTC timestamp records registry entry. Registry approvals are separate from GitHub reviews.`;
  const [source, locator, dataRow] = evidence;
  const orderEvidence =
    source === "classicV20"
      ? `Parsed HTML ${locator}, data row ${dataRow}.`
      : `Parsed ordering row from the indexed PDF, ${locator}, data row ${dataRow}. The direct ST 70 2025 HEAD request returned HTTP 403. The 2024 mirror returned HTTP 404.`;
  const corroboration =
    locator === "V20 Table 1"
      ? " Parsed HTML corroborates the exact order in SM 1234 specifications Table 1, Article number."
      : "";

  return {
    productId,
    shortDescription: copy,
    description: [copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch31ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval ${reviewReference}`,
      note: "Approved the exact NFC Persian wording and punctuation, verbatim technical MLFB and two-segment structure, and identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch31ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval ${reviewReference} Exact order ${partNumber}. ${orderEvidence}${corroboration} Visual inspection was NOT OBSERVED.`,
      note: "Approved exact order identity and supported product type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

const batch32TypeLabels = {
  boardDigitalInput: "برد سیگنال ورودی دیجیتال",
  boardDigitalOutput: "برد سیگنال خروجی دیجیتال",
  boardDigitalIo: "برد سیگنال ورودی و خروجی دیجیتال",
  boardAnalogInput: "برد سیگنال ورودی آنالوگ",
  boardAnalogOutput: "برد سیگنال خروجی آنالوگ",
  communicationModule: "ماژول ارتباطی",
} as const;

const batch32DraftPatchSha256 = "ae8c10ed5d09da6b7411931d2a0ca62de534ba2ec54c141012a9a26a171b2e1d";
const batch32ApprovalsRecordedAt = "2026-12-03T15:10:07.348Z";
const batch32PdfSources = {
  st70: "https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf",
  ic12: "https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf",
} as const;
const batch32V20CommunicationUrl =
  "https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/communication";

function createBatch32ApprovedDraft(
  productId: string,
  partNumber: string,
  typeLabel: string,
  reviewedContentHash: string,
  evidence: readonly [
    source: keyof typeof batch32PdfSources,
    pdfPage: number,
    locator: string,
    v20Row?: number,
  ]
) {
  const copy = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${typeLabel}` },
  ] as const satisfies ProductCopyParagraph;

  const [source, pdfPage, locator, v20Row] = evidence;
  const corroboration = v20Row === undefined
    ? ""
    : ` Parsed HTML corroboration: ${batch32V20CommunicationUrl}, Table 1, data row ${v20Row}.`;

  return {
    productId,
    shortDescription: copy,
    description: [copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch32ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval for ${partNumber}; authorized Batch 32 draft patch SHA-256 ${batch32DraftPatchSha256}. UTC timestamp records registry entry; integration review is separate.`,
      note: "Approved the exact NFC Persian type label, punctuation, and identical short and single-paragraph long descriptions with the verbatim MLFB as a technical segment.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: batch32ApprovalsRecordedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval for ${partNumber}; authorized Batch 32 draft patch SHA-256 ${batch32DraftPatchSha256}. Phase 3 exact order: ${batch32PdfSources[source]}#page=${pdfPage} (${locator}; direct PDF, parsed and visually inspected).${corroboration}`,
      note: "Approved exact order identity and supported product type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

const batch33ReviewedPatch = "d24b0eb365e967991e9750005ecaaa836197306aaeb99cf7b00981b2cf7a6f4b";
const batch33RecordedAt = "2026-12-04T07:37:23.547Z";

function createBatch33ApprovedDraft(
  productId: string,
  partNumber: string,
  reviewedContentHash: string,
  pdfPage: number,
  printedPage: string,
  row: string
) {
  const decisionRef = `SIE-WEB-13C-001: owner relayed Master PASS for ${partNumber}; reviewed draft patch SHA-256 ${batch33ReviewedPatch}.`;
  const approval = {
    decision: "approved",
    reviewerId: "Siemiran",
    reviewedAt: batch33RecordedAt,
    reviewedContentHash,
  } as const;
  const copy = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: "، ماژول ارتباطی" },
  ] as const satisfies ProductCopyParagraph;

  return {
    productId,
    shortDescription: copy,
    description: [copy],
    provenance: "ai-assisted",
    linguisticReview: {
      ...approval,
      evidenceRef: `Linguistic approval. ${decisionRef}`,
      note: "Approved the exact Persian type label, punctuation, and identical short and single-paragraph long copy.",
    },
    technicalReview: {
      ...approval,
      evidenceRef: `Technical approval. ${decisionRef} Siemens IC 12 (2023), ${batch32PdfSources.ic12}#page=${pdfPage}, printed ${printedPage}, Selection and ordering data, ${row} exact order row.`,
      note: "Exact order identity and type only. Phase 13A: Dot extracted the PDF text and visually inspected the row.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

const batch34TypeLabels = {
  module: "ماژول ارتباطی",
  processor: "پردازندهٔ ارتباطی",
  board: "برد ارتباطی",
} as const;

function createBatch34ApprovedDraft(
  productId: string,
  partNumber: string,
  type: keyof typeof batch34TypeLabels,
  reviewedContentHash: string,
  pdfLocator: string
) {
  const decisionRef =
    "Independent Batch 34 review (linguistic PASS and technical PASS): https://chatgpt.com/c/6abe2013-98f8-83eb-9b17-c56265dd2d7a?messageId=d824babe-649e-5bc9-8a6c-4013b59d3597. " +
    "Reviewed draft patch SHA-256 9cefcb3e6310500353fbc1bdbc12d84e9a439e5394d88948fe89ee1623df3f87.";
  const approval = {
    decision: "approved",
    reviewerId: "Siemiran",
    reviewedAt: "2026-12-04T14:07:02.153Z",
    reviewedContentHash,
  } as const;
  const copy = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${batch34TypeLabels[type]}` },
  ] as const satisfies ProductCopyParagraph;

  return {
    productId,
    shortDescription: copy,
    description: [copy],
    provenance: "ai-assisted",
    linguisticReview: {
      ...approval,
      evidenceRef: `Linguistic approval. ${decisionRef}`,
      note: "Approved the exact Persian type label, punctuation, and identical short and single-paragraph long copy.",
    },
    technicalReview: {
      ...approval,
      evidenceRef: `Technical approval. ${decisionRef} Visually verified Siemens PDF locator: ${pdfLocator}.`,
      note: "Exact order identity and type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

function createBatch36ApprovedDraft(
  productId: PersianProductCopyOverlay["productId"],
  partNumber: string,
  typeLabel: string,
  reviewedContentHash: string,
  evidenceLocator: string
) {
  const paragraph = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${typeLabel}` },
  ] as const satisfies ProductCopyParagraph;

  return {
    productId,
    shortDescription: paragraph,
    description: [paragraph],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T21:14:13Z",
      reviewedContentHash,
      evidenceRef: "Independent linguistic approval. Independent Batch 36 review of exact draft patch SHA-256 c54cd5a85bab49ecf76785894a86ac3bf930ebec61cfeb61903c9a34a8c47bf5.",
      note: "Exact Persian type label, punctuation, and identical typed short and long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T21:14:13Z",
      reviewedContentHash,
      evidenceRef: `Independent technical approval. Independent Batch 36 review of exact draft patch SHA-256 c54cd5a85bab49ecf76785894a86ac3bf930ebec61cfeb61903c9a34a8c47bf5. ${evidenceLocator}`,
      note: "Exact order identity and product type only. Direct official HTML or parsed PDF evidence. No visual inspection.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

export const persianProductCopyDraftRegistry = [
  {
    productId: "siemens-s7-1200-cpu-211-1ae40",
    shortDescription: cpu1211Copy,
    description: [cpu1211Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:26:31Z",
      reviewedContentHash:
        "sha256:9f4eb09fec28f71baef3c0ed074486afec042c0a20d779da51fc4a90d518e8f3",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7211-1AE40-0XB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:27:19Z",
      reviewedContentHash:
        "sha256:9f4eb09fec28f71baef3c0ed074486afec042c0a20d779da51fc4a90d518e8f3",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7211-1AE40-0XB0",
      note: "Verified Product identity, MLFB, lifecycle, I/O quantities, electrical ranges, interfaces, port counts, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-1200-cpu-212-1ae40",
    shortDescription: cpu1212Copy,
    description: [cpu1212Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:26:31Z",
      reviewedContentHash:
        "sha256:467e4c69ff60f302f22acc31bdb3521dfb9335d5171cc5131ba3514f5f6c11fb",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7212-1AE40-0XB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:27:19Z",
      reviewedContentHash:
        "sha256:467e4c69ff60f302f22acc31bdb3521dfb9335d5171cc5131ba3514f5f6c11fb",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7212-1AE40-0XB0",
      note: "Verified Product identity, MLFB, lifecycle, I/O quantities, electrical ranges, interfaces, port counts, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-1200-cpu-214-1ag40",
    shortDescription: cpu1214Copy,
    description: [cpu1214Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:26:31Z",
      reviewedContentHash:
        "sha256:5175b7456d490551af2627bc05aaa26c752555e565205a50fa29751b43b8e3ac",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7214-1AG40-0XB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:27:19Z",
      reviewedContentHash:
        "sha256:5175b7456d490551af2627bc05aaa26c752555e565205a50fa29751b43b8e3ac",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7214-1AG40-0XB0",
      note: "Verified Product identity, MLFB, lifecycle, I/O quantities, electrical ranges, interfaces, port counts, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-1200-cpu-215-1ag40",
    shortDescription: cpu1215Copy,
    description: [cpu1215Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:26:31Z",
      reviewedContentHash:
        "sha256:fa672b497d742bcc06e87ecb71b1128ad92c7771e968e0889c0954fb88ebe305",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7215-1AG40-0XB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:27:19Z",
      reviewedContentHash:
        "sha256:fa672b497d742bcc06e87ecb71b1128ad92c7771e968e0889c0954fb88ebe305",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7215-1AG40-0XB0",
      note: "Verified Product identity, MLFB, lifecycle, I/O quantities, electrical ranges, interfaces, port counts, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-1200-cpu-217-1ag40",
    shortDescription: cpu1217Copy,
    description: [cpu1217Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:26:31Z",
      reviewedContentHash:
        "sha256:8d231e613502f35684728b238068d1e59aa1f67d17048dc7914a2469c38197c3",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7217-1AG40-0XB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-21T19:27:19Z",
      reviewedContentHash:
        "sha256:8d231e613502f35684728b238068d1e59aa1f67d17048dc7914a2469c38197c3",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7217-1AG40-0XB0",
      note: "Verified Product identity, MLFB, lifecycle, I/O quantities, electrical ranges, interfaces, port counts, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-300-cpu-315f-2dp-6es7315-6ff04-0ab0",
    shortDescription: cpu315f2DpCopy,
    description: [cpu315f2DpCopy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:39Z",
      reviewedContentHash:
        "sha256:8fc714b37de5c59d78c557945706fe0fb66202ff1782e81cdbfc4c3edbc598d8",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7315-6FF04-0AB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:41Z",
      reviewedContentHash:
        "sha256:8fc714b37de5c59d78c557945706fe0fb66202ff1782e81cdbfc4c3edbc598d8",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7315-6FF04-0AB0",
      note: "Verified Product identity, MLFB, fail-safe CPU classification, work memory, interfaces, interface roles, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-300-cpu-315f-2pn-dp-6es7315-2fj14-0ab0",
    shortDescription: cpu315f2PnDpCopy,
    description: [cpu315f2PnDpCopy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:39Z",
      reviewedContentHash:
        "sha256:bc4e92906d0c8382cf2e79fdd5d4a8da363afef86660b3662500776670b07c6b",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/br/Catalog/Product?SiepCountryCode=BR&mlfb=6ES7315-2FJ14-0AB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:41Z",
      reviewedContentHash:
        "sha256:bc4e92906d0c8382cf2e79fdd5d4a8da363afef86660b3662500776670b07c6b",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/br/Catalog/Product?SiepCountryCode=BR&mlfb=6ES7315-2FJ14-0AB0",
      note: "Verified Product identity, MLFB, fail-safe CPU classification, work memory, interfaces, interface roles, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-300-cpu-317f-2dp-6es7317-6ff04-0ab0",
    shortDescription: cpu317f2DpCopy,
    description: [cpu317f2DpCopy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:39Z",
      reviewedContentHash:
        "sha256:669054b0662ee5211d27868ca430e6b1ad7b55756c6b3e4c05c98b678dd26372",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7317-6FF04-0AB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:41Z",
      reviewedContentHash:
        "sha256:669054b0662ee5211d27868ca430e6b1ad7b55756c6b3e4c05c98b678dd26372",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7317-6FF04-0AB0",
      note: "Verified Product identity, MLFB, fail-safe CPU classification, work memory, interfaces, interface roles, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-300-cpu-317f-2pn-dp-6es7317-2fk14-0ab0",
    shortDescription: cpu317f2PnDpCopy,
    description: [cpu317f2PnDpCopy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:39Z",
      reviewedContentHash:
        "sha256:db77d0008754e81a0761dc55249b647a0d89b251d78c2d71bbb680ba6bc76300",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7317-2FK14-0AB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:41Z",
      reviewedContentHash:
        "sha256:db77d0008754e81a0761dc55249b647a0d89b251d78c2d71bbb680ba6bc76300",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7317-2FK14-0AB0",
      note: "Verified Product identity, MLFB, fail-safe CPU classification, work memory, interfaces, interface roles, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-300-cpu-319f-3pn-dp-3fl01-0ab0",
    shortDescription: cpu319f3PnDpCopy,
    description: [cpu319f3PnDpCopy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:39Z",
      reviewedContentHash:
        "sha256:b94828a69f8ffc1b03b357451e4d3f03550120f746636c80fd768a1dd41f48cf",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/inosatavtomatica/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7318-3FL01-0AB0",
      note: "Reviewed Persian wording, terminology, grammar, punctuation, spacing, direction, and typed segmentation against the canonical Product copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-23T18:33:41Z",
      reviewedContentHash:
        "sha256:b94828a69f8ffc1b03b357451e4d3f03550120f746636c80fd768a1dd41f48cf",
      evidenceRef:
        "https://mall.industry.siemens.com/mall/en/inosatavtomatica/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7318-3FL01-0AB0",
      note: "Verified Product identity, MLFB, fail-safe CPU classification, work memory, interfaces, interface roles, technical tokens, and canonical Siemens source; approved without content changes.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-24vdc-1bh02-0aa0",
    shortDescription: sm321Di16_24Vdc1Bh02Copy,
    description: [sm321Di16_24Vdc1Bh02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:52Z",
      reviewedContentHash:
        "sha256:1057b0253160356d5add3c8ce7639116fae7c8af48ccdc2630b7d648da29d410",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BH02-0AA0",
      note: "Reviewed Persian grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:53Z",
      reviewedContentHash:
        "sha256:1057b0253160356d5add3c8ce7639116fae7c8af48ccdc2630b7d648da29d410",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BH02-0AA0",
      note: "Verified title against the canonical Product and input count and voltage against indexed exact-product Siemens datasheet content. Direct PDF returned HTTP 403; delay, diagnostics, and interrupts were not reviewed.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-24vdc-1bh10-0aa0",
    shortDescription: sm321Di16_24Vdc1Bh10Copy,
    description: [sm321Di16_24Vdc1Bh10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:52Z",
      reviewedContentHash:
        "sha256:5d64c61a0fb7f9c62e3ee9eda046b1a4337fe751694fe4096378c0b5f714dd07",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BH10-0AA0",
      note: "Reviewed Persian grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:53Z",
      reviewedContentHash:
        "sha256:5d64c61a0fb7f9c62e3ee9eda046b1a4337fe751694fe4096378c0b5f714dd07",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BH10-0AA0",
      note: "Verified title against the canonical Product and input count and voltage against indexed exact-product Siemens datasheet content. Direct PDF returned HTTP 403; delay, diagnostics, and interrupts were not reviewed.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-32-24vdc-1bl00-0aa0",
    shortDescription: sm321Di32_24Vdc1Bl00Copy,
    description: [sm321Di32_24Vdc1Bl00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:52Z",
      reviewedContentHash:
        "sha256:5554a0e19f15bccce5c689fde62b5669189267143a09d41ef3fbc699d4c9430b",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BL00-0AA0",
      note: "Reviewed Persian grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:53Z",
      reviewedContentHash:
        "sha256:5554a0e19f15bccce5c689fde62b5669189267143a09d41ef3fbc699d4c9430b",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BL00-0AA0",
      note: "Verified title against the canonical Product and input count and voltage against indexed exact-product Siemens datasheet content. Direct PDF returned HTTP 403; delay, diagnostics, and interrupts were not reviewed.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-64-24vdc-1bp00-0aa0",
    shortDescription: sm321Di64_24Vdc1Bp00Copy,
    description: [sm321Di64_24Vdc1Bp00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:52Z",
      reviewedContentHash:
        "sha256:f276c29b5ef82e5567ed10c70d07080b54fdd7ae2a0bb48783cb3215638e765b",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BP00-0AA0",
      note: "Reviewed Persian grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:53Z",
      reviewedContentHash:
        "sha256:f276c29b5ef82e5567ed10c70d07080b54fdd7ae2a0bb48783cb3215638e765b",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1BP00-0AA0",
      note: "Verified title against the canonical Product and input count and voltage against indexed exact-product Siemens datasheet content. Direct PDF returned HTTP 403; delay, diagnostics, and interrupts were not reviewed.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-48-125vdc-1ch20-0aa0",
    shortDescription: sm321Di16_48_125Vdc1Ch20Copy,
    description: [sm321Di16_48_125Vdc1Ch20Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:52Z",
      reviewedContentHash:
        "sha256:fd3901cc3a5c3f3ba356b2beaf2d46935fafa4b525b062efca63ff3db62fa754",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1CH20-0AA0",
      note: "Reviewed Persian grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy; approved without content changes.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-24T18:38:53Z",
      reviewedContentHash:
        "sha256:fd3901cc3a5c3f3ba356b2beaf2d46935fafa4b525b062efca63ff3db62fa754",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1CH20-0AA0",
      note: "Verified title against the canonical Product and input count and voltage against indexed exact-product Siemens datasheet content. Direct PDF returned HTTP 403; delay, diagnostics, and interrupts were not reviewed.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-24-48vacdc-1ch00-0aa0",
    shortDescription: sm321Di16_24_48Vacdc1Ch00Copy,
    description: [sm321Di16_24_48Vacdc1Ch00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:43Z",
      reviewedContentHash:
        "sha256:d7877cc55cc166b4cff3e96961b8c05e88a06cc38f1567ffafe558484175d632",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1CH00-0AA0",
      note: "Reviewed concise Persian identity and input-count wording, grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:44Z",
      reviewedContentHash:
        "sha256:d7877cc55cc166b4cff3e96961b8c05e88a06cc38f1567ffafe558484175d632",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1CH00-0AA0",
      note: "Reviewed exact 1CH00 identity, canonical title, and 16 inputs using Siemens-indexed exact-product datasheet text and available Siemens product HTML. Direct PDF access returned HTTP 403 during review. The removed separate voltage sentence and lifecycle were not approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-32-120vac-1el00-0aa0",
    shortDescription: sm321Di32_120Vac1El00Copy,
    description: [sm321Di32_120Vac1El00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:43Z",
      reviewedContentHash:
        "sha256:ac298cff5d66e725944026417f976f0237650bc356ad50cce678f57d0e42a4e5",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1EL00-0AA0",
      note: "Reviewed Persian wording, grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:44Z",
      reviewedContentHash:
        "sha256:ac298cff5d66e725944026417f976f0237650bc356ad50cce678f57d0e42a4e5",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1EL00-0AA0",
      note: "Reviewed exact 1EL00 identity, 32 inputs, and rated 120 V AC using Siemens-indexed exact-product datasheet text and available Siemens product HTML. Direct PDF access returned HTTP 403 during review. No lifecycle or other feature claim was approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-8-120-230vac-1ff01-0aa0",
    shortDescription: sm321Di8_120_230Vac1Ff01Copy,
    description: [sm321Di8_120_230Vac1Ff01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:43Z",
      reviewedContentHash:
        "sha256:42084ab3fc1652eac520c5bbabd0c034f91f3398dceb97525737754190534765",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1FF01-0AA0",
      note: "Reviewed Persian rated-value wording, grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:44Z",
      reviewedContentHash:
        "sha256:42084ab3fc1652eac520c5bbabd0c034f91f3398dceb97525737754190534765",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1FF01-0AA0",
      note: "Reviewed exact 1FF01 identity, 8 inputs, and rated 120/230 V AC using Siemens-indexed exact-product datasheet text and available Siemens product HTML; distinguished 1FF10 by Product ID. Direct PDF access returned HTTP 403 during review. No lifecycle or other feature claim was approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-8-120-230vac-1ff10-0aa0",
    shortDescription: sm321Di8_120_230Vac1Ff10Copy,
    description: [sm321Di8_120_230Vac1Ff10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:43Z",
      reviewedContentHash:
        "sha256:71defd1d6395a23a116bf19da498e4d9f0c40335b1a520e1294177208830f3f9",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1FF10-0AA0",
      note: "Reviewed Persian rated-value wording, grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:44Z",
      reviewedContentHash:
        "sha256:71defd1d6395a23a116bf19da498e4d9f0c40335b1a520e1294177208830f3f9",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1FF10-0AA0",
      note: "Reviewed exact 1FF10 identity, 8 inputs, and rated 120/230 V AC using Siemens-indexed exact-product datasheet text and available Siemens product HTML; distinguished 1FF01 by Product ID. Direct PDF access returned HTTP 403 during review. Current lifecycle remains unknown and was neither claimed nor approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-120-230vac-1fh00-0aa0",
    shortDescription: sm321Di16_120_230Vac1Fh00Copy,
    description: [sm321Di16_120_230Vac1Fh00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:43Z",
      reviewedContentHash:
        "sha256:659f93e6818797378f02e46b89a8561f2722804b28b874a42801a442b1214a74",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1FH00-0AA0",
      note: "Reviewed Persian rated-value wording, grammar, punctuation, spacing, NFC, Persian ی/ک, and typed LTR segments in RTL copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-09-27T19:51:44Z",
      reviewedContentHash:
        "sha256:659f93e6818797378f02e46b89a8561f2722804b28b874a42801a442b1214a74",
      evidenceRef:
        "https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7321-1FH00-0AA0",
      note: "Reviewed exact 1FH00 identity, 16 inputs, and rated 120/230 V AC using Siemens-indexed exact-product datasheet text and available Siemens product HTML. Direct PDF access returned HTTP 403 during review. No lifecycle or other feature claim was approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-24vdc-diagnostics-7bh01-0ab0",
    shortDescription: sm321Di16_24Vdc7Bh01Copy,
    description: [sm321Di16_24Vdc7Bh01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:15Z",
      reviewedContentHash:
        "sha256:317aa317e2a9b3cab8b8f032cb3b307097c6a4452ff51a9ee986361235f95de7",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf",
      note: "Reviewed 6ES7321-7BH01-0AB0 Persian identity and sixteen-input wording, spacing, Persian comma and final period, NFC and Persian yeh/kaf; the complete Latin title and numeric 16 remain separate typed LTR segments.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:26Z",
      reviewedContentHash:
        "sha256:317aa317e2a9b3cab8b8f032cb3b307097c6a4452ff51a9ee986361235f95de7",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf",
      note: "Reviewed exact 6ES7321-7BH01-0AB0: Module Data section 3.11, printed pp73-74. HF operation remains conditional; retaining the title does not approve unconditional HF behavior. Previously reviewed parsed cache-PDF text; visual page verification unavailable. Approves only identity, digital-input type and 16 inputs; the full canonical title is an identifier. No standalone voltage, lifecycle, availability, compatibility, operating-feature or unrelated specification is approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-24-125vdc-7eh00-0ab0",
    shortDescription: sm321Di16_24_125Vdc7Eh00Copy,
    description: [sm321Di16_24_125Vdc7Eh00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:15Z",
      reviewedContentHash:
        "sha256:b2fff655b1ac061b629dc798892a262f4e14cf5bc8bb46cf7afa26b95113eb08",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf",
      note: "Reviewed 6ES7321-7EH00-0AB0 Persian identity and sixteen-input wording, spacing, Persian comma and final period, NFC and Persian yeh/kaf; the complete Latin title and numeric 16 remain separate typed LTR segments.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:26Z",
      reviewedContentHash:
        "sha256:b2fff655b1ac061b629dc798892a262f4e14cf5bc8bb46cf7afa26b95113eb08",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf",
      note: "Reviewed exact 6ES7321-7EH00-0AB0: Module Data section 3.12, printed pp84-85. Previously reviewed parsed cache-PDF text; visual page verification unavailable. Approves only identity, digital-input type and 16 inputs; the full canonical title is an identifier. No standalone voltage, lifecycle, availability, compatibility, operating-feature or unrelated specification is approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-24vdc-namur-7th00-0ab0",
    shortDescription: sm321Di16_24Vdc7Th00Copy,
    description: [sm321Di16_24Vdc7Th00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:15Z",
      reviewedContentHash:
        "sha256:e5fd7c58fefaf24781f555ae6048689d8ac47dc50d5299c5f543bfe5f8d8d49b",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/812/7215812/att_81952/v1/Signalbaugruppen_EN_en-US.pdf; https://cache.industry.siemens.com/dl/files/726/23060726/att_66629/v1/23060726_s7-300_kabel_und_zubehoer_zuordnung_stecker_baugruppe_d.pdf",
      note: "Reviewed 6ES7321-7TH00-0AB0 Persian identity and sixteen-input wording, spacing, Persian comma and final period, NFC and Persian yeh/kaf; the complete Latin title and numeric 16 remain separate typed LTR segments.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:26Z",
      reviewedContentHash:
        "sha256:e5fd7c58fefaf24781f555ae6048689d8ac47dc50d5299c5f543bfe5f8d8d49b",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/812/7215812/att_81952/v1/Signalbaugruppen_EN_en-US.pdf; https://cache.industry.siemens.com/dl/files/726/23060726/att_66629/v1/23060726_s7-300_kabel_und_zubehoer_zuordnung_stecker_baugruppe_d.pdf",
      note: "Reviewed exact 6ES7321-7TH00-0AB0: Process Automation manual section 6.2.1, printed 6-2 and 6-4 to 6-5; FAQ table 2, p6. inputVoltage semantics remain unresolved and unverified. Previously reviewed parsed cache-PDF text; visual page verification unavailable. Approves only identity, digital-input type and 16 inputs; the full canonical title is an identifier. No standalone voltage, lifecycle, availability, compatibility, operating-feature or unrelated specification is approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-16-24vdc-sourcing-1bh50-0aa0",
    shortDescription: sm321Di16_24Vdc1Bh50Copy,
    description: [sm321Di16_24Vdc1Bh50Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:15Z",
      reviewedContentHash:
        "sha256:4b3c1b2f32fbc23fcfa9de3914a0dc8af215b6286ee43c8383861b906a87644c",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf",
      note: "Reviewed 6ES7321-1BH50-0AA0 Persian identity and sixteen-input wording, spacing, Persian comma and final period, NFC and Persian yeh/kaf; the complete Latin title and numeric 16 remain separate typed LTR segments.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:26Z",
      reviewedContentHash:
        "sha256:4b3c1b2f32fbc23fcfa9de3914a0dc8af215b6286ee43c8383861b906a87644c",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf",
      note: "Reviewed exact 6ES7321-1BH50-0AA0: Module Data section 3.13, printed p92. Previously reviewed parsed cache-PDF text; visual page verification unavailable. Approves only identity, digital-input type and 16 inputs; the full canonical title is an identifier. No standalone voltage, lifecycle, availability, compatibility, operating-feature or unrelated specification is approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di16-24vdc-diagnostics-7bh00-0ab0",
    shortDescription: sm321Di16_24Vdc7Bh00Copy,
    description: [sm321Di16_24Vdc7Bh00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:15Z",
      reviewedContentHash:
        "sha256:b9d498f47a5b5ed2a6f5bb3a32ef57fefe765211d67b9dc852c0520e15fc1e1f",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/047/88868047/att_68363/v1/S7pcshwb.pdf",
      note: "Reviewed 6ES7321-7BH00-0AB0 Persian identity and sixteen-input wording, spacing, Persian comma and final period, NFC and Persian yeh/kaf; the complete Latin title and numeric 16 remain separate typed LTR segments.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-10-01T17:45:26Z",
      reviewedContentHash:
        "sha256:b9d498f47a5b5ed2a6f5bb3a32ef57fefe765211d67b9dc852c0520e15fc1e1f",
      evidenceRef:
        "https://cache.industry.siemens.com/dl/files/047/88868047/att_68363/v1/S7pcshwb.pdf",
      note: "Reviewed exact 6ES7321-7BH00-0AB0: Exact PCS 7 S7-300 SM-DI row, printed Page 24 of 41. The existing canonical source link points to a CPU410 manual; copy evidence uses this exact PCS 7 row, and source-link reconciliation remains separate. Previously reviewed parsed cache-PDF text; visual page verification unavailable. Approves only identity, digital-input type and 16 inputs; the full canonical title is an identifier. No standalone voltage, lifecycle, availability, compatibility, operating-feature or unrelated specification is approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm321-di-4-24vdc-namur-7rd00-0ab0",
    shortDescription: sm321Di4_24VdcNamur7Rd00Copy,
    description: [sm321Di4_24VdcNamur7Rd00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:19Z",
      reviewedContentHash:
        "sha256:a87a378c221bd7fae8d5eac58fb451c2e100232bfb8358cc2f366c46bc6e7d49",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm321-di-4-24vdc-namur-7rd00-0ab0; MLFB 6ES7321-7RD00-0AB0.",
      note: "6ES7321-7RD00-0AB0: PM-approved Persian wording, punctuation, spacing, NFC and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:47Z",
      reviewedContentHash:
        "sha256:a87a378c221bd7fae8d5eac58fb451c2e100232bfb8358cc2f366c46bc6e7d49",
      evidenceRef:
        "PM technical approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm321-di-4-24vdc-namur-7rd00-0ab0; MLFB 6ES7321-7RD00-0AB0; previously reviewed Siemens A5E00348721-03, English PDF pp4-6; https://cache.industry.siemens.com/dl/files/861/30332861/att_108633/v1/sm321_di_namur_product_information.pdf.",
      note: "6ES7321-7RD00-0AB0: PM-approved full-title identification, digital-input type and 4 inputs only. 24 V concerns electronic load supply; inputVoltage and Ex application claims are not approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-8-24vdc-2a-1bf01-0aa0",
    shortDescription: sm322Do8_24Vdc1Bf01Copy,
    description: [sm322Do8_24Vdc1Bf01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:19Z",
      reviewedContentHash:
        "sha256:06946f86824902d2e68cc8d91cd69836c998e8bfc059275d8b768ebb5da6edc9",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-8-24vdc-2a-1bf01-0aa0; MLFB 6ES7322-1BF01-0AA0.",
      note: "6ES7322-1BF01-0AA0: PM-approved Persian wording, punctuation, spacing, NFC and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:47Z",
      reviewedContentHash:
        "sha256:06946f86824902d2e68cc8d91cd69836c998e8bfc059275d8b768ebb5da6edc9",
      evidenceRef:
        "PM technical approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-8-24vdc-2a-1bf01-0aa0; MLFB 6ES7322-1BF01-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.28 pp148-149; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1BF01-0AA0: PM-approved full-title identification, digital-output type and 8 outputs only. Prior Siemens evidence reused.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-16-24vdc-0-5a-1bh01-0aa0",
    shortDescription: sm322Do16_24Vdc1Bh01Copy,
    description: [sm322Do16_24Vdc1Bh01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:19Z",
      reviewedContentHash:
        "sha256:083edd9853d43518ecc020878a3756a79dd6dbbe63866e564da4ca0310c45110",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-16-24vdc-0-5a-1bh01-0aa0; MLFB 6ES7322-1BH01-0AA0.",
      note: "6ES7322-1BH01-0AA0: PM-approved Persian wording, punctuation, spacing, NFC and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:47Z",
      reviewedContentHash:
        "sha256:083edd9853d43518ecc020878a3756a79dd6dbbe63866e564da4ca0310c45110",
      evidenceRef:
        "PM technical approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-16-24vdc-0-5a-1bh01-0aa0; MLFB 6ES7322-1BH01-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.23 pp125-127; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1BH01-0AA0: PM-approved full-title identification, digital-output type and 16 outputs only. Prior Siemens evidence reused.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-16-24vdc-high-speed-1bh10-0aa0",
    shortDescription: sm322Do16_24Vdc1Bh10Copy,
    description: [sm322Do16_24Vdc1Bh10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:19Z",
      reviewedContentHash:
        "sha256:13fa669b8a3ff684445ebc642a032025ee69b8435c539c21fb043967c0f0b7ed",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-16-24vdc-high-speed-1bh10-0aa0; MLFB 6ES7322-1BH10-0AA0.",
      note: "6ES7322-1BH10-0AA0: PM-approved Persian wording, punctuation, spacing, NFC and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:47Z",
      reviewedContentHash:
        "sha256:13fa669b8a3ff684445ebc642a032025ee69b8435c539c21fb043967c0f0b7ed",
      evidenceRef:
        "PM technical approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-16-24vdc-high-speed-1bh10-0aa0; MLFB 6ES7322-1BH10-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.25 pp137-138; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1BH10-0AA0: PM-approved full-title identification, digital-output type and 16 outputs only. High Speed remains part of the full model identifier.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-32-24vdc-0-5a-1bl00-0aa0",
    shortDescription: sm322Do32_24Vdc1Bl00Copy,
    description: [sm322Do32_24Vdc1Bl00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:19Z",
      reviewedContentHash:
        "sha256:f2a0464dc66280cf7906f4f1b25f713c830bb588d0a418b4a350391d5384a4dc",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-32-24vdc-0-5a-1bl00-0aa0; MLFB 6ES7322-1BL00-0AA0.",
      note: "6ES7322-1BL00-0AA0: PM-approved Persian wording, punctuation, spacing, NFC and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T10:10:47Z",
      reviewedContentHash:
        "sha256:f2a0464dc66280cf7906f4f1b25f713c830bb588d0a418b4a350391d5384a4dc",
      evidenceRef:
        "PM technical approval in this conversation; draft commit 02d2ea2b17db358a617024b5e05e3cfdb084f113; Product siemens-s7-300-sm322-do-32-24vdc-0-5a-1bl00-0aa0; MLFB 6ES7322-1BL00-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.21 pp119-121; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1BL00-0AA0: PM-approved full-title identification, digital-output type and 32 outputs only. Prior Siemens evidence reused.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-16-ac-120-230v-1a-1fh00-0aa0",
    shortDescription: sm322Do16_120_230Vac1Fh00Copy,
    description: [sm322Do16_120_230Vac1Fh00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:00Z",
      reviewedContentHash:
        "sha256:2899dd2ecbae2223558f50070ada47d0a4a70f7c0fda3d4d737d9f3c2b74ba0e",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-16-ac-120-230v-1a-1fh00-0aa0; MLFB 6ES7322-1FH00-0AA0.",
      note: "6ES7322-1FH00-0AA0: PM-approved Persian wording, punctuation and spacing; machine-verified NFC, Persian yeh/kaf and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:06Z",
      reviewedContentHash:
        "sha256:2899dd2ecbae2223558f50070ada47d0a4a70f7c0fda3d4d737d9f3c2b74ba0e",
      evidenceRef:
        "PM technical approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-16-ac-120-230v-1a-1fh00-0aa0; MLFB 6ES7322-1FH00-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.27 pp145-146; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1FH00-0AA0: PM-approved full-title identification, digital-output module type and 16 outputs only. The full canonical title is an identifier. No standalone voltage/current, relay-performance, lifecycle, availability or compatibility claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-16-acdc-24-48v-0-5a-5gh00-0ab0",
    shortDescription: sm322Do16_24_48VacDc5Gh00Copy,
    description: [sm322Do16_24_48VacDc5Gh00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:00Z",
      reviewedContentHash:
        "sha256:dcd2e368e9e3c1d8c0fa775d4d217f705a48d156264a6c85ba16fbe780d27ad3",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-16-acdc-24-48v-0-5a-5gh00-0ab0; MLFB 6ES7322-5GH00-0AB0.",
      note: "6ES7322-5GH00-0AB0: PM-approved Persian wording, punctuation and spacing; machine-verified NFC, Persian yeh/kaf and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:06Z",
      reviewedContentHash:
        "sha256:dcd2e368e9e3c1d8c0fa775d4d217f705a48d156264a6c85ba16fbe780d27ad3",
      evidenceRef:
        "PM technical approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-16-acdc-24-48v-0-5a-5gh00-0ab0; MLFB 6ES7322-5GH00-0AB0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.26 pp140-142; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; Manual UC 24/48 V; official indexed exact-product datasheet text supports the canonical identifier; direct PDF retrieval returned HTTP 403; visual inspection NOT OBSERVED..",
      note: "6ES7322-5GH00-0AB0: PM-approved full-title identification, digital-output module type and 16 outputs only. The full canonical title is an identifier. No standalone voltage/current, relay-performance, lifecycle, availability or compatibility claims are approved. Manual UC 24/48 V; official indexed exact-product datasheet text supports the canonical identifier; direct PDF retrieval returned HTTP 403; visual inspection NOT OBSERVED.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-8-relay-24vdc-230vac-2a-1hf01-0aa0",
    shortDescription: sm322Do8Relay1Hf01Copy,
    description: [sm322Do8Relay1Hf01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:00Z",
      reviewedContentHash:
        "sha256:fd82f3f5548c850671b0f0b5c1dfb06d8230e7051e59e70e964eaeea9889b561",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-8-relay-24vdc-230vac-2a-1hf01-0aa0; MLFB 6ES7322-1HF01-0AA0.",
      note: "6ES7322-1HF01-0AA0: PM-approved Persian wording, punctuation and spacing; machine-verified NFC, Persian yeh/kaf and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:06Z",
      reviewedContentHash:
        "sha256:fd82f3f5548c850671b0f0b5c1dfb06d8230e7051e59e70e964eaeea9889b561",
      evidenceRef:
        "PM technical approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-8-relay-24vdc-230vac-2a-1hf01-0aa0; MLFB 6ES7322-1HF01-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.34 pp172-173; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1HF01-0AA0: PM-approved full-title identification, digital-output module type and 8 outputs only. The full canonical title is an identifier. No standalone voltage/current, relay-performance, lifecycle, availability or compatibility claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-8-relay-24vdc-230vac-5a-1hf10-0aa0",
    shortDescription: sm322Do8Relay5A1Hf10Copy,
    description: [sm322Do8Relay5A1Hf10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:00Z",
      reviewedContentHash:
        "sha256:8bfc480b7998bd17ec55ffc46b70d35f9b088d67523e15192a48296ca7c9a7e5",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-8-relay-24vdc-230vac-5a-1hf10-0aa0; MLFB 6ES7322-1HF10-0AA0.",
      note: "6ES7322-1HF10-0AA0: PM-approved Persian wording, punctuation and spacing; machine-verified NFC, Persian yeh/kaf and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:06Z",
      reviewedContentHash:
        "sha256:8bfc480b7998bd17ec55ffc46b70d35f9b088d67523e15192a48296ca7c9a7e5",
      evidenceRef:
        "PM technical approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-8-relay-24vdc-230vac-5a-1hf10-0aa0; MLFB 6ES7322-1HF10-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.36 pp182-185; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1HF10-0AA0: PM-approved full-title identification, digital-output module type and 8 outputs only. The full canonical title is an identifier. No standalone voltage/current, relay-performance, lifecycle, availability or compatibility claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-16-relay-120vdc-230vac-2a-1hh01-0aa0",
    shortDescription: sm322Do16Relay1Hh01Copy,
    description: [sm322Do16Relay1Hh01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:00Z",
      reviewedContentHash:
        "sha256:527c73b9abff604dacc97629ec9cec3421eed355227cdc0437ca7232c4ba591b",
      evidenceRef:
        "PM linguistic approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-16-relay-120vdc-230vac-2a-1hh01-0aa0; MLFB 6ES7322-1HH01-0AA0.",
      note: "6ES7322-1HH01-0AA0: PM-approved Persian wording, punctuation and spacing; machine-verified NFC, Persian yeh/kaf and typed full-title/count segmentation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T15:45:06Z",
      reviewedContentHash:
        "sha256:527c73b9abff604dacc97629ec9cec3421eed355227cdc0437ca7232c4ba591b",
      evidenceRef:
        "PM technical approval in this conversation; draft commit e952ecf2036f5d191b712191d637cb042b4426f6; Product siemens-s7-300-sm322-do-16-relay-120vdc-230vac-2a-1hh01-0aa0; MLFB 6ES7322-1HH01-0AA0; previously reviewed Siemens Module Data 05/2022 A5E00105505-AK, section 3.33 pp169-171; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf.",
      note: "6ES7322-1HH01-0AA0: PM-approved full-title identification, digital-output module type and 16 outputs only. The full canonical title is an identifier. No standalone voltage/current, relay-performance, lifecycle, availability or compatibility claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-8-ac-120-230v-2a-5ff00-0ab0",
    shortDescription: sm322Do8_120_230Vac5Ff00Copy,
    description: [sm322Do8_120_230Vac5Ff00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:03Z",
      reviewedContentHash:
        "sha256:2452c2cbf649d43da05803d06d78a607b26d7df8cace1844f21632ce3b7cbf34",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-8-ac-120-230v-2a-5ff00-0ab0; MLFB 6ES7322-5FF00-0AB0.",
      note: "6ES7322-5FF00-0AB0: PM-approved Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:54Z",
      reviewedContentHash:
        "sha256:2452c2cbf649d43da05803d06d78a607b26d7df8cace1844f21632ce3b7cbf34",
      evidenceRef:
        "PM technical approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-8-ac-120-230v-2a-5ff00-0ab0; MLFB 6ES7322-5FF00-0AB0; reused previously reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; visual PDF inspection NOT OBSERVED; no fresh retrieval; section 3.32, printed pp164-165.",
      note: "6ES7322-5FF00-0AB0: PM-approved complete canonical title as an identifier, digital-output module type and 8 outputs only. No additional standalone voltage/current, operating-feature, lifecycle, availability or compatibility claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-32-ac-120-230v-1a-1fl00-0aa0",
    shortDescription: sm322Do32_120_230Vac1Fl00Copy,
    description: [sm322Do32_120_230Vac1Fl00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:03Z",
      reviewedContentHash:
        "sha256:5906dc1fb0ae7c9a71a0a2e5c5f866878cd49d6f1f2d27bf100809a3930ee3da",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-32-ac-120-230v-1a-1fl00-0aa0; MLFB 6ES7322-1FL00-0AA0.",
      note: "6ES7322-1FL00-0AA0: PM-approved Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:54Z",
      reviewedContentHash:
        "sha256:5906dc1fb0ae7c9a71a0a2e5c5f866878cd49d6f1f2d27bf100809a3930ee3da",
      evidenceRef:
        "PM technical approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-32-ac-120-230v-1a-1fl00-0aa0; MLFB 6ES7322-1FL00-0AA0; reused previously reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; visual PDF inspection NOT OBSERVED; no fresh retrieval; section 3.22, printed pp122-124.",
      note: "6ES7322-1FL00-0AA0: PM-approved complete canonical title as an identifier, digital-output module type and 32 outputs only. No additional standalone voltage/current, operating-feature, lifecycle, availability or compatibility claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-64-24vdc-0-3a-1bp00-0aa0",
    shortDescription: sm322Do64_24Vdc1Bp00Copy,
    description: [sm322Do64_24Vdc1Bp00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:03Z",
      reviewedContentHash:
        "sha256:eb7c550ce67f8f1b72b92132d73082f9b0ebf2b469c4df2f32dadd3a94cde211",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-64-24vdc-0-3a-1bp00-0aa0; MLFB 6ES7322-1BP00-0AA0.",
      note: "6ES7322-1BP00-0AA0: PM-approved Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:54Z",
      reviewedContentHash:
        "sha256:eb7c550ce67f8f1b72b92132d73082f9b0ebf2b469c4df2f32dadd3a94cde211",
      evidenceRef:
        'PM technical approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-64-24vdc-0-3a-1bp00-0aa0; MLFB 6ES7322-1BP00-0AA0; reused previously reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; visual PDF inspection NOT OBSERVED; no fresh retrieval; section 3.19, printed pp106-108. Unresolved discrepancy: canonical English description says "sink", while the reviewed manual says "sourcing"; approved Persian copy asserts neither; canonical data is unchanged.',
      note: '6ES7322-1BP00-0AA0: PM-approved complete canonical title as an identifier, digital-output module type and 64 outputs only. No additional standalone voltage/current, operating-feature, lifecycle, availability or compatibility claims are approved. Unresolved discrepancy: canonical English description says "sink", while the reviewed manual says "sourcing"; approved Persian copy asserts neither; canonical data is unchanged.',
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-64-24vdc-0-3a-sinking-1bp50-0aa0",
    shortDescription: sm322Do64_24VdcSinking1Bp50Copy,
    description: [sm322Do64_24VdcSinking1Bp50Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:03Z",
      reviewedContentHash:
        "sha256:865291d13beef6ecf53fa7ab667d7dd353d88db89938e56215ce1048131efefb",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-64-24vdc-0-3a-sinking-1bp50-0aa0; MLFB 6ES7322-1BP50-0AA0.",
      note: "6ES7322-1BP50-0AA0: PM-approved Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:54Z",
      reviewedContentHash:
        "sha256:865291d13beef6ecf53fa7ab667d7dd353d88db89938e56215ce1048131efefb",
      evidenceRef:
        "PM technical approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-64-24vdc-0-3a-sinking-1bp50-0aa0; MLFB 6ES7322-1BP50-0AA0; reused previously reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; visual PDF inspection NOT OBSERVED; no fresh retrieval; section 3.20, printed pp112-115. Sinking remains only within the supported complete canonical title; no independent operating claim is approved.",
      note: "6ES7322-1BP50-0AA0: PM-approved complete canonical title as an identifier, digital-output module type and 64 outputs only. No additional standalone voltage/current, operating-feature, lifecycle, availability or compatibility claims are approved. Sinking remains only within the supported complete canonical title; no independent operating claim is approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-16-24vdc-0-5a-diagnostics-8bh10-0ab0",
    shortDescription: sm322Do16_24VdcDiagnostics8Bh10Copy,
    description: [sm322Do16_24VdcDiagnostics8Bh10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:03Z",
      reviewedContentHash:
        "sha256:402de473e8334628845168be88edc7a2b7c99ce78dad01f5ab4c205088820935",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-16-24vdc-0-5a-diagnostics-8bh10-0ab0; MLFB 6ES7322-8BH10-0AB0.",
      note: "6ES7322-8BH10-0AB0: PM-approved Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-13T17:07:54Z",
      reviewedContentHash:
        "sha256:402de473e8334628845168be88edc7a2b7c99ce78dad01f5ab4c205088820935",
      evidenceRef:
        "PM technical approval in the supplied Batch 08 continuation; draft commit 58ecfa94d0e9565fd23967196f358c0f8cb7eccc; Product siemens-s7-300-sm322-do-16-24vdc-0-5a-diagnostics-8bh10-0ab0; MLFB 6ES7322-8BH10-0AB0; reused previously reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; visual PDF inspection NOT OBSERVED; no fresh retrieval; section 3.24, printed p129.",
      note: "6ES7322-8BH10-0AB0: PM-approved complete canonical title as an identifier, digital-output module type and 16 outputs only. No additional standalone voltage/current, operating-feature, lifecycle, availability or compatibility claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-4-ex-15v-20ma-5rd00-0ab0",
    shortDescription: sm322Do4Ex5Rd00Copy,
    description: [sm322Do4Ex5Rd00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:04Z",
      reviewedContentHash:
        "sha256:30129c7354a1fa60198fee2f54feb4074612e873f2566f9fac62849c2e9ae2e9",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-4-ex-15v-20ma-5rd00-0ab0; MLFB 6ES7322-5RD00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7322-5RD00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:11Z",
      reviewedContentHash:
        "sha256:30129c7354a1fa60198fee2f54feb4074612e873f2566f9fac62849c2e9ae2e9",
      evidenceRef:
        "PM technical approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-4-ex-15v-20ma-5rd00-0ab0; MLFB 6ES7322-5RD00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP; https://cache.industry.siemens.com/dl/files/709/1096709/att_885614/v2/s7300_et200m_ex_io_modules_manual_en_en-US.pdf?download=true; section 2.4.1, printed pp77-78; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval. Ex remains only within the supported complete canonical identifier; no independent installation or certification claim.",
      note: "6ES7322-5RD00-0AB0: PM-approved complete canonical title as an identifier, digital-output module type and 4 outputs only. No independent voltage/current, Ex certification or hazardous-area suitability, Diagnostics performance, RC protection, lifecycle, availability or compatibility claims are approved. Ex remains only within the supported complete canonical identifier; no independent installation or certification claim.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-4-ex-24v-10ma-5sd00-0ab0",
    shortDescription: sm322Do4Ex5Sd00Copy,
    description: [sm322Do4Ex5Sd00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:04Z",
      reviewedContentHash:
        "sha256:bf78d3e02989c4df9f06c614bccef6db89d03f50d8da24fb2336f98704bb8ddf",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-4-ex-24v-10ma-5sd00-0ab0; MLFB 6ES7322-5SD00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7322-5SD00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:11Z",
      reviewedContentHash:
        "sha256:bf78d3e02989c4df9f06c614bccef6db89d03f50d8da24fb2336f98704bb8ddf",
      evidenceRef:
        "PM technical approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-4-ex-24v-10ma-5sd00-0ab0; MLFB 6ES7322-5SD00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP; https://cache.industry.siemens.com/dl/files/709/1096709/att_885614/v2/s7300_et200m_ex_io_modules_manual_en_en-US.pdf?download=true; section 2.3.1, printed pp66-69; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval. Ex remains only within the supported complete canonical identifier; no independent installation or certification claim.",
      note: "6ES7322-5SD00-0AB0: PM-approved complete canonical title as an identifier, digital-output module type and 4 outputs only. No independent voltage/current, Ex certification or hazardous-area suitability, Diagnostics performance, RC protection, lifecycle, availability or compatibility claims are approved. Ex remains only within the supported complete canonical identifier; no independent installation or certification claim.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-8-24vdc-0-5a-diagnostics-8bf00-0ab0",
    shortDescription: sm322Do8Diagnostics8Bf00Copy,
    description: [sm322Do8Diagnostics8Bf00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:04Z",
      reviewedContentHash:
        "sha256:261c51a45d9c502af6e81277423025fa5ec9b2effba4338b699d6d78680fcb16",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-8-24vdc-0-5a-diagnostics-8bf00-0ab0; MLFB 6ES7322-8BF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7322-8BF00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:11Z",
      reviewedContentHash:
        "sha256:261c51a45d9c502af6e81277423025fa5ec9b2effba4338b699d6d78680fcb16",
      evidenceRef:
        "PM technical approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-8-24vdc-0-5a-diagnostics-8bf00-0ab0; MLFB 6ES7322-8BF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 3.29, printed p151; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval. Diagnostics remains only within the supported complete canonical identifier; no Diagnostics performance claim.",
      note: "6ES7322-8BF00-0AB0: PM-approved complete canonical title as an identifier, digital-output module type and 8 outputs only. No independent voltage/current, Ex certification or hazardous-area suitability, Diagnostics performance, RC protection, lifecycle, availability or compatibility claims are approved. Diagnostics remains only within the supported complete canonical identifier; no Diagnostics performance claim.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-8-48-125vdc-1-5a-1cf00-0aa0",
    shortDescription: sm322Do8_48_125Vdc1Cf00Copy,
    description: [sm322Do8_48_125Vdc1Cf00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:04Z",
      reviewedContentHash:
        "sha256:2ffd2d15d399972bd875501d45858f0b4d5e079b0ad7d484996ebf6066a5a250",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-8-48-125vdc-1-5a-1cf00-0aa0; MLFB 6ES7322-1CF00-0AA0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7322-1CF00-0AA0: PM-approved Product-specific Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:11Z",
      reviewedContentHash:
        "sha256:2ffd2d15d399972bd875501d45858f0b4d5e079b0ad7d484996ebf6066a5a250",
      evidenceRef:
        "PM technical approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-8-48-125vdc-1-5a-1cf00-0aa0; MLFB 6ES7322-1CF00-0AA0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 3.30, printed pp158-159; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval. Manual describes a 48-125 V DC range; canonical title retains 48/125 V DC as an identifier. No standalone voltage assertion or canonical-data correction.",
      note: "6ES7322-1CF00-0AA0: PM-approved complete canonical title as an identifier, digital-output module type and 8 outputs only. No independent voltage/current, Ex certification or hazardous-area suitability, Diagnostics performance, RC protection, lifecycle, availability or compatibility claims are approved. Manual describes a 48-125 V DC range; canonical title retains 48/125 V DC as an identifier. No standalone voltage assertion or canonical-data correction.",
    },
  },
  {
    productId: "siemens-s7-300-sm322-do-8-relay-230vac-5a-rc-5hf00-0ab0",
    shortDescription: sm322Do8RelayRc5Hf00Copy,
    description: [sm322Do8RelayRc5Hf00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:04Z",
      reviewedContentHash:
        "sha256:eb38af6a708f702bd04da99b086fb94492d85e9f2b4a5581b321e8322b4ca4c0",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-8-relay-230vac-5a-rc-5hf00-0ab0; MLFB 6ES7322-5HF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7322-5HF00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; complete Latin title and numeric count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-14T18:23:11Z",
      reviewedContentHash:
        "sha256:eb38af6a708f702bd04da99b086fb94492d85e9f2b4a5581b321e8322b4ca4c0",
      evidenceRef:
        "PM technical approval in the supplied Batch 09 approval request; draft commit cb9b8f629591d0f32f4a2ebf46da720c50f13305; Product siemens-s7-300-sm322-do-8-relay-230vac-5a-rc-5hf00-0ab0; MLFB 6ES7322-5HF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 3.35, printed pp176 and 180; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval. RC protection requires a jumper; no unconditional RC protection claim is approved.",
      note: "6ES7322-5HF00-0AB0: PM-approved complete canonical title as an identifier, digital-output module type and 8 outputs only. No independent voltage/current, Ex certification or hazardous-area suitability, Diagnostics performance, RC protection, lifecycle, availability or compatibility claims are approved. RC protection requires a jumper; no unconditional RC protection claim is approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm323-di8-do8-24vdc-0-5a-1bh01-0aa0",
    shortDescription: sm323Di8Do8_1Bh01Copy,
    description: [sm323Di8Do8_1Bh01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:32:37Z",
      reviewedContentHash:
        "sha256:230d011bba459015aaa2a9ddfd8991a69a4cbd540cd1023c863fa99d67816c42",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm323-di8-do8-24vdc-0-5a-1bh01-0aa0; MLFB 6ES7323-1BH01-0AA0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7323-1BH01-0AA0: PM-approved Product-specific Persian wording, spacing and punctuation; complete Latin identifier and both numeric counts retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:33:11Z",
      reviewedContentHash:
        "sha256:230d011bba459015aaa2a9ddfd8991a69a4cbd540cd1023c863fa99d67816c42",
      evidenceRef:
        "PM technical approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm323-di8-do8-24vdc-0-5a-1bh01-0aa0; MLFB 6ES7323-1BH01-0AA0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 3.38, printed pp190-192; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval.",
      note: "6ES7323-1BH01-0AA0: PM-approved complete canonical identifier, digital input/output module type, 8 inputs and 8 outputs only. No additional standalone electrical, lifecycle, availability, compatibility or operating-performance claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm323-di16-do16-24vdc-0-5a-1bl00-0aa0",
    shortDescription: sm323Di16Do16_1Bl00Copy,
    description: [sm323Di16Do16_1Bl00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:32:37Z",
      reviewedContentHash:
        "sha256:7d7b40e0f621db4e6c5e85c4e8502ebf6e4fa65d3219364c88d85e87828392c6",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm323-di16-do16-24vdc-0-5a-1bl00-0aa0; MLFB 6ES7323-1BL00-0AA0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7323-1BL00-0AA0: PM-approved Product-specific Persian wording, spacing and punctuation; complete Latin identifier and both numeric counts retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:33:11Z",
      reviewedContentHash:
        "sha256:7d7b40e0f621db4e6c5e85c4e8502ebf6e4fa65d3219364c88d85e87828392c6",
      evidenceRef:
        "PM technical approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm323-di16-do16-24vdc-0-5a-1bl00-0aa0; MLFB 6ES7323-1BL00-0AA0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 3.37, printed pp187-189; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval.",
      note: "6ES7323-1BL00-0AA0: PM-approved complete canonical identifier, digital input/output module type, 16 inputs and 16 outputs only. No additional standalone electrical, lifecycle, availability, compatibility or operating-performance claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm327-di8-do8-24vdc-0-5a-1bh00-0ab0",
    shortDescription: sm327Di8Dx8_1Bh00Copy,
    description: [sm327Di8Dx8_1Bh00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:32:37Z",
      reviewedContentHash:
        "sha256:6bead8934643a3532b824141de26f3b41962713829bdb36693a9bed296ad7a0d",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm327-di8-do8-24vdc-0-5a-1bh00-0ab0; MLFB 6ES7327-1BH00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7327-1BH00-0AB0: PM-approved Product-specific Persian wording, spacing and punctuation; complete Latin identifier and both numeric counts retain separate typed isolation; wording correctly describes fixed inputs and channels individually configurable as input or output.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:33:11Z",
      reviewedContentHash:
        "sha256:6bead8934643a3532b824141de26f3b41962713829bdb36693a9bed296ad7a0d",
      evidenceRef:
        "PM technical approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm327-di8-do8-24vdc-0-5a-1bh00-0ab0; MLFB 6ES7327-1BH00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 3.39, printed pp193-195; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval.",
      note: "6ES7327-1BH00-0AB0: PM-approved complete canonical identifier, digital input/output module type, 8 fixed digital inputs plus 8 individually configurable input/output channels only. No approval of 8 permanently assigned outputs or inference from normalized output fields. No additional standalone electrical, lifecycle, availability, compatibility or operating-performance claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai2-9-12-14bit-7kb02-0ab0",
    shortDescription: sm331MlfbOnly7Kb02Copy,
    description: [sm331MlfbOnly7Kb02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:32:37Z",
      reviewedContentHash:
        "sha256:2a3d107c79fffcb9ada9893bd8ea1be89529b774a44dccfd6755ce259ab157a4",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm331-ai2-9-12-14bit-7kb02-0ab0; MLFB 6ES7331-7KB02-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7KB02-0AB0: PM-approved Product-specific Persian wording, spacing and punctuation; the Latin identifier remains MLFB-only with typed isolation; no complete canonical title or input count is introduced.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:33:11Z",
      reviewedContentHash:
        "sha256:2a3d107c79fffcb9ada9893bd8ea1be89529b774a44dccfd6755ce259ab157a4",
      evidenceRef:
        "PM technical approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm331-ai2-9-12-14bit-7kb02-0ab0; MLFB 6ES7331-7KB02-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.8.1, printed pp305 and 310; section 6.8.2, printed pp313-314; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval.",
      note: "6ES7331-7KB02-0AB0: PM-approved exact MLFB and analog-input module type only. No approval of the Universal qualifier, complete canonical title or input count. The manufacturer's exact Universal label was not observed; two inputs is nominal and resistance measurement uses one measurement channel. Canonical data remains unchanged. No additional standalone electrical, lifecycle, availability, compatibility or operating-performance claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-13bit-1kf01-0ab0",
    shortDescription: sm331Ai8_13Bit1Kf01Copy,
    description: [sm331Ai8_13Bit1Kf01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:32:37Z",
      reviewedContentHash:
        "sha256:9b8015c893fda3c9a340f6d2e9e0a3539312326ff1ce1918f1623119c30109f9",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm331-ai8-13bit-1kf01-0ab0; MLFB 6ES7331-1KF01-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-1KF01-0AB0: PM-approved Product-specific Persian wording, spacing and punctuation; complete Latin identifier and numeric input count retain separate typed isolation.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T17:33:11Z",
      reviewedContentHash:
        "sha256:9b8015c893fda3c9a340f6d2e9e0a3539312326ff1ce1918f1623119c30109f9",
      evidenceRef:
        "PM technical approval in the supplied Batch 10 approval request; draft commit e203b34b5e19bafa85efaf76cf58fbb7721e909e; Product siemens-s7-300-sm331-ai8-13bit-1kf01-0ab0; MLFB 6ES7331-1KF01-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens Software Development Kit for EC31, 08/2010, A5E01716340-03; https://cache.industry.siemens.com/dl/files/383/46360383/att_84101/v1/s7_mec_sdk_programming_manual_en-US_en-US.pdf; section A.3, Table A-4, printed p54; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval.",
      note: "6ES7331-1KF01-0AB0: PM-approved complete canonical identifier, analog-input module type and 8 analog inputs only. The cited SDK Table A-4 does not authorize compatibility claims. No additional standalone electrical, lifecycle, availability, compatibility or operating-performance claims are approved.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-13bit-universal-1kf02-0ab0",
    shortDescription: sm331MlfbOnly1Kf02Copy,
    description: [sm331MlfbOnly1Kf02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:19Z",
      reviewedContentHash:
        "sha256:a6381c0d18676bf6493922f44565530ef2918b5faef480243edf38e6ffcf58cd",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-13bit-universal-1kf02-0ab0; MLFB 6ES7331-1KF02-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-1KF02-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:26Z",
      reviewedContentHash:
        "sha256:a6381c0d18676bf6493922f44565530ef2918b5faef480243edf38e6ffcf58cd",
      evidenceRef:
        "PM technical approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-13bit-universal-1kf02-0ab0; MLFB 6ES7331-1KF02-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.6, printed pp283 and 287; section 6.6.3, printed p292; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-1KF02-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of the complete canonical title, channel count, Universal, resolution, speed, isochronous operation, diagnostics, electrical capabilities, compatibility, lifecycle or availability. The exact Universal label was not observed; PTC mode supplies no analog values. Canonical data and earlier deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-9-12-14bit-7kf02-0ab0",
    shortDescription: sm331MlfbOnly7Kf02Copy,
    description: [sm331MlfbOnly7Kf02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:19Z",
      reviewedContentHash:
        "sha256:a1075ecbbd65d260501efd5be06ba97aebf655ee6e62bed73e6e3e94d5c309ca",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-9-12-14bit-7kf02-0ab0; MLFB 6ES7331-7KF02-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7KF02-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:26Z",
      reviewedContentHash:
        "sha256:a1075ecbbd65d260501efd5be06ba97aebf655ee6e62bed73e6e3e94d5c309ca",
      evidenceRef:
        "PM technical approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-9-12-14bit-7kf02-0ab0; MLFB 6ES7331-7KF02-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.7.1, printed pp293 and 298-299; section 6.7.2, printed pp301-303; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7KF02-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of the complete canonical title, channel count, Universal, resolution, speed, isochronous operation, diagnostics, electrical capabilities, compatibility, lifecycle or availability. Eight nominal inputs versus four with resistive transducers; resolution depends on integration time; Universal was not observed. Canonical data and earlier deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-14bit-isochronous-7hf01-0ab0",
    shortDescription: sm331MlfbOnly7Hf01Copy,
    description: [sm331MlfbOnly7Hf01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:19Z",
      reviewedContentHash:
        "sha256:ec1b81cd5f1164c8c7cbe5992e2c55151e90f95965c378f62d4ffb0dc285e0dd",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-14bit-isochronous-7hf01-0ab0; MLFB 6ES7331-7HF01-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7HF01-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:26Z",
      reviewedContentHash:
        "sha256:ec1b81cd5f1164c8c7cbe5992e2c55151e90f95965c378f62d4ffb0dc285e0dd",
      evidenceRef:
        "PM technical approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-14bit-isochronous-7hf01-0ab0; MLFB 6ES7331-7HF01-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.5, printed p274; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7HF01-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of the complete canonical title, channel count, Universal, resolution, speed, isochronous operation, diagnostics, electrical capabilities, compatibility, lifecycle or availability. Approval remains identity/type-only despite documented additional characteristics. Canonical data and earlier deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-16bit-voltage-current-7nf00-0ab0",
    shortDescription: sm331MlfbOnly7Nf00Copy,
    description: [sm331MlfbOnly7Nf00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:19Z",
      reviewedContentHash:
        "sha256:89dbb40e8e4edac18eff9f9064d130efbf5973193491e8e4f959bcc56fc5d0f0",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-16bit-voltage-current-7nf00-0ab0; MLFB 6ES7331-7NF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7NF00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:26Z",
      reviewedContentHash:
        "sha256:89dbb40e8e4edac18eff9f9064d130efbf5973193491e8e4f959bcc56fc5d0f0",
      evidenceRef:
        "PM technical approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-16bit-voltage-current-7nf00-0ab0; MLFB 6ES7331-7NF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.3, printed pp255, 259 and 261; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7NF00-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of the complete canonical title, channel count, Universal, resolution, speed, isochronous operation, diagnostics, electrical capabilities, compatibility, lifecycle or availability. Approval remains identity/type-only. Canonical data and earlier deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-16bit-voltage-current-fast-7nf10-0ab0",
    shortDescription: sm331MlfbOnly7Nf10Copy,
    description: [sm331MlfbOnly7Nf10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:19Z",
      reviewedContentHash:
        "sha256:2761cc070175cb99e5df37f0ed99e1738a739edae775d2e33dd1fc39690c3b67",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-16bit-voltage-current-fast-7nf10-0ab0; MLFB 6ES7331-7NF10-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7NF10-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-16T18:54:26Z",
      reviewedContentHash:
        "sha256:2761cc070175cb99e5df37f0ed99e1738a739edae775d2e33dd1fc39690c3b67",
      evidenceRef:
        "PM technical approval in the supplied Batch 11 approval request; draft commit e2fbdd84911764be9b25dc3f7ddf3c2c51b2c900; Product siemens-s7-300-sm331-ai8-16bit-voltage-current-fast-7nf10-0ab0; MLFB 6ES7331-7NF10-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.4, printed pp263-264; section 6.4.3, printed pp270-272; visual inspection and direct-origin HTTP status NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7NF10-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of the complete canonical title, channel count, Universal, resolution, speed, isochronous operation, diagnostics, electrical capabilities, compatibility, lifecycle or availability. Distinct four- and eight-channel modes; no unconditional eight-channel Fast claim. Canonical data and earlier deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-rtd-7pf01-0ab0",
    shortDescription: sm331MlfbOnly7Pf01Copy,
    description: [sm331MlfbOnly7Pf01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:09Z",
      reviewedContentHash:
        "sha256:4b2fd6f390cc22aa86d7a436f921fddfe48220399f02dfdc344add49aa264e1a",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai8-rtd-7pf01-0ab0; MLFB 6ES7331-7PF01-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7PF01-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:19Z",
      reviewedContentHash:
        "sha256:4b2fd6f390cc22aa86d7a436f921fddfe48220399f02dfdc344add49aa264e1a",
      evidenceRef:
        "PM technical approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai8-rtd-7pf01-0ab0; MLFB 6ES7331-7PF01-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.9.1, printed pp316-317; section 6.9.4, printed pp325-328. Four- and eight-channel operating modes remain outside approval. Visual inspection and successful direct-origin HTTP status for accessible parsed documents NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7PF01-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of complete canonical titles, channel counts, RTD/thermocouple characteristics, Ex certification/suitability, resolution, electrical ranges, performance, compatibility, lifecycle or availability. Four- and eight-channel operating modes remain outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai6-thermocouple-16bit-7pe10-0ab0",
    shortDescription: sm331MlfbOnly7Pe10Copy,
    description: [sm331MlfbOnly7Pe10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:09Z",
      reviewedContentHash:
        "sha256:f151e41395474c7ea56d74f247daefabe984f2c874f712ca6157549b1c77d194",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai6-thermocouple-16bit-7pe10-0ab0; MLFB 6ES7331-7PE10-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7PE10-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:19Z",
      reviewedContentHash:
        "sha256:f151e41395474c7ea56d74f247daefabe984f2c874f712ca6157549b1c77d194",
      evidenceRef:
        "PM technical approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai6-thermocouple-16bit-7pe10-0ab0; MLFB 6ES7331-7PE10-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.11, printed pp342-343. Exact identity and analog-input type established; no additional characteristic is approved. Visual inspection and successful direct-origin HTTP status for accessible parsed documents NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7PE10-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of complete canonical titles, channel counts, RTD/thermocouple characteristics, Ex certification/suitability, resolution, electrical ranges, performance, compatibility, lifecycle or availability. Exact identity and analog-input type established; no additional characteristic is approved. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-thermocouple-7pf11-0ab0",
    shortDescription: sm331MlfbOnly7Pf11Copy,
    description: [sm331MlfbOnly7Pf11Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:09Z",
      reviewedContentHash:
        "sha256:3f64cb913ca57a3f6eea0845bdcd7c1234c6cab4dae4dc5698d343f86c58cc4d",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai8-thermocouple-7pf11-0ab0; MLFB 6ES7331-7PF11-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7PF11-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:19Z",
      reviewedContentHash:
        "sha256:3f64cb913ca57a3f6eea0845bdcd7c1234c6cab4dae4dc5698d343f86c58cc4d",
      evidenceRef:
        "PM technical approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai8-thermocouple-7pf11-0ab0; MLFB 6ES7331-7PF11-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed parsed text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.10, printed pp329-330; section 6.10.3, printed pp339-341. Four- and eight-channel modes and compensation-wiring-dependent usable channels remain outside approval. Visual inspection and successful direct-origin HTTP status for accessible parsed documents NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7PF11-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of complete canonical titles, channel counts, RTD/thermocouple characteristics, Ex certification/suitability, resolution, electrical ranges, performance, compatibility, lifecycle or availability. Four- and eight-channel modes and compensation-wiring-dependent usable channels remain outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai4-0-4-20ma-ex-7rd00-0ab0",
    shortDescription: sm331MlfbOnly7Rd00Copy,
    description: [sm331MlfbOnly7Rd00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:09Z",
      reviewedContentHash:
        "sha256:34b333674940106446f9e5a4da38aea5fd7d3a951943c917c22acfd742eee33f",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai4-0-4-20ma-ex-7rd00-0ab0; MLFB 6ES7331-7RD00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7RD00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:19Z",
      reviewedContentHash:
        "sha256:34b333674940106446f9e5a4da38aea5fd7d3a951943c917c22acfd742eee33f",
      evidenceRef:
        "PM technical approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai4-0-4-20ma-ex-7rd00-0ab0; MLFB 6ES7331-7RD00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed official indexed exact-product datasheet text; https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7331-7RD00-0AB0; printed p1/3, product description and Analog inputs. Readiness-reported direct tool retrieval returned 403 Forbidden; not a successful PDF read or parsed-PDF access. Recorded footer string: 1/29/2026; document observation only, no date-format interpretation or lifecycle inference. Visual inspection and successful direct-origin HTTP status for accessible parsed documents NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7RD00-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of complete canonical titles, channel counts, RTD/thermocouple characteristics, Ex certification/suitability, resolution, electrical ranges, performance, compatibility, lifecycle or availability. Readiness-reported direct tool retrieval returned 403 Forbidden; not a successful PDF read or parsed-PDF access. Recorded footer string: 1/29/2026; document observation only, no date-format interpretation or lifecycle inference. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-tc-ai4-pt100-ex-7sf00-0ab0",
    shortDescription: sm331MlfbOnly7Sf00Copy,
    description: [sm331MlfbOnly7Sf00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:09Z",
      reviewedContentHash:
        "sha256:f0fd456293f7046a9e9d1a9bb3457bef6104cde1aca1f85000977cef9e23b344",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai8-tc-ai4-pt100-ex-7sf00-0ab0; MLFB 6ES7331-7SF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7SF00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing; the exact MLFB retains its own typed technical segment and Latin/numeric isolation in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T17:56:19Z",
      reviewedContentHash:
        "sha256:f0fd456293f7046a9e9d1a9bb3457bef6104cde1aca1f85000977cef9e23b344",
      evidenceRef:
        "PM technical approval in the supplied Batch 12 approval request; draft commit fafb281b45ff88903742a611acafec31a22f6063; Product siemens-s7-300-sm331-ai8-tc-ai4-pt100-ex-7sf00-0ab0; MLFB 6ES7331-7SF00-0AB0. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-accessed parsed exact-product datasheet text; https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES73317SF000AB0; printed p1/3, product description and Analog inputs. Recorded footer string: 11/4/2025; document observation only, no date-format interpretation or lifecycle inference. Eight thermocouple versus four RTD inputs are mode-dependent alternatives, outside approval. Visual inspection and successful direct-origin HTTP status for accessible parsed documents NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7SF00-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of complete canonical titles, channel counts, RTD/thermocouple characteristics, Ex certification/suitability, resolution, electrical ranges, performance, compatibility, lifecycle or availability. Recorded footer string: 11/4/2025; document observation only, no date-format interpretation or lifecycle inference. Eight thermocouple versus four RTD inputs are mode-dependent alternatives, outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai2-hart-7tb00-0ab0",
    shortDescription: sm331MlfbOnly7Tb00Copy,
    description: [sm331MlfbOnly7Tb00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:24Z",
      reviewedContentHash:
        "sha256:a6896ed2f4528cb62e0f001f5f683bdc5aa0ccde450d4876bce0b45fbb85bf98",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm331-ai2-hart-7tb00-0ab0; MLFB 6ES7331-7TB00-0AB0; module type analog-input. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7TB00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing, typed MLFB isolation and the correct Persian ورودی suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:41Z",
      reviewedContentHash:
        "sha256:a6896ed2f4528cb62e0f001f5f683bdc5aa0ccde450d4876bce0b45fbb85bf98",
      evidenceRef:
        "PM technical approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm331-ai2-hart-7tb00-0ab0; MLFB 6ES7331-7TB00-0AB0; module type analog-input. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed official indexed text of Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP; https://support.industry.siemens.com/cs/attachments/1096709/s7300_et200m_ex_io_modules_manual_en_en-US.pdf; section 4.4.4, printed p176. Readiness direct tool fetch returned 403 Forbidden; this was not a successful PDF read or parsed-PDF access. HART measurement modes and nominal counts remain outside approval. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for accessible parsed material NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7TB00-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of complete titles, counts, HART/U/I characteristics, resolution, diagnostics, electrical ranges, compatibility, certification, lifecycle, availability or performance. Readiness direct tool fetch returned 403 Forbidden; this was not a successful PDF read or parsed-PDF access. HART measurement modes and nominal counts remain outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm331-ai8-hart-7tf01-0ab0",
    shortDescription: sm331MlfbOnly7Tf01Copy,
    description: [sm331MlfbOnly7Tf01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:24Z",
      reviewedContentHash:
        "sha256:8a24745ae08f5316c66cbe7a02673c6ee5a21d64238061d962217fa83c289a16",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm331-ai8-hart-7tf01-0ab0; MLFB 6ES7331-7TF01-0AB0; module type analog-input. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7331-7TF01-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing, typed MLFB isolation and the correct Persian ورودی suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:41Z",
      reviewedContentHash:
        "sha256:8a24745ae08f5316c66cbe7a02673c6ee5a21d64238061d962217fa83c289a16",
      evidenceRef:
        "PM technical approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm331-ai8-hart-7tf01-0ab0; MLFB 6ES7331-7TF01-0AB0; module type analog-input. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-reviewed official indexed text of Siemens HART analog modules, 11/2020, A5E00434623-AG; https://support.industry.siemens.com/cs/attachments/22063748/et200m_hart_analog_modules_manual_en-US_en-US.pdf; section 6.1, printed p55. Readiness direct tool fetch returned 403 Forbidden; this was not a successful PDF read or parsed-PDF access. HART measurement modes and nominal counts remain outside approval. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for accessible parsed material NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7331-7TF01-0AB0: PM-approved exact MLFB identity and analog-input module type only. No approval of complete titles, counts, HART/U/I characteristics, resolution, diagnostics, electrical ranges, compatibility, certification, lifecycle, availability or performance. Readiness direct tool fetch returned 403 Forbidden; this was not a successful PDF read or parsed-PDF access. HART measurement modes and nominal counts remain outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm332-ao2-ui-11-12bit-5hb01-0ab0",
    shortDescription: sm332MlfbOnly5Hb01Copy,
    description: [sm332MlfbOnly5Hb01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:24Z",
      reviewedContentHash:
        "sha256:6552b4aa8b0764023e34078b81a23934b4e9e17615dc0296926a2f5bda4b7f63",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm332-ao2-ui-11-12bit-5hb01-0ab0; MLFB 6ES7332-5HB01-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7332-5HB01-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing, typed MLFB isolation and the correct Persian خروجی suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:41Z",
      reviewedContentHash:
        "sha256:6552b4aa8b0764023e34078b81a23934b4e9e17615dc0296926a2f5bda4b7f63",
      evidenceRef:
        "PM technical approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm332-ao2-ui-11-12bit-5hb01-0ab0; MLFB 6ES7332-5HB01-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-accessible parsed document text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.15, printed pp388-389. Voltage/current output configuration and nominal counts remain outside approval. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for accessible parsed material NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7332-5HB01-0AB0: PM-approved exact MLFB identity and analog-output module type only. No approval of complete titles, counts, HART/U/I characteristics, resolution, diagnostics, electrical ranges, compatibility, certification, lifecycle, availability or performance. Voltage/current output configuration and nominal counts remain outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm332-ao4-ui-diagnostics-5hd01-0ab0",
    shortDescription: sm332MlfbOnly5Hd01Copy,
    description: [sm332MlfbOnly5Hd01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:24Z",
      reviewedContentHash:
        "sha256:23942831cb57197f2cf8bf5906c8acc4da25029b2238545e316f31b9901c767d",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm332-ao4-ui-diagnostics-5hd01-0ab0; MLFB 6ES7332-5HD01-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7332-5HD01-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing, typed MLFB isolation and the correct Persian خروجی suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:41Z",
      reviewedContentHash:
        "sha256:23942831cb57197f2cf8bf5906c8acc4da25029b2238545e316f31b9901c767d",
      evidenceRef:
        "PM technical approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm332-ao4-ui-diagnostics-5hd01-0ab0; MLFB 6ES7332-5HD01-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-accessible parsed document text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.14, printed p382. Voltage/current output configuration and nominal counts remain outside approval. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for accessible parsed material NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7332-5HD01-0AB0: PM-approved exact MLFB identity and analog-output module type only. No approval of complete titles, counts, HART/U/I characteristics, resolution, diagnostics, electrical ranges, compatibility, certification, lifecycle, availability or performance. Voltage/current output configuration and nominal counts remain outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm332-ao8-ui-diagnostics-5hf00-0ab0",
    shortDescription: sm332MlfbOnly5Hf00Copy,
    description: [sm332MlfbOnly5Hf00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:24Z",
      reviewedContentHash:
        "sha256:27389a865bd2a8960e5ca1a428242d84f524aec88adf6132a596084fb716ba86",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm332-ao8-ui-diagnostics-5hf00-0ab0; MLFB 6ES7332-5HF00-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7332-5HF00-0AB0: PM-approved Product-specific Persian wording, punctuation and spacing, typed MLFB isolation and the correct Persian خروجی suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-17T19:13:41Z",
      reviewedContentHash:
        "sha256:27389a865bd2a8960e5ca1a428242d84f524aec88adf6132a596084fb716ba86",
      evidenceRef:
        "PM technical approval in the supplied Batch 13 approval request; draft commit 1b92833003a32176546b7e8064e79a6b44a22591; Product siemens-s7-300-sm332-ao8-ui-diagnostics-5hf00-0ab0; MLFB 6ES7332-5HF00-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness-accessible parsed document text of Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.12, printed p367. Voltage/current output configuration and nominal counts remain outside approval. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for accessible parsed material NOT OBSERVED; no fresh retrieval or lifecycle verification.",
      note: "6ES7332-5HF00-0AB0: PM-approved exact MLFB identity and analog-output module type only. No approval of complete titles, counts, HART/U/I characteristics, resolution, diagnostics, electrical ranges, compatibility, certification, lifecycle, availability or performance. Voltage/current output configuration and nominal counts remain outside approval. Canonical data, earlier scopes and deferred issues remain unchanged.",
    },
  },
  {
    productId: "siemens-s7-300-sm332-ao4-channel-isolated-16bit-7nd02-0ab0",
    shortDescription: sm332MlfbOnly7Nd02Copy,
    description: [sm332MlfbOnly7Nd02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:22Z",
      reviewedContentHash:
        "sha256:31d12dc70ce3271779b913a916729290ef8622fd2b65bc0f0de3c728fe81c3b2",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao4-channel-isolated-16bit-7nd02-0ab0; MLFB 6ES7332-7ND02-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7332-7ND02-0AB0: PM-approved Persian wording, spacing and punctuation, with typed MLFB isolation and the analog-output suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:23Z",
      reviewedContentHash:
        "sha256:31d12dc70ce3271779b913a916729290ef8622fd2b65bc0f0de3c728fe81c3b2",
      evidenceRef:
        'PM technical approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao4-channel-isolated-16bit-7nd02-0ab0; MLFB 6ES7332-7ND02-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed manual text from Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.13, printed p373. Indexed Industry Mall wording "4 AI" conflicts with the parsed manual\'s analog-output type; https://mall.industry.siemens.com/mall/en/sg/Catalog/Product/6ES7332-7ND02-0AB0. No count approval, catalog correction or canonical-data change. Printed pages are not assumed viewer indices. Visual inspection and direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.',
      note: "6ES7332-7ND02-0AB0: PM-approved exact MLFB identity and analog-output module type only. Full titles, counts, isolation, resolution, Ex, HART, electrical ranges, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-sm332-ao4-0-4-20ma-ex-5rd00-0ab0",
    shortDescription: sm332MlfbOnly5Rd00Copy,
    description: [sm332MlfbOnly5Rd00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:22Z",
      reviewedContentHash:
        "sha256:69abfc57a5946c926b15c7b1e0e18c4c742e7f3f26211a5fc568ea4953344e03",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao4-0-4-20ma-ex-5rd00-0ab0; MLFB 6ES7332-5RD00-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7332-5RD00-0AB0: PM-approved Persian wording, spacing and punctuation, with typed MLFB isolation and the analog-output suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:23Z",
      reviewedContentHash:
        "sha256:69abfc57a5946c926b15c7b1e0e18c4c742e7f3f26211a5fc568ea4953344e03",
      evidenceRef:
        "PM technical approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao4-0-4-20ma-ex-5rd00-0ab0; MLFB 6ES7332-5RD00-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness official indexed excerpts and parsed text from Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP; https://cache.industry.siemens.com/dl/files/709/1096709/att_885614/v2/s7300_et200m_ex_io_modules_manual_en_en-US.pdf?download=true; section 3.13, printed p153. Printed pages are not assumed viewer indices. Visual inspection and direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7332-5RD00-0AB0: PM-approved exact MLFB identity and analog-output module type only. Full titles, counts, isolation, resolution, Ex, HART, electrical ranges, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-sm332-ao2-hart-5tb00-0ab0",
    shortDescription: sm332MlfbOnly5Tb00Copy,
    description: [sm332MlfbOnly5Tb00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:22Z",
      reviewedContentHash:
        "sha256:da80c757ca2bbc694590e9eebad1aef4b604dc05f092ca139688653af0f880bf",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao2-hart-5tb00-0ab0; MLFB 6ES7332-5TB00-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7332-5TB00-0AB0: PM-approved Persian wording, spacing and punctuation, with typed MLFB isolation and the analog-output suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:23Z",
      reviewedContentHash:
        "sha256:da80c757ca2bbc694590e9eebad1aef4b604dc05f092ca139688653af0f880bf",
      evidenceRef:
        "PM technical approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao2-hart-5tb00-0ab0; MLFB 6ES7332-5TB00-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness official indexed excerpts and parsed text from Siemens S7-300, ET 200M Ex I/O Modules, 04/2022, A5E00172008-AP; https://cache.industry.siemens.com/dl/files/709/1096709/att_885614/v2/s7300_et200m_ex_io_modules_manual_en_en-US.pdf?download=true; section 4.4.5, printed p183. Printed pages are not assumed viewer indices. Visual inspection and direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7332-5TB00-0AB0: PM-approved exact MLFB identity and analog-output module type only. Full titles, counts, isolation, resolution, Ex, HART, electrical ranges, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-sm332-ao8-hart-8tf01-0ab0",
    shortDescription: sm332MlfbOnly8Tf01Copy,
    description: [sm332MlfbOnly8Tf01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:22Z",
      reviewedContentHash:
        "sha256:91d11f448e3ab88cecc1845903aae8b1b689ebadf47f98f24b515eec9949690d",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao8-hart-8tf01-0ab0; MLFB 6ES7332-8TF01-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7332-8TF01-0AB0: PM-approved Persian wording, spacing and punctuation, with typed MLFB isolation and the analog-output suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:23Z",
      reviewedContentHash:
        "sha256:91d11f448e3ab88cecc1845903aae8b1b689ebadf47f98f24b515eec9949690d",
      evidenceRef:
        "PM technical approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-s7-300-sm332-ao8-hart-8tf01-0ab0; MLFB 6ES7332-8TF01-0AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness official indexed excerpts and parsed text from Siemens HART analog modules, 11/2020, A5E00434623-AG; https://support.industry.siemens.com/cs/attachments/22063748/et200m_hart_analog_modules_manual_en-US_en-US.pdf?download=true; section 6.2, printed p61. Printed pages are not assumed viewer indices. Visual inspection and direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7332-8TF01-0AB0: PM-approved exact MLFB identity and analog-output module type only. Full titles, counts, isolation, resolution, Ex, HART, electrical ranges, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-sm332-ao2-ui-5hb01-2ab0",
    shortDescription: siplusSm332MlfbOnly5Hb01Copy,
    description: [siplusSm332MlfbOnly5Hb01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:22Z",
      reviewedContentHash:
        "sha256:2fc22d6c41f2e4492722c6809128ea38ebaebd1b6bff51877c96ebb2e4900374",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-siplus-s7-300-sm332-ao2-ui-5hb01-2ab0; MLFB 6AG1332-5HB01-2AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6AG1332-5HB01-2AB0: PM-approved Persian wording, spacing and punctuation, with typed MLFB isolation and the analog-output suffix in identical short and single-paragraph long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:05:23Z",
      reviewedContentHash:
        "sha256:2fc22d6c41f2e4492722c6809128ea38ebaebd1b6bff51877c96ebb2e4900374",
      evidenceRef:
        "PM technical approval in the supplied Batch 14 approval request; draft commit 31cc7c87d22df51dde622c5f1ef34c942acefad6; Product siemens-siplus-s7-300-sm332-ao2-ui-5hb01-2ab0; MLFB 6AG1332-5HB01-2AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed manual text from Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 1.7, printed p28 and section 6.15, printed p388. The parsed text identifies the exact SIPLUS order number, distinct from 6ES7332-5HB01-0AB0. The SIPLUS Mall and datasheet URLs were inaccessible through the reader, with no numeric status reported. Printed pages are not assumed viewer indices. Visual inspection and direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6AG1332-5HB01-2AB0: PM-approved exact MLFB identity and analog-output module type only. Full titles, counts, isolation, resolution, Ex, HART, electrical ranges, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-sm332-ao8-ui-5hf00-2ab0",
    shortDescription: siplusSm332MlfbOnly5Hf00Copy,
    description: [siplusSm332MlfbOnly5Hf00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:17Z",
      reviewedContentHash:
        "sha256:335779e11d5d493187d7dccc5663fe7836ae473f0771d1f18311b828c56973d9",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-siplus-s7-300-sm332-ao8-ui-5hf00-2ab0; MLFB 6AG1332-5HF00-2AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6AG1332-5HF00-2AB0: PM-approved Persian wording, punctuation and spacing, typed MLFB isolation, and the exact خروجی آنالوگ wording in identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:18Z",
      reviewedContentHash:
        "sha256:335779e11d5d493187d7dccc5663fe7836ae473f0771d1f18311b828c56973d9",
      evidenceRef:
        "PM technical approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-siplus-s7-300-sm332-ao8-ui-5hf00-2ab0; MLFB 6AG1332-5HF00-2AB0; module type analog-output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed text from Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 1.7, printed p28 and section 6.12, printed p367. Distinct from the standard order number 6ES7332-5HF00-0AB0. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for parsed material were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6AG1332-5HF00-2AB0: PM-approved exact MLFB identity and analog-output module type only. Full titles, counts, resolution, speed, electrical or operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-sm334-ai4-ao2-8bit-0ce01-0aa0",
    shortDescription: sm334MlfbOnly0Ce01Copy,
    description: [sm334MlfbOnly0Ce01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:17Z",
      reviewedContentHash:
        "sha256:e4d3dfb326ba107c2fd3b278b53a02f994b88a1f58b222431d260f85da229f11",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-s7-300-sm334-ai4-ao2-8bit-0ce01-0aa0; MLFB 6ES7334-0CE01-0AA0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7334-0CE01-0AA0: PM-approved Persian wording, punctuation and spacing, typed MLFB isolation, and the exact ورودی و خروجی آنالوگ wording in identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:18Z",
      reviewedContentHash:
        "sha256:e4d3dfb326ba107c2fd3b278b53a02f994b88a1f58b222431d260f85da229f11",
      evidenceRef:
        "PM technical approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-s7-300-sm334-ai4-ao2-8bit-0ce01-0aa0; MLFB 6ES7334-0CE01-0AA0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed text from Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.16, printed p395. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for parsed material were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7334-0CE01-0AA0: PM-approved exact MLFB identity and mixed analog input and output module type only. Full titles, counts, resolution, speed, electrical or operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-sm334-ai4-ao2-12bit-0ke00-0ab0",
    shortDescription: sm334MlfbOnly0Ke00Copy,
    description: [sm334MlfbOnly0Ke00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:17Z",
      reviewedContentHash:
        "sha256:b8d05d32718ace7c27bba9c90964e672228b8960fa504062bb6e7a7f0fe390bf",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-s7-300-sm334-ai4-ao2-12bit-0ke00-0ab0; MLFB 6ES7334-0KE00-0AB0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7334-0KE00-0AB0: PM-approved Persian wording, punctuation and spacing, typed MLFB isolation, and the exact ورودی و خروجی آنالوگ wording in identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:18Z",
      reviewedContentHash:
        "sha256:b8d05d32718ace7c27bba9c90964e672228b8960fa504062bb6e7a7f0fe390bf",
      evidenceRef:
        "PM technical approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-s7-300-sm334-ai4-ao2-12bit-0ke00-0ab0; MLFB 6ES7334-0KE00-0AB0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed text from Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 6.17, printed p401. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for parsed material were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7334-0KE00-0AB0: PM-approved exact MLFB identity and mixed analog input and output module type only. Full titles, counts, resolution, speed, electrical or operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-sm334-ai4-ao2-12bit-0ke00-7ab0",
    shortDescription: siplusSm334MlfbOnly0Ke00Copy,
    description: [siplusSm334MlfbOnly0Ke00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:17Z",
      reviewedContentHash:
        "sha256:31c4b179029b64012767dae1d797942be038a1fd2864b31386de93e7c3941fbb",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-siplus-s7-300-sm334-ai4-ao2-12bit-0ke00-7ab0; MLFB 6AG1334-0KE00-7AB0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6AG1334-0KE00-7AB0: PM-approved Persian wording, punctuation and spacing, typed MLFB isolation, and the exact ورودی و خروجی آنالوگ wording in identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:18Z",
      reviewedContentHash:
        "sha256:31c4b179029b64012767dae1d797942be038a1fd2864b31386de93e7c3941fbb",
      evidenceRef:
        "PM technical approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-siplus-s7-300-sm334-ai4-ao2-12bit-0ke00-7ab0; MLFB 6AG1334-0KE00-7AB0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed text from Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf; section 1.7, printed p28. Siemens ST 70, 2023, SIPLUS SM 334; https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf; printed p5/104. Module Data section 6.17, printed p401 lists a separate SIPLUS -2AB0 order number and is not evidence for -7AB0. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for parsed material were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6AG1334-0KE00-7AB0: PM-approved exact MLFB identity and mixed analog input and output module type only. Full titles, counts, resolution, speed, electrical or operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-sm335-ai4-ao4-14bit-7hg01-0ab0",
    shortDescription: sm335MlfbOnly7Hg01Copy,
    description: [sm335MlfbOnly7Hg01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:17Z",
      reviewedContentHash:
        "sha256:5977e85f4e4304fe10efa342a31b69830981b800d55a7f2d7d6797a0915359a8",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-s7-300-sm335-ai4-ao4-14bit-7hg01-0ab0; MLFB 6ES7335-7HG01-0AB0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7335-7HG01-0AB0: PM-approved Persian wording, punctuation and spacing, typed MLFB isolation, and the exact ورودی و خروجی آنالوگ wording in identical short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-19T09:57:18Z",
      reviewedContentHash:
        "sha256:5977e85f4e4304fe10efa342a31b69830981b800d55a7f2d7d6797a0915359a8",
      evidenceRef:
        "PM technical approval in the supplied Batch 15 approval request; draft commit 55aafe89238e3c68dac886358e9d9fcda753b4a2; Product siemens-s7-300-sm335-ai4-ao4-14bit-7hg01-0ab0; MLFB 6ES7335-7HG01-0AB0; module type analog-io. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness indexed and parsed FAQ text from Siemens Front Connector Selection, V2.0, 15 October 2008, ID 23060726; https://cache.industry.siemens.com/dl/files/726/23060726/att_66628/v1/23060726_s7-300_kabel_und_zubehoer_zuordnung_stecker_baugruppe_e.pdf; section 1.3 Table 7, printed p13/16. The separate SM 335 manual request returned 403 in the reader and supplied no evidence. The usable indexed and parsed FAQ is a separate source. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status for parsed material were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7335-7HG01-0AB0: PM-approved exact MLFB identity and mixed analog input and output module type only. Full titles, counts, resolution, speed, electrical or operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-sm335-ai4-ao4-14bit-7hg02-0ab0",
    shortDescription: sm335MlfbOnly7Hg02Copy,
    description: [sm335MlfbOnly7Hg02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:48Z",
      reviewedContentHash:
        "sha256:7cea0b953bd3af82756492e0a6d31428d893fa98fbc0f8d139fb12a9af0ba08a",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-sm335-ai4-ao4-14bit-7hg02-0ab0; MLFB 6ES7335-7HG02-0AB0; module type mixed analog input and output. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7335-7HG02-0AB0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and the exact ورودی و خروجی آنالوگ suffix in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:56Z",
      reviewedContentHash:
        "sha256:7cea0b953bd3af82756492e0a6d31428d893fa98fbc0f8d139fb12a9af0ba08a",
      evidenceRef:
        "PM technical approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-sm335-ai4-ao4-14bit-7hg02-0ab0; MLFB 6ES7335-7HG02-0AB0; module type mixed analog input and output. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness indexed text and reader-returned Siemens Mall HTML from https://mall.industry.siemens.com/mall/en/se/Catalog/Product/6ES7335-7HG02-0AB0; indexed Siemens exact-product datasheet, printed p1/2, https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6ES7335-7HG02-0AB0. The separate datasheet request returned 403 in the reader and supplied no successful PDF read or parsed evidence. ST 70 2021 indexed corroboration at printed p5/255 is separate from its reader (400) Content length is too large: 25626498 error; that is a reader size limit, not a Siemens-origin HTTP status. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7335-7HG02-0AB0: PM-approved exact MLFB identity and mixed analog input and output module type only. Full titles, counts, High-Speed, sender/receiver behavior, temperature range, specifications, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-im360-3aa01-0aa0",
    shortDescription: im360MlfbOnly3Aa01Copy,
    description: [im360MlfbOnly3Aa01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:48Z",
      reviewedContentHash:
        "sha256:0943e72a22fb929d256cc74388c2d8be71ba36ccda3fbaf86ddb30a436d36001",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im360-3aa01-0aa0; MLFB 6ES7360-3AA01-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7360-3AA01-0AA0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and the exact رابط suffix in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:56Z",
      reviewedContentHash:
        "sha256:0943e72a22fb929d256cc74388c2d8be71ba36ccda3fbaf86ddb30a436d36001",
      evidenceRef:
        "PM technical approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im360-3aa01-0aa0; MLFB 6ES7360-3AA01-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness indexed and parsed text of Siemens SINUMERIK Safety Integrated, Description of Functions, edition 11.03, 6FC5297-6AB80-0BP2; section 2.9, Table 2-8, printed p2-42; https://cache.industry.siemens.com/dl/files/938/109474938/att_834764/v1/FBSI_1103_en.pdf. All four exact IM order numbers are listed separately. The failed support-hosted manual request returned 403 in the reader; that failed request supplied no parsed evidence and is distinct from the usable cache-hosted parsed manual. The three standard IM Mall requests also returned 403 in the reader. ST 70 2021 indexed corroboration at printed p5/255 is separate from its reader (400) Content length is too large: 25626498 error; that is a reader size limit, not a Siemens-origin HTTP status. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7360-3AA01-0AA0: PM-approved exact MLFB identity and interface module type only. Full titles, counts, High-Speed, sender/receiver behavior, temperature range, specifications, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-im361-3ca01-0aa0",
    shortDescription: im361MlfbOnly3Ca01Copy,
    description: [im361MlfbOnly3Ca01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:48Z",
      reviewedContentHash:
        "sha256:92d6f77bf7531bddcf2dba02d812931667ef58ea62c222e03571aab81a564570",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im361-3ca01-0aa0; MLFB 6ES7361-3CA01-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7361-3CA01-0AA0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and the exact رابط suffix in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:56Z",
      reviewedContentHash:
        "sha256:92d6f77bf7531bddcf2dba02d812931667ef58ea62c222e03571aab81a564570",
      evidenceRef:
        "PM technical approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im361-3ca01-0aa0; MLFB 6ES7361-3CA01-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness indexed and parsed text of Siemens SINUMERIK Safety Integrated, Description of Functions, edition 11.03, 6FC5297-6AB80-0BP2; section 2.9, Table 2-8, printed p2-42; https://cache.industry.siemens.com/dl/files/938/109474938/att_834764/v1/FBSI_1103_en.pdf. All four exact IM order numbers are listed separately. The failed support-hosted manual request returned 403 in the reader; that failed request supplied no parsed evidence and is distinct from the usable cache-hosted parsed manual. The three standard IM Mall requests also returned 403 in the reader. ST 70 2021 indexed corroboration at printed p5/255 is separate from its reader (400) Content length is too large: 25626498 error; that is a reader size limit, not a Siemens-origin HTTP status. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7361-3CA01-0AA0: PM-approved exact MLFB identity and interface module type only. Full titles, counts, High-Speed, sender/receiver behavior, temperature range, specifications, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-im365-0ba01-0aa0",
    shortDescription: im365MlfbOnly0Ba01Copy,
    description: [im365MlfbOnly0Ba01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:48Z",
      reviewedContentHash:
        "sha256:ba8f2857a26fc682b7d4909ad2eced3802f6d5f74d60d5ce4c5bacfda1aaba7d",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im365-0ba01-0aa0; MLFB 6ES7365-0BA01-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7365-0BA01-0AA0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and the exact رابط suffix in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:56Z",
      reviewedContentHash:
        "sha256:ba8f2857a26fc682b7d4909ad2eced3802f6d5f74d60d5ce4c5bacfda1aaba7d",
      evidenceRef:
        "PM technical approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im365-0ba01-0aa0; MLFB 6ES7365-0BA01-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness indexed and parsed text of Siemens SINUMERIK Safety Integrated, Description of Functions, edition 11.03, 6FC5297-6AB80-0BP2; section 2.9, Table 2-8, printed p2-42; https://cache.industry.siemens.com/dl/files/938/109474938/att_834764/v1/FBSI_1103_en.pdf. All four exact IM order numbers are listed separately. The failed support-hosted manual request returned 403 in the reader; that failed request supplied no parsed evidence and is distinct from the usable cache-hosted parsed manual. The three standard IM Mall requests also returned 403 in the reader. ST 70 2021 indexed corroboration at printed p5/255 is separate from its reader (400) Content length is too large: 25626498 error; that is a reader size limit, not a Siemens-origin HTTP status. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7365-0BA01-0AA0: PM-approved exact MLFB identity and interface module type only. Full titles, counts, High-Speed, sender/receiver behavior, temperature range, specifications, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-im365-0ba81-0aa0",
    shortDescription: im365MlfbOnly0Ba81Copy,
    description: [im365MlfbOnly0Ba81Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:48Z",
      reviewedContentHash:
        "sha256:d4f700afe1d6cbf46f2f4e980cb225f3c8af7d894b74a9cdaaa8b6a6db064191",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im365-0ba81-0aa0; MLFB 6ES7365-0BA81-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6ES7365-0BA81-0AA0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and the exact رابط suffix in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T10:15:56Z",
      reviewedContentHash:
        "sha256:d4f700afe1d6cbf46f2f4e980cb225f3c8af7d894b74a9cdaaa8b6a6db064191",
      evidenceRef:
        "PM technical approval in the supplied Batch 16 approval request; draft commit 64be5ce1cf8f1787a556029844130c0d6d88b2cd; Product siemens-s7-300-im365-0ba81-0aa0; MLFB 6ES7365-0BA81-0AA0; module type interface. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness indexed and parsed text of Siemens SINUMERIK Safety Integrated, Description of Functions, edition 11.03, 6FC5297-6AB80-0BP2; section 2.9, Table 2-8, printed p2-42; https://cache.industry.siemens.com/dl/files/938/109474938/att_834764/v1/FBSI_1103_en.pdf. All four exact IM order numbers are listed separately. The failed support-hosted manual request returned 403 in the reader; that failed request supplied no parsed evidence and is distinct from the usable cache-hosted parsed manual. The three standard IM Mall requests also returned 403 in the reader. ST 70 2021 indexed corroboration at printed p5/255 is separate from its reader (400) Content length is too large: 25626498 error; that is a reader size limit, not a Siemens-origin HTTP status. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note: "6ES7365-0BA81-0AA0: PM-approved exact MLFB identity and interface module type only. Full titles, counts, High-Speed, sender/receiver behavior, temperature range, specifications, operating characteristics, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-im365-0ba01-2aa0",
    shortDescription: siplusIm365MlfbOnly2Aa0Copy,
    description: [siplusIm365MlfbOnly2Aa0Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:06Z",
      reviewedContentHash:
        "sha256:9bc2e9c4ac070faef6a49208c79226fb5eeeca5e77cc3f2281fef0f236eb4946",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-siplus-s7-300-im365-0ba01-2aa0; MLFB 6AG1365-0BA01-2AA0; product type interface module. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6AG1365-0BA01-2AA0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:12Z",
      reviewedContentHash:
        "sha256:9bc2e9c4ac070faef6a49208c79226fb5eeeca5e77cc3f2281fef0f236eb4946",
      evidenceRef:
        "PM technical approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-siplus-s7-300-im365-0ba01-2aa0; MLFB 6AG1365-0BA01-2AA0; product type interface module. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed text from Siemens S7-300 Module Data, 05/2022, A5E00105505-AK; section 1.7 Table 1-2, printed p27, and section 8.4, printed p431; https://cache.industry.siemens.com/dl/files/629/8859629/att_55794/v1/s7300_module_data_manual_en-US_en-US.pdf. The separate canonical Mall reader request returned 403; that failure is distinct from the usable parsed manual. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note:
        "6AG1365-0BA01-2AA0: PM-approved exact MLFB identity and interface module only. Full titles, counts, motion-control behavior, interface standards, electrical specifications, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-im174-0aa10-0aa0",
    shortDescription: im174MlfbOnly0Aa10Copy,
    description: [im174MlfbOnly0Aa10Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:06Z",
      reviewedContentHash:
        "sha256:7646442547fe6d820467f951a5da2a2bf3d692dde9de9f1fb8dd876367692a7b",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-im174-0aa10-0aa0; MLFB 6ES7174-0AA10-0AA0; product type interface module. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7174-0AA10-0AA0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:12Z",
      reviewedContentHash:
        "sha256:7646442547fe6d820467f951a5da2a2bf3d692dde9de9f1fb8dd876367692a7b",
      evidenceRef:
        "PM technical approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-im174-0aa10-0aa0; MLFB 6ES7174-0AA10-0AA0; product type interface module. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness indexed-only text from Siemens S7 Easy Motion Control - Driver Blocks for SINAMICS and IM174, V1.0, Entry 40787611, Table 1-1, printed p4; https://support.industry.siemens.com/cs/attachments/40787611/40787611_EMC_additional_Drivers_en.pdf. The separate direct PDF reader request returned 403; no successful parsed read was observed. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note:
        "6ES7174-0AA10-0AA0: PM-approved exact MLFB identity and interface module only. Full titles, counts, motion-control behavior, interface standards, electrical specifications, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-im178-4-4bh00-0ae0",
    shortDescription: im1784MlfbOnly4Bh00Copy,
    description: [im1784MlfbOnly4Bh00Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:06Z",
      reviewedContentHash:
        "sha256:d5008ca2271b6562097b90c0fc3b4de2891ea3bad7069ea9b530ee7eeb0c8c4f",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-im178-4-4bh00-0ae0; MLFB 6ES7178-4BH00-0AE0; product type drive interface module. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7178-4BH00-0AE0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:12Z",
      reviewedContentHash:
        "sha256:d5008ca2271b6562097b90c0fc3b4de2891ea3bad7069ea9b530ee7eeb0c8c4f",
      evidenceRef:
        "PM technical approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-im178-4-4bh00-0ae0; MLFB 6ES7178-4BH00-0AE0; product type drive interface module. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed German IM 178-4 Drive Interface manual C79000-G7000-C178-01, unnumbered cover and printed p1-1; https://cache.industry.siemens.com/dl/files/389/1117389/att_22592/v1/IM1784_d.pdf. Parsed English C79000-G7076-C178-01, printed p1-1, corroborates exact identity; https://cache.industry.siemens.com/dl/files/389/1117389/att_22595/v1/IM1784_e.pdf. The separate support-hosted English reader request returned 403; that failure is distinct from the usable cache-hosted parsed manuals. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note:
        "6ES7178-4BH00-0AE0: PM-approved exact MLFB identity and drive interface module only. Full titles, counts, motion-control behavior, interface standards, electrical specifications, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp340-rs232-1ah02-0ae0",
    shortDescription: cp340MlfbOnly1Ah02Copy,
    description: [cp340MlfbOnly1Ah02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:06Z",
      reviewedContentHash:
        "sha256:21a6c7208281c57c32f9963efbe3453f38085adac45faf7bf82b1656d194c747",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-cp340-rs232-1ah02-0ae0; MLFB 6ES7340-1AH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7340-1AH02-0AE0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:12Z",
      reviewedContentHash:
        "sha256:21a6c7208281c57c32f9963efbe3453f38085adac45faf7bf82b1656d194c747",
      evidenceRef:
        "PM technical approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-cp340-rs232-1ah02-0ae0; MLFB 6ES7340-1AH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed text from Siemens PtP coupling and configuration of CP 340, 04/2011, A5E00369892-03; section 1.1 Table 1-1, printed p11; https://cache.industry.siemens.com/dl/files/332/1137332/att_24649/v1/s7300_cp340_manual_en_en-US.pdf. Both CP order numbers are listed separately as communication-processor variants. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note:
        "6ES7340-1AH02-0AE0: PM-approved exact MLFB identity and communication processor only. Full titles, counts, motion-control behavior, interface standards, electrical specifications, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp340-tty-1bh02-0ae0",
    shortDescription: cp340MlfbOnly1Bh02Copy,
    description: [cp340MlfbOnly1Bh02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:06Z",
      reviewedContentHash:
        "sha256:63fa7ba48908fa7905aadcc489f1e552c4253aeca40bd440dea3ed69c6ef2b1a",
      evidenceRef:
        "PM linguistic approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-cp340-tty-1bh02-0ae0; MLFB 6ES7340-1BH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7340-1BH02-0AE0: PM-approved exact Persian wording, punctuation and spacing, typed MLFB isolation, and identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T13:07:12Z",
      reviewedContentHash:
        "sha256:63fa7ba48908fa7905aadcc489f1e552c4253aeca40bd440dea3ed69c6ef2b1a",
      evidenceRef:
        "PM technical approval in the supplied Batch 17 approval request; draft commit 65b6682a2471e502a63227e333bbf1c3a58c686b; Product siemens-s7-300-cp340-tty-1bh02-0ae0; MLFB 6ES7340-1BH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness parsed text from Siemens PtP coupling and configuration of CP 340, 04/2011, A5E00369892-03; section 1.1 Table 1-1, printed p11; https://cache.industry.siemens.com/dl/files/332/1137332/att_24649/v1/s7300_cp340_manual_en_en-US.pdf. Both CP order numbers are listed separately as communication-processor variants. Printed pages are not assumed viewer indices. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. No fresh retrieval or lifecycle verification.",
      note:
        "6ES7340-1BH02-0AE0: PM-approved exact MLFB identity and communication processor only. Full titles, counts, motion-control behavior, interface standards, electrical specifications, compatibility, certification, lifecycle and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp340-rs422-485-1ch02-0ae0",
    shortDescription: cp340MlfbOnly1Ch02Copy,
    description: [cp340MlfbOnly1Ch02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:aba8acd2bef88ef918679ddbf9d386cf93edf2811e3ddb8ee9a486454b23d69e",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp340-rs422-485-1ch02-0ae0; MLFB 6ES7340-1CH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7340-1CH02-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:aba8acd2bef88ef918679ddbf9d386cf93edf2811e3ddb8ee9a486454b23d69e",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp340-rs422-485-1ch02-0ae0; MLFB 6ES7340-1CH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E1: Siemens CP 340 manual, Table 1-1, printed p11; reused parsed readiness text; https://cache.industry.siemens.com/dl/files/332/1137332/att_24649/v1/s7300_cp340_manual_en_en-US.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6ES7340-1CH02-0AE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp341-rs232-1ah01-0ae0",
    shortDescription: cp341MlfbOnly1Ah01Copy,
    description: [cp341MlfbOnly1Ah01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:6f09a7720bdd3e80297ff389346d4d855e6c31a98fa58cb257695781e21244da",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs232-1ah01-0ae0; MLFB 6ES7341-1AH01-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7341-1AH01-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:6f09a7720bdd3e80297ff389346d4d855e6c31a98fa58cb257695781e21244da",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs232-1ah01-0ae0; MLFB 6ES7341-1AH01-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E2: Siemens application document, Table 2-7; reused parsed readiness text; https://support.industry.siemens.com/cs/attachments/25545680/25545680_sms_md720-3_library_v13_v1_0_en.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6ES7341-1AH01-0AE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp341-rs232-1ah02-0ae0",
    shortDescription: cp341MlfbOnly1Ah02Copy,
    description: [cp341MlfbOnly1Ah02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:55ee921e9c25f37520ba51943fa55a2340f108b5293ca71665bed033b0df7e4d",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs232-1ah02-0ae0; MLFB 6ES7341-1AH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7341-1AH02-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:55ee921e9c25f37520ba51943fa55a2340f108b5293ca71665bed033b0df7e4d",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs232-1ah02-0ae0; MLFB 6ES7341-1AH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E3: Siemens CP 341 manual, Table 1-1, printed p11; reused parsed readiness text. The three exact 02 order numbers are distinct from the 01 variants and are not substituted for them. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6ES7341-1AH02-0AE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp341-tty-1bh01-0ae0",
    shortDescription: cp341MlfbOnly1Bh01Copy,
    description: [cp341MlfbOnly1Bh01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:c391cd43cb1f39709f582c559fb1eeb4a7a06dfd792e39a7445c953e113fd453",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-tty-1bh01-0ae0; MLFB 6ES7341-1BH01-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7341-1BH01-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:c391cd43cb1f39709f582c559fb1eeb4a7a06dfd792e39a7445c953e113fd453",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-tty-1bh01-0ae0; MLFB 6ES7341-1BH01-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E4: Siemens SiePortal exact entry 6ES7341-1BH01-0AE0; reused indexed-only readiness text. Indexed text is not a parsed document read. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6ES7341-1BH01-0AE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp341-tty-1bh02-0ae0",
    shortDescription: cp341MlfbOnly1Bh02Copy,
    description: [cp341MlfbOnly1Bh02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:eb75b535beed231d7ffb26c0050e589c602155b91d7f9528ed0c7d101d7c1648",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-tty-1bh02-0ae0; MLFB 6ES7341-1BH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7341-1BH02-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:eb75b535beed231d7ffb26c0050e589c602155b91d7f9528ed0c7d101d7c1648",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-tty-1bh02-0ae0; MLFB 6ES7341-1BH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E3: Siemens CP 341 manual, Table 1-1, printed p11; reused parsed readiness text. The three exact 02 order numbers are distinct from the 01 variants and are not substituted for them. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6ES7341-1BH02-0AE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp341-rs422-485-1ch01-0ae0",
    shortDescription: cp341MlfbOnly1Ch01Copy,
    description: [cp341MlfbOnly1Ch01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:3bd9511024575a27995e6a1bbafaabb461c44564af5fd67421ac50cef66e0218",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs422-485-1ch01-0ae0; MLFB 6ES7341-1CH01-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7341-1CH01-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:3bd9511024575a27995e6a1bbafaabb461c44564af5fd67421ac50cef66e0218",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs422-485-1ch01-0ae0; MLFB 6ES7341-1CH01-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E5: Siemens SiePortal exact entry 6ES7341-1CH01-0AE0; reused indexed-only readiness text. Indexed text is not a parsed document read. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6ES7341-1CH01-0AE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp341-rs422-485-1ch02-0ae0",
    shortDescription: cp341MlfbOnly1Ch02Copy,
    description: [cp341MlfbOnly1Ch02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:bb7b8ec933cbfdb272082cdfd52f42140f0cf6b2b3ef5ce9d9b8b4483104da8f",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs422-485-1ch02-0ae0; MLFB 6ES7341-1CH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6ES7341-1CH02-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:bb7b8ec933cbfdb272082cdfd52f42140f0cf6b2b3ef5ce9d9b8b4483104da8f",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp341-rs422-485-1ch02-0ae0; MLFB 6ES7341-1CH02-0AE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E3: Siemens CP 341 manual, Table 1-1, printed p11; reused parsed readiness text. The three exact 02 order numbers are distinct from the 01 variants and are not substituted for them. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6ES7341-1CH02-0AE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp342-5-da01-0xe0",
    shortDescription: cp3425MlfbOnly5Da01Copy,
    description: [cp3425MlfbOnly5Da01Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:f0c2854befb74fd5074f7ecb51cb9fdfc60c62ebb05230b9024cfa6032c8b1de",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp342-5-da01-0xe0; MLFB 6GK7342-5DA01-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6GK7342-5DA01-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:f0c2854befb74fd5074f7ecb51cb9fdfc60c62ebb05230b9024cfa6032c8b1de",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp342-5-da01-0xe0; MLFB 6GK7342-5DA01-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E6: Siemens CP 342-5 manual, section 1.6.1, printed p21; reused parsed readiness text; https://support.industry.siemens.com/cs/attachments/67225941/HY_S7-CPs-PB_76.pdf. All three exact 5DA order numbers remain distinct. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6GK7342-5DA01-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp342-5-da02-0xe0",
    shortDescription: cp3425MlfbOnly5Da02Copy,
    description: [cp3425MlfbOnly5Da02Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:14af9845640ae4ea389a52a7db7dde5f85496da3971aedeba8d1428f97970add",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp342-5-da02-0xe0; MLFB 6GK7342-5DA02-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6GK7342-5DA02-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:14af9845640ae4ea389a52a7db7dde5f85496da3971aedeba8d1428f97970add",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp342-5-da02-0xe0; MLFB 6GK7342-5DA02-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E6: Siemens CP 342-5 manual, section 1.6.1, printed p21; reused parsed readiness text; https://support.industry.siemens.com/cs/attachments/67225941/HY_S7-CPs-PB_76.pdf. All three exact 5DA order numbers remain distinct. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6GK7342-5DA02-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp342-5-da03-0xe0",
    shortDescription: cp3425MlfbOnly5Da03Copy,
    description: [cp3425MlfbOnly5Da03Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:07Z",
      reviewedContentHash:
        "sha256:1722e4274119a55e66faa33cbd3f44ab63d669554bc8ed4e428809711f2a1a3a",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp342-5-da03-0xe0; MLFB 6GK7342-5DA03-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note:
        "6GK7342-5DA03-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-20T14:14:12Z",
      reviewedContentHash:
        "sha256:1722e4274119a55e66faa33cbd3f44ab63d669554bc8ed4e428809711f2a1a3a",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 18 approval request; draft commit 501d607b7f141317cc72c39ceac94df9107a2c5e; Product siemens-s7-300-cp342-5-da03-0xe0; MLFB 6GK7342-5DA03-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E6: Siemens CP 342-5 manual, section 1.6.1, printed p21; reused parsed readiness text; https://support.industry.siemens.com/cs/attachments/67225941/HY_S7-CPs-PB_76.pdf. All three exact 5DA order numbers remain distinct. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED.",
      note:
        "6GK7342-5DA03-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Interface, performance, compatibility, lifecycle, certification and availability claims remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp342-5-fo-df00-0xe0",
    shortDescription: batch19Position135Copy,
    description: [batch19Position135Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:8a10bbefa9b9dfcba577ee23d8e88e514f94efeb3042f261c079f28d6f4b212d",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp342-5-fo-df00-0xe0; MLFB 6GK7342-5DF00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7342-5DF00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:8a10bbefa9b9dfcba577ee23d8e88e514f94efeb3042f261c079f28d6f4b212d",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp342-5-fo-df00-0xe0; MLFB 6GK7342-5DF00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness A: Siemens February 2025 supplier declaration, CP300 table, printed p12; reused parsed readiness text; identity/type only; https://cache.industry.siemens.com/dl/files/142/109983142/att_1315774/v1/c02-suppliers_declaration_of_conformity_2025-02-05.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7342-5DF00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-cp342-5-da03-7xe0",
    shortDescription: batch19Position136Copy,
    description: [batch19Position136Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:8bca868dafcd12e26879a31eb0464245218ba1b0d4a812a8f38feae971d402d1",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-siplus-s7-300-cp342-5-da03-7xe0; MLFB 6AG1342-5DA03-7XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6AG1342-5DA03-7XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:8bca868dafcd12e26879a31eb0464245218ba1b0d4a812a8f38feae971d402d1",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-siplus-s7-300-cp342-5-da03-7xe0; MLFB 6AG1342-5DA03-7XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness B: Siemens ST 70 (2021), SIPLUS CP 342-5 ordering data; printed page unestablished; reused indexed-only readiness text; not a parsed document read; https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf. The exact SIPLUS 6AG order number is independently supported; no standard CP 342-5 code is substituted. Indexed text is not a parsed document read. Printed page is unestablished. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6AG1342-5DA03-7XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-ex11-0xe0",
    shortDescription: batch19Position137Copy,
    description: [batch19Position137Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:7c51652d24a1e3dfa619a7c81abdb15e164b5ae572c6ac0a17412156e5655d50",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-ex11-0xe0; MLFB 6GK7343-1EX11-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1EX11-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:7c51652d24a1e3dfa619a7c81abdb15e164b5ae572c6ac0a17412156e5655d50",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-ex11-0xe0; MLFB 6GK7343-1EX11-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness C: Siemens CP 343-1 manual, 02/2003, cover and printed pB1–5; reused parsed readiness text; https://cache.industry.siemens.com/dl/files/308/8777308/att_39695/v1/ghb3431_e.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-1EX11-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-ex21-0xe0",
    shortDescription: batch19Position138Copy,
    description: [batch19Position138Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:eb4c9ad10b1147ae31a3fae2e60b5d86d819dedf0ad4524fec659914c5e34f6a",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-ex21-0xe0; MLFB 6GK7343-1EX21-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1EX21-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:eb4c9ad10b1147ae31a3fae2e60b5d86d819dedf0ad4524fec659914c5e34f6a",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-ex21-0xe0; MLFB 6GK7343-1EX21-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness D: Siemens LCom manual, 02/2013, section 1.4 Table 1–1 CP types, printed p29; reused parsed readiness text; https://cache.industry.siemens.com/dl/files/385/48955385/att_10839/v2/lcom_communication_library_simatic_v1_2.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-1EX21-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-ex30-0xe0",
    shortDescription: batch19Position139Copy,
    description: [batch19Position139Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:1ecd4cbfd29c2c1155c9ee9ba4910f600484db58b8d7079f024da0d93b5a4c3c",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-ex30-0xe0; MLFB 6GK7343-1EX30-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1EX30-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:1ecd4cbfd29c2c1155c9ee9ba4910f600484db58b8d7079f024da0d93b5a4c3c",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-ex30-0xe0; MLFB 6GK7343-1EX30-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness D: Siemens LCom manual, 02/2013, section 1.4 Table 1–1 CP types, printed p29; reused parsed readiness text; https://cache.industry.siemens.com/dl/files/385/48955385/att_10839/v2/lcom_communication_library_simatic_v1_2.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-1EX30-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-lean-cx10-0xe0",
    shortDescription: batch19Position140Copy,
    description: [batch19Position140Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:7136ddd83d4ffe861db78cc932cc1952e9547d30b1a42da77737c0d02c5c5eff",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-lean-cx10-0xe0; MLFB 6GK7343-1CX10-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1CX10-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:7136ddd83d4ffe861db78cc932cc1952e9547d30b1a42da77737c0d02c5c5eff",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-lean-cx10-0xe0; MLFB 6GK7343-1CX10-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness D: Siemens LCom manual, 02/2013, section 1.4 Table 1–1 CP types, printed p29; reused parsed readiness text; https://cache.industry.siemens.com/dl/files/385/48955385/att_10839/v2/lcom_communication_library_simatic_v1_2.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-1CX10-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-advanced-gx30-0xe0",
    shortDescription: batch19Position141Copy,
    description: [batch19Position141Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:897acc1cae3276fcc331b67cda48c8b779fb82ee2e3c9439a8d364620631603d",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-advanced-gx30-0xe0; MLFB 6GK7343-1GX30-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1GX30-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:897acc1cae3276fcc331b67cda48c8b779fb82ee2e3c9439a8d364620631603d",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-advanced-gx30-0xe0; MLFB 6GK7343-1GX30-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness D: Siemens LCom manual, 02/2013, section 1.4 Table 1–1 CP types, printed p29; reused parsed readiness text; https://cache.industry.siemens.com/dl/files/385/48955385/att_10839/v2/lcom_communication_library_simatic_v1_2.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-1GX30-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-advanced-gx31-0xe0",
    shortDescription: batch19Position142Copy,
    description: [batch19Position142Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:e23e8f722fc337c9c9c9fc20861f3a53b489369e3ed7dc0d928a756c65660aa2",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-advanced-gx31-0xe0; MLFB 6GK7343-1GX31-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1GX31-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:e23e8f722fc337c9c9c9fc20861f3a53b489369e3ed7dc0d928a756c65660aa2",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-1-advanced-gx31-0xe0; MLFB 6GK7343-1GX31-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness D: Siemens LCom manual, 02/2013, section 1.4 Table 1–1 CP types, printed p29; reused parsed readiness text; https://cache.industry.siemens.com/dl/files/385/48955385/att_10839/v2/lcom_communication_library_simatic_v1_2.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-1GX31-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-5-fa00-0xe0",
    shortDescription: batch19Position143Copy,
    description: [batch19Position143Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:70f50596cc143e6d61be0b890a42961e3bdf786067a5ec8e4efbd9a4b2b935d5",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-5-fa00-0xe0; MLFB 6GK7343-5FA00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-5FA00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:70f50596cc143e6d61be0b890a42961e3bdf786067a5ec8e4efbd9a4b2b935d5",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-5-fa00-0xe0; MLFB 6GK7343-5FA00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E: Siemens CP 343-5 manual, 05/2023; FA00 section 5.1.1 printed p23; FA01 printed pp3 and 23; reused parsed readiness text; exact MLFB and type only; https://cache.industry.siemens.com/dl/files/841/8778841/att_1143234/v1/GHB_CP343-5_76.pdf. FA00 and FA01 are separate exact identities; no FA01 characteristics are transferred to FA00. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-5FA00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-5-fa01-0xe0",
    shortDescription: batch19Position144Copy,
    description: [batch19Position144Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:16.592Z",
      reviewedContentHash:
        "sha256:e7117ea60b88d95799b82a10acca66e54f1f17a00abe30be4374ab4a514c3f43",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-5-fa01-0xe0; MLFB 6GK7343-5FA01-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-5FA01-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-21T19:34:43.097Z",
      reviewedContentHash:
        "sha256:e7117ea60b88d95799b82a10acca66e54f1f17a00abe30be4374ab4a514c3f43",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 19 approval request; draft commit 4a36081e61e9a2ea3fe6e9d403b1edac053f1184; Product siemens-s7-300-cp343-5-fa01-0xe0; MLFB 6GK7343-5FA01-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E: Siemens CP 343-5 manual, 05/2023; FA00 section 5.1.1 printed p23; FA01 printed pp3 and 23; reused parsed readiness text; exact MLFB and type only; https://cache.industry.siemens.com/dl/files/841/8778841/att_1143234/v1/GHB_CP343-5_76.pdf. FA00 and FA01 are separate exact identities; no FA01 characteristics are transferred to FA00. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reported reader 403s, the ST 70 reader size limit (25,626,498 bytes), and the GX30 JavaScript shell are distinct from usable evidence.",
      note: "6GK7343-5FA01-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-2-ah00-0xa0",
    shortDescription: batch20Position145Copy,
    description: [batch20Position145Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:6ec21d4284b83227075b250107e828f28a528048f6d24cda84cf8ba97211535c",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2-ah00-0xa0; MLFB 6GK7343-2AH00-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-2AH00-0XA0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:6ec21d4284b83227075b250107e828f28a528048f6d24cda84cf8ba97211535c",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2-ah00-0xa0; MLFB 6GK7343-2AH00-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness A: PCS 7 AS-Interface Library V9.0 SP2, section 1.7.2 Supported modules, printed p19 (four exact identities); AS-Interface system manual, section 6.1.3.2, printed p94 (AH00/AH10 type); reused parsed library text; system-manual type evidence is indexed-only, not a parsed read; https://cache.industry.siemens.com/dl/files/336/109773336/att_1004103/v1/manual_asi_pcs7_library_v90sp2_en-US.pdf?download=true; https://cache.industry.siemens.com/dl/files/840/26250840/att_109960/v1/AS-Interface_System-Manual_2008-11_X-2010-09_en-US.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-2AH00-0XA0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-2-ah01-0xa0",
    shortDescription: batch20Position146Copy,
    description: [batch20Position146Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:7bbc35c13b6d09501a026d8691b7b4cd733cdcf3d1925f80909483f8fac64fb5",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2-ah01-0xa0; MLFB 6GK7343-2AH01-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-2AH01-0XA0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:7bbc35c13b6d09501a026d8691b7b4cd733cdcf3d1925f80909483f8fac64fb5",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2-ah01-0xa0; MLFB 6GK7343-2AH01-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness A: PCS 7 AS-Interface Library V9.0 SP2, section 1.7.2 Supported modules, printed p19 (four exact identities); AS-Interface system manual, section 6.1.3.2, printed p94 (AH00/AH10 type); reused parsed library text; system-manual type evidence is indexed-only, not a parsed read; https://cache.industry.siemens.com/dl/files/336/109773336/att_1004103/v1/manual_asi_pcs7_library_v90sp2_en-US.pdf?download=true; https://cache.industry.siemens.com/dl/files/840/26250840/att_109960/v1/AS-Interface_System-Manual_2008-11_X-2010-09_en-US.pdf. Reused readiness B: Siemens IC 10 (2025), selection and ordering data, printed p2/40 (CP 343-2 AH01 and CP 343-2P AH11 type); reused indexed-only readiness text; not a parsed document read; https://cache.industry.siemens.com/dl/files/994/109771994/att_1311260/v1/SIRIUS_IC10_chap02_English_2025_202501240945406042.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-2AH01-0XA0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-2p-ah10-0xa0",
    shortDescription: batch20Position147Copy,
    description: [batch20Position147Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:0b5f9facca8df37c940cdc94e91ad4260c7e2e980b4b437847a9e5c73c284b2e",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2p-ah10-0xa0; MLFB 6GK7343-2AH10-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-2AH10-0XA0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:0b5f9facca8df37c940cdc94e91ad4260c7e2e980b4b437847a9e5c73c284b2e",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2p-ah10-0xa0; MLFB 6GK7343-2AH10-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness A: PCS 7 AS-Interface Library V9.0 SP2, section 1.7.2 Supported modules, printed p19 (four exact identities); AS-Interface system manual, section 6.1.3.2, printed p94 (AH00/AH10 type); reused parsed library text; system-manual type evidence is indexed-only, not a parsed read; https://cache.industry.siemens.com/dl/files/336/109773336/att_1004103/v1/manual_asi_pcs7_library_v90sp2_en-US.pdf?download=true; https://cache.industry.siemens.com/dl/files/840/26250840/att_109960/v1/AS-Interface_System-Manual_2008-11_X-2010-09_en-US.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-2AH10-0XA0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-2p-ah11-0xa0",
    shortDescription: batch20Position148Copy,
    description: [batch20Position148Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:e074ff6ed8b1e2944502fdfe868a73ddef692e39dfe0189cd05c259cc1375930",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2p-ah11-0xa0; MLFB 6GK7343-2AH11-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-2AH11-0XA0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:e074ff6ed8b1e2944502fdfe868a73ddef692e39dfe0189cd05c259cc1375930",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-2p-ah11-0xa0; MLFB 6GK7343-2AH11-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness A: PCS 7 AS-Interface Library V9.0 SP2, section 1.7.2 Supported modules, printed p19 (four exact identities); AS-Interface system manual, section 6.1.3.2, printed p94 (AH00/AH10 type); reused parsed library text; system-manual type evidence is indexed-only, not a parsed read; https://cache.industry.siemens.com/dl/files/336/109773336/att_1004103/v1/manual_asi_pcs7_library_v90sp2_en-US.pdf?download=true; https://cache.industry.siemens.com/dl/files/840/26250840/att_109960/v1/AS-Interface_System-Manual_2008-11_X-2010-09_en-US.pdf. Reused readiness B: Siemens IC 10 (2025), selection and ordering data, printed p2/40 (CP 343-2 AH01 and CP 343-2P AH11 type); reused indexed-only readiness text; not a parsed document read; https://cache.industry.siemens.com/dl/files/994/109771994/att_1311260/v1/SIRIUS_IC10_chap02_English_2025_202501240945406042.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-2AH11-0XA0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp342-2-ah00-0xa0",
    shortDescription: batch20Position149Copy,
    description: [batch20Position149Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:4344cfdc77d02e1e21104238889943752cbf04fdb8217c7f0e52dfdfc66b1000",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp342-2-ah00-0xa0; MLFB 6GK7342-2AH00-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7342-2AH00-0XA0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:4344cfdc77d02e1e21104238889943752cbf04fdb8217c7f0e52dfdfc66b1000",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp342-2-ah00-0xa0; MLFB 6GK7342-2AH00-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness C: Released Modules V8.0, section 13.2, printed p77 (both CP 342-2 identities); CP 342-2 manual, printed pA-1 (AH00) and pC-1 (product type); reused parsed readiness text; CP 342-2 glossary establishes type, without transferring AH00 characteristics to AH01; https://cache.industry.siemens.com/dl/files/475/61187475/att_62477/v1/S7pcshwb_en-US.pdf; https://cache.industry.siemens.com/dl/files/328/1123328/att_80869/v1/CP342_e.pdf?download=true. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7342-2AH00-0XA0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp342-2-ah01-0xa0",
    shortDescription: batch20Position150Copy,
    description: [batch20Position150Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:e9d6ae394bda5f9796f7f4191b1eadb69680c85a1caf8ce788f5dab4aaede64f",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp342-2-ah01-0xa0; MLFB 6GK7342-2AH01-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7342-2AH01-0XA0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:e9d6ae394bda5f9796f7f4191b1eadb69680c85a1caf8ce788f5dab4aaede64f",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp342-2-ah01-0xa0; MLFB 6GK7342-2AH01-0XA0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness C: Released Modules V8.0, section 13.2, printed p77 (both CP 342-2 identities); CP 342-2 manual, printed pA-1 (AH00) and pC-1 (product type); reused parsed readiness text; CP 342-2 glossary establishes type, without transferring AH00 characteristics to AH01; https://cache.industry.siemens.com/dl/files/475/61187475/att_62477/v1/S7pcshwb_en-US.pdf; https://cache.industry.siemens.com/dl/files/328/1123328/att_80869/v1/CP342_e.pdf?download=true. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7342-2AH01-0XA0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-iso-ba00-0xe0",
    shortDescription: batch20Position151Copy,
    description: [batch20Position151Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:d3c8c1652d0daf8f1f8fafd5f3d7c492214cd7906a33fe48950e4b3221969f72",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1-iso-ba00-0xe0; MLFB 6GK7343-1BA00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1BA00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:d3c8c1652d0daf8f1f8fafd5f3d7c492214cd7906a33fe48950e4b3221969f72",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1-iso-ba00-0xe0; MLFB 6GK7343-1BA00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness D: Exact BA00 Siemens SiePortal entry (type); Siemens routing overview, printed p1/2 (exact identity); reused indexed-only SiePortal type text and parsed routing-overview identity text; https://sieportal.siemens.com/en-ww/products-services/detail/6GK7343-1BA00-0XE0?tree=CatalogTree; https://cache.industry.siemens.com/dl/files/459/584459/att_109849/v7/584459_overview_cps_en.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-1BA00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1it-gx00-0xe0",
    shortDescription: batch20Position152Copy,
    description: [batch20Position152Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:50dee404b38d6776774cfd358b2cf9e59318b537fd5eb846ffc97a8e367e3173",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1it-gx00-0xe0; MLFB 6GK7343-1GX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1GX00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:50dee404b38d6776774cfd358b2cf9e59318b537fd5eb846ffc97a8e367e3173",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1it-gx00-0xe0; MLFB 6GK7343-1GX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E: Siemens CP 343-1 IT manual, 06/2003, cover and printed ppB3-5/B3-22; GX00 predecessor is separately identified in section 7.2, pB3-22; reused parsed readiness text; GX00, GX11 and GX20 remain distinct, without transfer of newer characteristics to GX00; https://cache.industry.siemens.com/dl/files/544/8776544/att_104755/v1/ghb3431it_e.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-1GX00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1it-gx11-0xe0",
    shortDescription: batch20Position153Copy,
    description: [batch20Position153Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:948ae7bdabeee1f3189079888ecd7347e6115678b071de033dfc9fb2a57d6904",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1it-gx11-0xe0; MLFB 6GK7343-1GX11-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1GX11-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:948ae7bdabeee1f3189079888ecd7347e6115678b071de033dfc9fb2a57d6904",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1it-gx11-0xe0; MLFB 6GK7343-1GX11-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E: Siemens CP 343-1 IT manual, 06/2003, cover and printed ppB3-5/B3-22; GX00 predecessor is separately identified in section 7.2, pB3-22; reused parsed readiness text; GX00, GX11 and GX20 remain distinct, without transfer of newer characteristics to GX00; https://cache.industry.siemens.com/dl/files/544/8776544/att_104755/v1/ghb3431it_e.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-1GX11-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1it-gx20-0xe0",
    shortDescription: batch20Position154Copy,
    description: [batch20Position154Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:22.991Z",
      reviewedContentHash:
        "sha256:6a9b8d5ebeca94afbf10ad0796b2c13347a69d28631727ae6ed14b4210a1f6f3",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1it-gx20-0xe0; MLFB 6GK7343-1GX20-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp.",
      note: "6GK7343-1GX20-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T18:39:23.902Z",
      reviewedContentHash:
        "sha256:6a9b8d5ebeca94afbf10ad0796b2c13347a69d28631727ae6ed14b4210a1f6f3",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 20 approval request; draft commit 2a3db21d07e60e2f86bbc78f525af3963ca7ba08; Product siemens-s7-300-cp343-1it-gx20-0xe0; MLFB 6GK7343-1GX20-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Reused readiness E: Siemens CP 343-1 IT manual, 06/2003, cover and printed ppB3-5/B3-22; GX00 predecessor is separately identified in section 7.2, pB3-22; reused parsed readiness text; GX00, GX11 and GX20 remain distinct, without transfer of newer characteristics to GX00; https://cache.industry.siemens.com/dl/files/544/8776544/att_104755/v1/ghb3431it_e.pdf. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Reader 403s for the canonical AS-Interface library, Released Modules and 78906145.pdf supplied no parsed evidence. The IC 10 reader request returned 404; its usable evidence remains indexed-only. The system-manual reader rejected 40,107,922 bytes; this is a reader size limit, not a Siemens-origin HTTP status. Direct BA00 SiePortal access returned a JavaScript shell, distinct from indexed type evidence.",
      note: "6GK7343-1GX20-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-advanced-gx21-0xe0",
    shortDescription: batch21Position155Copy,
    description: [batch21Position155Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:88359626f1ad601d449430b1b90dfba03a9280504c9ca14429ec40631a9dd0b1",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-advanced-gx21-0xe0; MLFB 6GK7343-1GX21-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6GK7343-1GX21-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:88359626f1ad601d449430b1b90dfba03a9280504c9ca14429ec40631a9dd0b1",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-advanced-gx21-0xe0; MLFB 6GK7343-1GX21-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness A: Siemens supplier declaration, February 2025, printed p12, CP300 table; exact GX21, FX00 and BACnet identity/type rows only; no certification claim; reused parsed readiness text; no certification claim; https://cache.industry.siemens.com/dl/files/142/109983142/att_1315774/v1/c02-suppliers_declaration_of_conformity_2025-02-05.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6GK7343-1GX21-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-erpc-fx00-0xe0",
    shortDescription: batch21Position156Copy,
    description: [batch21Position156Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:8f0dee9c1b276a78e5b1483357be30bb6a95a7cc2c4f58c610b38aae9a9673ad",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-erpc-fx00-0xe0; MLFB 6GK7343-1FX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6GK7343-1FX00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:8f0dee9c1b276a78e5b1483357be30bb6a95a7cc2c4f58c610b38aae9a9673ad",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-erpc-fx00-0xe0; MLFB 6GK7343-1FX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness A: Siemens supplier declaration, February 2025, printed p12, CP300 table; exact GX21, FX00 and BACnet identity/type rows only; no certification claim; reused parsed readiness text; no certification claim; https://cache.industry.siemens.com/dl/files/142/109983142/att_1315774/v1/c02-suppliers_declaration_of_conformity_2025-02-05.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6GK7343-1FX00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-bacnet-cx10-0xe0",
    shortDescription: batch21Position157Copy,
    description: [batch21Position157Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:c57c0c123fbabfe64d0630d6268347caaa00fb2056c14bdee09969cce0e3cbb0",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-bacnet-cx10-0xe0; MLFB 6FL4343-1CX10-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6FL4343-1CX10-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:c57c0c123fbabfe64d0630d6268347caaa00fb2056c14bdee09969cce0e3cbb0",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-bacnet-cx10-0xe0; MLFB 6FL4343-1CX10-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness A: Siemens supplier declaration, February 2025, printed p12, CP300 table; exact GX21, FX00 and BACnet identity/type rows only; no certification claim; reused parsed readiness text; no certification claim; https://cache.industry.siemens.com/dl/files/142/109983142/att_1315774/v1/c02-suppliers_declaration_of_conformity_2025-02-05.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6FL4343-1CX10-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-lean-cx00-0xe0",
    shortDescription: batch21Position158Copy,
    description: [batch21Position158Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:6dba0342353992e6f23eee26807b21b47775429eefe35b8968b8d9563e3ef99f",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-lean-cx00-0xe0; MLFB 6GK7343-1CX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6GK7343-1CX00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:6dba0342353992e6f23eee26807b21b47775429eefe35b8968b8d9563e3ef99f",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-lean-cx00-0xe0; MLFB 6GK7343-1CX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens S7-routing note 78906145, section 2.3.2.2, S7 CP communication-processor table; printed pagination unestablished; reused parsed exact-order rows and indexed Chinese type heading; the parsed Chinese heading is garbled; printed pagination unestablished; https://cache.industry.siemens.com/dl/files/145/78906145/att_76780/v1/78906145.pdf. Reused readiness C: Siemens CP 343-1 Lean manual, 12/2018, C79000-G8976-C198-08; printed p3 for exact SIPLUS identity/type; section 7.3.2 printed p54 and Table 7-1 printed p55 separately identify CX00 as a predecessor; reused parsed readiness text; SIPLUS and standard codes remain distinct; no CX10 characteristics are transferred to CX00; https://cache.industry.siemens.com/dl/files/456/23643456/att_973772/v1/GH_CP343-1-Lean-CX10_76.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6GK7343-1CX00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-cp343-1-lean-cx10-2xe0",
    shortDescription: batch21Position159Copy,
    description: [batch21Position159Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:95424da2b03ded957fc7e65702fbb6c90a174ed42c3fbe21b4871da4b2edfa94",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-siplus-s7-300-cp343-1-lean-cx10-2xe0; MLFB 6AG1343-1CX10-2XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6AG1343-1CX10-2XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:95424da2b03ded957fc7e65702fbb6c90a174ed42c3fbe21b4871da4b2edfa94",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-siplus-s7-300-cp343-1-lean-cx10-2xe0; MLFB 6AG1343-1CX10-2XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness C: Siemens CP 343-1 Lean manual, 12/2018, C79000-G8976-C198-08; printed p3 for exact SIPLUS identity/type; section 7.3.2 printed p54 and Table 7-1 printed p55 separately identify CX00 as a predecessor; reused parsed readiness text; SIPLUS and standard codes remain distinct; no CX10 characteristics are transferred to CX00; https://cache.industry.siemens.com/dl/files/456/23643456/att_973772/v1/GH_CP343-1-Lean-CX10_76.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6AG1343-1CX10-2XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-ex00-0xe0",
    shortDescription: batch21Position160Copy,
    description: [batch21Position160Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:59a970a5f52934f6d312282b0e9f6ce71399335e6b3954371758c5de4ecc9a8e",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-ex00-0xe0; MLFB 6GK7343-1EX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6GK7343-1EX00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:59a970a5f52934f6d312282b0e9f6ce71399335e6b3954371758c5de4ecc9a8e",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-ex00-0xe0; MLFB 6GK7343-1EX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens S7-routing note 78906145, section 2.3.2.2, S7 CP communication-processor table; printed pagination unestablished; reused parsed exact-order rows and indexed Chinese type heading; the parsed Chinese heading is garbled; printed pagination unestablished; https://cache.industry.siemens.com/dl/files/145/78906145/att_76780/v1/78906145.pdf. Reused readiness E: Siemens routing overview, Entry 584459, printed p1/2; separate exact EX00, EX10, EX20 and HX00 identities; reused parsed readiness identity corroboration only; product type comes from evidence B; https://cache.industry.siemens.com/dl/files/459/584459/att_109849/v7/584459_overview_cps_en.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6GK7343-1EX00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-ex10-0xe0",
    shortDescription: batch21Position161Copy,
    description: [batch21Position161Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:561f3d48f5cc5d386586b9750871d16857a6297b7d9656ce284a32e7867ef3d9",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-ex10-0xe0; MLFB 6GK7343-1EX10-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6GK7343-1EX10-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:561f3d48f5cc5d386586b9750871d16857a6297b7d9656ce284a32e7867ef3d9",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-ex10-0xe0; MLFB 6GK7343-1EX10-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens S7-routing note 78906145, section 2.3.2.2, S7 CP communication-processor table; printed pagination unestablished; reused parsed exact-order rows and indexed Chinese type heading; the parsed Chinese heading is garbled; printed pagination unestablished; https://cache.industry.siemens.com/dl/files/145/78906145/att_76780/v1/78906145.pdf. Reused readiness E: Siemens routing overview, Entry 584459, printed p1/2; separate exact EX00, EX10, EX20 and HX00 identities; reused parsed readiness identity corroboration only; product type comes from evidence B; https://cache.industry.siemens.com/dl/files/459/584459/att_109849/v7/584459_overview_cps_en.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6GK7343-1EX10-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-ex20-0xe0",
    shortDescription: batch21Position162Copy,
    description: [batch21Position162Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:ff7cfa1bea74e03d43013facefcc5ca24501b40994540e8a58667401059442d0",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-ex20-0xe0; MLFB 6GK7343-1EX20-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6GK7343-1EX20-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:ff7cfa1bea74e03d43013facefcc5ca24501b40994540e8a58667401059442d0",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-ex20-0xe0; MLFB 6GK7343-1EX20-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens S7-routing note 78906145, section 2.3.2.2, S7 CP communication-processor table; printed pagination unestablished; reused parsed exact-order rows and indexed Chinese type heading; the parsed Chinese heading is garbled; printed pagination unestablished; https://cache.industry.siemens.com/dl/files/145/78906145/att_76780/v1/78906145.pdf. Reused readiness E: Siemens routing overview, Entry 584459, printed p1/2; separate exact EX00, EX10, EX20 and HX00 identities; reused parsed readiness identity corroboration only; product type comes from evidence B; https://cache.industry.siemens.com/dl/files/459/584459/att_109849/v7/584459_overview_cps_en.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6GK7343-1EX20-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-cp343-1-pn-hx00-0xe0",
    shortDescription: batch21Position163Copy,
    description: [batch21Position163Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:163daf3e1695e70083332b8e097c862d553855424edc21d6b2fdeff79a6bda54",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-pn-hx00-0xe0; MLFB 6GK7343-1HX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6GK7343-1HX00-0XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:163daf3e1695e70083332b8e097c862d553855424edc21d6b2fdeff79a6bda54",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-s7-300-cp343-1-pn-hx00-0xe0; MLFB 6GK7343-1HX00-0XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens S7-routing note 78906145, section 2.3.2.2, S7 CP communication-processor table; printed pagination unestablished; reused parsed exact-order rows and indexed Chinese type heading; the parsed Chinese heading is garbled; printed pagination unestablished; https://cache.industry.siemens.com/dl/files/145/78906145/att_76780/v1/78906145.pdf. Reused readiness E: Siemens routing overview, Entry 584459, printed p1/2; separate exact EX00, EX10, EX20 and HX00 identities; reused parsed readiness identity corroboration only; product type comes from evidence B; https://cache.industry.siemens.com/dl/files/459/584459/att_109849/v7/584459_overview_cps_en.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6GK7343-1HX00-0XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-cp343-1-ex30-7xe0",
    shortDescription: batch21Position164Copy,
    description: [batch21Position164Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.570Z",
      reviewedContentHash:
        "sha256:d9497214759749ab080156b63d1cd6ae1ad1012683fdbdc72cccc9ed3be9019d",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-siplus-s7-300-cp343-1-ex30-7xe0; MLFB 6AG1343-1EX30-7XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6AG1343-1EX30-7XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-22T19:54:14.594Z",
      reviewedContentHash:
        "sha256:d9497214759749ab080156b63d1cd6ae1ad1012683fdbdc72cccc9ed3be9019d",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 21 approval request; draft commit c267ffa67444d21fdfe816221889246a96571120; Product siemens-siplus-s7-300-cp343-1-ex30-7xe0; MLFB 6AG1343-1EX30-7XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness D: Siemens CP 343-1 manual, 12/2018, C79000-G8976-C201-08; printed p3 for exact SIPLUS EX30 identity/type; reused parsed readiness text; exact SIPLUS EX30 code remains distinct from the standard EX30 code; https://cache.industry.siemens.com/dl/files/272/24485272/att_973778/v1/GH_CP343-1-EX30_76.pdf. Exact 6FL, 6GK and 6AG identities remain separate; CX00 is distinct from CX10, and both SIPLUS orders remain distinct from standard orders. No characteristics are transferred between variants. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. The IE_CP_S7-300_e.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence. The hy_S7-CPs-IE_76.pdf canonical support-manual request returned a reader 403 and supplied no usable evidence.",
      note: "6AG1343-1EX30-7XE0: PM-authorized exact MLFB identity and communication-processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-cp343-1-advanced-gx31-4xe0",
    shortDescription: batch22Position165Copy,
    description: [batch22Position165Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:b6f66d381313bed1c6d70277cde4adac4c799a9fce3038bbad312544a26e5bac",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-siplus-s7-300-cp343-1-advanced-gx31-4xe0; MLFB 6AG1343-1GX31-4XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6AG1343-1GX31-4XE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:b6f66d381313bed1c6d70277cde4adac4c799a9fce3038bbad312544a26e5bac",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-siplus-s7-300-cp343-1-advanced-gx31-4xe0; MLFB 6AG1343-1GX31-4XE0; product type communication processor. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness A: Siemens CP 343-1 Advanced manual, 12/2018, C79000-G8976-C202-06; printed p4, Validity; Reused parsed readiness text; exact SIPLUS order identity/type only; https://cache.industry.siemens.com/dl/files/619/62046619/att_973791/v1/GH_CP343-1-Adv-GX31_76.pdf. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6AG1343-1GX31-4XE0: PM-authorized exact MLFB identity and communication processor type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm350-1-counter-1ah03-0ae0",
    shortDescription: batch22Position166Copy,
    description: [batch22Position166Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:28f66d2700933ee658907e9650ded8f58e1209755fcd301682395eb35657ff83",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm350-1-counter-1ah03-0ae0; MLFB 6ES7350-1AH03-0AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7350-1AH03-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:28f66d2700933ee658907e9650ded8f58e1209755fcd301682395eb35657ff83",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm350-1-counter-1ah03-0ae0; MLFB 6ES7350-1AH03-0AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens Entry 21536617, 28 February 2011; printed p1/1, module-name/order-number table; Reused parsed readiness text; module names and exact order numbers only; compatibility columns excluded; https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7350-1AH03-0AE0: PM-authorized exact MLFB identity and counter module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm350-2-counter-2ah00-0ae0",
    shortDescription: batch22Position167Copy,
    description: [batch22Position167Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:d298aa7c3eefe248fe8bfb6a33717836d5ee2a51b429ee1ca32d983b1786205b",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm350-2-counter-2ah00-0ae0; MLFB 6ES7350-2AH00-0AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7350-2AH00-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:d298aa7c3eefe248fe8bfb6a33717836d5ee2a51b429ee1ca32d983b1786205b",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm350-2-counter-2ah00-0ae0; MLFB 6ES7350-2AH00-0AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness C: Siemens Fichas Tecnicas, August 2025; printed p17, Modulos de Funcao table; Reused indexed readiness text; reader size limit supplied no parsed or visual evidence; exact 2AH00 identity/type only; https://assets.new.siemens.com/siemens/assets/api/uuid%3A6b83665d-d50c-409b-8e2e-05ccaa826c49/Fichas-tecnicas-MONTADA-AGO25_original.pdf. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7350-2AH00-0AE0: PM-authorized exact MLFB identity and counter module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm350-2-counter-2ah01-0ae0",
    shortDescription: batch22Position168Copy,
    description: [batch22Position168Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:579c10f639520675f95caf0d368be2522e0c3b95181819baa102873653bd0051",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm350-2-counter-2ah01-0ae0; MLFB 6ES7350-2AH01-0AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7350-2AH01-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:579c10f639520675f95caf0d368be2522e0c3b95181819baa102873653bd0051",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm350-2-counter-2ah01-0ae0; MLFB 6ES7350-2AH01-0AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens Entry 21536617, 28 February 2011; printed p1/1, module-name/order-number table; Reused parsed readiness text; module names and exact order numbers only; compatibility columns excluded; https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7350-2AH01-0AE0: PM-authorized exact MLFB identity and counter module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-siplus-s7-300-fm350-2-counter-2ah01-4ae0",
    shortDescription: batch22Position169Copy,
    description: [batch22Position169Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:dfee312de5f9341b2b92e7399b235c3f87e9b3b38a5466d844d14e5a5e7c29e6",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-siplus-s7-300-fm350-2-counter-2ah01-4ae0; MLFB 6AG1350-2AH01-4AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6AG1350-2AH01-4AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:dfee312de5f9341b2b92e7399b235c3f87e9b3b38a5466d844d14e5a5e7c29e6",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-siplus-s7-300-fm350-2-counter-2ah01-4ae0; MLFB 6AG1350-2AH01-4AE0; product type counter module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness D: Exact Siemens SIPLUS 6AG1350-2AH01-4AE0 datasheet; printed p1/4; indexed ST70 2021 ordering-table corroboration, catalog printed pagination unestablished; Reused indexed readiness text only; exact datasheet reader 403; ST70 reader size limit; no parsed or visual evidence; corroboration https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf; https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=6AG1350-2AH01-4AE0. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6AG1350-2AH01-4AE0: PM-authorized exact MLFB identity and counter module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm351-positioning-1ch01-0ae0",
    shortDescription: batch22Position170Copy,
    description: [batch22Position170Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:212f9ed9aa3d3848d251dcb5c88cd9c8f624bcc268a0bc28db621dadca84b467",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm351-positioning-1ch01-0ae0; MLFB 6ES7351-1AH01-0AE0; product type positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7351-1AH01-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:212f9ed9aa3d3848d251dcb5c88cd9c8f624bcc268a0bc28db621dadca84b467",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm351-positioning-1ch01-0ae0; MLFB 6ES7351-1AH01-0AE0; product type positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens Entry 21536617, 28 February 2011; printed p1/1, module-name/order-number table; Reused parsed readiness text; module names and exact order numbers only; compatibility columns excluded; https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf. Reused readiness E: Siemens FM351 manual, 05/2011, A5E01092700-02; printed p31 for 1AH01, p78 for 1AH02; Reused parsed readiness text; exact FM351 order corroboration only; no characteristics transferred; https://cache.industry.siemens.com/dl/files/043/2103043/att_66101/v1/s7300_fm351_operating_instructions_en_en-US.pdf. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7351-1AH01-0AE0: PM-authorized exact MLFB identity and positioning module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm351-positioning-1ch02-0ae0",
    shortDescription: batch22Position171Copy,
    description: [batch22Position171Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:a1b32474533bac0515ad26b3392a8e2d52576d153983c2e81aa140af0bdcffae",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm351-positioning-1ch02-0ae0; MLFB 6ES7351-1AH02-0AE0; product type positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7351-1AH02-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:a1b32474533bac0515ad26b3392a8e2d52576d153983c2e81aa140af0bdcffae",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm351-positioning-1ch02-0ae0; MLFB 6ES7351-1AH02-0AE0; product type positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens Entry 21536617, 28 February 2011; printed p1/1, module-name/order-number table; Reused parsed readiness text; module names and exact order numbers only; compatibility columns excluded; https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf. Reused readiness E: Siemens FM351 manual, 05/2011, A5E01092700-02; printed p31 for 1AH01, p78 for 1AH02; Reused parsed readiness text; exact FM351 order corroboration only; no characteristics transferred; https://cache.industry.siemens.com/dl/files/043/2103043/att_66101/v1/s7300_fm351_operating_instructions_en_en-US.pdf. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7351-1AH02-0AE0: PM-authorized exact MLFB identity and positioning module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm352-cam-controller-1ah02-0ae0",
    shortDescription: batch22Position172Copy,
    description: [batch22Position172Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:8f2cd62d9b6190e47c09799db4b8fa5aa173680270132ec91c0cc0c44dd6acb0",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm352-cam-controller-1ah02-0ae0; MLFB 6ES7352-1AH02-0AE0; product type electronic cam controller. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7352-1AH02-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:8f2cd62d9b6190e47c09799db4b8fa5aa173680270132ec91c0cc0c44dd6acb0",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm352-cam-controller-1ah02-0ae0; MLFB 6ES7352-1AH02-0AE0; product type electronic cam controller. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens Entry 21536617, 28 February 2011; printed p1/1, module-name/order-number table; Reused parsed readiness text; module names and exact order numbers only; compatibility columns excluded; https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7352-1AH02-0AE0: PM-authorized exact MLFB identity and electronic cam controller type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm353-positioning-1ah01-0ae0",
    shortDescription: batch22Position173Copy,
    description: [batch22Position173Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:9b70d41d3cc7cf9dc6c68d7e0101b61d7f1abb5b61e23037a7e042887c9278f4",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm353-positioning-1ah01-0ae0; MLFB 6ES7353-1AH01-0AE0; product type positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7353-1AH01-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:9b70d41d3cc7cf9dc6c68d7e0101b61d7f1abb5b61e23037a7e042887c9278f4",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm353-positioning-1ah01-0ae0; MLFB 6ES7353-1AH01-0AE0; product type positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens Entry 21536617, 28 February 2011; printed p1/1, module-name/order-number table; Reused parsed readiness text; module names and exact order numbers only; compatibility columns excluded; https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf. Reused readiness F: Siemens Product Information A5E00390472, AA, August 2004; English validity table on second PDF page; printed pagination unestablished; Reused parsed readiness text; exact FM353/FM354 positioning identity/type only; servo type for FM354 is supported separately by B; https://cache.industry.siemens.com/dl/files/415/19659415/att_41963/v1/Produktinformation_FM-Pos.pdf?download=true. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7353-1AH01-0AE0: PM-authorized exact MLFB identity and positioning module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm354-servo-positioning-1ah01-0ae0",
    shortDescription: batch22Position174Copy,
    description: [batch22Position174Copy],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.331Z",
      reviewedContentHash:
        "sha256:ba2961c36ace7f4f835779673f90eba4218ca74e173d2cfa81d053a09ad0ee7c",
      evidenceRef:
        "PM-authorized linguistic approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm354-servo-positioning-1ah01-0ae0; MLFB 6ES7354-1AH01-0AE0; product type servo positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews.",
      note: "6ES7354-1AH01-0AE0: PM-authorized exact Persian wording, punctuation and spacing, NFC normalization, typed MLFB isolation and segment boundaries in identical three-segment short and single-paragraph long descriptions.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-11-24T19:01:55.333Z",
      reviewedContentHash:
        "sha256:ba2961c36ace7f4f835779673f90eba4218ca74e173d2cfa81d053a09ad0ee7c",
      evidenceRef:
        "PM-authorized technical approval in the supplied Batch 22 approval request; draft commit fd516cfdd92d494a2b17bc9e1f712734b3e004f1; Product siemens-s7-300-fm354-servo-positioning-1ah01-0ae0; MLFB 6ES7354-1AH01-0AE0; product type servo positioning module. Recording time is an actual UTC observation, not the PM review timestamp. Registry role approvals are separate from GitHub reviews. Reused readiness B: Siemens Entry 21536617, 28 February 2011; printed p1/1, module-name/order-number table; Reused parsed readiness text; module names and exact order numbers only; compatibility columns excluded; https://cache.industry.siemens.com/dl/files/617/21536617/att_108718/v1/21536617_compatibility_fm_with_profibus_interfacemodules_en.pdf. Reused readiness F: Siemens Product Information A5E00390472, AA, August 2004; English validity table on second PDF page; printed pagination unestablished; Reused parsed readiness text; exact FM353/FM354 positioning identity/type only; servo type for FM354 is supported separately by B; https://cache.industry.siemens.com/dl/files/415/19659415/att_41963/v1/Produktinformation_FM-Pos.pdf?download=true. Position 165 uses the CP adapter; positions 166-174 use the FM adapter. Canonical variants remain binding metadata outside copy claims. FM350-2 2AH00, 2AH01 and the SIPLUS order remain distinct. Both FM351 stable IDs retain 1ch01/1ch02 while exact MLFBs contain 1AH01/1AH02. No characteristics transfer between orders. Position 167 indexed Siemens performance information differs from the canonical record; the discrepancy is unchanged and outside this identity/type-only copy. Printed pages are not assumed viewer indices. No fresh retrieval or visual inspection. Visual inspection and successful direct-origin HTTP status were NOT OBSERVED. Position 167 Mall reader request returned 403; no usable evidence. Position 169 exact SIPLUS datasheet reader request returned 403; indexed text remains separate. Siemens Fichas Tecnicas reader hit a 10,485,761+ byte size limit; indexed text remains separate. ST70 2021 reader hit a 25,626,498 byte size limit; indexed corroboration remains separate. FM352 support-manual reader request returned 403; no usable evidence. FM353 support-manual URL was inaccessible via the reader; no usable evidence.",
      note: "6ES7354-1AH01-0AE0: PM-authorized exact MLFB identity and servo positioning module type only. Model titles, interfaces, protocols, performance, compatibility, lifecycle, certification and availability remain outside approval.",
    },
  },
  {
    productId: "siemens-s7-300-fm355-c-control-0vh10-0ae0",
    shortDescription: batch23Position175Copy,
    description: [batch23Position175Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7355-0VH10-0AE0",
      "sha256:e52b1cbd8b93ab08f7576c87c5c5b10f09ca6c668710612f800f0d35421c589d",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-s7-300-fm355-s-control-1vh10-0ae0",
    shortDescription: batch23Position176Copy,
    description: [batch23Position176Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7355-1VH10-0AE0",
      "sha256:f049ff4b268627b899ec7032c027039c304436428ce84300282beab079016af3",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-s7-300-fm355-2-c-temperature-control-2ch00-0ae0",
    shortDescription: batch23Position177Copy,
    description: [batch23Position177Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7355-2CH00-0AE0",
      "sha256:8b5cf9209048a3a94c6f1c005e964223a7a7113ee37392957f7d6cd2be1f32e9",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-s7-300-fm355-2-s-temperature-control-2sh00-0ae0",
    shortDescription: batch23Position178Copy,
    description: [batch23Position178Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7355-2SH00-0AE0",
      "sha256:4fb8c160c8cf076df720ea2b9dc2a36cf68dc1ade084533c1f61162cf4b3de23",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-s7-300-fm352-5-high-speed-boolean-5ah01-0ae0",
    shortDescription: batch23Position179Copy,
    description: [batch23Position179Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7352-5AH01-0AE0",
      "sha256:d5655408d6f1d57621afd845a565735fe58acf86eb835fbfcb97abb4508705bc",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-s7-300-cm35-counter-0aa01-0aa0",
    shortDescription: batch23Position180Copy,
    description: [batch23Position180Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6AT1735-0AA01-0AA0",
      "sha256:312bf6c5f69637cefde6b234268c2d8e9f4dcb92777c4c8d0593d4fc4678a6c2",
      batch23Cm35Evidence
    ),
  },
  {
    productId: "siemens-s7-300-fm352-5-high-speed-boolean-5ah00-0ae0",
    shortDescription: batch23Position181Copy,
    description: [batch23Position181Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7352-5AH00-0AE0",
      "sha256:e1d4129480c13471e327deb38c9cd91e41d956e92e746e8201f568283738e7ad",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-s7-300-fm352-5-high-speed-boolean-5ah10-0ae0",
    shortDescription: batch23Position182Copy,
    description: [batch23Position182Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7352-5AH10-0AE0",
      "sha256:17877c7fcb514294d034bf0ee62bad80fbc196ee564f81b48abfd503d66f7974",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-s7-300-fm352-5-high-speed-boolean-5ah11-0ae0",
    shortDescription: batch23Position183Copy,
    description: [batch23Position183Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7352-5AH11-0AE0",
      "sha256:e3dddf7bdb0c48945c408f52fbaa17be3f379eefd98b5bbd03abeb879fd5a40e",
      batch23Entry21536617Evidence
    ),
  },
  {
    productId: "siemens-m7-300-fm356-4-4bn00-0ae0",
    shortDescription: batch23Position184Copy,
    description: [batch23Position184Copy],
    provenance: "ai-assisted",
    ...createBatch23Approvals(
      "6ES7356-4BN00-0AE0",
      "sha256:01fb576958bab91123a6a9c5dd2d0162facbb0901a693c71b523cb9b67ac7da9",
      batch23Fm356Evidence
    ),
  },
  {
    productId: "siemens-m7-300-fm356-4-4bm00-0ae0",
    shortDescription: batch24Position185Copy,
    description: [batch24Position185Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "6ES7356-4BM00-0AE0",
      "sha256:35a2e9987a2cc5a19f58c2612334bb0129b464b472cace03aecb98bff468cbd9",
      batch24TechnicalEvidence.fm356
    ),
  },
  {
    productId: "siemens-s7-300-fm357-2-positioning-4ah01-0ae0",
    shortDescription: batch24Position186Copy,
    description: [batch24Position186Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "6ES7357-4AH01-0AE0",
      "sha256:5f62768f025bac6f819077f048efe6b9bc34f4d072bac1b9f2956064f96631ba",
      batch24TechnicalEvidence.fm357
    ),
  },
  {
    productId: "siemens-s7-300-sm338-pos-input-4bc01-0ab0",
    shortDescription: batch24Position187Copy,
    description: [batch24Position187Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "6ES7338-4BC01-0AB0",
      "sha256:8b3eb5cb38d78aedf6eab445b2ca6f361ee3bb66593d08812bf47e0da514fc3b",
      batch24TechnicalEvidence.sm338
    ),
  },
  {
    productId: "siemens-s7-300-siwarex-u1-4950-1aa01",
    shortDescription: batch24Position188Copy,
    description: [batch24Position188Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "7MH4950-1AA01",
      "sha256:d63ee959df42bf97cdcd324ce27dcc1d093d529e23b74155293bf7b8a1f757f6",
      batch24TechnicalEvidence.siwarexU
    ),
  },
  {
    productId: "siemens-s7-300-siwarex-u2-4950-2aa01",
    shortDescription: batch24Position189Copy,
    description: [batch24Position189Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "7MH4950-2AA01",
      "sha256:e8c74be63274020fba67c7cf4487ba81403110fdfbbeaeff13643d536b8ffe4e",
      batch24TechnicalEvidence.siwarexU
    ),
  },
  {
    productId: "siemens-siplus-s7-300-siwarex-u2-1950-2aa01-4aa0",
    shortDescription: batch24Position190Copy,
    description: [batch24Position190Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "6AG1950-2AA01-4AA0",
      "sha256:6b8c9c53a81050508031176f9ebe54adb36437a0f3737af90d692720059f5e95",
      batch24TechnicalEvidence.siplusU
    ),
  },
  {
    productId: "siemens-s7-300-siwarex-fta-4900-2aa01",
    shortDescription: batch24Position191Copy,
    description: [batch24Position191Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "7MH4900-2AA01",
      "sha256:5f3202390e52bf66a6a479c987ca497f56add38784357607a246570005fbe829",
      batch24TechnicalEvidence.fta
    ),
  },
  {
    productId: "siemens-s7-300-siwarex-ftc-4900-3aa01",
    shortDescription: batch24Position192Copy,
    description: [batch24Position192Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "7MH4900-3AA01",
      "sha256:030f93b6d8aa2f69a754dd527971f1d0807f09c96d00bc84cc2814a1890729e7",
      batch24TechnicalEvidence.ftc
    ),
  },
  {
    productId: "siemens-s7-300-siwarex-a-4421-1aa01",
    shortDescription: batch24Position193Copy,
    description: [batch24Position193Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "7MH4421-1AA01",
      "sha256:08cd5804f7c1eb52fdef1220ea7d5bb6a334ec5ac93d046598c628c453bdcc92",
      batch24TechnicalEvidence.siwarexA
    ),
  },
  {
    productId: "siemens-s7-300-siwarex-cs-4910-0aa01",
    shortDescription: batch24Position194Copy,
    description: [batch24Position194Copy],
    provenance: "ai-assisted",
    ...createBatch24Approvals(
      "7MH4910-0AA01",
      "sha256:b248500e5ad5a34009b27d25c6244817b5fe86c6f3006e76f27f2b9716a49bef",
      batch24TechnicalEvidence.siwarexCS
    ),
  },
  {
    productId: "siemens-siplus-s7-300-fm350-1-counter-1ah03-2ae0",
    shortDescription: batch25Position195Copy,
    description: [batch25Position195Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6AG1350-1AH03-2AE0",
      "sha256:1267799fdb73595a7004d43b156cda280502deb8a553341509d8d25495306fa2",
      batch25TechnicalEvidence.siplusFm
    ),
  },
  {
    productId: "siemens-s7-300-fm357-2-positioning-4ah03-0ae0",
    shortDescription: batch25Position196Copy,
    description: [batch25Position196Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6ES7357-4AH03-0AE0",
      "sha256:56731df80887d1e70aba56d39e1418abd97c1d347577463d881e5abfeaf599e9",
      batch25TechnicalEvidence.positioningFm
    ),
  },
  {
    productId: "siemens-s7-1200-pm1207-1sh71",
    shortDescription: batch25Position197Copy,
    description: [batch25Position197Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6EP1332-1SH71",
      "sha256:eb7647c2a68bccce608462462c7bac788087dad9c6b9aba3812b424ff0c3ef5d",
      batch25TechnicalEvidence.classicPm
    ),
  },
  {
    productId: "siemens-s7-1200-siplus-pm1207-1sh71-4aa0",
    shortDescription: batch25Position198Copy,
    description: [batch25Position198Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6AG1332-1SH71-4AA0",
      "sha256:cc855604f86ab56a37061dbb8c564a45ba184a9c415dbda73847261bbc5e05a9",
      batch25TechnicalEvidence.siplusPm4Aa0
    ),
  },
  {
    productId: "siemens-s7-1200-siplus-pm1207-1sh71-7aa0",
    shortDescription: batch25Position199Copy,
    description: [batch25Position199Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6AG1332-1SH71-7AA0",
      "sha256:c81be47698b87486b544c3985ddbf1b99f11a714a5a6ff9fec5336d1297a9cb7",
      batch25TechnicalEvidence.siplusPm7Aa0
    ),
  },
  {
    productId: "siemens-s7-1200-g2-pm1207-4sb00-3ax0",
    shortDescription: batch25Position200Copy,
    description: [batch25Position200Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6EP3333-4SB00-3AX0",
      "sha256:2cf19330446b239cc695c68bc918d82150dd81b77707906d38419dc41de9790e",
      batch25TechnicalEvidence.g2Pm4Sb00
    ),
  },
  {
    productId: "siemens-s7-1200-g2-pm1207-ex-4sc00-3ax0",
    shortDescription: batch25Position201Copy,
    description: [batch25Position201Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6EP3333-4SC00-3AX0",
      "sha256:80a47f827635ef7184121dbf64e8f7a8abddaedd16798d09f17170f1a488ecd5",
      batch25TechnicalEvidence.g2Pm4Sc00
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1ag50",
    shortDescription: batch25Position202Copy,
    description: [batch25Position202Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6ES7212-1AG50-0XB0",
      "sha256:5f2c79ca0a2dd8be24fcf085f4761afa8c08a67c90df58fcaccd5e6cfc95e377",
      batch25TechnicalEvidence.g2Cpu1Ag50
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1bg50",
    shortDescription: batch25Position203Copy,
    description: [batch25Position203Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6ES7212-1BG50-0XB0",
      "sha256:d5d60bccfd56b8ae6b0897a958cf984cd09e4bd93fdc85ee154a01a3a87facde",
      batch25TechnicalEvidence.g2Cpu1Bg50
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1hg50",
    shortDescription: batch25Position204Copy,
    description: [batch25Position204Copy],
    provenance: "ai-assisted",
    ...createBatch25Approvals(
      "6ES7212-1HG50-0XB0",
      "sha256:ae2e8b968363818aac9a777226ae77ec1ec728751fc0887e2102c5671b830ed6",
      batch25TechnicalEvidence.g2Cpu1Hg50
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1ah50",
    shortDescription: batch26Position205Copy,
    description: [batch26Position205Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7214-1AH50-0XB0",
      "sha256:a44295703e6397cf1ae9008c2f6a67609bb339d3bcb8d1b0102bfc91eb25a70b",
      batch26TechnicalEvidence.position205
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1bh50",
    shortDescription: batch26Position206Copy,
    description: [batch26Position206Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7214-1BH50-0XB0",
      "sha256:01071e62986baac000d9c009eec5fae100d807f0cdf4aa5220b68f53caa53385",
      batch26TechnicalEvidence.position206
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1hh50",
    shortDescription: batch26Position207Copy,
    description: [batch26Position207Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7214-1HH50-0XB0",
      "sha256:50da617b59ec1a4fa3c73a614fccc4ef0d03fd9885b59fc901c2036af425e303",
      batch26TechnicalEvidence.position207
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1af50",
    shortDescription: batch26Position208Copy,
    description: [batch26Position208Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7212-1AF50-0XB0",
      "sha256:1f8b790844a850d1ff07f49b3a8fbab140681677abe47f42de7e1fd670d1e160",
      batch26TechnicalEvidence.position208
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1hf50",
    shortDescription: batch26Position209Copy,
    description: [batch26Position209Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7212-1HF50-0XB0",
      "sha256:bc4d07af7e9dbe93d2ebd4a77a02b2e66e2fcf233fac56532c4b7b9f45e9f41d",
      batch26TechnicalEvidence.position209
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1af50",
    shortDescription: batch26Position210Copy,
    description: [batch26Position210Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7214-1AF50-0XB0",
      "sha256:235bb53045df6cd9af5455090fe035c79f5f7e2cdc3d267ab5ae0e3c7c6caf51",
      batch26TechnicalEvidence.position210
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1hf50",
    shortDescription: batch26Position211Copy,
    description: [batch26Position211Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7214-1HF50-0XB0",
      "sha256:dcd4cb5eff1906ff481fba4b2a442155a28ebd7fc54cd6d2c2bca64dd75395b4",
      batch26TechnicalEvidence.position211
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-211-1he40",
    shortDescription: batch26Position213Copy,
    description: [batch26Position213Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7211-1HE40-0XB0",
      "sha256:654523c95182f1190c915e51fd555ed3f6d9278cf795b1fd77e85d8b711ac1e6",
      batch26TechnicalEvidence.position213
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-211-1be40",
    shortDescription: batch26Position214Copy,
    description: [batch26Position214Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7211-1BE40-0XB0",
      "sha256:7cbc2aeedd96ae283b51c3f5c8c723b81cccabb6fd24b13480cfbfc9fbc0be0d",
      batch26TechnicalEvidence.position214
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1he40",
    shortDescription: batch26Position216Copy,
    description: [batch26Position216Copy],
    provenance: "ai-assisted",
    ...createBatch26Approvals(
      "6ES7212-1HE40-0XB0",
      "sha256:33cfd6b0bc1ce7ffe8dc59c7b2e039970723bf4f56fddf83d73a29145d746643",
      batch26TechnicalEvidence.position216
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1be40",
    shortDescription: batch27Position217Copy,
    description: [batch27Position217Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7212-1BE40-0XB0",
      "sha256:f669a3b2781cb146904783c9df7a683940ac0aaccbf389665f04b0386216fcab",
      batch27TechnicalEvidence.position217
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1hg40",
    shortDescription: batch27Position219Copy,
    description: [batch27Position219Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7214-1HG40-0XB0",
      "sha256:50c20f479a513a84fbfbfd321aec1cef8b0f776434f6e92c67dbd5a99d2d3cad",
      batch27TechnicalEvidence.position219
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1bg40",
    shortDescription: batch27Position220Copy,
    description: [batch27Position220Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7214-1BG40-0XB0",
      "sha256:d65c9ac9d7f8cf4ac663d0556d84e60766cc4ef47e0d57b2f6552a5034557352",
      batch27TechnicalEvidence.position220
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-215-1hg40",
    shortDescription: batch27Position222Copy,
    description: [batch27Position222Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7215-1HG40-0XB0",
      "sha256:d265f196ba97cc51e924a7c01775115de4a55a05f536d502f21f2c2ae47084d4",
      batch27TechnicalEvidence.position222
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-215-1bg40",
    shortDescription: batch27Position223Copy,
    description: [batch27Position223Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7215-1BG40-0XB0",
      "sha256:f7c4bc28795f2cc18ff2a2a382ea6447330b269e5a7d8833b4b80889c5193da4",
      batch27TechnicalEvidence.position223
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1af40",
    shortDescription: batch27Position225Copy,
    description: [batch27Position225Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7212-1AF40-0XB0",
      "sha256:f29bac4bb9fc2f9a63007e9d0f5b391c8918d9212eba2501fa2c7667a0bef4c9",
      batch27TechnicalEvidence.position225
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-212-1hf40",
    shortDescription: batch27Position226Copy,
    description: [batch27Position226Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7212-1HF40-0XB0",
      "sha256:726913a47d1b8c520a7ed6ff82fa0cc3029af7fd2ebea44709f418f9ec91bb1f",
      batch27TechnicalEvidence.position226
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1af40",
    shortDescription: batch27Position227Copy,
    description: [batch27Position227Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7214-1AF40-0XB0",
      "sha256:e2fd36ae6321bf27b46f2afc6a6efb0aa5d8c3797de027c5f7a80b221b372ad7",
      batch27TechnicalEvidence.position227
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-214-1hf40",
    shortDescription: batch27Position228Copy,
    description: [batch27Position228Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7214-1HF40-0XB0",
      "sha256:9b202f02d3b1eff68b59376e16de003d12e17ac511328c9bfdc3a849603404b5",
      batch27TechnicalEvidence.position228
    ),
  },
  {
    productId: "siemens-s7-1200-cpu-215-1af40",
    shortDescription: batch27Position229Copy,
    description: [batch27Position229Copy],
    provenance: "ai-assisted",
    ...createBatch27Approvals(
      "6ES7215-1AF40-0XB0",
      "sha256:2fcbbb3fbba6521dc35c56ed8c01dfc18ed65284d84d75afe219854b1e171a15",
      batch27TechnicalEvidence.position229
    ),
  },
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-215-1hf40",
    "6ES7215-1HF40-0XB0",
    "fail-safe",
    "sha256:51845b0d756e0f2265685d244851f8f097f2e0319f2552b2827719a21ffbd3c6",
    batch28TechnicalEvidence.classic1215fc
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1af40-5xb0",
    "6AG1214-1AF40-5XB0",
    "fail-safe",
    "sha256:7778ee2d09b3be59f8f658cadb1e7e4f19d63ea37664443db1852dcf5169376f",
    batch28TechnicalEvidence.siplus1214fc
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1hf40-5xb0",
    "6AG1214-1HF40-5XB0",
    "fail-safe",
    "sha256:01dd9c77c53f100a53c7ca112281c180f81d5056639e185d2479f857af218bda",
    batch28TechnicalEvidence.siplus1214fc
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1af40-5xb0",
    "6AG1215-1AF40-5XB0",
    "fail-safe",
    "sha256:34d785dfa0c018428ddbe015ad360c9fb495c6393b7bf7f41ba199979b3b4e92",
    batch28TechnicalEvidence.siplus1215fc
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1212-1ae40-2xb0",
    "6AG1212-1AE40-2XB0",
    "compact",
    "sha256:d1cdc1e04950d3040e63d42db6595685d29d44ab4a5d9e5fbb4e54849716aaa4",
    batch28TechnicalEvidence.siplus1212cPage28
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1212-1ae40-4xb0",
    "6AG1212-1AE40-4XB0",
    "compact",
    "sha256:6b5991eb04337b8ce521f74df9259f8187b39197809dbd226b76cbe36aaa6e20",
    batch28TechnicalEvidence.siplus1212cPage28
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1212-1be40-2xb0",
    "6AG1212-1BE40-2XB0",
    "compact",
    "sha256:6be0a3eb01e2885576c5059fa316edb398478c0f0d2fefcde768a694abc81aa3",
    batch28TechnicalEvidence.siplus1212cPage28
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1212-1be40-4xb0",
    "6AG1212-1BE40-4XB0",
    "compact",
    "sha256:7f38fbe1ce1decabbee0a781e2bddb910fccc17eff37866674fdd1555f3ebf69",
    batch28TechnicalEvidence.siplus1212cPage28
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1212-1he40-2xb0",
    "6AG1212-1HE40-2XB0",
    "compact",
    "sha256:c33558957cb1bcb5acbc1246c28232323294db5e35a87ad5ce280b8dcda7123a",
    batch28TechnicalEvidence.siplus1212cPage29
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1212-1he40-4xb0",
    "6AG1212-1HE40-4XB0",
    "compact",
    "sha256:966d43696cc0b591197248f41520bf854f027b9c4071d4789328780a6908dd30",
    batch28TechnicalEvidence.siplus1212cPage29
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1ag40-2xb0",
    "6AG1214-1AG40-2XB0",
    "compact",
    "sha256:bba37e3ba23d804b83c0aabc0c763ab181b1b1bc864086a1d809cd86df9dfd83",
    batch28TechnicalEvidence.siplus1214cPage33
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1ag40-4xb0",
    "6AG1214-1AG40-4XB0",
    "compact",
    "sha256:6e883e061d7463eb449e692f840b008aa6bea94f21749f557da00c537b25ff5e",
    batch28TechnicalEvidence.siplus1214cPage33
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1ag40-5xb0",
    "6AG1214-1AG40-5XB0",
    "compact",
    "sha256:1f339d286f2ff5b5c823a8f1088af72593b9ee4296a61a5fb4eee8cca6f469fa",
    batch28TechnicalEvidence.siplus1214cPage33
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1bg40-2xb0",
    "6AG1214-1BG40-2XB0",
    "compact",
    "sha256:31dd89c0d790e6c7506adf033aafc70ee30f268b6095cded58c6369d5ed31b72",
    batch28TechnicalEvidence.siplus1214cPage33
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1bg40-4xb0",
    "6AG1214-1BG40-4XB0",
    "compact",
    "sha256:5aadfde8c87d51780c7cf727f399c5b94ff95b8478369cb3d3a132e624ac97a1",
    batch28TechnicalEvidence.siplus1214cPage33
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1bg40-5xb0",
    "6AG1214-1BG40-5XB0",
    "compact",
    "sha256:30cb07151a5e7b8d6ed685ad235510b1c9e8500377a356e4c47b34e4251db1c4",
    batch28TechnicalEvidence.siplus1214cPage33
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1hg40-2xb0",
    "6AG1214-1HG40-2XB0",
    "compact",
    "sha256:c078b412ef1bff2589941ea287f49ea169be45d8033c0eb59055bef3ebb6d4c1",
    batch28TechnicalEvidence.siplus1214cPage34
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1hg40-4xb0",
    "6AG1214-1HG40-4XB0",
    "compact",
    "sha256:2150ccf9c7add40cdbcaf73df7f075827fabb990b164aa4b0f14c3445c142c1d",
    batch28TechnicalEvidence.siplus1214cPage34
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1214-1hg40-5xb0",
    "6AG1214-1HG40-5XB0",
    "compact",
    "sha256:bf10ba7ab80ac4d3279f33ac4d61ae51e43961e64fdcc7619eb5fec8288e5345",
    batch28TechnicalEvidence.siplus1214cPage34
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1ag40-2xb0",
    "6AG1215-1AG40-2XB0",
    "compact",
    "sha256:c52c2000ec3a5b58ad9983b8ab63665fd30966c5956b81e114a69c339b07f9b0",
    batch28TechnicalEvidence.siplus1215cPage40
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1ag40-4xb0",
    "6AG1215-1AG40-4XB0",
    "compact",
    "sha256:9cdda3d84d53774c74ec6b1ed606ca77dce271352274ada0d97b7bf54d19210d",
    batch28TechnicalEvidence.siplus1215cPage40
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1ag40-5xb0",
    "6AG1215-1AG40-5XB0",
    "compact",
    "sha256:39f3a02ef2a67169ed6d75b457fcae7ef57e683fbc2d5e5626533c6ff14deb33",
    batch28TechnicalEvidence.siplus1215cPage40
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1bg40-2xb0",
    "6AG1215-1BG40-2XB0",
    "compact",
    "sha256:dae513e8add1db5588ff1a1df9b43f670d242fac3a8066aa93473f7189b33254",
    batch28TechnicalEvidence.siplus1215cPage40
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1bg40-4xb0",
    "6AG1215-1BG40-4XB0",
    "compact",
    "sha256:5e2005a7768e8b6842692de90d299a71855833a0970a4695ec592c78be62f187",
    batch28TechnicalEvidence.siplus1215cPage40
  ),
  createBatch28ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1bg40-5xb0",
    "6AG1215-1BG40-5XB0",
    "compact",
    "sha256:b7d2cd268f109496b91e9b0607e8ee968cc34446c76fd36c1888f2e06d771557",
    batch28TechnicalEvidence.siplus1215cPage40
  ),
  // Batch 29: Classic CPUs (positions 255–261).
  createBatch29ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1hg40-2xb0",
    "6AG1215-1HG40-2XB0",
    batch29TypeLabels.compact,
    "sha256:5bae3a203b64f2cdb7c4fc421b3172b42d268a5887ec8d682b733c78fe0f3a4c",
    "st1215"
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1hg40-4xb0",
    "6AG1215-1HG40-4XB0",
    batch29TypeLabels.compact,
    "sha256:10af8ea7dc9e4ea0bf8d7b20624dc9d3cb7eba9163c53c9eb54b6bc13223ca86",
    "st1215"
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1215-1hg40-5xb0",
    "6AG1215-1HG40-5XB0",
    batch29TypeLabels.compact,
    "sha256:f267ceceaf2601fbaea842ce5196b3e2baca213ee9c97b32fd99b744204a0751",
    "st1215"
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1217-1ag40-2xb0",
    "6AG1217-1AG40-2XB0",
    batch29TypeLabels.compact,
    "sha256:88a837e63b27fcaa6fc90fd3f9afbb665808c6bc08ca59688266123203eb80d8",
    "st1217"
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-1217-1ag40-5xb0",
    "6AG1217-1AG40-5XB0",
    batch29TypeLabels.compact,
    "sha256:4930aa2e8b934d76e6feb42bef75d0f0d770b9722bc00af78f615b765cddc08d",
    "st1217"
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-rail-212-1ae40-1xb0",
    "6AG2212-1AE40-1XB0",
    batch29TypeLabels.compact,
    "sha256:5631cc9ab53a2c0acd7ec4c46cb4fbcd82c9b998ee42ab93c14b19e3aa151194",
    "ic1212"
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-cpu-siplus-rail-214-1ag40-1xb0",
    "6AG2214-1AG40-1XB0",
    batch29TypeLabels.compact,
    "sha256:3cb1f02fd2b16f42590b3f2a32730fc317ca1a2049f09ca536a74ced88ec078c",
    "ic1214"
  ),
  // Batch 29: G2 signal modules (positions 262–270).
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1222-16do",
    "6ES7222-5BH50-0XB0",
    batch29TypeLabels.moduleDigitalOutput,
    "sha256:35283248d8b1eb00ae3e6df07b092ee2b0163ea0997784a4dc7c52870bd8067b",
    "modules",
    [2, 2]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1222-16relay",
    "6ES7222-5HH50-0XB0",
    batch29TypeLabels.moduleDigitalOutput,
    "sha256:24a88b71d638ba8eb48b99bfbf9cd6200d683ce3b44d3ac994dab3c92c747c72",
    "modules",
    [3, 3]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1223-8di8do",
    "6ES7223-5BH50-0XB0",
    batch29TypeLabels.moduleDigitalIo,
    "sha256:f007566794004079d05ebcfa2de0b9111158815a56eb5e1b3d129b6648343474",
    "modules",
    [4, 4]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1223-8di8relay",
    "6ES7223-5PH50-0XB0",
    batch29TypeLabels.moduleDigitalIo,
    "sha256:0333b316eda478560fc28c211365a18a74736b7cc2a2c9bfdc8cd1b6063ccbb3",
    "modules",
    [5, 5]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1231-8ai",
    "6ES7231-4HF50-0XB0",
    batch29TypeLabels.moduleAnalogInput,
    "sha256:54d723009e283168c1f83ed49a58cf918f8a2c2640f573b754c26f4537517bca",
    "modules",
    [9, 6]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1231-5QF500XB0",
    "6ES7231-5QF50-0XB0",
    batch29TypeLabels.moduleAnalogInput,
    "sha256:60f68feb43401d712fee4501e7274a74980f9438b122ec88c1ab241482398b56",
    "modules",
    [12, 9]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1231-4ai-rtd",
    "6ES7231-5PD50-0XB0",
    batch29TypeLabels.moduleAnalogInput,
    "sha256:0ad938831300549f8056569b6dc1bf750c6a135806a99a0b92934ebcaab22994",
    "modules",
    [13, 10]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1232-8ao",
    "6ES7232-4HF50-0XB0",
    batch29TypeLabels.moduleAnalogOutput,
    "sha256:6dcb63fe9a8150dc7187f3c21ad5790585e3be6942457d9e7bac7e7a5dcbe8a6",
    "modules",
    [10, 7]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sm1233-4ai4ao",
    "6ES7233-4HF50-0XB0",
    batch29TypeLabels.moduleAnalogIo,
    "sha256:17b610aa0a640020be0e70f83eb7fd1050ce307a50ae1e265832cb9647e60ea8",
    "modules",
    [11, 8]
  ),
  // Batch 29: G2 signal boards (positions 271–279).
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1221-di8-24vdc",
    "6ES7221-3BF50-0XB0",
    batch29TypeLabels.boardDigitalInput,
    "sha256:21b3002d65ce39d9422acdcbae70626a5a3048a7ea4cd4d878834b02693ddb1c",
    "boards",
    [1, 1]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1222-dq8-24vdc",
    "6ES7222-5BF50-0XB0",
    batch29TypeLabels.boardDigitalOutput,
    "sha256:a5db94f8c94f4b06827c23b96ece53a947669887633d6f4a55e3c47d61657b26",
    "boards",
    [2, 2]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1223-di4-dq4-24vdc",
    "6ES7223-7BF50-0XB0",
    batch29TypeLabels.boardDigitalIo,
    "sha256:bacdc12643b137342582ac76e4196402b6d950d24355bb737dcda4041101315b",
    "boards",
    [3, 3]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1223-di4-dq4-5vdc",
    "6ES7223-7AF50-0XB0",
    batch29TypeLabels.boardDigitalIo,
    "sha256:50d11d3047746cd0f6ffe31458da140d5c6309cbfcf533517309923a6373c0f2",
    "boards",
    [4, 4]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1231-ai4",
    "6ES7231-4HD50-0XB0",
    batch29TypeLabels.boardAnalogInput,
    "sha256:3b53eb5369dc72e5129488bcd6d684dda501530c83af602c464bd78260ff9108",
    "boards",
    [5, 5]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1231-rtd-ai2",
    "6ES7231-5PB50-0XB0",
    batch29TypeLabels.boardAnalogInput,
    "sha256:0f9563aa2d84eabc98d6e6572755db8d9919666bfd0bf5f28b4f0fab23fb4ec6",
    "boards",
    [9, 9]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1231-tc-ai4",
    "6ES7231-5QD50-0XB0",
    batch29TypeLabels.boardAnalogInput,
    "sha256:4a914b440ef99476c022a94ca3c43e65c6f95027ca4bd3efb87e4a5c067a0383",
    "boards",
    [8, 8]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1232-ao4",
    "6ES7232-4HD50-0XB0",
    batch29TypeLabels.boardAnalogOutput,
    "sha256:8a7be2835388c517b3c7b0b39fc1952caec5e38c7f61fc5d2913dbbbaeb4f322",
    "boards",
    [6, 6]
  ),
  createBatch29ApprovedDraft(
    "siemens-s7-1200-g2-sb1233-ai2-ao2",
    "6ES7233-4HD50-0XB0",
    batch29TypeLabels.boardAnalogIo,
    "sha256:003921eb0f50bffe46f5a4581b0d5bfb396389ccc7b929ce33a49a29d686c48b",
    "boards",
    [7, 7]
  ),
  // Batch 30: classic S7-1200 signal modules, positions 280–304.
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1221-8",
    "6ES7221-1BF32-0XB0",
    batch30TypeLabels.digitalInput,
    "sha256:976ad196444d17cdcf961ecadef5675f2826948064b8d499139f5f903acc3ba8",
    ["A", 1]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1221-16",
    "6ES7221-1BH32-0XB0",
    batch30TypeLabels.digitalInput,
    "sha256:fbcc7f37b9a96679fa44c48df9594861662be0cb7cedac44237217ad531cec7c",
    ["A", 2]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1222-1HF320XB0",
    "6ES7222-1HF32-0XB0",
    batch30TypeLabels.digitalOutput,
    "sha256:b518586ff8ba9238ec6dd4f3b901e76ff3faff634087d20545f5f6c56336afba",
    ["A", 6]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1222-1XF320XB0",
    "6ES7222-1XF32-0XB0",
    batch30TypeLabels.digitalOutput,
    "sha256:10c2a026ff2c382bef8aa16b915a2c50a44868a1be6dc6800640119d547839fd",
    ["A", 7]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1222-1HH320XB0",
    "6ES7222-1HH32-0XB0",
    batch30TypeLabels.digitalOutput,
    "sha256:4b1b87d2170813fabda516ff3172a9b43ceace81aae22db610bc54858c6d2ff9",
    ["A", 8]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1222-1BF320XB0",
    "6ES7222-1BF32-0XB0",
    batch30TypeLabels.digitalOutput,
    "sha256:6ca502debdc28565dc427f51f0984c8ce934eed99a4e74006ccffe8ef877f270",
    ["A", 3]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1222-1BH320XB0",
    "6ES7222-1BH32-0XB0",
    batch30TypeLabels.digitalOutput,
    "sha256:7bd4fe8cb4f73616d0a2b9c9e2da86e525685b47622001db1475962f0dbdf18c",
    ["A", 4]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1222-1BH321XB0",
    "6ES7222-1BH32-1XB0",
    batch30TypeLabels.digitalOutput,
    "sha256:d32c5fe74f6fc89d455a818ed5a34c18a4bcfca89b5b5487ed1b8d798df1b059",
    ["A", 5]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1223-1BH320XB0",
    "6ES7223-1BH32-0XB0",
    batch30TypeLabels.digitalIo,
    "sha256:ec91baa7f79fb0538cfeb937d144c2d7cadcb1dd3a0c42c420ef0e5204f4e4cd",
    ["A", 9]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1223-1BL320XB0",
    "6ES7223-1BL32-0XB0",
    batch30TypeLabels.digitalIo,
    "sha256:d05e634882b0147a457fd64afe3fe7002832db0449edd6a7ee8139747a37b3a6",
    ["A", 10]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1223-1PH320XB0",
    "6ES7223-1PH32-0XB0",
    batch30TypeLabels.digitalIo,
    "sha256:f5430d3db9a17b7de5f8660f2b3ca0d18e964bb424a9384a041836b3270d7cb2",
    ["A", 12]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1223-1PL320XB0",
    "6ES7223-1PL32-0XB0",
    batch30TypeLabels.digitalIo,
    "sha256:f5f0b91fb15e2e05ed5bacb69575a063d667123ae7d856051f2e185ea2ecf18f",
    ["A", 13]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1223-1QH320XB0",
    "6ES7223-1QH32-0XB0",
    batch30TypeLabels.digitalIo,
    "sha256:f48a5d0b3a28025486de753cb4e3090a531dd2649e1705da187a716be868de06",
    ["A", 14]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1223-1BL321XB0",
    "6ES7223-1BL32-1XB0",
    batch30TypeLabels.digitalIo,
    "sha256:af75c84dd96c2f09e54ee5174a374da5b4645165df7aae07c06f6596eebcdb3e",
    ["A", 11]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1226-fdi16",
    "6ES7226-6BA32-0XB0",
    batch30TypeLabels.failSafeInput,
    "sha256:82602581976e9c08d2d272fdf23f289354fd9e3e39d44310c7639ae1ad82abfa",
    ["B", 1]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1226-fdq4",
    "6ES7226-6DA32-0XB0",
    batch30TypeLabels.failSafeOutput,
    "sha256:e3ded85e2680024615c72d21a82cf4ac48e63b12285f167d04555d8368965cb3",
    ["B", 2]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1226-fdq2-relay",
    "6ES7226-6RA32-0XB0",
    batch30TypeLabels.failSafeOutput,
    "sha256:d477ea60a3da0b7288058ac83dd6e932028f7c162aa2ef57a3bfb154195e5f50",
    ["B", 3]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1231-4HD320XB0",
    "6ES7231-4HD32-0XB0",
    batch30TypeLabels.analogInput,
    "sha256:74cbef9d5caf0054e73d83476ee49247e9725d31a941efa8a11865b258f9f993",
    ["A", 15]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1231-4HF320XB0",
    "6ES7231-4HF32-0XB0",
    batch30TypeLabels.analogInput,
    "sha256:d900270f972d859ac329053e990da616aeaee07e846e01cbe22e64ac1a476ffc",
    ["A", 16]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1231-5ND320XB0",
    "6ES7231-5ND32-0XB0",
    batch30TypeLabels.analogInput,
    "sha256:ae17833f851a657ec8b883d528fc68089bd2ab7a5adbcd3f27ffc6f097bbc3c1",
    ["A", 17]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1231-5PD320XB0",
    "6ES7231-5PD32-0XB0",
    batch30TypeLabels.analogInput,
    "sha256:bd538c99b26625eea4189c3a52633fc3a187075032852704cf09552318752173",
    ["A", 24]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1231-5QF320XB0",
    "6ES7231-5QF32-0XB0",
    batch30TypeLabels.analogInput,
    "sha256:f1a65934c55f182b3edb80cb76d46ae4fd8e23e1463822542c3a4ef0d9d51504",
    ["A", 23]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1232-4HB320XB0",
    "6ES7232-4HB32-0XB0",
    batch30TypeLabels.analogOutput,
    "sha256:b2a8049ee36fc1d85132ffa1142aba045b63480f6c2eb6bc5ceaebc1c55ab307",
    ["A", 19]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1232-4HD320XB0",
    "6ES7232-4HD32-0XB0",
    batch30TypeLabels.analogOutput,
    "sha256:49018b73ab65739808449f29e17514b5e0578a10db47ae00070ff4dfb4c7bebd",
    ["A", 20]
  ),
  createBatch30ApprovedDraft(
    "siemens-s7-1200-sm1234-4HE300XB0",
    "6ES7234-4HE30-0XB0",
    batch30TypeLabels.analogIo,
    "sha256:54813c82644c800b203d189f1f7b0e86baebf0471656d2e25e51e5460fa16435",
    ["C"]
  ),
  // Batch 31: classic SM 1234, position 305.
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sm1234-4HE320XB0",
    "6ES7234-4HE32-0XB0",
    batch31TypeLabels.moduleAnalogIo,
    "sha256:ec0d9527417ee051136ac0b64c2ae9e99ee9a837fd8c330e79b45da1768ceede",
    ["classicV20", "V20 Table 1", 21]
  ),
  // SIPLUS signal modules, positions 306–317.
  createBatch31ApprovedDraft(
    "siemens-6ag12211bf324xb0",
    "6AG1221-1BF32-4XB0",
    batch31TypeLabels.moduleDigitalInput,
    "sha256:9530de49bbe33bdc627278e7dc1fa7a1790057440a801de6f16a4091a0942401",
    ["st70", "ST 70 2025 p. 3/70", 1]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12211bh324xb0",
    "6AG1221-1BH32-4XB0",
    batch31TypeLabels.moduleDigitalInput,
    "sha256:21d1b5207af5760be5ea7e7bb240142b77261727af2084c20da8bf789ba1b11d",
    ["st70", "ST 70 2025 p. 3/70", 3]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12221bf324xb0",
    "6AG1222-1BF32-4XB0",
    batch31TypeLabels.moduleDigitalOutput,
    "sha256:10b112eb1255a6527bd2461fef00686fa2b0cd8f3962dc1614aed897106f7b0c",
    ["st70", "ST 70 2025 p. 3/74", 1]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12221bh324xb0",
    "6AG1222-1BH32-4XB0",
    batch31TypeLabels.moduleDigitalOutput,
    "sha256:6e7954550be3ea85541edfb4368d6b0548ae173aafb4dbf0dad124fa958be06a",
    ["st70", "ST 70 2025 p. 3/74", 3]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12221hf324xb0",
    "6AG1222-1HF32-4XB0",
    batch31TypeLabels.moduleDigitalOutput,
    "sha256:a63b7b6d9587800fd8c40c6d3d629243f7241f45d75428ba88ae5e382e39ad6d",
    ["st70", "ST 70 2025 p. 3/74", 5]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12221hh324xb0",
    "6AG1222-1HH32-4XB0",
    batch31TypeLabels.moduleDigitalOutput,
    "sha256:1bfa43b157174480e3ff0c671bfd4170b34da3dcb03e9ef7be2c499f880899e7",
    ["st70", "ST 70 2025 p. 3/74", 9]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12221xf324xb0",
    "6AG1222-1XF32-4XB0",
    batch31TypeLabels.moduleDigitalOutput,
    "sha256:489103c6202108c979cfafc512b41c74e9efd759b5bbc151dffa9d964e2c2130",
    ["st70", "ST 70 2025 p. 3/74", 7]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12231bh324xb0",
    "6AG1223-1BH32-4XB0",
    batch31TypeLabels.moduleDigitalIo,
    "sha256:11035262897100ff9cc9b9f68c3d40cdec582bafb7f83ec3f444ff0738167e6c",
    ["st70", "ST 70 2025 p. 3/80", 1]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12231bl324xb0",
    "6AG1223-1BL32-4XB0",
    batch31TypeLabels.moduleDigitalIo,
    "sha256:e6ac2574106e25573bda9e36b23fd11309a8522338fb095f3269b90f21dc6c24",
    ["st70", "ST 70 2025 p. 3/80", 3]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12231ph324xb0",
    "6AG1223-1PH32-4XB0",
    batch31TypeLabels.moduleDigitalIo,
    "sha256:f0c5e0ba3b2b7686aa775267f43ea361f9a53fc9cff4e6ea97469f4531a75187",
    ["st70", "ST 70 2025 p. 3/80", 5]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12231pl324xb0",
    "6AG1223-1PL32-4XB0",
    batch31TypeLabels.moduleDigitalIo,
    "sha256:2948d6f08a77daae3e40562ff9b1a1907d12c9495dad3685c73b8ff4817a1e00",
    ["st70", "ST 70 2025 p. 3/80", 7]
  ),
  createBatch31ApprovedDraft(
    "siemens-6ag12231qh324xb0",
    "6AG1223-1QH32-4XB0",
    batch31TypeLabels.moduleDigitalIo,
    "sha256:500b182a62d29bcdce72d06ee6d92e84731d5a4f64873b061c56fcc763dde3da",
    ["st70", "ST 70 2025 p. 3/80", 9]
  ),
  // Classic SIMATIC signal boards, positions 318–328.
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1221-di4-24vdc-200khz-3bd30-0xb0",
    "6ES7221-3BD30-0XB0",
    batch31TypeLabels.boardDigitalInput,
    "sha256:66d76bdf80a226d71542785022ea1d55fa693e4ade5ee065558415548fa0923e",
    ["classicV20", "V20 Table 2", 1]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1221-di4-5vdc-200khz-3ad30-0xb0",
    "6ES7221-3AD30-0XB0",
    batch31TypeLabels.boardDigitalInput,
    "sha256:a916ffd59bedc0d30aca00fe8adf78b6ef94d2330ca0bc372a1462c97474dc20",
    ["classicV20", "V20 Table 2", 2]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1222-dq4-24vdc-200khz-1bd30-0xb0",
    "6ES7222-1BD30-0XB0",
    batch31TypeLabels.boardDigitalOutput,
    "sha256:1f1535e71dfd69dccbfec3323c5d045a2307b1edf9484af0ff1d0e6a07031e7d",
    ["classicV20", "V20 Table 2", 3]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1222-dq4-5vdc-200khz-1ad30-0xb0",
    "6ES7222-1AD30-0XB0",
    batch31TypeLabels.boardDigitalOutput,
    "sha256:10a4adef6660e3108f3b84931004dda329911b620f98c0d6299c573049919b41",
    ["classicV20", "V20 Table 2", 4]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1223-di2-do2-0bd30-0xb0",
    "6ES7223-0BD30-0XB0",
    batch31TypeLabels.boardDigitalIo,
    "sha256:7dd974fe0dccf70791346586977614fc024dc2edca368d8e6a89467c63fc337c",
    ["classicV20", "V20 Table 2", 5]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1223-di2-do2-24vdc-200khz-3bd30-0xb0",
    "6ES7223-3BD30-0XB0",
    batch31TypeLabels.boardDigitalIo,
    "sha256:1c439449f9048593eb97c9ff8c3d4f9330e46d15adb9efa458bcc755b80c0cf6",
    ["classicV20", "V20 Table 2", 6]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1223-di2-do2-5vdc-200khz-3ad30-0xb0",
    "6ES7223-3AD30-0XB0",
    batch31TypeLabels.boardDigitalIo,
    "sha256:e617365a937b290692a42a9a100967212d7ca1a1401797ef64d927356c700eee",
    ["classicV20", "V20 Table 2", 7]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1231-ai1-4ha30-0xb0",
    "6ES7231-4HA30-0XB0",
    batch31TypeLabels.boardAnalogInput,
    "sha256:57e06543972e0afca44a1d4b0b18d696613f3bdc9602f1294a245589f93e9c5b",
    ["classicV20", "V20 Table 2", 9]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1231-ai1-rtd-5pa30-0xb0",
    "6ES7231-5PA30-0XB0",
    batch31TypeLabels.boardAnalogInput,
    "sha256:6546638b48ec828994d5c971f2b4c5691cdde5666314afa4c6475a3a69f29fac",
    ["classicV20", "V20 Table 2", 11]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1231-ai1-tc-5qa30-0xb0",
    "6ES7231-5QA30-0XB0",
    batch31TypeLabels.boardAnalogInput,
    "sha256:40a579a1819e1341e0a16fbeb0b3e47c78a76233ffb466a1f4e967adec11d98b",
    ["classicV20", "V20 Table 2", 10]
  ),
  createBatch31ApprovedDraft(
    "siemens-s7-1200-sb1232-ao1-4ha30-0xb0",
    "6ES7232-4HA30-0XB0",
    batch31TypeLabels.boardAnalogOutput,
    "sha256:4f23b256352daa74644994c9d5c0fe767c956463a45179f2bd3ba6df9552cd40",
    ["classicV20", "V20 Table 2", 8]
  ),
  // SIPLUS signal board, position 329.
  createBatch31ApprovedDraft(
    "siemens-siplus-s7-1200-sb1221-di4-5vdc-3ad30-5xb0",
    "6AG1221-3AD30-5XB0",
    batch31TypeLabels.boardDigitalInput,
    "sha256:9e52704a93ca7530df19e412360d8a43844426dbce45b30ffeafd27d279dafdf",
    ["st70", "ST 70 2025 p. 3/72", 1]
  ),
  // Batch 32: SIPLUS signal boards, positions 330–340.
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1221-di4-24vdc-3bd30-5xb0",
    "6AG1221-3BD30-5XB0",
    batch32TypeLabels.boardDigitalInput,
    "sha256:c694fe6621c371ce7d312fbaf2271485a1b8a54c88941d5dfacab5705815e8da",
    ["st70", 138, "SB 1221 order row"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1222-dq4-5vdc-1ad30-5xb0",
    "6AG1222-1AD30-5XB0",
    batch32TypeLabels.boardDigitalOutput,
    "sha256:f8b827c7f5dbfe19a37881d4a6e0a90b8fad36445371d2d06dd7295f727c19b9",
    ["st70", 146, "SB 1222 article col. 1"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1222-dq4-24vdc-1bd30-5xb0",
    "6AG1222-1BD30-5XB0",
    batch32TypeLabels.boardDigitalOutput,
    "sha256:1ba2566aa20c16edd326f3a85b70f8a6b4612324c1c7a36b7b9dda115731d282",
    ["st70", 146, "SB 1222 article col. 2"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1223-di2-dq2-rail-0bd30-1xb0",
    "6AG2223-0BD30-1XB0",
    batch32TypeLabels.boardDigitalIo,
    "sha256:56e97956d96c4fdb4dd95297159d1bb7905d955d9f0b0da1b4e7076b41472f96",
    ["ic12", 564, "SB 1223 RAIL order row"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1223-di2-dq2-24vdc-0bd30-4xb0",
    "6AG1223-0BD30-4XB0",
    batch32TypeLabels.boardDigitalIo,
    "sha256:ad1d763bd1906bdddc8fcb32354ceaa7f76dfb8b22fed7530725787c3fe8a413",
    ["st70", 152, "SB 1223 order 1"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1223-di2-dq2-24vdc-0bd30-5xb0",
    "6AG1223-0BD30-5XB0",
    batch32TypeLabels.boardDigitalIo,
    "sha256:ad10b206de7198dd3abc815d7affab9e64c02ead8ab24fdda72fd3b189c15914",
    ["st70", 152, "SB 1223 order 2"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1223-di2-dq2-5vdc-3ad30-5xb0",
    "6AG1223-3AD30-5XB0",
    batch32TypeLabels.boardDigitalIo,
    "sha256:55b50309d47512ac9fb9fef21466c370f2c1ff3f8851ebed96548f08fba688cb",
    ["st70", 152, "SB 1223 order 3"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1223-di2-dq2-24vdc-3bd30-5xb0",
    "6AG1223-3BD30-5XB0",
    batch32TypeLabels.boardDigitalIo,
    "sha256:eea6c5a2c2181fc21cf971f219b91cbcec7d5c983b292083d95496adb50794a9",
    ["st70", 152, "SB 1223 order 4"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1231-ai1-rtd-5pa30-5xb0",
    "6AG1231-5PA30-5XB0",
    batch32TypeLabels.boardAnalogInput,
    "sha256:4431161941aa4ca99143400c65a08ef16da79a72530e07746e7c4b9e4ed677a2",
    ["st70", 184, "SB 1231 RTD order row"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1232-ao1-4ha30-4xb0",
    "6AG1232-4HA30-4XB0",
    batch32TypeLabels.boardAnalogOutput,
    "sha256:d23c2cd9318e907c023b0918245061f4ac68bf6b77c1e420c67f0ac95610acb3",
    ["st70", 176, "SB 1232 order 2"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-sb1232-ao1-4ha30-5xb0",
    "6AG1232-4HA30-5XB0",
    batch32TypeLabels.boardAnalogOutput,
    "sha256:171f737b0663d3bf90675d18b7af32c238e32631f21dede8213507571c78142c",
    ["st70", 176, "SB 1232 order 1"]
  ),
  // Batch 32: SIMATIC communication modules, positions 341–345.
  createBatch32ApprovedDraft(
    "siemens-s7-1200-cm1241-rs232-1ah32-0xb0",
    "6ES7241-1AH32-0XB0",
    batch32TypeLabels.communicationModule,
    "sha256:653e014e2eece456ace62f023c3224f54de088972a7248b50d99c930bf7cf9a0",
    ["st70", 200, "CM 1241 ordering data", 1]
  ),
  createBatch32ApprovedDraft(
    "siemens-s7-1200-cm1241-rs422-485-1ch32-0xb0",
    "6ES7241-1CH32-0XB0",
    batch32TypeLabels.communicationModule,
    "sha256:e5d1195b1d1ca4b76640c7380957f5cfcd695af5b91eb9fd913d44c1ab3f3592",
    ["st70", 200, "CM 1241 ordering data", 2]
  ),
  createBatch32ApprovedDraft(
    "siemens-s7-1200-cm1242-5-5dx30-0xe0",
    "6GK7242-5DX30-0XE0",
    batch32TypeLabels.communicationModule,
    "sha256:ee90141a6de36960b75de30ac78ff7e0238268224a67b6796f2d8bc40dcc24bb",
    ["st70", 203, "CM 1242-5 ordering data", 4]
  ),
  createBatch32ApprovedDraft(
    "siemens-s7-1200-cm1243-2-2aa30-0xb0",
    "3RK7243-2AA30-0XB0",
    batch32TypeLabels.communicationModule,
    "sha256:0b06fa83469441596e993a581712245170772b78d63acec95594f934206697de",
    ["st70", 206, "CM 1243-2 ordering data", 5]
  ),
  createBatch32ApprovedDraft(
    "siemens-s7-1200-cm1243-5-5dx30-0xe0",
    "6GK7243-5DX30-0XE0",
    batch32TypeLabels.communicationModule,
    "sha256:6082381a7ef8f915bb931bb9270e257c5277b028af626644908606b7314e9ad2",
    ["st70", 209, "CM 1243-5 ordering data", 3]
  ),
  // Batch 32: SIPLUS communication modules, positions 346–354.
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1241-rs232-1ah32-4xb0",
    "6AG1241-1AH32-4XB0",
    batch32TypeLabels.communicationModule,
    "sha256:ccf58392a2a17fbede9dee3d35551833de840f12ef486ca258c731d1046151a4",
    ["st70", 223, "CM 1241 order 3"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1241-rs422-485-1ch32-4xb0",
    "6AG1241-1CH32-4XB0",
    batch32TypeLabels.communicationModule,
    "sha256:ee035f5e2a03c131c471760c08086f6397d39cd1fa2ae2d734eeefe15d626435",
    ["st70", 223, "CM 1241 order 4"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1242-5-5dx30-2xe0",
    "6AG1242-5DX30-2XE0",
    batch32TypeLabels.communicationModule,
    "sha256:ca5e2d1ca64300e3b44d8af048e07d7419521b9b6dfcebb7185f7f839c829d0f",
    ["st70", 226, "CM 1242-5 order"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1243-2-2aa30-7xb0",
    "6AG1243-2AA30-7XB0",
    batch32TypeLabels.communicationModule,
    "sha256:83e9bbd1519bd4cb0bba1f0760c4a98c970ec6947841cf310a3e541d563995a1",
    ["st70", 227, "CM 1243-2 order"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1243-5-5dx30-2xe0",
    "6AG1243-5DX30-2XE0",
    batch32TypeLabels.communicationModule,
    "sha256:a133fa2d8b4bfa7257b7267101133adc5771209c44c2549d7d35f08d824125a6",
    ["st70", 228, "CM 1243-5 order"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1241-rs232-1ah32-2xb0",
    "6AG1241-1AH32-2XB0",
    batch32TypeLabels.communicationModule,
    "sha256:8455beb2d4838f3b0dae372afd9af5119a2f854b8e7cd20469227e170f7e11d3",
    ["st70", 223, "CM 1241 order 1"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1241-rs422-485-1ch32-2xb0",
    "6AG1241-1CH32-2XB0",
    batch32TypeLabels.communicationModule,
    "sha256:d4f462c63daec1ede4c5019444c5f01f6f60ff553b7ef65fff9dc1004b0dcbca",
    ["st70", 223, "CM 1241 order 2"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1241-rs232-rail-1ah32-1xb0",
    "6AG2241-1AH32-1XB0",
    batch32TypeLabels.communicationModule,
    "sha256:eb9090636a062f2aafdb6142fe3717f7cbccd23ff92132165d2052d0ace9a147",
    ["ic12", 574, "CM 1241 RAIL col. 1"]
  ),
  createBatch32ApprovedDraft(
    "siemens-siplus-s7-1200-cm1241-rs422-485-rail-1ch32-1xb0",
    "6AG2241-1CH32-1XB0",
    batch32TypeLabels.communicationModule,
    "sha256:adeafc73680fc895f1211fd4456f8891a38223577196923dc78b628910a8fd93",
    ["ic12", 574, "CM 1241 RAIL col. 2"]
  ),
  createBatch33ApprovedDraft(
    "siemens-siplus-s7-1200-cm1242-5-rail-5dx30-1xe0",
    "6AG2242-5DX30-1XE0",
    "sha256:3dfe4b4d3e9eb63fba736f6c75469df173019058e007455528a183db960109c5",
    582, "6/40", "CM 1242-5 RAIL"
  ),
  createBatch33ApprovedDraft(
    "siemens-siplus-s7-1200-cm1243-5-rail-5dx30-1xe0",
    "6AG2243-5DX30-1XE0",
    "sha256:24de34c7831d0edceb5c2e401c2c2ac6c9a2a75cd8a5a69c2b57acfd0de30570",
    586, "6/44", "CM 1243-5 RAIL"
  ),
  // Batch 34: S7-1200 communication products, positions 357–367.
  createBatch34ApprovedDraft(
    "siemens-s7-1200-rf120c-0la00",
    "6GT2002-0LA00",
    "module",
    "sha256:61b999969cf6152e2e9790bbc7ba9236ac009abebe366b8833d8b07882eefeed",
    "https://cache.industry.siemens.com/dl/files/950/77485950/att_109624/v1/BA_RF120C_76_en-US.pdf#page=76 (PDF page 76, printed page 76)"
  ),
  createBatch34ApprovedDraft(
    "siemens-s7-1200-cp1242-7-7kx31-0xe0",
    "6GK7242-7KX31-0XE0",
    "processor",
    "sha256:152ae24bbc691d70e5655a4ec1c1fe9a388820e2529bbb0f7023007b88685530",
    "https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf#page=211 (PDF page 211, printed page 3/143)"
  ),
  createBatch34ApprovedDraft(
    "siemens-s7-1200-cp1243-1-1bx30-0xe0",
    "6GK7243-1BX30-0XE0",
    "processor",
    "sha256:a96ab3a3c88a29d2a01552d0f1a02a1948db1acf2ff7ac004cef81e85ccda872",
    "https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2 (PDF page 2)"
  ),
  createBatch34ApprovedDraft(
    "siemens-s7-1200-cp1243-7-lte-eu-7kx30-0xe0",
    "6GK7243-7KX30-0XE0",
    "processor",
    "sha256:2e4527b3c39fe5e5561acc90d075fa368cd5023ae39ab414c19b912bc5a0dbad",
    "https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2 (PDF page 2)"
  ),
  createBatch34ApprovedDraft(
    "siemens-s7-1200-cp1243-7-lte-us-7sx30-0xe0",
    "6GK7243-7SX30-0XE0",
    "processor",
    "sha256:7f030339271d11ce935e8d83ff0a2888b11804b8a2bd50f156dc0f8fe1d1ffd5",
    "https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2 (PDF page 2)"
  ),
  createBatch34ApprovedDraft(
    "siemens-s7-1200-cp1243-8-irc-8rx30-0xe0",
    "6GK7243-8RX30-0XE0",
    "processor",
    "sha256:7b4280089aeb0d8ef720dca6a400237115b3d6170ebfb7e608ba6c861496f36d",
    "https://cache.industry.siemens.com/dl/files/342/109766342/att_1148320/v1/Ordering_overview_Telecontrol_EN.pdf#page=2 (PDF page 2)"
  ),
  createBatch34ApprovedDraft(
    "siemens-siplus-s7-1200-cp1243-1-1bx30-2ax0",
    "6AG1243-1BX30-2AX0",
    "processor",
    "sha256:0c06e37ad77ec684b922d5f440e0e61e7aefc8cb67691f0d7a06739d4ebedc1a",
    "https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=230 (PDF page 230, printed page 3/160)"
  ),
  createBatch34ApprovedDraft(
    "siemens-siplus-s7-1200-cp1243-1-t1-rail-1bx30-1xe0",
    "6AG2243-1BX30-1XE0",
    "processor",
    "sha256:1649b61a73f860b5b167b59f5196242b8b83e68393fd30d02bd0d3fc8b71889f",
    "https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf#page=592 (PDF page 592, printed page 6/50)"
  ),
  createBatch34ApprovedDraft(
    "siemens-s7-1200-cb1241-rs485-1ch30-1xb0",
    "6ES7241-1CH30-1XB0",
    "board",
    "sha256:c4cf433dd19027b9071737a737be997b2485b131cdc6aeb397865ea4315c82b9",
    "https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=202 (PDF page 202, printed page 3/132)"
  ),
  createBatch34ApprovedDraft(
    "siemens-siplus-s7-1200-cb1241-rs485-1ch30-5xb1",
    "6AG1241-1CH30-5XB1",
    "board",
    "sha256:05c111d075b53a39e5b7a45b51c93f10c1521e876ef063430a50ebb09d85d088",
    "https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=225 (PDF page 225, printed page 3/155)"
  ),
  createBatch34ApprovedDraft(
    "siemens-siplus-s7-1200-cb1241-rs485-t1-rail-1ch30-1xb0",
    "6AG2241-1CH30-1XB0",
    "board",
    "sha256:18ada113a36985440c1e40b5c4db2309e190f69f0de5a102f3da496af588ad64",
    "https://cache.industry.siemens.com/dl/files/824/109747824/att_1115550/v1/IC12_EN_2023_WEB_II_202209141408233539.pdf#page=579 (PDF page 579, printed page 6/37)"
  ),
  {
    productId: "siemens-s7-1200-sm1278-4bd32-0xb0",
    shortDescription: [
      { kind: "technical", value: "6ES7278-4BD32-0XB0" },
      { kind: "text", value: "، ماژول سیگنال" },
    ],
    description: [
      [
        { kind: "technical", value: "6ES7278-4BD32-0XB0" },
        { kind: "text", value: "، ماژول سیگنال" },
      ],
    ],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T08:05:39Z",
      reviewedContentHash: "sha256:d3fedd0f266909f67da987c7c7083329697b392738e84586835950441f2d0372",
      evidenceRef:
        "Linguistic approval. Independent Batch 35 revised review dated 2026-12-05. Reviewed archive SHA-256 32b09f0ff8d667c4e2b23f5c163b3fc093857fb26f37185d0b2467f4f92431ea. Reviewed patch SHA-256 f1db80408e9c0929cad683f68fef55b328586bbed26fc475965e209796247e81.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T08:05:39Z",
      reviewedContentHash: "sha256:d3fedd0f266909f67da987c7c7083329697b392738e84586835950441f2d0372",
      evidenceRef:
        "Technical approval. Independent Batch 35 revised review dated 2026-12-05. Reviewed archive SHA-256 32b09f0ff8d667c4e2b23f5c163b3fc093857fb26f37185d0b2467f4f92431ea. Reviewed patch SHA-256 f1db80408e9c0929cad683f68fef55b328586bbed26fc475965e209796247e81. Siemens ST 70 2025, printed 3/122, PDF p. 191, Ordering data product row 1: https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2025.pdf#page=191. Signal-module classification corroborated by Siemens ST 70 2021, PDF p. 181: https://cache.industry.siemens.com/dl/files/167/109744167/att_1076941/v1/simatic-st70-complete-english-2021.pdf#page=181.",
    },
  },
  {
    productId: "siemens-siplus-s7-1200-sm1278-4bd32-2xb0",
    shortDescription: [
      { kind: "technical", value: "6AG1278-4BD32-2XB0" },
      { kind: "text", value: "، ماژول سیگنال" },
    ],
    description: [
      [
        { kind: "technical", value: "6AG1278-4BD32-2XB0" },
        { kind: "text", value: "، ماژول سیگنال" },
      ],
    ],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T08:05:39Z",
      reviewedContentHash: "sha256:bc3efc4e1628643e4d7635e1cc80b23b8e9298be5251e3cbe3a64bf71045b42f",
      evidenceRef:
        "Linguistic approval. Independent Batch 35 revised review dated 2026-12-05. Reviewed archive SHA-256 32b09f0ff8d667c4e2b23f5c163b3fc093857fb26f37185d0b2467f4f92431ea. Reviewed patch SHA-256 f1db80408e9c0929cad683f68fef55b328586bbed26fc475965e209796247e81.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T08:05:39Z",
      reviewedContentHash: "sha256:bc3efc4e1628643e4d7635e1cc80b23b8e9298be5251e3cbe3a64bf71045b42f",
      evidenceRef:
        "Technical approval. Independent Batch 35 revised review dated 2026-12-05. Reviewed archive SHA-256 32b09f0ff8d667c4e2b23f5c163b3fc093857fb26f37185d0b2467f4f92431ea. Reviewed patch SHA-256 f1db80408e9c0929cad683f68fef55b328586bbed26fc475965e209796247e81. Siemens ST 70 2025, printed 3/123, PDF p. 192, Ordering data product row 2: https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2025.pdf#page=192.",
    },
  },
  {
    productId: "siemens-siplus-s7-1200-sm1278-4bd32-4xb0",
    shortDescription: [
      { kind: "technical", value: "6AG1278-4BD32-4XB0" },
      { kind: "text", value: "، ماژول سیگنال" },
    ],
    description: [
      [
        { kind: "technical", value: "6AG1278-4BD32-4XB0" },
        { kind: "text", value: "، ماژول سیگنال" },
      ],
    ],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T08:05:39Z",
      reviewedContentHash: "sha256:27e5afc6c526f78b5ed9afb9e8b5730fad0a9589697bdaac11a8a9aada49fac1",
      evidenceRef:
        "Linguistic approval. Independent Batch 35 revised review dated 2026-12-05. Reviewed archive SHA-256 32b09f0ff8d667c4e2b23f5c163b3fc093857fb26f37185d0b2467f4f92431ea. Reviewed patch SHA-256 f1db80408e9c0929cad683f68fef55b328586bbed26fc475965e209796247e81.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Siemiran",
      reviewedAt: "2026-12-05T08:05:39Z",
      reviewedContentHash: "sha256:27e5afc6c526f78b5ed9afb9e8b5730fad0a9589697bdaac11a8a9aada49fac1",
      evidenceRef:
        "Technical approval. Independent Batch 35 revised review dated 2026-12-05. Reviewed archive SHA-256 32b09f0ff8d667c4e2b23f5c163b3fc093857fb26f37185d0b2467f4f92431ea. Reviewed patch SHA-256 f1db80408e9c0929cad683f68fef55b328586bbed26fc475965e209796247e81. Siemens ST 70 2025, printed 3/123, PDF p. 192, Ordering data product row 1: https://support.industry.siemens.com/cs/attachments/109744167/simatic-st70-complete-english-2025.pdf#page=192.",
    },
  },
  createBatch36ApprovedDraft(
    "siemens-s7-1200-sim1274-1xf30-0xa0",
    "6ES7274-1XF30-0XA0",
    "شبیه‌ساز ورودی",
    "sha256:9a261548853bf1fa24bdb6e1844a6686169df82bcd7ffb687b965b16c24077e3",
    "Direct official V20 HTML, Spare parts and other hardware, Table 1, exact 6ES7274-1XF30-0XA0 order row (reader line 1091): https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_eses_20/ordering-information/spare-parts-and-other-hardware. Input simulators, Table 1, exact article-number row: https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/technical-specifications/input-simulators?contentId=24CzEh6lH0zMFkySTwIrcg."
  ),
  createBatch36ApprovedDraft(
    "siemens-s7-1200-sim1274-1xh30-0xa0",
    "6ES7274-1XH30-0XA0",
    "شبیه‌ساز ورودی",
    "sha256:acf1db2fcb07c239d31e82c81db01e6f2a73244198c7f66dfb9c4960f4c216f0",
    "Direct official V20 HTML, Spare parts and other hardware, Table 1, exact 6ES7274-1XH30-0XA0 order row (reader line 1092): https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_eses_20/ordering-information/spare-parts-and-other-hardware. Input simulators, Table 1, exact article-number row: https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/technical-specifications/input-simulators?contentId=24CzEh6lH0zMFkySTwIrcg."
  ),
  createBatch36ApprovedDraft(
    "siemens-s7-1200-sim1274-1xk30-0xa0",
    "6ES7274-1XK30-0XA0",
    "شبیه‌ساز ورودی",
    "sha256:cc2962c1c2167cf7d44ed5d220f5ea4982062107f8496b0585d1c2a4b542387a",
    "Direct official V20 HTML, Spare parts and other hardware, Table 1, exact 6ES7274-1XK30-0XA0 order row (reader line 1093): https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_eses_20/ordering-information/spare-parts-and-other-hardware. Input simulators, Table 1, exact article-number row: https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/technical-specifications/input-simulators?contentId=24CzEh6lH0zMFkySTwIrcg."
  ),
  createBatch36ApprovedDraft(
    "siemens-s7-1200-siwarex-wp231-4960-2aa01",
    "7MH4960-2AA01",
    "ماژول توزین",
    "sha256:23bc4e062f4ee210357f54f51ad36cbd3e24c90a4a3b1feb625e03b35b799644",
    "Direct official V20 HTML, Ordering Information, Table 1, Technology modules, WP231 exact order row (reader line 1116): https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs. Corroborated by parsed official system manual, PDF p. 1275: https://cache.industry.siemens.com/dl/files/302/109977302/att_1307432/v1/s71200_system_manual_en-US.pdf#page=1275."
  ),
  createBatch36ApprovedDraft(
    "siemens-s7-1200-siwarex-wp241-4960-4aa01",
    "7MH4960-4AA01",
    "ماژول توزین",
    "sha256:e66f76af1dd406411d619e03e41432464467fcb83e624f2d86bf1e9480ef74bf",
    "Direct official V20 HTML, Ordering Information, Table 1, Technology modules, WP241 exact order row (reader line 1117): https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs. Corroborated by parsed official system manual, PDF p. 1275: https://cache.industry.siemens.com/dl/files/302/109977302/att_1307432/v1/s71200_system_manual_en-US.pdf#page=1275."
  ),
  createBatch36ApprovedDraft(
    "siemens-s7-1200-siwarex-wp251-4960-6aa01",
    "7MH4960-6AA01",
    "ماژول توزین",
    "sha256:e453288292df68da3fe0ef2287e8f1cd69bddacce4925912622832d115859ab2",
    "Direct official V20 HTML, Ordering Information, Table 1, Technology modules, WP251 exact order row (reader line 1118): https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs. Corroborated by parsed official system manual, PDF p. 1275: https://cache.industry.siemens.com/dl/files/302/109977302/att_1307432/v1/s71200_system_manual_en-US.pdf#page=1275."
  ),
  createBatch36ApprovedDraft(
    "siemens-s7-1200-csm1277-1aa10-0aa0",
    "6GK7277-1AA10-0AA0",
    "سوئیچ شبکه",
    "sha256:6cdc44b0be8a29357850f6a7a60e7b654963ac73a652887a144bd7dcfff924ec",
    "Parsed official CSM 1277 operating instructions, p. 17, Order numbers, first data row: https://cache.industry.siemens.com/dl/files/313/36087313/att_74875/v1/BA_S7-1200-CSM1277_76.pdf#page=17."
  ),
  createBatch36ApprovedDraft(
    "siemens-siplus-net-s7-1200-csm1277-1aa10-2aa0",
    "6AG1277-1AA10-2AA0",
    "سوئیچ شبکه",
    "sha256:66d05b5d8ae7b20caefa9d01a3196e59e108baba0452d2837db9f71c76c064cb",
    "Parsed official ST 70 2023, printed p. 3/162, PDF p. 232, Ordering data, exact SIPLUS 6AG1277-1AA10-2AA0 order row: https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=232."
  ),
  createBatch36ApprovedDraft(
    "siemens-siplus-net-s7-1200-csm1277-1aa10-4aa0",
    "6AG1277-1AA10-4AA0",
    "سوئیچ شبکه",
    "sha256:1fc77436414ff3955ca764ff8abf5456789c9566b482d5ccd69fbbf7c560c508",
    "Parsed official ST 70 2023, printed p. 3/162, PDF p. 232, Ordering data, exact SIPLUS 6AG1277-1AA10-4AA0 order row: https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=232."
  ),
  createBatch37ApprovedDraft(
    "siemens-siplus-cms1200-sm1281-1aa10-0aa0",
    "6AT8007-1AA10-0AA0",
    "ماژول پایش وضعیت",
    "sha256:e5d847314034d4c84b567baa5fbe7811398840d7c7f5e2140bd83bf4091ed710",
    "Siemens D 99 July 2025 German edition, printed 9/22, PDF p. 138, Auswahl- und Bestelldaten first data row, exact SM 1281 Condition Monitoring module. Direct parsed official PDF: https://cache.industry.siemens.com/dl/files/345/109963345/att_1337888/v1/motion-control-drives-D99-complete-German-2025-07.pdf#page=138"
  ),
  createBatch37ApprovedDraft(
    "siemens-s7-1200-bb1297-0ax30-0xa0",
    "6ES7297-0AX30-0XA0",
    "برد باتری",
    "sha256:2b79d7f14c5671be63a11ed259999176aa850848bac931c8d0d55aa2ae6c4871",
    "Siemens S7-1200 V20 Ordering Information, Table 2 Signal boards (SB) and battery boards (BBs), Battery row, reader line 1133. Direct official HTML: https://docs.tia.siemens.cloud/r/simatic_s7_1200_manual_collection_enus_20/ordering-information/signal-modules-sms-signal-boards-sbs-and-battery-boards-bbs"
  ),
  createBatch37ApprovedDraft(
    "siemens-s7-1200-dcm1271-1aa30-0aa0",
    "3RK7271-1AA30-0AA0",
    "ماژول جداسازی داده",
    "sha256:bb1b74d8846eabdd5947e99efb26908cea68d4fa5e2f81fed0031344c76e5cad",
    "Siemens ST 70 2023, printed 3/138, PDF p. 208, Ordering data first data row, reader line 13519. Direct parsed official PDF: https://cache.industry.siemens.com/dl/files/167/109744167/att_1145924/v1/simatic-st70-complete-english-2023.pdf#page=208"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-312-1ae14-0ab0",
    "6ES7312-1AE14-0AB0",
    "SIMATIC S7-300 CPU 312",
    "sha256:11168551ad70ec582a9e94fa91935c03419428416f72fffa8584fe1642976b4d",
    "https://support.industry.siemens.com/cs/products/6ES7312-1AE14-0AB0/cpu312-32kb?lc=en-DE&pid=517602&dtp=&mlfb=6ES7312-1AE14-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-314-1ag14-0ab0",
    "6ES7314-1AG14-0AB0",
    "SIMATIC S7-300 CPU 314",
    "sha256:dd6597db5eb91ef0e531bef8b4fb143a3373653434d411ad0956abe914c3cd6e",
    "https://support.industry.siemens.com/cs/products/6ES7314-1AG14-0AB0/cpu314-128-kb?lc=en-DE&pid=410459&dtp=&mlfb=6ES7314-1AG14-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-315-2dp-2ah14-0ab0",
    "6ES7315-2AH14-0AB0",
    "SIMATIC S7-300 CPU 315-2 DP",
    "sha256:b6f55957f2534d7616d14ac72007caba11f5937d74197e4d8a6eba22a2d5c60d",
    "https://support.industry.siemens.com/cs/products/6ES7315-2AH14-0AB0/cpu315-2dp-256-kb?lc=en-DE&pid=155410&dtp=&mlfb=6ES7315-2AH14-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-315-2pn-dp-2eh14-0ab0",
    "6ES7315-2EH14-0AB0",
    "SIMATIC S7-300 CPU 315-2 PN/DP",
    "sha256:1e3d3d813fbc128a34d7ae9c8f9e835f78f693ae6861799e39991d2561c8f4fe",
    "https://support.industry.siemens.com/cs/products/6ES7315-2EH14-0AB0/cpu315-2-pn-dp-384-kb?lc=en-DE&pid=480032&dtp=&mlfb=6ES7315-2EH14-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-317-2dp-2ak14-0ab0",
    "6ES7317-2AK14-0AB0",
    "SIMATIC S7-300 CPU 317-2 DP",
    "sha256:ac0e99aab364c0254c0971b8f82355fc964b727f4d307a56be0d96aa1759311d",
    "https://support.industry.siemens.com/cs/products/6ES7317-2AK14-0AB0/cpu317-2-dp-1-mb?lc=en-DE&pid=265605&dtp=&mlfb=6ES7317-2AK14-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-317-2pn-dp-2ek14-0ab0",
    "6ES7317-2EK14-0AB0",
    "SIMATIC S7-300 CPU 317-2 PN/DP",
    "sha256:dd7e6a3609aefe1a8a61ecacd05556200ff0d9b747afa311a6f3c36046e9f1af",
    "https://support.industry.siemens.com/cs/products/6ES7317-2EK14-0AB0/cpu317-2-pn-dp-1-mb?lc=en-DE&pid=103338&dtp=&mlfb=6ES7317-2EK14-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-319-3pn-dp-3el01-0ab0",
    "6ES7318-3EL01-0AB0",
    "SIMATIC S7-300 CPU 319-3 PN/DP",
    "sha256:59e459f2e8af89dee71ce3680820a7766cca7c3d9e6d5b11d37e4c0911f0f721",
    "https://support.industry.siemens.com/cs/products/6ES7318-3EL01-0AB0/cpu319-3-pn-dp-2-mb?lc=en-DE&pid=525543&dtp=&mlfb=6ES7318-3EL01-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-312c-5bf04-0ab0",
    "6ES7312-5BF04-0AB0",
    "SIMATIC S7-300 CPU 312C",
    "sha256:23f95d0013ed23c12c5d4ce313b0371945146792aca0e29fe62109c5f6169f61",
    "https://support.industry.siemens.com/cs/products/6ES7312-5BF04-0AB0/cpu312c-10di-6do-64-kb?lc=en-DE&pid=124514&dtp=&mlfb=6ES7312-5BF04-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-313c-5bg04-0ab0",
    "6ES7313-5BG04-0AB0",
    "SIMATIC S7-300 CPU 313C",
    "sha256:1010907e034b8237be469040ab1126a538cb54f99e5e9cfd84b60a73809918d0",
    "https://support.industry.siemens.com/cs/products/6ES7313-5BG04-0AB0/cpu313c-24di-16do-5ai-2ao-128-kb?lc=en-DE&pid=81301&dtp=&mlfb=6ES7313-5BG04-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-313c-2ptp-6bg04-0ab0",
    "6ES7313-6BG04-0AB0",
    "SIMATIC S7-300 CPU 313C-2 PtP",
    "sha256:b5799c7cdc9bd6cd578d532e49034772f1999141961da019b917192bc7ada766",
    "https://support.industry.siemens.com/cs/products/6ES7313-6BG04-0AB0/cpu313c-2-ptp-16di-16do-128-kb?lc=en-DE&pid=88620&dtp=&mlfb=6ES7313-6BG04-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-313c-2dp-6cg04-0ab0",
    "6ES7313-6CG04-0AB0",
    "SIMATIC S7-300 CPU 313C-2 DP",
    "sha256:70b3f121699a41d6ff48aaf5c2da3fd63c81d6eb194855037ff33a4d2d36c80a",
    "https://support.industry.siemens.com/cs/products/6ES7313-6CG04-0AB0/cpu313c-2-dp-16di-16do-128-kb?lc=en-DE&pid=308335&dtp=&mlfb=6ES7313-6CG04-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-314c-2ptp-6bh04-0ab0",
    "6ES7314-6BH04-0AB0",
    "SIMATIC S7-300 CPU 314C-2 PtP",
    "sha256:7b3571d1ddfe383f1b9825bd3733a1cd339fda4b9d95c439df8e7b8d3badcba0",
    "https://support.industry.siemens.com/cs/products/6ES7314-6BH04-0AB0/cpu314c-2ptp-24di-16do-5ai-2ao-192-kb?lc=en-DE&pid=35245&dtp=&mlfb=6ES7314-6BH04-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-314c-2dp-6ch04-0ab0",
    "6ES7314-6CH04-0AB0",
    "SIMATIC S7-300 CPU 314C-2 DP",
    "sha256:892937cbf9ad3abd9fecf42fc03498b8f9cab92ff7d7d96e0ab46882683352dc",
    "https://support.industry.siemens.com/cs/products/6ES7314-6CH04-0AB0/cpu314c-2dp-24di-16do-5ai-2ao-192-kb?lc=en-DE&pid=44240&dtp=&mlfb=6ES7314-6CH04-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-314c-2pn-dp-6eh04-0ab0",
    "6ES7314-6EH04-0AB0",
    "SIMATIC S7-300 CPU 314C-2 PN/DP",
    "sha256:be3a098feca2628c76189ef726bf5c813d7cd0c9e47b0b73dc5f97682773b802",
    "https://support.industry.siemens.com/cs/products/6ES7314-6EH04-0AB0/cpu314c-2pn-dp-24di-16do-4ai-2ao-192kb?lc=en-DE&pid=495261&dtp=&mlfb=6ES7314-6EH04-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-315t-3pn-dp-7tj10-0ab0",
    "6ES7315-7TJ10-0AB0",
    "SIMATIC S7-300 CPU 315T-3 PN/DP",
    "sha256:5749086a982cdce1adbb806593b5ed4b46df6ab4a114585b2880e2f7f10271a0",
    "https://support.industry.siemens.com/cs/products/6ES7315-7TJ10-0AB0/cpu315t-3-pn-dp-384kb?lc=en-DE&pid=486855&dtp=&mlfb=6ES7315-7TJ10-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-317t-3pn-dp-7tk10-0ab0",
    "6ES7317-7TK10-0AB0",
    "SIMATIC S7-300 CPU 317T-3 PN/DP",
    "sha256:e6cfe8523f03766b705b97303bbbc6c1394885d3ddac1b3801c52c5dbd629dea",
    "https://support.industry.siemens.com/cs/products/6ES7317-7TK10-0AB0/cpu317t-3-pn-dp-1024kb?lc=en-DE&pid=14910&dtp=&mlfb=6ES7317-7TK10-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-s7-300-cpu-317tf-3pn-dp-7ul10-0ab0",
    "6ES7317-7UL10-0AB0",
    "SIMATIC S7-300 CPU 317TF-3 PN/DP",
    "sha256:56ce43294c5dd8c84ed6e6342c570927ebd66d9ed9a83f25612d277dd91da546",
    "https://support.industry.siemens.com/cs/products/6ES7317-7UL10-0AB0/cpu317tf-3-pn-dp-1-5-mb?lc=en-DE&pid=90544&dtp=&mlfb=6ES7317-7UL10-0AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-314-1ag14-7ab0",
    "6AG1314-1AG14-7AB0",
    "SIPLUS S7-300 CPU 314",
    "sha256:db66a62a87945ae590232f1610eb7ca527291a0465c89fb6790aadcaea897cc2",
    "https://support.industry.siemens.com/cs/products/6AG1314-1AG14-7AB0/siplus-s7-300-cpu314?lc=en-DE&pid=66128&dtp=&mlfb=6AG1314-1AG14-7AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-315-2dp-6ag1315-2ah14-7ab0",
    "6AG1315-2AH14-7AB0",
    "SIPLUS S7-300 CPU 315-2 DP",
    "sha256:84ead45eae5d77a930e3ac97c62cbd12d7631643f2717ea8e7ad632bc6442e81",
    "https://support.industry.siemens.com/cs/products/6AG1315-2AH14-7AB0/siplus-s7-300-cpu-315-2dp?lc=en-DE&pid=149385&dtp=&mlfb=6AG1315-2AH14-7AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-315-2pn-dp-6ag1315-2eh14-7ab0",
    "6AG1315-2EH14-7AB0",
    "SIPLUS S7-300 CPU 315-2 PN/DP",
    "sha256:0a7ca333f9248b506d6e81b37f8541d6126bcaa06b3de8ab9a54fb66587c2408",
    "https://support.industry.siemens.com/cs/products/6AG1315-2EH14-7AB0/siplus-s7-300-cpu315-2pn-dp?lc=en-DE&pid=262186&dtp=&mlfb=6AG1315-2EH14-7AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-317-2pn-dp-6ag1317-2ek14-7ab0",
    "6AG1317-2EK14-7AB0",
    "SIPLUS S7-300 CPU 317-2 PN/DP",
    "sha256:3a57b615fc2d3448651783ee0d4f69569ace5aa25414ca31bafee6381cb6c494",
    "https://support.industry.siemens.com/cs/products/6AG1317-2EK14-7AB0/siplus-s7-300-cpu317-2pn-dp?lc=en-DE&pid=121705&dtp=&mlfb=6AG1317-2EK14-7AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-312c-5bf04-7ab0",
    "6AG1312-5BF04-7AB0",
    "SIPLUS S7-300 CPU 312C",
    "sha256:5b1d4a44a4d343649ac7972d3c7a7037a886f7d0e47862c3687475fa45d9659d",
    "https://support.industry.siemens.com/cs/products/6AG1312-5BF04-7AB0/siplus-s7-300-cpu312c?lc=en-DE&pid=164097&dtp=&mlfb=6AG1312-5BF04-7AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-313c-5bg04-7ab0",
    "6AG1313-5BG04-7AB0",
    "SIPLUS S7-300 CPU 313C",
    "sha256:873699b1a7cfc812dec300abf96b77ed4cc48c899a86329b9aa7acdfd0cfdb16",
    "https://support.industry.siemens.com/cs/products/6AG1313-5BG04-7AB0/siplus-s7-300-cpu313c?lc=en-DE&pid=146058&dtp=&mlfb=6AG1313-5BG04-7AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-313c-2dp-6cg04-7ab0",
    "6AG1313-6CG04-7AB0",
    "SIPLUS S7-300 CPU 313C-2 DP",
    "sha256:58a1d440491359e2aa09c2dd528504275d1cea64c883039e6674534e0566f547",
    "https://support.industry.siemens.com/cs/products/6AG1313-6CG04-7AB0/siplus-s7-300-cpu313c-2dp?lc=en-DE&pid=129429&dtp=&mlfb=6AG1313-6CG04-7AB0&mfn=ps"
  ),
  createBatch38ApprovedDraft(
    "siemens-siplus-s7-300-cpu-314c-2ptp-6bh04-7ab0",
    "6AG1314-6BH04-7AB0",
    "SIPLUS S7-300 CPU 314C-2 PtP",
    "sha256:d0ad6823f20ed989bc53c2950f417ae1da28aefce9a47a83670d2fd9aff68ee1",
    "https://support.industry.siemens.com/cs/products/6AG1314-6BH04-7AB0/siplus-s7-300-cpu314c-2-ptp?lc=en-DE&pid=329557&dtp=&mlfb=6AG1314-6BH04-7AB0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-siplus-s7-300-cpu-314c-2dp-6ch04-7ab0",
    "6AG1314-6CH04-7AB0",
    "SIPLUS S7-300 CPU 314C-2 DP",
    "واحد پردازش مرکزی",
    "sha256:b2bcd9c17fd56c29c978aa99118dc170cb7eda7f1fa545216633f013d861a35e",
    "https://support.industry.siemens.com/cs/products/6AG1314-6CH04-7AB0/siplus-s7-300-cpu314c-2dp?lc=en-DE&pid=251110&dtp=&mlfb=6AG1314-6CH04-7AB0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-siplus-s7-300-cpu-314c-2pn-dp-6ag1314-6eh04-7ab0",
    "6AG1314-6EH04-7AB0",
    "SIPLUS S7-300 CPU 314C-2 PN/DP",
    "واحد پردازش مرکزی",
    "sha256:0cb60e24e62db2284d2f30d3b1f6fbbf3ca836cb5b7adb38eb65fa196314c30b",
    "https://support.industry.siemens.com/cs/products/6AG1314-6EH04-7AB0/siplus-s7-300-cpu314c-2pn-dp?lc=en-DE&pid=85401&dtp=&mlfb=6AG1314-6EH04-7AB0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-siplus-s7-300-cpu-315f-2dp-6ag1315-6ff04-2ab0",
    "6AG1315-6FF04-2AB0",
    "SIPLUS S7-300 CPU 315F-2 DP",
    "واحد پردازش مرکزی",
    "sha256:569a88a5e05ff77f001c4c26326d75e7354c7e65e52e5d0cc227a897fd359c6b",
    "https://support.industry.siemens.com/cs/products/6AG1315-6FF04-2AB0/siplus-s7-300-cpu-315f-2dp?lc=en-DE&pid=210801&dtp=&mlfb=6AG1315-6FF04-2AB0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-siplus-s7-300-cpu-315f-2pn-dp-6ag1315-2fj14-2ab0",
    "6AG1315-2FJ14-2AB0",
    "SIPLUS S7-300 CPU 315F-2 PN/DP",
    "واحد پردازش مرکزی",
    "sha256:356c19512be6c206a6126af4608d99c897c69e988715257292c105fc1cf92271",
    "https://support.industry.siemens.com/cs/products/6AG1315-2FJ14-2AB0/siplus-s7-300-cpu315f-2pn-dp?lc=en-DE&pid=119167&dtp=&mlfb=6AG1315-2FJ14-2AB0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-siplus-s7-300-cpu-317f-2dp-6ag1317-6ff04-2ab0",
    "6AG1317-6FF04-2AB0",
    "SIPLUS S7-300 CPU 317F-2 DP",
    "واحد پردازش مرکزی",
    "sha256:125c37132e64c988f058d3a977203b85aa3e7768cdcf0232b23ae04afbef240a",
    "https://support.industry.siemens.com/cs/products/6AG1317-6FF04-2AB0/siplus-s7-300-cpu317f-2dp?lc=en-DE&pid=312405&dtp=&mlfb=6AG1317-6FF04-2AB0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-siplus-s7-300-cpu-317f-2pn-dp-6ag1317-2fk14-2ab0",
    "6AG1317-2FK14-2AB0",
    "SIPLUS S7-300 CPU 317F-2 PN/DP",
    "واحد پردازش مرکزی",
    "sha256:ca79ce00e02419fe664cb1acff366fc010c824b840d1f1661a4ac0da19a24db1",
    "https://support.industry.siemens.com/cs/products/6AG1317-2FK14-2AB0/siplus-s7-300-cpu317f-2pn-dp?lc=en-DE&pid=339630&dtp=&mlfb=6AG1317-2FK14-2AB0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-1ba01-0aa0",
    "6ES7307-1BA01-0AA0",
    "SIMATIC S7-300 Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:4cf5bc9301af542d3b5cdf2611999e53302428f89e9a7fc1771803f100106bb7",
    "https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1BA01-0AA0"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps305-1ba80-0aa0",
    "6ES7305-1BA80-0AA0",
    "SIMATIC S7-300 Regulated power supply PS305",
    "ماژول منبع تغذیه",
    "sha256:0ae33388335a5a1f2f85a4bff7a8aa7475ae14dd25beffb9c078fee3e3609909",
    "https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7305-1BA80-0AA0"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-1ea01-0aa0",
    "6ES7307-1EA01-0AA0",
    "SIMATIC S7-300 Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:59a39a2ce8999c2a3496163e2b890048622c9f37a2836fde65268112e9bbaf76",
    "https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1EA01-0AA0"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-outdoor-1ea80-0aa0",
    "6ES7307-1EA80-0AA0",
    "SIMATIC S7-300 Outdoor Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:f1f2237c4ea6dc1898a325d5521dbac9ad10700bfe57a40e2500c2aad8e3b1a4",
    "https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1EA80-0AA0"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-1ka02-0aa0",
    "6ES7307-1KA02-0AA0",
    "SIMATIC S7-300 Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:61b1cffacab1b509fdded4326403162fc90f4837b2b4c829a3745f090e7ee6e8",
    "https://apim.industry.siemens.cloud/ted/datasheet?caller=SIOS&format=html&language=en&mlfbs=6ES7307-1KA02-0AA0"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-1ba00-0aa0",
    "6ES7307-1BA00-0AA0",
    "SIMATIC S7-300 Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:36786a2f400951bd3af8f7398ba89e79dda2f3606e0f4919d623fb04023fcc74",
    "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1BA00-0AA0\nRetained Siemens Order Entry II capture from the successful HTTP 200 response. The excerpt starts partway through the article number. \"307-1BA00-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307\"\nSubsequent requests to this product link returned HTTP 403.\nMaster corroborated the exact order identity and product type through Siemens A5E03007212-AB, page 1. PDF visual retrieval was unsuccessful."
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-1ea00-0aa0",
    "6ES7307-1EA00-0AA0",
    "SIMATIC S7-300 Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:bf8195d32eb1c612af67e0356ea22de0edf14166a481e7a24d99ed38160db452",
    "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1EA00-0AA0\nRetained Siemens Order Entry II capture from the successful HTTP 200 response. The excerpt starts partway through the article number. \"307-1EA00-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307\"\nSubsequent requests to this product link returned HTTP 403.\nMaster corroborated the exact order identity and product type through Siemens A5E03007212-AB, page 1. PDF visual retrieval was unsuccessful."
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-1ka00-0aa0",
    "6ES7307-1KA00-0AA0",
    "SIMATIC S7-300 Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:0e8f8909a80c770a21334bd8c96a3d5be0b51fc4df445d1e85cafae3083669a1",
    "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1KA00-0AA0\nRetained Siemens Order Entry II capture from the successful HTTP 200 response. The excerpt starts partway through the article number. \"307-1KA00-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307\"\nSubsequent requests to this product link returned HTTP 403.\nMaster corroborated the exact order identity and product type through Siemens C79000-G8076-C700_04, table 7-1. PDF visual retrieval was unsuccessful."
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-ps307-1ka01-0aa0",
    "6ES7307-1KA01-0AA0",
    "SIMATIC S7-300 Regulated power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:78b262f2700ff3e5cfc0defcb3fa7b08d7ad6627620c205bd74a94c2607271ce",
    "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6ES7307-1KA01-0AA0\nRetained Siemens Order Entry II capture from the successful HTTP 200 response. The excerpt starts partway through the article number. \"307-1KA01-0AA0 Product Description SIMATIC S7-300 Regulated power supply PS307\"\nSubsequent requests to this product link returned HTTP 403.\nMaster corroborated the exact order identity and product type through Siemens A5E03007212-AB, page 1. PDF visual retrieval was unsuccessful."
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-siplus-ps305-1ba80-2aa0",
    "6AG1305-1BA80-2AA0",
    "SIPLUS S7-300 Power supply PS305",
    "ماژول منبع تغذیه",
    "sha256:70fc7dab82b948f553b9e76d8ebfca1cc860e486d467105b733ceeccbf60a426",
    "https://support.industry.siemens.com/cs/products/6AG1305-1BA80-2AA0/siplus-s7-300-ps-305-2-a-(en50155)?lc=en-DE&pid=156039&dtp=&mlfb=6AG1305-1BA80-2AA0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-siplus-ps307-1ea01-7aa0",
    "6AG1307-1EA01-7AA0",
    "SIPLUS S7-300 Power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:4be337dda7043638db17025c0034367ba3e4f822fe4f00307f793a2cd9cf3d36",
    "https://support.industry.siemens.com/cs/products/6AG1307-1EA01-7AA0/siplus-ps307-ac-120-230v-dc-24-v-5-a?lc=en-DE&pid=44371&dtp=&mlfb=6AG1307-1EA01-7AA0&mfn=ps"
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-siplus-ps307-outdoor-1ea80-2aa0",
    "6AG1307-1EA80-2AA0",
    "SIPLUS S7-300 Outdoor Power supply PS307",
    "ماژول منبع تغذیه",
    "sha256:7e4d069f9df6e683affc79dc9b40eb027cc02e2e43f20fdf63e87371ce29b296",
    "https://mall.industry.siemens.com/mall/en/oeii/Catalog/Product?SiepCountryCode=OE&mlfb=6AG1307-1EA80-2AA0\nMaster corroborated exact MLFB 6AG1307-1EA80-2AA0 and the Outdoor designation in indexed Siemens source text. Siemens A5E32938166A-001_RCM, PDF page 8, lists SIPLUS S7-300 PS 307 5 A outdoor.\nhttps://cache.industry.siemens.com/dl/files/493/81321493/att_865773/v1/A5E32938166A-001_RCM.pdf#page=8\nSiemens Catalog KT 10.1 (2014), printed page 14/3, PDF page 169, lists SIPLUS S7-300 PS 307 5 A Outdoor.\nhttps://www.pccweb.com/wp-content/uploads/2015/08/C_SC_2_KT10_1_2014.pdf#page=169\nDirect PDF access and visual verification were unsuccessful."
  ),
  createBatch39ApprovedDraft(
    "siemens-s7-300-siplus-ps307-1ka02-7aa0",
    "6AG1307-1KA02-7AA0",
    "SIPLUS S7-300 Power supply PS307 10 A",
    "ماژول منبع تغذیه",
    "sha256:06d9734f7c3a6c3d2dff4adc8f3bc092a160ff39f2d0fc22c8818d2096e7b11e",
    "https://support.industry.siemens.com/cs/products/6AG1307-1KA02-7AA0/siplus_ps307_10a?lc=en-DE&pid=170138&dtp=&mlfb=6AG1307-1KA02-7AA0&mfn=ps"
  ),
] as const satisfies readonly PersianProductCopyOverlay[];

function createBatch37ApprovedDraft(
  productId: PersianProductCopyOverlay["productId"],
  partNumber: string,
  typeLabel: string,
  reviewedContentHash: string,
  evidenceLocator: string
) {
  const reviewedAt = "2026-12-08T20:16:47Z";
  const reviewReference =
    "Master Review PASS supplied for Batch 37 on base 7ed0270165975a19c88bdb3c6a4508c98be110ab and exact draft patch SHA-256 ffd7b2336b5dc5472623920050913053b4fa0c7bd3cee261111d8f472fb82cea. The timestamp records entry of the supplied decision.";
  const paragraph = [
    { kind: "technical", value: partNumber },
    { kind: "text", value: `، ${typeLabel}` },
  ] as const satisfies ProductCopyParagraph;

  return {
    productId,
    shortDescription: paragraph,
    description: [paragraph],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Master",
      reviewedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval. ${reviewReference}`,
      note: "Exact Persian type label, punctuation, and identical typed short and long copy.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Master",
      reviewedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval. ${reviewReference} Master corroborated exact order identity and product type through official Siemens sources. Original draft evidence: ${evidenceLocator}`,
      note: "Exact order identity and product type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

function createBatch38ApprovedDraft(
  productId: PersianProductCopyOverlay["productId"],
  partNumber: string,
  modelName: string,
  reviewedContentHash: string,
  evidenceUrl: string
) {
  const reviewedAt = "2026-12-09T19:51:01Z";
  const reviewReference =
    "Master independently recalculated all 25 Batch 38 content hashes and supplied linguistic and technical PASS for each exact hash on base 9b50361ed76e1cfdb0a9cf533d8465209a36f14b and original draft patch SHA-256 b33847b553d0fbbe8d5d79db5b605bdf54006a51a40d96cc3414cfc551529b0b (24,951 bytes). The timestamp records entry of the supplied decision.";
  const corroboration =
    "Master corroborated exact order identity and CPU type through official Siemens documents A5E02354744-05, A5E01672599-033, A5E00105505-AK, and A5E35096634A-013. Master could not reopen the original individual Siemens product links.";
  const paragraph = [
    { kind: "text", value: "واحد پردازش مرکزی مدل " },
    { kind: "technical", value: modelName },
    { kind: "text", value: " با شماره سفارش " },
    { kind: "technical", value: partNumber },
    { kind: "text", value: "." },
  ] as const satisfies ProductCopyParagraph;

  return {
    productId,
    shortDescription: paragraph,
    description: [paragraph],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Master",
      reviewedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval. ${reviewReference}`,
      note: "Exact Persian copy with the model designation and order number preserved.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Master",
      reviewedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval. ${reviewReference} ${corroboration} Original Siemens product-record binding verified by Codex during readiness: ${evidenceUrl}`,
      note: "Exact order identity and CPU type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}

function createBatch39ApprovedDraft(
  productId: PersianProductCopyOverlay["productId"],
  partNumber: string,
  modelName: string,
  typeLabel: string,
  reviewedContentHash: string,
  evidence: string
) {
  const reviewedAt = "2026-12-09T20:50:48Z";
  const reviewReference =
    "Master independently recalculated all 19 Batch 39 content hashes and supplied linguistic and technical PASS for each exact hash on base 30c2c411c02f06b6488a6fbf0868492129c2dfbd and original draft patch SHA-256 aa9cc13ddf8669f0c78055e089616ca722acd991c4f959bb6fc50f0ddf193857 (24,059 bytes). The timestamp records entry of the supplied decision.";
  const paragraph = [
    { kind: "text", value: `${typeLabel} مدل ` },
    { kind: "technical", value: modelName },
    { kind: "text", value: " با شماره سفارش " },
    { kind: "technical", value: partNumber },
    { kind: "text", value: "." },
  ] as const satisfies ProductCopyParagraph;

  return {
    productId,
    shortDescription: paragraph,
    description: [paragraph],
    provenance: "ai-assisted",
    linguisticReview: {
      decision: "approved",
      reviewerId: "Master",
      reviewedAt,
      reviewedContentHash,
      evidenceRef: `Linguistic approval. ${reviewReference}`,
      note: "Exact Persian copy with the model designation and order number preserved.",
    },
    technicalReview: {
      decision: "approved",
      reviewerId: "Master",
      reviewedAt,
      reviewedContentHash,
      evidenceRef: `Technical approval. ${reviewReference}\nOriginal draft evidence.\n${evidence}`,
      note: "Exact order identity and product type only.",
    },
  } as const satisfies PersianProductCopyOverlay;
}
