import {sample} from "./data";

// Row order is shared with the concentration measurements from the first lecture.
const punishment = [0, 6, 8, 4, 3, 6, 10, 4, 9, 7, 0, 6, 4, 5, 3];
export const records = sample.map((concentration, i) => [i + 1, concentration, punishment[i]]);

// Illustrative observations compatible with all three grouped histograms.
export const histogramFrequencies = [[2, 1], [3, 5], [4, 11], [5, 6], [6, 6], [7, 1], [8, 3], [10, 6], [11, 1]];
export const groupings = [
  {start: 2, width: 2, end: 12, color: "#5586a1"},
  {start: 0, width: 3, end: 12, color: "#bd795b"},
  {start: 1, width: 2, end: 13, color: "#598a7d"}
];

export function binCounts(entries, {start, width, end}) {
  const counts = Array((end - start) / width).fill(0);
  for (const [value, count] of entries) {
    counts[Math.floor((value - start) / width)] += count;
  }
  return counts;
}

// All frequencies in these shape studies are illustrative, not empirical records.
export const shapes = {
  height: {en: "Height at age 8 (cm)", ru: "Рост в 8 лет (см)", start: 100, width: 4, counts: [1, 3, 7, 15, 24, 26, 16, 8, 3, 1]},
  exam: {en: "Exam score (%)", ru: "Результат экзамена (%)", start: 0, width: 10, counts: [1, 2, 2, 4, 5, 9, 10, 13, 19, 8]},
  concentration: {en: "Saliva testosterone (ng/dl)", ru: "Тестостерон в слюне (нг/дл)", start: 0, width: 3, counts: [1, 22, 10, 7]},
  concentrationShifted: {en: "Saliva testosterone (ng/dl)", ru: "Тестостерон в слюне (нг/дл)", ...groupings[2], counts: binCounts(histogramFrequencies, groupings[2])},
  parking: {en: "Time to leave a parking space (s)", ru: "Время выезда с парковки (с)", start: 10, width: 10, counts: [2, 12, 15, 9, 6, 3, 1, 1]},
  death: {en: "Age at death (years)", ru: "Возраст на момент смерти (лет)", start: 0, width: 10, counts: [27, 2, 1, 2, 4, 6, 9, 12, 7, 2]},
  response: {en: "Response time (ms)", ru: "Время реакции (мс)", start: 300, width: 50, counts: [2, 5, 15, 7, 2, 1, 8, 14, 6, 2, 1]},
  chest: {en: "Chest circumference (in)", ru: "Обхват грудной клетки (дюймы)", start: 32, width: 2, counts: [1, 4, 14, 27, 28, 15, 4, 1]},
  iq: {en: "IQ score (points)", ru: "Показатель IQ (баллы)", start: 60, width: 10, counts: [1, 5, 12, 19, 24, 18, 11, 4, 1]},
  memory: {en: "Memory score (points)", ru: "Балл за задание на память", start: 0, width: 6, counts: [1, 2, 3, 5, 10, 16, 8]},
  driving: {en: "Self-rated driving ability (points)", ru: "Самооценка навыка вождения (баллы)", start: 0, width: 1, counts: [1, 2, 4, 9, 12, 16, 8]},
  siblings: {en: "Number of siblings", ru: "Число братьев и сестёр", start: 0, width: 1, counts: [10, 17, 12, 8, 5, 3, 2, 1, 1]},
  price: {en: "House price (thousands of pounds)", ru: "Цена дома (тыс. фунтов)", start: 0, width: 10, counts: [24, 12, 6, 3, 2, 1, 1, 1]}
};

export const twoVariables = {
  en: ["Infant feeding method", "Pure ketchup", "Added vanilla", "Combined"],
  ru: ["Тип вскармливания", "Обычный кетчуп", "С ванилью", "Всего"]
};
