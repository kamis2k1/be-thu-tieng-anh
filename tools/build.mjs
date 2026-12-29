import fs from 'fs';
const s=JSON.parse(fs.readFileSync('node_modules/@iconify-json/fluent-emoji-flat/icons.json')).icons;
// One line per topic; the order is the order on the map. word: icon, phrase after "It's", Vietnamese[, written form]
const TOPICS={
farm:{name:'Nông trại',icon:'cow',words:{cat:['cat','a cat','con mèo'],dog:['dog-face','a dog','con chó'],cow:['cow','a cow','con bò'],pig:['pig','a pig','con lợn'],hen:['chicken','a hen','gà mái'],duck:['duck','a duck','con vịt'],rabbit:['rabbit-face','a rabbit','con thỏ'],horse:['horse','a horse','con ngựa'],sheep:['ewe','a sheep','con cừu'],goat:['goat','a goat','con dê'],bird:['bird','a bird','con chim']}},
fruit:{name:'Trái cây',icon:'strawberry',words:{apple:['red-apple','an apple','quả táo'],banana:['banana','a banana','quả chuối'],strawberry:['strawberry','a strawberry','quả dâu tây'],mango:['mango','a mango','quả xoài'],watermelon:['watermelon','a watermelon','quả dưa hấu'],pineapple:['pineapple','a pineapple','quả dứa'],lemon:['lemon','a lemon','quả chanh vàng'],grapes:['grapes','+grapes','chùm nho']}},
color:{name:'Màu sắc',icon:'red',words:{red:['=','red','màu đỏ'],blue:['=','blue','màu xanh dương'],green:['=','green','màu xanh lá'],yellow:['=','yellow','màu vàng'],orange:['=','orange','màu cam'],pink:['=','pink','màu hồng'],purple:['=','purple','màu tím'],black:['=','black','màu đen'],white:['=','white','màu trắng']}},
family:{name:'Gia đình',icon:'baby',words:{mom:['woman-light','my mom','mẹ'],dad:['man-light','my dad','bố'],baby:['baby-light','a baby','em bé'],grandma:['old-woman-light','my grandma','bà'],grandpa:['old-man-light','my grandpa','ông'],boy:['boy-light','a boy','bé trai'],girl:['girl-light','a girl','bé gái']}},
wild:{name:'Rừng xanh',icon:'elephant',words:{lion:['lion','a lion','sư tử'],tiger:['tiger','a tiger','con hổ'],elephant:['elephant','an elephant','con voi'],monkey:['monkey-face','a monkey','con khỉ'],bear:['bear','a bear','con gấu'],giraffe:['giraffe','a giraffe','hươu cao cổ'],zebra:['zebra','a zebra','ngựa vằn'],snake:['snake','a snake','con rắn'],fox:['fox','a fox','con cáo'],frog:['frog','a frog','con ếch']}},
number:{name:'Số đếm',icon:'three',words:{one:['=','one duck','một con vịt'],two:['=','two ducks','hai con vịt'],three:['=','three ducks','ba con vịt'],four:['=','four ducks','bốn con vịt'],five:['=','five ducks','năm con vịt'],six:['=','six ducks','sáu con vịt']}},
food:{name:'Đồ ăn',icon:'icecream',words:{milk:['glass-of-milk','milk','sữa'],bread:['bread','bread','bánh mì'],rice:['cooked-rice','rice','cơm'],egg:['egg','an egg','quả trứng'],cake:['birthday-cake','a cake','bánh kem'],cookie:['cookie','a cookie','bánh quy'],pizza:['pizza','a pizza','bánh pizza'],cheese:['cheese-wedge','cheese','phô mai'],icecream:['soft-ice-cream','ice cream','kem','ice cream'],carrot:['carrot','a carrot','cà rốt'],tomato:['tomato','a tomato','cà chua']}},
body:{name:'Cơ thể',icon:'hand',words:{eye:['eye','an eye','mắt'],ear:['ear-light','an ear','tai'],nose:['nose-light','a nose','mũi'],mouth:['mouth','a mouth','miệng'],hand:['hand-with-fingers-splayed-light','a hand','bàn tay'],foot:['foot-light','a foot','bàn chân'],leg:['leg-light','a leg','cái chân'],arm:['flexed-biceps-light','an arm','cánh tay'],tooth:['tooth','a tooth','cái răng']}},
sea:{name:'Biển cả',icon:'octopus',words:{fish:['fish','a fish','con cá'],crab:['crab','a crab','con cua'],turtle:['turtle','a turtle','con rùa'],whale:['spouting-whale','a whale','cá voi'],dolphin:['dolphin','a dolphin','cá heo'],octopus:['octopus','an octopus','bạch tuộc'],shark:['shark','a shark','cá mập'],penguin:['penguin','a penguin','chim cánh cụt']}},
vehicle:{name:'Xe cộ',icon:'car',words:{car:['automobile','a car','ô tô'],bus:['bus','a bus','xe buýt'],bike:['bicycle','a bike','xe đạp'],train:['locomotive','a train','tàu hỏa'],plane:['airplane','a plane','máy bay'],boat:['sailboat','a boat','cái thuyền'],truck:['articulated-lorry','a truck','xe tải'],taxi:['taxi','a taxi','xe taxi'],van:['minibus','a van','xe van'],helicopter:['helicopter','a helicopter','trực thăng']}},
toys:{name:'Đồ chơi',icon:'robot',words:{ball:['soccer-ball','a ball','quả bóng'],teddy:['teddy-bear','a teddy bear','gấu bông','teddy bear'],kite:['kite','a kite','cái diều'],drum:['drum','a drum','cái trống'],robot:['robot','a robot','rô-bốt'],guitar:['guitar','a guitar','đàn ghi-ta'],gift:['wrapped-gift','a gift','món quà']}},
clothes:{name:'Quần áo',icon:'dress',words:{hat:['womans-hat','a hat','cái mũ'],cap:['billed-cap','a cap','mũ lưỡi trai'],shirt:['t-shirt','a shirt','cái áo'],pants:['jeans','+pants','cái quần'],dress:['dress','a dress','cái váy'],shoes:['running-shoe','a shoe','chiếc giày','shoe'],socks:['socks','+socks','đôi tất'],gloves:['gloves','+gloves','găng tay'],coat:['coat','a coat','áo khoác'],glasses:['glasses','+glasses','cái kính']}},
home:{name:'Trong nhà',icon:'house',words:{house:['house','a house','ngôi nhà'],bed:['bed','a bed','cái giường'],chair:['chair','a chair','cái ghế'],door:['door','a door','cái cửa'],window:['window','a window','cửa sổ'],clock:['alarm-clock','a clock','đồng hồ'],key:['key','a key','chìa khóa'],phone:['mobile-phone','a phone','điện thoại'],cup:['=','a cup','cái cốc'],spoon:['spoon','a spoon','cái thìa'],toothbrush:['toothbrush','a toothbrush','bàn chải']}},
sky:{name:'Thiên nhiên',icon:'rainbow',words:{sun:['sun','the sun','mặt trời'],moon:['crescent-moon','the moon','mặt trăng'],star:['star','a star','ngôi sao'],cloud:['cloud','a cloud','đám mây'],rain:['cloud-with-rain','rain','mưa'],rainbow:['rainbow','a rainbow','cầu vồng'],snow:['snowflake','snow','tuyết'],fire:['fire','fire','lửa'],flower:['tulip','a flower','bông hoa'],tree:['deciduous-tree','a tree','cái cây']}},
school:{name:'Đi học',icon:'bag',words:{book:['open-book','a book','quyển sách'],pencil:['pencil','a pencil','bút chì'],pen:['pen','a pen','bút bi'],bag:['backpack','a bag','cặp sách'],ruler:['straight-ruler','a ruler','cái thước'],scissors:['scissors','+scissors','cái kéo'],crayon:['crayon','a crayon','bút sáp']}},
doing:{name:'Bé làm gì',icon:'dance',words:{run:['person-running-light','running','đang chạy','running'],swim:['person-swimming-light','swimming','đang bơi','swimming'],sleep:['person-in-bed-light','sleeping','đang ngủ','sleeping'],dance:['woman-dancing-light','dancing','đang nhảy múa','dancing'],ride:['person-biking-light','riding a bike','đang đạp xe','riding a bike'],happy:['grinning-face-with-smiling-eyes','happy','vui'],sad:['crying-face','sad','buồn'],angry:['angry-face','angry','tức giận']}}
};
// only used by the reading stages; three letters, every letter says its usual sound
const MORE={bat:['bat','a bat','con dơi'],map:['world-map','a map','bản đồ'],pan:['cooking','a pan','cái chảo'],web:['spider-web','a web','mạng nhện'],bin:['wastebasket','a bin','thùng rác'],bug:['lady-beetle','a bug','con bọ'],nut:['chestnut','a nut','hạt dẻ']};
const W={};
for(const t in TOPICS)for(const [k,v] of Object.entries(TOPICS[t].words))W[k]=[v[0],v[1],v[2],t,v[3]];
for(const [k,v] of Object.entries(MORE))W[k]=[...v,'more'];
// one model word per letter: a tap on the letter says this word
const KEYS={s:['sun','sun'],a:['apple','red-apple'],t:['tiger','tiger'],p:['pencil','pencil'],i:['insect','beetle'],n:['nose','nose-light'],m:['monkey','monkey-face'],d:['duck','duck'],g:['gift','wrapped-gift'],o:['octopus','octopus'],c:['cake','birthday-cake'],e:['elephant','elephant'],u:['umbrella','umbrella'],r:['rabbit','rabbit-face'],h:['helicopter','helicopter'],b:['butterfly','butterfly'],f:['fish','fish'],l:['lion','lion'],v:['violin','violin'],w:['watch','watch'],j:['jar','jar']};
const extra={lock:'locked',palm:'palm-tree',shell:'spiral-shell',shade:'beach-with-umbrella',hibiscus:'hibiscus',owl:'owl',camp:'camping',peak:'snow-capped-mountain',snowman:'snowman',finger:'backhand-index-pointing-up-light',pine:'evergreen-tree',oak:'deciduous-tree',tulip:'tulip',sunflower:'sunflower',mushroom:'mushroom',sunny:'sun-with-face',sleepy:'sleeping-face',trophy:'trophy',parrot:'parrot'};
const P={};for(const l in KEYS)P['key-'+l]=KEYS[l][1];for(const k in W)if(W[k][0]!=='=')P[k]=W[k][0]; // '=' is drawn by the page: balloons and dots to count
Object.assign(P,extra);
const out={};for(const k in P){if(!s[P[k]]){console.log('MISSING',k,P[k]);continue}
 // ids inside the drawings must stay unique once many are on one page
 out[k]=s[P[k]].body.replace(/id="([^"]+)"/g,`id="${k}-$1"`).replace(/url\(#([^)]+)\)/g,`url(#${k}-$1)`)}
