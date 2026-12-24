import {bars, scatter, table} from "./materials";

const points = ["Points","Баллы"];
const minutes = ["Minutes of practice","Минуты подготовки"];
const student = ["Student","Студент"];
const ticks = [0,2,4,6,8,10];
const stats = [["Study","Исследование"],"N","r","p"];

const reading = [
  {
    title:["Predict from the nearest observations","Прогноз по соседним наблюдениям"],
    context:["Each student revised a word list and then tried to recall it. A new student plans to revise for 15 minutes.","Студенты повторяли список слов, а потом воспроизводили его. Новый студент планирует готовиться 15 минут."],
    figures:[scatter(["Recall after revision","Результаты запоминания"],minutes,["Words recalled","Число слов"],[0,5,10,15,20,25],[0,2,4,6,8,10,12],[[5,2],[5,4],[10,4],[10,6],[15,5],[15,8],[15,11],[20,9],[20,10]])],
    task:["Using only the students who revised for exactly 15 minutes, choose the best summary for the new student.","Используй только наблюдения с подготовкой ровно 15 минут. Какой ориентир можно дать новому студенту?"],
    choices:[["Exactly 8 words in every case","Ровно 8 слов в каждом случае"],["About 8 words; the observed range was 5 to 11","Около 8 слов; наблюдались результаты от 5 до 11"],["Between 2 and 4 words","От 2 до 4 слов"]],correct:1,
    steps:["Найди на оси X число 15. Над ним три точки с высотами 5, 8 и 11. Точки над 5 и 10 минутами отвечают на другой вопрос.","Сумма трёх результатов равна 24. Делим её на 3 и получаем среднее 8. Разброс показывает, насколько разными оказались результаты при одной длительности подготовки."],
    answer:"Ориентир — 8 слов. Даже диапазон от 5 до 11 описывает только этих троих и не задаёт границ для нового ученика."
  },
  {
    title:["Calculate the link with errors","Вычисли связь с ошибками"],
    context:["Four participants rated their focus before a task. The researcher counted their errors.","Четверо участников оценили сосредоточенность перед заданием. Исследователь подсчитал их ошибки."],
    figures:[table(["Paired observations","Парные наблюдения"],[student,["Focus","Сосредоточенность"],["Errors","Ошибки"]],[["A",2,6],["B",4,8],["C",6,4],["D",8,2]])],
    task:["Find Pearson’s r from the deviations. Explain why its sign makes sense even though participant B made more errors than A.","Найди r Пирсона через отклонения от средних. Объясни знак, хотя у B ошибок больше, чем у A."],
    steps:["Оба средних равны 5. Отклонения по X в порядке строк равны −3, −1, +1, +3. По Y получаем +1, +3, −1, −3.","Попарные произведения равны −3, −3, −1 и −9. Их сумма равна −16. В каждом столбце сумма квадратов отклонений равна 20, поэтому знаменатель √(20 × 20) = 20."],
    division:[-16,20],answer:"r = −0,80. B нарушает строгий порядок, но в целом большей сосредоточенности соответствуют меньшие числа ошибок."
  },
  {
    title:["Compare two judges","Сравни оценки двух судей"],
    context:["Two judges scored the same five interviews out of 10. Each dot is one interview.","Два судьи оценили одни и те же пять интервью по десятибалльной шкале. Каждая точка — одно интервью."],
    figures:[scatter(["Judges’ scores","Оценки судей"],["Judge A","Судья A"],["Judge B","Судья B"],ticks,ticks,[[1,4],[2,5],[3,6],[5,8],[7,10]])],
    task:["Which description captures both the correlation and the difference between the scores?","Какое описание учитывает и корреляцию, и разницу в оценках?"],
    choices:[["r = 1 and the judges gave identical scores.","r = 1, и оценки судей одинаковые."],["r is below 1 because one judge is more generous.","r меньше 1, потому что один судья ставит больше баллов."],["r = 1 and judge B always awarded three more points.","r = 1, и судья B всегда ставил на три балла больше."]],correct:2,
    steps:["Прочитай две крайние пары: (1; 4) и (7; 10). У обеих разница B − A равна 3. У остальных трёх пар та же разница.","Все точки лежат на восходящей прямой B = A + 3. Для идеальной линейной связи достаточно этого расположения. Совпадение оценок потребовало бы B = A."],
    answer:"Связь идеальная положительная, но судьи систематически расходятся на три балла."
  },
  {
    title:["Two against two","Две точки против двух"],
    context:["The dashed lines mark the means of X and Y. Both means equal 5.","Пунктирные линии проходят через средние X и Y. Оба средних равны 5."],
    figures:[scatter(["Four marked observations","Четыре наблюдения"],"X","Y",ticks,ticks,[[2,3],[4,9],[6,7],[8,1]],{labels:["A","B","C","D"],means:true})],
    task:["Two dots have positive products of deviations and two have negative products. Is r necessarily zero? Use the coordinates to decide its sign.","У двух точек произведение отклонений положительное, у двух отрицательное. Обязательно ли r равен нулю? Определи знак по координатам."],
    steps:["У A вклад (2 − 5) × (3 − 5) = +6. У B он равен (−1) × 4 = −4. У C получаем 1 × 2 = +2, у D — 3 × (−4) = −12.","Сумма положительных вкладов равна 8, а отрицательных −16. Их общий итог −8. При положительном знаменателе у r будет тот же знак, что у суммы."],
    answer:"r отрицательный. Точка D одна перевешивает оба положительных вклада."
  },
  {
    title:["Interpret the timing scale","Учти, как измерена скорость"],
    context:["In this attention test, a shorter response time is better. Accuracy is the percentage of correct responses.","В тесте внимания меньшая длительность ответа означает более быструю реакцию. Точность измеряли процентом верных ответов."],
    figures:[table(["Pearson correlation matrix","Матрица корреляций Пирсона"],[["Measure","Показатель"],["Focus","Внимание"],["Time","Время"],["Accuracy","Точность"]],[[["Focus","Внимание"],1,-.68,.47],[["Time","Время"],-.68,1,-.36],[["Accuracy","Точность"],.47,-.36,1]])],
    task:["Which change is more closely associated with higher focus scores?","Какое изменение теснее связано с высоким баллом внимания?"],
    choices:[["Faster responses; |−.68| exceeds |+.47|.","Более быстрые ответы: модуль −0,68 больше модуля +0,47."],["Lower accuracy; −.36 is negative.","Снижение точности: −0,36 отрицательно."],["Slower responses; .68 is the largest absolute value.","Более медленные ответы: 0,68 — самый большой модуль."]],correct:0,
    steps:["В строке «Внимание» сравни две разные переменные: с временем r = −0,68, с точностью r = +0,47. Единица на диагонали — сравнение внимания с самим собой.","Больше модуль у связи со временем. Минус означает, что при более высоком внимании время обычно короче, а значит, ответы быстрее."],answer:"Сильнее связь внимания со скоростью ответа. Связь с точностью тоже есть, но её модуль меньше."
  },
  {
    title:["Restore the original pairs","Восстанови исходные пары"],
    context:["An assistant sorted the reading scores from low to high and independently sorted the recall scores in the same way. The original rows are below.","Ассистент отсортировал баллы чтения по возрастанию и отдельно так же отсортировал баллы памяти. Ниже исходные записи."],
    figures:[table(["Original file","Исходный файл"],[student,["Reading","Чтение"],["Recall","Память"]],[["A",12,9],["B",16,7],["C",20,5],["D",24,3]])],
    task:["What r would the two sorts produce? What is r for the original pairs? Explain which value belongs in the report.","Какое r получится после двух сортировок? Чему равно r для исходных пар? Объясни, какое число включить в отчёт."],
    steps:["В исходном файле каждому увеличению чтения на 4 соответствует уменьшение памяти на 2. Точки лежат на нисходящей прямой, r = −1.","После раздельной сортировки рядом с 12 окажется 3, а рядом с 24 — 9. Теперь числа образуют восходящую прямую, r = +1, но в каждой такой паре объединены результаты разных людей."],
    answer:"В отчёт идёт r = −1. Сортировать можно полные строки, сохраняя оба балла одного студента вместе."
  }
];

