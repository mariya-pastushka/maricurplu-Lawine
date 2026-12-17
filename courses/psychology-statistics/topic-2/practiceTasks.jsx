import {Fraction} from "./Math";

function Boxplot() {
  return <figure className="topic-figure">
    <svg viewBox="0 0 420 102" role="img" aria-label="Min 4 · Q₁ 7 · Md 9 · Q₃ 13 · Max 18">
      <path d="M58 44H352M58 32v24m294-24v24" stroke="#486c82" fill="none" strokeWidth="2"/>
      <rect x="121" y="23" width="126" height="42" fill="#c5dfeb" stroke="#486c82" strokeWidth="2"/>
      <path d="M163 23v42" stroke="#a54667" strokeWidth="3"/>
      {[[58,4],[121,7],[163,9],[247,13],[352,18]].map(([x,n]) =>
        <text key={n} x={x} y="85" fill="#354f63" textAnchor="middle">{n}</text>)}
    </svg>
  </figure>;
}

export const practiceSections = [
  {
    id: "centre", title: "Среднее, медиана и мода", exercises: [
      {
        en: ["Five students recalled 8, 5, 9, 6 and 7 words.", "How many words did they recall on average?"],
        ru: ["Пять студентов вспомнили 8, 5, 9, 6 и 7 слов.", "Сколько слов они вспомнили в среднем?"],
        solution: <><p>Каждому студенту соответствует один результат. Складываем все пять: 8 + 5 + 9 + 6 + 7 = 35 слов.</p>
          <div className="topic-equation">Среднее (mean): x̄ = <Fraction numerator={35} denominator={5}/> = <strong>7 слов</strong>.</div>
          <p>Если бы все вспомнили по 7 слов, общая сумма осталась бы равной 35.</p></>
      },
      {
        en: ["Seven participants completed a task in 17, 9, 12, 15, 8, 14 and 10 minutes.", "Find the median completion time."],
        ru: ["Семь участников выполнили задание за 17, 9, 12, 15, 8, 14 и 10 минут.", "Найди медианное время выполнения."],
        solution: <><p>Записываем результаты по возрастанию: 8, 9, 10, <strong>12</strong>, 14, 15, 17.</p>
          <p>При семи наблюдениях центральная позиция четвёртая. По обе стороны от 12 остаётся по три результата. Медиана (median) — <strong>12 минут</strong>.</p></>
      },
      {
        en: ["Reaction times in six trials were 420, 380, 460, 360, 400 and 440 ms.", "Find the median. Does it coincide with an observed time?"],
        ru: ["В шести попытках время реакции составило 420, 380, 460, 360, 400 и 440 мс.", "Найди медиану. Совпадает ли она с одним из измерений?"],
        solution: <><p>Упорядочим времена: 360, 380, <strong>400, 420</strong>, 440, 460. При чётном числе наблюдений середина лежит между третьей и четвёртой позициями.</p>
          <div className="topic-equation">Md = <Fraction numerator={<mrow><mn>400</mn><mo>+</mo><mn>420</mn></mrow>} denominator={2}/> = <strong>410 мс</strong>.</div>
          <p>В списке нет попытки длительностью 410 мс. Это середина между двумя центральными измерениями.</p></>
      },
      {
        en: ["Eight students reported 2, 3, 2, 5, 4, 3, 2 and 3 study breaks.", "Find every mode and give its frequency."],
        ru: ["Восемь студентов сделали 2, 3, 2, 5, 4, 3, 2 и 3 перерыва за время занятий.", "Найди все моды и укажи частоту каждой."],
        solution: <><p>Двойка встретилась трижды, тройка тоже трижды. Четвёрка и пятёрка — по одному разу. Проверка числа ответов: 3 + 3 + 1 + 1 = 8.</p>
          <p>Наибольшая частота (frequency) равна 3. Её делят два значения, поэтому моды (modes) — <strong>2 и 3 перерыва</strong>, каждое с частотой 3.</p></>
      },
      {
        en: ["The numbers of errors in five trials were 2, 4, 4, 5 and 10.", "Calculate the mean, median and mode. Why is the mean the largest of the three?"],
        ru: ["В пяти попытках зарегистрировали 2, 4, 4, 5 и 10 ошибок.", "Вычисли среднее, медиану и моду. Почему среднее оказалось самым большим из трёх показателей?"],
        solution: <><p>Сумма равна 25. Среднее — <Fraction numerator={25} denominator={5}/> = <strong>5 ошибок</strong>. Центральное, третье значение — 4. Самое частое значение тоже 4, оно встретилось дважды.</p>
          <p><strong>Медиана и мода равны 4 ошибкам.</strong> Если отсчитывать от 4, результат 2 лежит на две ошибки ниже, а результаты 5 и 10 — на одну и шесть выше. Поэтому точка равновесия всей выборки смещена вправо от 4.</p></>
      },
      {
        en: ["Seven ratings of tension were moderate, low, high, low, moderate, low and high.", "Identify the median category and the modal category."],
        ru: ["Семь оценок напряжения: среднее, низкое, высокое, низкое, среднее, низкое и высокое.", "Найди медианную и модальную категории."],
        solution: <><p>Шкала порядковая (ordinal scale): низкое напряжение предшествует среднему, затем идёт высокое. После сортировки первые три позиции занимает «низкое», позиции 4–5 — «среднее», позиции 6–7 — «высокое».</p>
          <p>На центральной, четвёртой позиции стоит <strong>среднее напряжение</strong>. Это медианная категория. Чаще всего встречается <strong>низкое напряжение</strong> — это мода.</p></>
      }
    ]
  },
  {
    id: "interpretation", title: "Выбор показателя и восстановление данных", exercises: [
      {
        en: ["For a memory task, 6 people preferred pictures, 9 preferred words and 5 preferred sounds.", "Choose a measure of central tendency and report the proportion choosing that category."],
        ru: ["Для задания на память 6 человек предпочли картинки, 9 — слова и 5 — звуки.", "Выбери меру центральной тенденции и укажи долю выбравших эту категорию."],
        solution: <><p>Тип материала — номинальная переменная (nominal variable). Среди типов нет естественного порядка, зато можно сравнить частоты. Больше всего голосов у слов — 9, поэтому <strong>мода — слова</strong>.</p>
          <p>Всего ответили 6 + 9 + 5 = 20 человек. Доля выбравших слова равна <Fraction numerator={9} denominator={20}/> × 100 % = <strong>45 %</strong>. Это самая популярная категория, хотя её выбрали меньше половины участников.</p></>
      },
      {
        en: ["Scores of 1, 2, 4 and 7 points occurred 2, 3, 4 and 1 times, respectively.", "Find the mean, median and mode using the frequencies."],
        ru: ["Значения 1, 2, 4 и 7 баллов встретились соответственно 2, 3, 4 и 1 раз.", "Найди среднее, медиану и моду с учётом частот."],
        solution: <><p>Всего 10 наблюдений. Каждое значение умножаем на его частоту: сумма баллов равна 1 × 2 + 2 × 3 + 4 × 4 + 7 × 1 = 31. <strong>Среднее — 3,1 балла</strong>.</p>
          <p>Единицы занимают позиции 1–2, двойки — 3–5, четвёрки — 6–9, семёрка — 10. Центральные позиции 5 и 6 заняты двойкой и четвёркой.</p>
          <div className="topic-equation">Md = <Fraction numerator={<mrow><mn>2</mn><mo>+</mo><mn>4</mn></mrow>} denominator={2}/> = <strong>3 балла</strong>.</div>
          <p>Чаще всего, четыре раза, встретилось значение <strong>4 балла</strong>. Это мода.</p></>
      },
      {
        en: ["Five waiting times were 3, 4, 5, 6 and 7 minutes. The last entry was corrected from 7 to 27.", "How much do the mean and median change?"],
        ru: ["Пять измерений времени ожидания: 3, 4, 5, 6 и 7 минут. Последнюю запись исправили с 7 на 27.", "На сколько изменятся среднее и медиана?"],
        solution: <><p>До исправления сумма равна 25, а среднее — 5 минут. После исправления сумма увеличилась на 20 минут, а размер выборки по-прежнему равен 5.</p>
          <p>Среднее возрастает на <Fraction numerator={20} denominator={5}/> = <strong>4 минуты</strong> и становится равным 9. Срединная позиция в обоих упорядоченных рядах занята пятёркой: медиана остаётся <strong>5 минут</strong>, её изменение равно нулю.</p></>
      },
      {
        en: ["Six participants in group A recalled a mean of 12 words. Four participants in group B recalled a mean of 17 words.", "Find the mean for all ten participants together."],
        ru: ["В группе A шесть участников в среднем вспомнили по 12 слов. В группе B четыре участника в среднем вспомнили по 17 слов.", "Найди среднее для всех десяти участников вместе."],
        solution: <><p>Восстанавливаем суммы: группа A дала 6 × 12 = 72 слова, группа B — 4 × 17 = 68 слов. Теперь у нас есть и общий результат, и общее число участников.</p>
          <div className="topic-equation">x̄ = <Fraction numerator={140} denominator={10}/> = <strong>14 слов</strong>.</div>
          <p>Численность групп разная, поэтому в общем среднем группа из шести человек получает больший вес.</p></>
      },
      {
        en: ["The mean score for six participants is exactly 15 points. Five scores are 8, 12, 14, 18 and 20.", "Recover the missing sixth score."],
        ru: ["Средний балл шести участников равен ровно 15. Пять известных баллов: 8, 12, 14, 18 и 20.", "Восстанови шестой результат."],
        solution: <><p>Если бы все шестеро получили по 15 баллов, сумма была бы такой же, как в реальной выборке: 6 × 15 = 90.</p>
          <p>Известные результаты в сумме дают 72 балла. Остаток 90 − 72 = <strong>18 баллов</strong> приходится на шестого участника. Проверка: 72 + 18 = 90.</p></>
      },
      {
        en: ["A scale recorded 4, 6, 8, 10 and 12 points. A calibration correction adds 2 points to every score.", "Find the mean before and after the correction. What happens to the deviations from the mean?"],
        ru: ["Шкала дала 4, 6, 8, 10 и 12 баллов. Калибровочная поправка прибавляет 2 балла к каждому результату.", "Найди среднее до и после поправки. Что произойдёт с отклонениями от среднего?"],
        solution: <><p>Исходная сумма 40 даёт среднее <strong>8 баллов</strong>. Пять поправок по 2 увеличивают сумму до 50, так что новое среднее равно <strong>10 баллам</strong>.</p>
          <p>Первое отклонение было 4 − 8 = −4, а стало 6 − 10 = −4. То же происходит в каждой позиции. Весь ряд и его центр сдвинулись вместе, поэтому отклонения остались прежними: −4, −2, 0, 2, 4.</p></>
      }
    ]
  },
  {
    id: "quartiles", title: "Квартили, размах и ящик с усами", exercises: [
      {
        en: ["Five sessions lasted 14, 9, 21, 16 and 12 minutes.", "Give the range as a size and as an ordered pair of endpoints."],
        ru: ["Пять занятий длились 14, 9, 21, 16 и 12 минут.", "Запиши размах как величину и укажи упорядоченную пару его границ."],
        solution: <><p>Минимум — 9 минут, максимум — 21 минута. Границы показывают, откуда и докуда простираются результаты.</p>
          <p>Упорядоченная пара — <strong>(9; 21) минут</strong>. Ширина этого промежутка, то есть размах (range), равна 21 − 9 = <strong>12 минут</strong>.</p></>
      },
      {
        en: ["The ordered scores are 5, 7, 8, 10, 12, 13 and 17. Use the percentile position r = (n + 1)p.", "Find Q₁, the median, Q₃ and the interquartile range."],
        ru: ["Баллы по возрастанию: 5, 7, 8, 10, 12, 13 и 17. Используй позицию процентиля r = (n + 1)p.", "Найди Q₁, медиану, Q₃ и межквартильный размах."],
        solution: <><p>Здесь n + 1 = 8. Умножаем 8 на 0,25, 0,50 и 0,75. Получаем позиции 2, 4 и 6. Позиция указывает, какой по счёту балл взять.</p>
          <p>На этих местах стоят <strong>Q₁ = 7, Md = 10 и Q₃ = 13 баллов</strong>. Межквартильный размах (IQR) равен 13 − 7 = <strong>6 баллов</strong>.</p></>
      },
      {
        en: ["The ordered scores are 2, 4, 5, 8, 10, 12, 16 and 20. Use r = (n + 1)p and linear interpolation.", "Calculate both quartiles and the IQR."],
        ru: ["Упорядоченные баллы: 2, 4, 5, 8, 10, 12, 16 и 20. Используй r = (n + 1)p и линейную интерполяцию.", "Вычисли нижний и верхний квартили и IQR."],
        solution: <><p>Нижняя позиция равна 9 × 0,25 = 2,25. Начинаем со второго балла (4) и проходим четверть пути до третьего (5): <strong>Q₁ = 4 + 0,25 × (5 − 4) = 4,25</strong>.</p>
          <p>Верхняя позиция равна 9 × 0,75 = 6,75. Начинаем с шестого балла (12) и проходим три четверти пути до седьмого (16): <strong>Q₃ = 12 + 0,75 × 4 = 15</strong>.</p>
          <p>Вычитаем нижний квартиль из верхнего: IQR = 15 − 4,25 = <strong>10,75 балла</strong>.</p></>
      },
      {
        en: ["Seven students took 2, 3, 4, 5, 8, 9 and 10 minutes to finish. Replace the maximum with 40 minutes. Use r = (n + 1)p.", "Compare the range and IQR before and after this change."],
        ru: ["Семь студентов справились за 2, 3, 4, 5, 8, 9 и 10 минут. Замени максимум на 40 минут. Для квартилей используй r = (n + 1)p.", "Сравни размах и IQR до и после замены."],
        solution: <><p>Минимум остался равен 2. Размах сначала равнялся 10 − 2 = <strong>8 минут</strong>, после замены он равен 40 − 2 = <strong>38 минут</strong>.</p>
          <p>Квартили стоят на второй и шестой позициях. Там остались 3 и 9 минут, поэтому <strong>IQR в обоих случаях равен 6 минутам</strong>. Изменилась только седьмая позиция.</p></>
      },
      {
        en: ["This boxplot shows a sample of questionnaire scores. The whiskers reach the minimum and maximum.", "Read the median, IQR and range. Which half of the box is wider?"],
        ru: ["На диаграмме показаны баллы опросника. Концы усов соответствуют минимуму и максимуму.", "Определи медиану, IQR и размах. Какая половина ящика шире?"],
        illustration: <Boxplot/>,
        solution: <><p>Линия внутри ящика стоит на <strong>9 баллах</strong> — это медиана. Границы ящика равны 7 и 13, поэтому IQR = 13 − 7 = <strong>6 баллов</strong>. По концам усов получаем размах 18 − 4 = <strong>14 баллов</strong>.</p>
          <p>От Q₁ до медианы расстояние 9 − 7 = 2 балла, а от медианы до Q₃ — 13 − 9 = 4. <strong>Правая половина ящика шире</strong>: между медианой и верхним квартилем больше расстояние по шкале.</p></>
      }
    ]
  },
  {
    id: "sd", title: "Дисперсия, стандартное отклонение и границы", exercises: [
      {
        en: ["A sample has three scores: 3, 5 and 7 points.", "Find the sample variance and the sample standard deviation."],
        ru: ["В выборке три результата: 3, 5 и 7 баллов.", "Найди выборочную дисперсию и выборочное стандартное отклонение."],
        solution: <><p>Среднее равно 5. Отклонения от него: −2, 0 и 2. В сумме они дают ноль, а их квадраты — 4, 0 и 4 — дают 8.</p>
          <p>Для выборочной дисперсии (sample variance) знаменатель равен n − 1 = 2.</p>
          <div className="topic-equation">s² = <Fraction numerator={8} denominator={2}/> = <strong>4 балла²</strong>. Отсюда s = √4 = <strong>2 балла</strong>.</div></>
      },
      {
        en: ["In four sessions a participant made 2, 2, 4 and 8 errors.", "Calculate the sample standard deviation to two decimal places."],
        ru: ["В четырёх сессиях участник допустил 2, 2, 4 и 8 ошибок.", "Вычисли выборочное стандартное отклонение до двух знаков после запятой."],
        solution: <><p>Среднее равно 4 ошибкам. Отклонения — −2, −2, 0 и 4. Каждая из двух двоек — отдельная сессия, поэтому в сумме квадратов дважды учитываем 4.</p>
          <div className="topic-equation">s² = <Fraction numerator={24} denominator={3}/> = 8, поскольку 4 + 4 + 0 + 16 = 24.</div>
          <p>Берём корень из дисперсии: s = √8 ≈ <strong>2,83 ошибки</strong>.</p></>
      },
      {
        en: ["The scores are 2, 4, 6 and 8. First treat them as the entire population, then as a sample from a larger population.", "Calculate the variance in each case and explain the difference."],
        ru: ["Даны баллы 2, 4, 6 и 8. Сначала считай их всей совокупностью, затем — выборкой из более крупной совокупности.", "Найди дисперсию в обоих случаях и объясни разницу."],
        solution: <><p>Среднее равно 5. Отклонения −3, −1, 1 и 3, их квадраты в сумме дают 9 + 1 + 1 + 9 = 20.</p>
          <p>Для описания всей совокупности делим на число её элементов: σ² = <Fraction numerator={20} denominator={4}/> = <strong>5 баллов²</strong>.</p>
          <p>При оценке дисперсии совокупности по выборке используем поправку на вычисление среднего из тех же четырёх баллов: s² = <Fraction numerator={20} denominator={3}/> ≈ <strong>6,67 балла²</strong>.</p></>
      },
      {
        en: ["Mean reaction time is 450 ms and the sample variance is 225 ms².", "What is the standard deviation? Give the interval within one standard deviation of the mean."],
        ru: ["Среднее время реакции равно 450 мс, выборочная дисперсия — 225 мс².", "Чему равно стандартное отклонение? Укажи интервал в пределах одного стандартного отклонения от среднего."],
        solution: <><p>Сначала переводим дисперсию в исходные единицы. Стандартное отклонение (standard deviation) равно √225 = <strong>15 мс</strong>.</p>
          <p>Откладываем по 15 мс от 450 в каждую сторону. Нижняя граница 435 мс, верхняя 465 мс. Ответ: <strong>от 435 до 465 мс включительно</strong>.</p></>
      },
      {
        en: ["The reference mean is 40 points and the SD is 6. The observed scores are 45, 48, 49, 50, 52 and 55.", "Which are at least 1.5 SD above the mean? Which are more than 1.5 SD above it?"],
        ru: ["В группе сравнения среднее 40 баллов и SD равно 6. Получены баллы 45, 48, 49, 50, 52 и 55.", "Какие баллы выше среднего хотя бы на 1,5 SD? Какие выше более чем на 1,5 SD?"],
        solution: <><p>Полтора стандартных отклонения — 1,5 × 6 = 9 баллов. Отсчитываем их вверх от 40 и получаем порог <strong>49 баллов</strong>.</p>
          <p>«Хотя бы» (at least) включает границу: x ≥ 49, подходят <strong>49, 50, 52 и 55</strong>. «Более чем» (more than) требует x &gt; 49, поэтому остаются <strong>50, 52 и 55</strong>.</p></>
      },
      {
        en: ["The reference mean is 70 and the SD is 8. Consider the scores 49, 50, 51, 70, 89, 90 and 91.", "Which scores are more than 2.5 SD from the mean in either direction?"],
        ru: ["В группе сравнения среднее равно 70, SD равно 8. Даны результаты 49, 50, 51, 70, 89, 90 и 91.", "Какие результаты находятся дальше чем на 2,5 SD от среднего в любую сторону?"],
        solution: <><p>Ищем расстояние больше 2,5 × 8 = 20 баллов. Слева от среднего порог 70 − 20 = 50, справа — 70 + 20 = 90.</p>
          <p>Нужны баллы ниже 50 или выше 90. Подходят <strong>49 и 91</strong>. У 50 и 90 расстояние ровно 20, поэтому при строгом условии они остаются за пределами ответа.</p></>
      },
      {
        en: ["Group A scored 8, 9, 10, 11, 12. Group B scored 6, 8, 10, 12, 14.", "Compare the means and sample standard deviations. Which group is more variable, and by what factor on the SD scale?"],
        ru: ["Баллы группы A: 8, 9, 10, 11, 12. Баллы группы B: 6, 8, 10, 12, 14.", "Сравни средние и выборочные стандартные отклонения. У какой группы больше разброс и во сколько раз, если измерять его через SD?"],
        solution: <><p>В обеих группах по пять результатов, суммы одинаковы — по 50. <strong>Оба средних равны 10 баллам.</strong></p>
          <p>У группы A отклонения −2, −1, 0, 1, 2. Сумма квадратов равна 10. Выборочная дисперсия равна <Fraction numerator={10} denominator={4}/> = 2,5, а SD ≈ <strong>1,58 балла</strong>.</p>
          <p>У группы B отклонения −4, −2, 0, 2, 4. Сумма квадратов равна 40. Дисперсия равна <Fraction numerator={40} denominator={4}/> = 10, а SD ≈ <strong>3,16 балла</strong>.</p>
          <p>Каждое отклонение в группе B вдвое больше по модулю. Поэтому её дисперсия в четыре раза больше, а <strong>стандартное отклонение — в два раза больше</strong>.</p></>
      }
    ]
  }
];
