/* =========================================================
   Hoppy Phonics — phonics data
   Thai hints follow the phonics-teacher review:
     X์ = stop sound (never add อะ) · X~ = sound you can stretch
   Consonants play real recorded phonemes (PHON below), never a computer "buh".
   Parents can record any sound in the recorder to replace them.
   ========================================================= */

/* Real phoneme clips (sounds/ph/*.mp3), cut from IPA recordings on Wikimedia Commons
   (CC BY-SA 3.0 / public domain; see CREDITS.md). No "buh": consonants are played pure. */
const PHON = {
  b:["b"], c:["k"], ck:["k"], k:["k"], d:["d"], f:["f"], g:["g"], h:["h"], j:["j"], l:["l"], m:["m"], n:["n"],
  p:["p"], q:["k","w"], qu:["k","w"], r:["r"], s:["s"], c_soft:["s"], s_z:["z"], t:["t"], v:["v"], w:["w"], wh:["w"],
  x:["k","s"], y:["y"], z:["z"], sh:["sh"], ch:["ch"], th:["th"], thv:["thv"], ng:["ng"]
};
const ONSET = {
  b:{th:"เบอะ"},
  c:{th:"เคอะ"},
  d:{th:"เดอะ"},
  f:{th:"ฟ~", cue:"ฟันบนแตะปากล่าง เป่าลม"},
  g:{th:"เกอะ", cue:"ก แต่ก้องในคอ"},
  h:{th:"เฮอะ", cue:"เป่าลมเบาๆ"},
  j:{th:"เจอะ", cue:"จ แต่ก้อง"},
  k:{th:"เคอะ"},
  l:{th:"ล~", cue:"ปลายลิ้นแตะเหงือกบน (ไม่ใช่ ร)"},
  m:{th:"มมม~", cue:"ปิดปาก ฮัมเสียง"},
  n:{th:"นนน~", cue:"ลิ้นแตะเหงือก ฮัมเสียงทางจมูก"},
  p:{th:"เพอะ"},
  q:{th:"ควอะ", cue:"q มากับ u เสมอ = ค + ว"},
  qu:{th:"ควอะ", cue:"ค + ว ติดกัน"},
  r:{th:"เรอ", cue:"ห่อปาก ลิ้นม้วน ไม่แตะ (ไม่ใช่ ล)"},
  s:{th:"ซซซ~", cue:"เสียงงู ลากยาวได้"},
  t:{th:"เทอะ"},
  v:{th:"ฟ~ (สั่น)", cue:"ฟันบนแตะปากล่าง ให้ปากสั่น (ไม่ใช่ ว)"},
  w:{th:"วอะ", cue:"ห่อปากกลม ฟันไม่แตะปาก"},
  x:{th:"คซ", cue:"ปกติอยู่ท้ายคำ เช่น box"},
  y:{th:"เยอะ"},
  z:{th:"ซซซ~ (สั่น)", cue:"เหมือนผึ้ง zzz คอสั่น"},
  sh:{th:"ชู่ว~", cue:"ห่อปาก เหมือนบอกให้เงียบ"},
  ch:{th:"เชอะ", cue:"สั้นๆ เหมือนจาม"},
  th:{th:"ธ~ (ลิ้น)", cue:"แลบลิ้นแตะฟันบน เป่าลม ไม่ใช่ ท"},
  thv:{th:"ด~ (ลิ้น)", cue:"แลบลิ้นแตะฟันบน ให้สั่น ไม่ใช่ ด"},
  wh:{th:"วอะ", cue:"ห่อปากกลม"},
  ck:{th:"ค์"},
  ng:{th:"ง~"},
  c_soft:{th:"ซ~", cue:"c หน้า e i y ออกเสียง ซ"},
  s_z:{th:"ซ~ (สั่น)", cue:"s ตรงนี้ออกเสียง z"}
};

const FINAL = {
  b:{th:"บ์", cue:"ปิดปาก ลากสระก่อนหน้ายาวขึ้นนิด"}, c:{th:"ค์"}, ck:{th:"ค์"}, d:{th:"ด์", cue:"ลากสระก่อนหน้ายาวขึ้นนิด"},
  g:{th:"ก์", cue:"ลากสระก่อนหน้ายาวขึ้นนิด"}, k:{th:"ค์"}, p:{th:"พ์"}, t:{th:"ท์", cue:"หยุดสั้นๆ ไม่เติม อะ"},
  x:{th:"คซ~"}, ch:{th:"ช์"}, j:{th:"จ์"}, f:{th:"ฟ~"}, v:{th:"ฟ~ (สั่น)"},
  s:{th:"ซ~", cue:"ซ ท้ายต้องได้ยินเสียงลม"}, s_z:{th:"ซ~ (สั่น)", cue:"s ท้ายคำหลังเสียงก้อง ออกเสียง z"},
  z:{th:"ซ~ (สั่น)"}, sh:{th:"ชฺ~"}, th:{th:"ธ~ (ลิ้น)"},
  m:{th:"ม~"}, n:{th:"น~"}, ng:{th:"ง~"}, l:{th:"ล~", cue:"ล ท้าย ลิ้นแตะค้าง ห้ามเป็น น"}, r:{th:"ร์", cue:"ม้วนลิ้น"}
};

