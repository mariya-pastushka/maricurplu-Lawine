import {Icon} from "../../../components/Icons";
import {Table} from "./Examples";
import {Formula, Fraction, Ratio} from "./Math";
import SpreadExample from "./VariabilityExamples";
import "./topic.css";

const chapters = [
  ["quartiles", "Минимум, максимум и квартили"],
  ["range", "Размах и межквартильный размах"],
  ["boxplots", "Диаграммы размаха"],
  ["variance", "Дисперсия и стандартное отклонение"],
  ["estimates", "Оценки параметров совокупности"],
  ["locations", "Положение и интервалы на шкале"]
];

function Part({index, children}) {
  const [id, title] = chapters[index];
  return <section className="topic-part" id={id} aria-labelledby={id + "-title"}>
    <h2 id={id + "-title"}>{title}</h2>
    {children}
  </section>;
}

function Deviations({values, mean}) {
  const rows = values.map(value => {
    const deviation = value - mean;
    return [value, deviation > 0 ? "+" + deviation : String(deviation).replace("-", "−"), deviation ** 2];
  });
  return <Table
    headers={["Значение xᵢ", "Отклонение xᵢ − x̄", "Квадрат отклонения"]}
    rows={rows}
    total={["Сумма", 0, rows.reduce((sum, row) => sum + row[2], 0)]}
  />;
}

function SquaredDeviations() {
  return <mrow>
    <mo>Σ</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mi>x̄</mi><mo>)</mo></mrow><mn>2</mn></msup>
  </mrow>;
}

function DegreesOfFreedom() {
  return <mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow>;
}

