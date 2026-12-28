import fs from 'fs';
const s=JSON.parse(fs.readFileSync('node_modules/@iconify-json/fluent-emoji-flat/icons.json')).icons;
// id: [icon, article phrase, Vietnamese, category]
const W={
cat:['cat','a cat','con mèo','animal'],dog:['dog-face','a dog','con chó','animal'],fish:['fish','a fish','con cá','animal'],bird:['bird','a bird','con chim','animal'],rabbit:['rabbit-face','a rabbit','con thỏ','animal'],elephant:['elephant','an elephant','con voi','animal'],lion:['lion','a lion','con sư tử','animal'],monkey:['monkey-face','a monkey','con khỉ','animal'],frog:['frog','a frog','con ếch','animal'],duck:['duck','a duck','con vịt','animal'],
apple:['red-apple','an apple','quả táo','food'],banana:['banana','a banana','quả chuối','food'],strawberry:['strawberry','a strawberry','quả dâu tây','food'],milk:['glass-of-milk','milk','sữa','food'],bread:['bread','bread','bánh mì','food'],rice:['cooked-rice','rice','cơm','food'],egg:['egg','an egg','quả trứng','food'],cake:['birthday-cake','a cake','bánh kem','food'],
book:['open-book','a book','quyển sách','thing'],pencil:['pencil','a pencil','bút chì','thing'],bag:['backpack','a bag','cặp sách','thing'],ball:['soccer-ball','a ball','quả bóng','thing'],car:['automobile','a car','ô tô','thing'],bus:['bus','a bus','xe buýt','thing'],bike:['bicycle','a bike','xe đạp','thing'],bed:['bed','a bed','cái giường','thing'],chair:['chair','a chair','cái ghế','thing'],house:['house','a house','ngôi nhà','thing'],
eye:['eye','an eye','mắt','body'],ear:['ear-light','an ear','tai','body'],nose:['nose-light','a nose','mũi','body'],mouth:['mouth','a mouth','miệng','body'],hand:['hand-with-fingers-splayed-light','a hand','bàn tay','body'],foot:['foot-light','a foot','bàn chân','body']};
// extra words for the reading stages; three letters, every letter says its usual sound
Object.assign(W,{hat:['top-hat','a hat','cái mũ','more'],bat:['bat','a bat','con dơi','more'],cap:['billed-cap','a cap','mũ lưỡi trai','more'],map:['world-map','a map','bản đồ','more'],van:['minibus','a van','xe van','more'],pan:['shallow-pan-of-food','a pan','cái chảo','more'],hen:['chicken','a hen','gà mái','more'],pen:['pen','a pen','bút mực','more'],leg:['leg-light','a leg','cái chân','more'],web:['spider-web','a web','mạng nhện','more'],pig:['pig','a pig','con lợn','more'],bin:['wastebasket','a bin','thùng rác','more'],bug:['lady-beetle','a bug','con bọ','more'],nut:['chestnut','a nut','hạt dẻ','more'],cup:['teacup-without-handle','a cup','cái cốc','more']});
// one model word per letter: a tap on the letter says this word
const KEYS={s:['sun','sun'],a:['apple','red-apple'],t:['tiger','tiger'],p:['pencil','pencil'],i:['insect','beetle'],n:['nose','nose-light'],m:['monkey','monkey-face'],d:['duck','duck'],g:['gift','wrapped-gift'],o:['octopus','octopus'],c:['cake','birthday-cake'],e:['elephant','elephant'],u:['umbrella','umbrella'],r:['rabbit','rabbit-face'],h:['helicopter','helicopter'],b:['butterfly','butterfly'],f:['fish','fish'],l:['lion','lion'],v:['violin','violin'],w:['watch','watch'],j:['jar','jar']};
const extra={lock:'locked',finger:'backhand-index-pointing-up-light',pine:'evergreen-tree',oak:'deciduous-tree',tulip:'tulip',sunflower:'sunflower',mushroom:'mushroom',cloud:'cloud',sun:'sun-with-face',star:'star',swim:'person-swimming-light',run:'person-running-light',sleep:'person-in-bed-light',ride:'person-biking-light',dance:'woman-dancing-light',happy:'grinning-face-with-smiling-eyes',sad:'crying-face',angry:'angry-face',sleepy:'sleeping-face',trophy:'trophy',parrot:'parrot'};
const P={};for(const l in KEYS)P['key-'+l]=KEYS[l][1];for(const k in W)P[k]=W[k][0];Object.assign(P,extra);
const out={};for(const k in P){if(!s[P[k]]){console.log('MISSING',k,P[k]);continue}
 // ids inside the drawings must stay unique once many are on one page
 out[k]=s[P[k]].body.replace(/id="([^"]+)"/g,`id="${k}-$1"`).replace(/url\(#([^)]+)\)/g,`url(#${k}-$1)`)}
fs.writeFileSync('pics.js','// Drawings: Fluent Emoji by Microsoft, MIT licence. 32x32 viewBox.\nwindow.PICS = '+JSON.stringify(out,null,1)+';\n');
const words=Object.fromEntries(Object.entries(W).map(([k,v])=>[k,{say:v[1],vi:v[2],cat:v[3]}]));
const KEYVI={sun:'mặt trời',tiger:'con hổ',insect:'con bọ',gift:'món quà',octopus:'con bạch tuộc',umbrella:'cái ô',helicopter:'máy bay trực thăng',butterfly:'con bướm',violin:'đàn vi-ô-lông',watch:'đồng hồ đeo tay',jar:'cái lọ'};
fs.writeFileSync('words.js','window.KEY_VI = '+JSON.stringify(KEYVI)+';\n'+'window.KEYS = '+JSON.stringify(Object.fromEntries(Object.entries(KEYS).map(([l,v])=>[l,v[0]])))+';\n'+'window.WORDS = {\n'+Object.entries(words).map(([k,v])=>` ${k}: ${JSON.stringify(v)}`).join(',\n')+'\n};\n');
const cap=t=>t[0].toUpperCase()+t.slice(1);
const T={};for(const k in W){if(W[k][3]!=='more')T['q-'+k]=`Where is the ${k}?`;T['a-'+k]=/^an? /.test(W[k][1])?`It's ${W[k][1]}.`:`It's ${W[k][1]}.`}
for(const c of ['red','blue','green','yellow','orange','pink'])T['c-'+c]=`Where is the ${c} balloon?`;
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
for(const c of ['red','blue','green','yellow','orange','pink'])T['s-'+c]=`The balloon is ${c}.`;
Object.assign(T,{'x-good':'Very good!','x-great':'Great job!','x-try':'Good try!'});
fs.writeFileSync('tools/texts.json',JSON.stringify(T));console.log(Object.keys(T).length,'clips');