const SHORT = {a:"แอะ", e:"เอะ", i:"อิ", o:"เอาะ", u:"อะ"};
const LONG  = {a:"เอ", e:"อี", i:"ไอ", o:"โอ", u:"ยู"};
const TEAM = {
  ai:"เอ", ay:"เอ", ee:"อี", ea:"อี", igh:"ไอ", ie:"ไอ", oa:"โอ", oe:"โอ",
  ow:"อาว", ow_long:"โอ", ou:"อาว", oo:"อู", oo_short:"อุ", ue:"อู", ew:"อู",
  oy:"ออย", oi:"ออย", ar:"อาร์", or:"ออร์", ir:"เออร์", ur:"เออร์", er:"เออร์", aw:"ออ", y_long:"ไอ"
};
const OW_LONG  = ["snow","slow","grow","low","show","blow","row","bow"];
const OO_SHORT = ["book","look","cook","good","foot","wood","hook"];
const TH_VOICED = ["the","this","that","then","them","with","there"];

// short vowels can't be said alone by the computer voice: tap mode plays the keyword instead (or a parent recording)
const VOWEL_TTS = {a:null, e:null, i:null, o:null, u:null, a_long:"A", e_long:"E", i_long:"I", o_long:"O", u_long:"U"};
const RIME_TTS  = {ight:"ite", y:"eye", oo:"ooh", ue:"ooh", ee:"ee", ay:"ay", igh:"eye"};

// Thai reading of rimes (teacher-corrected charts), shown in the recorder
const RIME_TH = Object.fromEntries(Object.entries({
  ab:"แอบ", ad:"แอด", ag:"แอก", am:"แอม~", an:"แอน~", ap:"แอพ", at:"แอท",
  ed:"เอ็ด", en:"เอ็น~", eg:"เอ็ก", et:"เอ็ท",
  ig:"อิก", id:"อิด", in:"อิน~", im:"อิม~", it:"อิท", ip:"อิพ", ib:"อิบ",
  ob:"อ็อบ", on:"อ็อน~", op:"อ็อพ", ot:"อ็อท", og:"อ็อก",
  ut:"อัท", ub:"อับ", ug:"อัก", um:"อัม~", un:"อัน~", ud:"อัด",
  ar:"อาร์", aw:"ออ",
  ay:"เอ", ade:"เอด", ail:"เอล~", ain:"เอน~", ake:"เอค", ale:"เอล~", ame:"เอม~", ane:"เอน~", ate:"เอท", ave:"เอฟ~(สั่น)", ape:"เอพ",
  ee:"อี", eak:"อีค", eat:"อีท", eed:"อีด", eek:"อีค", eel:"อีล~", eep:"อีพ", eer:"เอียร์", eet:"อีท", ea:"อี", eal:"อีล~", eaf:"อีฟ~",
  ice:"ไอซ~", ile:"ไอล~", ime:"ไอม~", ine:"ไอน~", ike:"ไอค", ite:"ไอท", ive:"ไอฟ~(สั่น)", ide:"ไอด",
  oe:"โอ", oo:"อู", ow:"อาว", oy:"ออย", oil:"ออยล~", oke:"โอค", old:"โอลด์", one:"โอน~", ome:"โอม~",
  ook:"อุค", ool:"อูล~", oom:"อูม~", oon:"อูน~", oop:"อูพ", oot:"อูท", ood:"อูด", ope:"โอพ", ote:"โอท",
  oat:"โอท", oad:"โอด", own:"อาวน์", out:"อาวท์", ouse:"อาวซ~", oin:"ออยน~", oint:"ออยนท์",
  ue:"อู", each:"อีช", ight:"ไอท์",
  ip2:"อิพ", ick:"อิค", ack:"แอค", ock:"อ็อค", uck:"อัค", eck:"เอ็ค", ish:"อิช~", ell:"เอ็ล~", ill:"อิล~", oll:"อ็อล~",
  iss:"อิซ~", ess:"เอ็ซ~", uff:"อัฟ~", off:"อ็อฟ~", uzz:"อัซ~(สั่น)",
  ing:"อิง~", ang:"แอง~", ong:"อ็อง~", ink:"อิงค์", ank:"แองค์",
  and:"แอนด์", end:"เอ็นด์", est:"เอ็สท์", ump:"อัมพ์", amp:"แอมพ์", ent:"เอ็นท์", ilk:"อิลค์",
  ox:"อ็อคซ~", ix:"อิคซ~", ax:"แอคซ~",
  arm:"อาร์ม~", ark:"อาร์ค", art:"อาร์ท", ard:"อาร์ด", orn:"ออร์น~", ork:"ออร์ค", ird:"เออร์ด", irl:"เออร์ล~", irt:"เออร์ท", urn:"เออร์น~"
}).map(([k,v])=>["-"+k, v]));

const BLENDS = ["bl","cl","fl","gl","pl","br","cr","dr","fr","gr","pr","tr","sk","sl","sm","sn","sp","st","sw"];

// keyword per letter — chosen so the picture can't be named another way
const KEYWORD = {
  s:["sock","🧦"], a:["apple","🍎"], t:["tiger","🐯"], p:["pig","🐷"], i:["insect","🐛"], n:["nose","👃"],
  m:["moon","🌙"], d:["dog","🐶"], g:["guitar","🎸"], o:["octopus","🐙"], c:["cat","🐱"], k:["key","🔑"],
  e:["egg","🥚"], u:["umbrella","☂️"], r:["rocket","🚀"], h:["hat","🎩"], b:["bus","🚌"], f:["fish","🐟"],
  l:["lion","🦁"], j:["juice","🧃"], v:["volcano","🌋"], w:["watch","⌚"], x:["box","📦"], y:["yo-yo","🪀"],
  z:["zebra","🦓"], q:["queen","👑"]
};
const ZONE1_LETTERS = "satpinmdgockeurhbfljvwxyzq".split("");
const CONFUSABLE = {c:["k","q"], k:["c","q"], q:["c","k"], s:["z"], z:["s"]};   // never offered together

