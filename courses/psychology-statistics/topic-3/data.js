export const countryStudies = {
  alcohol: {
    x: ["Alcohol consumption (L/person/year)", "Потребление алкоголя (л/чел. в год)"],
    y: ["Deaths per 100,000", "Смертей на 100 000 человек"],
    xticks: [0, 5, 10, 15, 20, 25, 30], yticks: [0, 10, 20, 30, 40, 50],
    rows: [
      ["France","Франция",24.6,46.1], ["Italy","Италия",15.2,23.6],
      ["West Germany","ФРГ",12.3,23.7], ["Australia","Австралия",10.9,7],
      ["Belgium","Бельгия",10.8,12.3], ["USA","США",9.9,14.2], ["Canada","Канада",8.3,7.4],
      ["England & Wales","Англия и Уэльс",7.2,3], ["Sweden","Швеция",6.6,7.2],
      ["Japan","Япония",5.8,10.6], ["Netherlands","Нидерланды",5.7,3.7],
      ["Ireland","Ирландия",5.6,3.4], ["Norway","Норвегия",4.2,4.3],
      ["Finland","Финляндия",3.9,3.6], ["Israel","Израиль",3.1,5.4]
    ]
  },
  nutrition: {
    x: ["Calories per person per day (kcal)", "Энергия рациона (ккал/чел. в сутки)"],
    y: ["Infant deaths per 1,000 live births", "Смертей до года на 1000 живорождений"],
    xticks: [1600, 2000, 2400, 2800, 3200, 3600], yticks: [0, 50, 100, 150, 200, 250],
    rows: [
      ["Argentina","Аргентина",2730,98.8], ["Australia","Австралия",3300,39.1],
      ["Austria","Австрия",2990,87.4], ["Belgium","Бельгия",3000,83.1],
      ["Burma","Бирма",2080,202.1], ["Canada","Канада",3070,67.4],
      ["Sri Lanka","Шри-Ланка",1920,182.8], ["Chile","Чили",2240,240.8],
      ["Colombia","Колумбия",1860,155.6], ["Cuba","Куба",2610,116.8],
      ["Denmark","Дания",3420,64.2], ["Egypt","Египет",2450,162.9],
      ["France","Франция",2880,66.1], ["Germany","Германия",2960,63.3],
      ["Greece","Греция",2600,113.4], ["Iceland","Исландия",3160,42.4],
      ["India","Индия",1970,161.6], ["Ireland","Ирландия",3390,69.6],
      ["Italy","Италия",2510,102.7], ["Japan","Япония",2180,60.6],
      ["Netherlands","Нидерланды",3010,37.4], ["New Zealand","Новая Зеландия",3260,32.2],
      ["Norway","Норвегия",3160,40.5], ["Poland","Польша",2710,139.4],
      ["Sweden","Швеция",3210,43.3], ["Switzerland","Швейцария",3110,45.3],
      ["UK","Великобритания",3100,55.3], ["USA","США",3150,53.2],
      ["Uruguay","Уругвай",2380,94.1]
    ]
  }
};

export const abilities = [
  ["Verbal", "Вербальные"], ["Maths", "Математические"], ["Spatial", "Пространственные"],
  ["Music", "Музыкальные"], ["Body-kinetic", "Телесно-двигательные"],
  ["Interpersonal", "Межличностные"], ["Intrapersonal", "Внутриличностные"]
];
export const matrix = [
  [1,.45,.34,.37,.14,.43,.34],
  [.45,1,.56,.16,.36,.31,.51],
  [.34,.56,1,.30,.19,.33,.37],
  [.37,.16,.30,1,.31,.33,.30],
  [.14,.36,.19,.31,1,.16,.40],
  [.43,.31,.33,.33,.16,1,.57],
  [.34,.51,.37,.30,.40,.57,1]
];

const pairs = ys => ys.map((y, i) => [i + 1, y]);
export const clouds = [
  {label:"Очень тесная положительная", points:pairs([2,3,6,5,8,10,10,12,14,16,15,18])},
  {label:"Сильная положительная", points:pairs([2,6,4,9,3,11,8,15,11,18,13,17])},
  {label:"Умеренная положительная", points:pairs([5,2,12,6,11,14,5,17,9,16,12,14])},
  {label:"Отрицательная", points:pairs([18,15,16,14,12,10,10,8,5,6,3,2])},
  {label:"Без линейной тенденции", points:[1,4,2,5,3,2,5,1,4,3,1,4].flatMap((d,i)=>[[i+1,10-d],[i+1,10+d]])},
  {label:"Идеальная положительная", points:pairs(Array.from({length:12}, (_,i)=>i+2))},
  {label:"Идеальная отрицательная", points:pairs(Array.from({length:12}, (_,i)=>16-i))},
  {label:"U-образная", points:pairs([17,12,8,5,3,2,2,3,5,8,12,17])}
];

export function describePairs(points) {
  const n = points.length;
  const meanX = points.reduce((sum, [x]) => sum + x, 0) / n;
  const meanY = points.reduce((sum, [,y]) => sum + y, 0) / n;
  let xx = 0, yy = 0, xy = 0;
  for (const [x,y] of points) {
    xx += (x - meanX) ** 2;
    yy += (y - meanY) ** 2;
    xy += (x - meanX) * (y - meanY);
  }
  return {meanX, meanY, r: xy / Math.sqrt(xx * yy), slope: xy / xx};
}

export function format(value, lang = "ru", digits = 2) {
  return value.toLocaleString(lang === "ru" ? "ru-RU" : "en-US", {maximumFractionDigits:digits, useGrouping:false});
}
