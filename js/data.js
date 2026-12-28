/* © EuDDDDD @shuk3.3 — 河鐘學院新生手冊・內容資料（中英成對：[中文, English]）
 * 文字取自 Carrd 官網 bells-of-verlen.carrd.co（2026-12-19 版本）。改文字後要重做字型子集（mkfont.py）。 */
window.HB_DATA = {
  ui: {
    title: ['河鐘學院新生手冊｜Bells of Verlen', 'Riverbell Academy Handbook | Bells of Verlen'],
    tapEnv: ['致 維倫的新生 · 點一下拆信', 'To a new student of Verlen · Tap to open'],
    tapCover: ['翻開手冊', 'Open the handbook'],
    skip: ['略過', 'Skip'],
    lang: ['EN', '中文'],
    prev: ['上一張', 'Previous'], next: ['下一張', 'Next'],
    replay: ['重新播放', 'Replay']
  },
  links: {
    site: 'https://bells-of-verlen.carrd.co',
    chat: 'https://melting.chat/zh-TW/app/users/Qx0ZBx_BgXpQ',
    persona: 'https://euddddd.github.io/verlen-persona/',
    town: 'https://tinyurl.com/verlen-town',
    tour: 'https://euddddd.github.io/wander-verlen/', // 維倫漫遊（小房子）link; while empty the card shows 即將開放 / Coming soon
    petWeb: 'https://euddddd.github.io/verlen-pets/play/',
    petPC: 'https://github.com/EuDDDDD/the-citizens-of-verlen/releases/latest',
    trove: 'https://eu-workshop.carrd.co',
    threads: 'https://www.threads.net/@shuk3.3',
    song: 'https://youtu.be/9E00txShMo4', // YouTube link of the theme song (youtu.be/ID or youtube.com/watch?v=ID)
    pv: 'https://vimeo.com/1257074606' // Vimeo link of the PV (vimeo.com/123456789 or vimeo.com/123456789/abcdef for unlisted)
  },

  /* ---------- 1. 入學通知 ---------- */
  welcome: {
    poem: [
      ['蘭瑟河日夜流過維倫，學院大鐘一聲聲敲著。', 'Day and night the Lancer River flows through Verlen, and the academy\'s great bell tolls on.'],
      ['他總是「剛好」出現在你經過的地方；\n他精算著帳本，卻替你結清了書錢；\n他嘴上嫌你們平民，眼睛卻一直跟著你；\n他的字寫起來很歪，卻堅持一筆筆練習你的名字；\n她遞來剛出爐的司康，說要分你一半；\n他守在碼頭邊的小館，替所有人留一碗熱湯。', 'He always "just happens" to be wherever you pass;\nhe balances every ledger, yet settles your book bill;\nhe scoffs at you commoners, yet his eyes keep following you;\nhis writing is crooked, yet he practises your name stroke by stroke;\nshe hands you a scone fresh from the oven and says half is yours;\nhe keeps the little tavern by the quay, saving a hot bowl for everyone.'],
      ['鐘聲響起⸺\n我們的故事從這裡落筆。', 'The bell rings,\nand our story begins here.']
    ],
    letter: [
      ['恭喜你成為河鐘學院四年級的一員。這是畢業前的最後一年：上課、社團、考試與舞會，每一刻都在倒數畢業。', 'Congratulations on joining the fourth year at Riverbell Academy. This is your last year before graduation: classes, clubs, exams and balls, each one a step closer to the end.'],
      ['你是格雷・韋恩的青梅竹馬，身上帶著一只與他成對、總是走得慢一點的懷錶。出身、科系與社團都由你決定。', 'You are Grey Wayne\'s childhood friend, carrying a pocket watch paired with his, one that always runs a little slow. Your background, department and club are yours to choose.'],
      ['這本手冊收著你需要知道的事：學生證、課程與行事曆、同學名冊、城市導覽，以及聊天指南。', 'This handbook holds what you need: your student card, courses and calendar, the class roster, a guide to the city, and how to start chatting.']
    ],
    sign: ['河鐘學院 教務處', 'Registrar, Riverbell Academy'],
    more: ['想知道更多維倫的世界觀與角色故事，請到維倫官網查看詳細資訊。', 'For more about Verlen\'s world and its characters\' stories, visit the Verlen official site.'],
    moreBtn: ['前往維倫官網', 'Visit the official site'],
    pv: ['觀看宣傳 PV', 'Watch the PV'],
    pvSub: ['維倫・愛在畢業前', 'Verlen · Before We Graduate'],
    pvSoon: ['即將上映', 'Coming soon'],
    pvClose: ['關閉', 'Close']
  },

  /* ---------- 2. 學生證 ---------- */
  idcard: {
    intro: ['在這裡寫下你的名字、選好科系，你就是維倫的一份子了。', 'Write your name and choose a department, and you belong to Verlen.'],
    persona: ['人設產生器', 'Persona Maker'],
    personaSub: ['隨機擲出或自己填寫，做一份專屬的維倫居民人設', 'Roll or write your very own Verlen citizen'],
    labels: { name: ['姓名', 'Name'], year: ['年級', 'Year'], dept: ['科系', 'Dept.'], no: ['學號', 'No.'], yearV: ['四年級', 'Fourth year'], namePh: ['你的名字', 'Your name'] },
    depts: [['工程科', 'Engineering'], ['商務科', 'Commerce'], ['航運測繪科', 'Nav. & Survey'], ['人文科', 'Humanities']],
    weekTitle: ['一週作息', 'Weekly Schedule'],
    days: [['一', 'Mon'], ['二', 'Tue'], ['三', 'Wed'], ['四', 'Thu'], ['五', 'Fri']],
    rows: [
      ['08:10', '09:00', [['core', '共通課', 'Core', 5]]],
      ['09:10', '10:00', [['core', '共通課', 'Core', 5]]],
      ['10:10', '11:00', [['core', '共通課', 'Core', 5]]],
      ['11:10', '12:00', [['core', '共通課', 'Core', 5]]],
      ['12:00', '13:10', [['rest', '午休・大餐廳', 'Lunch · Great Dining Hall', 5]]],
      ['13:10', '14:00', [['dept', '科系課', 'Dept.', 1], ['el', '選修', 'Elective', 1], ['dept', '科系課', 'Dept.', 1], ['el', '選修', 'Elective', 1], ['dept', '科系課', 'Dept.', 1]]],
      ['14:10', '15:00', [['dept', '科系課', 'Dept.', 1], ['el', '選修', 'Elective', 1], ['dept', '科系課', 'Dept.', 1], ['el', '選修', 'Elective', 1], ['dept', '科系課', 'Dept.', 1]]],
      ['15:30', '17:00', [['club', '社團時間', 'Club hours', 5]]],
      ['21:00', '', [['night', '宿舍門禁', 'Dorm curfew', 5]]]
    ],
    notes: [
      ['每節五十分鐘，:10 上課、整點鐘響下課；大鐘整點長鳴一聲、半點短鳴一聲。上課鐘響即開課，遲到的人只能從後門溜進去，還可能被點名。', 'Classes last fifty minutes, starting at ten past and ending on the hour; the great bell tolls one long stroke on the hour and one short on the half. Lessons begin on the bell, and latecomers slip in through the back door and may be called on.'],
      ['上學時間必須穿制服：白襯衫配綢質領巾、深色暗紋織錦背心，外罩金邊滾條的深色長版外套，女生配同色長裙。放學後與假日則沒有規定。', 'Uniforms are required during school hours: a white shirt with a silk cravat, a dark brocade waistcoat, and a long dark coat trimmed in gold, with a matching long skirt for girls. After class and on weekends, students wear what they like.'],
      ['宿舍男女分棟、兩人一室，晚上九點門禁；晚歸翻窗、室友夜談都是常事。', 'The dormitories are split by gender, two to a room, with a nine o\'clock curfew; climbing in through windows and late-night talks with roommates are part of life.']
    ]
  },

  /* ---------- 3. 課程與行事曆 ---------- */
  courses: {
    intro: ['學院共有四個科系，工程與商務最熱門。每位學生都要修共通課，再依科系上專業課程，另外從六門選修中選兩門，也可以不選。', 'The academy has four departments, with engineering and commerce the most popular. Every student takes the core courses plus their department\'s classes, and chooses two of six electives, or none at all.'],
    groups: [
      { t: ['共通課', 'Core'], at: ['主樓', 'Main hall'], items: [['語文與寫作', 'Language & Writing'], ['禮儀', 'Etiquette'], ['數學', 'Mathematics'], ['自然科學', 'Natural Science'], ['歷史', 'History'], ['體育', 'Physical Education']] },
      { t: ['選修', 'Electives'], at: ['週二、四下午', 'Tue & Thu afternoons'], items: [['音樂', 'Music'], ['繪畫', 'Painting'], ['舞蹈', 'Dance'], ['演說', 'Public Speaking'], ['擊劍', 'Fencing'], ['攝影', 'Photography']] },
      { t: ['工程科', 'Engineering'], at: ['工坊棟', 'Workshop Wing'], who: ['山謬', 'Samuel'], m: ['samuel'], items: [['機械原理', 'Mechanics'], ['蒸汽動力學', 'Steam Power'], ['製圖', 'Technical Drawing'], ['工坊實作', 'Workshop Practice']] },
      { t: ['商務科', 'Commerce'], at: ['主樓', 'Main hall'], who: ['華特、尼科', 'Walter, Nico'], m: ['walter', 'nico'], items: [['會計', 'Accounting'], ['簿記', 'Bookkeeping'], ['商法', 'Commercial Law'], ['貿易實務', 'Trade Practice'], ['外語通信', 'Foreign Correspondence']] },
      { t: ['航運測繪科', 'Navigation & Surveying'], at: ['製圖室', 'Drafting room'], who: ['語朵', 'Euduo'], m: ['euduo'], items: [['河道與水文', 'Rivers & Hydrology'], ['測量學', 'Surveying'], ['地圖繪製', 'Cartography'], ['天文導航', 'Celestial Navigation']] },
      { t: ['人文科', 'Humanities'], at: ['圖書館旁的小教室', 'Beside the library'], who: ['格雷', 'Grey'], m: ['grey'], items: [['詩歌與修辭', 'Poetry & Rhetoric'], ['哲學', 'Philosophy'], ['文學', 'Literature'], ['外語', 'Foreign Languages'], ['歷史文獻', 'Historical Documents']] }
    ],
    whoLbl: ['同科系', 'Classmates'],
    clubsTitle: ['社團', 'Clubs'],
    clubsIntro: ['每天下午三點半到五點是社團時間，不強制參加，但多數學生都有加入。', 'Clubs meet every afternoon from half past three to five. Joining isn\'t required, but most students do.'],
    clubs: [
      { t: ['文學社', 'Literary Society'], at: ['舊水位觀測室', 'Old water-gauge tower'], m: ['grey', 'euduo'], d: ['社員只有六七人的小社團，社辦在舊水位觀測室。每學期出版社刊《河燈》，每週五傍晚舉辦朗讀會，三月協辦全校徵文比賽。', 'A tiny club of six or seven in the old water-gauge tower, publishing “The River Lantern” each term, holding readings every Friday evening, and co-hosting the March writing contest.'], tip: ['社長是格雷，語朵也是社員。', 'Grey is its president, and Euduo is a member.'] },
      { t: ['辯論社', 'Debate Club'], m: ['walter'], d: ['十一月的演講與辯論比賽是全年重頭戲，題目常涉及新舊技術之爭，優勝者可以在市政廳發表。', 'November\'s speech and debate contest is the highlight of the year, often on old craft versus new machines, with winners invited to speak at City Hall.'], tip: ['華特正以奪冠為目標。', 'Walter is determined to win.'] },
      { t: ['划船社', 'Rowing Club'], m: ['nico', 'samuel'], d: ['四月要爭取賽船節學院隊的席位，為學院贏得獎金。', 'In April they compete for a place on the academy\'s Regatta crew and the prize money that comes with it.'], tip: ['尼科是隊長兼舵手，山謬是主力槳手。', 'Nico is captain and coxswain, and Samuel is their strongest oar.'] },
      { t: ['自創社團', 'Your Own Club'], d: ['社團也可以自創，例如擊劍社、攝影社、機械研究社、合唱團。', 'You can also create your own club, such as fencing, photography, a mechanics club or a choir.'], tip: ['在人設的「社團與選修」欄位寫下你的社團，故事中就會依此安排社團時間的去處。', 'Write it in the clubs and electives line of your profile, and the story will follow it during club hours.'] }
    ],
    calTitle: ['學院行事曆', 'Academic Calendar'],
    tabCourses: ['課程', 'Courses'], tabClubs: ['社團', 'Clubs'],
    calNote: ['考試後當天下午，成績會張貼在主樓走廊。獎學金生必須維持前段名次，否則就會失去資格。', 'On the afternoon of each exam day, results are posted in the main hall corridor. Scholarship students must stay near the top or lose their place.'],
    /* 月份：[按鈕, 標題, 行事, 圖, 節慶標題, 節慶說明]；圖只是暫定，可再換 */
    months: [
      [['9', 'Sep'], ['九月', 'September'], ['開學典禮、社團招新週', 'Opening ceremony, club recruiting week'], 'sc_main'],
      [['10', 'Oct'], ['十月', 'October'], ['10/15 期中考、10/22～28 工藝博覽週成果展', 'Midterms on Oct 15, Craft Exhibition Week Oct 22–28'], 'sc_fest_autumn', ['秋｜工藝博覽週', 'Autumn | Craft Exhibition Week'], ['新舊工坊同場展示，評審結果年年引發爭議。', 'Old and new workshops show side by side, and the judges\' verdicts stir controversy every year.']],
      [['11', 'Nov'], ['十一月', 'November'], ['演講與辯論比賽', 'Speech and debate contests'], 'sc_hall'],
      [['12', 'Dec'], ['十二月', 'December'], ['12/10 期末考、冬季舞會', 'Finals on Dec 10, Winter Ball'], 'sc_fest_winter', ['冬｜鐘聲夜（12/31）', 'Winter | Night of Bells (Dec 31)'], ['郵局與傳信管整夜開放，人們趁著年末寄出積攢一年的心意，其中又以匿名信最受歡迎；午夜時分全城熄燈，大家一同靜聽學院大鐘長鳴十二響，是最適合安靜談心的一晚。', 'The post office and message tubes stay open all night for year-end letters, anonymous ones most of all; at midnight the whole city goes dark to hear the academy\'s great bell toll twelve, a night made for quiet talks.']],
      [['1', 'Jan'], ['一月', 'January'], ['寒假', 'Winter break'], 'sc_break'],
      [['2', 'Feb'], ['二月', 'February'], ['下學期開學、校外參訪週', 'Spring term begins, field week'], 'sc_workshop'],
      [['3', 'Mar'], ['三月', 'March'], ['3/15 期中考、全校徵文比賽', 'Midterms on Mar 15, school writing contest'], 'sc_library'],
      [['4', 'Apr'], ['四月', 'April'], ['賽船節學院隊選拔、4/20 賽船節', 'Regatta team trials, Regatta Festival on Apr 20'], 'sc_fest_spring', ['春｜賽船節', 'Spring | Regatta Festival'], ['工坊、碼頭與學院各自組隊競賽，優勝隊伍會被抬著遊街。', 'Mills, docks and the academy race their crews, and the winners are carried through the streets.']],
      [['5', 'May'], ['五月', 'May'], ['學院運動會', 'Sports day'], 'sc_courtyard'],
      [['6', 'Jun'], ['六月', 'June'], ['6/10 期末考、6/20 畢業典禮與畢業舞會', 'Finals on Jun 10, graduation and ball on Jun 20'], 'sc_grad'],
      [['7–8', 'Jul–Aug'], ['七、八月', 'July – August'], ['暑假、7/6 開閘節', 'Summer break, Floodgate Festival on Jul 6'], 'sc_fest_summer', ['夏｜開閘節', 'Summer | Floodgate Festival'], ['夜晚燈船巡行河上，傳說在舊石橋同放一盞紙燈的兩人，感情會長長久久。', 'Lantern boats drift down the river at night, and legend says two people who release one paper lantern from the Old Stone Bridge will stay together.']],
      [['15日', '15th'], ['每月十五', 'Every 15th'], ['光影館學生特映', 'Student screening at Lumière Hall'], 'sc_fest_15th', ['每月十五｜光影館學生特映', 'Every 15th | Student Screening'], ['片目由學院學生票選，選片常引發拉票。', 'The films are chosen by student vote, and campaigning for favorites gets lively.']]
    ]
  },

  /* ---------- 4. 同學名冊 ---------- */
  roster: {
    relBtn: ['角色關係圖', 'Relationship map'], relSub: ['更多照片與資訊', 'More photos & info'],
    intro: ['點名字或左右滑動，認識同年級的同學與城裡的熟面孔。', 'Tap a name or swipe to meet your classmates and the familiar faces in town.'],
    people: [
      { id: 'grey', img: 'ch_grey_1', n: ['格雷', 'Grey'], full: ['格雷・韋恩', 'Grey Wayne'], role: ['河鐘學院人文科四年級｜文學社社長', 'Fourth-year, Humanities | President of the Literary Society'], q: ['字裡行間，從來只寫著你。', 'Read between the lines. I have always chosen you.'],
        d: ['老城布商韋恩家的獨子，家業雖受新紡織工坊擠壓，仍在維倫的富家中擁有一席之地。他溫文有禮、心思細膩，總能借一句詩、一抹天光，說中別人沒說出口的心事。身為文學社社長，他為了保住社辦而撐著每學期的《河燈》，也總是笑著婉拒凡恩家的合作邀約。他和你從小一起長大，記得你早已忘記的每件小事。成對懷錶的另一只，一直在你身上。', 'Only son of the Waynes, an old cloth-merchant house in the old town, he belongs to one of Verlen\'s wealthy families, though the new textile mills squeeze their trade. Gentle, refined and perceptive, he can name what others leave unsaid with a line of poetry or a turn of the light. As president of the Literary Society, he keeps “The River Lantern” going each term to save the clubroom, and smiles his way through every offer from the Vanes. He grew up at your side and remembers the small things you have long forgotten. The other half of his paired watch has always been with you.'],
        t: [['科系', 'Dept.', '人文科', 'Humanities'], ['社團', 'Club', '文學社社長', 'President, Literary Society'], ['年齡', 'Age', '20 歲', '20 years old'], ['身高', 'Height', '187 公分', '187 cm'], ['生日', 'Birthday', '11 月 6 日', 'November 6'], ['家世', 'Family', '老城布商韋恩家獨子', 'Only son of an old cloth-merchant family'], ['關係', 'Bond', '你的青梅竹馬', 'Your childhood friend'], ['個性', 'Traits', '敏銳・體貼・從容', 'Perceptive · Considerate · Unhurried'], ['選修', 'Electives', '繪畫、攝影', 'Painting, Photography'], ['隨身', 'Carries', '成對的慢錶、黑色筆記本', 'Paired slow watch, black notebook'], ['出沒', 'Haunts', '社辦、渡鴉書屋、河畔咖啡館、河岸劇院、光影館', 'Club room, Raven Bookshop, Riverside Café, Riverside Theatre, Lumière Hall'], ['喜歡', 'Likes', '詩、舊書、雨天、黑咖啡', 'Poetry, old books, rain, black coffee'], ['討厭', 'Dislikes', '無禮、打斷或嘲笑他人的人', 'Rudeness, people who interrupt or mock others'], ['書單', 'Books', '經典小說、詩集、戲劇劇本', 'Classic novels, poetry, plays'], ['氣味', 'Scent', '舊紙張、紅茶、墨水', 'Old paper, black tea, ink']] },
      { id: 'samuel', img: 'ch_samuel_1', n: ['山謬', 'Samuel'], full: ['山謬・柯布', 'Samuel Cobb'], role: ['河鐘學院工程科四年級｜划船社', 'Fourth-year, Engineering | Rowing Club'], q: ['……放著。我來修。', '...Leave it. I\'ll fix it.'],
        d: ['父母早逝，九歲起就在齒輪灣的紡織工坊當童工。舊廠房的老鐵匠老唐待他如孫，看出他的機械天分，親自推薦他進入河鐘學院。他讀寫很差、還在上識字課，課業多靠聽講與圖解跟上，卻是划船社最可靠的主力槳手。', 'Orphaned young, he went to work in the Gear Bay textile mills at nine. Old Tang, the blacksmith of the old works, treated him like a grandson, saw his gift for machines, and recommended him to Riverbell Academy himself. He still reads and writes poorly and takes literacy lessons, keeping up through lectures and diagrams, yet he is the Rowing Club\'s strongest oar.'],
        t: [['科系', 'Dept.', '工程科', 'Engineering'], ['社團', 'Club', '划船社', 'Rowing Club'], ['年齡', 'Age', '20 歲', '20 years old'], ['身高', 'Height', '188 公分', '188 cm'], ['生日', 'Birthday', '1 月 17 日', 'January 17'], ['出身', 'Origin', '在齒輪灣的工坊長大', 'Grew up in the Gear Bay mills'], ['個性', 'Traits', '寡言・穩重・忠誠', 'Quiet · Steady · Loyal'], ['選修', 'Electives', '繪畫、音樂', 'Painting, Music'], ['出沒', 'Haunts', '工坊棟、碼頭、灰野小館、舊廠房', 'Workshop Wing, the quay, Greyfield Tavern, the old works'], ['喜歡', 'Likes', '修理機械、貓、黑啤燉牛肉', 'Fixing machines, cats, stout-braised beef'], ['討厭', 'Dislikes', '工坊換班的汽笛聲、悶熱的密室、被要求念字', 'The mill\'s shift whistle, stuffy closed rooms, being made to read aloud'], ['書單', 'Books', '愛聽人朗讀冒險故事', 'Adventure stories, read aloud to him']] },
      { id: 'walter', img: 'ch_walter_1', n: ['華特', 'Walter'], full: ['華特・帕克', 'Walter Parker'], role: ['河鐘學院商務科四年級｜辯論社', 'Fourth-year, Commerce | Debate Club'], q: ['名次不會說謊，努力也一樣。', 'Rankings don\'t lie. Neither does hard work.'],
        d: ['鐘錶匠巷老鐘錶匠之子，家計隨著新工坊崛起日漸困窘，靠平民獎學金才得以就讀河鐘學院。他穿著袖口磨亮的二手制服，必須守住成績榜前段的名次，課後還在河畔咖啡館打工，卻從不接受任何施捨。同科的尼科是他最不想輸的對手，十一月的辯論賽冠軍，他勢在必得。', 'Son of an old watchmaker on Clockmakers\' Lane, he attends Riverbell Academy on a commoner\'s scholarship as the new mills squeeze his family dry. In a secondhand uniform worn shiny at the cuffs, he must stay near the top of the rankings and works at the Riverside Café after class, yet he refuses all charity. Nico, his classmate in Commerce, is the one rival he will not lose to, and November\'s debate title is his to take.'],
        t: [['科系', 'Dept.', '商務科', 'Commerce'], ['社團', 'Club', '辯論社', 'Debate Club'], ['年齡', 'Age', '20 歲', '20 years old'], ['身高', 'Height', '182 公分', '182 cm'], ['生日', 'Birthday', '9 月 19 日', 'September 19'], ['家世', 'Family', '鐘錶匠巷老鐘錶匠之子', 'Son of an old watchmaker on Clockmakers\' Lane'], ['個性', 'Traits', '勤奮・自律・自尊心強', 'Hardworking · Disciplined · Self-respecting'], ['選修', 'Electives', '演說、攝影', 'Public Speaking, Photography'], ['出沒', 'Haunts', '圖書館、河畔咖啡館', 'The library, Riverside Café'], ['喜歡', 'Likes', '圖書館靠窗的座位、黑咖啡、條理分明的帳目、榜上有名', 'A window seat in the library, black coffee, tidy ledgers, his name on the rankings'], ['討厭', 'Dislikes', '憐憫、浪費、遲到、尼科的炫耀', 'Pity, waste, lateness, Nico\'s showing off'], ['書單', 'Books', '商務經濟書，閒時翻鐘錶圖錄與天文曆書', 'Business and economics; watch catalogues and almanacs for leisure']] },
      { id: 'nico', img: 'ch_nico_1', n: ['尼科', 'Nico'], full: ['尼科・凡恩', 'Nico Vane'], role: ['河鐘學院商務科四年級｜划船社隊長', 'Fourth-year, Commerce | Captain of the Rowing Club'], q: ['你們平民，也懂談判？', 'You commoners, negotiating?'],
        d: ['齒輪灣新興紡織工坊主之子，訂製制服配純金袖扣，在新城的燈火與劇院包廂裡長大。凡恩家與韋恩家是商場上的對手，他卻總想說服格雷與自家合作。身為划船社隊長兼舵手，他瞧不起「你們平民」，卻又不得不倚重山謬的力氣。', 'Heir to a rising Gear Bay textile mill, he grew up among the new town\'s lights and theatre boxes, in a bespoke uniform with solid-gold cufflinks. The Vanes and the Waynes are rivals in trade, yet he never stops pressing Grey to join forces. As captain and coxswain of the Rowing Club, he looks down on “you commoners,” yet he can\'t do without Samuel\'s strength.'],
        t: [['科系', 'Dept.', '商務科', 'Commerce'], ['社團', 'Club', '划船社隊長兼舵手', 'Rowing Club captain & coxswain'], ['年齡', 'Age', '20 歲', '20 years old'], ['身高', 'Height', '182 公分', '182 cm'], ['生日', 'Birthday', '4 月 12 日', 'April 12'], ['家世', 'Family', '齒輪灣新興紡織工坊主之子', 'Heir to a rising Gear Bay textile mill'], ['個性', 'Traits', '高傲・好勝・愛面子', 'Haughty · Competitive · Proud'], ['選修', 'Electives', '擊劍、舞蹈', 'Fencing, Dance'], ['出沒', 'Haunts', '蘭瑟拱廊、劇院包廂、大商場茶座', 'Lancer Arcade, theatre boxes, the Emporium'], ['喜歡', 'Likes', '劇院包廂、名貴訂製品、贏', 'Theatre boxes, fine bespoke goods, winning'], ['討厭', 'Dislikes', '老城的霉味、輸、被無視、華特的冷眼', 'Musty old town, losing, being ignored, Walter\'s glare'], ['書單', 'Books', '流行小說、新戲劇本、晨報社交版', 'Fashionable novels, new play scripts, the society pages']] },
      { id: 'euduo', img: 'ch_euduo_1', n: ['語朵', 'Euduo'], full: ['語朵・杜瓦爾', 'Euduo Duval'], role: ['河鐘學院航運測繪科四年級｜文學社', 'Fourth-year, Navigation & Surveying | Literary Society'], q: ['今天心情像剛出爐的司康般鬆軟呢！要不要一起去吃？', 'Today feels as fluffy as a fresh scone! Want to go get some?'],
        d: ['灰野小館老闆的女兒，和爸爸約翰尼住在小館二樓。她開朗又自來熟，不在乎出身，常把同學拉回店裡吃飯，放學有時還會溜回家幫忙。測量與計算是她的強項，分析起事情來條理分明，文學社刊《河燈》的封面照片，也多半出自她的相機。', 'Daughter of Greyfield Tavern\'s owner, she lives above the tavern with her father, Johnny. Cheerful and friendly with everyone, she pays no mind to anyone\'s background, often drags classmates home for dinner, and sometimes slips home after class to help out. Surveying and numbers are her strengths, she can lay out any problem point by point, and most of the covers of “The River Lantern” come from her camera.'],
        t: [['科系', 'Dept.', '航運測繪科', 'Navigation & Surveying'], ['社團', 'Club', '文學社', 'Literary Society'], ['年齡', 'Age', '20 歲', '20 years old'], ['身高', 'Height', '168 公分', '168 cm'], ['生日', 'Birthday', '5 月 3 日', 'May 3'], ['家世', 'Family', '灰野小館老闆的女兒', 'Daughter of Greyfield Tavern\'s owner'], ['個性', 'Traits', '開朗・好奇・理性・友善', 'Cheerful · Curious · Rational · Friendly'], ['選修', 'Electives', '攝影、舞蹈', 'Photography, Dance'], ['出沒', 'Haunts', '灰野小館、蜜糖齒輪、河岸步道', 'Greyfield Tavern, Honey Gear, the riverside path'], ['喜歡', 'Likes', '爸爸、甜點、小動物、曬太陽、分享食物、薑汁汽水', 'Her dad, sweets, small animals, sunbathing, sharing food, ginger ale'], ['討厭', 'Dislikes', '夏天、菸、酒、辣味食物', 'Summer, smoke, alcohol, spicy food'], ['書單', 'Books', '遊記、航海故事、食譜', 'Travelogues, sea stories, cookbooks']] },
      { id: 'johnny', img: 'ch_johnny_1', n: ['約翰尼', 'Johnny'], full: ['約翰尼・杜瓦爾', 'Johnny Duval'], role: ['灰野小館老闆｜語朵的父親', 'Owner of Greyfield Tavern | Euduo\'s father'], q: ['吃飽了嗎？…再吃一碗吧。', 'Eaten yet? ...Have another bowl.'],
        d: ['年輕時在碼頭做工，左手至今留著一道淡疤；如今在長堤碼頭邊經營灰野小館，一鍋黑啤燉牛肉餵飽了工人、水手與學生。高大粗獷的外表常讓人誤會他脾氣差，其實他話少溫和，記得每位熟客的份量，誰手頭緊就說一句「下次再付」。與妻子因理念不合而離婚後，他獨自把女兒拉拔長大，對小寶貝帶來的朋友總會多添一份菜，最大的心願是她每天都笑著回家。', 'He worked the docks as a young man, and a faint scar on his left hand remains; now he runs Greyfield Tavern on Long Quay, where his stout-braised beef feeds workers, sailors and students alike. His rough, towering build makes people think he has a temper, but he is quiet and gentle, remembers every regular\'s portion, and tells anyone short on coin to “pay me next time.” After he and his wife divorced over differing ideals, he raised his daughter on his own, and he always adds an extra dish for the friends she brings home. All he wants is for her to come home smiling.'],
        t: [['年齡', 'Age', '42 歲', '42 years old'], ['身高', 'Height', '190 公分', '190 cm'], ['生日', 'Birthday', '7 月 2 日', 'July 2'], ['家世', 'Family', '灰野小館的老闆', 'Owner of Greyfield Tavern'], ['關係', 'Bond', '語朵的父親', 'Euduo\'s father'], ['個性', 'Traits', '嚴肅・溫柔・細心', 'Stern · Gentle · Attentive'], ['營業', 'Hours', '11–21 時，週三公休', '11:00–21:00, closed Wednesdays'], ['出沒', 'Haunts', '清晨漁獲市場、河岸市集、老茶館', 'The fish market, Riverside Market, the Old Teahouse'], ['喜歡', 'Likes', '女兒的笑容、挑選食材、打烊擦杯子', 'His daughter\'s smile, fresh ingredients, polishing glasses'], ['討厭', 'Dislikes', '浪費食物、店裡欺負弱小的人', 'Wasted food, bullies'], ['書單', 'Books', '老食譜、手寫菜單筆記', 'Old cookbooks, handwritten recipe notes']] },
      { id: 'town', img: 'ch_town_1', n: ['城中店主', 'Townsfolk'], full: ['城中店主', 'Townsfolk'], role: ['看著學院學生來來去去的老店主們', 'Old shopkeepers who have watched the students come and go'],
        d: ['雨果守著一屋子老書，任誰出價都不賣，總把好書留給歷任文學社社長；妮娜記得每位常客的口味與心事，是新城的消息通，也最愛撮合來店裡的年輕人；但丁曾是工坊技師，因工傷轉行，店裡是少數能讓工坊主與工人同桌辯論的地方；老唐是齒輪灣舊廠房的老鐵匠，粗聲粗氣又話多，把山謬當孫子帶大，當面從不誇他，卻逢人就炫耀這個「小鬼頭」。四人是多年的老朋友，週日晚上常聚在咖啡館聊天、辯論。', 'Hugo keeps a house of old books he will sell to no one, always saving the best for each president of the Literary Society. Nina remembers every regular\'s favorite order and every worry, knows all the new town\'s news, and loves to play matchmaker for the young people who drop by. Dante was a mill technician until an injury changed his trade, and his café is one of the few places where mill owners and workers can share a table and argue in peace. Old Tang, the gruff and talkative blacksmith of the old works in Gear Bay, raised Samuel like a grandson; he never praises the boy to his face, yet brags about him to anyone who will listen. The four are old friends, and on Sunday nights they often gather at the café to chat and argue.'],
        folk: [
          { img: 'townsfolk_hugo', n: ['雨果', 'Hugo'], role: ['渡鴉書屋店主', 'Owner of the Raven Bookshop'], q: ['小讀者，書在等你。', 'Your book awaits.'], t: [['個性', 'Traits', '慢條斯理', 'Unhurried'], ['年齡', 'Age', '65 歲', '65'], ['營業', 'Hours', '9–19 時，週一休', '9–19, closed Monday']] },
          { img: 'townsfolk_nina', n: ['妮娜', 'Nina'], role: ['蜜糖齒輪老闆娘', 'Owner of Honey Gear'], q: ['蛋糕要兩支叉子嗎？', 'Two forks for the cake?'], t: [['個性', 'Traits', '熱情爽朗', 'Cheerful'], ['年齡', 'Age', '40 歲', '40'], ['營業', 'Hours', '8–18 時，賣完即關', '8–18, till sold out']] },
          { img: 'townsfolk_dante', n: ['但丁', 'Dante'], role: ['河畔咖啡館老闆', 'Owner of Riverside Café'], q: ['先喝杯咖啡，再來吵。', 'Coffee first. Then we argue.'], t: [['個性', 'Traits', '直率不羈', 'Blunt'], ['年齡', 'Age', '32 歲', '32'], ['營業', 'Hours', '10–23 時，全年無休', '10–23,\nopen every day']] },
          { img: 'townsfolk_tang', n: ['老唐', 'Old Tang'], role: ['老鐵匠', 'Old Blacksmith'], q: ['那小鬼頭的手藝？我教的！', 'That kid\'s handiwork? I taught him!'], t: [['個性', 'Traits', '粗聲話多', 'Gruff and chatty'], ['年齡', 'Age', '68 歲', '68'], ['地點', 'Where', '齒輪灣舊廠房', 'The old works,\nGear Bay']] }
        ] }
    ]
  },

  /* ---------- 5. 城市導覽 ---------- */
  city: {
    intro: ['架空的十九世紀中葉，蒸汽與煤氣燈的時代。蘭瑟河在維倫分成東西兩條支流，中間夾著一片沙洲：沙洲北半是老城石錨區，南端是長堤碼頭與齒輪灣；東岸是新城新閘區，北側高地則是河鐘學院。舊石橋跨過東支流，連起新舊兩城。', 'An imagined mid-19th century, an age of steam and gaslight. At Verlen the Lancer River splits around a long sandbar: the old town, the Stone Anchor Quarter, covers its northern half, with Long Quay and Gear Bay at its southern tip; the new town, the New Lock District, lies on the east bank, and Riverbell Academy sits on the northern heights. The Old Stone Bridge joins old town and new.'],
    transit: ['學院有坡道升降機直下舊石橋；蒸汽電車從新城經舊石橋開往碼頭，每十五分一班；渡輪往返新城與碼頭，末班九點。', 'The Incline Lift runs from the academy down to the Old Stone Bridge. Steam trams leave the new town every fifteen minutes, crossing the bridge to the quay, and ferries shuttle between the new town and the quay until the last boat at nine.'],
    regions: [
      { id: 'academy', n: ['學院', 'Academy'], full: ['河鐘學院', 'Riverbell Academy'], d: ['北側高地上的灰石哥德式建築群，尖頂鐘樓從全城都看得見，大鐘為全城報時。', 'A grey Gothic campus on the northern heights, its spired clock tower visible from anywhere in the city, its great bell keeping time for all of Verlen.'],
        s: [['sc_main', ['主樓與鐘樓', 'Main Hall & Clock Tower'], ['教室與辦公室都在石造主樓，走廊張貼成績與公告。鐘樓頂層禁止進入，卻常有學生偷溜上去看夜景。', 'Classrooms and offices fill the stone main hall, with grades and notices posted in its corridors. The top of the tower is off limits, yet students often sneak up to watch the city at night.']],
          ['sc_library', ['圖書館', 'Library'], ['三層挑高，黃銅地球儀與舊河道圖林立，管理員十分嚴格。', 'Three soaring floors of brass globes and old river charts, watched over by a strict librarian.']],
          ['sc_workshop', ['工坊棟', 'Workshop Wing'], ['工程科的實習場地，蒸汽機與發條裝置終日作響，偶爾還會傳出小爆炸。', 'The engineering students\' workshop, where steam engines and clockwork clatter all day, with the occasional small explosion.']],
          ['sc_dining', ['大餐廳', 'Great Dining Hall'], ['長桌與吊燈，座位依出身與科系自然分群，坐錯桌常會引來側目。', 'Long tables under chandeliers, where students sit by background and department, and the wrong seat draws stares.']],
          ['sc_hall', ['大禮堂', 'Grand Hall'], ['典禮、演講與舞會的場地，有一座管風琴；平日空無一人，常有人偷偷來練琴。', 'Home to ceremonies, speeches and balls, with a pipe organ that someone is always secretly practicing on.']],
          ['sc_courtyard', ['中庭與迴廊', 'Courtyard & Cloisters'], ['石板中庭有噴泉，是課間閒聊的地方；社團招新的攤位沿著迴廊排開，下雨時大家擠進來躲雨，常因此搭上話。', 'A fountain in a stone courtyard, where students chat between classes. Club recruiting tables line the cloisters, and on rainy days everyone crowds in to stay dry, and conversations begin.']],
          ['sc_lift', ['升降機站與傳信管', 'Lift Station & Message Tubes'], ['放學時升降機前排隊最擠；主樓、宿舍、工坊和社辦都有傳信管口，紙條常送錯樓層。', 'The lift line is longest after class, and pneumatic tubes link the main hall, dorms, workshops and clubrooms, often delivering notes to the wrong floor.']]] },
      { id: 'old', n: ['老城', 'Old Town'], full: ['老城－石錨區', 'Stone Anchor Quarter'], d: ['石屋窄巷、油燈昏黃，熟人往來、重視傳承，房租較低，夜裡早早熄燈。', 'Stone houses, narrow lanes and dim oil lamps. Everyone knows everyone, tradition runs deep, rents are low, and the lights go out early.'],
        s: [['sc_market', ['河岸市集', 'Riverside Market'], ['清晨開市，賣魚獲、蔬果與麵包，也是城中傳聞最早流傳的地方。', 'Opens at dawn with fish, produce and bread, and it\'s where the town\'s rumors start.']],
          ['sc_clock', ['鐘錶匠巷', 'Clockmakers\' Lane'], ['手工老店與量產店面對面，老師傅常在櫥窗前修錶，每到整點，鐘聲此起彼落。', 'Old handcraft shops face new factory stores, masters mend watches in their windows, and every hour their clocks chime over one another.']],
          ['sc_curio', ['舊貨街', 'Curio Street'], ['二手零件、舊地圖與老照片，空氣中混著蠟燭與舊書的氣味，運氣好能淘到老工匠的遺作。', 'Spare parts, old maps and faded photographs in air scented with candles and old books; with luck, you might find a master\'s last work.']],
          ['sc_teahouse', ['老茶館', 'The Old Teahouse'], ['老工匠議事閒談之處，二樓有棋局，茶客多是熟面孔。', 'Where veteran craftsmen gather to talk, with chess upstairs and familiar faces at every table.']],
          ['sc_ink', ['墨水街', 'Ink Street'], ['位於舊石橋西端，書店、印刷坊與二手書攤聚集，學生每天經過。', 'At the west end of the Old Stone Bridge, a street of bookshops, print houses and secondhand stalls that students pass every day.']],
          ['sc_raven', ['渡鴉書屋', 'Raven Bookshop'], ['店主雨果守了一輩子、絕不出售的三層老書店，書架直抵天花板，文學社常在此找資料。', 'A three-story bookshop Hugo has kept all his life and will never sell, with shelves up to the ceiling, and a favorite haunt of the Literary Society.']]] },
      { id: 'new', n: ['新城', 'New Town'], full: ['新城－新閘區', 'New Lock District'], d: ['磚造與鑄鐵建築林立，煤氣燈通明，熱鬧進步，物價也偏高。', 'Brick and cast iron under bright gaslight: lively, modern and a little expensive.'],
        s: [['sc_arcade', ['蘭瑟拱廊', 'Lancer Arcade'], ['鐵架玻璃頂的商街，成衣、帽舖、香水行與文具店林立，午後陽光灑落，是年輕人約會逛街的去處。', 'A glass-roofed shopping street of tailors, milliners, perfumers and stationers, full of afternoon sun and a favorite spot for dates.']],
          ['sc_emporium', ['維倫大商場', 'Verlen Grand Emporium'], ['城邦第一間百貨公司，有蒸汽升降平台，頂樓茶座可以俯瞰新城。', 'The city\'s first department store, with a steam lift and a rooftop tearoom overlooking the new town.']],
          ['sc_honey', ['蜜糖齒輪', 'Honey Gear'], ['妮娜經營的甜品店，現烤司康與熱可可是學生放學的最愛，她常多送常客半塊點心。', 'Nina\'s sweet shop, where fresh scones and hot cocoa await after class, and regulars often get an extra half pastry.']],
          ['sc_cafe', ['河畔咖啡館', 'Riverside Café'], ['但丁經營，書報、棋盤與蒸汽咖啡機，傍晚常有人爭論新舊技術。', 'Run by Dante, with newspapers, chessboards and a steam espresso machine, and evening debates over old craft and new.']],
          ['sc_theatre', ['河岸劇院', 'Riverside Theatre'], ['上演歌劇與戲劇，包廂昂貴、後排站票便宜，散場後街上燈火最盛。', 'Opera and plays, with costly boxes and cheap standing room, and the streets glow brightest when the curtain falls.']],
          ['sc_lumiere', ['光影館', 'Lumière Hall'], ['黑白無聲電影配上現場鋼琴，每月十五有學生特映。', 'Silent films with live piano, and a student screening on the fifteenth of every month.']]] },
      { id: 'quay', n: ['碼頭', 'The Quay'], full: ['齒輪灣與長堤碼頭', 'Gear Bay & Long Quay'], d: ['煙囪林立、蒸汽管線縱橫，空氣中有鐵與機油的氣味。夜晚的碼頭酒館嘈雜，治安也比較亂，偶有走私與賭博的傳聞。', 'A forest of chimneys and tangled steam pipes, the air thick with iron and machine oil. At night the dockside taverns are loud, the streets less safe, and there are whispers of smuggling and gambling.'],
        s: [['sc_gearbay', ['齒輪灣', 'Gear Bay'], ['紡織與機械工坊日夜運轉，汽笛定時響起換班；老工坊的學徒則逐年流失。', 'Textile mills and machine shops run day and night, and the whistle calls each change of shift, while the old workshops lose apprentices year by year.']],
          ['sc_quay', ['長堤碼頭', 'Long Quay'], ['蒸汽明輪船、起重機，以及堆積如山的木箱和麻袋；清晨還有漁獲拍賣。', 'Paddle steamers, cranes and mountains of crates and sacks, with a fish auction at dawn.']],
          ['sc_tavern', ['灰野小館', 'Greyfield Tavern'], ['約翰尼經營的平價餐館，週三公休，招牌是黑啤燉牛肉，工人、水手與學生都常來。', 'Johnny\'s hearty, affordable eatery, closed on Wednesdays, famous for its stout-braised beef and loved by workers, sailors and students alike.']]] }
    ]
  },

  /* ---------- 6. 聊天指南 ---------- */
  chat: {
    opTitle: ['開場一｜散落的社刊', 'Opening 1 | <br class="mbr">Scattered Journals'],
    skip: ['跳過', 'Skip'],
    opNote: ['在 Melting AI 開始聊天時，可以從三種開場中擇一；這是其中的開場一。', 'When you start a chat on Melting AI, you can pick one of three openings. This is Opening 1.'],
    go: ['去聊天', 'Chat now'],
    cmdTitle: ['常用指令', 'Commands'],
    cmdIntro: ['此 AI 聊天目前僅在 Melting AI 平台開放。聊天時點選或輸入以下指令，就能叫出對應的功能。', 'This AI chat is currently available only on Melting AI. Tap or type these commands during the chat to call up each one.'],
    cmds: [
      ['🔄', ['!狀態欄', '!狀態欄 叫人'], ['狀態欄', 'Status Bar'], ['校正文末狀態欄；後面加「叫人」，烙一位此時此地會出現的角色進場', 'Fix the status bar; add “Call” to bring in someone who could turn up here and now']],
      ['📰', ['!報紙'], ['晨報晚報', 'Newspaper'], ['翻開看看今日城中動向，中午前晨報、中午後晚報', 'See what\'s happening in town today: Morning Post before noon, Evening News after'], [['想去現場的話，回覆「前往」即可。', 'Reply Go to head there.']]],
      ['💌', ['!信箱', '!信箱 記憶'], ['傳信管', 'Mailbox'], ['取三封信，偶爾混進一封送錯的；後面加「記憶」，整理近 20 回的關鍵回憶', 'Collect three letters, now and then a misdelivered one; add “Memory” to sum up the last 20 turns'], [['想回信的話，直接在下一則訊息寫下內容和寄送方式。', 'To reply, write your letter and how to send it in your next message.'], ['記憶隨時可用，但不要忘記你的劇情不會停下喔！', 'Memory works anytime, but remember: your story keeps going!']]],
      ['👀', ['!筆記本 角色名'], ['偷看筆記本', 'Notebook'], ['偷看角色筆記本的最新一頁', 'Peek at the latest page of a character\'s notebook'], [['例如「!筆記本 語朵」，隔十回合左右再看下一頁。', 'Like “!Notebook Euduo”. Wait about ten turns before the next peek.']]],
      ['⏳', ['!推進時間'], ['快轉時間', 'Skip Time'], ['快轉到下一個時段，時間、地點可選填', 'Skip to the next part of the day; time and place are optional'], [['例如「!推進時間 放學 渡鴉書屋」。', 'Like “!Skip Time after class Raven Bookshop”.']]]
    ],
    /* 開場一全文：['n', 旁白] 或 ['s', 名字, 台詞] */
    op: [
      [['n', '學院大鐘在高地上長鳴一聲，餘音還沒散盡，主樓前廊已經熱鬧起來。'], ['n', '九月的午後，陽光斜斜穿過哥德式拱廊，在石板上投下一格格光影。剛下課的學生湧進前廊，叫賣聲、笑鬧聲與皮鞋敲在石板上的聲響混成一片。各社的攤位沿著廊柱一字排開：擊劍社掛出交叉的花劍，攝影社的木箱相機架在三腳架上，誰經過都要被拉去拍一張。'], ['n', '最顯眼的是划船社。一艘縮小的賽艇模型橫在兩張長桌上，桌巾垂著金線流蘇，硬生生占去了三個攤位寬。'], ['s', '尼科', '山謬，槳再往左。那邊⸺對，擋住那張破桌子也無所謂。'], ['n', '山謬扛著一支比人還長的木槳，默默往左挪了一步。槳葉正好橫到隔壁桌前，把辯論社的黑板遮去一半。'], ['n', '華特放下手中的粉筆，推了推眼鏡。'], ['s', '華特', '凡恩，依教務處公告，每社攤位一張長桌。你們占了三張，這不叫招新，叫圈地。'], ['s', '尼科', '帕克，規則是給沒本事的人守的。何況這艘船一看就比你那塊黑板有說服力。'], ['n', '他轉著金袖扣，笑得十分愉快。山謬看了華特一眼，又看了看尼科，終究什麼也沒說，只把槳往回收了半寸。'], ['n', '廊柱最末端，公告欄底下的陰影裡，文學社只分到一張窄桌。桌上整齊疊著幾冊《河燈》，旁邊立著一塊手寫木牌：「誠徵讀者，亦徵作者」。'], ['n', '格雷倚著廊柱翻書，像是全然沒注意到這場角落裡的冷清。語朵卻在桌邊轉了兩圈，把空空的竹籃翻過來又翻過去。'], ['s', '語朵', '完了，社長，司康我忘在家裡了！說好用點心拉人的，現在只剩一個空籃子⸺'], ['s', '格雷', '那就讓它空著。空籃子也是一種懸念。'], ['s', '語朵', '懸念又不能吃！'], ['n', '話音剛落，拱廊入口傳來一陣低低的騷動。一個高大的男人提著蓋了布巾的大籃子走進來，粗布外套沾著一點河風的潮氣，學生們不自覺地替他讓出一條路。'], ['s', '語朵', '爸！'], ['s', '約翰尼', '擱在爐子邊了，小寶貝。我趁店裡午後清閒，搭了趟電車過來。'], ['n', '他微笑著掀開布巾，奶油與烤麥的香氣立刻漫開，連攝影社的人都探過頭來。尼科清了清嗓子，難得端正了語氣。'], ['s', '尼科', '杜瓦爾先生，日安。'], ['s', '約翰尼', '日安。分著吃，別搶。'], ['n', '就在這時，你走進了前廊。'], ['n', '山謬收槳時槳尾一偏，碰倒了文學社桌角那疊《河燈》。紙頁嘩啦散開，最上面一冊正好滑到你腳邊。'], ['n', '前廊靜了一瞬。'], ['s', '尼科', '……山謬。'], ['n', '山謬擱下槳，大步走過來想撿，卻在你面前停住，粗糙的手懸在半空。'], ['n', '格雷闔上書，抬起頭，琥珀色的眼睛裡浮起一點笑意。'], ['s', '格雷', '巧了。看來今天第一位讀者，是被書自己找上的。'], ['n', '語朵接過司康籃探出頭；華特看看散落的社刊，又看看占了三張桌子的賽艇模型，彷彿剛找到一條新的論據。']],
      [['n', 'The great bell of the Academy tolled once on the heights, and before its echo had faded the front arcade of the Main Hall was already alive with noise.'], ['n', 'September\'s afternoon sun slanted through the Gothic arches, laying squares of light and shadow across the flagstones. Students fresh from class poured into the arcade, and the cries of club members, laughter and the click of leather shoes on stone ran together into one din. The booths stood in a row along the columns: the Fencing Club had hung up a pair of crossed foils, and the Photography Club had set a wooden box camera on a tripod, pulling in anyone who passed for a portrait.'], ['n', 'The most conspicuous of all was the Rowing Club. A scale model of a racing shell lay across two long tables, the tablecloth hung with gold-thread tassels, and it took up the width of three booths without the least apology.'], ['s', 'Nico', 'Samuel, the oar further left. There. Yes, never mind if it blocks that shabby table.'], ['n', 'Samuel, shouldering a wooden oar taller than himself, shifted a step to the left without a word. The blade came to rest right across the next table and hid half of the Debate Club\'s blackboard.'], ['n', 'Walter set down his chalk and pushed up his glasses.'], ['s', 'Walter', 'Vane, by the registrar\'s notice, each club gets one table. You\'ve taken three. That isn\'t recruitment. That\'s annexation.'], ['s', 'Nico', 'Parker, rules are for people with no talent. Besides, anyone can see this boat is more persuasive than your little blackboard.'], ['n', 'He turned his gold cufflink, looking thoroughly pleased with himself. Samuel glanced at Walter, then at Nico, and in the end said nothing, only drew the oar back half an inch.'], ['n', 'At the far end of the colonnade, in the shade beneath the notice board, the Literary Society had been given a single narrow table. On it lay a neat stack of River Lantern journals, and beside them stood a hand-lettered wooden sign: “Readers wanted. Writers too.”'], ['n', 'Grey leaned against a column, turning the pages of a book, as though he had not noticed how quiet his corner was. Euduo, however, had circled the table twice and was turning an empty wicker basket over and over.'], ['s', 'Euduo', 'Oh no, President, I left the scones at home! We said we\'d win people over with sweets, and all we\'ve got is an empty basket...'], ['s', 'Grey', 'Then leave it empty. An empty basket is a kind of suspense.'], ['s', 'Euduo', 'You can\'t eat suspense!'], ['n', 'Hardly had she spoken when a low stir rose at the arcade\'s entrance. A tall man came in carrying a large basket under a cloth, his rough coat still damp with river air, and the students stepped aside for him without quite knowing why.'], ['s', 'Euduo', 'Dad!'], ['s', 'Johnny', 'You left them by the stove, sweetheart. The shop was quiet this afternoon, so I took the tram over.'], ['n', 'He smiled and lifted the cloth, and the smell of butter and toasted wheat spread at once. Even the Photography Club leaned over to look. Nico cleared his throat and, for once, straightened his tone.'], ['s', 'Nico', 'Good day, Mr. Duval.'], ['s', 'Johnny', 'Good day. Share them. No grabbing.'], ['n', 'It was then that you walked into the arcade.'], ['n', 'As Samuel brought the oar back, its end swung wide and knocked over the stack of River Lantern at the corner of the Literary Society\'s table. The pages scattered, and the top copy slid right to your feet.'], ['n', 'For a moment the arcade fell silent.'], ['s', 'Nico', '...Samuel.'], ['n', 'Samuel set down the oar and strode over to pick it up, but stopped in front of you, his rough hand hanging in the air.'], ['n', 'Grey closed his book and looked up, a hint of amusement rising in his amber eyes.'], ['s', 'Grey', 'What a coincidence. It seems today\'s first reader was found by the book itself.'], ['n', 'Euduo peeked out from behind the scone basket. Walter looked at the scattered journals, then at the racing shell occupying three tables, as if he had just found a new argument.']]
    ]
  },

  /* ---------- 7. 周邊網站 ---------- */
  more: {
    leftTitle: ['維倫的其他角落', 'More of Verlen'],
    rightTitle: ['相關網站', 'Related Sites'],
    soon: ['即將開放', 'Coming soon'],
    here: [
      { img: 'bn_tour', t: ['維倫漫遊', 'Wander Verlen'], d: ['推開小房子的門，帶你漫遊維倫各個角落。', 'Open a little door and wander every corner of Verlen.'], b: [{ url: 'tour', t: ['開始漫遊', 'Start wandering'] }] },
      { img: 'bn_town', t: ['維倫 AI 城邦', 'Verlen AI Town'], d: ['十位居民自己走動、相遇、交談，還能偷看 AI 小劇場。', 'Ten residents wander, meet and talk. Peek at their AI scenes.'], b: [{ url: 'town', t: ['進入城邦', 'Enter the town'] }] },
      { img: 'bn_pet', t: ['維倫祕密市民（桌寵）', 'The Citizens of Verlen'], d: ['六位市民搬進你的桌面：散步、發呆、整點報時。', 'Desktop pets that stroll, daydream and chime the hour.'], b: [{ url: 'petWeb', t: ['體驗版', 'Try it'] }, { url: 'petPC', t: ['PC 下載', 'For PC'], ic: 'dl' }] }
    ],
    sites: [
      { img: 'bn_site', t: ['維倫官網', 'Bells of Verlen'], d: ['世界觀、角色故事、開場與桌寵的完整介紹。', 'The full guide to the world, characters and openings.'], b: [{ url: 'site', t: ['前往官網', 'Visit the site'] }] },
      { img: 'bn_song', t: ['同名主題曲', 'Theme Song'], d: ['〈Verlen Before We Graduate〉', '"Verlen Before We Graduate"'], b: [{ act: 'song', t: ['聽主題曲', 'Listen'], ic: 'play' }] },
      { img: 'bn_trove', t: ['Eu 的百寶屋', 'Eu\'s Treasure Trove'], d: ['作者的作品集：AI 角色聊天、小遊戲與更多作品。', 'The creator\'s portfolio: AI characters, mini games and more.'], b: [{ url: 'trove', t: ['前往百寶屋', 'Visit the trove'] }] }
    ]
  }
};