const pairs = a => { const o=[]; for(let i=0;i<a.length;i+=2) o.push([a[i],a[i+1]]); return o; };

/* =========================================================
   ZONES & LEVELS
   mode: read (say it / parent judges) · tap (hear a sound, tap the letter)
         flies (hear a word, catch the right butterfly) · pics (read a sentence, tap its picture) · build (hear a word, put the tiles in order)
   strict: no lenient matching (minimal-pair levels)
   ========================================================= */
/* ---------- zone 5: ear-training minimal pairs ---------- */
const EAR = {
  rl:   pairs(["rock","lock","rip","lip","red","led","rag","lag","rid","lid"]),
  tht:  pairs(["tin","thin","tick","thick","tree","three","tank","thank"]),
  vw:   pairs(["vet","wet","vest","west","vent","went"]),
  iee:  pairs(["ship","sheep","sit","seat","fit","feet","hit","heat","chip","cheap","bin","bean"]),
  au:   pairs(["cap","cup","bag","bug","hat","hut","ran","run","fan","fun","cat","cut"]),
  sz:   pairs(["sip","zip","bus","buzz","ice","eyes","price","prize"]),
  nl:   pairs(["pin","pill","ten","tell","win","will","bin","bill","fin","fill"]),
  magic:pairs(["cap","cape","hop","hope","pin","pine","kit","kite","not","note","tap","tape"]),
  final:pairs(["bee","beef","see","seed","row","rope","car","card","tea","team"]),
};
/* ---------- zone 6: phrases and sentences ---------- */
const SENT = {
  two:    ["red hat","big dog","hot sun","wet hen","hot pot","six pigs","ten pens","my bed","the fox","a bug"],
  phrase: ["a big pig","the red hen","a cat in a hat","I can hop","the sun is hot","a bug on a rug","I see a dog","a fox in a box","we can swim","the duck is wet"],
  short:  ["the cat sat on the mat","a pig can dig","the dog got wet","I can run and hop","the hen is in the pen",
           "a bug is on my leg","the man has a red cap","I had fun in the sun","the fox is in a box","I can sit on a big rug"],
  digraph:["the ship is big","a fish is in the dish","the frog can swim","a crab is on the rock","the king has a ring",
           "the duck is in the pond","I can clap and stomp","she has ten black socks","I will bring my drum","the chick is on the step"],
  long:   ["the goat is on the boat","I see a green tree","I like my bike","the cake is on the plate","the moon is up at night",
           "a snake is in the lake","the sheep can sleep","the boy has a toy","the cow is brown","the girl has a bird"],
  tricky: ["you are my best pal","we go to the park","she said no","do you like cake","I have a red car",
           "come and see me","the sun was hot","they are in the van","some of the cats are big","I have a pet dog"],
  // boss only: new sentences the child has not seen in earlier levels
  boss:   ["the red bus is fast","a duck can swim in the pond","the king has a big cake","I can see the moon at night",
           "she has a pink dress","the frog can jump on a log","we like to play in the rain","the boy and the girl can sing",
           "come and look at the ship","my cat is on the bed"],
};
/* read-and-pick: [sentence, right picture, [look-alike wrong pictures]] */
const PICS_SENT = {
  a:[["a cat in a box","🐱📦",["🐶📦","🐱🛏️"]], ["a dog on a bed","🐶🛏️",["🐱🛏️","🐶📦"]],
     ["a hen and an egg","🐔🥚",["🐸🥚","🐔🐟"]], ["a fox and a dog","🦊🐶",["🦊🐱","🐷🐶"]],
     ["a frog and a duck","🐸🦆",["🐸🐔","🐷🦆"]], ["a bug on a bed","🐛🛏️",["🐛📦","🐸🛏️"]],
     ["a cat and a rat","🐱🐀",["🐱🐶","🐶🐀"]], ["a pig and a hen","🐷🐔",["🐷🐮","🐸🐔"]],
     ["two pigs","🐷🐷",["🐷","🐷🐷🐷"]]],
  b:[["a goat in a boat","🐐⛵",["🐐🚗","🐑⛵"]], ["a bee on a tree","🐝🌳",["🐝🌸","🐞🌳"]],
     ["a snake and a cake","🐍🎂",["🐍🍎","🐌🎂"]], ["three dogs","🐶🐶🐶",["🐶","🐶🐶"]],
     ["a bee in the rain","🐝🌧️",["🐝☀️","🐞🌧️"]], ["the moon and a star","🌙⭐",["☀️⭐","🌙☁️"]],
     ["a girl on a bike","👧🚲",["👦🚲","👧🚗"]], ["a cow in the snow","🐮❄️",["🐮☀️","🐷❄️"]],
     ["the boy has a toy","👦🧸",["👧🧸","👦🍎"]]],
  c:[["a fish on a dish","🐟🍽️",["🐟🪣","🐸🍽️"]], ["a crab on the sand","🦀🏖️",["🦀🌳","🐢🏖️"]],
     ["a chick and a duck","🐤🦆",["🐤🐸","🐔🦆"]], ["the king has a ring","🤴💍",["🤴🎂","👸💍"]],
     ["a ship on the sea","🚢🌊",["🚗🌊","🚢❄️"]], ["a frog and a fish","🐸🐟",["🐸🐔","🦆🐟"]],
     ["she has a shell","👧🐚",["👦🐚","👧🍎"]], ["two ducks","🦆🦆",["🦆","🦆🦆🦆"]]],
  boss:[["a duck and a bee","🦆🐝",["🦆🐛","🐸🐝"]], ["two cats and a dog","🐱🐱🐶",["🐱🐶🐶","🐱🐱🐷"]],
        ["a sheep in the snow","🐑❄️",["🐑☀️","🐮❄️"]], ["a man in a car","👨🚗",["👨🚲","👧🚗"]],
        ["the cake is on the plate","🎂🍽️",["🍕🍽️","🎂📦"]]],
};

