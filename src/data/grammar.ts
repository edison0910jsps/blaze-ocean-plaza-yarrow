export type Quiz = {
  q: string;
  choices: string[];
  answer: number;
  why: string;
};

export type Block =
  | { kind: "p"; text: string }
  | { kind: "formula"; lines: string[] }
  | { kind: "ex"; en: string; zh: string }
  | { kind: "note"; text: string }
  | { kind: "table"; head: string[]; rows: string[][] };

export type Section = {
  id: string;
  code: string;
  title: string;
  blocks: Block[];
  quiz: Quiz;
};

export type Topic = {
  id: string;
  title: string;
  en: string;
  summary: string;
  sections: Section[];
};

function sec(
  topicId: string,
  code: string,
  title: string,
  blocks: Block[],
  quiz: Quiz,
): Section {
  return { id: `${topicId}-${code.toLowerCase()}`, code, title, blocks, quiz };
}

export const topics: Topic[] = [
  {
    id: "nouns",
    title: "名詞",
    en: "Nouns",
    summary: "可數與不可數、數量說法，以及 ’s / of 所有格。",
    sections: [
      sec(
        "nouns",
        "A1",
        "可數名詞",
        [
          {
            kind: "p",
            text: "可以一個一個數的名詞是可數名詞。單數前面要有冠詞、指示詞或所有格，不能光禿禿放著。",
          },
          {
            kind: "formula",
            lines: ["a + 子音音開頭", "an + 母音音開頭", "複數：一般 +s；s/x/ch/sh +es；子音+y → ies；f/fe → ves"],
          },
          { kind: "ex", en: "a map / an egg / an hour / a university", zh: "看的是發音，不是字母。hour 的 h 不發音，所以用 an。" },
          { kind: "ex", en: "knife → knives, city → cities, bus → buses", zh: "規則變化。knife 去 fe 加 ves。" },
          {
            kind: "note",
            text: "不規則複數要整組背：man/men、woman/women、child/children、foot/feet、tooth/teeth、mouse/mice、goose/geese。單複數同形：sheep、fish、deer、Chinese、Japanese。",
          },
        ],
        {
          q: "桌上有一顆蛋。There is ____ egg on the table.",
          choices: ["a", "an", "any", "some"],
          answer: 1,
          why: "egg 開頭是母音音 /e/，單數可數用 an。",
        },
      ),
      sec(
        "nouns",
        "A2",
        "不可數名詞",
        [
          {
            kind: "p",
            text: "無法一個一個數、沒有複數形的名詞，前面不加 a/an，字尾也不加 s。",
          },
          {
            kind: "formula",
            lines: ["some / much / a little + 不可數", "little = 幾乎沒有", "單位 + of + 不可數：a bowl of rice"],
          },
          { kind: "ex", en: "I need some information.", zh: "information 不可數，不能說 an information 或 informations。" },
          { kind: "ex", en: "There is a bottle of milk in the fridge.", zh: "要說「多少」時，用容器或單位來數。" },
          {
            kind: "note",
            text: "advice、homework、news、furniture、money、music 都當單數。The news is surprising. 不是 are。",
          },
        ],
        {
          q: "選出正確的一句。",
          choices: [
            "She gave me an advice.",
            "She gave me some advices.",
            "She gave me a piece of advice.",
            "She gave me many advice.",
          ],
          answer: 2,
          why: "advice 不可數。要數「一則」時用 a piece of advice。",
        },
      ),
      sec(
        "nouns",
        "A3",
        "名詞所有格",
        [
          {
            kind: "table",
            head: ["情況", "寫法", "例子"],
            rows: [
              ["單數或非 s 結尾", "+ 's", "the boy's bag / children's books"],
              ["複數且字尾是 s", "+ '", "the students' lockers"],
              ["兩人共同擁有", "A and B's", "Amy and Ben's mother（同一位媽媽）"],
              ["各自擁有", "A's and B's", "Amy's and Ben's mothers（兩位媽媽）"],
              ["無生命", "the N of the N", "the door of the classroom"],
            ],
          },
          { kind: "ex", en: "today's quiz / a week's holiday", zh: "時間、距離、金額也可以用 's。" },
          { kind: "note", text: "無生命的東西優先用 of。不要寫 the classroom's door，除非題目特別允許習慣用法。" },
        ],
        {
          q: "Tom 和 Jerry 共用一間房。This is ____ room.",
          choices: ["Tom's and Jerry's", "Tom and Jerry's", "Tom and Jerry", "Toms and Jerrys"],
          answer: 1,
          why: "同一樣東西由兩人共同擁有，只在最後一個名字加 's。",
        },
      ),
    ],
  },
  {
    id: "pronouns",
    title: "代名詞",
    en: "Pronouns",
    summary: "指示、人稱、所有格、不定、反身，以及關係代名詞的入口。",
    sections: [
      sec(
        "pronouns",
        "B1",
        "指示與人稱",
        [
          {
            kind: "table",
            head: ["", "近", "遠"],
            rows: [
              ["單數", "this", "that"],
              ["複數", "these", "those"],
            ],
          },
          {
            kind: "p",
            text: "回答時不要再重複 this/that。單數用 it，複數用 they。人稱代名詞當主詞用主格，當受詞用受格。",
          },
          {
            kind: "table",
            head: ["主格", "受格"],
            rows: [
              ["I / you / he / she / it / we / they", "me / you / him / her / it / us / them"],
            ],
          },
          { kind: "ex", en: "A: Are these your pens? B: Yes, they are.", zh: "these 在答句改成 they。" },
          { kind: "ex", en: "She loves me, and I love her.", zh: "動詞後面是受格，不是 I / she。" },
        ],
        {
          q: "A: Is that your jacket? B: Yes, ____ is.",
          choices: ["that", "it", "they", "this"],
          answer: 1,
          why: "指示代名詞在答句用 it（單數）或 they（複數）代替。",
        },
      ),
      sec(
        "pronouns",
        "B2",
        "所有格代名詞",
        [
          {
            kind: "p",
            text: "所有格有兩種。一種像形容詞，後面一定接名詞；一種本身就是名詞，用來避免重複。",
          },
          {
            kind: "table",
            head: ["後面要接名詞", "本身就是名詞"],
            rows: [
              ["my / your / his / her / its / our / their", "mine / yours / his / hers / ours / theirs"],
            ],
          },
          { kind: "ex", en: "This is my pen. Yours is over there.", zh: "Yours = your pen，後面不再加 pen。" },
          { kind: "note", text: "its 是「它的」，it's 是 it is。所有格名詞性不要再加名詞：不能說 yours pen。" },
        ],
        {
          q: "Look at that woman's eyes. They are more beautiful than ____.",
          choices: ["yours", "your", "you", "yourself"],
          answer: 0,
          why: "than 後面拿來比的是「眼睛」，要用不接名詞的所有格代名詞 yours，等於 your eyes。",
        },
      ),
      sec(
        "pronouns",
        "B3",
        "不定與反身",
        [
          {
            kind: "formula",
            lines: [
              "兩個：one … the other",
              "三個以上：one … another … the others",
              "someone / everybody / nothing 視為單數",
              "複合不定代名詞 + 形容詞後置：something new",
            ],
          },
          { kind: "ex", en: "Everyone is here.", zh: "everyone 當單數，動詞用 is。" },
          { kind: "ex", en: "I did the job by myself.", zh: "by + 反身代名詞 = 獨自。主詞和受詞是同一人才用反身。" },
          { kind: "note", text: "不要寫 He hurt him 來表示他自己受傷，那是傷到另一個男生。應寫 He hurt himself。" },
        ],
        {
          q: "There's nothing wrong ____ the clock.",
          choices: ["with", "of", "to", "for"],
          answer: 0,
          why: "wrong with 是固定搭配，表示「……有問題」。形容詞放在 nothing 後面。",
        },
      ),
      sec(
        "pronouns",
        "B4",
        "關係代名詞速記",
        [
          {
            kind: "table",
            head: ["人", "物", "人與物"],
            rows: [["who / that", "which / that", "that"]],
          },
          {
            kind: "p",
            text: "whose 表示「誰的」，後面直接接名詞。what 等於 the thing(s) which，前面不再放先行詞。完整的形容詞子句在「子句」站。",
          },
          { kind: "ex", en: "The boy who sits next to me is Ken.", zh: "who 代替 boy，在子句裡當主詞。" },
          { kind: "ex", en: "I don't understand what he said.", zh: "what 前面沒有先行詞。" },
        ],
        {
          q: "No one understands ____ the man said.",
          choices: ["what", "which", "that", "who"],
          answer: 0,
          why: "前面沒有先行詞，又指「所說的事情」，用 what。",
        },
      ),
    ],
  },
  {
    id: "preps",
    title: "介系詞",
    en: "Prepositions",
    summary: "地方、時間，以及會考最常考的介系詞片語。",
    sections: [
      sec(
        "preps",
        "C1",
        "地方與時間",
        [
          {
            kind: "table",
            head: ["地方", "用法"],
            rows: [
              ["at", "小地點：at school、at the door"],
              ["in", "大地點、內部：in Taiwan、in the box"],
              ["on", "表面、樓層：on the desk、on the second floor"],
              ["above / below", "不接觸的上方 / 下方"],
              ["over / under", "正上方 / 正下方"],
              ["in front of / behind", "前面 / 後面"],
              ["next to / beside", "旁邊"],
              ["between / among", "兩者之間 / 三者以上之間"],
            ],
          },
          {
            kind: "formula",
            lines: ["at + 時刻", "on + 星期、日期", "in + 月、季節、年、上午下午"],
          },
          { kind: "ex", en: "at 7:30 / on Friday / in March / in the morning", zh: "範圍越小越用 at，特定一天用 on，較長時段用 in。" },
          {
            kind: "note",
            text: "this、last、next、every 開頭的時間片語不加介系詞：this morning、last night、every year。in class 是「上課中」，in my class 是「在我的班上」。",
          },
        ],
        {
          q: "The concert is ____ the evening of June 23.",
          choices: ["in", "on", "at", "by"],
          answer: 1,
          why: "雖然 evening 平常配 in，但後面有明確日期 June 23，改用 on。",
        },
      ),
      sec(
        "preps",
        "C2",
        "常用介系詞",
        [
          {
            kind: "table",
            head: ["介系詞", "意思"],
            rows: [
              ["by", "藉由；在旁邊；被（被動）"],
              ["with / without", "用工具、帶有特徵 / 沒有"],
              ["for", "為了；給；一段時間"],
              ["to", "朝向；對……"],
              ["about", "關於"],
              ["from … to", "從……到……"],
              ["as", "當作；以……身分"],
            ],
          },
          { kind: "ex", en: "She talked to the girl with big eyes.", zh: "with 修飾 the girl，是「有大眼睛的女孩」，不是修飾動詞。" },
          { kind: "ex", en: "He goes to school by bus.", zh: "交通工具用 by + 不加冠詞的名詞。步行是 on foot。" },
        ],
        {
          q: "We talked ____ the phone ____ twenty minutes.",
          choices: ["on; for", "in; at", "by; in", "with; at"],
          answer: 0,
          why: "on the phone 是固定片語；一段時間用 for。",
        },
      ),
    ],
  },
  {
    id: "verbs",
    title: "動詞",
    en: "Verbs",
    summary: "be、助動詞、一般動詞，以及授與、連綴、使役、感官、花費、情緒。",
    sections: [
      sec(
        "verbs",
        "D1",
        "be 動詞",
        [
          {
            kind: "table",
            head: ["", "現在", "過去"],
            rows: [
              ["I", "am", "was"],
              ["he / she / it", "is", "was"],
              ["you / we / they", "are", "were"],
            ],
          },
          {
            kind: "formula",
            lines: [
              "肯定：S + be + …",
              "否定：S + be + not",
              "Yes/No：Be + S …?  肯定 Yes, S + be.　否定 No, S + be not.",
              "Wh-：Wh- + be + S …?  直接答事實，不必先 Yes/No。",
            ],
          },
          { kind: "ex", en: "A: Was he sad? B: Yes, he was.", zh: "問句的 was 在回答時留在主詞後面。" },
          { kind: "note", text: "am not 不能縮成 amn't。I am 的附加問句用 aren't I。" },
        ],
        {
          q: "A: Where ____ they last night? B: They ____ at the library.",
          choices: ["were; were", "was; was", "did; were", "were; did"],
          answer: 0,
          why: "they 的過去 be 是 were。地點用 be，不加 did。",
        },
      ),
      sec(
        "verbs",
        "D2",
        "助動詞與一般動詞",
        [
          {
            kind: "formula",
            lines: [
              "do / does / did + 原形",
              "can / could / may / might / must / should / will + 原形",
              "have / has + p.p.（現在完成）",
              "現在式第三人稱單數：大多數 +s；ch/sh/s/x/o +es；子音+y → ies",
            ],
          },
          { kind: "ex", en: "Does she like tea? Yes, she does.", zh: "有 does 就不把動詞再加 s。" },
          { kind: "ex", en: "He teaches math. She watched a movie yesterday.", zh: "現在第三人稱加 es；過去式規則動詞加 ed。" },
          {
            kind: "note",
            text: "who / what 當主詞時，現在式直接用第三人稱，不加 do：Who teaches you English? 常考不規則過去：go/went、come/came、buy/bought、see/saw、take/took、make/made。",
          },
        ],
        {
          q: "Who ____ the window just now?",
          choices: ["breaks", "broke", "did break", "broken"],
          answer: 1,
          why: "who 是主詞，just now 表過去，直接用過去式 broke，不必 did。",
        },
      ),
      sec(
        "verbs",
        "D3",
        "授與、連綴、使役",
        [
          {
            kind: "formula",
            lines: [
              "授與：V + 人 + 物　＝　V + 物 + to/for + 人",
              "give / lend / send / show / tell → to",
              "buy / cook / make → for",
              "連綴：be / become / get / look / smell / taste / sound + 形容詞",
              "使役：make / have / let + 受詞 + 原形",
            ],
          },
          { kind: "ex", en: "Please give it to him.", zh: "物是代名詞時，只能用「物 + to + 人」，不能 say give him it。" },
          { kind: "ex", en: "The soup smells great. It makes me hungry.", zh: "smell 後面接形容詞；make 後面的動詞用原形。" },
          { kind: "note", text: "make 的被動要補 to：They were made to practice. have / let 通常不用這種被動。" },
        ],
        {
          q: "Mom bought a new glove ____ me, and it makes me ____ happy.",
          choices: ["to; feel", "for; feel", "for; to feel", "to; to feel"],
          answer: 1,
          why: "buy 用 for 人。make + 受詞 + 原形，不加 to。",
        },
      ),
      sec(
        "verbs",
        "D4",
        "感官、花費、情緒",
        [
          {
            kind: "formula",
            lines: [
              "感官 see / hear / watch / feel + 受詞 + 原形（全過）/ V-ing（進行中）/ p.p.（被動）",
              "人 spend 時間/金錢 V-ing 或 on 物",
              "人 pay 金錢 for 物",
              "It takes 人 時間 to V",
              "物 cost 人 金錢",
              "情緒：事物 + V；人 + be p.p.；事物 + be V-ing",
            ],
          },
          { kind: "ex", en: "We saw the mailman bitten by the dog.", zh: "郵差是被咬，所以用過去分詞 bitten。" },
          { kind: "ex", en: "I spent an hour cleaning the room. The ticket cost me NT$300.", zh: "spend 的主詞是人，cost 的主詞是物。" },
          {
            kind: "note",
            text: "bored / boring、excited / exciting、interested / interesting 成對記。人用過去分詞，事物用現在分詞。scare 不說 scaring，事物用 scary。",
          },
        ],
        {
          q: "The cellphone ____ me NT$8,000, and I am ____ in its camera.",
          choices: ["spent; interesting", "cost; interested", "paid; interesting", "took; interested"],
          answer: 1,
          why: "價錢的主詞是手機，用 cost。人感到興趣用 interested in。",
        },
      ),
    ],
  },
  {
    id: "conjunctions",
    title: "連接詞",
    en: "Conjunctions",
    summary: "對等連接詞、相關連接詞，以及 because / if / although / when。",
    sections: [
      sec(
        "conjunctions",
        "E1",
        "對等與相關",
        [
          {
            kind: "table",
            head: ["連接詞", "功能"],
            rows: [
              ["and", "而且，前後語氣順"],
              ["but", "但是，語氣轉折"],
              ["or", "或者；否則"],
              ["so", "所以，表結果"],
              ["either A or B", "兩者之一"],
              ["neither A nor B", "兩者都不"],
              ["not only A but also B", "不但……而且"],
            ],
          },
          { kind: "ex", en: "Hurry up, or we'll miss the train.", zh: "or 也可以表示「否則」。" },
          {
            kind: "note",
            text: "either…or、neither…nor、not only…but also 的動詞跟靠近的那個主詞一致。Neither you nor he is late.",
          },
        ],
        {
          q: "____ you ____ he has to mop the floor. It's one person's job.",
          choices: ["Both; and", "Neither; nor", "Either; or", "Not only; but also"],
          answer: 2,
          why: "只要其中一人拖地。Both…and 是兩人都要，動詞也會用複數，和 has 不合。",
        },
      ),
      sec(
        "conjunctions",
        "E2",
        "從屬連接詞",
        [
          {
            kind: "formula",
            lines: [
              "because 原因：不能和 so 同時出現",
              "(al)though 讓步：不能和 but 同時出現",
              "if / when / before / after / until：表未來時，從屬子句用現在式",
            ],
          },
          { kind: "ex", en: "Because I was sick, I stayed home.", zh: "已有 because，就不要再加 so。" },
          { kind: "ex", en: "If it rains tomorrow, we will stay home.", zh: "明天的事，if 子句仍用 rains，will 放在主要子句。" },
          { kind: "note", text: "however 也表轉折，但它是副詞，要另起一句或加分號，不能當連接詞黏住兩個子句。" },
        ],
        {
          q: "We'll leave as soon as the rain ____.",
          choices: ["will stop", "stops", "stopped", "stopping"],
          answer: 1,
          why: "as soon as 引導的時間子句若指未來，動詞用現在式代替未來式。",
        },
      ),
    ],
  },
  {
    id: "adjectives",
    title: "形容詞",
    en: "Adjectives",
    summary: "位置、數量、比較級與最高級，以及分詞當形容詞。",
    sections: [
      sec(
        "adjectives",
        "F1",
        "位置與數量",
        [
          {
            kind: "formula",
            lines: [
              "放名詞前：主觀 → 大小 → 新舊 → 形狀 → 顏色 → 來源 → 材質",
              "放 be / 連綴動詞後：說明主詞",
              "放受詞後：說明受詞",
              "something / anything / nothing + 形容詞",
            ],
          },
          { kind: "ex", en: "a pretty big round wooden table", zh: "主觀 pretty 在大小 big 之前，材質 wooden 靠近名詞。" },
          {
            kind: "table",
            head: ["可數", "不可數"],
            rows: [
              ["many / a few / several / few", "much / a little / little"],
              ["a few、a little = 有一些", "few、little = 幾乎沒有"],
            ],
          },
          { kind: "note", text: "some 用在肯定句，以及期待對方說好的問句：Would you like some tea? any 用在否定與一般疑問。" },
        ],
        {
          q: "There are ____ poor children who have ____ food.",
          choices: ["a little; few", "few; little", "little; few", "a few; many"],
          answer: 1,
          why: "children 可數，幾乎沒有用 few。food 不可數，幾乎沒有用 little。",
        },
      ),
      sec(
        "adjectives",
        "F2",
        "比較與最高級",
        [
          {
            kind: "table",
            head: ["", "比較級", "最高級"],
            rows: [
              ["短形容詞", "-er / 字尾變化", "-est"],
              ["長形容詞", "more + 原級", "most + 原級"],
              ["good / bad / many", "better / worse / more", "best / worst / most"],
            ],
          },
          {
            kind: "formula",
            lines: [
              "原級：as + 原級 + as",
              "比較：比較級 + than",
              "兩者中較…：the + 比較級 + of the two",
              "最高級：the + 最高級 + in 地方 / of 群組",
              "同群比較：比較級 + than any other + 單數名詞",
            ],
          },
          { kind: "ex", en: "Mia is taller than any other girl in her class.", zh: "any other 把她自己排除。不能說 than any girl，那會包括她自己。" },
          { kind: "note", text: "最高級前面加 the。比較級不能和最高級疊在一起，沒有 more taller、most tallest。" },
        ],
        {
          q: "Ken is ____ than any other boy in the group. He is the tallest.",
          choices: ["tall", "taller", "tallest", "the taller"],
          answer: 1,
          why: "有 than 就要比較級。than any other 已表示「組內第一」，但形容詞本身仍用比較級，不是最高級。",
        },
      ),
      sec(
        "adjectives",
        "F3",
        "分詞形容詞",
        [
          {
            kind: "table",
            head: ["形式", "意思", "例子"],
            rows: [
              ["V-ing", "主動、正在、令人……", "a crying baby / a boring class"],
              ["p.p.", "被動、已經、感到……", "a broken window / a scared child"],
            ],
          },
          { kind: "ex", en: "The news is surprising. I am surprised.", zh: "消息令人驚訝；人是感到驚訝。" },
          { kind: "note", text: "人用過去分詞，事物多用現在分詞。例外：人感到害怕是 scared，事物可怕是 scary，不用 scaring。" },
        ],
        {
          q: "The ____ students left the ____ classroom quietly.",
          choices: ["boring; bored", "bored; boring", "bored; bored", "boring; boring"],
          answer: 1,
          why: "學生感到無聊用 bored。課堂令人無聊用 boring。",
        },
      ),
    ],
  },
  {
    id: "adverbs",
    title: "副詞",
    en: "Adverbs",
    summary: "位置、程度、頻率、情狀，以及副詞的級。",
    sections: [
      sec(
        "adverbs",
        "G1",
        "位置、程度、頻率",
        [
          {
            kind: "formula",
            lines: [
              "頻率副詞：be 之後、一般動詞之前　always > usually > often > sometimes > seldom > never",
              "程度：very / so / quite / too / pretty / really + 形容詞",
              "enough 放在形容詞或副詞後面",
              "also / even / only / just 常放在一般動詞前",
            ],
          },
          { kind: "ex", en: "She is always late. She always arrives late.", zh: "always 在 is 後面，但在 arrives 前面。" },
          { kind: "ex", en: "He isn't strong enough to move the desk.", zh: "enough 不放在 strong 前面。" },
          { kind: "note", text: "hardly 是「幾乎不」，不是 hard 的副詞。hard 本身就可以當副詞，表示「努力地」。" },
        ],
        {
          q: "Is Linda's cousin ____ tall? Yes, but he isn't strong ____.",
          choices: ["too; pretty", "really; very", "very; enough", "enough; quite"],
          answer: 2,
          why: "very 修飾 tall。not + 形容詞 + enough 表示「不夠……」。enough 不能換成 very。",
        },
      ),
      sec(
        "adverbs",
        "G2",
        "情狀副詞與比較",
        [
          {
            kind: "formula",
            lines: [
              "大多數形容詞 + ly：slow → slowly",
              "字尾 y：happy → happily；字尾 le：terrible → terribly",
              "形副同形：fast、early、hard、high、late、straight",
              "good 的副詞是 well",
              "比較：faster / more carefully；最高級 the fastest / the most carefully",
            ],
          },
          { kind: "ex", en: "We walked slowly. Luckily, no one got hurt.", zh: "slowly 修飾動作；luckily 修飾整句，常放句首。" },
          { kind: "note", text: "well 當形容詞時是「健康的」：I don't feel well. 副詞最高級前的 the 有時可省，但有 of/in 範圍時建議留下。" },
        ],
        {
          q: "Amy sings ____ than her sister, and she danced the ____ of all.",
          choices: ["good; good", "well; well", "better; best", "best; better"],
          answer: 2,
          why: "修飾 sings / danced 要用副詞。有 than 用比較級 better，有 of all 用最高級 best。",
        },
      ),
    ],
  },
  {
    id: "clauses",
    title: "子句",
    en: "Clauses",
    summary: "副詞子句、名詞子句、形容詞子句。主句之外再加一層。",
    sections: [
      sec(
        "clauses",
        "H1",
        "副詞子句",
        [
          {
            kind: "p",
            text: "副詞子句靠從屬連接詞接上主要子句，自己不能單獨成句。because、although、if、when、while、before、after、until 都屬這一類。",
          },
          {
            kind: "formula",
            lines: [
              "Because + 原因 , 結果.　＝　結果 + because + 原因.",
              "Although + 子句 , 主要子句.　不能再加 but",
              "If / When + 現在式 , 主要子句 + will",
            ],
          },
          { kind: "ex", en: "Although the box is big, it is light.", zh: "雖然很大，但是很輕。有 although 就不要 but。" },
          { kind: "ex", en: "I'll tell you when I arrive.", zh: "when 子句用現在式 arrive，主要子句才用未來。" },
        ],
        {
          q: "____ the test was easy, nobody failed ____ it.",
          choices: ["Because; so", "Although; but", "Although; ×", "Because; but"],
          answer: 2,
          why: "語氣是轉折（簡單卻沒人不及格）。although 與 but 不能同時出現，所以第二格留空。",
        },
      ),
      sec(
        "clauses",
        "I1",
        "名詞子句",
        [
          {
            kind: "formula",
            lines: [
              "that + 完整句子（當受詞時 that 可省）",
              "if / whether + 子句　＝「是否」",
              "wh- + 主詞 + 動詞　（不再用問句倒裝）",
              "wh- + to V　：I know what to wear.",
            ],
          },
          { kind: "ex", en: "I hope (that) he'll get well.", zh: "that 子句當 hope 的受詞，that 可省。" },
          { kind: "ex", en: "Do you know whether Ann is a cook?", zh: "whether 把 Is Ann a cook? 改回直述語序。" },
          {
            kind: "note",
            text: "that 子句放在句首當主詞時，that 不能省：That Jay is smart is true. if 可能是「如果」也可能是「是否」，「是否」用 whether 比較清楚，尤其有 or not 時。",
          },
        ],
        {
          q: "I'm not sure ____ she cried.",
          choices: ["why did", "why", "what", "that why"],
          answer: 1,
          why: "間接問句用直述語序：why + 主詞 + 動詞。不能保留 did 的倒裝。",
        },
      ),
      sec(
        "clauses",
        "J1",
        "形容詞子句",
        [
          {
            kind: "table",
            head: ["先行詞", "子句裡當主詞", "子句裡當受詞"],
            rows: [
              ["人", "who / that", "who / whom / that（可省）"],
              ["物", "which / that", "which / that（可省）"],
              ["所有", "whose + 名詞", "whose + 名詞"],
            ],
          },
          {
            kind: "p",
            text: "關係代名詞同時代替前面的名詞，並在子句裡當主詞或受詞。當受詞時可以省略。",
          },
          { kind: "ex", en: "The girl (who) Ken is talking to is cute.", zh: "who 是 talking to 的受詞，可以省。" },
          { kind: "ex", en: "This is the best car that we can get.", zh: "最高級後面的關係代名詞用 that。" },
          {
            kind: "note",
            text: "先行詞是「人＋物」、最高級、序數、all / the only / the same 時，用 that。介系詞後面不用 that：the house in which we live。逗號後面的補述也不用 that。where = in which，when = on/in which。",
          },
        ],
        {
          q: "The dog ____ is sleeping by the sofa is my cousin's.",
          choices: ["who", "×（不填）", "whose", "that"],
          answer: 3,
          why: "空格是子句的主詞，不能省。狗不是人，不用 who。that 可指動物或物。",
        },
      ),
    ],
  },
  {
    id: "tenses",
    title: "時態",
    en: "Tenses",
    summary: "過去、現在、完成式、未來，以及 have gone 和 have been。",
    sections: [
      sec(
        "tenses",
        "K1",
        "過去的三種",
        [
          {
            kind: "table",
            head: ["時態", "句型", "用來表示"],
            rows: [
              ["過去簡單", "S + V-ed / didn't + V", "過去的事實、習慣"],
              ["過去進行", "was/were + V-ing", "過去某時正在做"],
              ["過去完成", "had + p.p.", "過去某時之前已經完成"],
            ],
          },
          { kind: "ex", en: "I was jogging at 5. She wasn't crying then.", zh: "點出過去的某一刻，背景動作用過去進行。" },
          { kind: "ex", en: "When I arrived, Mom had cooked dinner.", zh: "先煮好（had cooked），後抵達（arrived）。" },
        ],
        {
          q: "When we ____ the station, the train ____.",
          choices: ["arrived; already left", "arrived; had already left", "had arrived; left", "were arriving; had leave"],
          answer: 1,
          why: "抵達是過去的基準點，火車在那之前已經離開，所以火車用過去完成。",
        },
      ),
      sec(
        "tenses",
        "K2",
        "現在與完成",
        [
          {
            kind: "formula",
            lines: [
              "現在簡單：習慣、事實、真理。第三人稱 + s/es",
              "現在進行：be + V-ing。know / like / want / have（擁有）通常不用進行式",
              "現在完成：have/has + p.p.　經驗、完成、持續到現在",
            ],
          },
          { kind: "ex", en: "I have known him for three years.", zh: "從過去持續到現在，用現在完成，不說 I know him for three years。" },
          {
            kind: "note",
            text: "have gone to 人已經去了還沒回來。have been to 曾經去過已回來。have been in 待在某地多久。",
          },
          { kind: "ex", en: "Leo has gone to the UK. I've been to Tainan once.", zh: "Leo 現在人在英國；我去過台南，人已經回來。" },
        ],
        {
          q: "____ you ____ soccer for two hours? Yes, and I'll play for another thirty minutes.",
          choices: ["Have; practiced", "Will; practice", "Were; practicing", "Do; practice"],
          answer: 0,
          why: "for two hours 且動作持續到現在、還要繼續，用現在完成。",
        },
      ),
      sec(
        "tenses",
        "K3",
        "未來",
        [
          {
            kind: "formula",
            lines: ["will + 原形：臨時決定、預測、意願", "be going to + 原形：早已決定的計畫、有跡象的預測"],
          },
          { kind: "ex", en: "The phone is ringing. I'll get it.", zh: "當下才決定，用 will。" },
          { kind: "ex", en: "We're going to visit Grandma this weekend.", zh: "事先排好的計畫用 be going to。" },
          { kind: "note", text: "時間子句與 if 子句裡不用 will，改現在式。How long will it last? 是問未來的長度，will 放在主詞前。" },
        ],
        {
          q: "Look at those dark clouds. It ____ rain.",
          choices: ["will going to", "is going to", "goes to", "is will"],
          answer: 1,
          why: "有明顯跡象（烏雲），用 be going to。will 不和 going to 連用。",
        },
      ),
    ],
  },
  {
    id: "patterns",
    title: "特殊句型",
    en: "Patterns",
    summary: "祈使、There is、虛主詞 it、附加問句、附和與感嘆。",
    sections: [
      sec(
        "patterns",
        "L1",
        "祈使、There、it",
        [
          {
            kind: "formula",
            lines: [
              "祈使：原形開頭。否定 Don't + 原形。建議 Let's + 原形。",
              "存在：There is/are + 名詞",
              "擁有：人 + have/has + 名詞",
              "It is + adj + for 人 + to V　（事情難不難）",
              "It is + adj + of 人 + to V　（人好不好、聰不聰明）",
            ],
          },
          { kind: "ex", en: "Don't be angry. Let's not stay here.", zh: "Let's 的否定是 Let's not，不是 Let's don't。" },
          { kind: "ex", en: "It is kind of you to help me.", zh: "kind / nice / stupid / careless 說的是人的特質，用 of。" },
          { kind: "note", text: "There is a book and two pens. 動詞跟靠近的 a book 走，用 is。有 there 就不要再加 have：不能說 There has a book。" },
        ],
        {
          q: "It is hard ____ me ____ math.",
          choices: ["of; learn", "for; to learn", "for; learning", "of; to learn"],
          answer: 1,
          why: "hard 描述事情，用 for。後面是 to + 原形。",
        },
      ),
      sec(
        "patterns",
        "L2",
        "附加問句與附和",
        [
          {
            kind: "formula",
            lines: [
              "肯定句 , 否定附加問句？",
              "否定句 , 肯定附加問句？",
              "附加問句的代名詞與助動詞跟主句一致",
              "肯定附和：So + 助動詞 + S",
              "否定附和：Neither + 助動詞 + S",
            ],
          },
          { kind: "ex", en: "Mary is smart, isn't she?", zh: "主句肯定，尾句用 isn't。" },
          { kind: "ex", en: "He can sing, and I can, too. / He can't sing, and neither can I.", zh: "too 用在肯定；neither 用在否定，而且要倒裝。" },
          { kind: "note", text: "句中已有 never、seldom、little、nothing，視為否定，附加問句用肯定。Let's 用 shall we。祈使句多用 will you。" },
        ],
        {
          q: "I will never go back to that restaurant. ____ will I.",
          choices: ["So", "Either", "Too", "Neither"],
          answer: 3,
          why: "never 是否定。附和「我也不會」用 Neither will I。So 只用在肯定。",
        },
      ),
      sec(
        "patterns",
        "L3",
        "感嘆句",
        [
          {
            kind: "formula",
            lines: ["What + (a/an) + 形容詞 + 名詞 (+ S + V)!", "How + 形容詞 / 副詞 (+ S + V)!"],
          },
          { kind: "ex", en: "What a big tiger! / What cool cars they are!", zh: "What 後面是名詞片語。可數單數要 a/an。" },
          { kind: "ex", en: "How interesting! / How tall the player is!", zh: "How 後面直接接形容詞或副詞，不加 a。" },
        ],
        {
          q: "____ nice weather it is!",
          choices: ["What", "What a", "How a", "How"],
          answer: 0,
          why: "weather 不可數，用 What + 形容詞 + 名詞，不加 a。How 後面不接名詞 weather。",
        },
      ),
    ],
  },
  {
    id: "voice",
    title: "語態",
    en: "Voice",
    summary: "主動改被動、各時態的 be + p.p.，以及特殊動詞的被動。",
    sections: [
      sec(
        "voice",
        "M1",
        "主動與被動",
        [
          {
            kind: "p",
            text: "主動語態的主詞是動作的執行者。被動語態把接受者放到主詞，動詞改成 be + 過去分詞。執行者不明、不重要，或大家知道是誰時，by 片語可以省。",
          },
          {
            kind: "formula",
            lines: ["主動：主詞 + 動詞 + 受詞", "被動：主詞 + be + p.p. (+ by + 執行者)"],
          },
          { kind: "ex", en: "The boy fed the fish. → The fish was fed by the boy.", zh: "受詞 the fish 變成新主詞，動詞跟著時態用 was。" },
          {
            kind: "table",
            head: ["時態", "被動"],
            rows: [
              ["現在簡單", "am / is / are + p.p."],
              ["過去簡單", "was / were + p.p."],
              ["未來", "will be + p.p."],
              ["現在進行", "am / is / are being + p.p."],
              ["過去進行", "was / were being + p.p."],
              ["現在完成", "have / has been + p.p."],
              ["含助動詞", "助動詞 + be + p.p."],
            ],
          },
        ],
        {
          q: "The room ____ by Mom every Sunday.",
          choices: ["cleans", "is cleaned", "cleaned", "is cleaning"],
          answer: 1,
          why: "房間是被打掃，every Sunday 是現在習慣，用 is cleaned。",
        },
      ),
      sec(
        "voice",
        "M2",
        "特殊動詞的被動",
        [
          {
            kind: "table",
            head: ["種類", "被動"],
            rows: [
              ["不及物 + 介系詞", "be + p.p. + 介系詞"],
              ["授與，人當主詞", "be + p.p. + 物"],
              ["授與，物當主詞", "be + p.p. + to/for + 人"],
              ["使役 make", "be made to + V"],
              ["感官", "be + p.p. + to V / V-ing"],
            ],
          },
          { kind: "ex", en: "Why was Ben laughed at by Linda?", zh: "laugh 是不及物，at 要留下來。不是 laughed by。" },
          { kind: "ex", en: "They were made to practice the piano.", zh: "主動是 made them practice；被動要加 to。" },
          { kind: "note", text: "否定：was not / wasn't + p.p.，或助動詞 + not + be + p.p.：The job can't be done by one person." },
        ],
        {
          q: "Why was Ben ____ Linda?",
          choices: ["laughed by", "laughing at", "laughed at by", "laughing by"],
          answer: 2,
          why: "問的是「為什麼 Ben 被 Linda 嘲笑」。laugh at 是片語，被動仍保留 at，再用 by 接執行者。",
        },
      ),
    ],
  },
];

export function getTopic(id: string) {
  return topics.find((topic) => topic.id === id);
}

export function sectionCount() {
  return topics.reduce((sum, topic) => sum + topic.sections.length, 0);
}
