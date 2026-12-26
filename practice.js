const sources=["https://tasks.olimpiada.ru/upload/files/tasks/86/2023/sol-econ-10-11-mun-kamchatka-23-24.pdf","https://tasks.olimpiada.ru/upload/files/tasks/86/2022/sol-econ-9-11-mun-omsk-22-23.pdf","https://tasks.olimpiada.ru/upload/files/tasks/86/2024/tasks-econ-11-mun-novosb-24-25.pdf","https://tasks.olimpiada.ru/upload/files/tasks/86/2023/sol-econ-10-11-mun-nn-23-24.pdf","https://tasks.olimpiada.ru/upload/files/tasks/86/2023/sol-econ-10-11-mun-udmurt-23-24.pdf","https://tasks.olimpiada.ru/upload/files/tasks/86/2024/sol-econ-10-11-mun-udmurt-24-25.pdf"],regions=['Камчатский край','Омская область','','Нижегородская область','Удмуртия','Удмуртия']
const extra=[]
function group(src,no,topic,stem,rows){
for(let [q,a,sol,b,c,d] of rows){
let id=181+extra.length,opts=b?[b,c,d]:[]
if(b)opts.splice((id*7+Math.floor(id/3))%4,0,a)
extra.push({id,q:stem+' '+q,opts,a:b?letters[opts.indexOf(a)]:a,sol:'Ответ — '+a+'. '+sol,topic,src,no,region:regions[src],year:src===1?'2022/23':src===5?'2024/25':'2023/24',type:b?0:2})
}}
group(0,1,'Налоги','Спрос Q = 20 − P, предложение Q = 2P − 4. С каждой продажи продавец перечисляет в бюджет 3.',[
['Какова цена до налога?','8','Из 20 − P = 2P − 4 получаем 3P = 24.','6','10','12'],
['Сколько после налога платит покупатель?','10','20 − P = 2(P − 3) − 4.','7','9','11'],
['Какая часть налога ложится на покупателей?','2/3','Цена выросла с 8 до 10 при ставке 3.','1/3','1/2','1'],
['Чему равны чистые потери общества?','3','Продажи падают с 12 до 10. Площадь треугольника равна 3 × 2 / 2.']])
group(0,2,'Издержки','На конкурентном рынке затраты местной фирмы равны 0,5Q² + 40Q + 5600, зарубежной — 0,4Q² + 60Q + 3000.',[
['Найдите предельные издержки первой фирмы.','Q + 40','Берём производную общих затрат.','0,5Q + 40','Q + 5600','40'],
['При цене 140 сколько выпускает одна зарубежная фирма?','100','Решаем 0,8Q + 60 = 140.','80','120','200'],
['Чему равны средние переменные затраты местной фирмы при Q = 60?','70','0,5 × 60 + 40 = 70.','100','40','60'],
['При цене 140 найдите прибыль местной фирмы, выбравшей оптимальный выпуск в коротком периоде.','-600','Q = 100. Выручка 14 000, затраты 14 600.']])
group(1,3,'Монополия','У монополиста Q = 90 − 0,5P и TC = 200 + 30Q + 0,5Q².',[
['Чему равна предельная выручка?','180 − 4Q','Выручка равна 180Q − 2Q². Её производная даёт MR.','90 − Q','180 − 2Q','30 + Q'],
['Найдите выпуск, максимизирующий прибыль.','30','180 − 4Q = 30 + Q.','20','45','60'],
['Какую цену установит монополист?','120','При Q = 30 цена равна 180 − 2 × 30.','90','150','60'],
['Какова максимальная прибыль?','2050','3600 − 200 − 900 − 450 = 2050.']])
group(1,3,'Монополия','Спрос Q = 90 − 0,5P. Затраты монополиста TC = 200 + 30Q + 0,5Q². Половину выручки он отдаёт как налог.',[
['Какой объём выгодно продать?','20','После налога 90 − 2Q = 30 + Q.','30','15','10'],
['Какой будет цена при оптимальном выпуске?','140','Подставляем оптимальный выпуск 20 в P = 180 − 2Q.','120','100','160'],
['Сколько получит бюджет?','1400','0,5 × 140 × 20 = 1400.','2800','700','400'],
['Сколько прибыли останется фирме?','400','После налога остаётся 1400 выручки. Затраты составляют 1000.']])
group(3,1,'КПВ','За день группа А собирает до 300 бананов или 150 кокосов, группа Б — 200 бананов или 400 кокосов. Производительность постоянна.',[
['Кому выгоднее специализироваться на бананах?','Группе А','Один банан стоит А половину кокоса, а Б — два.','Группе Б','Обеим одинаково','Недостаточно данных'],
['Какова стоимость одного кокоса в бананах для Б?','0,5','200 / 400 = 0,5.','2','1','1,5'],
['Какой набор лежит на изломе общей КПВ?','300 бананов и 400 кокосов','На изломе каждая группа занята благом своего сравнительного преимущества.','200 бананов и 150 кокосов','300 бананов и 250 кокосов','500 бананов и 100 кокосов'],
['Сколько максимум кокосов останется при сборе 350 бананов?','300','Б собирает ещё 50 бананов и теряет 100 кокосов из 400.']])
group(3,2,'Равновесие','На сырном рынке Qd = 2600 − 2P, Qs = 3P − 750. Цена указана за килограмм.',[
['Найдите цену равновесия.','670','3350 = 5P.','650','750','630'],
['Сколько килограммов продаётся в равновесии?','1260','2600 − 2 × 670 = 1260.','1300','1240','1340'],
['Каков результат при фиксированной цене 600?','Дефицит 350','Спрос 1400, предложение 1050.','Избыток 350','Дефицит 150','Избыток 150'],
['При какой цене спрос станет нулевым впервые?','1300','Приравниваем 2600 − 2P к нулю.']])
group(4,1,'Эластичность','На линейном рынке Qs − Qd = 3P − 90. В равновесии продаётся 20 единиц, эластичность спроса равна −3.',[
['Чему равна цена равновесия?','30','В равновесии разность объёмов равна нулю.','20','90','60'],
['Найдите производную спроса по цене.','−2','−3 × 20 / 30 = −2.','−3','−1','2'],
['Как выглядит предложение?','Q = P − 10','Qd = 80 − 2P. Прибавляем к спросу 3P − 90.','Q = P + 10','Q = 2P − 40','Q = 3P − 70'],
['Сколько единиц составит избыток при цене 35?','15','3 × 35 − 90 = 15.']])
group(5,3,'Макроэкономика','В стране 175 млн занятых. Безработица по видам, млн человек — фрикционная 7, структурная 8, циклическая 10. Реальный ВВП 1770, потенциальный 2000.',[
['Сколько миллионов человек в рабочей силе?','200','Складываем занятых и всех безработных.','175','190','185'],
['Найдите естественную безработицу.','7,5%','(7 + 8) / 200 = 0,075.','5%','12,5%','8%'],
['На сколько процентов выпуск ниже потенциального?','11,5%','230 / 2000 = 0,115.','13%','10%','5%'],
['Найдите положительный коэффициент Оукена.','2,3','Циклическая безработица 10 / 200 = 5%. Делим 11,5 на 5.']])
const types=['Один верный ответ','Несколько верных','Краткий ответ','Развёрнутое решение']
const topics=['КПВ и торговля','Спрос и предложение','Налоги','Выбор потребителя','Издержки и производство','Монополия и олигополия','Внешние эффекты','Макроэкономика','Финансы','Игры и риск','Неравенство','Эластичность','Валютный рынок','Экономические исследования']
const levels=['Базовая','Средняя','Высокая']
const archive={"21":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2021-22/reg/econ/tasks-econ-11-reg-21-22.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2021-22/reg/econ/sol-econ-11-reg-21-22.pdf"],"22":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2022-23/reg/econ/tasks-econ-11-reg-22-23.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2022-23/reg/econ/sol-econ-11-reg-22-23.pdf"],"23":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2023-24/reg/econ/tasks-econ-11-reg-23-24.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2023-24/reg/econ/sol-econ-11-reg-23-24.pdf"],"24":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/reg/econ/tasks-econ-11-reg-24-25.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/reg/econ/anskrit-econ-11-reg-24-25.pdf"],"25":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2025-26/reg/econ/tasks-econ-11-reg-25-26.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2025-26/reg/econ/sol-econ-11-reg-25-26.pdf"]}
const rows=`21 11 1 0 Б|Подорожание стройматериалов влияет только на цены новостроек и не затрагивает десятилетние квартиры. Верно?|Покупатели могут переключиться на вторичное жильё, повышая спрос.|Да|Нет
21 13 2 1 А|Может ли эластичность налоговых поступлений по ставке оказаться отрицательной?|Да, если налоговая база сжимается быстрее роста ставки.|Да|Нет
21 21 7 1 А|Номинальный ВВП удвоился, покупательная способность денег снизилась на 40%, население прибавило 1/9. Найдите прирост реального выпуска на жителя.|2 × 0,6 × 9/10 = 1,08.|8%|20%|25%|80%
21 24 12 1 В|Для валюты Qd = 120 − P и Qs = 2P. Какой объём должен продать центробанк, чтобы удержать P на отметке 20?|Спрос равен 100, частное предложение 40.|40|80|60|100
21 25 8 1 Г|Долг в 1000 рублей растёт ежедневно на 4% с капитализацией. Оцените его через 360 дней.|1000 × 1,04³⁶⁰ ≈ 1,355 млрд.|До 20 тысяч|20–100 тысяч|100 тысяч – 1 миллион|Более миллиарда
21 41 7 0 10|Естественная безработица 3%, циклическая 5%, коэффициент Оукена 2. На сколько процентов выпуск ниже потенциального? Введите число без знака %.|Умножаем циклическую составляющую на 2.
21 42 7 2 120|В закрытой модели с линейным потреблением и автономными инвестициями разрыв выпуска можно закрыть ростом закупок на 30 или сокращением паушальных налогов на 40. Найдите разрыв.|MPC = 30/40. Мультипликатор закупок равен 4, разрыв 30 × 4.
21 43 8 2 13200|Двухлетняя облигация стоит 12 200. Годовой купон 10% номинала, ставка дисконтирования 20%. Сколько стоит бумага сразу после первого купона?|Из 12200 = 0,1N/1,2 + 1,1N/1,2² получаем N = 14400. Остался платёж 15840 через год.
22 12 0 0 Б|Страна А выпускает больше X на человеко-час, чем Б. Исключает ли это ввоз X из Б в А?|Для торговли важны сравнительные преимущества.|Да|Нет
22 14 2 1 Б|При обычных спросе и предложении может ли эластичность сборов по положительной ставке налога на единицу превышать единицу?|Сборы равны tQ(t). Объём Q со ставкой не растёт.|Да|Нет
22 15 13 0 Б|В городах с приложением для расчёта времени поездок доля пользователей метро выше. Доказывает ли это причинный эффект приложения?|Возможны отличия транспортной сети или обратная причинность.|Да|Нет
22 22 2 1 А|При убывающем спросе и возрастающем предложении налог на цену продавца поднял цену покупателя на 10%. Какова ставка?|Чистая цена продавца снизилась. Чтобы получить 1,1 исходной цены, её надо увеличить более чем на 10%.|Выше 10%|Ровно 10%|Ниже 10%|Определить нельзя
22 23 7 1 Б|Выпуск сократился сначала на 10%, затем на 30%. Где лежит среднегодовой темп прироста?|√(0,9 × 0,7) − 1 ≈ −20,63%.|От −20% до −10%|От −30% до −20%, не включая −20%|От −10% до −5%|Выше −5%
22 24 5 2 В|При P = 100 − q₁ − q₂ второй производитель выбирает объём после первого. Его AC = 20. На сколько процентов он сократит оптимальный выпуск, если q₁ возрастёт с 40 до 50?|Лучший ответ (80 − q₁)/2 меняется с 20 на 15.|10%|20%|25%|50%
22 42 5 2 0,19|При P = 11 − Q/2 монополист может снизить постоянные средние затраты с 2 до 1. Какую максимальную долю новой прибыли он согласится отдать консультантам? Введите долю или процент со знаком %.|Максимумы прибыли равны 40,5 и 50. Предельная доля 1 − 40,5/50.
22 43 8 2 400|В момент 1 обещание выплатить 100 в момент 2 стоит 80. В момент 2 выплата 240 в момент 3 будет стоить 200. Оцените выплату 600 в момент 3 на момент 1 при единой траектории ставок.|Дважды дисконтируем 600 × (200/240) × (80/100).
23 11 13 0 В|Какая тема связана с премией по экономике 2023 года?|Клаудия Голдин исследовала историю занятости и заработков женщин.|Банковские кризисы|Аукционные механизмы|Положение женщин на рынке труда|Эксперименты в образовании
23 12 5 1 Б|Монополист сталкивается со спросом Q = 100/P² и несёт затраты TC = Q. Какая доля выручки остаётся прибылью в оптимуме?|Прибыль равна 100(P − 1)/P². Оптимум при P = 2.|25%|50%|75%|100%
23 14 10 1 А|Доходы внутри двух равных групп одинаковы, между группами различны. Сравните индексы Джини до налога (G₀), после пропорционального налога (G₁) и после возврата сборов поровну каждому (G₂).|Масштабирование сохраняет Джини, равная прибавка уменьшает его.|G₀ = G₁ > G₂|G₀ > G₁ = G₂|G₀ = G₁ = G₂|G₀ < G₁ < G₂
23 23 2 2 ВГ|У линейного спроса эластичность −1, у линейного предложения 6 в равновесии. Вводится акциз 7 за литр. Отметьте верные последствия.|Покупатель несёт 6/7 ставки. При единичной эластичности выручка до налога была максимальной.|Покупатель доплатит 7|Продавец потеряет 6 на литре по чистой цене|Покупатель доплатит 6|Расходы покупателей сократятся
23 31 7 1 10|Скорость обращения денег постоянна, краткосрочно Y = 2024P. Экономика стартует в долгосрочном равновесии. Денежная масса выросла на 10%. Найдите долгосрочную инфляцию в процентах без знака %.|При неизменном потенциальном выпуске MV = PY означает одинаковый рост M и P.
23 32 8 2 91|Вложено 10 млн. Потоки в конце трёх лет равны −5,5, 2,42 и 5,324 млн. В конце третьего года бизнес дополнительно продают за 133,1 млн. Найдите NPV в миллионах при ставке 10%.|−10 − 5 + 2 + 4 + 100 = 91.
23 33 6 1 80|Для проката Qd = 100 − P, постоянная цена предложения 20. Ущерб пешеходам равен cQ. При каком минимальном c общественно оптимален нулевой прокат?|Даже первая единица невыгодна, когда 20 + c ≥ 100.
23 34 2 2 9|Предложение при НДС 10% имеет вид Qs = 12P − 140, где P включает налог. Спрос Qd = 280 − 9P. Ставку повышают до 20%. На сколько процентов падают продажи? Введите число без знака %.|Новый коэффициент равен 12 × 1,1/1,2 = 11. Цена растёт с 20 до 21, объём падает со 100 до 91.
24 11 13 0 Г|Что исследовали лауреаты экономической премии 2024 года?|Аджемоглу, Джонсон и Робинсон изучали роль институтов в развитии стран.|Рынок труда женщин|Аукционы|Цены активов|Формирование институтов и благосостояние
24 12 1 0 Б|Какое изменение вероятнее всего повысит цену квартир в городе при прочих равных условиях?|Ограничение застройки сдерживает предложение.|Распространение удалённой работы|Ужесточение ограничений этажности|Сворачивание ипотечных льгот|Улучшение сообщения с пригородами
24 13 5 0 В|У работающего монополиста неожиданно выросли постоянные затраты. Что произойдёт в коротком периоде?|Предельные затраты не изменились, поэтому оптимум прежний.|Выпуск вырастет|Цена вырастет|Прибыль упадёт на прирост затрат|Излишек покупателей сократится
24 14 7 1 Б|При прежнем физическом выпуске внутренние цены растут, местная валюта резко дешевеет к доллару. Какой показатель может снизиться?|Курс может упасть сильнее, чем растут внутренние цены.|Номинальный ВВП в местной валюте|Номинальный ВВП в долларах|Реальный ВВП в местной валюте|Реальный ВВП по неизменному ППС
24 22 0 1 Г|В стране, импортирующей сахар, конкурентный рынок и вертикальный спрос. Какой эффект возможен при введении импортной пошлины?|Спрос фиксирован, внутренняя цена не падает, местные производители не сокращают выпуск.|Удешевление сахара|Спад потребления|Спад местного выпуска|Ни один из перечисленных
24 31 10 2 0,3|Пять участников картеля получают по 10% всей отраслевой прибыли. Остальное делят поровну ещё 20 предприятий. Найдите индекс Джини для 25 фирм.|На кривой Лоренца излом (0,8; 0,5). Удвоенная площадь между диагональю и кривой равна 0,3.
24 32 2 1 627|В 2024 уплачено 585 тыс. при ставке 13% до 5 млн. Доход не меняется. В 2025 первые 2,4 млн облагаются по 13%, остаток до 5 млн по 15%. Найдите налог в тысячах.|Доход 4500 тыс. Налог 2400 × 0,13 + 2100 × 0,15.
24 34 7 0 2|Из 14 000 трудоспособных 9600 работают, 400 безработны. Естественная безработица 2%. Найдите циклическую в процентах без знака %.|Рабочая сила 10 000. Из 4% вычитаем 2%.
25 11 13 0 Г|Какому механизму посвящена премия по экономике 2025 года?|Работы Мокира, Агьона и Ховитта объясняют рост через технические изменения.|Регулирование минимальных зарплат|Преодоление бедности|Природа банковских паник|Инновации и долгосрочный рост
25 12 0 2 Б|На КПВ с неубывающими альтернативными затратами лежат (20;60) и (30;40). Точка (10;70) строго ниже границы. В каком интервале гарантированно находится максимум Y при X = 0?|При X = 10 достижимо более 70. До X = 20 средняя потеря Y на единицу X не выше 2, поэтому максимум не выше 100.|40–70|70–100|80–100|90–110
25 13 1 2 В|Покупатели двух групп предъявляют спрос 20 − P и 8 − 4P. Отрицательные объёмы обнуляются. Найдите максимум выручки при общей цене.|При P до 2 выручка не выше 36. Далее максимум P(20 − P) достигается при P = 10.|36|39,2|100|104
25 22 0 2 БГ|Две кондитерские за час могут выпускать X пирожков и Y пирожных по линейным КПВ Y = 9 − 3X и Y = 2 − 0,25X. Отметьте верные утверждения.|Первые 8 пирожков делает вторая, далее каждый стоит 3 пирожных. При X = 3 максимум Y равен 10,25.|Первый пирожок стоит одно пирожное|Реально получить 3 пирожка и 10 пирожных|При 10 пирожках максимум 4 пирожных|Десятый пирожок стоит 3 пирожных
25 31 10 2 4|Внутри каждой из двух групп доходы равны. Бедные составляют 80% жителей. Индекс Джини 0,3. Во сколько раз богатый получает больше бедного?|Нижние 80% получают 0,8 − 0,3 = 0,5 общего дохода. Равные суммы делят группы с отношением численностей 4 к 1.
25 32 11 1 1200|При Q = 200 эластичность линейного спроса равна −3. Каждая дополнительная единица продаж требует снижения цены на 2. Найдите текущую цену.|−3 = −0,5 × P / 200.
25 33 2 1 150|Товар стоил 9000 с НДС 20%. Ставка выросла до 22%. На сколько рублей поднять цену для сохранения выручки без налога?|9000 / 1,20 × 0,02 = 150.
25 34 12 0 493|За монету A дают 17 монет B, а за одну B — 29 монет C. Сколько C должна стоить A, чтобы исключить арбитраж?|Прямой обмен должен соответствовать косвенному. 17 × 29 = 493.`
rows.trim().split(/\r?\n/).forEach((line,i)=>{
let [meta,q,sol,...opts]=line.split('|'),[y,n,t,l,a]=meta.split(' ')
extra.push({id:213+i,archive:archive[y],year:'20'+y+'/'+(+y+1),no:n[0]+'.'+n[1],topic:topics[t],level:levels[l],q,a,sol:'Ответ — '+a+'. '+sol,opts,type:!opts.length?2:a.length>1?1:0})
})
const byTopic=[[1,2,3,14,51,52,55,63,101,102,103,108,131,134],[7,8,12,56,57,58,62,105,106,136,138],[13,61,107,109,141,145],[17,18,19,67,68,69,110,111,112,150],[23,24,25,72,73,74,113,114,115,153],[28,29,30,78,79,80,116,117,118,158,159,160],[31,34,84,85,120,121,161],[36,39,40,86,89,90,95,122,123,124,126,168,169],[41,42,91,125,127,172],[46,47,50,96,97,100,128,129,130,176,180],[35,83,119,164],[6,104],[45,94]]
const stageNames=['Региональный этап','Муниципальный этап','Варианты ECONOM']
function classify(z){
z.stage=stageNames[z.archive?0:z.region?1:2]
if(z.variant&&!z.topic)z.topic=topics[byTopic.findIndex(ids=>ids.includes(z.id))]
if(z.region)z.topic=topics[[2,4,5,5,0,1,11,7][Math.floor((z.id-181)/4)]]
if(!z.level)z.level=levels[z.type===3||[28,78,107,113,117,118,128,130,192,196].includes(z.id)?2:[1,3,7,12,18,24,30,35,36,40,42,45,51,57,74,86,94,123,181,185,190,197,198,201,204,205,208,209,210].includes(z.id)?0:1]
return z}
const pairs=arr=>arr.map(x=>[x,x])
const real=originals()
for(let z of real)if(z.alias&&db.fav.includes(z.alias)){db.fav=[...new Set(db.fav.map(id=>id===z.alias?z.id:id))];save()}
includePapers()
const bank=sets.flatMap((s,i)=>s.map((z,k)=>({...z,type:Math.floor(k/5),variant:i+1,k}))).concat(extra.filter(z=>!z.archive),real).map(classify)
// Re-evaluate saved numeric attempts with the same units as new submissions.
for(const z of bank.filter(z=>z.type===2)){
  const attempt=db.study?.[z.id]
  if(attempt?.s)attempt.ok=z.native?rightValue(z.meta,attempt.s):matchShort(z,attempt.s)
  const run=db.runs[z.variant-1]
  if(run && z.k in run.scores && !run.scores[z.k] && run.draft[z.k] && matchShort(z,run.draft[z.k]))run.scores[z.k]=3
}
let filters={stage:'',topic:'',level:'',year:'',type:'',region:'',variant:'',state:'',text:''},batch=24
const origin=z=>z.archive?'Региональный этап · '+z.year+' · № '+z.no:z.region?z.region+' · '+z.year:'Вариант '+z.variant+' · № '+z.id
function pool(){return bank.filter(z=>['stage','topic','level','year'].every(k=>!filters[k]||z[k]===filters[k])&&(!filters.type||z.type==filters.type)&&(!filters.region||z.region===filters.region)&&(!filters.variant||z.variant==filters.variant)&&(!filters.state||(filters.state==='fav'?db.fav.includes(z.id):filters.state==='new'?!outcome(z)&&!db.study?.[z.id]:outcome(z)?.ok===false))&&[z.id,z.q,z.topic].join(' ').toLowerCase().includes(filters.text.toLowerCase().trim()))}
function choices(name,label,arr){return '<label>'+label+'<select onchange="filterBy(this.name,this.value)" name="'+name+'">'+[['','Все'],...arr].map(([value,s])=>'<option value="'+value+'" '+(filters[name]==value?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'}
function filterBy(k,v){filters[k]=v;batch=24;if(k==='stage'){filters.variant=filters.region=filters.year=''}
if(k==='variant'&&v){filters.stage=stageNames[2];filters.year=''}
if(k==='region'&&v){filters.stage=stageNames[1];filters.year=''}
if(k==='year'&&v)filters.variant=''
if(k==='region'&&v)filters.variant='';if(k==='variant'&&v)filters.region='';if(k==='text')results();else catalog()}
function catalog(){main.innerHTML='<div class="between"><h2>Банк заданий</h2>'+action('Сбросить фильтры','resetFilters()')+'</div><p class="fullLink"><a class="link" href="#years">Полные варианты регионального этапа с таймером →</a></p><div class="filters">'+choices('stage','Источник',pairs(stageNames))+choices('topic','Тема',pairs([...topics].sort((a,b)=>a.localeCompare(b,'ru'))))+choices('level','Сложность',pairs(levels))+choices('type','Тип ответа',types.map((s,i)=>[String(i),s]))+(filters.stage!==stageNames[2]?choices('year','Учебный год',pairs([...new Set(bank.filter(z=>!filters.stage||z.stage===filters.stage).map(z=>z.year).filter(Boolean))].sort().reverse())):'')+(!filters.stage||filters.stage===stageNames[2]?choices('variant','Вариант ECONOM',sets.map((_,i)=>[i+1,'Вариант '+(i+1)])):'')+(!filters.stage||filters.stage===stageNames[1]?choices('region','Регион муниципального этапа',[...new Set(regions.filter(Boolean))].map(s=>[s,s])):'')+choices('state','Результат',[['new','Без попыток'],['wrong','С ошибками'],['fav','Избранное']])+'</div><input id="find" type="search" aria-label="Поиск по заданиям" placeholder="Поиск по условию или номеру" oninput="filterBy(\'text\',this.value)"><p class="hint">Сложность оценена в ECONOM по числу шагов и необходимым знаниям.</p><section id="hits"></section>';$('#find').value=filters.text;results()}
function resetFilters(){Object.keys(filters).forEach(k=>filters[k]='');batch=24;catalog()}
function results(){let list=pool()
for(let z of list.slice(0,8))if(z.native)prepare(z).catch(()=>{})
$('#hits').innerHTML='<div class="between"><p>Найдено '+list.length+' из '+bank.length+' · Без таймера</p>'+(list.length?'<a class="cta" href="#study/'+list[0].id+'">Начать тренировку</a>':'Измените фильтры')+'</div>'+list.slice(0,batch).map(z=>'<a class="hit" href="#study/'+z.id+'"><small>'+origin(z)+'　·　'+types[z.type]+' · '+z.topic+' · '+z.level+(outcome(z)?.ok?'　✓':outcome(z)?.ok===false?'　· Повторить':'')+'</small><div>'+esc(z.q)+'</div></a>').join('')+(batch<list.length?'<br>'+action('Показать ещё','batch+=24;results()'):'')}
function study(id,retry=null,session=null){
let z=bank.find(x=>x.id===id)||real.find(x=>x.alias===id);if(!z)return catalog();id=z.id
let list=pool();if(!list.includes(z))list=bank;let idx=list.indexOf(z),next=list[idx+1],item=session?session.answers[id]:retry==null?db.study?.[id]:null,s=item?.s||session?.draft[id]||''
if(retry!=null||session)next=null
if(z.native)return originalPractice(z,next,retry,session)
main.innerHTML='<article class="study"><div class="between"><a href="#bank">← Банк заданий</a>'+action(db.fav.includes(id)?'★ В избранном':'☆ В избранное','favorite('+id+')')+'</div><small>'+origin(z)+' · '+types[z.type]+' · '+z.topic+' · '+z.level+'</small><h2>'+esc(z.q)+'</h2><form>'+(z.opts.length?z.opts.map((o,i)=>'<label class="choice"><input name="ans" type="'+(z.type===0?'radio':'checkbox')+'" value="'+letters[i]+'" '+(s.includes(letters[i])?'checked':'')+'><span>'+letters[i]+'</span>'+esc(o)+'</label>').join(''):z.type===2?'<input aria-label="Краткий ответ" placeholder="Число, дробь или процент">':'<textarea aria-label="Решение"></textarea>')+'</form><div id="feedback"></div><div class="between"><button class="cta" id="check">'+(z.type===3?'Сверить решение':'Проверить')+'</button><a href="'+(next?'#study/'+next.id:'#bank')+'">'+(next?'Дальше →':'К списку')+'</a></div>'+(z.archive?'<p>Краткая редакция · ВсОШ, 11 класс · № '+z.no+'　<a class="link" target="_blank" rel="noopener" href="'+z.archive[0]+'">Условия ↗</a>　<a class="link" target="_blank" rel="noopener" href="'+z.archive[1]+'">Решения ↗</a></p>':z.region?'<p>Адаптация · Муниципальный этап ВсОШ, задача '+z.no+' · <a class="link" href="'+sources[z.src]+'" target="_blank" rel="noopener">Оригинал и разбор ↗</a></p>':'')+'</article>'
setupRetry(z,retry)
let form=$('form');if(!z.opts.length)form.elements[0].value=s
function feedback(ok,wasWrong){reportAnswer($('#feedback'),z,z.type===3?null:ok);practiceResult(z,retry,wasWrong,session);$('#check').textContent='Решить ещё раз'}
if(item)feedback(item.ok)
form.oninput=()=>{$('#feedback').innerHTML='';clearMarks(form);$('#check').textContent=z.type===3?'Сверить решение':'Проверить'}
form.onsubmit=e=>{e.preventDefault();$('#check').click()}
$('#check').onclick=()=>{if($('#check').textContent==='Решить ещё раз'){form.reset();for(let el of form.elements){if(el.type==='radio'||el.type==='checkbox')el.checked=false;else el.value=''}form.oninput();form.elements[0].focus();return}let value=z.opts.length?new FormData(form).getAll('ans').join(''):form.elements[0].value.trim()
if(!value||z.type===2&&!Number.isFinite(num(value)))return alert('Введите ответ в указанном формате.')
let ok=z.type===3?null:z.type===2?matchShort(z,value):value===z.a
const wasWrong=outcome(z)?.ok===false;const answers=session?session.answers:(db.study??={});answers[id]={s:value,ok};record(z,ok);feedback(ok,wasWrong);$('#feedback').scrollIntoView({block:'start'})}
}
function favorite(id){db.fav=db.fav.includes(id)?db.fav.filter(x=>x!==id):db.fav.concat(id);save();let b=$('.study button');b.textContent=db.fav.includes(id)?'★ В избранном':'☆ В избранное'}
function bonusStars(){return bank.filter(z=>!z.variant&&db.fav.includes(z.id)).map(z=>'<a class="hit" href="#study/'+z.id+'"><small>'+origin(z)+'</small><div>'+esc(z.q)+'</div></a>').join('')}
const notes=[
['Парадокс бережливости','Y = C + I','В простой закрытой экономике семья может увеличить сбережения, сократив покупки. Но что, если так поступят все?','При неизменных инвестициях спад спроса снижает доход. В новом равновесии совокупные сбережения могут остаться прежними.'],
['Правило 72','n ≈ 72 / r','Чтобы прикинуть срок удвоения суммы, разделите 72 на годовую ставку в процентах. Это приближение для умеренных ставок.','При 8% получается 9 лет. Точный срок при ежегодной капитализации составляет около 9,01 года.'],
['Денежная иллюзия','110 / 110 = 1','Более высокая зарплата не всегда означает, что на неё удастся купить больше.','Если зарплата и цены выросли на 10%, то в рублях доход увеличился, а покупательная способность не изменилась.'],
['Спрос и предложение','Qd = Qs','В равновесии покупатели хотят купить ровно столько, сколько продавцы готовы продать.','Если Qd = 80 − 2P, а Qs = P − 10, то 90 = 3P. Цена равна 30, объём — 20.'],
['Эластичность','E = Q′(P) · P / Q','Показывает, на сколько процентов изменится спрос при небольшом повышении цены на 1%.','При E = −2 рост цены на 1% снижает спрос примерно на 2%. Выручка при этом падает.'],
['Альтернативные издержки','OCₓ = |ΔY / ΔX|','Цена дополнительной единицы X измеряется количеством Y, от которого приходится отказаться.','Если ради 4 столов мастер отказывается от 12 стульев, один стол стоит 3 стула.'],
['Прибыль фирмы','π = P · Q − TC','Прибыль равна выручке за вычетом общих затрат. Внутренний максимум ищут среди точек MR = MC.','Сравните кандидата с границами допустимого выпуска. Равенства производных самого по себе мало.'],
['Налог на единицу','Pп − Pс = t','Покупатель платит Pп, продавец получает Pс. Разницу получает бюджет.','При ставке 5 и продажах 120 единиц поступления равны 600. Чем менее эластична сторона рынка, тем больше её доля нагрузки.'],
['Сложные проценты','FV = PV · (1 + r)ⁿ','При капитализации проценты начисляются и на первоначальную сумму, и на накопленный доход.','За два года при 10% годовых 10 000 превращаются в 12 100. Сто рублей принесли проценты первого года.'],
['Инфляция','1 + r = (1 + i) / (1 + π)','Чтобы получить реальную доходность r, скорректируйте номинальную ставку i на рост цен π.','Если вклад вырос на 21%, а цены на 10%, то реальная доходность равна 1,21 / 1,10 − 1 = 10%.'],
['Безработица','u = U / (E + U)','Рабочая сила состоит из занятых E и безработных U. Люди, которые не ищут работу, обычно в неё не входят.','При 950 занятых и 50 безработных уровень безработицы равен 5%.'],
['Дисконтирование','PV = FV / (1 + r)ⁿ','Будущие платежи приводят к одной дате, чтобы сравнить инвестиции с разными сроками.','При ставке 10% выплата 121 через два года сегодня стоит 100.'],
['Неравенство','G = 1 − 2S','S — площадь под кривой Лоренца в единичном квадрате. Чем она меньше, тем больше индекс Джини.','Удвоение дохода каждого жителя не меняет Джини. Доли дохода в общей сумме останутся прежними.']]
function clearMarks(el){
el.querySelectorAll('.good,.bad').forEach(n=>n.classList.remove('good','bad'))
el.querySelectorAll('.judge').forEach(n=>n.remove())}
function markAnswers(form,key,ok){
clearMarks(form)
let labels=form.querySelectorAll('label')
if(!labels.length){form.querySelector('input')?.classList.add(ok?'good':'bad');return}
for(let l of labels){let input=l.querySelector('input'),correct=key.includes(input.value)
if(correct||input.checked){l.classList.add(correct?'good':'bad')
let badge=document.createElement('b');badge.className='judge';badge.textContent=correct?'✓':'×';badge.title=correct?(input.checked?'Верно':'Верный вариант пропущен'):'Неверно';l.append(badge)}}}
function reportAnswer(target,z,ok,suffix=''){
let form=$('form'),correct=z.opts.length?z.opts.map((o,i)=>z.a.includes(letters[i])?letters[i]+' — '+o:'').filter(Boolean).join(' · '):z.a
if(ok!=null)markAnswers(form,z.a,ok)
let msg=ok==null?'Сравните с решением':ok?'✓ Верно':'× Неверно'
target.setAttribute('role','status')
target.innerHTML='<div class="notice '+(ok==null?'':ok?'good':'bad')+'"><b>'+msg+(suffix?' · '+suffix:'')+'</b>'+(correct?'<div>Правильный ответ: '+esc(correct)+'</div>':'')+'</div><details class="explain" open><summary>Разбор решения</summary>'+lessonHTML(z)+'</details>'}
function enableBook(){
let closeDelay,scene=$('.scene'),book=$('.book'),trigger=$('.scene button'),delay,k=0,busy=false,start
trigger.textContent='Открыть справочник ↗'
let pane=document.createElement('section')
pane.className='handbook';pane.hidden=true
pane.innerHTML='<div class="leaves"><section></section><section></section></div><div class="leafbar"><button aria-label="Предыдущая страница">←</button><span></span><button aria-label="Следующая страница">→</button><button>Закрыть ×</button></div>'
scene.append(pane)
let [prev,next,exit]=pane.querySelectorAll('button'),leaves=pane.firstChild
function paint(){
localStorage.setItem('econom-leaf',String((k+1)%notes.length))
let [title,formula,body,example]=notes[k]
leaves.children[0].innerHTML='<small>ECONOM　/　'+String(k+1).padStart(2,'0')+'</small><h3>'+title+'</h3><b>'+formula+'</b>'
leaves.children[1].innerHTML='<p>'+body+'</p><p>'+example+'</p>'
pane.querySelector('span').textContent=(k+1)+' / '+notes.length
prev.disabled=k===0;next.disabled=k===notes.length-1}
function turn(dir){
if(busy||k+dir<0||k+dir>=notes.length)return
let sheet=leaves.children[dir>0?1:0].cloneNode(true)
k+=dir;paint()
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
busy=true;sheet.className='turning';sheet.style.left=dir>0?'50%':'0';sheet.style.transformOrigin=dir>0?'left':'right';leaves.append(sheet)
sheet.animate([{transform:'rotateY(0)'},{transform:'rotateY('+(-dir*165)+'deg)',filter:'brightness(.75)'}],{duration:540,easing:'ease-in-out'}).onfinish=()=>{sheet.remove();busy=false}}
function open(){
clearTimeout(delay);if(!scene.isConnected||!pane.hidden)return
k=Number(localStorage.getItem('econom-leaf')||0)%notes.length
paint();pane.hidden=false;scene.classList.add('reading');trigger.hidden=true
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
let cover=book.querySelector('.cover').cloneNode(true)
cover.classList.add('movingCover');leaves.append(cover)
cover.animate([{transform:'translate(-50%,0) rotateZ(-13deg) scale(.86)'},{transform:'rotateY(0)',offset:.34},{transform:'rotateY(-178deg)'}],{duration:920,easing:'ease-in-out'}).onfinish=()=>cover.remove()
leaves.animate([{opacity:0,transform:'scale(.86)'},{opacity:1,transform:'scale(1)'}],350)}}
book.onpointerenter=e=>{if(e.pointerType==='mouse'&&pane.hidden)delay=setTimeout(open,380)}
book.onpointerleave=()=>clearTimeout(delay)
scene.onclick=()=>{if(pane.hidden){let focus=document.activeElement===trigger;open();if(focus)exit.focus({preventScroll:true})}}
pane.onclick=e=>e.stopPropagation()
exit.onclick=()=>{pane.hidden=true;trigger.hidden=false;scene.classList.remove('reading');trigger.focus({preventScroll:true})}
scene.addEventListener('pointerenter',()=>clearTimeout(closeDelay))
scene.addEventListener('pointerleave',e=>{
clearTimeout(delay)
if(e.pointerType==='mouse'&&!pane.hidden){
clearTimeout(closeDelay)
closeDelay=setTimeout(()=>{if(scene.isConnected&&!scene.matches(':hover')){pane.hidden=true;trigger.hidden=false;scene.classList.remove('reading')}},180)}})
prev.onclick=()=>turn(-1);next.onclick=()=>turn(1)
pane.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1);if(e.key==='Escape')exit.click()}
leaves.ontouchstart=e=>start=e.touches[0].clientX
leaves.ontouchend=e=>{let d=e.changedTouches[0].clientX-start;if(Math.abs(d)>55)turn(d<0?1:-1)}
}
restoreProgress()
render()

warmCards().catch(()=>{})