const ZONES = [
  { name:"เสียงตัวอักษร", desc:"เริ่มจาก s a t p i n ก็อ่านคำแรกได้แล้ว", levels:[
    { name:"s a t p i n", focus:"ฟังเสียงแล้วแตะ", tip:"ฟังเสียง แล้วแตะตัวที่ออกเสียงแบบนั้น", mode:"tap", letters:"satpin" },
    { name:"m d g o c k", focus:"ฟังเสียงแล้วแตะ", tip:"c กับ k ออกเสียงเหมือนกัน", mode:"tap", letters:"mdgock" },
    { name:"คำแรกของหนู", focus:"อ่านคำ 3 ตัว", tip:"แตะทีละตัวแล้วพูดเสียงต่อกัน", mode:"read",
      words:["sat","tap","pat","pin","tin","nap","map","dog","cat","sun","bus","hen"] },
    { name:"e u r h b f", focus:"ฟังเสียงแล้วแตะ", tip:"ฟังเสียง แล้วแตะตัวที่ถูก", mode:"tap", letters:"eurhbf" },
    { name:"l j v w x y z q", focus:"ฟังเสียงแล้วแตะ", tip:"v ฟันแตะปาก · w ห่อปาก", mode:"tap", letters:"ljvwxyzq" },
    { name:"ต่อคำ", focus:"ฟังคำ แล้วเรียงตัวอักษร", tip:"ฟังให้ดี แล้วแตะตัวอักษรตามลำดับ", mode:"build",
      words:["cat","dog","sun","pig","bus","hen","map","net"] },
    { name:"บอสโซน 1", focus:"คำผสมทั้งโซน", tip:"อ่านให้ครบเพื่อรับถ้วย", mode:"read", boss:true },
  ]},
  { name:"สระเสียงสั้น", desc:"a แอะ · e เอะ · i อิ · o เอาะ · u อะ", levels:[
    { name:"สระ a (แอะ)", focus:"-at -ap -ag -an", tip:"a อ้าปากกว้าง ยิ้ม 'แอะ'", mode:"read", words:["cat","hat","mat","map","cap","tap","tag","bag","rag","rat","ran","man"] },
    { name:"สระ e (เอะ)", focus:"-en -et -eg", tip:"e อ้าปากน้อยกว่า a 'เอะ'", mode:"read", words:["pen","hen","ten","men","met","net","wet","jet","pet","peg","leg","beg"] },
    { name:"สระ i (อิ)", focus:"-ig -ip -it -in", tip:"i สั้นๆ 'อิ'", mode:"read", words:["pig","big","dig","dip","lip","hip","hit","sit","pit","pin","tin","win"] },
    { name:"สระ o (เอาะ)", focus:"-og -ot -op", tip:"o 'เอาะ' (สำเนียงอเมริกันเป็น 'อ่า' ก็ได้)", mode:"read", words:["dog","log","fog","hog","hot","pot","dot","not","hop","top","mop","pop"] },
    { name:"สระ u (อะ)", focus:"-ug -ud -un", tip:"u สั้นๆ 'อะ'", mode:"read", words:["bug","hug","rug","mug","mud","bud","bun","sun","run","fun","gum"] },
    { name:"สระสั้นรวมมิตร", focus:"เปลี่ยนเฉพาะสระ", tip:"ดูตัวสีส้ม สระเปลี่ยน เสียงก็เปลี่ยน", mode:"read", strict:true,
      words:["hat","hit","hot","hut","nut","net","pet","pit","pot","pan","pen","pin"] },
    { name:"จับผีเสื้อ a / e", focus:"ฟังให้ออก แอะ หรือ เอะ", tip:"ฟังคำ แล้วจับผีเสื้อที่ถูก", mode:"flies", strict:true,
      pairs:pairs(["bat","bet","man","men","pan","pen","tan","ten","sat","set"]) },
    { name:"ต่อคำสระสั้น", focus:"ฟังคำ แล้วเรียงตัวอักษร", tip:"ฟังเสียงสระให้ดี", mode:"build", words:["hat","pen","pig","dog","bug","net","sit","mop","sun","map"] },
    { name:"บอสโซน 2", focus:"คำผสมทั้งโซน", tip:"อ่านให้ครบเพื่อรับถ้วย", mode:"read", boss:true },
  ]},
  { name:"เสียงคู่ & ควบกล้ำ", desc:"sh ch th wh ck · ควบ l r s · ng nk · ตัวสะกดคู่ · ll ss ff · x · -s", levels:[
    { name:"sh · ch · th · wh · ck", focus:"2 ตัว 1 เสียง", tip:"sh ห่อปาก · ch สั้นๆ · th แลบลิ้น", mode:"read", words:["ship","shop","chop","chip","chin","thin","thick","kick","duck","neck","when","whip"] },
    { name:"ควบ l", focus:"bl · cl · fl · gl · pl", tip:"พูดสองเสียงติดกันเร็วๆ", mode:"read", words:["lip","clip","flip","flap","clap","plan","plum","plug","glad","black","block","clock"] },
    { name:"ควบ r", focus:"br · cr · dr · fr · gr · tr", tip:"ตัวแรก + ร ม้วนลิ้น", mode:"read", words:["rib","crib","crab","grab","grin","grip","trip","trap","drop","drip","frog","brick"] },
    { name:"ควบ s", focus:"sn · sl · sk · sp · st · sw", tip:"ลาก ซ~ แล้วต่อทันที ไม่มี 'สะ'", mode:"read", words:["nap","snap","snip","slip","skip","skin","spin","spot","stop","step","swim"] },
    { name:"ng · nk", focus:"-ing -ink -ank -ang", tip:"ng ออกเสียง ง ทางจมูก", mode:"read", words:["sing","ring","king","wing","wink","pink","sink","sank","bank","bang","hang","song"] },
    { name:"ตัวสะกดคู่", focus:"-nd -nt -st -mp -lk", tip:"ออกเสียงท้ายให้ครบทั้งสองตัว", mode:"read", words:["hand","sand","band","bend","send","tent","test","nest","best","jump","lamp","milk"] },
    { name:"ll · ss · ff · zz", focus:"ตัวซ้ำ = เสียงเดียว", tip:"สองตัวเหมือนกัน ออกเสียงครั้งเดียว", mode:"read", words:["bell","well","tell","hill","fill","doll","kiss","miss","mess","puff","off","buzz"] },
    { name:"x ท้ายคำ", focus:"-ox -ix -ax", tip:"x ท้ายคำ = ค + ซ", mode:"read", words:["box","fox","ox","fix","mix","six","wax","sax"] },
    { name:"เติม -s", focus:"1 ตัว → หลายตัว", tip:"-s หลัง t p k = ซ · หลัง g d n = ซ (สั่น)", mode:"read", words:["cat","cats","cap","caps","duck","ducks","dog","dogs","bed","beds","pen","pens"] },
    { name:"จับผีเสื้อ sh / ch", focus:"ฟังให้ออก ชู่ว หรือ เชอะ", tip:"ฟังคำ แล้วจับผีเสื้อที่ถูก", mode:"flies", strict:true,
      pairs:pairs(["ship","chip","shop","chop","shin","chin","cash","catch"]) },
    { name:"ต่อคำควบกล้ำ", focus:"ฟังคำ แล้วเรียงตัวอักษร", tip:"ฟังเสียงต้นให้ครบ", mode:"build", words:["ship","chin","frog","crab","stop","swim","duck","ring"] },
    { name:"บอสโซน 3", focus:"คำผสมทั้งโซน", tip:"อ่านให้ครบเพื่อรับถ้วย", mode:"read", boss:true },
  ]},
  { name:"สระเสียงยาว", desc:"Magic e · ai ay · ee ea · igh · oa ow · oo ue · ow ou · oy oi · ar or ir ur", levels:[
    { name:"เสียง เอ", focus:"a_e · ai · ay", tip:"e ท้ายคำเงียบ แต่ทำให้ a ออกเสียง 'เอ'", mode:"read", words:["cap","cape","tape","game","gate","cake","snake","snail","tail","rain","train","play"] },
    { name:"เสียง อี", focus:"ee · ea", tip:"ee และ ea ออกเสียง 'อี' ยาวๆ", mode:"read", words:["bee","see","seed","feed","feet","meet","sheep","sleep","tea","sea","seal","leaf"] },
    { name:"เสียง ไอ", focus:"i_e · igh", tip:"i_e และ igh ออกเสียง 'ไอ'", mode:"read", words:["pin","pine","line","lime","time","bike","kite","five","hide","night","light","bright"] },
    { name:"เสียง โอ", focus:"o_e · oa · ow · old", tip:"o_e, oa, ow (snow) และ -old ออกเสียง 'โอ'", mode:"read", words:["hop","hope","rope","bone","cone","home","boat","goat","road","toad","snow","cold"] },
    { name:"เสียง อู / อุ", focus:"oo · ue · ook", tip:"oo ส่วนใหญ่ 'อู' แต่ book look ออกเสียง 'อุ'", mode:"read", words:["moon","noon","soon","spoon","pool","cool","food","boot","blue","glue","book","look"] },
    { name:"เสียง อาว", focus:"ow · ou", tip:"ow (cow) และ ou ออกเสียง 'อาว'", mode:"read", words:["cow","now","how","down","town","clown","out","shout","house","mouse"] },
    { name:"เสียง ออย", focus:"oy · oi", tip:"oy และ oi ออกเสียง 'ออย'", mode:"read", words:["boy","toy","joy","oil","boil","coin","soil","point"] },
    { name:"สระ + r", focus:"ar · or · ir · ur", tip:"r ทำให้เสียงสระเปลี่ยน", mode:"read", words:["car","star","farm","park","corn","horn","fork","bird","girl","shirt","burn","turn"] },
    { name:"ต่อคำสระยาว", focus:"ฟังคำ แล้วเรียงตัวอักษร", tip:"อย่าลืม e เงียบท้ายคำ", mode:"build", words:["cake","bike","rope","feet","boat","rain","moon","cow"] },
    { name:"บอสโซน 4", focus:"คำผสมทั้งโซน", tip:"อ่านให้ครบเพื่อรับถ้วย", mode:"read", boss:true },
  ]},
  { name:"ฝึกหู", desc:"คู่เสียงที่เด็กไทยสับสน: ฟังคำ แล้วจับผีเสื้อให้ถูกตัว", levels:[
    { name:"จับผีเสื้อ r / l", focus:"ร ม้วนลิ้น หรือ ล", tip:"r ม้วนลิ้น ไม่แตะ · l ปลายลิ้นแตะเหงือก", mode:"flies", strict:true, pairs:EAR.rl },
    { name:"จับผีเสื้อ th / t", focus:"แลบลิ้น หรือ ท", tip:"th แลบลิ้น · t ไม่แลบ", mode:"flies", strict:true, pairs:EAR.tht },
    { name:"จับผีเสื้อ v / w", focus:"ฟันแตะปาก หรือ ห่อปาก", tip:"v ฟันแตะปาก · w ห่อปาก", mode:"flies", strict:true, pairs:EAR.vw },
    { name:"จับผีเสื้อ i / ee", focus:"อิ สั้น หรือ อี ยาว", tip:"ship สั้นๆ 'อิ' · sheep ยาวๆ 'อี'", mode:"flies", strict:true, pairs:EAR.iee },
    { name:"จับผีเสื้อ a / u", focus:"แอะ หรือ อะ", tip:"a อ้าปากกว้าง ยิ้ม · u ปากไม่กว้าง 'อะ'", mode:"flies", strict:true, pairs:EAR.au },
    { name:"จับผีเสื้อ s / z", focus:"ซ หรือ ซ สั่น", tip:"s เสียงงู ssss · z เสียงผึ้ง zzzz คอสั่น", mode:"flies", strict:true, pairs:EAR.sz },
    { name:"จับผีเสื้อ ท้าย n / l", focus:"น หรือ ล ท้ายคำ", tip:"l ท้ายคำ ลิ้นแตะค้างไว้ ไม่ใช่ น", mode:"flies", strict:true, pairs:EAR.nl },
    { name:"จับผีเสื้อ สั้น / ยาว", focus:"มี magic e ไหม", tip:"มี e ท้ายคำ สระจะยาว: cap → cape", mode:"flies", strict:true, pairs:EAR.magic },
    { name:"จับผีเสื้อ เสียงท้าย", focus:"มีหรือไม่มีเสียงท้าย", tip:"ฟังตอนจบคำให้ดี bee กับ beef ต่างกัน", mode:"flies", strict:true, pairs:EAR.final },
    { name:"พูดคู่เสียง", focus:"อ่านให้สองคำต่างกัน", tip:"อ่านเป็นคู่ ทำปากให้สองคำต่างกัน", mode:"read", strict:true,
      words:["road","load","free","three","vest","west","sheep","ship","bag","bug"] },
    { name:"เสียงท้ายห้ามหาย", focus:"p/t · g/ck · d/t ท้ายคำ", tip:"เสียงท้ายต่างกันนิดเดียว อ่านให้ชัด: cap กับ cat", mode:"read", strict:true,
      words:["cap","cat","bag","back","pig","pick","bed","bet","dog","dock"] },
    { name:"บอสฝึกหู", focus:"คู่เสียงผสมทั้งโซน", tip:"จับผีเสื้อให้ครบเพื่อรับถ้วย", mode:"flies", strict:true, boss:true, pairs:Object.values(EAR).flat() },
  ]},
  { name:"อ่านวลีและประโยค", desc:"คำพิเศษ · วลีสั้น · ประโยค · อ่านแล้วเลือกรูป", levels:[
    { name:"คำพิเศษ 1", focus:"อ่านทั้งคำ ไม่ต้องสะกด", tip:"คำพวกนี้จำทั้งคำเลย", mode:"read", tricky:true, hints:"always",
      words:["the","a","I","to","is","he","she","we","my","you","was","said"] },
    { name:"คำพิเศษ 2", focus:"อ่านทั้งคำ ไม่ต้องสะกด", tip:"o หรือ e ท้ายคำสั้นๆ ออกเสียงยาว: go โก · me มี", mode:"read", tricky:true, hints:"always",
      words:["are","of","do","go","no","so","me","be","they","come","some","have"] },
    { name:"วลี 2 คำ", focus:"อ่านสองคำต่อกัน", tip:"อ่านทีละคำ แล้วอ่านรวดเดียว", mode:"read", phrase:true, words:SENT.two },
    { name:"อ่านวลี", focus:"3–5 คำ", tip:"อ่านทีละคำ แล้วอ่านรวดเดียว", mode:"read", phrase:true, words:SENT.phrase },
    { name:"อ่านแล้วเลือกรูป 1", focus:"อ่านเอง แล้วแตะรูปที่ตรง", tip:"อ่านให้ครบทุกคำก่อนเลือกรูป", mode:"pics", items:PICS_SENT.a },
    { name:"ประโยคสระสั้น", focus:"ประโยคคำ 3 ตัว", tip:"ชี้นิ้วทีละคำ แล้วอ่านให้ลื่น", mode:"read", phrase:true, words:SENT.short },
    { name:"ประโยคเสียงคู่ & ควบ", focus:"sh ch th · ควบกล้ำ · ng", tip:"ระวังเสียงคู่และเสียงควบ", mode:"read", phrase:true, words:SENT.digraph },
    { name:"อ่านแล้วเลือกรูป 2", focus:"เสียงคู่ & ควบ", tip:"รูปที่คล้ายกันหลอกตา อ่านให้ครบนะ", mode:"pics", items:PICS_SENT.c },
    { name:"ประโยคสระยาว", focus:"magic e · ee · oa · igh · oy", tip:"มองหาสระยาวในแต่ละคำ", mode:"read", phrase:true, words:SENT.long },
    { name:"อ่านแล้วเลือกรูป 3", focus:"สระยาว", tip:"รูปที่คล้ายกันหลอกตา อ่านให้ครบนะ", mode:"pics", items:PICS_SENT.b },
    { name:"ประโยคคำพิเศษ", focus:"ประโยคที่มีคำพิเศษ", tip:"คำพิเศษอ่านทั้งคำ คำอื่นสะกดได้", mode:"read", phrase:true, words:SENT.tricky },
    { name:"บอสประโยค", focus:"ประโยคใหม่ + เลือกรูป", tip:"ประโยคใหม่ทั้งหมด อ่านให้ครบเพื่อรับถ้วย", mode:"mix", phrase:true, boss:true,
      words:SENT.boss, items:PICS_SENT.boss },
  ]},
];

