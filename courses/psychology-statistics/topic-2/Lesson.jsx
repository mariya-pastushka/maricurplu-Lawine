import {Icon} from "../../../components/Icons";
import Example from "./Examples";
import {Fraction} from "./Math";
import "./topic.css";

const contents = [
  ["measures", "Среднее, медиана и мода"],
  ["raw-data", "Считаем по списку"],
  ["frequency", "Считаем по таблице частот"],
  ["median", "Когда медиана полезна"],
  ["mean", "Среднее как точка равновесия"],
  ["summary", "Как выбрать показатель"]
];

function Part({index, children}) {
  const [id, title] = contents[index];
  return <section className="topic-part" id={id} aria-labelledby={id + "-title"}>
    <h2 id={id + "-title"}>{title}</h2>
    {children}
  </section>;
}

export default function TopicTwo() {
  return (
    <main id="main" className="topic-page">
      <div className="topic-hero">
        <a className="back" href="/courses/psychology-statistics/"><Icon name="prev" size={17}/> Статистика в психологии</a>
        <div className="topic-hero-grid">
          <div>
            <p className="topic-kicker">
              <span lang="en">Topic 2</span><span aria-hidden="true">·</span>
              <span aria-current="page">Часть 1</span><span aria-hidden="true">·</span>
              <a className="topic-source" href="./variability/">Часть 2</a>
            </p>
            <h1>Меры центральной тенденции</h1>
            <p className="topic-lead">Что считать типичным результатом, если перед тобой целый список баллов? Разберём, как на один и тот же вопрос отвечают среднее, медиана и мода.</p>
          </div>
          <div className="topic-symbols" aria-hidden="true"><span>x̄</span><span>Md</span><span>Mo</span></div>
        </div>
      </div>

      <div className="topic-layout">
        <aside className="topic-sidebar">
          <nav aria-label="В этой лекции">
            <h2>В этой лекции</h2>
            <ul>{contents.map(([id, title]) => <li key={id}><a href={"#" + id}>{title}</a></li>)}</ul>
          </nav>
          <div className="topic-upcoming">
            <a className="topic-next" href="./variability/">Часть 2 · Меры разброса <Icon name="next" size={16}/></a>
            <h2>Дальше в Topic 2</h2>
            <ul>
              <li>Представление данных (data representation)</li>
              <li>Пики и асимметрия распределения (unimodality, bimodality and skewness)</li>
              <li>Вероятностное мышление (probabilistic reasoning)</li>
            </ul>
          </div>
        </aside>
        <div className="topic-article">
          <Part index={0}>
            <p>В исследовании каждый балл или результат измерения — одно <strong>наблюдение (observation)</strong>. Набор результатов участников образует <strong>выборку (sample)</strong>. Всю группу, о которой мы хотим сделать вывод, называют <strong>генеральной совокупностью (population)</strong>. Здесь все расчёты делаем для выборок.</p>
            <p><strong>Распределение (distribution)</strong> показывает, какие значения встречаются и как часто. <strong>Меры центральной тенденции (measures of central tendency)</strong> описывают типичный результат по-разному.</p>
            <dl className="topic-measures">
              <div>
                <dt>Среднее (mean)</dt>
                <dd>
                  <p>Сложи все значения и раздели сумму на их количество. Если в выборке <var>n</var> результатов, то <strong className="topic-inline-math">x̄ = <Fraction numerator={<mrow><mo>Σ</mo><msub><mi>x</mi><mi>i</mi></msub></mrow>} denominator={<mi>n</mi>}/></strong>.</p>
                  <p>Повторяющееся значение входит в сумму столько раз, сколько оно встретилось.</p>
                </dd>
              </div>
              <div>
                <dt>Медиана (median)</dt>
                <dd>
                  <p>Упорядочь значения от меньшего к большему. При нечётном <var>n</var> возьми значение в позиции <Fraction numerator={<mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow>} denominator={2}/>.</p>
                  <p>При чётном <var>n</var> для числовых данных найди среднее двух центральных значений. Например, в ряду 2, 4, 6, 9 медиана равна <span className="topic-inline-math"><Fraction numerator={<mrow><mn>4</mn><mo>+</mo><mn>6</mn></mrow>} denominator={2}/> = 5</span>.</p>
                </dd>
              </div>
              <div><dt>Мода (mode)</dt><dd>Найди значение или категорию с наибольшей <strong>частотой (frequency)</strong>. Если максимальную частоту делят несколько значений, укажи их все.</dd></div>
            </dl>
          </Part>

          <Part index={1}>
            <p>Посмотрим, как три меры описывают одни и те же 15 измерений концентрации тестостерона в слюне.</p>
            <Example name="raw">
              <ol>
                <li><strong>Среднее (mean).</strong> Складываем все 15 измерений. Сумма равна 86 нг/дл. Делим на число участников.
                  <div className="topic-equation">x̄ = <Fraction numerator={86} denominator={15}/> = 5,733… ≈ <strong>5,73 нг/дл</strong></div>
                </li>
                <li><strong>Мода (mode).</strong> Значения 3 и 4 встретились по три раза. У 6 и 10 по два наблюдения, остальные встречаются по одному разу. Моды две — <strong>3 и 4 нг/дл</strong>.</li>
                <li><strong>Медиана (median).</strong> Всего 15 значений, значит, смотрим на позицию <span className="topic-inline-math"><Fraction numerator={<mrow><mn>15</mn><mo>+</mo><mn>1</mn></mrow>} denominator={2}/> = 8</span>. В отсортированном ряду это <strong>5 нг/дл</strong>.
                  <div className="topic-equation">2, 3, 3, 3, 4, 4, 4, <mark>5</mark>, 6, 6, 7, 8, 10, 10, 11</div>
                  До пятёрки семь наблюдений и после неё тоже семь.
                </li>
              </ol>
            </Example>
          </Part>

          <Part index={2}>
            <p>В <strong>таблице частот (frequency table)</strong> одинаковые значения собраны в одну строку. Столбец частоты говорит, сколько раз значение встретилось. <strong>Процент (percentage)</strong> — это частота, делённая на размер выборки и умноженная на 100. <strong>Накопленный процент (cumulative percentage)</strong> показывает долю наблюдений от начала таблицы до текущей строки включительно.</p>
            <Example name="frequency">
              <p><strong>Как читать строку.</strong> Значение 4 встретилось три раза: <span className="topic-inline-math"><Fraction numerator={3} denominator={15}/> × 100 = 20 %</span>.</p>
              <p>До этой строки включительно набирается 1 + 3 + 3 = 7 наблюдений, поэтому накопленный процент равен <span className="topic-inline-math"><Fraction numerator={7} denominator={15}/> × 100 ≈ 46,7 %</span>. Считай накопленный процент по частотам, чтобы округление отдельных строк не накапливало ошибку.</p>
              <p><strong>Медиана.</strong> До 4 нг/дл включительно накопилось семь измерений, а до 5 нг/дл — восемь. Значит, восьмое наблюдение приходится на строку со значением <strong>5 нг/дл</strong>. На столбце процентов это переход от 46,7 % к 53,3 %.</p>
              <p><strong>Мода.</strong> Максимальная частота равна 3, и она стоит в строках значений <strong>3 и 4 нг/дл</strong>.</p>
            </Example>
            <Example name="second">
              <ol>
                <li>
                  <strong>Медиана.</strong> Центральная позиция <span className="topic-inline-math"><Fraction numerator={<mrow><mn>25</mn><mo>+</mo><mn>1</mn></mrow>} denominator={2}/> = 13</span>.
                  <p>Значение 3 занимает позиции 1–2. Восемь четвёрок занимают позиции 3–10. Пять пятёрок занимают позиции 11–15, включая 13-ю. Медиана равна <strong>5 нг/дл</strong>.</p>
                </li>
                <li><strong>Мода.</strong> Самая высокая частота равна 8. Она соответствует значению <strong>4 нг/дл</strong>.</li>
                <li><strong>Среднее.</strong> Умножаем каждое значение на его частоту. Так учитываем все 25 измерений, записав только шесть слагаемых.
                  <div className="topic-equation">3 × 2 + 4 × 8 + 5 × 5 + 6 × 4 + 8 × 2 + 10 × 4 = 143</div>
                  <div className="topic-equation">x̄ = <Fraction numerator={143} denominator={25}/> = <strong>5,72 нг/дл</strong></div>
                </li>
              </ol>
            </Example>
          </Part>

          <Part index={3}>
            <p>Чтобы найти медиану, нужно понимать, что в данных идёт раньше, а что позже. Для количества дней порядок естественный, а для категорий вроде вкусов его приходится проверять.</p>
            <Example name="days">
              <p>Складываем высоты столбиков и получаем 15 наблюдений. Два нуля занимают позиции 1–2. Значения 1 и 2 дня имеют нулевую частоту.</p>
              <p>Две тройки занимают позиции 3–4, три четвёрки — позиции 5–7. Следующий столбик соответствует пяти дням. Это восьмое наблюдение, поэтому <strong>медиана равна 5 дням</strong>.</p>
              <p>Самые высокие столбики стоят на 4 и 6 днях. У каждого частота 3, поэтому здесь две моды — <strong>4 и 6 дней</strong>.</p>
            </Example>
            <Example name="ketchup">
              <p>Тип кетчупа измерен по <strong>номинальной шкале (nominal scale)</strong>. Числа 1–5 служат метками: если поменять коды обычного и органического кетчупа местами, ответы участников останутся теми же. У этих категорий нет естественного порядка, поэтому медиана здесь не определена. Складывать коды для среднего тоже бессмысленно.</p>
              <p><strong>Подходит мода (mode).</strong> Органический кетчуп (organic) выбрали 14 человек из 40, то есть <strong>35 %</strong>. Это самый частый ответ. Здесь можно сказать «самый популярный», поскольку ни один вариант не набрал больше, но 35 % всё ещё меньше половины.</p>
            </Example>
            <Example name="changing">
              <p>На двух точечных графиках (dot plots) из конспекта частоты совпадают. В переключателе выше можно проверить две конкретные замены на исходных данных.</p>
              <ul>
                <li><strong>11 → 20.</strong> Поменялось максимальное значение. Восьмая позиция по-прежнему занята пятёркой, поэтому медиана остаётся <strong>5 нг/дл</strong>.</li>
                <li><strong>5 → 9.</strong> Первые семь значений остаются на своих местах. Следующим теперь идёт 6, а девятка оказывается правее. Медиана становится <strong>6 нг/дл</strong>.</li>
              </ul>
            </Example>
          </Part>

          <Part index={4}>
            <p>Представь числовую ось как линейку, а каждое наблюдение как груз одинаковой массы. <strong>Среднее (mean)</strong> — место, где можно подпереть линейку так, чтобы она осталась в равновесии. Отклонения со знаком (signed deviations) от среднего в сумме дают ноль: <strong>Σ(xᵢ − x̄) = 0</strong>. Чем дальше точка от среднего, тем больше её вклад в это равновесие.</p>
            <Example name="balance">
              <p>Для исходных 15 измерений точка равновесия находится между 5 и 6, на отметке <strong className="topic-inline-math"><Fraction numerator={86} denominator={15}/> ≈ 5,73 нг/дл</strong>. В самой выборке такого измерения нет. Среднее может располагаться между измеренными значениями.</p>
              <p>При замене 11 на 20 сумма вырастает на 9, а число наблюдений остаётся тем же.</p>
              <p>Среднее вырастает на <span className="topic-inline-math"><Fraction numerator={9} denominator={15}/> = 0,60 нг/дл</span> и становится <strong className="topic-inline-math"><Fraction numerator={95} denominator={15}/> ≈ 6,33 нг/дл</strong>. Медиана из предыдущего примера остаётся на отметке 5.</p>
              <p>Перед расчётом среднего сортировать значения не нужно. Важно, чтобы числовые расстояния имели смысл: разница между 4 и 6 нг/дл такая же, как между 8 и 10 нг/дл. При неизменном размере выборки замена одного измерения другим меняет точное среднее на величину замены, делённую на размер выборки.</p>
            </Example>
          </Part>

          <Part index={5}>
            <ul className="topic-choice">
              <li><strong>Мода (mode)</strong> — когда нужен самый частый ответ или результат. Подходит и для категорий без порядка.</li>
              <li><strong>Медиана (median)</strong> — когда нужен центр упорядоченного ряда. Она особенно полезна, если есть выраженная асимметрия (skewness) или крайние значения (outliers). Порядковые категории (ordinal categories), например «низкий», «средний», «высокий», можно упорядочить. Если две центральные позиции попали в разные категории, укажи обе границы середины: складывать и делить их коды не нужно.</li>
              <li><strong>Среднее (mean)</strong> — когда сравниваешь числовые измерения на шкале с осмысленными шагами. При сильной асимметрии или двух выраженных группах полезно посмотреть на график распределения: среднее может попадать туда, где наблюдений почти нет.</li>
            </ul>
            <p className="topic-takeaway">Когда пишешь вывод, назови меру, значение и единицы. Например: «Медианная концентрация тестостерона в слюне у 15 участников составила 5 нг/дл».</p>
            <a className="topic-next" href="./variability/">Часть 2 · Меры разброса <Icon name="next" size={16}/></a>
          </Part>
        </div>
      </div>
    </main>
  );
}