fs.writeFileSync('pics.js','// Drawings: Fluent Emoji by Microsoft, MIT licence. 32x32 viewBox.\nwindow.PICS = '+JSON.stringify(out,null,1)+';\n');
const words=Object.fromEntries(Object.entries(W).map(([k,v])=>[k,{say:v[1].replace('+',''),vi:v[2],cat:v[3],...(v[4]?{en:v[4]}:{})}]));
const KEYVI={sun:'mặt trời',tiger:'con hổ',insect:'côn trùng',gift:'món quà',octopus:'con bạch tuộc',umbrella:'cái ô',helicopter:'máy bay trực thăng',butterfly:'con bướm',violin:'đàn vi-ô-lông',watch:'đồng hồ đeo tay',jar:'cái lọ'};
fs.writeFileSync('words.js','window.TOPICS = '+JSON.stringify(Object.fromEntries(Object.entries(TOPICS).map(([t,v])=>[t,{name:v.name,icon:v.icon,words:Object.keys(v.words)}])),null,1)+';\n'+'window.KEY_VI = '+JSON.stringify(KEYVI)+';\n'+'window.KEYS = '+JSON.stringify(Object.fromEntries(Object.entries(KEYS).map(([l,v])=>[l,v[0]])))+';\n'+'window.WORDS = {\n'+Object.entries(words).map(([k,v])=>` ${k}: ${JSON.stringify(v)}`).join(',\n')+'\n};\n');
const cap=t=>t[0].toUpperCase()+t.slice(1);
const T={};for(const k in W){
  const [,say,,cat,en]=W[k],many=say[0]==='+',word=en||k;
  T['a-'+k]=many?`They are ${say.slice(1)}.`:cat==='doing'?`I am ${say}.`:cat==='number'?`${cap(say)}.`:`It's ${say}.`;
  if(cat==='more'||cat==='color')continue; // colours ask with c-, for the balloon
  T['q-'+k]=cat==='doing'?`Who is ${say}?`:cat==='number'?`Show me ${say}.`:/^my (.*)/.test(say)?`Where is ${say.slice(3)}?`:many?`Where are the ${word}?`:`Where is the ${word}?`;
}
T['q-sad']='Show me the sad face.';
// the voice swallows the last sound of these after "It's"
Object.assign(T,{"a-sheep": "I see a sheep.", "a-boat": "This is a boat.", "a-pants": "Look at the pants!"});
for(const c of Object.keys(TOPICS.color.words))T['c-'+c]=`Where is the ${c} balloon?`;
const N=['','One','Two','Three','Four','Five','Six'];
for(const [k,p] of [['apple','apples'],['duck','ducks'],['star','stars'],['ball','balls']])for(let n=2;n<=6;n++)T[`n-${k}-${n}`]=`${N[n]} ${p}.`;
Object.assign(T,{'v-swim':'Who is swimming?','v-run':'Who is running?','v-sleep':'Who is sleeping?','v-ride':'Who is riding a bike?','v-dance':'Who is dancing?','f-happy':'Who is happy?','f-sad':'Show me the sad face.','f-angry':'Who is angry?','f-sleepy':'Who is sleepy?'});
for(const a of ['elephant','cat','fish','car'])for(const z of ['big','small'])T[`z-${a}-${z}`]=`Where is the ${z} ${a}?`;
for(const a of ['cat','dog','rabbit'])for(const [i,p] of [['in','in the box'],['on','on the box'],['by','next to the box']])T[`p-${a}-${i}`]=`The ${a} is ${p}.`;
for(const [a,b] of [['cat','dog'],['duck','frog'],['apple','banana'],['egg','bread'],['book','pencil'],['car','bus'],['bird','fish'],['ball','bag']])T[`d-${a}-${b}`]=`${cap(W[a][1])} and ${W[b][1]}.`;
for(const l in KEYS)T['k-'+l]=`${cap(KEYS[l][0])}.`;
for(const a of ['elephant','cat','fish','car'])for(const z of ['big','small'])T[`s-${a}-${z}`]=`This is a ${z} ${a}.`;
for(const [k,p] of [['apple','apples'],['duck','ducks'],['star','stars'],['ball','balls']])for(let n=2;n<=5;n++)T[`s-${k}-${n}`]=`I see ${N[n].toLowerCase()} ${p}.`;
for(const f of ['happy','sad','angry','sleepy'])T['s-'+f]=`I am ${f}.`;
for(const c of Object.keys(TOPICS.color.words))T['s-'+c]=`The balloon is ${c}.`;
Object.assign(T,{'x-good':'Very good!','x-great':'Great job!','x-try':'Good try!'});
fs.writeFileSync('tools/texts.json',JSON.stringify(T));console.log(Object.keys(T).length,'clips');