// whole-word Thai readings for tricky words
const TRICKY = {are:"อาร์", of:"อัฟ (v สั่น)", do:"ดู", go:"โก", no:"โน", so:"โซ", me:"มี", be:"บี", they:"เดย์ (แลบลิ้น)", come:"คัม", some:"ซัม", have:"แฮฟ (v สั่น)", the:"เดอะ (แลบลิ้น)", a:"อะ", I:"ไอ", to:"ทู", is:"อิซ (สั่น)", he:"ฮี", she:"ชี", we:"วี", my:"มาย", you:"ยู", was:"วอซ", said:"เซ็ด"};

const PICS = {
  sat:"🪑",tap:"🚰",pat:"🤚",pin:"📌",tin:"🥫",nap:"😴",map:"🗺️",dog:"🐶",cat:"🐱",sun:"☀️",bus:"🚌",hen:"🐔",net:"🥅",
  hat:"🎩",mat:"🧘",cap:"🧢",tag:"🏷️",bag:"👜",rat:"🐀",ran:"🏃",man:"👨",
  pen:"🖊️",ten:"🔟",men:"👬",met:"🤝",wet:"💦",jet:"✈️",pet:"🐕",peg:"📎",leg:"🦵",beg:"🙏",
  pig:"🐷",big:"🐘",dig:"⛏️",dip:"🥣",lip:"👄",hip:"💃",hit:"🏏",sit:"🪑",pit:"🕳️",win:"🏆",
  log:"🪵",fog:"🌫️",hog:"🐗",hot:"🔥",pot:"🍲",dot:"⚫",not:"🚫",hop:"🐇",top:"🔝",mop:"🧹",pop:"🎈",
  bug:"🐛",hug:"🤗",rug:"🧶",mug:"☕",mud:"🟤",bud:"🌱",bun:"🍞",run:"🏃",fun:"🎉",gum:"🍬",hut:"🛖",nut:"🥜",pan:"🍳",
  ship:"🚢",shop:"🏪",chop:"🪓",chip:"🍟",chin:"🧔",thin:"🥢",thick:"📚",kick:"⚽",duck:"🦆",neck:"🦒",when:"⏰",whip:"🍦",
  clip:"📎",flip:"🤸",flap:"🦅",clap:"👏",plan:"📝",plum:"🍑",plug:"🔌",glad:"😊",black:"⚫",block:"🧱",clock:"⏰",
  rib:"🍖",crib:"🛏️",crab:"🦀",grab:"🤲",grin:"😁",grip:"✊",trip:"🧳",trap:"🪤",drop:"💧",drip:"🚰",frog:"🐸",brick:"🧱",
  snap:"🫰",snip:"✂️",slip:"🍌",skip:"⏭️",skin:"🖐️",spin:"🌀",spot:"🔴",stop:"🛑",step:"👣",swim:"🏊",
  sing:"🎤",ring:"💍",king:"🤴",wing:"🪽",wink:"😉",pink:"🩷",sink:"🚰",sank:"⚓",bank:"🏦",bang:"💥",hang:"🧥",song:"🎵",
  hand:"✋",sand:"🏖️",band:"🎺",bend:"↪️",send:"📤",tent:"⛺",test:"📝",nest:"🪺",best:"🥇",jump:"🦘",lamp:"💡",milk:"🥛",
  bell:"🔔",well:"🪣",tell:"🗣️",hill:"⛰️",fill:"🫗",doll:"🪆",kiss:"💋",miss:"🎯",mess:"🧦",puff:"💨",off:"📴",buzz:"🐝",
  zip:"🤐",ice:"🧊",eyes:"👀",prize:"🏆",price:"🏷️",back:"🔙",pick:"⛏️",dock:"⚓",free:"🆓",
  box:"📦",fox:"🦊",ox:"🐂",fix:"🔧",mix:"🥣",six:"6️⃣",wax:"🕯️",sax:"🎷",
  bed:"🛏️",cats:"🐱🐱",caps:"🧢🧢",ducks:"🦆🦆",dogs:"🐶🐶",beds:"🛏️🛏️",pens:"🖊️🖊️",
  bat:"🦇",bet:"🤝",set:"🍽️",tan:"🏖️",rock:"🪨",lock:"🔒",rip:"✂️",red:"🔴",led:"💡",lag:"🐢",rid:"🧹",lid:"🫙",
  tick:"✔️",tree:"🌳",three:"3️⃣",tank:"🛢️",thank:"🙏",vet:"🩺",vest:"🦺",west:"🧭",vent:"🌬️",went:"🚶",vow:"💍",wow:"🤩",
  shin:"🦵",cash:"💵",catch:"🧤",bee:"🐝",see:"👀",seed:"🌱",car:"🚗",card:"🃏",star:"⭐",start:"🏁",no:"🙅",note:"🎵",
  cape:"🦸",tape:"📼",game:"🎮",gate:"🚪",cake:"🎂",snake:"🐍",snail:"🐌",tail:"🐒",rain:"🌧️",train:"🚆",play:"🎲",
  feed:"🍼",feet:"🦶",meet:"🤝",sheep:"🐑",sleep:"😴",tea:"🍵",sea:"🌊",seal:"🦭",leaf:"🍃",
  pine:"🌲",line:"➖",lime:"🍋",time:"⏰",bike:"🚲",kite:"🪁",five:"5️⃣",hide:"🙈",night:"🌙",light:"💡",bright:"🔆",
  hope:"🌈",rope:"🪢",bone:"🦴",cone:"🍦",home:"🏠",boat:"⛵",goat:"🐐",road:"🛣️",toad:"🐸",snow:"❄️",cold:"🥶",
  moon:"🌙",noon:"🕛",soon:"⏳",spoon:"🥄",pool:"🏊",cool:"😎",food:"🍱",boot:"👢",blue:"🔵",glue:"🧴",book:"📖",look:"👀",
  cow:"🐮",now:"⏱️",how:"❓",down:"⬇️",town:"🏘️",clown:"🤡",out:"🚪",shout:"📢",house:"🏠",mouse:"🐭",
  boy:"👦",toy:"🧸",joy:"🥳",oil:"🛢️",boil:"♨️",coin:"🪙",soil:"🪴",point:"👉",
  farm:"🚜",park:"🏞️",corn:"🌽",horn:"📯",fork:"🍴",bird:"🐦",girl:"👧",shirt:"👕",burn:"🔥",turn:"↩️"
};