const inference = [
  {
    title:["The smaller coefficient wins the test","Когда меньший коэффициент проходит проверку"],
    context:["Two teams studied the same two scales in independent samples. Each used a two-tailed Pearson test at α = .05.","Две команды изучали одни и те же шкалы в независимых выборках. Обе использовали двустороннюю проверку Пирсона при α = 0,05."],
    figures:[table(["Two studies","Два исследования"],stats,[["A",16,.48,.060],["B",64,.32,.010]])],
    task:["Which result is significant and which sample shows the stronger linear association?","Какой результат значим и в какой выборке линейная связь сильнее?"],
    choices:[["A is significant; A is stronger.","Значим A, сильнее A."],["B is significant; A is stronger.","Значим B, сильнее A."],["B is significant; B is stronger.","Значим B, сильнее B."]],correct:1,
    steps:["Решение о значимости принимаем по p. У A значение 0,060 выше 0,05. У B значение 0,010 ниже порога.","Для силы сравниваем модули r. У A 0,48 больше, чем 0,32 у B. В большей выборке легче обнаружить даже более слабую связь."],answer:"Только B достигает значимости. Более сильная наблюдаемая связь — в A. Эти два теста отдельно не проверяют разницу между коэффициентами."
  },
  {
    title:["Rebuild a two-tailed test","Восстанови двустороннюю проверку"],
    context:["A researcher observed r = +.35. Under zero population correlation she simulated 500 samples of the same size. The bars count the results.","Исследователь получила r = +0,35. При нулевой корреляции в генеральной совокупности она смоделировала 500 выборок того же размера. Полосы показывают число результатов."],
    figures:[bars(["500 simulated correlations","500 смоделированных корреляций"],[[["r ≤ −.35","r ≤ −0,35"],14],[["−.35 < r < +.35","−0,35 < r < +0,35"],467],[["r ≥ +.35","r ≥ +0,35"],19]])],
    task:["Estimate the two-tailed p. Would counting only the right tail change the decision at α = .05? Which calculation answers the planned question?","Оцени двустороннее p. Изменилось бы решение при α = 0,05, если посчитать только правый край? Какой расчёт соответствует поставленной задаче?"],
    steps:["Связь не слабее наблюдаемой по модулю получилась 14 + 19 = 33 раза. Делим на 500: p ≈ 0,066. Это выше 0,05.","Только справа 19 из 500, или 0,038. Так получился бы результат ниже порога, но этот подсчёт рассматривает только одно направление и упускает сильные отрицательные значения."],division:[33,500],answer:"Для запланированной двусторонней проверки берём оба края. По оценке 0,066 оснований отклонить H₀ недостаточно."
  },
  {
    title:["Choose the correct Results line","Выбери корректную запись для отчёта"],
    context:["Thirty-five students enrolled. Three did not complete the second test. Higher distraction scores indicate greater distraction.","Записались 35 студентов. Трое не прошли второй тест. Более высокий балл отвлекаемости означает, что человек чаще отвлекается."],
    figures:[table(["SPSS · Distraction and recall","SPSS · Отвлекаемость и память"],[["Output row","Строка вывода"],["Value","Значение"]],[["Pearson r",-.42],["Sig. (2-tailed)",.017],["N",32]])],
    task:["At α = .05, which report line is supported?","Какая запись обоснована при α = 0,05?"],
    choices:[["r(33) = −.42, p = .017; greater distraction predicted perfect recall.","r(33) = −0,42, p = 0,017; при большей отвлекаемости память безошибочна."],["r(32) = +.42, p = .017; recall was higher.","r(32) = +0,42, p = 0,017; результаты памяти были выше."],["r(30) = −.42, p = .017; more distracted students generally recalled less.","r(30) = −0,42, p = 0,017; более отвлекаемые студенты обычно вспоминали меньше."]],correct:2,
    steps:["Для расчёта есть 32 полные пары. Вычитаем 2 и получаем 30 степеней свободы. Число записавшихся в расчёт df не входит.","Знак отрицательный, следовательно, более высокой отвлекаемости обычно соответствует меньше запомненного. Значение p = 0,017 ниже порога."],answer:"Третий вариант правильно передаёт и статистику, и смысл результата."
  },
  {
    title:["Should a school use a one-minute test?","Достаточно ли минутного теста для отбора?"],
    context:["A school wants to assign extra tutoring based on a one-minute task alone. It correlated the task score with the final examination.","Школа хочет назначать дополнительные занятия только по результату минутного теста. Этот балл сопоставили с итоговым экзаменом."],
    figures:[table(["Validation sample","Проверочная выборка"],stats,[[["School","Школа"],180,.17,.023]])],
    task:["Write the statistical conclusion at α = .05. Explain what the school still needs to check before using the score for individual decisions.","Сформулируй статистический вывод при α = 0,05. Что школе ещё предстоит проверить, прежде чем решать судьбу отдельного ученика по этому тесту?"],
    steps:["Значение p = 0,023 ниже порога, но величина связи всего r = 0,17. Сообщаем слабую положительную статистически значимую связь.","Для отбора важно, сколько нуждающихся в помощи тест пропустит и сколько остальных ошибочно направит на занятия. Эти числа можно проверить на новых учениках при выбранном пороге баллов."],answer:"Связь обнаружена, r(178) = .17, p = .023. Точность индивидуального отбора из этой строки установить нельзя."
  },
  {
    title:["Which hypothesis did the software test?","Какую гипотезу проверила программа?"],
    context:["The research question concerns the order of four-point confidence ratings and performance. A Spearman test was specified before data collection.","Вопрос исследования касается порядка четырёхуровневых оценок уверенности и результатов задания. Проверку Спирмена выбрали до сбора данных."],
    figures:[table(["Output for the same pair","Вывод для одной пары переменных"],[["Method","Метод"],["Coefficient","Коэффициент"],["Two-tailed p","Двустороннее p"]],[["Pearson",.31,.061],["Spearman",.37,.024]])],
    task:["At α = .05, which interpretation answers the research question?","Какой вывод отвечает на поставленный вопрос при α = 0,05?"],
    choices:[["Positive rank association, significant by the planned test.","Положительная ранговая связь, значимая по запланированной проверке."],["No association because Pearson’s p exceeds .05.","Связи нет, так как p Пирсона больше 0,05."],["Pearson’s r = .31 is significant at p = .024.","r Пирсона = 0,31 значим при p = 0,024."]],correct:0,
    steps:["Для порядковых оценок исследователь заранее выбрал Спирмена. Берём коэффициент и p из одной строки: ρ = 0,37, p = 0,024.","0,024 меньше 0,05. Положительный знак говорит, что более высоким оценкам уверенности обычно соответствуют более высокие результаты."],answer:"По критерию Спирмена есть свидетельство положительной ранговой связи. Смешивать r из первой строки с p из второй нельзя."
  },
  {
    title:["Read a table with two thresholds","Прочитай матрицу с двумя порогами"],
    context:["The same 50 participants completed three tests. The table uses one star for .01 ≤ p < .05 and two for p < .01.","Одни и те же 50 участников прошли три теста. Одна звёздочка означает 0,01 ≤ p < 0,05, две — p < 0,01."],
    figures:[table(["Correlations between test scores","Корреляции баллов тестов"],[["Test","Тест"],"A","B","C"],[["A","—","",""],["B",["−.41**","−0,41**"],"—",""],["C",[".30*","0,30*"],[".20","0,20"],"—"]])],
    task:["Which pairs meet α = .05? Which survives α = .01? Write the strongest result with df and only as much p information as the table provides.","Какие пары значимы при α = 0,05? Какая остаётся значимой при α = 0,01? Запиши наиболее сильную связь с df и доступной информацией о p."],
    steps:["При пороге 0,05 подходят AB (две звезды) и AC (одна). У BC звёзд нет. Ужесточив порог до 0,01, оставляем только AB.","Сравниваем модули: 0,41 больше 0,30 и 0,20. Для 50 полных пар df = 48. Две звезды дают границу для p, точное число неизвестно."],answer:"Самая сильная связь отрицательная, r(48) = −.41, p < .01."
  }
];

