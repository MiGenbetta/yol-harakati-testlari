window.AVTO_CATEGORIES = [
  { id: 'belgilar', name: "Yo'l belgilari", desc: "Ogohlantiruvchi, imtiyoz, taqiqlovchi, buyuruvchi va axborot belgilari" },
  { id: 'tezlik', name: "Tezlik va quvib o'tish", desc: "Harakatlanish tezligi me'yorlari va quvib o'tish qoidalari" },
  { id: 'chorraha', name: "Chorrahalardan o'tish", desc: "Tartibga solingan va solinmagan chorrahalar, svetofor va tartibga soluvchi" },
  { id: 'toxtash', name: "To'xtash va to'xtab turish", desc: "Ruxsat etilgan va taqiqlangan joylar, masofa talablari" },
  { id: 'qoidalar', name: "Umumiy qoidalar va xavfsizlik", desc: "Haydovchi majburiyatlari, chiroqlar, xavfsizlik kamari va yo'lovchi tashish" }
];

window.AVTO_SIGNS = [
  { code: '1.1', name: "Shlagbaumli temir yo'l kesishmasi", group: "Ogohlantiruvchi belgilar", desc: "Oldinda shlagbaum bilan jihozlangan temir yo'l kesishmasi borligidan ogohlantiradi.", svg: '<svg viewBox="0 0 100 100"><polygon points="50,8 94,86 6,86" fill="#fff" stroke="#d32f2f" stroke-width="8" stroke-linejoin="round"/><path d="M34 74V56h32v18M34 62h32M41 56v18M50 56v18M59 56v18" stroke="#111" stroke-width="4" fill="none"/></svg>' },
  { code: '1.20', name: "Piyodalar o'tish joyi", group: "Ogohlantiruvchi belgilar", desc: "5.19.1, 5.19.2 belgilari va 1.14.1-1.14.2 chiziqlari bilan belgilangan piyodalar o'tish joyiga yaqinlashish haqida ogohlantiradi.", svg: '<svg viewBox="0 0 100 100"><polygon points="50,8 94,86 6,86" fill="#fff" stroke="#d32f2f" stroke-width="8" stroke-linejoin="round"/><circle cx="50" cy="40" r="5" fill="#111"/><path d="M50 46l-7 15m7-15l7 11m-7-7l-4 18m4-18l8 18M32 76h6m8 0h8m8 0h6" stroke="#111" stroke-width="4" stroke-linecap="round"/></svg>' },
  { code: '1.23', name: "Bolalar", group: "Ogohlantiruvchi belgilar", desc: "Maktab, bog'cha yoki bolalar maydonchasi yaqinidagi yo'l qismida bolalar chiqib qolishi mumkinligidan ogohlantiradi.", svg: '<svg viewBox="0 0 100 100"><polygon points="50,8 94,86 6,86" fill="#fff" stroke="#d32f2f" stroke-width="8" stroke-linejoin="round"/><circle cx="43" cy="43" r="4" fill="#111"/><circle cx="59" cy="48" r="3.5" fill="#111"/><path d="M43 48l-6 18m6-14l8 14m8-13l-4 13m4-11l7 11" stroke="#111" stroke-width="4" stroke-linecap="round"/></svg>' },
  { code: '2.1', name: "Asosiy yo'l", group: "Imtiyoz belgilari", desc: "Tartibga solinmagan chorrahalarda birinchi bo'lib o'tish huquqini beradi.", svg: '<svg viewBox="0 0 100 100"><polygon points="50,6 94,50 50,94 6,50" fill="#fff" stroke="#111" stroke-width="3"/><polygon points="50,22 78,50 50,78 22,50" fill="#fbc02d" stroke="#111" stroke-width="2"/></svg>' },
  { code: '2.4', name: "Yo'l bering", group: "Imtiyoz belgilari", desc: "Haydovchi kesishayotgan yoki asosiy yo'ldan kelayotgan transport vositalariga yo'l berishi shart.", svg: '<svg viewBox="0 0 100 100"><polygon points="8,16 92,16 50,88" fill="#fff" stroke="#d32f2f" stroke-width="9" stroke-linejoin="round"/></svg>' },
  { code: '2.5', name: "To'xtamasdan harakatlanish taqiqlangan", group: "Imtiyoz belgilari", desc: "To'xtash chizig'i oldida, u bo'lmasa kesishayotgan qatnov qismi chetida to'xtamasdan o'tish taqiqlanadi.", svg: '<svg viewBox="0 0 100 100"><polygon points="32,8 68,8 92,32 92,68 68,92 32,92 8,68 8,32" fill="#d32f2f" stroke="#fff" stroke-width="4"/><text x="50" y="59" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="bold" font-size="25">STOP</text></svg>' },
  { code: '3.1', name: "Kirish taqiqlangan", group: "Taqiqlovchi belgilar", desc: "Barcha transport vositalarining mazkur yo'nalishda kirishi taqiqlanadi (yo'nalishli transport vositalaridan tashqari).", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#d32f2f"/><rect x="18" y="41" width="64" height="18" rx="2" fill="#fff"/></svg>' },
  { code: '3.2', name: "Harakatlanish taqiqlangan", group: "Taqiqlovchi belgilar", desc: "Barcha transport vositalarining harakatlanishi taqiqlanadi (belgilangan istisnolardan tashqari).", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#fff" stroke="#d32f2f" stroke-width="11"/></svg>' },
  { code: '3.20', name: "Quvib o'tish taqiqlangan", group: "Taqiqlovchi belgilar", desc: "Barcha transport vositalarini quvib o'tish taqiqlanadi (30 km/soatdan sekin yuruvchilar, ot-arava, moped va ikki g'ildirakli mototsikllardan tashqari).", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#fff" stroke="#d32f2f" stroke-width="10"/><rect x="24" y="44" width="21" height="16" rx="4" fill="#d32f2f"/><rect x="55" y="44" width="21" height="16" rx="4" fill="#111"/><circle cx="29" cy="62" r="3" fill="#d32f2f"/><circle cx="40" cy="62" r="3" fill="#d32f2f"/><circle cx="60" cy="62" r="3" fill="#111"/><circle cx="71" cy="62" r="3" fill="#111"/></svg>' },
  { code: '3.24', name: "Maksimal tezlik cheklangan (50)", group: "Taqiqlovchi belgilar", desc: "Belgida ko'rsatilgan tezlikdan (50 km/soat) ortiq tezlikda harakatlanish taqiqlanadi.", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#fff" stroke="#d32f2f" stroke-width="10"/><text x="50" y="63" text-anchor="middle" fill="#111" font-family="Arial,sans-serif" font-weight="bold" font-size="38">50</text></svg>' },
  { code: '3.27', name: "To'xtash taqiqlangan", group: "Taqiqlovchi belgilar", desc: "Transport vositalarining to'xtashi va to'xtab turishi taqiqlanadi.", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#1565c0" stroke="#d32f2f" stroke-width="10"/><line x1="23" y1="23" x2="77" y2="77" stroke="#d32f2f" stroke-width="9"/><line x1="77" y1="23" x2="23" y2="77" stroke="#d32f2f" stroke-width="9"/></svg>' },
  { code: '3.28', name: "To'xtab turish taqiqlangan", group: "Taqiqlovchi belgilar", desc: "Transport vositalarining to'xtab turishi taqiqlanadi, biroq qisqa muddatga to'xtashga ruxsat etiladi.", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#1565c0" stroke="#d32f2f" stroke-width="10"/><line x1="23" y1="23" x2="77" y2="77" stroke="#d32f2f" stroke-width="9"/></svg>' },
  { code: '4.1.1', name: "To'g'riga harakatlanish", group: "Buyuruvchi belgilar", desc: "Faqat strelka ko'rsatgan to'g'ri yo'nalishda harakatlanishga ruxsat etiladi.", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#1565c0" stroke="#fff" stroke-width="3"/><path d="M50 20L32 42h12v36h12V42h12z" fill="#fff"/></svg>' },
  { code: '4.3', name: "Aylanma harakat", group: "Buyuruvchi belgilar", desc: "Strelkalar bilan ko'rsatilgan yo'nalishda aylanma harakatlanishga ruxsat etiladi.", svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#1565c0" stroke="#fff" stroke-width="3"/><circle cx="50" cy="50" r="22" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="28 18"/><polygon points="50,20 62,31 44,35" fill="#fff"/><polygon points="78,56 64,65 65,48" fill="#fff"/><polygon points="24,62 27,44 40,55" fill="#fff"/></svg>' },
  { code: '5.15', name: "To'xtab turish joyi", group: "Axborot-ko'rsatkich belgilari", desc: "Transport vositalari uchun maxsus ajratilgan to'xtab turish joyini bildiradi.", svg: '<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="10" fill="#1565c0" stroke="#fff" stroke-width="3"/><text x="50" y="70" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="bold" font-size="60">P</text></svg>' },
  { code: '5.19.1', name: "Piyodalar o'tish joyi", group: "Axborot-ko'rsatkich belgilari", desc: "Yo'lning piyodalar kesib o'tishi uchun ajratilgan qismi chegarasini ko'rsatadi.", svg: '<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="10" fill="#1565c0" stroke="#fff" stroke-width="3"/><polygon points="50,18 82,78 18,78" fill="#fff"/><circle cx="50" cy="40" r="4.5" fill="#111"/><path d="M50 45l-6 14m6-14l6 10m-6-6l-4 15m4-15l7 15M34 73h6m7 0h6m7 0h6" stroke="#111" stroke-width="3.5" stroke-linecap="round"/></svg>' },
  { code: '5.21', name: "Turar-joy dahasi", group: "Axborot-ko'rsatkich belgilari", desc: "Turar-joy dahasi boshlanishini bildiradi; bu hududda piyodalar ustunlikka ega va tezlik 20 km/soat bilan cheklanadi.", svg: '<svg viewBox="0 0 100 100"><rect x="8" y="14" width="84" height="72" rx="8" fill="#1565c0" stroke="#fff" stroke-width="3"/><polygon points="20,46 36,30 52,46" fill="#fff"/><rect x="24" y="46" width="24" height="22" fill="#fff"/><rect x="56" y="54" width="24" height="12" rx="3" fill="#fff"/><circle cx="62" cy="68" r="3.5" fill="#fff"/><circle cx="74" cy="68" r="3.5" fill="#fff"/><circle cx="46" cy="72" r="3" fill="#fff"/><line x1="20" y1="76" x2="80" y2="76" stroke="#fff" stroke-width="3"/></svg>' }
];

window.AVTO_QUESTIONS = [
  {
    id: 1, ticket: 1, category: 'belgilar', signCode: '2.5',
    question: "2.5 (STOP) belgisi o'rnatilgan chorrahada to'xtash chizig'i bo'lmasa, haydovchi qayerda to'xtashi shart?",
    options: ["Belgining ro'parasida", "Kesishayotgan qatnov qismi chetida", "Chorrahaga 10 metr qolganda", "Faqat boshqa mashina bo'lsa to'xtaydi"],
    correct: 1,
    explanation: "2.5 belgisi oldida to'xtash chizig'i (1.12) bo'lsa uning oldida, chiziq bo'lmasa esa kesishayotgan qatnov qismining chetida to'xtash shart."
  },
  {
    id: 2, ticket: 1, category: 'tezlik', signCode: null,
    question: "O'zbekistonda aholi punktlarida barcha transport vositalarining umumiy maksimal tezligi qancha etib belgilangan?",
    options: ["50 km/soat", "60 km/soat", "70 km/soat", "80 km/soat"],
    correct: 1,
    explanation: "O'zbekiston YHQ ga ko'ra aholi punktlarida transport vositalarining tezligi 60 km/soatdan oshmasligi kerak (boshqa cheklov belgilari bo'lmasa)."
  },
  {
    id: 3, ticket: 1, category: 'chorraha', signCode: null,
    question: "Teng ahamiyatli yo'llar kesishadigan tartibga solinmagan chorrahada haydovchi qaysi transport vositasiga yo'l berishi kerak?",
    options: ["Chap tomondan yaqinlashayotganiga", "O'ng tomondan yaqinlashayotganiga", "Tezroq kelayotganiga", "Katta yuk mashinalariga"],
    correct: 1,
    explanation: "Teng ahamiyatli chorrahada 'o'ng qo'l qoidasi' amal qiladi: haydovchi o'ng tomondan yaqinlashayotgan transport vositasiga yo'l berishi shart."
  },
  {
    id: 4, ticket: 1, category: 'toxtash', signCode: null,
    question: "Piyodalar o'tish joyidan necha metr oldin transport vositasini to'xtatish taqiqlanadi?",
    options: ["3 metrdan kam masofada", "5 metrdan kam masofada", "10 metrdan kam masofada", "15 metrdan kam masofada"],
    correct: 1,
    explanation: "Piyodalar o'tish joyida va undan 5 metrdan kam masofa oldin to'xtash taqiqlanadi (o'tish joyidan o'tgandan keyin darhol to'xtash mumkin)."
  },
  {
    id: 5, ticket: 1, category: 'qoidalar', signCode: null,
    question: "Yengil avtomobilda harakatlanayotganda xavfsizlik kamarini taqish kimlar uchun majburiy?",
    options: ["Faqat haydovchi uchun", "Faqat aholi punktidan tashqarida", "Haydovchi va old o'rindiqdagi yo'lovchi uchun", "Hech kim uchun majburiy emas"],
    correct: 2,
    explanation: "YHQ ga binoan konstruksiyasida xavfsizlik kamarlari nazarda tutilgan transport vositasida haydovchi ham, old o'rindiqdagi yo'lovchi ham kamarni taqishi shart."
  },
  {
    id: 6, ticket: 1, category: 'belgilar', signCode: '1.1',
    question: "1.1 yo'l belgisi haydovchini nimadan ogohlantiradi?",
    options: ["Shlagbaumsiz temir yo'l kesishmasidan", "Shlagbaumli temir yo'l kesishmasidan", "Ko'tariladigan ko'prikdan", "Tramvay yo'li kesishmasidan"],
    correct: 1,
    explanation: "1.1 belgisi oldinda shlagbaum bilan jihozlangan temir yo'l kesishmasi borligidan ogohlantiradi."
  },
  {
    id: 7, ticket: 1, category: 'tezlik', signCode: null,
    question: "Turar-joy dahalari va hovli hududlarida maksimal harakatlanish tezligi qancha?",
    options: ["10 km/soat", "20 km/soat", "30 km/soat", "40 km/soat"],
    correct: 1,
    explanation: "Turar-joy dahalari va yondosh hududlarda transport vositalarining tezligi 20 km/soatdan oshmasligi shart."
  },
  {
    id: 8, ticket: 1, category: 'chorraha', signCode: null,
    question: "Agar tartibga soluvchining ishoralari svetofor signallari va imtiyoz belgilariga zid bo'lsa, haydovchi nimaga amal qilishi kerak?",
    options: ["Svetoforga", "Imtiyoz belgilariga", "Tartibga soluvchining ishoralariga", "O'ng qo'l qoidasiga"],
    correct: 2,
    explanation: "Haydovchilar tartibga soluvchining signallari va ko'rsatmalarini svetofor chiroqlari hamda yo'l belgilarining talablariga zid kelgan hollarda ham bajarishi shart."
  },
  {
    id: 9, ticket: 1, category: 'toxtash', signCode: '3.27',
    question: "3.27 'To'xtash taqiqlangan' belgisi amal qiladigan hududda yo'lovchi tushirish uchun qisqa muddatga to'xtash mumkinmi?",
    options: ["Ha, 5 daqiqagacha mumkin", "Yo'q, to'xtash ham taqiqlanadi", "Faqat avariya chirog'ini yoqib mumkin", "Faqat tunda mumkin"],
    correct: 1,
    explanation: "3.27 belgisi ta'sir doirasida har qanday to'xtash va to'xtab turish taqiqlanadi (belgilangan yo'nalishli transport to'xtash joylaridan tashqari)."
  },
  {
    id: 10, ticket: 1, category: 'qoidalar', signCode: null,
    question: "Qarama-qarshi kelayotgan transport vositasiga kamida necha metr masofa qolganda uzoqni yorituvchi chiroqni yaqiniga o'tkazish shart?",
    options: ["50 metr", "100 metr", "150 metr", "300 metr"],
    correct: 2,
    explanation: "Ko'zni qamashtirmaslik uchun qarama-qarshi kelayotgan transport vositasiga kamida 150 metr qolganda uzoqni yorituvchi chiroq yaqinni yorituvchiga o'tkazilishi kerak."
  },
  {
    id: 11, ticket: 2, category: 'belgilar', signCode: '2.1',
    question: "2.1 'Asosiy yo'l' belgisi o'rnatilgan tartibga solinmagan chorrahada haydovchi qanday huquqqa ega?",
    options: ["Barcha yo'nalishlarga to'xtamasdan birinchi o'tish", "Kesishayotgan yo'ldagi transportlarga nisbatan imtiyozga", "Tezlikni cheksiz oshirish", "Piyodalarga yo'l bermaslik"],
    correct: 1,
    explanation: "2.1 belgisi tartibga solinmagan chorrahalarda kesishayotgan (ikkinchi darajali) yo'ldan kelayotgan transport vositalariga nisbatan birinchi o'tish huquqini beradi."
  },
  {
    id: 12, ticket: 2, category: 'tezlik', signCode: null,
    question: "Maktab va maktabgacha ta'lim tashkilotlari atrofidagi yo'llarda (300 metrgacha masofada) ruxsat etilgan maksimal tezlik qancha?",
    options: ["20 km/soat", "30 km/soat", "40 km/soat", "50 km/soat"],
    correct: 1,
    explanation: "Tegishli yo'l belgilari o'rnatilgan maktab va maktabgacha ta'lim tashkilotlari oldidagi yo'llarda tezlik 30 km/soatdan oshmasligi belgilangan."
  },
  {
    id: 13, ticket: 2, category: 'chorraha', signCode: null,
    question: "Svetoforning miltillovchi sariq chirog'i nimani bildiradi?",
    options: ["Harakatlanishni taqiqlaydi", "Chorraha tartibga solinmaganligini bildiradi va harakatga ruxsat beradi", "Tez orada qizil yonishini", "Faqat o'ngga burilishga ruxsat beradi"],
    correct: 1,
    explanation: "Miltillovchi sariq signal harakatlanishga ruxsat beradi va tartibga solinmagan chorraha yoki piyodalar o'tish joyi borligi haqida ogohlantiradi."
  },
  {
    id: 14, ticket: 2, category: 'toxtash', signCode: null,
    question: "Chorrahadagi qatnov qismlari kesishmasining chetidan kamida necha metr masofada to'xtash taqiqlanadi?",
    options: ["3 metr", "5 metr", "10 metr", "15 metr"],
    correct: 1,
    explanation: "Qatnov qismlari kesishmasida hamda kesishayotgan qatnov qismi chetidan 5 metrdan kam masofada to'xtash taqiqlanadi."
  },
  {
    id: 15, ticket: 2, category: 'qoidalar', signCode: null,
    question: "Alkogolli ichimlik ta'sirida yoki charchoq holatida transport vositasini boshqarishga ruxsat beriladimi?",
    options: ["Faqat qisqa masofaga ruxsat beriladi", "Faqat tezlikni pasaytirib ruxsat beriladi", "Qat'iyan taqiqlanadi", "Faqat hamroh bo'lsa mumkin"],
    correct: 2,
    explanation: "YHQ ga ko'ra alkogol, giyohvandlik vositalari ta'sirida, shuningdek harakat xavfsizligiga tahdid soluvchi charchoq yoki kasallik holatida boshqarish qat'iyan taqiqlanadi."
  },
  {
    id: 16, ticket: 2, category: 'belgilar', signCode: '3.1',
    question: "3.1 'Kirish taqiqlangan' belgisi o'rnatilgan yo'nalishda qaysi transport vositalariga kirishga ruxsat etiladi?",
    options: ["Yengil avtomobillarga", "Yo'nalishli transport vositalariga", "Yuk avtomobillariga", "Mototsikllarga"],
    correct: 1,
    explanation: "3.1 belgisi barcha transport vositalarining kirishini taqiqlaydi, faqat belgilangan yo'nalishli transport vositalari (avtobus, trolleybus, tramvay) bundan mustasno."
  },
  {
    id: 17, ticket: 2, category: 'tezlik', signCode: '3.20',
    question: "3.20 'Quvib o'tish taqiqlangan' belgisi ta'sir hududida qaysi transport vositasini quvib o'tish mumkin?",
    options: ["Yuk avtomobilini", "40 km/soat tezlikda ketayotgan traktorni", "30 km/soatdan kam tezlikda ketayotgan sekin yurar transportni", "Avtobusni"],
    correct: 2,
    explanation: "3.20 belgisi hududida sekin yurar (30 km/soatgacha) transport vositalarini, ot-aravalarni, mopedlarni va kajavasiz ikki g'ildirakli mototsikllarni quvib o'tishga ruxsat etiladi."
  },
  {
    id: 18, ticket: 2, category: 'chorraha', signCode: '4.3',
    question: "4.3 'Aylanma harakat' belgisi o'rnatilgan chorrahada aylanaga kirayotgan haydovchi kimga yo'l beradi?",
    options: ["Imtiyoz belgilari bo'lmasa, aylanada harakatlanayotgan transportga yo'l beradi", "Har doim aylanaga kirayotgan ustunlikka ega", "Faqat avtobuslarga", "Hech kimga yo'l bermaydi"],
    correct: 0,
    explanation: "Aylanma harakat tashkil etilgan chorrahaga kirishda (2.4 va 4.3 belgilari bilan) haydovchi aylanada harakatlanayotgan transport vositalariga yo'l berishi shart."
  },
  {
    id: 19, ticket: 2, category: 'toxtash', signCode: '3.28',
    question: "3.28 'To'xtab turish taqiqlangan' belgisi ta'sir doirasida yo'lovchini tushirish uchun to'xtash mumkinmi?",
    options: ["Yo'q, umuman to'xtash mumkin emas", "Ha, to'xtashga (5 daqiqagacha) ruxsat etiladi", "Faqat yuk tushirish uchun mumkin", "Faqat dam olish kunlari mumkin"],
    correct: 1,
    explanation: "3.28 belgisi faqat to'xtab turishni (5 daqiqadan ortiq) taqiqlaydi, yo'lovchi tushirish-chiqarish yoki yuk ortish-tushirish uchun to'xtashga ruxsat etiladi."
  },
  {
    id: 20, ticket: 2, category: 'qoidalar', signCode: null,
    question: "Majburiy to'xtaganda avariya to'xtash belgisi aholi punktida va undan tashqarida transportdan kamida necha metr masofada qo'yiladi?",
    options: ["5 m va 15 m", "10 m va 20 m", "15 m va 30 m", "20 m va 50 m"],
    correct: 2,
    explanation: "Avariya to'xtash belgisi aholi punktlarida transport vositasidan kamida 15 metr, aholi punktidan tashqarida esa kamida 30 metr masofada o'rnatiladi."
  },
  {
    id: 21, ticket: 3, category: 'belgilar', signCode: '2.4',
    question: "2.4 'Yo'l bering' belgisi haydovchidan har doim to'xtashni talab qiladimi?",
    options: ["Ha, har doim to'xtash shart", "Yo'q, agar kesishayotgan yo'ldan kelayotgan transportga xalaqit bermasa, to'xtamasdan o'tish mumkin", "Faqat qishda to'xtash shart", "Faqat tunda to'xtash shart"],
    correct: 1,
    explanation: "2.4 belgisi asosiy yo'ldagi transport vositalariga xalaqit bermaslikni talab qiladi; yo'l bo'sh bo'lsa to'xtamasdan harakatlanish mumkin."
  },
  {
    id: 22, ticket: 3, category: 'tezlik', signCode: null,
    question: "Aholi punktidan tashqarida (avtomagistral bo'lmagan) yo'llarda yengil avtomobillarning maksimal tezligi qancha?",
    options: ["80 km/soat", "90 km/soat", "100 km/soat", "110 km/soat"],
    correct: 2,
    explanation: "Aholi punktidan tashqarida yengil avtomobillarga ko'pi bilan 100 km/soat tezlikda harakatlanishga ruxsat etiladi."
  },
  {
    id: 23, ticket: 3, category: 'chorraha', signCode: null,
    question: "Shlagbaumsiz temir yo'l kesishmasida taqiqlovchi ishora yonganda (to'xtash chizig'i va 2.5 belgisi bo'lmasa) yaqin relsdan necha metr narida to'xtash kerak?",
    options: ["5 metr", "10 metr", "15 metr", "20 metr"],
    correct: 1,
    explanation: "Shlagbaum, to'xtash chizig'i va 2.5 belgisi bo'lmagan temir yo'l kesishmasida yaqin relsgacha kamida 10 metr masofa qoldirib to'xtash shart."
  },
  {
    id: 24, ticket: 3, category: 'toxtash', signCode: null,
    question: "Qanday holatda transport vositasining harakatsiz turishi 'to'xtash' deb hisoblanadi?",
    options: ["Yo'lovchi chiqarish/tushirish yoki yuk ortish bilan bog'liq bo'lsa va 5 daqiqagacha davom etsa", "Har qanday 1 soatlik turish", "Faqat dvigatel o'chirilganda", "Faqat tunda"],
    correct: 0,
    explanation: "Transport vositasining harakatini 5 daqiqagacha (yoki yo'lovchi tushirish/chiqarish, yuk ortish/tushirish uchun zarur bo'lgan bundan ortiq vaqtga) atayin to'xtatish 'to'xtash' deyiladi."
  },
  {
    id: 25, ticket: 3, category: 'qoidalar', signCode: null,
    question: "Transport vositasini boshqarish vaqtida haydovchiga telefondan foydalanish qanday tartibda ruxsat etiladi?",
    options: ["Umuman taqiqlanadi", "Qo'lni band qilmaydigan maxsus texnik vositalar (garnitura) orqali mumkin", "Faqat svetoforda qizil chiroqda mumkin", "Faqat tezlik 40 km/soatdan past bo'lganda"],
    correct: 1,
    explanation: "Harakatlanish vaqtida haydovchiga qo'lini band qilmasdan muloqot olib borish imkonini beruvchi texnik vositalar (Bluetooth/garnitura) orqali gaplashishga ruxsat etiladi."
  },
  {
    id: 26, ticket: 3, category: 'belgilar', signCode: '1.20',
    question: "1.20 (ogohlantiruvchi) va 5.19.1 (axborot-ko'rsatkich) belgilarining asosiy farqi nimada?",
    options: ["Farqi yo'q", "1.20 o'tish joyiga yaqinlashishdan ogohlantiradi, 5.19.1 esa bevosita o'tish joyi chegarasini bildiradi", "1.20 faqat bolalar uchun", "5.19.1 taqiqlovchi belgi"],
    correct: 1,
    explanation: "1.20 belgisi piyodalar o'tish joyidan oldinroq ogohlantiradi (aholi punktida 50-100 m), 5.19.1 esa piyodalar o'tish joyining o'zida o'rnatiladi."
  },
  {
    id: 27, ticket: 3, category: 'tezlik', signCode: '3.24',
    question: "3.24 'Maksimal tezlik cheklangan (50)' belgisi o'z ta'sir kuchini qayerda yo'qotadi?",
    options: ["100 metrdan keyin", "O'rnatilgan joydan eng yaqin chorrahagacha (yoki aholi punkti oxirigacha)", "Faqat keyingi svetoforda", "200 metrdan keyin"],
    correct: 1,
    explanation: "3.24 belgisi o'rnatilgan joydan eng yaqin chorrahagacha, chorraha bo'lmagan aholi punktlarida esa aholi punkti oxirigacha amal qiladi (yoki 3.25/3.31 bilan bekor qilinadi)."
  },
  {
    id: 28, ticket: 3, category: 'chorraha', signCode: null,
    question: "Tartibga soluvchining qo'li yuqoriga ko'tarilgan holati barcha yo'l harakati qatnashchilari uchun nimani bildiradi?",
    options: ["Tezlikni oshirishni", "Barcha yo'nalishlarda harakatlanish taqiqlanganligini", "Faqat o'ngga burilishni", "Piyodalar o'tishini"],
    correct: 1,
    explanation: "Tartibga soluvchining qo'li yuqoriga ko'tarilganda barcha transport vositalari va piyodalarning har qanday yo'nalishda harakatlanishi taqiqlanadi (svetoforning sariq ishorasiga teng)."
  },
  {
    id: 29, ticket: 3, category: 'toxtash', signCode: null,
    question: "Quyidagi joylardan qaysi birida to'xtash ham, to'xtab turish ham qat'iyan taqiqlanadi?",
    options: ["Yo'l yoqasida", "Tunnellar, ko'priklar, estakadalar va ularning ostida", "5.15 belgisi ostida", "Turar-joy dahasida"],
    correct: 1,
    explanation: "Tunnellarda, temir yo'l kesishmalarida, ko'priklar va estakadalarda (har bir yo'nalishda 3 tadan kam bo'lak bo'lsa) hamda ularning ostida to'xtash taqiqlanadi."
  },
  {
    id: 30, ticket: 3, category: 'qoidalar', signCode: null,
    question: "Tartibga solinmagan piyodalar o'tish joyiga yaqinlashayotgan haydovchi yo'lga chiqqan piyodaga nisbatan qanday harakat qilishi kerak?",
    options: ["Signal berib ogohlantirishi", "Tezlikni kamaytirishi yoki to'xtab piyodaga yo'l berishi", "Piyodani aylanib o'tishi", "Tezroq o'tib ketishi"],
    correct: 1,
    explanation: "Haydovchi piyodalar o'tish joyidan o'tayotgan yoki o'tish uchun qatnov qismiga chiqqan piyodalarga yo'l berishi shart."
  },
  {
    id: 31, ticket: 4, category: 'belgilar', signCode: '4.1.1',
    question: "Chorraha oldida 4.1.1 'To'g'riga harakatlanish' belgisi o'rnatilgan bo'lsa, haydovchi qayerga harakatlanishi mumkin?",
    options: ["To'g'riga va o'ngga", "Faqat to'g'riga", "To'g'riga va qayrilib olishga", "Barcha yo'nalishlarga"],
    correct: 1,
    explanation: "Chorraha oldida o'rnatilgan 4.1.1 belgisi chorrahada faqat to'g'riga harakatlanishni buyuradi (yo'nalishli transport vositalaridan tashqari)."
  },
  {
    id: 32, ticket: 4, category: 'tezlik', signCode: null,
    question: "O'zbekiston avtomagistrallarida yengil avtomobillar uchun maksimal ruxsat etilgan tezlik qancha?",
    options: ["90 km/soat", "100 km/soat", "110 km/soat", "130 km/soat"],
    correct: 2,
    explanation: "Avtomagistrallarda yengil avtomobillar uchun ruxsat etilgan maksimal tezlik 110 km/soatni tashkil etadi."
  },
  {
    id: 33, ticket: 4, category: 'chorraha', signCode: null,
    question: "Teng ahamiyatli yo'llar kesishmasida tramvay va yengil avtomobil yo'llari kesishganda qaysi biri birinchi o'tadi?",
    options: ["O'ng tomondan kelayotgan avtomobil", "Tramvay (harakatlanish yo'nalishidan qat'i nazar)", "Yengil avtomobil", "Avval kim yetib kelsa"],
    correct: 1,
    explanation: "Teng ahamiyatli chorrahalarda tramvay harakatlanish yo'nalishidan qat'i nazar relssiz transport vositalariga nisbatan ustunlikka ega."
  },
  {
    id: 34, ticket: 4, category: 'toxtash', signCode: null,
    question: "Yo'nalishli transport vositalari to'xtash joyi belgisidan (5.12/5.13) kamida necha metr masofada to'xtash taqiqlanadi?",
    options: ["5 metr", "10 metr", "15 metr", "25 metr"],
    correct: 2,
    explanation: "Yo'nalishli transport vositalari to'xtash maydonchasidan va bekat belgisidan 15 metrdan kam masofada to'xtash taqiqlanadi (yo'lovchi tushirish-chiqarishda xalaqit bermasa istisno bo'lishi mumkin)."
  },
  {
    id: 35, ticket: 4, category: 'qoidalar', signCode: null,
    question: "12 yoshgacha bo'lgan bolalarni yengil avtomobilning old o'rindig'ida tashishga qanday holda ruxsat etiladi?",
    options: ["Hech qanday holda ruxsat etilmaydi", "Kattalar qo'lida ushlab o'tirsa", "Bolaning vazni va bo'yiga mos maxsus ushlab turuvchi qurilma bo'lganda", "Faqat shahar ichida"],
    correct: 2,
    explanation: "Yengil avtomobilning old o'rindig'ida 12 yoshgacha bo'lgan bolalarni maxsus bolalar ushlab turuvchi qurilmasiz (avtokreslosiz) tashish taqiqlanadi."
  },
  {
    id: 36, ticket: 4, category: 'belgilar', signCode: '5.21',
    question: "5.21 'Turar-joy dahasi' hududidan chiqayotganda haydovchi kimlarga yo'l berishi shart?",
    options: ["Faqat o'ngdan kelayotganlarga", "Barcha yo'l harakati ishtirokchilariga (transport va piyodalarga)", "Faqat avtobuslarga", "Hech kimga"],
    correct: 1,
    explanation: "Turar-joy dahasidan chiqayotganda haydovchi boshqa yo'ldan harakatlanayotgan barcha transport vositalari va piyodalarga yo'l berishi shart."
  },
  {
    id: 37, ticket: 4, category: 'tezlik', signCode: null,
    question: "Qaysi joylarda quvib o'tish qat'iyan taqiqlanadi?",
    options: ["Ikki polosali tekis yo'lda", "Tartibga solinadigan chorrahalarda, piyodalar o'tish joylarida va temir yo'l kesishmalarida", "Aholi punktidan tashqarida", "Qiya ko'tarilish oxiridan keyin"],
    correct: 1,
    explanation: "Tartibga solinadigan chorrahalarda, piyodalar o'tish joylarida, temir yo'l kesishmalarida va ulardan 100 m oldin, shuningdek ko'prik va tunnellarda quvib o'tish taqiqlanadi."
  },
  {
    id: 38, ticket: 4, category: 'chorraha', signCode: null,
    question: "Svetoforning asosiy qizil chirog'i bilan birga qo'shimcha seksiyada yashil strelka yonganda haydovchi qanday harakat qiladi?",
    options: ["To'xtamasdan birinchi bo'lib buriladi", "Boshqa yo'nalishlardan kelayotgan transportlarga yo'l berib strelka yo'nalishida buriladi", "Harakatlanishi taqiqlanadi", "Faqat to'g'riga yuradi"],
    correct: 1,
    explanation: "Asosiy qizil yoki sariq chiroq yonganda qo'shimcha seksiyaning yashil strelkasi bo'yicha harakatlanayotgan haydovchi boshqa yo'nalishlardan kelayotgan transport vositalariga yo'l berishi shart."
  },
  {
    id: 39, ticket: 4, category: 'toxtash', signCode: null,
    question: "Temir yo'l kesishmasiga necha metrdan kam masofa qolganda to'xtab turish taqiqlanadi?",
    options: ["15 metr", "30 metr", "50 metr", "100 metr"],
    correct: 2,
    explanation: "Temir yo'l kesishmasiga 50 metrdan kam masofa qolganda transport vositalarining to'xtab turishi taqiqlanadi."
  },
  {
    id: 40, ticket: 4, category: 'qoidalar', signCode: null,
    question: "Chapga burilish yoki qayrilib olishdan oldin haydovchi yo'lning qaysi chekka holatini egallashi shart?",
    options: ["O'ng chekka bo'lakni", "Tegishli yo'nalishdagi qatnov qismining chap chekka holatini", "O'rta bo'lakni", "Farqi yo'q"],
    correct: 1,
    explanation: "Yo'l belgilari yoki chiziqlari bilan harakatlanish tartibi boshqacha belgilanmagan bo'lsa, chapga burilish yoki qayrilib olishdan oldin haydovchi chap chekka holatni egallashi shart."
  }
];