// homophones / spellings the recogniser returns — never the errors Thai learners make
const ALIASES = {
  cat:["kat"], red:["read"], led:["lead"], sun:["son"], wet:["whet"], ten:["10"], two:["to","too"],
  I:["i","eye","aye"], to:["two","too"], we:["wee"], you:["u"], be:["bee"], bee:["be","b"], see:["sea","c"], sea:["see","c"],
  tea:["tee","t"], meet:["meat"], feet:["feat"], tail:["tale"], night:["knight"], no:["know"], road:["rode","rowed"],
  toad:["towed","toed"], blue:["blew"], boy:["buoy"], six:["sicks"], sax:["sacks"], wax:["whacks"], beet:["beat"],
  seed:["cede"], hi:["high"], plum:["plumb"], jet:["jett"], kiss:["kis"],
  ox:["ocks"], hole:["whole"], one:["won"], hear:["here"], knot:["not"], not:["knot"], sell:["cell"],
  is:["iz"], was:["wuz"], said:["sed"], my:["mi"], he:["hee"], the:["thee","duh"]
};

const SHOP = [
  {slot:"hat", ic:"🧢", nm:"หมวกแก๊ป", price:60},  {slot:"hat", ic:"🎀", nm:"โบว์", price:100},
  {slot:"hat", ic:"🌸", nm:"ดอกไม้", price:150},   {slot:"hat", ic:"🎩", nm:"หมวกมายากล", price:220},
  {slot:"hat", ic:"👒", nm:"หมวกปีกกว้าง", price:300}, {slot:"hat", ic:"⛑️", nm:"หมวกกู้ภัย", price:400},
  {slot:"hat", ic:"🎓", nm:"หมวกบัณฑิต", price:600}, {slot:"hat", ic:"👑", nm:"มงกุฎ", price:1200},
  {slot:"face", ic:"🕶️", nm:"แว่นกันแดด", price:180}, {slot:"face", ic:"👓", nm:"แว่นเรียนเก่ง", price:280}, {slot:"face", ic:"🥽", nm:"แว่นดำน้ำ", price:450},
  {slot:"pond", ic:"🪷", nm:"ดอกบัว", price:80}, {slot:"pond", ic:"🦆", nm:"เป็ดน้อย", price:160}, {slot:"pond", ic:"🐢", nm:"เต่า", price:260},
  {slot:"pond", ic:"🦋", nm:"ผีเสื้อ", price:380}, {slot:"pond", ic:"🌈", nm:"รุ้ง", price:550}, {slot:"pond", ic:"⛲", nm:"น้ำพุ", price:800},
  {slot:"pond", ic:"🐉", nm:"มังกรเฝ้าบึง", price:1500},
  {slot:"face", ic:"🤿", nm:"ชุดดำน้ำ", price:900}, {slot:"hat", ic:"🦄", nm:"เขายูนิคอร์น", price:2000},
  {slot:"pond", ic:"🏰", nm:"ปราสาท", price:2500}, {slot:"pond", ic:"🚀", nm:"จรวด", price:3500}, {slot:"pond", ic:"🌋", nm:"ภูเขาไฟ", price:5000}
];
const COIN = {word:5, first:2, combo:5, star:5, boss:40};
const DAILY_GOAL = 10;

