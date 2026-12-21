export const questions = [
  {
    en: "In the workbook histogram, what does one of the 250 results represent?",
    ru: "Что означает один из 250 результатов на гистограмме из тетради?",
    choices: [
      ["One person’s score", "Балл одного человека"],
      ["One correlation from 15 pairs", "Одну корреляцию по 15 парам"],
      ["The mean of all 250 samples", "Среднее всех 250 выборок"]
    ],
    correct: 1,
    solution: ["Берём 15 пар и вычисляем один r. Повторяем 250 раз и получаем 250 значений r. Высота столбика показывает, сколько таких значений попало в его интервал."]
  },
  {
    en: "A psychologist studies sleep duration and attention scores. State the null and two-sided alternative hypotheses in everyday language.",
    ru: "Психолог изучает продолжительность сна и баллы внимания. Сформулируй нулевую и двустороннюю альтернативную гипотезы простыми словами.",
    solution: ["H₀: в большой группе продолжительность сна и балл внимания не связаны линейно (ρ = 0).", "H₁: линейная связь есть (ρ ≠ 0). Мы допускаем оба направления — более длительному сну могут соответствовать как более высокие, так и более низкие баллы."]
  },
  {
    en: "A two-tailed test gives p = .03. Which statement describes it?",
    ru: "Двусторонняя проверка дала p = 0,03. Как это прочитать?",
    choices: [
      ["There is a 3% chance that the null hypothesis is true.", "Вероятность того, что H₀ верна, равна 3 %."],
      ["The correlation explains 3% of the scores.", "Корреляция объясняет 3 % баллов."],
      ["If the population correlation is zero, results at least this strong in either direction occur about 3% of the time at this sample size.", "Если в большой группе корреляция равна нулю, при таком N связь не слабее наблюдаемой в любую сторону встречается примерно в 3 % случаев."]
    ],
    correct: 2,
    solution: ["Представляем много выборок того же размера при верной H₀. Примерно в трёх из ста получили бы связь такой силы или сильнее. В двустороннем тесте учитываются и плюс, и минус."]
  },
  {
    en: "You observed r = −.50. In 200 samples generated under the null, three had r ≤ −.50 and five had r ≥ +.50. Estimate the two-tailed p-value. Compare it with .05.",
    ru: "Получено r = −0,50. Из 200 выборок при верной H₀ в трёх получилось r ≤ −0,50, а в пяти — r ≥ +0,50. Оцени двустороннее p и сравни с 0,05.",
    solution: ["Подходят оба края графика. Слева три результата, справа пять, всего восемь.", "Восемь из двухсот — это 4 %, то есть p ≈ 0,04. По этой оценке p меньше 0,05. Это приближённый результат моделирования."]
  },
  {
    en: "In the two groups of ten employees, which correlation has the smaller two-tailed p-value?",
    ru: "В какой из двух групп по десять сотрудников двустороннее p меньше?",
    choices: [
      ["r = .588", "r = 0,588"],
      ["r = .110", "r = 0,110"],
      ["The two p-values are equal.", "Оба значения p равны."]
    ],
    correct: 0,
    solution: ["Число сотрудников одинаковое. Связь 0,588 сильнее по модулю и при H₀ встречается реже. В таблице у неё p = 0,074, а у связи 0,110 — p = 0,762. Ни одна из двух не достигла порога 0,05."]
  },
  {
    en: "A paper reports r(38) = .452, p = .003 for autonomy and job satisfaction. How many employees provided both scores? What is the conclusion?",
    ru: "Для самостоятельности и удовлетворённости работой указано r(38) = 0,452, p = 0,003. Сколько сотрудников дали оба ответа? Какой вывод можно сделать?",
    solution: ["В скобках стоят степени свободы. Чтобы восстановить N, прибавляем 2. Получаем 38 + 2 = 40 сотрудников.", "Связь положительная и статистически значимая при пороге 0,05. В этой группе более самостоятельные сотрудники обычно были более довольны работой."]
  },
  {
    en: "With 15 participants, SPSS gives r = −.512 and Sig. (2-tailed) = .051. What should you report at the .05 level?",
    ru: "Для 15 участников SPSS показывает r = −0,512 и Sig. (2-tailed) = 0,051. Что написать при пороге 0,05?",
    choices: [
      ["There is definitely no relationship.", "Связи точно нет."],
      ["The sample correlation is negative and does not reach significance.", "В выборке связь отрицательная и не достигла значимости."],
      ["The result is significant because .051 rounds to .05.", "Результат значим, так как 0,051 округляется до 0,05."]
    ],
    correct: 1,
    solution: ["Направление читаем по r. Для решения сравниваем напечатанное p с порогом: 0,051 больше 0,050. Оснований отклонить H₀ недостаточно."]
  },
  {
    en: "In the 45-person SPSS table, find the two mood measurements. Write r, df and p as they would appear in a report.",
    ru: "В таблице SPSS для 45 участников найди два замера настроения. Запиши r, df и p для отчёта.",
    solution: ["В строке Pearson Correlation на пересечении двух замеров стоит 0,668. Для 45 пар df = 45 − 2 = 43. Запись .000 под коэффициентом означает, что p очень мало.", "В отчёте: r(43) = .668, p < .001. Чем больше трудностей с настроением отметил человек в первый замер, тем больше их обычно было и во второй."]
  },
  {
    en: "A study of 1,000 people finds r = .10 with p < .05. Which statement is justified?",
    ru: "Для 1000 человек получили r = 0,10 и p < 0,05. Какой вывод обоснован?",
    choices: [
      ["The relationship is strong.", "Связь сильная."],
      ["The first variable causes the second.", "Первая переменная вызывает изменение второй."],
      ["The correlation is weak and statistically significant.", "Связь слабая и статистически значимая."]
    ],
    correct: 2,
    solution: ["Величина r = 0,10 говорит о слабой связи. Малое p означает, что при таком N получены основания отклонить H₀. Полезность результата для практики надо оценивать отдельно."]
  },
  {
    en: "The report matrix shows −.39** for situational optimism and mood disturbance at Time 2. Explain the minus sign and the two stars. Can you tell the exact p-value?",
    ru: "В матрице у оптимизма в ситуации и трудностей с настроением во второй замер стоит −0,39**. Что означают минус и две звёздочки? Можно ли назвать точное p?",
    solution: ["Чем выше был оптимизм в ситуации, тем меньше трудностей во второй замер обычно отмечал участник. По легенде две звёздочки означают p < 0,01.", "Например, и 0,006, и 0,002 удовлетворяют этому условию. Точное p матрица не сообщает."]
  },
  {
    en: "Two groups show the same r = .40. Group A has 10 participants and group B has 40. For the usual two-tailed Pearson test, which group has the smaller p-value?",
    ru: "В двух группах одинаковое r = 0,40. В A десять участников, в B сорок. В какой группе обычная двусторонняя проверка Пирсона даст меньшее p?",
    choices: [
      ["Group B", "В группе B"],
      ["Group A", "В группе A"],
      ["They must be equal because r is equal.", "Значения p обязательно равны, раз равны r."]
    ],
    correct: 0,
    solution: ["В группе B. Сорок наблюдений дают более устойчивую оценку. При нулевой корреляции в большой группе случайная связь такой силы реже получается у сорока человек. Здесь p ≈ 0,011 для B и p ≈ 0,252 для A."]
  },
  {
    en: "Among 22 students, distraction scores and words recalled have r = −.50 and p = .018. Write one sentence for a Results section, including df.",
    ru: "У 22 студентов связь между баллом отвлекаемости и числом запомненных слов дала r = −0,50, p = 0,018. Напиши одно предложение для раздела «Результаты» и укажи df.",
    solution: ["Вычитаем два из 22 и получаем df = 20. Минус означает, что большему значению одного показателя обычно соответствует меньшее значение другого.", "Вариант ответа: «Более отвлекаемые студенты обычно вспоминали меньше слов, и эта умеренная отрицательная связь была статистически значимой, r(20) = −.50, p = .018»."]
  }
];