export default function Variability() {
  return <main id="main" className="topic-page">
    <div className="topic-hero">
      <a className="back" href="../"><Icon name="prev" size={17}/> Topic 2 · Меры центральной тенденции</a>
      <div className="topic-hero-grid">
        <div>
          <p className="topic-kicker">
            <span lang="en">Topic 2</span><span aria-hidden="true">·</span>
            <a className="topic-source" href="../">Часть 1</a><span aria-hidden="true">·</span>
            <span aria-current="page">Часть 2</span>
          </p>
          <h1>Меры разброса и положение в распределении</h1>
          <p className="topic-lead">Две выборки могут иметь одинаковую медиану, хотя результаты в одной из них лежат гораздо дальше друг от друга. Разберём, как измерить этот разброс и как описать положение отдельного результата.</p>
        </div>
        <div className="topic-symbols" aria-hidden="true"><span>Q₁</span><span>Q₃</span><span>s</span></div>
      </div>
    </div>

    <div className="topic-layout">
      <aside className="topic-sidebar">
        <nav aria-label="В этой лекции">
          <h2>В этой лекции</h2>
          <ul>{chapters.map(([id, title]) => <li key={id}><a href={"#" + id}>{title}</a></li>)}</ul>
        </nav>
      </aside>

      <div className="topic-article">
        <Part index={0}>
          <p>В первой части мы нашли центр распределения. Теперь отсортируем наблюдения и отметим точки, по которым можно увидеть, где данные начинаются, где заканчиваются и где лежит их середина.</p>
          <dl className="topic-measures">
            <div><dt>Минимум (minimum) и максимум (maximum)</dt><dd>Самое маленькое и самое большое наблюдаемые значения.</dd></div>
            <div><dt>Нижний квартиль (lower quartile, Q₁)</dt><dd>25-й процентиль (25th percentile), граница примерно на четверти пути по упорядоченному ряду.</dd></div>
            <div><dt>Медиана (median, Q₂)</dt><dd>50-й процентиль (50th percentile), середина упорядоченного ряда.</dd></div>
            <div><dt>Верхний квартиль (upper quartile, Q₃)</dt><dd>75-й процентиль (75th percentile), граница примерно на трёх четвертях пути по ряду. При повторах точная доля наблюдений на границе или ниже неё может отличаться от 75 %.</dd></div>
          </dl>
          <p>Чтобы воспроизвести процентили из итоговых таблиц конспекта, используем позицию <strong>r = (n + 1) × p</strong>, где <var>n</var> — число наблюдений без пропусков, а <var>p</var> — доля: 0,25, 0,50 или 0,75. При целой позиции берём значение на ней. При дробной — берём подходящую долю расстояния между соседними значениями. Это <strong>линейная интерполяция (linear interpolation)</strong>. Для выборочных процентилей есть несколько способов выбрать позицию, поэтому важно знать, какой способ использован в задании. <a className="topic-source" href="https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html">Справка по методам расчёта</a></p>
          <SpreadExample name="landmarks">
            <p><strong>Число наблюдений.</strong> В выводе SPSS указано 15 корректных значений (valid) и 25 пропусков (missing). В частоты и расчёт процентилей входят 15 измерений. Пропущенное значение не занимает позицию в ряду.</p>
            <div className="topic-equation">2, 3, 3, <mark>3</mark>, 4, 4, 4, <mark>5</mark>, 6, 6, 7, <mark>8</mark>, 10, 10, 11</div>
            <ol>
              <li><strong>Минимум 2 нг/дл, максимум 11 нг/дл.</strong> Это крайние точки на графике и первая и последняя строки таблицы частот.</li>
              <li><strong>Q₁ = 3 нг/дл.</strong> Позиция 16 × 0,25 = 4. Первое значение — 2, а следующие три позиции заняты тройками. На четвёртой позиции стоит 3.</li>
              <li><strong>Q₂ = 5 нг/дл.</strong> Позиция 16 × 0,50 = 8. После семи наблюдений со значением не больше 4 идёт пятёрка.</li>
              <li><strong>Q₃ = 8 нг/дл.</strong> Позиция 16 × 0,75 = 12. До 7 включительно набирается 11 наблюдений, поэтому двенадцатым идёт 8.</li>
            </ol>
          </SpreadExample>
        </Part>

        <Part index={1}>
          <p><strong>Размах (range)</strong> измеряет ширину от минимума до максимума. <strong>Межквартильный размах (interquartile range, IQR)</strong> измеряет ширину промежутка между Q₁ и Q₃, где лежит центральная часть данных — примерно половина наблюдений.</p>
          <div className="topic-equation">Размах = максимум − минимум</div>
          <div className="topic-equation">IQR = Q₃ − Q₁</div>
          <p>В конспекте просят две записи. Одно число показывает <strong>ширину (size)</strong>, а упорядоченная пара (ordered pair) показывает <strong>границы</strong>. Например, в первой выборке размах равен 9 нг/дл, его границы — (2; 11) нг/дл. IQR равен 5 нг/дл, его границы — (3; 8) нг/дл.</p>
          <SpreadExample name="range">
            <p><strong>Размах.</strong> Самое маленькое значение — 3, самое большое — 11.</p>
            <div className="topic-equation">11 − 3 = <strong>8 нг/дл</strong> · границы <strong>(3; 11) нг/дл</strong></div>
            <p><strong>Межквартильный размах.</strong> Из итоговой таблицы берём Q₁ = 4 и Q₃ = 7,75. Медиана здесь тоже 5, но для IQR нужны именно крайние квартили.</p>
            <div className="topic-equation">7,75 − 4 = <strong>3,75 нг/дл</strong> · границы <strong>(4; 7,75) нг/дл</strong></div>
            <p><strong>Откуда взялось 7,75?</strong> До 6 включительно накопилось 29 наблюдений. На 30-й позиции стоит 7, на 31-й — 8. Позиция верхнего квартиля равна 41 × 0,75 = 30,75. От 7 к 8 проходим три четверти расстояния: 7 + 0,75 × (8 − 7) = 7,75. Так процентиль может оказаться между реально измеренными значениями.</p>
            <p>Для Q₁ позиция 41 × 0,25 = 10,25. На 10-й и 11-й позициях стоят четвёрки, поэтому интерполяция даёт 4. Для медианы позиция 20,5: оба соседних значения равны 5. В столбце накопленных процентов строка 7 показывает, что ровно 75 % наблюдений имеют значение 7 или меньше. Это ответ на вопрос о доле наблюдений до заданного значения, а 7,75 — оценка процентиля по выбранному правилу.</p>
          </SpreadExample>
          <SpreadExample name="sleep">
            <p>В обоих отсортированных рядах <var>n</var> = 7. Позиции Q₁ и Q₃ равны 8 × 0,25 = 2 и 8 × 0,75 = 6. На них стоят 4 и 12 минут, поэтому <strong>IQR в обоих наборах равен 8 минутам</strong>, границы (4; 12).</p>
            <div className="topic-equation">A: 14 − 2 = <strong>12 минут</strong> · (2; 14)</div>
            <div className="topic-equation">B: 30 − 2 = <strong>28 минут</strong> · (2; 30)</div>
            <p>Одно высокое значение увеличило размах на 16 минут. Средняя часть ряда осталась прежней. Если вопрос про разброс обычных для этой группы результатов, IQR здесь информативнее, чем размах.</p>
          </SpreadExample>
        </Part>

        <Part index={2}>
          <p>На <strong>диаграмме размаха (boxplot)</strong> нижняя и верхняя границы ящика показывают квартильные границы. Линия внутри ящика показывает медиану, высота ящика — ширину центральной части распределения. Линии за пределами ящика называются <strong>усами (whiskers)</strong>.</p>
          <SpreadExample name="boxes">
            <ol>
              <li><strong>Медианы совпадают:</strong> в обеих выборках линия проходит через 5 нг/дл.</li>
              <li><strong>Усы на рисунке:</strong> в первом примере от 2 до 11, во втором от 3 до 11. Нижний ус первой выборки уходит дальше.</li>
              <li><strong>Ящики на рисунке:</strong> у первого границы около 3,5 и 7,5, у второго — 4 и 7,5 нг/дл. Центральная часть второй выборки немного уже.</li>
            </ol>
            <p>На слайде границы ящика и процентили в таблицах отличаются. Границы рисунка воспроизводятся как медианы нижней и верхней половин ряда. В первом примере медиану 5 включаем в обе половины: получаются <span className="topic-inline-math"><Fraction numerator={<mrow><mn>3</mn><mo>+</mo><mn>4</mn></mrow>} denominator={2}/> = 3,5</span> и <span className="topic-inline-math"><Fraction numerator={<mrow><mn>7</mn><mo>+</mo><mn>8</mn></mrow>} denominator={2}/> = 7,5</span>.</p>
            <p>Во втором примере в нижней половине середина между 10-й и 11-й позициями, где стоят две четвёрки, а в верхней — между 30-й и 31-й, где стоят 7 и 8. В задаче на численный IQR пользуйся процентилями из таблицы: 5 нг/дл в первом примере и 3,75 нг/дл во втором.</p>
          </SpreadExample>
          <p>В распространённом варианте правила Тьюки (Tukey rule) усы доходят до крайних наблюдений внутри границ Q₁ − 1,5 × IQR и Q₃ + 1,5 × IQR. Значения дальше этих границ показывают отдельными точками как потенциальные выбросы (potential outliers). Поэтому на другом графике концы усов могут отличаться от минимума и максимума всей выборки. <a className="topic-source" href="https://stat.ethz.ch/R-manual/R-devel/library/grDevices/html/boxplot.stats.html">Справка по границам ящика и усам</a></p>
        </Part>

        <Part index={3}>
          <p>Размах и IQR зависят от нескольких точек ряда. <strong>Выборочная дисперсия (sample variance)</strong> использует все наблюдения. Сначала из каждого значения вычитаем среднее. Положительное отклонение (deviation) означает, что результат выше среднего, отрицательное — что ниже.</p>
          <p>Сумма отклонений от среднего равна нулю, поэтому для измерения разброса используем квадраты. Более далёкие наблюдения дают больший вклад. Сумму квадратов делим на <var>n</var> − 1. Квадратный корень из дисперсии — <strong>выборочное стандартное отклонение (sample standard deviation, SD)</strong>.</p>
          <div className="topic-equation">
            x̄ = <Fraction numerator={<mrow><mo>Σ</mo><msub><mi>x</mi><mi>i</mi></msub></mrow>} denominator={<mi>n</mi>}/>
          </div>
          <div className="topic-equation">
            s² = <Fraction numerator={<SquaredDeviations/>} denominator={<DegreesOfFreedom/>}/>
          </div>
          <div className="topic-equation">
            s = <Formula><msqrt><Ratio numerator={<SquaredDeviations/>} denominator={<DegreesOfFreedom/>}/></msqrt></Formula>
          </div>
          <p>Если известен SD, дисперсию можно восстановить, возведя его в квадрат: <strong>s² = (SD)²</strong>. Σ (сигма) означает «сложить по всем наблюдениям». Если результат измеряется в баллах, дисперсия получается в баллах², а SD — в баллах.</p>
          <p>Стандартное отклонение можно воспринимать как масштаб типичного удаления от среднего. Среднее абсолютное отклонение (mean absolute deviation) — отдельная мера: в ней усредняют модули, поэтому численно она обычно отличается от SD.</p>
          <SpreadExample name="variance">
            <p>Сумма шести значений равна 66, среднее — <Fraction numerator={66} denominator={6}/> = 11. В каждой строке вычитаем 11. Например, для 17 отклонение равно +6 и его квадрат — 36. Для 7 отклонение равно −4, а квадрат — 16.</p>
            <Deviations values={[17, 14, 11, 9, 8, 7]} mean={11}/>
            <p>Сумма отклонений равна нулю, сумма квадратов — 74. В знаменателе 6 − 1 = 5.</p>
            <div className="topic-equation">s² = <Fraction numerator={74} denominator={5}/> = <strong>14,8 балла²</strong></div>
            <div className="topic-equation">s = <Formula><msqrt><mn>14,8</mn></msqrt></Formula> ≈ <strong>3,85 балла</strong></div>
            <p>Для сравнения, среднее абсолютное отклонение здесь равно <Fraction numerator={18} denominator={6}/> = 3 балла. Значение SD больше, поскольку квадраты сильнее учитывают большие отклонения.</p>
          </SpreadExample>
          <SpreadExample name="deviation">
            <p>Сумма пяти значений равна 30, среднее — <Fraction numerator={30} denominator={5}/> = 6. Обе четвёрки считаем отдельно.</p>
            <Deviations values={[2, 4, 4, 11, 9]} mean={6}/>
            <p>Сумма квадратов равна 58, а в знаменателе 5 − 1 = 4.</p>
            <div className="topic-equation">s² = <Fraction numerator={58} denominator={4}/> = <strong>14,5 балла²</strong></div>
            <div className="topic-equation">s = <Formula><msqrt><mn>14,5</mn></msqrt></Formula> ≈ <strong>3,81 балла</strong></div>
          </SpreadExample>
        </Part>

        <Part index={4}>
          <p><strong>Параметр генеральной совокупности (population parameter)</strong> — характеристика всей совокупности, например её среднее μ или дисперсия σ². <strong>Выборочная статистика (sample statistic)</strong> вычисляется по имеющимся наблюдениям. Когда с её помощью оценивают параметр, правило расчёта называют <strong>оценивателем (estimator)</strong>, а конкретное полученное число — <strong>оценкой (estimate)</strong>.</p>
          <p><strong>Несмещённый оцениватель (unbiased estimator)</strong> при многократном повторении выборки даёт оценки, которые в среднем совпадают с параметром. Одна выборка всё равно может дать результат выше или ниже него.</p>
          <p>При независимых наблюдениях из одной совокупности выборочное среднее x̄ несмещённо оценивает μ, а дисперсия s² с делением на <var>n</var> − 1 — σ². Причина поправки в том, что среднее подбирается по этой же выборке и отклонения от него связаны условием нулевой суммы. После расчёта <var>n</var> − 1 отклонений последнее уже известно. Поэтому здесь <var>n</var> − 1 <strong>степеней свободы (degrees of freedom)</strong>. Квадратный корень из несмещённой оценки дисперсии в общем случае сам по себе не является несмещённой оценкой стандартного отклонения.</p>
          <p>Если известны все значения совокупности и вычисляется её дисперсия (population variance), квадраты отклонений от μ делят на число значений <var>N</var>. В примерах 3 и 4 мы оценивали разброс по выборке и поэтому делили на <var>n</var> − 1.</p>
        </Part>

        <Part index={5}>
          <p>Стандартное отклонение можно использовать как шаг на числовой оси. <strong>Положение (location)</strong> — одна отметка: от среднего идём на нужное число шагов вправо (above) или влево (below). <strong>Область (region)</strong> задаёт целый интервал значений или всё, что лежит по одну или две стороны от порога.</p>
          <SpreadExample name="locations">
            <p>Берём среднее 5,73 нг/дл и стандартное отклонение 2,89 нг/дл из слайда. Здесь оба числа уже округлены.</p>
            <div className="topic-equation">На 1 SD выше: 5,73 + 2,89 = <strong>8,62 нг/дл</strong></div>
            <div className="topic-equation">На 1 SD ниже: 5,73 − 2,89 = <strong>2,84 нг/дл</strong></div>
            <p>8,62 лежит между 8 и 9, а 2,84 — между 2 и 3. На точечном графике (dot plot) в этих местах нет наблюдений, но отметки на оси остаются там, где показал расчёт.</p>
          </SpreadExample>
          <SpreadExample name="regions">
            <p><strong>В пределах одного SD (within one standard deviation).</strong> Берём обе отметки из предыдущего примера и включаем границы: от 2,84 до 8,62 нг/дл. В исходной выборке сюда попадают <strong>3, 3, 3, 4, 4, 4, 5, 6, 6, 7 и 8</strong> — 11 наблюдений из 15.</p>
            <p><strong>Более чем на 0,5 SD выше (more than 0.5 standard deviations above).</strong> Находим правую границу.</p>
            <div className="topic-equation">5,73 + 0,5 × 2,89 = 7,175 нг/дл</div>
            <p>Ищем строго больше 7,175. Это <strong>8, 10, 10 и 11</strong> — 4 наблюдения. Значение 7 находится левее порога. Выбирай наблюдения по порогу до округления ответа: рядом с границей округление может изменить результат.</p>
          </SpreadExample>
          <SpreadExample name="attention">
            <p>Среднее — 50 баллов, один шаг SD — 8 баллов. Для первых двух фраз ищем конкретную отметку. Для остальных сначала находим границу, потом проверяем, какие баллы её проходят.</p>
            <ol>
              <li><strong>На 2 SD выше:</strong> 50 + 2 × 8 = <strong>66 баллов</strong>.</li>
              <li><strong>На 0,5 SD ниже:</strong> 50 − 0,5 × 8 = <strong>46 баллов</strong>. Такой отметки может не быть среди наблюдений.</li>
              <li><strong>В пределах 1 SD (within):</strong> от 42 до 58 включительно. Подходят <strong>42, 50 и 58</strong>.</li>
              <li><strong>Более чем на 2 SD ниже (more than):</strong> x &lt; 50 − 2 × 8 = 34. Подходит <strong>29</strong>, а 34 лежит ровно на границе.</li>
              <li><strong>По меньшей мере на 1,5 SD выше (at least):</strong> x ≥ 50 + 1,5 × 8 = 62. Подходят <strong>62, 66, 70 и 71</strong>. Слова «по меньшей мере» включают сам порог.</li>
              <li><strong>Дальше чем на 2,5 SD от среднего (more than 2.5 SD from):</strong> 2,5 × 8 = 20. Ищем x &lt; 30 или x &gt; 70. Подходят <strong>29 и 71</strong>. В конспекте так помечены выбросы (outliers) для этого правила. Здесь мы проверяем расстояние от среднего, а в диаграммах с правилом Тьюки — расстояние от квартилей в единицах IQR.</li>
            </ol>
          </SpreadExample>
          <p className="topic-takeaway">Если просят описать выборку целиком, выбери меру разброса и укажи единицы. Если просят найти область по среднему и SD, выпиши порог и знак сравнения. Так сразу видно, входят ли наблюдения на границе.</p>
        </Part>
      </div>
    </div>
  </main>;
}
