const rows = `ser|быть (свойство)
estar|быть, находиться
tener|иметь
hacer|делать
poder|мочь
decir|говорить, сказать
ir|идти, ехать
ver|видеть
dar|давать
saber|знать, уметь
querer|хотеть, любить
llegar|прибывать
pasar|проходить, проводить время
deber|быть должным
poner|класть, ставить
parecer|казаться
quedar|оставаться, договариваться о встрече
creer|верить, полагать
hablar|разговаривать
llevar|нести, носить
dejar|оставлять, разрешать
seguir|следовать, продолжать
encontrar|находить
llamar|звать, звонить
venir|приходить
pensar|думать
salir|выходить
volver|возвращаться
tomar|брать, пить
conocer|знать, быть знакомым
vivir|жить
sentir|чувствовать
tratar|обращаться, пытаться
mirar|смотреть
contar|считать, рассказывать
empezar|начинать
esperar|ждать, надеяться
buscar|искать
existir|существовать
entrar|входить
trabajar|работать
escribir|писать
perder|терять, проигрывать
producir|производить
ocurrir|происходить
entender|понимать
pedir|просить, заказывать
recibir|получать
recordar|помнить, вспоминать
terminar|заканчивать
permitir|разрешать
aparecer|появляться
conseguir|добиваться, получать
comenzar|начинать
servir|служить, подавать
sacar|доставать, вынимать
necesitar|нуждаться
mantener|поддерживать, сохранять
resultar|оказываться
leer|читать
caer|падать
cambiar|менять
presentar|представлять
crear|создавать
abrir|открывать
considerar|считать, рассматривать
oír|слышать
acabar|заканчивать
convertir|превращать
ganar|выигрывать, зарабатывать
formar|формировать
traer|приносить
partir|отправляться, делить
morir|умирать
aceptar|принимать
realizar|выполнять
suponer|предполагать
comprender|понимать
lograr|достигать
explicar|объяснять
preguntar|спрашивать
tocar|трогать, играть на инструменте
reconocer|узнавать, признавать
estudiar|учиться, изучать
alcanzar|достигать
nacer|рождаться
dirigir|руководить, направлять
correr|бегать
utilizar|использовать
pagar|платить
ayudar|помогать
gustar|нравиться
jugar|играть
escuchar|слушать
cumplir|выполнять, исполнять
ofrecer|предлагать
descubrir|обнаруживать
levantar|поднимать
intentar|пытаться
usar|пользоваться
decidir|решать
repetir|повторять
olvidar|забывать
comprar|покупать
comer|есть, кушать
beber|пить
dormir|спать
viajar|путешествовать
andar|ходить пешком
aprender|учиться, осваивать
enseñar|учить, показывать
vender|продавать
cerrar|закрывать
elegir|выбирать
preferir|предпочитать
cocinar|готовить еду
limpiar|чистить, убирать
lavar|мыть
cantar|петь
bailar|танцевать
nadar|плавать
caminar|идти пешком
descansar|отдыхать
desayunar|завтракать
cenar|ужинать
almorzar|обедать
alquilar|снимать, сдавать в аренду
reservar|бронировать
visitar|посещать
mandar|отправлять, приказывать
enviar|посылать
contestar|отвечать
responder|отвечать
subir|подниматься
bajar|спускаться
cruzar|пересекать
aparcar|парковаться
conducir|водить машину
costar|стоить
valer|стоить, иметь ценность
faltar|отсутствовать, не хватать
sobrar|оставаться в избытке
doler|болеть, причинять боль
probar|пробовать
vestir|одевать
compartir|делиться
guardar|хранить
preparar|готовить, подготавливать
arreglar|чинить, приводить в порядок
romper|ломать
coger|брать, ловить
devolver|возвращать (что-либо)
añadir|добавлять
quitar|убирать, снимать
echar|бросать, наливать
cortar|резать
llenar|наполнять
firmar|подписывать
pintar|красить, рисовать красками
dibujar|рисовать
mostrar|показывать
describir|описывать
traducir|переводить
pronunciar|произносить
practicar|практиковать
mejorar|улучшать
aprobar|одобрять, сдавать экзамен
suspender|приостанавливать, проваливать экзамен
asistir|присутствовать
participar|участвовать
organizar|организовывать
celebrar|праздновать
invitar|приглашать
acompañar|сопровождать
saludar|приветствовать
agradecer|благодарить
perdonar|прощать
prometer|обещать
discutir|спорить, обсуждать
opinar|высказывать мнение
importar|иметь значение
interesar|интересовать
encantar|очень нравиться
preocupar|беспокоить
desear|желать
soñar|мечтать, видеть сны
reír|смеяться
llorar|плакать
sonreír|улыбаться
disfrutar|наслаждаться
continuar|продолжать
parar|останавливать
evitar|избегать
echarse|ложиться
levantarse|вставать
ducharse|принимать душ
llamarse|называться
quedarse|оставаться на месте
sentarse|садиться
despertarse|просыпаться`;
const verbs=rows.split('\n').map(line=>line.split('|'));
const persons=['yo','tú','él / ella','nosotros','vosotros','ellos / ellas'];
const tenses=['Presente','Pretérito indefinido','Futuro simple','Acabar de + infinitivo'];
const pres={
ser:'soy eres es somos sois son',estar:'estoy estás está estamos estáis están',ir:'voy vas va vamos vais van',haber:'he has ha hemos habéis han',tener:'tengo tienes tiene tenemos tenéis tienen',venir:'vengo vienes viene venimos venís vienen',decir:'digo dices dice decimos decís dicen',dar:'doy das da damos dais dan',ver:'veo ves ve vemos veis ven',saber:'sé sabes sabe sabemos sabéis saben',oír:'oigo oyes oye oímos oís oyen',reír:'río ríes ríe reímos reís ríen',sonreír:'sonrío sonríes sonríe sonreímos sonreís sonríen',seguir:'sigo sigues sigue seguimos seguís siguen',conseguir:'consigo consigues consigue conseguimos conseguís consiguen',elegir:'elijo eliges elige elegimos elegís eligen',mantener:'mantengo mantienes mantiene mantenemos mantenéis mantienen'};
const past={ser:'fui fuiste fue fuimos fuisteis fueron',ir:'fui fuiste fue fuimos fuisteis fueron',dar:'di diste dio dimos disteis dieron',ver:'vi viste vio vimos visteis vieron',oír:'oí oíste oyó oímos oísteis oyeron',reír:'reí reíste rio reímos reísteis rieron',sonreír:'sonreí sonreíste sonrió sonreímos sonreísteis sonrieron'};
const changes=[
['e','ie','querer pensar perder entender empezar comenzar sentir convertir preferir cerrar sentar despertar'],
['o','ue','poder encontrar volver contar recordar morir dormir almorzar costar doler probar devolver mostrar soñar aprobar'],
['e','i','pedir servir repetir vestir'],['u','ue','jugar'],['i','í','enviar'],['u','ú','continuar']];
const yo={hacer:'hago',poner:'pongo',suponer:'supongo',salir:'salgo',traer:'traigo',caer:'caigo',valer:'valgo',coger:'cojo',dirigir:'dirijo'};
const strong={haber:'hub',andar:'anduv',estar:'estuv',tener:'tuv',mantener:'mantuv',poder:'pud',poner:'pus',suponer:'supus',saber:'sup',querer:'quis',venir:'vin',hacer:'hic',decir:'dij',traer:'traj'};
const futures={haber:'habr',decir:'dir',hacer:'har',tener:'tendr',mantener:'mantendr',poner:'pondr',suponer:'supondr',salir:'saldr',venir:'vendr',valer:'valdr',querer:'querr',saber:'sabr',poder:'podr'};
function changeLast(s,a,b){let i=s.lastIndexOf(a);return s.slice(0,i)+b+s.slice(i+a.length)}
function form(word,t,p){
const reflex=word.endsWith('se'),v=reflex?word.slice(0,-2):word,pro=['me','te','se','nos','os','se'][p];
if(t===3)return ['acabo','acabas','acaba','acabamos','acabáis','acaban'][p]+' de '+v+(reflex?pro:'');
let s=v.slice(0,-2),g=v.slice(-2),r,ir=g==='ir',ar=g==='ar';
if(t===2)r=(futures[v]||v)+['é','ás','á','emos','éis','án'][p];
if(t===0){
if(pres[v])r=pres[v].split(' ')[p];
else if(p===0&&yo[v])r=yo[v];
else{
if(p!==3&&p!==4)for(const [a,b,set] of changes)if(set.split(' ').includes(v))s=changeLast(s,a,b);
if(p===0&&/(?:[aeiou]cer|ucir)$/.test(v)&&v!=='hacer')s=s.slice(0,-1)+'zc';
r=s+(ar?['o','as','a','amos','áis','an']:ir?['o','es','e','imos','ís','en']:['o','es','e','emos','éis','en'])[p];
}}
if(t===1){const stem=strong[v]||(v.endsWith('ducir')?v.slice(0,-3)+'j':null);
if(past[v])r=past[v].split(' ')[p];
else if(stem)r=v==='hacer'&&p===2?'hizo':stem+['e','iste','o','imos','isteis',stem.endsWith('j')?'eron':'ieron'][p];
else if(['leer','creer','caer'].includes(v))r=s+['í','íste','yó','ímos','ísteis','yeron'][p];
else{
if(ir&&(p===2||p===5)){
if(['seguir','conseguir','sentir','convertir','pedir','servir','repetir','elegir','preferir','vestir'].includes(v))s=changeLast(s,'e','i');
if(['morir','dormir'].includes(v))s=changeLast(s,'o','u');
}
if(ar&&p===0)s=s.replace(/c$/,'qu').replace(/g$/,'gu').replace(/z$/,'c');
r=s+(ar?['é','aste','ó','amos','asteis','aron']:['í','iste','ió','imos','isteis','ieron'])[p];
}}
return (reflex?pro+' ':'')+r;
}
const sentences = [
['Trabajo en Madrid.','Я работаю в Мадриде.'],
['Necesito una cita.','Мне нужна запись на приём.|Мне нужна встреча.'],
['¿Dónde está la farmacia?','Где находится аптека?|Где аптека?'],
['Acabo de llegar a casa.','Я только что пришёл домой.|Я только что пришла домой.|Я только что приехал домой.|Я только что приехала домой.'],
['Ayer compré pan.','Вчера я купил хлеб.|Вчера я купила хлеб.|Я вчера купил хлеб.|Я вчера купила хлеб.'],
['Mañana iremos al mercado.','Завтра мы пойдём на рынок.|Завтра мы поедем на рынок.'],
['Vivo cerca de la estación.','Я живу рядом со станцией.|Я живу недалеко от вокзала.|Я живу рядом с вокзалом.'],
['¿Cuánto cuesta el billete?','Сколько стоит билет?'],
['Quiero pagar con tarjeta.|Quiero pagar con la tarjeta.','Я хочу заплатить картой.|Я хочу оплатить картой.'],
['El tren sale a las ocho.','Поезд отправляется в восемь.|Поезд отходит в восемь.'],
['Busco un piso en Valencia.|Estoy buscando un piso en Valencia.','Я ищу квартиру в Валенсии.'],
['¿Puedes repetir la pregunta?','Можешь повторить вопрос?|Ты можешь повторить вопрос?'],
['Cerramos a mediodía.','Мы закрываемся в полдень.'],
['El sábado fuimos a la playa.','В субботу мы ходили на пляж.|В субботу мы ездили на пляж.'],
['Acabamos de comer.','Мы только что поели.'],
['Tengo que renovar mi tarjeta.','Мне нужно обновить мою карту.|Я должен продлить свою карту.|Мне нужно продлить свою карту.'],
['¿Hay una parada cerca de aquí?','Здесь рядом есть остановка?|Есть ли поблизости остановка?'],
['Reservé una mesa para dos.','Я забронировал столик на двоих.|Я забронировала столик на двоих.'],
['Te llamaré mañana.|Mañana te llamaré.','Я позвоню тебе завтра.|Завтра я тебе позвоню.'],
['No entiendo esta palabra.','Я не понимаю это слово.|Я не понимаю этого слова.'],
['¿A qué hora abre la tienda?','Во сколько открывается магазин?'],
['Prefiero viajar en tren.','Я предпочитаю путешествовать на поезде.|Я предпочитаю ездить на поезде.'],
['Perdí las llaves.','Я потерял ключи.|Я потеряла ключи.'],
['Mis amigos viven en Sevilla.','Мои друзья живут в Севилье.'],
['Me gustaría cambiar la fecha.','Я хотел бы изменить дату.|Я хотела бы изменить дату.'],
['Si tengo tiempo, iré contigo.','Если у меня будет время, я пойду с тобой.|Если у меня будет время, я поеду с тобой.'],
['Aunque llueve, salimos a pasear.','Хотя идёт дождь, мы выходим на прогулку.|Несмотря на дождь, мы выходим гулять.'],
['¿Podría darme el recibo?','Не могли бы вы дать мне чек?|Вы могли бы дать мне чек?'],
['Ya he enviado los documentos.','Я уже отправил документы.|Я уже отправила документы.'],
['Quedamos delante del museo.','Мы встречаемся перед музеем.|Мы договорились встретиться перед музеем.']
];