const ranking = [
  {
    title:["Is a straight line essential?","Нужна ли идеальная прямая?"],
    context:["Five participants practised for different durations. The researcher wants to know whether more practice consistently goes with a shorter response time.","Пять участников тренировались разное время. Исследователя интересует, сохраняется ли порядок: чем больше подготовки, тем короче время ответа."],
    figures:[scatter(["Practice and response time","Подготовка и время ответа"],minutes,["Response time (s)","Время ответа (с)"],[0,5,10,15,20,25],[0,2,4,6,8,10,12],[[5,11],[10,6],[15,4],[20,3],[25,2]])],
    task:["Which pair of rank coefficients fits the plot? What would stop Pearson’s r from equalling −1?","Какие ранговые коэффициенты соответствуют рисунку? Что мешает r Пирсона равняться −1?"],
    choices:[["ρ = τ = 0 because the curve bends.","ρ = τ = 0, потому что график изгибается."],["ρ = τ = −1; the drops in seconds are unequal for equal steps in minutes.","ρ = τ = −1; при равных шагах в минутах время ответа сокращается на разное число секунд."],["ρ = τ = +1 because both scales contain positive numbers.","ρ = τ = +1, потому что значения обеих шкал положительны."]],correct:1,
    steps:["По горизонтали значения возрастают, а по вертикали идут 11, 6, 4, 3, 2. Ни одного равенства или разворота. Порядки полностью обратны, все пары несогласованные.","За первые пять дополнительных минут время сократилось на 5 секунд, а за последние пять — на 1 секунду. Все точки не лежат на одной прямой."],answer:"Оба ранговых коэффициента равны −1. Пирсон отрицателен, но по модулю меньше единицы."
  },
  {
    title:["Calculate Spearman’s ρ with tied scores","Вычисли ρ Спирмена при равных баллах"],
    context:["Four students completed two ratings. Rank the lowest value first in each column.","Четверо студентов заполнили две шкалы. В каждом столбце самому низкому значению присвой ранг 1."],
    figures:[table(["Paired ratings","Парные оценки"],[student,"X","Y"],[["A",3,7],["B",6,4],["C",6,7],["D",9,12]])],
    task:["Find both sets of ranks in the original row order. Calculate Pearson’s correlation of the ranks to get Spearman’s ρ.","Найди ранги в обоих столбцах и верни их в исходный порядок строк. Вычисли корреляцию Пирсона по рангам, чтобы получить ρ Спирмена."],
    steps:["В X две шестёрки делят места 2 и 3, поэтому ранги X равны 1, 2,5, 2,5, 4. В Y две семёрки также получают по 2,5, но стоят у A и C. Ранги Y по строкам: 2,5, 1, 2,5, 4.","Средний ранг в каждом столбце 2,5. Отклонения X: −1,5, 0, 0, +1,5. Отклонения Y: 0, −1,5, 0, +1,5. Только строка D даёт ненулевое произведение, равное 2,25.","Сумма квадратов отклонений в каждом столбце равна 4,5. Корень из произведения этих сумм тоже равен 4,5."],
    division:[2.25,4.5],answer:"ρ = +0,50. Каждое совпадение получило среднее из занятых мест."
  },
  {
    title:["Audit a Kendall pair count","Проверь подсчёт пар для Кендалла"],
    context:["Five essays are listed in increasing order of tutor X’s score. There are no ties. Tutor Y’s places are shown in the same rows.","Пять эссе перечислены по возрастанию оценки преподавателя X. Равенств нет. В тех же строках указаны места по оценке Y."],
    figures:[table(["Positions in the two lists","Места в двух списках"],[["Essay","Эссе"],["X rank","Ранг X"],["Y rank","Ранг Y"]],[["A",1,4],["B",2,1],["C",3,3],["D",4,2],["E",5,5]])],
    task:["A student found four discordant pairs. Which check and value of Kendall’s τ are correct?","Студент нашёл четыре несогласованные пары. Какой подсчёт и какое значение τ Кендалла верны?"],
    choices:[["Four discordant out of five, τ = −.60.","Четыре несогласованные из пяти, τ = −0,60."],["Six concordant out of ten, τ = +.60.","Шесть согласованных из десяти, τ = +0,60."],["Six concordant and four discordant, τ = +.20.","Шесть согласованных и четыре несогласованные, τ = +0,20."]],correct:2,
    steps:["Для A ищем меньшие Y правее: 1, 3, 2. Это три разворота. Для C есть ещё один — из 3 к 2 у D. Получаем AB, AC, AD и CD.","Всего пар 4 + 3 + 2 + 1 = 10. Согласованных остаётся 6. У Кендалла считаем перевес согласованных, а не только их долю."],division:[2,10],answer:"τ = (6 − 4) / 10 = +0,20. Совпадающий порядок встречается лишь немного чаще обратного."
  },
  {
    title:["Correct a score without changing its place","Исправь балл, сохранив место"],
    context:["A child’s score was transcribed as 14 instead of 24. All other records are correct.","Балл одного ребёнка записали как 14 вместо 24. Остальные записи верны."],
    figures:[table(["Audit of the original file","Сверка исходного файла"],[["Age","Возраст"],["Before","До"],["After","После"]],[[6,14,24],[7,4,4],[8,7,7],[9,9,9],[10,12,12]])],
    task:["Predict which coefficients stay exactly the same. Will the correction pull Pearson’s r up or down? Explain using the location of the edited point.","Какие коэффициенты останутся в точности прежними? Сдвинется ли r Пирсона вверх или вниз? Объясни по положению исправленной точки."],
    steps:["У младшего ребёнка уже был самый высокий балл. После исправления он сохранил первое место по величине. Ранги всех пятерых прежние, и ни одна пара детей не поменяла порядок.","На графике возраста по X и балла по Y меняется крайняя левая точка. Она поднимается ещё выше, тогда как остальные четыре точки идут вверх вправо. Из-за этого общий наклон становится более отрицательным.","Можно проверить знак по исходным числам: сначала сумма произведений отклонений равна +1. Возраст ребёнка на два года ниже среднего. Прибавка в 10 баллов уменьшает сумму произведений на 20, до −19."],
    answer:"ρ и τ сохранятся. Пирсон снизится и в данном примере даже перейдёт из слабого плюса в минус."
  },
  {
    title:["Separate age from practice","Отдели возраст от практики"],
    context:["Across school years, students who play more word games score higher on vocabulary. The school wants to know whether playing causes improvement.","Если объединить учеников разных классов, то у тех, кто чаще играет в слова, словарный балл выше. Школа хочет узнать, помогает ли сама игра."],
    figures:[table(["Year-group averages","Средние по классам"],[["Year","Класс"],["Games per week","Игр в неделю"],["Vocabulary score","Словарный балл"]],[[3,2,18],[5,4,26],[7,6,33]])],
    task:["Which next study best distinguishes a practice effect from an age effect?","Какой следующий шаг лучше всего поможет отличить эффект игры от влияния возраста?"],
    choices:[["Within each year, randomly assign students to extra word games or a control activity and compare score changes.","В каждом классе случайно назначить дополнительную игру или контрольное занятие и сравнить изменения баллов."],["Calculate Spearman’s ρ using just these same three averages.","Посчитать ρ Спирмена по тем же трём средним."],["Add older students to make the overall correlation stronger.","Добавить старших учеников, чтобы усилить общую корреляцию."]],correct:0,
    steps:["В этой таблице с возрастом растут сразу оба показателя. Общая причина «возраст» согласуется с рисунком даже при отсутствии эффекта игры.","Случайное назначение занятий внутри каждого возраста позволяет сравнить сопоставимых по возрасту учеников. Баллы до и после покажут изменение за один и тот же период."],answer:"Первый вариант проверяет причинную гипотезу. Сам по себе коэффициент по трём средним сообщает только порядок классов."
  },
  {
    title:["When both coefficients miss the shape","Когда два коэффициента пропускают форму"],
    context:["Participants worked at five levels of visual clutter. Two measures were reported: Pearson’s r = 0 and Spearman’s ρ = 0.","Участники работали при пяти уровнях зрительных помех. Получены r Пирсона = 0 и ρ Спирмена = 0."],
    figures:[scatter(["Clutter and errors","Помехи и ошибки"],["Clutter level","Уровень помех"],["Errors","Ошибки"],[0,1,2,3,4,5,6],ticks,[[1,8],[2,4],[3,2],[4,4],[5,8]])],
    task:["Use the plotted values to explain both zeros. Would “clutter has no relationship with errors” be an adequate conclusion?","По значениям на рисунке объясни оба нуля. Подойдёт ли вывод «между помехами и ошибками нет никакой связи»?"],
    steps:["От уровня 1 до 3 число ошибок падает с 8 до 2. От 3 до 5 оно возрастает обратно до 8. У равноудалённых от середины уровней одинаковые результаты.","Поэтому вклад левой стороны в линейный наклон компенсируется правой. Ранги ошибок тоже симметричны: 4,5; 2,5; 1; 2,5; 4,5. Единого направления по рангам нет."],
    answer:"Оба нуля совместимы с отчётливой U-образной связью в данных. Наименьшее число ошибок наблюдалось при среднем уровне помех."
  }
];

