export const sample = [4, 10, 6, 3, 2, 5, 10, 4, 8, 11, 3, 3, 6, 4, 7];
export const orderedSample = [...sample].sort((a, b) => a - b);
export const frequencyRows = [[2, 1], [3, 3], [4, 3], [5, 1], [6, 2], [7, 1], [8, 1], [10, 2], [11, 1]];
export const secondSample = [[3, 2], [4, 8], [5, 5], [6, 4], [8, 2], [10, 4]];
export const days = [2, 0, 0, 2, 3, 1, 3, 1, 1, 1, 1];

export const examples = {
  raw: {
    en: ["Example 1a", "Saliva testosterone concentration (ng/dl) measured in 15 individuals:", "Find the mean, mode and median."],
    ru: ["Пример 1а", "Концентрация тестостерона в слюне (нг/дл), измеренная у 15 участников:", "Найди среднее, моду и медиану."]
  },
  frequency: {
    en: ["Example 1b", "The median and mode are easier to find in a frequency distribution.", "Use the table to find the median and mode."],
    ru: ["Пример 1б", "Медиану и моду удобнее искать по таблице частот.", "Найди медиану и моду по таблице."]
  },
  second: {
    en: ["Example 2", "Saliva testosterone concentration (ng/dl) for 25 individuals, shown as a frequency table.", "Find the median, mode and mean."],
    ru: ["Пример 2", "Концентрация тестостерона в слюне (нг/дл) у 25 участников, представленная в таблице частот.", "Найди медиану, моду и среднее."]
  },
  days: {
    en: ["Thinking carefully about the median (1)", "Finding a median relies on putting scores in order from lowest to highest.", "Use the chart to find the median number of days."],
    ru: ["Как понимать медиану (1)", "Чтобы найти медиану, нужно упорядочить значения от меньшего к большему.", "Найди медианное число дней по диаграмме."]
  },
  ketchup: {
    en: ["Preferred ketchup", "The numbers 1–5 are codes for the categories in the table.", "Which measure of central tendency makes sense for these data?"],
    ru: ["Предпочитаемый вид кетчупа", "Числа от 1 до 5 обозначают категории в таблице.", "Какая мера центральной тенденции подходит для этих данных?"]
  },
  changing: {
    en: ["Thinking carefully about the median (2)", "Changing a score in a sample will not necessarily change the median.", "What happens to the median if you replace 11 with 20? What if you replace 5 with 9 instead?"],
    ru: ["Как понимать медиану (2)", "Замена одного значения в выборке может оставить медиану прежней.", "Что произойдёт с медианой, если заменить 11 на 20? А если заменить 5 на 9?"]
  },
  balance: {
    en: ["Thinking carefully about the mean", "The mean is the balance point in a set of scores.", "Locate the mean on the dot plot. How does replacing 11 with 20 affect it?"],
    ru: ["Как понимать среднее", "Среднее — точка равновесия набора наблюдений.", "Найди среднее на точечном графике. Как оно изменится, если заменить 11 на 20?"]
  }
};

export const ketchup = [
  ["Standard", "Обычный", 8],
  ["Low carbohydrate", "С низким содержанием углеводов", 5],
  ["Sugar free", "Без сахара", 4],
  ["Reduced sugar", "С пониженным содержанием сахара", 9],
  ["Organic", "Органический", 14]
];