const notes=[
'Для места работы используем en. С формой trabajo местоимение yo можно опустить.',
'Una cita означает назначенную встречу или запись на приём. После necesitar ставим предмет, который нужен.',
'Местонахождение аптеки выражаем глаголом estar. В вопросе dónde пишется с ударением.',
'Acabo de + инфинитив передаёт «я только что…». Направление домой — a casa.',
'Ayer указывает на завершённое вчера действие. Для yo нужна форма compré с ударением.',
'Iremos — будущее время от ir для nosotros. Предлог a и артикль el вместе дают al.',
'Cerca de означает «рядом с». Перед estación нужен артикль la.',
'Чтобы спросить цену одного билета, используем cuánto cuesta в единственном числе.',
'«Платить картой» по-испански — pagar con tarjeta. После quiero нужен инфинитив.',
'Время отправления вводится через a las. Для el tren нужна форма sale.',
'Buscar употребляется с прямым дополнением: busco un piso. Город вводится через en.',
'После puedes нужен инфинитив repetir. Вопрос обращён к одному собеседнику на tú.',
'A mediodía означает «в полдень». Окончание -amos показывает, что речь идёт о нас.',
'Fuimos — прошедшая форма ir для nosotros. Направление на пляж — a la playa.',
'Acabamos de + инфинитив означает, что мы только что закончили действие.',
'Tener que + инфинитив означает необходимость. Для yo форма tener — tengo.',
'Hay спрашивает о наличии остановки. Cerca de aquí означает «поблизости».',
'Reservé — завершённое действие от первого лица. Для числа гостей говорят para dos.',
'Te llamaré означает «я позвоню тебе». Ударение на é отличает будущее время.',
'Отрицание no ставится перед entiendo. С существительным palabra употребляется esta.',
'Вопрос о времени начинается с a qué hora. Магазин открывается — la tienda abre.',
'После prefiero ставим инфинитив. Для поездки на поезде говорят en tren.',
'Perdí — форма прошедшего времени для yo. Llaves — множественное число.',
'С подлежащим mis amigos нужен глагол во множественном числе — viven.',
'Me gustaría + инфинитив выражает вежливое пожелание и подходит для любого пола.',
'В условии после si ставим настоящее tengo, а в главной части — будущее iré.',
'Aunque означает «хотя». Salir a pasear — выйти на прогулку.',
'Podría делает просьбу вежливой. В darme местоимение me означает «мне».',
'Ya означает «уже». He enviado описывает завершённое действие, связанное с настоящим.',
'Quedar здесь означает договориться о встрече. Delante de + el museo даёт delante del museo.'
];
