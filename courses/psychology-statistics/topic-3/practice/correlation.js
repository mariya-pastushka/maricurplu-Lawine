import {scatter, table} from "./materials";

const sessions = ["Practice sessions", "Число тренировок"];
const words = ["Words recalled", "Слов вспомнили"];
const sessionsTicks = [0,1,2,3,4,5];
const scoreTicks = [0,2,4,6,8,10];
const missingPoints = [[1,4],[2,7],[3,5],[4,8]];
const missingPlot = scatter(["Students A, B and D", "Студенты A, B и D"], sessions, words, sessionsTicks, scoreTicks,
  [missingPoints[0], missingPoints[1], missingPoints[3]], {labels:["A","B","D"]});
const attention = ["Attention score", "Балл внимания"];
const testScore = ["Test score", "Балл за тест"];
const classroom = ["Average sleep (hours)", "Среднее время сна (ч)"];
const sleep = ["Hours of sleep", "Часы сна"];

export const questions = [
  {
    title:["Read one student's result","Прочитай результат одного студента"],
    context:["Eight students took an attention test. The highlighted dot K belongs to Katya.","Восемь студентов прошли тест на внимание. Выделенная точка K — результат Кати."],
    figures:[scatter(["Sleep and missed signals","Сон и пропущенные сигналы"],sleep,["Missed signals","Пропущено сигналов"],[4,5,6,7,8,9],scoreTicks,[[4,9],[5,5],[5,8],[6,6],[7,3],[7,5],[8,2],[9,1]],{selected:4,labels:["","","","","K"]})],
    task:["What should the researcher write in Katya’s row?","Что исследователь запишет в строке Кати?"],
    choices:[["3 hours of sleep and 7 misses","3 часа сна и 7 пропусков"],["7 hours of sleep and 3 misses","7 часов сна и 3 пропуска"],["7 hours of sleep and 5 misses","7 часов сна и 5 пропусков"]], correct:1,
    steps:["Опусти взгляд от K до горизонтальной оси. Под точкой стоит 7. Эта ось показывает часы сна.","Теперь посмотри от K влево. Точка посередине между 2 и 4, значит, пропущено 3 сигнала. Над отметкой 7 есть ещё одна точка, но она принадлежит другому студенту."],
    answer:"Катя спала 7 часов и пропустила 3 сигнала."
  },
  {
    title:["Repair an unfinished plot","Восстанови пропущенную точку"],
    context:["One student is missing from the plot. The table is the original record.","На графике пропустили одного студента. В таблице сохранились все записи."],
    figures:[table(["Original records","Исходные записи"],[["Student","Студент"],sessions,words],[["A",1,4],["B",2,7],["C",3,5],["D",4,8]]),missingPlot],
    task:["Where should C go? Compare C with B. Then describe the overall direction across all four students.","Где поставить C? Сравни C с B. Затем назови общее направление связи у всех четверых."],
    steps:["В строке C видим 3 тренировки и 5 слов. Находим 3 по горизонтали и поднимаемся до 5 по вертикали.","Точка B находится в (2; 7). Значит, C правее B на одну тренировку и ниже на два слова.","Сравни крайние точки: при одной тренировке вспомнили 4 слова, при четырёх — 8. Облако в целом поднимается, хотя между B и C есть спад."],
    answer:"C = (3; 5). В этой выборке связь положительная.",
    solutionFigures:[{...missingPlot,title:["Completed plot","Готовая диаграмма"], points:missingPoints,labels:["A","B","C","D"],selected:2}]
  },
  {
    title:["Which score is more consistent?","Какой результат легче предсказать?"],
    context:["Two groups took the same two short tests. Both plots use identical scales.","Две группы выполнили одни и те же два теста. Шкалы графиков одинаковые."],
    figures:[scatter(["Group A","Группа A"],attention,testScore,scoreTicks,scoreTicks,[[1,9],[2,8],[3,7],[4,6],[5,5],[6,4],[7,3],[8,2]]),
      scatter(["Group B","Группа B"],attention,testScore,scoreTicks,scoreTicks,[[1,2],[2,6],[3,3],[4,7],[5,4],[6,8],[7,5],[8,9]])],
    task:["Where would a straight line predict the test score more accurately? Why?","В какой группе прямая точнее предскажет балл за тест? Почему?"],
    choices:[["B, because its trend goes up","В B, потому что график идёт вверх"],["Both, because there are eight dots in each","В обеих одинаково, потому что точек поровну"],["A, because its dots lie on a straight line","В A, потому что все точки лежат на прямой"]], correct:2,
    steps:["В A каждый шаг вправо на один балл сопровождается шагом вниз на один балл. Прямая пройдёт через все восемь точек.","В B общий наклон вверх, но точки заметно по обе стороны от линии. Для такого же X ошибка прогноза по прямой может быть больше."],
    answer:"Группа A. У неё идеальная отрицательная корреляция, r = −1."
  },
  {
    title:["Find the dots that pull r below zero","Найди точки с отрицательным вкладом"],
    context:["Four participants rated tension and focus. The dashed lines show the two means, both equal to 5.","Четверо участников оценили напряжение и сосредоточенность. Обе пунктирные линии проходят через средние, равные 5."],
    figures:[scatter(["Four ratings","Четыре пары оценок"],["Tension","Напряжение"],["Focus","Сосредоточенность"],scoreTicks,scoreTicks,[[2,8],[4,3],[6,7],[8,2]],{labels:["A","B","C","D"],means:true})],
    task:["Which two dots contribute a negative product of deviations? Calculate their contributions. What sign will r have overall?","У каких двух точек произведение отклонений отрицательное? Вычисли их вклад. Какой знак получится у r для всех точек?"],
    steps:["У A одно значение ниже 5, другое выше: (2 − 5) × (8 − 5) = −9. У D знаки меняются местами: (8 − 5) × (2 − 5) = −9.","У B обе оценки ниже своих средних, поэтому (−1) × (−2) = +2. У C обе выше, так что 1 × 2 = +2.","Складываем четыре вклада: −9 + 2 + 2 − 9 = −14. Знаменатель у r положительный, поэтому знак задаёт эта сумма."],
    answer:"Отрицательный вклад дают A и D. Общая корреляция отрицательная."
  },
  {
    title:["A zero that hides a pattern","Что скрывается за нулём?"],
    context:["Each participant worked at a different noise level. The software returned r = 0.","У каждого участника был свой уровень шума. Программа выдала r = 0."],
    figures:[scatter(["Noise and errors","Шум и ошибки"],["Noise level (1–7)","Уровень шума (1–7)"],["Errors","Ошибки"],[1,2,3,4,5,6,7],scoreTicks,[[1,9],[2,5],[3,2],[4,1],[5,2],[6,5],[7,9]])],
    task:["Which sentence fits both the plot and the reported r?","Какое описание согласуется и с рисунком, и со значением r?"],
    choices:[["Errors are lowest at the middle level and rise towards both ends.","Меньше всего ошибок в середине шкалы, а к обоим краям их больше."],["Errors fall steadily as noise increases.","С ростом шума ошибок становится всё меньше."],["The number of errors is the same at all levels.","На каждом уровне шума ошибок поровну."]],correct:0,
    steps:["Слева при переходе от уровня 1 к 4 число ошибок падает с 9 до 1. Справа при переходе от 4 к 7 оно растёт обратно до 9.","У двух половин противоположные наклоны. Из-за симметрии их линейные вклады компенсируются, поэтому r Пирсона равен нулю."],
    answer:"Виден U-образный рисунок. Минимум — одна ошибка при уровне шума 4."
  },
  {
    title:["Calculate r from four paired scores","Вычисли r по четырём парам"],
    context:["Four children completed two memory games. Keep each child's scores together.","Четверо детей сыграли в две игры на память. Баллы одного ребёнка образуют пару."],
    figures:[table(["Points in the games","Баллы за игры"],[["Child","Ребёнок"],["Game X","Игра X"],["Game Y","Игра Y"]],[["A",1,2],["B",2,1],["C",3,4],["D",4,3]])],
    task:["Calculate Pearson’s r. Show the means, the four products of deviations and the final division.","Вычисли r Пирсона. Покажи средние, четыре произведения отклонений и последнее деление."],
    steps:["Оба столбца дают в сумме 10. Делим на 4 и получаем оба средних по 2,5.","Отклонения X по строкам равны −1,5, −0,5, +0,5, +1,5. Для Y это −0,5, −1,5, +1,5, +0,5. В каждой строке произведение равно 0,75. Сумма четырёх произведений равна 3.","В каждом столбце сумма квадратов отклонений равна 2,25 + 0,25 + 0,25 + 2,25 = 5. Знаменатель равен √(5 × 5) = 5."],
    division:[3,5], answer:"r = +0,60. Дети с более высокими баллами в первой игре обычно получали более высокие баллы и во второй."
  },
  {
    title:["What changed after the sixth visit?","Что изменилось после шестого наблюдения?"],
    context:["The rightmost point K was added to a file of five observations.","К пяти наблюдениям добавили шестую запись K — крайнюю точку справа."],
    figures:[scatter(["Visits to a study room and tasks solved","Посещения учебной комнаты и решённые задачи"],["Visits","Посещения"],["Tasks solved","Решено задач"],[0,2,4,6,8,10,12],[0,2,4,6,8,10,12],[[1,4],[2,2],[3,3],[4,2],[5,4],[10,10]],{selected:5,labels:["","","","","","K"]})],
    task:["Which check would tell you how much K influences the correlation?","Какая проверка покажет, насколько сильно K влияет на корреляцию?"],
    choices:[["Delete K because a distant point is always wrong.","Удалить K, потому что удалённые точки всегда ошибочны."],["Verify the record and compare r with and without K.","Проверить запись и сравнить r с K и без неё."],["Keep only K because it has the largest score.","Оставить только K, потому что у неё самый высокий результат."]],correct:1,
    steps:["Пять точек слева колеблются около трёх решённых задач. У первой и пятой одинаковая высота, у второй и четвёртой тоже. Для этой пятёрки r = 0.","K лежит далеко справа и высоко. Вместе с ней r ≈ +0,86. Одна запись заметно меняет вывод, поэтому стоит сверить её с источником и показать оба результата."],
    answer:"Сравни два расчёта. Если K записана верно, одно только её положение не даёт причины исключить участника."
  },
  {
    title:["Choose a measure from a matrix","Выбери показатель по матрице"],
    context:["A researcher wants the score most closely related to missed targets. Each cell is a sample correlation.","Исследователь ищет показатель, наиболее тесно связанный с числом пропущенных целей. В ячейках указаны выборочные корреляции."],
    figures:[table(["Correlation matrix","Корреляционная матрица"],[["Measure","Показатель"],["Focus","Внимание"],["Fatigue","Усталость"],["Misses","Пропуски"]],[[["Focus","Внимание"],1,-0.32,-0.72],[["Fatigue","Усталость"],-0.32,1,0.46],[["Misses","Пропуски"],-0.72,0.46,1]])],
    task:["Which is more closely related to misses: focus or fatigue? Give both correlations and explain the sign of the stronger one.","Что теснее связано с пропусками — внимание или усталость? Выпиши обе корреляции и объясни знак более сильной."],
    steps:["В строке «Пропуски» под вниманием стоит −0,72, под усталостью +0,46. Единица в конце строки относится к сравнению пропусков с самими собой.","Для силы сравни модули: 0,72 больше 0,46. Знак у более тесной связи отрицательный, значит, при более высоком балле внимания обычно было меньше пропусков."],
    answer:"Теснее связано внимание, r = −0,72. У усталости r = +0,46."
  },
  {
    title:["Who does a dot stand for?","Кого представляет точка?"],
    context:["Each dot shows one class. Both coordinates are class averages. Individual students’ scores are unavailable.","Каждая точка — один класс. Обе координаты усреднены по классу. Отдельных результатов учеников нет."],
    figures:[scatter(["Four classes","Четыре класса"],classroom,["Average quiz score","Средний балл за тест"],[5,6,7,8,9],[40,50,60,70,80,90],[[5,50],[6,65],[7,60],[8,80]])],
    task:["Which finding can be reported directly from these data?","Какой вывод можно сделать непосредственно по этим данным?"],
    choices:[["Every pupil who slept eight hours scored 80.","Каждый ученик, спавший восемь часов, получил 80 баллов."],["An extra hour of sleep caused each pupil’s score to rise.","Дополнительный час сна повысил балл каждого ученика."],["Classes with longer average sleep generally had higher average scores.","В классах с большей средней продолжительностью сна средний балл обычно был выше."]],correct:2,
    steps:["Правая верхняя точка означает два средних одного класса — 8 часов и 80 баллов. Она не даёт пару результатов конкретного ученика.","Рисунок по четырём классам в целом восходящий. Утверждение о том, что происходило внутри каждого класса или что послужило причиной, потребовало бы других данных."],
    answer:"Можно описать положительную связь между средними показателями классов."
  },
  {
    title:["The same test, scored two ways","Один тест, две шкалы"],
    context:["Each test has 10 items. For these four students the correlation of practice time with correct answers is +1.","В тесте 10 заданий. У этих четырёх студентов корреляция времени подготовки с числом верных ответов равна +1."],
    figures:[table(["Completed tests","Результаты теста"],[["Minutes","Минуты"],["Correct answers","Верных ответов"]],[[10,4],[20,6],[30,8],[40,10]])],
    task:["Work out the number of errors for each student. Sketch the four new points or list them. What will r be for minutes and errors?","Вычисли число ошибок у каждого студента. Нарисуй новые точки или перечисли их. Чему равен r между минутами и ошибками?"],
    steps:["Из 10 вычти число верных ответов в каждой строке. Получатся 6, 4, 2 и 0 ошибок.","Новые точки — (10; 6), (20; 4), (30; 2), (40; 0). За каждые следующие 10 минут число ошибок снижается ровно на 2. Все точки лежат на одной нисходящей прямой."],
    answer:"r = −1. При переходе от верных ответов к ошибкам знак сменился, а сила связи сохранилась.",
    solutionFigures:[scatter(["New scores","Новая шкала"],["Practice time (min)","Подготовка (мин)"],["Errors","Ошибки"],[0,10,20,30,40,50],[0,2,4,6,8],[[10,6],[20,4],[30,2],[40,0]])]
  },
  {
    title:["Two groups in one picture","Две группы на одном рисунке"],
    context:["One dot is one student. The letter shows the class. The classes used different sets of tasks.","Одна точка — один студент. Буква обозначает класс. У классов были разные наборы задач."],
    figures:[scatter(["Practice and score in two classes","Подготовка и балл в двух классах"],["Practice hours","Часы подготовки"],testScore,scoreTicks,scoreTicks,[[1,5],[2,4],[3,3],[7,9],[8,8],[9,7]],{labels:["A","A","A","B","B","B"]})],
    task:["Compare each class separately and then all six students together. Which description fits?","Сравни каждый класс отдельно, а потом всех шестерых вместе. Какое описание подходит?"],
    choices:[["Down in both classes, up overall","Вниз в каждом классе, в целом вверх"],["Up in both classes and overall","Вверх и в классах, и в целом"],["Down both within and across classes","Вниз и в классах, и в целом"]],correct:0,
    steps:["У A баллы при движении вправо равны 5, 4, 3. У B — 9, 8, 7. Внутри каждого класса балл снижается.","Но все точки B лежат правее и выше точек A. Разница между классами создаёт общий положительный наклон, хотя внутри каждого класса наклон отрицательный."],
    answer:"Направление зависит от того, какие наблюдения сравниваем. Для этих данных важно показать классы отдельно."
  },
  {
    title:["Give a prediction you can defend","Сделай прогноз по графику"],
    context:["Seven children repeated a word list between one and four times. A new child will repeat it three times.","Семеро детей повторяли список слов от одного до четырёх раз. Новый ребёнок повторит список трижды."],
    figures:[scatter(["Rehearsal and recall","Повторение и запоминание"],sessions,words,sessionsTicks,scoreTicks,[[1,2],[1,4],[2,4],[3,5],[3,7],[3,9],[4,8]])],
    task:["Read all three observed results at X = 3. Give their mean as a rough prediction. Would you promise the new child that exact result?","Считай все три результата при X = 3. Возьми их среднее как ориентир для прогноза. Можно ли обещать новому ребёнку именно столько слов?"],
    steps:["Над числом 3 находятся три точки. Их высоты — 5, 7 и 9 слов. Находим сумму 5 + 7 + 9 = 21 и делим её на троих.","При одном и том же числе повторений реальные баллы уже различались на четыре слова. Среднее подсказывает ориентир, но отдельный ребёнок может вспомнить и меньше, и больше."],
    division:[21,3], answer:"Прогноз — около 7 слов. В этой выборке при трёх повторениях встречались результаты от 5 до 9."
  }
];
