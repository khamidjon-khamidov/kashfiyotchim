/**
 * Curated Social Proof Data for Kashfiyotchim Klubi (kashfiyotchim.uz)
 * 18 authentic testimonials from "Kashfiyotchim Natijalari" (with member consent),
 * 3 real HD member videos + 1 ambient loop, and 9 unique real club photos.
 * Zero "Zehn poydevori" inclusion claims. Normalized to Uzbek Latin.
 */
(function () {
  'use strict';

  window.KK_TESTIMONIAL_TABS = [
    { key: 'all', label: 'Barchasi', count: 18 },
    { key: 'screen', label: 'Gadjetdan uzoqlashish', count: 4 },
    { key: 'emotion', label: 'Hissiyot va nutq', count: 5 },
    { key: 'routine', label: 'Tartib va mustaqillik', count: 5 },
    { key: 'mom', label: 'Ona rivoji', count: 4 }
  ];

  window.KK_TESTIMONIALS = [
    // ===================== 6 FEATURED CARDS (SHOWN FIRST) =====================
    {
      id: 1,
      featured: true,
      category: 'screen',
      tag: 'Gadjetdan uzoqlashish',
      highlight: 'Telefon emas, qog‘oz-qalam talashyapti',
      excerpt:
        '«Ilgari “bugun nima ko‘ramiz?” deyishsa, endi erta tongdan “aya, bugun nima yasaymiz?” deb so‘rashyapti.»',
      quote:
        'Kashfiyotchim klubiga 2 oydan beri qatnashib kelmoqdamiz. Farzandlarim ilgari televizor yoki telefon talashib janjallashsa, hozir qog‘oz-qalam va o‘quv qurollarini talashyapti. Ilgari «bugun nima ko‘ramiz?» degan savollar bo‘lsa, hozir erta tongdan «aya, bugun nima dars qilamiz, nima yasaymiz?» deb so‘rashyapti. 2 ga to‘lmagan qizim ham kitoblarni ko‘tarib kelib, o‘zi qalam ushlab chizadi.',
      author: 'Ikki farzand onasi',
      initials: 'IF',
      avatarBg: '#fdeade',
      detail: '2 oylik a’zo · 2 yoshgacha va katta qiz'
    },
    {
      id: 2,
      featured: true,
      category: 'emotion',
      tag: 'Hissiyot va nutq',
      highlight: 'Tantrumlar kamaydi, «qo‘rqdim» deyishni o‘rgandi',
      excerpt:
        '«Birinchi haftadanoq har kuni hissiyotlar haqida gaplashdik — eng asosiysi, boshini urmayapti.»',
      quote:
        'Bolam 1 yosh 8 oylik, ayni tantrumlar avjida edi: aytgani bo‘lmasa o‘zini yerga urib yig‘lardi. Klubning aynan «Hissiyotlar» mavzusiga qo‘shildik. Birinchi haftadanoq har kuni hissiyotlar haqida gaplashdik. «Qo‘rqdim» degan so‘zni o‘rgandi, tantrumlar ancha kamaydi, eng asosiysi — boshini urmayapti. Alhamdulillah!',
      author: '1 yosh 8 oylik o‘g‘il onasi',
      initials: 'HO',
      avatarBg: '#e9e4fb',
      detail: '«Hissiyotlar» mavzusi · 1-hafta'
    },
    {
      id: 3,
      featured: true,
      category: 'routine',
      tag: 'Tartib va mustaqillik',
      highlight: 'Bir yil: «nima qilsam?» deb o‘ylamaysiz',
      excerpt:
        '«Tayyor mavzular, topshiriqlar va kitoblar bor. Farzandim bilan birga men ham rivojlandim.»',
      quote:
        'Bundan roppa-rosa bir yil oldin «Kashfiyotchim» klubining bir yillik paketini olgandim. Yillik obuna juda qulay ekan: har safar «bolam bilan nima shug‘ullansam?» deb o‘ylab o‘tirmaysiz. Tayyor mavzular, topshiriqlar va mavzuga mos kitoblar bor. Eng asosiysi — bu klubda farzandim bilan birga men ham rivojlandim: o‘zimga vaqt ajratish va kitob o‘qishni odatga aylantirdim.',
      author: 'Yillik obunachi ona',
      initials: 'YO',
      avatarBg: '#e3f3ea',
      detail: '1 yillik a’zo · Tayyor yillik reja'
    },
    {
      id: 4,
      featured: true,
      category: 'mom',
      tag: 'Ona rivoji',
      highlight: 'Ishlaydigan ona ham ulgurarkan',
      excerpt:
        '«Klubda maromiylikni yo‘lga qo‘ydik. O‘g‘limning o‘ziga ishonchi ortdi, hislarini aniq tushuntira olyapti.»',
      quote:
        'O‘zim davlat ishida ishlayman, bolam bilan shug‘ullanishda tartibli ishlay olmasdim. Klub davomida shu maromiylikni yo‘lga qo‘ya oldik. O‘g‘limning o‘ziga ishonchi ortdi, hislarini aniq tushuntira olyapti. Adminlar ham har bir topshirig‘imizni e’tiborsiz qoldirmay motivatsiya berib turishdi.',
      author: 'Davlat ishidagi ona',
      initials: 'DO',
      avatarBg: '#e2edfb',
      detail: 'Ishlaydigan ona · Tartibli maromiylik'
    },
    {
      id: 5,
      featured: true,
      category: 'routine',
      tag: 'Tartib va mustaqillik',
      highlight: 'Printerim yo‘q deb xavotir olmang',
      excerpt:
        '«Klubdagi onajonlar yo‘qdan bor qilisharkan, biz ham boridan qildik — kunimizga tartib kirdi.»',
      quote:
        '«Printerim yo‘q, vazifalarni bajara olmayman» deb xavotir olmanglar — klubdagi onajonlar yo‘qdan bor qilisharkan, biz ham boridan qildik. Farzandimiz bilan hissiy bog‘lanish ortadi, kunimizga tartib kiradi, davomiylik bo‘ladi. Eng zo‘ri — o‘zingizga ham qaraysiz!',
      author: 'Ikki qizning onasi',
      initials: 'IQ',
      avatarBg: '#fef4dd',
      detail: 'Printersiz tajriba · Onalarga maslahat'
    },
    {
      id: 6,
      featured: true,
      category: 'emotion',
      tag: 'Hissiyot va nutq',
      highlight: 'Opa-singil mehri va sabr oshdi',
      excerpt:
        '«3 va 1 yoshli qizlarim bilan birga bajardik — kattasida kuta olish va sabrlilik paydo bo‘ldi.»',
      quote:
        '3 yoshli qizim Yasmina va 1 yoshli Malika bilan mashg‘ulotlar bajardik. Birga o‘ynaganimizda opa-singillar orasidagi mehr-muhabbat ham oshdi, Yasminada kuta olish va sabrlilik paydo bo‘ldi. Onalar chellenji ham o‘zimizga e’tibor qaratishga undaydi — onaning kayfiyati ko‘tarilsa, albatta bolaga ham ijobiy ta’sir qiladi.',
      author: 'Yasmina va Malikaning onasi',
      initials: 'YM',
      avatarBg: '#e3f3ea',
      detail: '3 va 1 yoshli opa-singillar'
    },

    // ===================== 12 EXPANDABLE CARDS =====================
    {
      id: 7,
      featured: false,
      category: 'screen',
      tag: 'Gadjetdan uzoqlashish',
      highlight: 'Gadjetdan uzoq, kitobga yaqin farzandlar',
      excerpt:
        '«Har hafta alohida darslik, tarqatma materiallar va mavzuga mos kitoblar beriladi.»',
      quote:
        'Avgust oyidan beri «Kashfiyotchim» safidamiz. Maqsadim — farzandlarim gadjetlardan uzoq, kitobga yaqin va mustaqil fikrlaydigan insonlar bo‘lishi. Har hafta alohida darslik, tarqatma materiallar va mavzuga mos kitoblar beriladi.',
      author: 'Honisa',
      initials: 'HO',
      avatarBg: '#fef4dd',
      detail: 'Ikki farzand onasi · Shirina va Ulug‘bek'
    },
    {
      id: 8,
      featured: false,
      category: 'emotion',
      tag: 'Hissiyot va nutq',
      highlight: 'Nutqi ravon, so‘z boyligi oshdi',
      excerpt:
        '«“Dars qilamiz, aya” deb kelaveradi. Onalarni ko‘rib aybdorlik hissi ham yo‘qoldi.»',
      quote:
        'Qizimning nutqi ravon, so‘z boyligi ko‘p! «Dars qilamiz, aya» deb kelaveradi. Krizisli paytlarni ham maslahatlaringiz bilan nisbatan oson o‘tib ketamiz. Klubdagi onalarni ko‘rib aybdorlik hissi ham yo‘qoldi.',
      author: 'Amaliy psixolog, ona',
      initials: 'AP',
      avatarBg: '#e9e4fb',
      detail: '2 yildan beri klubda · Nutq va ishonch'
    },
    {
      id: 9,
      featured: false,
      category: 'routine',
      tag: 'Tartib va mustaqillik',
      highlight: 'O‘yinchoq yig‘adi, o‘zi kiyinishga urinadi',
      excerpt:
        '«Tish yuvish odati ham shakllandi — “o‘rganaylik” deb tinmaydi!»',
      quote:
        '«Men o‘zim qila olaman» kitobidan keyin bolamda katta o‘zgarish sezdim: o‘yinchoqlarini faxrlanib o‘zi yig‘ib qo‘yyapti, mustaqil kiyinishga harakat qilyapti, tish yuvish odati ham shakllandi. «O‘rganaylik» deb tinmaydi! Telegram bot ham ishga tushgani qo‘shimcha motivatsiya bo‘ldi.',
      author: 'Kichik kashfiyotchi onasi',
      initials: 'KK',
      avatarBg: '#fdeade',
      detail: '«Men o‘zim qila olaman» mavzusi'
    },
    {
      id: 10,
      featured: false,
      category: 'mom',
      tag: 'Ona rivoji',
      highlight: '5 yil «vaqtim yo‘q» degandim',
      excerpt:
        '«O‘zimga qarash, kitob o‘qish va farzandlarim bilan dars qilishga kuniga ozgina vaqt topsa bo‘larkan!»',
      quote:
        'Bugun ismimiz hafta faollarida chiqqanini ko‘rib quvonib ketdim va o‘zimdan so‘radim: menda vaqt bor ekan-ku! «Vaqtim yo‘q» deb 5 yildan beri ortga surgan o‘zimga qarash, kitob o‘qish va farzandlarim bilan dars qilishga kuniga ozgina vaqt ajrata olar ekanman-ku!',
      author: 'Hafta faoli bo‘lgan ona',
      initials: 'HF',
      avatarBg: '#fdeade',
      detail: 'Onalar chellenji · Hafta faoli'
    },
    {
      id: 11,
      featured: false,
      category: 'screen',
      tag: 'Gadjetdan uzoqlashish',
      highlight: 'Ekranlardan uzoqlashdik, kun tartibi shakllandi',
      excerpt:
        '«Bir-birimizga ijobiy munosabat bilan bog‘landik — bu klub mehrli onalik sari qadam bo‘ldi.»',
      quote:
        'Ilk onalik sababli ko‘p narsada tajribasizlik qildim: doimiy ekranlar, faol shug‘ullanolmaslik... Klubdan so‘ng bir-birimizga ijobiy munosabatlar bilan bog‘landik, ekranlardan uzoqlashdik, kun tartibimiz va yaxshi odatlarimiz shakllandi. Bir so‘z bilan aytganda, bu klub menga mehrli onalik sari qadam bo‘ldi.',
      author: 'Ilk farzand onasi',
      initials: 'IO',
      avatarBg: '#fef4dd',
      detail: 'Klub a’zosi · Mehrli onalik'
    },
    {
      id: 12,
      featured: false,
      category: 'emotion',
      tag: 'Hissiyot va nutq',
      highlight: 'Baqirish o‘rniga «Oyi, kechiring» deyapti',
      excerpt:
        '«Birinchi haftadayoq o‘zgarish sezdim: nimadir yasasa ko‘zlari yonib “Oyi, qarang!” deb chaqiradi.»',
      quote:
        'Klubning birinchi haftasidayoq 3 yoshli o‘g‘lim bilan munosabatimizda sezilarli ijobiy o‘zgarish sezdim. Mashg‘ulotlar uchun aniq vaqt tayinlab, butun diqqatimni unga qaratyapman. Biror narsa yasasa, ko‘zlari yonib chaqiradi: «Oyi, qarang!» deb. Hatto tanbeh bersam baqirib yig‘laydigan odati o‘rniga endi «Oyi, kechiring» deb aytyapti.',
      author: '3 yoshli o‘g‘il onasi',
      initials: 'BO',
      avatarBg: '#e9e4fb',
      detail: '1-haftadagi natija'
    },
    {
      id: 13,
      featured: false,
      category: 'routine',
      tag: 'Tartib va mustaqillik',
      highlight: 'Eng zo‘r onlayn bog‘chaga bergandek',
      excerpt:
        '«Tartib, reja, intizom, davomiylik va ijodkorlik — hammasini “Kashfiyotchim”da topdim.»',
      quote:
        'Ushbu klubda ilk bor farzandim bilan qatnashdim. «O‘zim shug‘ullanaman» deb yurardim, lekin tartib, reja, intizom, davomiylik va ijodkorlik albatta zarur ekan — bularning hammasini «Kashfiyotchim»da topdim. Farzandimni xuddi eng zo‘r onlayn bog‘chaga bergandek bo‘ldim!',
      author: 'Ilk bor qatnashgan ona',
      initials: 'OB',
      avatarBg: '#fdeade',
      detail: 'Tartib, reja va davomiylik'
    },
    {
      id: 14,
      featured: false,
      category: 'mom',
      tag: 'Ona rivoji',
      highlight: 'O‘zimni qayta sevishni boshladim',
      excerpt:
        '«Bir oyda 2 ta kitob tugatish imkonsizdek edi — harakat qilsak, buning ham iloji bor ekan!»',
      quote:
        'Bu klub menga eng birinchi intizom berdi: vaqtni to‘g‘ri taqsimlab, farzandim bilan rejali shug‘ullanishni o‘rgandim. Klubdan oldin o‘zim bilan hech shug‘ullanmagan ekanman. Onalar chellenjida qatnashib, o‘zimni qayta sevishni boshladim. Bir oyda 2 ta kitob tugatish imkonsizdek edi — harakat qilsak, buning ham iloji bor ekan!',
      author: 'Onalar chellenji a’zosi',
      initials: 'OR',
      avatarBg: '#e2edfb',
      detail: '1 oyda 2 ta kitob'
    },
    {
      id: 15,
      featured: false,
      category: 'screen',
      tag: 'Gadjetdan uzoqlashish',
      highlight: 'O‘zi kitob ochib o‘qib beradi',
      excerpt:
        '«Savol-javoblar bolani fikrlashga undaydi. Raqam va harflarni ham ancha mustahkamlab oldik.»',
      quote:
        'Kitoblar juda chiroyli ishlangan, savol-javoblari bolani fikrlashga undaydi. Har kuni bog‘chadan kelishiga mashg‘ulotlar qilamiz. Endi o‘zi mustaqil kitoblarini ochib tomosha qilib, eslab qolganlarini menga o‘qib beradi. Raqam va harflarni ham ancha mustahkamlab oldik.',
      author: 'O‘g‘iloy',
      initials: 'O‘M',
      avatarBg: '#e9e4fb',
      detail: '4,5 yoshli bolajon onasi'
    },
    {
      id: 16,
      featured: false,
      category: 'emotion',
      tag: 'Hissiyot va nutq',
      highlight: 'Kuniga 1 soat — «eng zo‘r onasiz»',
      excerpt:
        '«24 soatimdan arzimagan 1 soatgina vaqtim unga sevimli bo‘lishim uchun yetyapti ekan.»',
      quote:
        'Oldin ham e’tibor berardim, kitob o‘qirdik, lekin hozir munosabatlarimizda katta o‘zgarish sezdim. Har kuni bog‘chadan kelib «bugun qanday mashg‘ulot qilamiz?» deyapti. 24 soatimdan arzimagan 1 soatgina farzandimga sarflagan vaqtim unga sevimli bo‘lishim uchun yetyapti ekan. Kun davomida «eng zo‘r onasiz» deb aytib yuribdi — bu men uchun eng katta yutuq.',
      author: 'Talaba ona',
      initials: 'TO',
      avatarBg: '#e2edfb',
      detail: 'Kuniga 1 soat sifatli vaqt'
    },
    {
      id: 17,
      featured: false,
      category: 'routine',
      tag: 'Tartib va mustaqillik',
      highlight: 'Qo‘limda aniq yo‘l xaritasi paydo bo‘ldi',
      excerpt:
        '«Oldin tizimsiz shug‘ullanardim. Darslar sodda va ilmiy asoslangan tilda berilgani juda yoqdi.»',
      quote:
        'Oldin ham shug‘ullanardim, lekin tizimli va davomiy emas edi. Endi qo‘limda aniq yo‘l xaritasi bor, boradigan yo‘lim belgilangandek. Darslar sodda, ilmiy asoslangan tilda berilgani juda yoqdi.',
      author: 'Ikki farzand onasi',
      initials: 'KA',
      avatarBg: '#fef4dd',
      detail: 'Tizimli mashg‘ulot · Ilmiy yondashuv'
    },
    {
      id: 18,
      featured: false,
      category: 'mom',
      tag: 'Ona rivoji',
      highlight: 'To‘langan pul o‘zini 100 barobar oqladi',
      excerpt:
        '«Qo‘shilishda ikkilangandim. 3 kun ichida o‘zim ham “ertaga qanaqa vazifa ekan” deb qiziqib qoldim.»',
      quote:
        'Qo‘shilishda ikkilangandim. 3 kun ichida bolajonlarimga qo‘shilib o‘zim ham «ertaga qanaqa vazifa ekan» deb qiziqib turibman. Qizlarimning o‘ziga ishonchi oshdi. Klubga to‘langan pul o‘zini 100 barobar oqladi.',
      author: 'Klub a’zosi',
      initials: 'QO',
      avatarBg: '#e3f3ea',
      detail: '3-kundanoq qiziqish · Ikki qiz onasi'
    }
  ];

  window.KK_VIDEOS = [
    {
      id: 'yearly-pompom',
      src: 'assets/videos/yearly-member-pompom.mp4',
      poster: 'assets/videos/poster-yearly.jpg',
      objPos: 'center center',
      badge: '1:13 · 1 yillik obunachi',
      title: 'Bir yil: har kun «nima qilsam?» demaysiz',
      caption:
        'Kichkintoy qisqich bilan rang saralayapti — tayyor reja bilan ona ham, bola ham birga o‘sadi.',
      modalTitle: '1 yillik obunachi tajribasi — Kichik kashfiyotchilar',
      modalQuote:
        '«Yillik obuna juda qulay ekan: har safar bolam bilan nima shug‘ullansam deb o‘ylab o‘tirmaysiz. Tayyor mavzular, topshiriqlar va mavzuga mos kitoblar bor. Farzandim bilan birga men ham rivojlandim.»'
    },
    {
      id: 'honisa-craft',
      src: 'assets/videos/honisa-family-craft.mp4',
      poster: 'assets/videos/poster-honisa.jpg',
      objPos: 'center 22%',
      badge: '1:31 · Honisa (2 farzand)',
      title: 'Ikki farzand — gadjetdan uzoq, ijodda birga',
      caption:
        'Shirina va Ulug‘bek har hafta tayyor darslik va kitoblar bilan birga yasagan ijodiy ishini ko‘rsatmoqda.',
      modalTitle: 'Honisa va ikki farzandi — Shirina va Ulug‘bek',
      modalQuote:
        '«Maqsadim — farzandlarim gadjetlardan uzoq, kitobga yaqin va mustaqil fikrlaydigan insonlar bo‘lishi. Har hafta alohida darslik, tarqatma materiallar va mavzuga mos kitoblar beriladi.»'
    },
    {
      id: 'club-live',
      src: 'assets/videos/club-activity-live.mp4',
      poster: 'assets/videos/poster-live.jpg',
      objPos: 'center center',
      badge: '0:58 · Guruhdan jonli video',
      title: 'Telegram guruhdan jonli lavha: sof qiziqish',
      caption:
        'Qimmat jihozlarsiz — uydagi stol atrofida rangli qalam va tarqatma varaqlar bilan berilib ijod qilayotgan kichkintoy.',
      modalTitle: 'Klub Telegram guruhidan jonli mashg‘ulot lavhasi',
      modalQuote:
        '«Klub guruhimiz har kuni mana shunday jonli quvonchlar bilan to‘lib turadi — oddiy qog‘oz-qalam va mehrli muhit kifoya.»'
    }
  ];

  window.KK_MOSAIC_PHOTOS = [
    {
      id: 'activity-table',
      src: 'assets/photos/activity-table.jpg',
      layout: 'wide',
      tag: 'Tayyor materiallar',
      caption: 'Haftalik tarqatmalar va kitoblar',
      alt: 'Bolajon stol atrofida haftalik tarqatma varaqlar va bolalar kitoblari bilan rasm chizyapti'
    },
    {
      id: 'color-sorting',
      src: 'assets/photos/color-sorting.jpg',
      layout: 'tall',
      tag: 'Kichik motorika',
      caption: 'Rang va raqamlarni saralaymiz',
      alt: 'Kichkintoy rangli shariklarni silikon qolipchalarga rangiga qarab saralayapti'
    },
    {
      id: 'still-cooking',
      src: 'assets/photos/still-cooking.jpg',
      layout: 'wide',
      tag: 'Mustaqillik',
      caption: 'Opa-uka oyisiga yordam bermoqda',
      alt: 'Opa va uka fartuk taqib oshxonada birga pishiriq tayyorlamoqda'
    },
    {
      id: 'clay-hedgehog',
      src: 'assets/photos/clay-hedgehog.jpg',
      layout: 'normal',
      tag: 'Ijodiy mashg‘ulot',
      caption: 'Plastilindan tipratikan yasaymiz',
      alt: 'Bolajon ochiq qo‘llanmaga qarab plastilin va cho‘pchalar bilan tipratikan yasayapti'
    },
    {
      id: 'playhouse-gift',
      src: 'assets/photos/playhouse-gift.jpg',
      layout: 'tall',
      tag: 'Bonus sovg‘a',
      caption: 'Bonuslar evaziga o‘yin uychasi',
      alt: 'Klub bonuslari evaziga sovg‘aga olingan matoli o‘yin uychasi'
    },
    {
      id: 'still-room',
      src: 'assets/photos/still-room.jpg',
      layout: 'normal',
      cropBars: true,
      tag: 'Oilaviy quvonch',
      caption: 'Aka-uka xonani birga bezatdi',
      alt: 'Ikki aka-uka qo‘lda yasalgan bezaklar va o‘yin uychasi yonida xursand turibdi'
    },
    {
      id: 'mother-notes',
      src: 'assets/photos/mother-notes.jpg',
      layout: 'normal',
      tag: 'Ona rivoji',
      caption: 'Onalar daftaridagi jonli konspektlar',
      alt: 'Klub a’zosi bo‘lgan onaning tarbiya kitobidan markerlar bilan yozgan konspekti'
    },
    {
      id: 'parenting-books',
      src: 'assets/photos/parenting-books.jpg',
      layout: 'wide',
      tag: 'Kitobxon onalar',
      caption: 'Oyning tavsiya etilgan kitoblari',
      alt: 'Kitob do‘konidagi bola tarbiyasi va onalikka oid tavsiya kitoblar javoni'
    },
    {
      id: 'mother-notes-2',
      src: 'assets/photos/mother-notes-2.jpg',
      layout: 'normal',
      tag: 'Ona chellenji',
      caption: 'Har oyda ongli onalik',
      alt: 'Onaning bola tarbiyasi va mehrli muloqot haqida yozib olgan ikki sahifali konspekti'
    }
  ];
})();
