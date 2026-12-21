import {bars, scatter, table} from "../practice/materials";

const hours = ["Practice hours","Часы подготовки"];
const score = ["Test score","Балл за тест"];
const ticks = [0,2,4,6,8,10];
const paired = ys => ys.map((y,i) => [i+1,y]);
const correctScores = [1,3,2,6,5,7,6,8];

export const questions = [
  {
    title:["A rising cloud in a small group","Облако поднимается. Достаточно ли этого?"],
    context:["Eight students took a quiz after different amounts of practice. Pearson’s test gives r = .624 and p = .099. Use α = .05.","Восемь студентов готовились разное время и прошли тест. Проверка Пирсона дала r = 0,624 и p = 0,099. Порог α = 0,05."],
    figures:[scatter(["One dot per student","Одна точка — один студент"],hours,score,[0,2,4,6,8],[0,1,2,3,4,5,6],paired([2,3,1,4,3,2,4,5]))],
    task:["Which sentence belongs in the report?","Какую фразу можно включить в отчёт?"],
    choices:[["The upward trend proves a population correlation.","Наклон вверх доказывает связь во всей генеральной совокупности."],["There was a positive sample correlation, but it did not reach significance.","В выборке связь положительная, но порог значимости не пройден."],["The correlation is negative because p exceeds .05.","Связь отрицательная, потому что p больше 0,05."]],correct:1,
    steps:["Найди крайнюю правую точку. Она выше большинства точек слева, и общий наклон положительный. Этому соответствует знак плюс у r.","Для решения о значимости сравниваем p с порогом: 0,099 больше 0,05. Восемь наблюдений дают недостаточно оснований отклонить гипотезу о нулевой линейной связи в большой группе."],
    answer:"Положительный результат выборки и статистическая значимость — два отдельных вывода. Здесь обоснован только первый."
  },
  {
    title:["Count both tails","Посчитай оба края распределения"],
    context:["An experiment gave r = −.40. Under zero population correlation, a tutor simulated 200 samples of the same size. Each bar counts samples.","В опыте получили r = −0,40. При нулевой корреляции в большой группе преподаватель смоделировал 200 выборок того же размера. Полосы показывают число выборок."],
    figures:[bars(["Simulated samples by their r","Число выборок по значению r"],[[["r ≤ −.40","r ≤ −0,40"],9],[["−.40 < r < +.40","−0,40 < r < +0,40"],183],[["r ≥ +.40","r ≥ +0,40"],8]])],
    task:["Estimate the two-tailed p-value from the bars. At α = .05, what would this estimate suggest?","По длинам и подписям полос оцени двустороннее p. Какой вывод даёт эта оценка при α = 0,05?"],
    steps:["«Не слабее наблюдаемой» означает, что модуль r не меньше 0,40. Таких результатов 9 слева и 8 справа. Середину пропускаем.","Итого 17 подходящих результатов из 200. Это 8,5 %. Такая доля больше порога в 5 %. Моделирование даёт приближённое p."],
    division:[17,200], answer:"p ≈ 0,085. По этой оценке оснований отклонить H₀ недостаточно."
  },
  {
    title:["Two labs obtain exactly the same r","Две лаборатории получили одинаковое r"],
    context:["Two labs measured practice time and recall with the same tests. Both estimated r = +.45. The two-tailed p-values are shown below.","В двух лабораториях одинаково измеряли время подготовки и число запомненных слов. Обе получили r = +0,45. На графике указаны двусторонние p."],
    figures:[scatter(["Reported p at two sample sizes","Значения p при двух размерах выборки"],["Number of participants","Число участников"],["p-value","p-значение"],[0,10,20,30,40],[0,.05,.10,.15,.20],[[10,.192],[30,.013]],{labels:["A","B"]}),
      table(["Results used in the plot","Значения для графика"],[["Lab","Лаборатория"],"N","r","p"],[["A",10,0.45,0.192],["B",30,0.45,0.013]])],
    task:["At α = .05, in which lab is the correlation significant? Did that lab observe a stronger association?","В какой лаборатории результат значим при α = 0,05? Получила ли она более сильную связь?"],
    choices:[["A only, with a stronger association","Только в A, там связь сильнее"],["Both, because their r values match","В обеих, потому что r одинаковы"],["B only, with the same observed strength","Только в B, наблюдаемая сила одинакова"]],correct:2,
    steps:["У A p = 0,192, выше порога. У B p = 0,013, ниже порога. На рисунке точка B лежит ниже отметки 0,05.","Сравни столбец r. Там дважды стоит 0,45. При большем числе независимых пар связь такой величины реже получается при верной H₀."],
    answer:"Значим результат лаборатории B. Наблюдаемая сила и направление в обеих лабораториях одинаковы."
  },
  {
    title:["Two results close to the cut-off","Два результата у самого порога"],
    context:["A tutor copied two pairs from an SPSS analysis of 20 students. Use the preselected cut-off α = .05.","Преподаватель выписал из SPSS две пары показателей у 20 студентов. Заранее выбран порог α = 0,05."],
    figures:[table(["SPSS output, two-tailed","Двусторонняя проверка в SPSS"],[["Pair","Пара"],["Pearson r","r Пирсона"],["Sig. (2-tailed)","p (двустороннее)"]],[[["Focus and recall","Внимание и память"],0.441,0.052],[["Focus and reading","Внимание и чтение"],0.446,0.049]])],
    task:["Decide separately for each row using the displayed p-values. Does crossing the cut-off show that the two correlations differ significantly from each other?","Сравни каждое напечатанное p с порогом. Доказывает ли это сравнение, что две корреляции значимо различаются между собой?"],
    steps:["В первой строке 0,052 больше 0,050. Связь внимания с памятью порога не достигла. Во второй строке 0,049 меньше 0,050. Связь внимания с чтением значима.","Не округляй оба числа до 0,05 перед сравнением. Каждый из двух тестов сравнивал свою корреляцию с нулём. Для проверки разницы между самими корреляциями нужен отдельный тест."],
    answer:"Порог пройден только во второй строке. Свидетельств статистически значимой разницы между двумя коэффициентами этот вывод сам по себе не даёт."
  },
  {
    title:["Mirror the scoring scale","Переверни шкалу баллов"],
    context:["The same eight participants completed an eight-item task. Plot A counts correct responses. Plot B counts errors (8 minus correct). For A, r = +.912 and p ≈ .002.","Восемь участников выполнили по восемь заданий. На графике A показаны верные ответы, на B — ошибки (8 минус число верных). Для A получены r = +0,912 и p ≈ 0,002."],
    figures:[scatter(["A · Correct responses","A · Верные ответы"],hours,["Correct","Верных ответов"],ticks,ticks,paired(correctScores)),scatter(["B · Errors","B · Ошибки"],hours,["Errors","Ошибки"],ticks,ticks,paired(correctScores.map(s=>8-s)))],
    task:["What will the same two-tailed test return for plot B?","Что даст для B та же двусторонняя проверка?"],
    choices:[["r = −.912, p ≈ .002","r = −0,912, p ≈ 0,002"],["r = +.912, p ≈ .002","r = +0,912, p ≈ 0,002"],["r = −.912, p ≈ .998","r = −0,912, p ≈ 0,998"]],correct:0,
    steps:["Сравни точку над восьмёркой на горизонтальной оси. Она переместилась с 8 верных на 0 ошибок. Такое отражение меняет направление всего облака.","Модуль r остался равным 0,912 и число участников осталось равным 8. Двусторонний тест учитывает оба направления, поэтому p останется прежним."],
    answer:"У графика B отрицательный r = −0,912. Двустороннее p ≈ 0,002."
  },
  {
    title:["Count complete pairs","Сосчитай полные пары"],
    context:["A study enrolled 30 students. Six completed only the worry scale. SPSS reports the following correlation between worry and concentration.","В исследование записались 30 студентов. Шестеро заполнили только шкалу беспокойства. Ниже результат SPSS для беспокойства и сосредоточенности."],
    figures:[table(["Output for this pair","Результат для этой пары"],[["SPSS row","Строка SPSS"],["Value","Значение"]],[["Pearson r",-0.5],["Sig. (2-tailed)",0.013],[["N (complete pairs)","N (полные пары)"],24]])],
    task:["Find df and write one report sentence including r, p and the direction in words. Use α = .05.","Найди df. Напиши одну фразу для отчёта с r, p и направлением связи словами. Порог α = 0,05."],
    steps:["Для корреляции нужны оба балла одного человека. Полных пар 30 − 6 = 24. Отсюда df = 24 − 2 = 22.","Минус указывает, что более высокому беспокойству обычно соответствует более низкая сосредоточенность. p = 0,013 меньше 0,05."],
    answer:"«У студентов более высокое беспокойство было связано с меньшей сосредоточенностью, r(22) = −.50, p = .013»."
  },
  {
    title:["Should the school use this score?","Достаточно ли балла для решения школы?"],
    context:["A school wants to use one short quiz to decide who needs tutoring. It compared the quiz with an end-of-term test.","Школа хочет по одному короткому тесту решать, кому нужны дополнительные занятия. Его сравнили с итоговой работой."],
    figures:[table(["Study summary","Результаты исследования"],[["Pair of scores","Пара баллов"],"N","r","p"],[[["Quiz and final test","Короткий и итоговый тесты"],400,0.12,0.016]])],
    task:["Which conclusion is supported at α = .05?","Какой вывод обоснован при α = 0,05?"],
    choices:[["Use the quiz alone because a small p ensures accurate individual predictions.","Можно пользоваться только коротким тестом, так как малое p гарантирует точный прогноз."],["The link is statistically significant but weak. Individual prediction accuracy still needs to be checked.","Связь значимая, но слабая. Точность прогноза для отдельного ученика ещё надо проверить."],["The relationship is negative because .016 is smaller than .12.","Связь отрицательная, поскольку 0,016 меньше 0,12."]],correct:1,
    steps:["Для значимости сравни p с порогом: 0,016 меньше 0,05. Для силы возьми другое число — r = +0,12. Оно близко к нулю.","Четыреста наблюдений помогли обнаружить слабую связь. Чтобы принимать решения об отдельных детях, нужно проверить, как часто такой отбор приводит к верным и ошибочным решениям."],
    answer:"Связь статистически значима. Этих данных недостаточно для решения назначать занятия по одному короткому тесту."
  },
  {
    title:["Edit the Results sentence","Исправь фразу в отчёте"],
    context:["A student wrote: “Repeating the list caused better recall, r(60) = .48, p = .000.” The researchers only recorded existing study habits.","Студент написал: «Повторение списка улучшило память, r(60) = .48, p = .000». Исследователи только наблюдали за привычками участников."],
    figures:[table(["SPSS output","Вывод SPSS"],[["Statistic","Статистика"],["Repetitions and recall","Повторы и число запомненных слов"]],[["Pearson r",0.48],["Sig. (2-tailed)",[".000","0,000"]],["N",60]])],
    task:["Rewrite the sentence. Fix the degrees of freedom, the way p is written and the claim about cause.","Перепиши фразу. Исправь степени свободы, запись p и утверждение о причине."],
    steps:["N = 60, значит df = 60 − 2 = 58. В скобках после r должно стоять 58.","SPSS округлил p до трёх знаков. Для такого вывода в отчёте пишут p < .001.","Поскольку никто не назначал число повторений, опиши, какие результаты наблюдались вместе. Причину по этому исследованию установить нельзя."],
    answer:"«Участники, чаще повторявшие список, обычно вспоминали больше слов, r(58) = .48, p < .001»."
  },
  {
    title:["Read the stars before choosing a pair","Прочитай обозначения под матрицей"],
    context:["All three correlations use the same 30 students. One star means p < .05 and two stars mean p < .01.","Все три корреляции получены у одних и тех же 30 студентов. Одна звёздочка означает p < 0,05, две — p < 0,01."],
    figures:[table(["Correlation matrix","Матрица корреляций"],[["Score","Балл"],["Reading","Чтение"],["Recall","Память"],["Focus","Внимание"]],[[["Reading","Чтение"],"—","",""],[["Recall","Память"],[".38*","0,38*"],"—",""],[["Focus","Внимание"],[".47**","0,47**"],[".29","0,29"],"—"]])],
    task:["Which pair can you report as significant at the stricter .01 level?","Для какой пары можно заявить значимость при более строгом пороге 0,01?"],
    choices:[["Reading and recall","Чтение и память"],["Recall and focus","Память и внимание"],["Reading and focus","Чтение и внимание"]],correct:2,
    steps:["Смотрим клетку на пересечении строки «Внимание» и столбца «Чтение». У 0,47 стоят две звёздочки. Легенда связывает их с p < 0,01.","У 0,38 только одна звёздочка, а у 0,29 нет ни одной. Точные p в матрице не указаны."],
    answer:"Чтение и внимание, r(28) = .47, p < .01."
  },
  {
    title:["One observation changes the decision","Одна точка меняет вывод"],
    context:["Six students reported study-room visits and solved tasks. One student, K, visited much more often than anyone else. Use α = .05.","Шесть студентов сообщили число посещений учебной комнаты и число решённых задач. Студент K посещал её гораздо чаще остальных. Порог α = 0,05."],
    figures:[scatter(["The six original records","Шесть исходных записей"],["Visits","Посещения"],["Tasks solved","Решено задач"],[0,2,4,6,8,10,12],[0,2,4,6,8,10,12],[[1,4],[2,2],[3,3],[4,2],[5,4],[10,10]],{selected:5,labels:["","","","","","K"]}),
      table(["Two calculations","Два расчёта"],[["Records","Наблюдения"],"N","r","p"],[[["All","Все"],6,0.855,0.030],[["Without K","Без K"],5,0,1]])],
    task:["How does the decision change without K? Write what you would check before deciding how to report this finding.","Как меняется вывод без K? Что стоит проверить, прежде чем решить, как описать этот результат?"],
    steps:["На графике K далеко справа вверху. Остальные точки расположены около трёх задач. У всех шести r ≈ 0,855 и p ≈ 0,030 — порог пройден.","Если временно убрать K, r = 0 и p = 1. Значит, результат очень чувствителен к одной записи.","Сверь обе координаты K с исходной записью и единицами измерения. Ошибку надо исправить. Если запись верна, покажи, как отличаются результаты с K и без неё, и объясни выбор основного анализа."],
    answer:"В полном наборе связь значима, без K — нет. Одно неудобное для вывода p не служит основанием исключать данные."
  },
  {
    title:["Two visits per person","Два визита одного человека"],
    context:["Twenty people attended twice. A researcher stacked all 40 rows and ran an ordinary Pearson significance test as if the rows were independent.","Двадцать человек пришли по два раза. Исследователь объединил все 40 строк и проверил значимость корреляции Пирсона, считая строки независимыми."],
    figures:[table(["First four rows of the file","Первые четыре строки файла"],[["Person","Участник"],["Visit","Визит"],["Stress","Стресс"],["Errors","Ошибки"]],[["P1",1,6,4],["P1",2,5,3],["P2",1,2,1],["P2",2,3,2]])],
    task:["Why is the reported p-value questionable?","Почему такое p-значение вызывает сомнения?"],
    choices:[["Rows from the same person may be related.","Две строки одного человека могут зависеть друг от друга."],["An ordinary correlation always needs exactly 40 different values of X.","Для корреляции всегда нужно ровно 40 разных значений X."],["Stress ratings can only be correlated with themselves.","Оценку стресса можно сопоставлять только с ней самой."]],correct:0,
    steps:["У P1 две строки. У обеих общий участник, и на оба результата могут влиять его устойчивые особенности. То же верно для P2 и остальных.","Сорок строк не равны сорока независимо набранным людям. Для связи внутри людей нужен анализ повторных измерений. Для вопроса о различиях между людьми можно, например, заранее выбрать один визит для всех и работать с 20 независимыми парами."],
    answer:"Обычная проверка, проведённая как для 40 независимых людей, даёт p, на которое нельзя уверенно опереться."
  },
  {
    title:["Write the final report from a plot","Составь вывод по рисунку и результату теста"],
    context:["Each participant completed two attention tasks, A and B. The analyst reports r = .677 and p = .031. Use α = .05.","Каждый участник выполнил два задания на внимание, A и B. Получены r = 0,677 и p = 0,031. Порог α = 0,05."],
    figures:[scatter(["Paired task scores","Парные баллы за два задания"],["Task A (points)","Задание A (баллы)"],["Task B (points)","Задание B (баллы)"],[0,2,4,6,8,10,12],[0,2,4,6,8,10,12],paired([3,7,4,5,8,5,9,6,7,10]))],
    task:["Count the dots and find df. Write a Results sentence. Then identify two points showing why the relationship is imperfect.","Сосчитай точки и найди df. Сформулируй вывод для отчёта. Затем приведи две точки, по которым видно, что связь не идеальная."],
    steps:["На рисунке 10 точек, по одной на участника. Получаем df = 10 − 2 = 8. Облако поднимается, а p = 0,031 меньше 0,05.","Например, при A = 2 балл B равен 7, а при A = 3 он равен 4. Для этой пары участников порядок по второму заданию обратный, хотя общий наклон положительный."],
    answer:"«В этой выборке более высокие баллы за A обычно сочетались с более высокими баллами за B, r(8) = .677, p = .031». Связь значима на уровне 0,05."
  }
];