const synthesis = [
  {
    title:["Case study · One influential reader","Исследование · Один необычный читатель"],
    context:["Seven students reported reading sessions and passed a recall test. The marked record K has been checked and is accurate. Use two-tailed tests at α = .05.","Семь студентов сообщили число занятий чтением и прошли тест на запоминание. Выделенная запись K проверена и верна. Порог для двусторонних проверок α = 0,05."],
    figures:[scatter(["Reading and recall","Чтение и запоминание"],["Reading sessions","Число занятий"],["Words recalled","Вспомнили слов"],[0,2,4,6,8,10,12],[0,2,4,6,8,10,12],[[1,4],[2,1],[3,3],[4,3],[5,1],[6,4],[12,11]],{selected:6,labels:["","","","","","","K"]}),
      table(["Sensitivity check","Проверка влияния точки"],[["Records","Наблюдения"],"r",["Pearson p","p Пирсона"],"ρ"],[[["All 7","Все 7"],.821,.024,.385],[["Without K","Без K"],0,1,0]])],
    task:["Pick the defensible report. Use the graph, df, the sensitivity check and the distinction between Pearson’s and Spearman’s tests.","Выбери обоснованный отчёт. Учти график, df, расчёт без K и то, к какому тесту относится p."],
    choices:[["r(6) = .821. Removing K proves that reading has no effect.","r(6) = 0,821. Исключение K доказывает, что чтение не влияет на память."],["r(5) = .821, p = .024 in the full sample. Report its sensitivity to K; the table gives no p for ρ.","Для всей выборки r(5) = 0,821, p = 0,024. Нужно описать влияние K. Значение p для ρ в таблице отсутствует."],["ρ = .385, p = .024. The rank test confirms a robust association.","ρ = 0,385, p = 0,024. Ранговая проверка подтвердила устойчивость связи."]],correct:1,
    steps:["Для семи полных пар df = 7 − 2 = 5. В полной выборке положительная линейная связь значима: p = 0,024 меньше 0,05.","Прикрой K. У оставшихся студентов баллы симметричны: 4, 1, 3, 3, 1, 4. После исключения K получаются r = 0 и p = 1. Поэтому общая восходящая линия сильно зависит от одной достоверной записи.","K выделяется по расстоянию на обеих осях. Ранговая оценка в полной выборке меньше, ρ = 0,385. Её значимость можно проверить только по результату теста Спирмена. Столбец p здесь относится к Пирсону."],
    answer:"Второй отчёт. Покажи оба расчёта и график. Результат полной выборки сам по себе не устанавливает причинный эффект чтения."
  },
  {
    title:["Case study · Two workshops","Исследование · Две учебные группы"],
    context:["Students chose a beginner workshop A or an advanced workshop B. Each dot shows practice hours and a final score. The pooled Pearson test returned r = .855, p = .007. Use α = .05.","Студенты сами выбрали начальную группу A или продвинутую B. Каждая точка показывает часы практики и итоговый балл. Для объединённой выборки получены r Пирсона = 0,855 и p = 0,007. Порог α = 0,05."],
    figures:[scatter(["Practice and final score by workshop","Подготовка и балл с учётом группы"],["Practice hours","Часы практики"],points,[0,2,4,6,8,10,12,14],[0,2,4,6,8,10,12,14],[[1,5],[2,4],[3,3],[4,2],[9,13],[10,12],[11,11],[12,10]],{labels:["A","A","A","A","B","B","B","B"]})],
    task:["Report the pooled result with df. Find Spearman’s ρ within each workshop. Explain how the directions can disagree and propose one way to test a causal effect of extra practice.","Запиши общий результат с df. Найди ρ Спирмена отдельно внутри A и B. Объясни расхождение направлений и предложи способ проверить причинный эффект дополнительной подготовки."],
    steps:["Всего восемь точек. Получаем df = 8 − 2 = 6. В объединённой выборке больше часов обычно сочетается с более высоким баллом, r(6) = .855, p = .007. При α = 0,05 результат значим.","В A при росте часов баллы идут 5, 4, 3, 2. В B — 13, 12, 11, 10. Порядок в обоих случаях полностью обратный, поэтому внутри каждой группы ρ = −1.","Все студенты B расположены выше и правее студентов A. Межгрупповая разница перевешивает нисходящие ряды внутри групп. Самостоятельный выбор группы мог быть связан с исходной подготовкой.","Для причинной проверки можно внутри каждого исходного уровня случайно назначить обычную или дополнительную практику, а затем сравнить изменения на общем тесте."],
    answer:"Объединённый результат положителен и значим, внутри каждой группы ранговая связь отрицательная. Эти выводы относятся к разным сравнениям. Данные не доказывают ни пользу дополнительных часов, ни их вред."
  }
];

export const blocks = [
  {id:"plots",title:"Диаграммы, пары и коэффициент Пирсона",start:1,items:reading},
  {id:"inference",title:"Значимость и вывод SPSS",start:7,items:inference},
  {id:"ranking",title:"Ранги и интерпретация",start:13,items:ranking},
  {id:"cases",title:"Два сложных исследования",start:19,items:synthesis}
];