// praise the effort, not the child · misses blame the frog's ears, never the child
const PRAISE = ["ตั้งใจอ่านดีมาก!","ค่อยๆ สะกดจนอ่านได้ เยี่ยม!","ไม่ยอมแพ้เลย สุดยอด!","อ่านออกเสียงชัดมาก!","ใช้เสียงที่เรียนมาได้เก่งมาก!","Great try!","You did it!"];
const PRAISE_EAR  = ["หูไวมาก!","ฟังเก่งมาก!","หูดีสุดๆ!","จับถูกตัวเลย!","ฟังออกแล้ว เยี่ยม!"];
const PRAISE_PICS = ["อ่านแล้วเข้าใจเลย เก่งมาก!","อ่านครบทุกคำ เยี่ยม!","เลือกถูกรูปเลย!","อ่านเข้าใจ สุดยอด!"];
const EN_PRAISE_EAR = ["Good listening!","Great ears!","You got it!","Yay!"];
const EN_PRAISE = ["Great job!","You did it!","Well done!","Nice reading!","Yay!"];
const RETRY = ["ลองอีกครั้งนะ ค่อยๆ อ่าน","ฟังเต่า 🐢 แล้วพูดตามกันนะ","อ่านพร้อมกันกับผู้ใหญ่ได้เลย","หูกบอาจไม่ได้ยินชัด ลองพูดดังๆ อีกทีนะ"];
