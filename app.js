const events = [
  { id: "all-buxoriy-macqarasi", row: "all-events-row", image: "all-buxoriy-macqarasi.jpg", title: "Bibixonim maqbarasi", date: "2026-02-01", venue: "Bibixonim maqbarasi", price: 27500, category: "culture", city: "Samarqand", language: "uz" },
  { id: "all-afrosiyob-muzeyi", row: "all-events-row", image: "all-afrosiyob-muzeyi.jpg", title: "Samarqand shahar tarixi Afrosiyob muzeyi", date: "2026-02-01", venue: "Samarqand va Afrosiyob shahar tarixi muzeyi", price: 77000, category: "culture", city: "Samarqand", language: "uz" },
  { id: "all-surflab", row: "all-events-row", image: "all-surflab.jpg", title: "Surflab", date: "2026-12-20", venue: "Medion x Surflab", price: 800000, category: "sport", city: "Toshkent", language: "uz" },
  { id: "all-toshkent-hayvonot-bogi", row: "all-events-row", image: "all-toshkent-hayvonot-bogi.jpg", title: "Toshkent hayvonot bog‘i", date: "2026-12-20", venue: "Toshkent hayvonot bog‘i", price: 25000, category: "other", city: "Toshkent", language: "uz" },
  { id: "all-toshkent-politekhnika", row: "all-events-row", image: "all-toshkent-politekhnika.jpg", title: "Toshkent politexnika muzeyi", date: "2026-12-20", venue: "Toshkent politexnika muzeyi", price: 30000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "all-buxoriy-islom", row: "all-events-row", image: "all-buxoriy-islom.jpg", title: "Buxoriy islom san’ati ko‘rgazmasi", date: "2026-12-20", venue: "Toshkent", price: 40000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "all-savitskiy-kundaliklari", row: "all-events-row", image: "all-savitskiy-kundaliklari.jpg", title: "Savitskiy kundaliklari: Qadimiy va navqiron", date: "2026-12-20", venue: "Tashkent City Mallining 2-qavati", price: 40000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "all-ice-rink", row: "all-events-row", image: "all-ice-rink.jpg", title: "Ice Rink", date: "2026-12-20", venue: "Tashkent City Mall", price: 80000, category: "sport", city: "Toshkent", language: "uz" },
  { id: "all-islom-sivilizatsiyasi", row: "all-events-row", image: "all-islom-sivilizatsiyasi.jpg", title: "Islom sivilizatsiyasi markazi", date: "2026-12-20", venue: "Islom sivilizatsiyasi markazi", price: 35000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "all-oynaganday-bolaylik", row: "all-events-row", image: "all-oynaganday-bolaylik.jpg", title: "O‘ynaganday bo‘lajak", date: "2026-12-20", venue: "O‘zbekiston Davlat Drama teatri", price: 88000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "all-mastercard-iticket", row: "all-events-row", image: "all-mastercard-iticket.jpg", title: "Mastercard x iTICKET.UZ", date: "2027-01-01", venue: "iTicket.uz", price: 75000, category: "other", city: "Toshkent", language: "uz" },
  { id: "all-tashkent-city-tour", row: "all-events-row", image: "all-tashkent-city-tour.jpg", title: "Tashkent City Tour", date: "2027-01-16", venue: "O‘tel O‘zbekiston", price: 75000, category: "culture", city: "Tashkent", language: "uz" },
  { id: "all-nodir-devonbegi", row: "all-events-row", image: "all-nodir-devonbegi.jpg", title: "Nodir Devonbegi madrasasi", date: "2026-02-01", venue: "Nodir Devonbegi madrasasi", price: 27500, category: "culture", city: "Samarqand", language: "uz" },
  { id: "all-mirzo-ulugbek", row: "all-events-row", image: "all-mirzo-ulugbek.jpg", title: "Mirzo Ulug‘bek muzeyi-majmuasi", date: "2026-02-01", venue: "Mirzo Ulug‘bek rasadxonasidagi muzey", price: 71500, category: "culture", city: "Toshkent", language: "uz" },
  { id: "all-amir-temur", row: "all-events-row", image: "all-amir-temur.jpg", title: "Amir Temur maqbarasi (Tur Emir)", date: "2026-02-01", venue: "Amir Temur maqbarasi", price: 71500, category: "culture", city: "Samarqand", language: "uz" },
  { id: "popular-bel", row: "popular-row", image: "popular-1.jpg", title: "BeL Suono Uch royal shousi", date: "2026-12-20", venue: "Xalqlar do‘stligi saroyi", price: 200000, category: "concert", city: "Toshkent", language: "uz", fullCard: true },
  { id: "popular-filarmoniya", row: "popular-row", image: "popular-2.jpg", title: "Filarmoniya shou", date: "2026-12-25", venue: "Humo Arena", price: 90000, category: "concert", city: "Toshkent", language: "uz", fullCard: true },
  { id: "popular-jenisbek", row: "popular-row", image: "popular-3.jpg", title: "Jenisbek Piyazov | Shuhrat Zakirov", date: "2026-12-25", venue: "Xalqlar do‘stligi saroyi", price: 50000, category: "concert", city: "Toshkent", language: "uz", fullCard: true },
  { id: "popular-yangi-yil", row: "popular-row", image: "popular-4.jpg", title: "Yangi yil shou", date: "2026-12-27", venue: "Humo Arena", price: 100000, category: "concert", city: "Toshkent", language: "uz", fullCard: true },
  { id: "concert-bollywood-dunyosi", row: "popular-row", image: "concert-bollywood-dunyosi.jpg", title: "Bollywood Dunyosi", date: "2026-12-24", venue: "Turkiston saroyi", price: 66000, category: "concert", city: "Toshkent", language: "uz", fullCard: true },
  { id: "concert-ne-prosto-yangi-yil", row: "popular-row", image: "concert-ne-prosto-yangi-yil.jpg", title: "Ne Prosto Yangi Yil 2.0", date: "2026-12-24", venue: "Xalqlar do‘stligi saroyi", price: 150000, category: "concert", city: "Toshkent", language: "uz", fullCard: true },
  { id: "concert-maksat-retro-qosiqlar", row: "popular-row", image: "concert-maksat-retro-qosiqlar.jpg", title: "Maxset O‘temuratov — “Retro qo‘shiqlar”", date: "2026-12-25", venue: "Qoraqalpog‘iston san’at saroyi", price: 100000, category: "concert", city: "Nukus", language: "uz", fullCard: true },
  { id: "concert-rojdestvo-qoshiqlari", row: "popular-row", image: "concert-rojdestvo-qoshiqlari.jpg", title: "Rojdestvo qo‘shiqlari", date: "2026-12-25", venue: "Turkiston saroyi", price: 66000, category: "concert", city: "Toshkent", language: "uz", fullCard: true },

  { id: "news-ikki-turna", row: "news-row", image: "news-1.jpg", title: "Ikki turna", date: "2027-05-05", venue: "“O‘zbekfilm” Milliy kino saroyi (Panorama)", price: 200000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "news-stigmata", row: "news-row", image: "news-2.jpg", title: "STIGMATA", date: "2027-03-18", venue: "“SAHNA” StandUp Club", price: 300000, category: "concert", city: "Toshkent", language: "ru" },
  { id: "news-buxoriy", row: "news-row", image: "news-3.jpg", title: "Buxoriy islom san’ati ko‘rgazmasi", date: "2026-12-18", venue: "Toshkent", price: 40000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "news-muzey", row: "news-row", image: "news-4.jpg", title: "Toshkent politexnika muzeyi", date: "2026-12-19", venue: "Toshkent politexnika muzeyi", price: 30000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "news-qorli-bal", row: "news-row", image: "news-5.jpg", title: "Qorli bal", date: "2026-12-19", venue: "London School", price: 200000, category: "children", city: "Toshkent", language: "ru" },

  { id: "kids-qarsildoq", row: "kids-row", image: "kids-qarsildoq-spektakli.jpg", title: "«Qarsildoq» spektakli", date: "2026-12-22", venue: "Ribambelle oilaviy restoran", price: 280000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-grinch", row: "kids-row", image: "kids-grinch.jpg", title: "«Grinch» kechasi", date: "2026-12-22", venue: "Ribambelle oilaviy restoran", price: 380000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-qor-odam", row: "kids-row", image: "kids-qor-odam.jpg", title: "Qor odam — pochtachi", date: "2026-12-23", venue: "Ribambelle oilaviy restoran", price: 350000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-qor-malikasi", row: "kids-row", image: "kids-qor-malika.jpg", title: "Qor malikasi", date: "2026-12-23", venue: "Ribambelle oilaviy restoran", price: 350000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-bloger", row: "kids-row", image: "kids-bloger-yalmogiz.jpg", title: "Bloger Yalmog‘iz", date: "2026-12-26", venue: "Turkiston saroyi", price: 40000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-sarguzashtlar", row: "kids-row", image: "kids-qarsildoq-yangi-sarguzasht.jpg", title: "Qarsildoqning yangi sarguzashtlari", date: "2026-12-26", venue: "O‘zbekiston kasaba uyushmalari saroyi", price: 60000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-qor-malika-zimoy", row: "kids-row", image: "kids-qor-malika-zimoy.jpg", title: "Yangi yil qayerga g‘oyib bo‘ldi?", date: "2026-12-27", venue: "«Tomosha» bolalar musiqa teatri", price: 75000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-yangi-yil-forum", row: "kids-row", image: "kids-yangi-yil-forum.jpg", title: "Yangi Yil Forumi", date: "2026-12-28", venue: "Xalqaro anjumanlar saroyi", price: 100000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-yangi-yil-sarguzasht", row: "kids-row", image: "kids-yangi-yil-sarguzasht.jpg", title: "Yangi yil sarguzashtlari", date: "2026-12-29", venue: "Xalqlar do‘stligi saroyi", price: 60000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-mojizalar", row: "kids-row", image: "kids-mojizalar-sayyorasi.jpg", title: "Yangi yil tomoshasi «Mojizalar sayyorasi»", date: "2027-01-02", venue: "Yoshlar ijod saroyi", price: 70000, category: "children", city: "Toshkent", language: "uz" },
  { id: "kids-yangi-yil-korporatsiyasi", row: "kids-row", image: "kids-yangi-yil-korporatsiyasi.jpg", title: "Yangi yil korporatsiyasi", date: "2027-01-02", venue: "Turkiston saroyi", price: 75000, category: "children", city: "Toshkent", language: "uz" },

  { id: "artist-shaxriyor", row: "artists-row", image: "artists-1.jpg", title: "Shaxriyor (vaqt keldi)", date: "2026-12-22", venue: "Toshkent", price: 0, category: "concert", city: "Toshkent", language: "uz", soldOut: true },
  { id: "artist-xalq", row: "artists-row", image: "artists-2.jpg", title: "O‘zbekiston Xalq Artistlari", date: "2026-12-27", venue: "Xalqlar do‘stligi saroyi", price: 50000, category: "concert", city: "Toshkent", language: "uz" },
  { id: "artist-yangi-yil", row: "artists-row", image: "artists-3.jpg", title: "“Yangi yilingiz bilan” gala konserti", date: "2026-12-28", venue: "Toshkent", price: 50000, category: "concert", city: "Toshkent", language: "uz" },
  { id: "artist-dilxush", row: "artists-row", image: "artists-4.jpg", title: "“Dilxush taronalari” gala konsert", date: "2027-01-15", venue: "Toshkent", price: 70000, category: "concert", city: "Toshkent", language: "uz" },
  { id: "artist-rayhon", row: "artists-row", image: "artists-5.jpg", title: "Rayhonshow", date: "2027-01-18", venue: "Xalqlar do‘stligi saroyi", price: 150000, category: "concert", city: "Toshkent", language: "uz" },

  { id: "holiday-qorli-bal", row: "holiday-row", image: "holiday-1.jpg", title: "Qorli bal", date: "2026-12-19", venue: "London School", price: 200000, category: "children", city: "Toshkent", language: "ru" },
  { id: "holiday-alisa", row: "holiday-row", image: "holiday-2.jpg", title: "Alisa Yangi yil mamlakatida", date: "2026-12-19", venue: "O‘zbekiston Davlat Musiqali Komediy teatri", price: 66000, category: "children", city: "Toshkent", language: "ru" },
  { id: "holiday-opera", row: "holiday-row", image: "holiday-3.jpg", title: "Uch pulik opera", date: "2026-12-19", venue: "O‘zbekiston Davlat Musiqali Komediy teatri", price: 66000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "holiday-oyin", row: "holiday-row", image: "holiday-4.jpg", title: "O‘ynaganday bo‘laylik", date: "2026-12-19", venue: "O‘zbekiston Davlat Drama teatri", price: 88000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "holiday-simfonik", row: "holiday-row", image: "holiday-5.jpg", title: "Talabalar simfonik orkestri konserti", date: "2026-12-19", venue: "O‘zbekiston Davlat Konservatoriyasi", price: 66000, category: "concert", city: "Toshkent", language: "uz" },

  { id: "culture-buxoriy", row: "culture-row", image: "culture-buxoriy-ko-rgazmasi.jpg", title: "Buxoriy islom san’ati ko‘rgazmasi", date: "2026-12-20", venue: "Tashkent City Mallining 2-qavati", price: 40000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-savitskiy", row: "culture-row", image: "culture-savitskiy-kundaliklari.jpg", title: "Savitskiy kundaliklari: Qadimiy va navqiron", date: "2026-12-20", venue: "Tashkent City Mallining 2-qavati", price: 40000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-islom", row: "culture-row", image: "culture-islom-sivilizatsiyasi.jpg", title: "Islom sivilizatsiyasi markazi", date: "2026-12-20", venue: "Islom sivilizatsiyasi markazi", price: 35000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-imom-buxoriy", row: "culture-row", image: "culture-imom-buxoriy-muzeyi.jpg", title: "Imom Buxoriy innovatsion muzeyi", date: "2026-12-20", venue: "Imom al-Buxoriy yodgorlik majmuasi", price: 20000, category: "culture", city: "Samarqand", language: "uz" },
  { id: "culture-professor-elmir", row: "culture-row", image: "culture-professor-elmir-mirkasymov.jpg", title: "Professor Elmira Mirkasymovaning sinfiy...", date: "2026-12-22", venue: "O‘zbekiston Davlat Konservatoriyasi", price: 66000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-modernizm", row: "culture-row", image: "culture-modernizm-ovozi.jpg", title: "«Modernizm ovozi»", date: "2026-12-23", venue: "O‘zbekiston Davlat Konservatoriyasi", price: 66000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-shahr-i-tun", row: "culture-row", image: "culture-shahr-i-tun.jpg", title: "Sehrli tun", date: "2026-12-25", venue: "O‘zbekiston Davlat Konservatoriyasi", price: 66000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-oqqush", row: "culture-row", image: "culture-oqqush-ko-li.jpg", title: "Oqqush ko‘li", date: "2026-12-26", venue: "Xalqlar do‘stligi saroyi", price: 40000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-qarsildoq", row: "culture-row", image: "culture-qarsildoq.jpg", title: "Qarsildoq", date: "2026-12-27", venue: "Xalqlar do‘stligi saroyi", price: 40000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-toshkent-baleti", row: "culture-row", image: "culture-toshkent-baleti.jpg", title: "Qarsildoq — «Yangi klassik balet» (Toshkent)", date: "2026-12-30", venue: "O‘zbekiston Akademik rus drama teatri", price: 150000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-samarqand-klasik", row: "culture-row", image: "culture-samarqand-yangi-klasik.jpg", title: "Qarsildoq — «Yangi klassik balet» (Samarqand)", date: "2027-01-01", venue: "Marokand Konsert Zali", price: 100000, category: "culture", city: "Samarqand", language: "uz" },
  { id: "culture-buxoro-klasik", row: "culture-row", image: "culture-buxoro-yangi-klasik.jpg", title: "Qarsildoq — «Yangi klassik balet» (Buxoro)", date: "2027-01-02", venue: "Buxoro Yoshlari Markazi", price: 100000, category: "culture", city: "Buxoro", language: "uz" },
  { id: "culture-zolushka", row: "culture-row", image: "culture-s-prokofyev-zolushka.jpg", title: "S. Prokofyev — «Zolushka» baleti", date: "2027-01-03", venue: "A. Navoiy nomidagi DAKT", price: 110000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-piter-pen", row: "culture-row", image: "culture-piter-pen.jpg", title: "Premyera! S. Muhammedov — «Piter Pen» bolalar baleti", date: "2027-01-05", venue: "A. Navoiy nomidagi DAKT", price: 77000, category: "culture", city: "Toshkent", language: "uz" },
  { id: "culture-shelkunchik", row: "culture-row", image: "culture-chaikovskiy-shelkunchik.jpg", title: "P. Chaykovskiy — «Shelkunchik» baleti", date: "2027-01-07", venue: "A. Navoiy nomidagi DAKT", price: 110000, category: "culture", city: "Toshkent", language: "uz" },

  { id: "theatre-oynaganday", row: "theatre-row", image: "theatre-oynaganday.jpg", title: "O‘ynaganday bo‘laylik", date: "2026-12-20", venue: "O‘zbekiston Davlat Drama teatri", price: 88000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-uch-pulik", row: "theatre-row", image: "theatre-uch-pulik-opera.jpg", title: "Uch pulik opera", date: "2026-12-20", venue: "O‘zbekiston Davlat Musiqali Komediya teatri", price: 66000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-nikolay", row: "theatre-row", image: "theatre-nikolay-chaykovskiy.jpg", title: "PREMYERA — P. Chaykovskiy «Aslzoda Xonim» operasi", date: "2026-12-20", venue: "A. Navoiy nomidagi DAKT", price: 110000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-doktor-aybolit", row: "theatre-row", image: "theatre-doktor-aybolit.jpg", title: "Doktor Aybolit", date: "2026-12-23", venue: "O‘zbekiston akademik rus drama teatri", price: 55000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-piter-pen", row: "theatre-row", image: "theatre-piter-pen.jpg", title: "Premyera! S. Muhammedov «Piter Pen» bolalar baleti", date: "2026-12-24", venue: "A. Navoiy nomidagi DAKT", price: 77000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-shelkunchik-tashkent", row: "theatre-row", image: "theatre-shelkunchik-tashkent.jpg", title: "P. Chaykovskiy — «Shelkunchik» baleti", date: "2026-12-24", venue: "A. Navoiy nomidagi DAKT", price: 110000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-shelkunchik-muzyka", row: "theatre-row", image: "theatre-shelkunchik-muzyka.jpg", title: "P. Chaykovskiy — «Shelkunchik» baleti", date: "2026-12-24", venue: "A. Navoiy nomidagi DAKT", price: 110000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-karlson", row: "theatre-row", image: "theatre-karlson.jpg", title: "«Tomda yashovchi Karlson» (Yangi yil talqini)", date: "2026-12-25", venue: "Ilhom jamoasi", price: 100000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-qorqizining-sarguzashti", row: "theatre-row", image: "theatre-qorqizining-sarguzashti.jpg", title: "Qorqizining sarguzashti", date: "2026-12-26", venue: "Ilhom jamoasi", price: 55000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-alisa-yangi-yil", row: "theatre-row", image: "theatre-alisa-yangi-yil.jpg", title: "Alisa Yangi yil mamlakatida", date: "2026-12-26", venue: "Ilhom jamoasi", price: 66000, category: "children", city: "Toshkent", language: "uz" },
  { id: "theatre-yangi-yil-maskarada", row: "theatre-row", image: "theatre-yangi-yil-maskarada.jpg", title: "Yangi yil maskaradi", date: "2026-12-26", venue: "Ilhom jamoasi", price: 66000, category: "children", city: "Toshkent", language: "uz" },
  { id: "theatre-out-of-order", row: "theatre-row", image: "theatre-out-of-order.jpg", title: "Spektakl: Out of Order", date: "2026-12-26", venue: "Chiplalar tugagan", price: 70000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-asl-xazina", row: "theatre-row", image: "theatre-asl-xazina.jpg", title: "Asl Xazina", date: "2026-12-27", venue: "Turkiston saroyi", price: 50000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-qarsildoq-tashkent", row: "theatre-row", image: "theatre-qarsildoq-tashkent.jpg", title: "Qarsildoq — «Yangi klassik balet» (Toshkent)", date: "2026-12-30", venue: "O‘zbekiston Akademik rus drama teatri", price: 150000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-qarsildoq-samarqand", row: "theatre-row", image: "theatre-qarsildoq-samarqand.jpg", title: "Qarsildoq — «Yangi klassik balet» (Samarqand)", date: "2027-01-01", venue: "Marokand Konsert Zali", price: 100000, category: "theatre", city: "Samarqand", language: "uz" },
  { id: "theatre-qarsildoq-buxoro", row: "theatre-row", image: "theatre-qarsildoq-buxoro.jpg", title: "Qarsildoq — «Yangi klassik balet» (Buxoro)", date: "2027-01-02", venue: "Buxoro Yoshlari Markazi", price: 100000, category: "theatre", city: "Buxoro", language: "uz" },
  { id: "theatre-zolushka", row: "theatre-row", image: "theatre-zolushka.jpg", title: "S. Prokofyev — «Zolushka» baleti", date: "2027-01-03", venue: "A. Navoiy nomidagi DAKT", price: 110000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-piter-pen-yangi", row: "theatre-row", image: "theatre-piter-pen-yangi.jpg", title: "Premyera! S. Muhammedov «Piter Pen» bolalar baleti", date: "2027-01-05", venue: "A. Navoiy nomidagi DAKT", price: 77000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-shelkunchik-yangi", row: "theatre-row", image: "theatre-shelkunchik-yangi.jpg", title: "P. Chaykovskiy — «Shelkunchik» baleti", date: "2027-01-07", venue: "A. Navoiy nomidagi DAKT", price: 110000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-belosnezka", row: "theatre-row", image: "theatre-belosnezka.jpg", title: "K. Xachatryan «Oppoqoy va yetti mitti» baleti", date: "2027-01-08", venue: "A. Navoiy nomidagi DAKT", price: 55000, category: "theatre", city: "Toshkent", language: "uz" },
  { id: "theatre-alisa-s-muhammedov", row: "theatre-row", image: "theatre-alisa-s-muhammedov.jpg", title: "S. Muhammedov «Alisa»", date: "2027-01-09", venue: "A. Navoiy nomidagi DAKT", price: 77000, category: "theatre", city: "Toshkent", language: "uz" },

  { id: "sport-surflab", row: "sport-row", image: "all-surflab.jpg", title: "Surflab", date: "2026-12-20", venue: "Medion x Surflab", price: 800000, category: "sport", city: "Toshkent", language: "uz" },
  { id: "sport-ice-rink", row: "sport-row", image: "other-ice-rink.jpg", title: "Ice Rink", date: "2026-12-20", venue: "Tashkent City Mall", price: 80000, category: "sport", city: "Toshkent", language: "uz" },

  { id: "samarqand-nodir-devonbegi", row: "samarqand-row", image: "all-nodir-devonbegi.jpg", title: "Nodir Devonbegi madrasasi", date: "2026-02-01", venue: "Nodir Devonbegi madrasasi", price: 27500, category: "culture", city: "Samarqand", language: "uz" },
  { id: "samarqand-mirzo-ulugbek", row: "samarqand-row", image: "all-mirzo-ulugbek.jpg", title: "Mirzo Ulug‘bek muzeyi-majmuasi", date: "2026-02-01", venue: "Mirzo Ulug‘bek rasadxonasidagi muzey", price: 71500, category: "culture", city: "Samarqand", language: "uz" },
  { id: "samarqand-amir-temur", row: "samarqand-row", image: "all-amir-temur.jpg", title: "Amir Temur maqbarasi (Tur Emir)", date: "2026-02-01", venue: "Amir Temur maqbarasi", price: 71500, category: "culture", city: "Samarqand", language: "uz" },
  { id: "samarqand-bibixonim", row: "samarqand-row", image: "all-buxoriy-macqarasi.jpg", title: "Bibixonim maqbarasi", date: "2026-02-01", venue: "Bibixonim maqbarasi", price: 27500, category: "culture", city: "Samarqand", language: "uz" },
  { id: "samarqand-afrosiyob", row: "samarqand-row", image: "all-afrosiyob-muzeyi.jpg", title: "Samarqand shahar tarixi Afrosiyob muzeyi", date: "2026-02-01", venue: "Samarqand va Afrosiyob shahar tarixi muzeyi", price: 77000, category: "culture", city: "Samarqand", language: "uz" },

  { id: "other-tashkent-city-tour", row: "other-row", image: "other-tashkent-city-tour.jpg", title: "Tashkent City Tour", date: "2027-01-16", venue: "Otel O‘zbekiston", price: 75000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-toshkent-hayvonot-bogi", row: "other-row", image: "other-toshkent-hayvonot-bogi.jpg", title: "Toshkent hayvonot bog‘i", date: "2026-12-20", venue: "Toshkent hayvonot bog‘i", price: 25000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-chyorniy-protokol", row: "other-row", image: "other-chyorniy-protokol.jpg", title: "Chyorniy Protokol", date: "2026-12-20", venue: "Mysteriym", price: 900000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-iman-chocolate", row: "other-row", image: "other-iman-chocolate-museum.jpg", title: "Iman Chocolate Museum", date: "2026-12-20", venue: "Iman shokolad muzeyi", price: 50000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-laboratory-sssr", row: "other-row", image: "other-laboratory-sssr.jpg", title: "Laboratoriya «SSSR»", date: "2026-12-20", venue: "Mysteriym", price: 500000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-peshtera-sokrovishch", row: "other-row", image: "other-peshtera-sokrovishch.jpg", title: "Peshtera sokrovishch", date: "2026-12-20", venue: "Mysteriym", price: 500000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-peshtera-sokrovishch-2", row: "other-row", image: "other-peshtera-sokrovishch-2.jpg", title: "Peshtera sokrovishch", date: "2026-12-20", venue: "Mysteriym", price: 500000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-ice-rink", row: "other-row", image: "other-ice-rink.jpg", title: "Ice Rink", date: "2026-12-20", venue: "Tashkent City Mall", price: 80000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-toshkent-politekhnika", row: "other-row", image: "other-toshkent-politekhnika.jpg", title: "Toshkent politexnika muzeyi", date: "2026-12-21", venue: "Toshkent politexnika muzeyi", price: 30000, category: "other", city: "Toshkent", language: "uz" },
  { id: "other-stixiya", row: "other-row", image: "other-stixiya.jpg", title: "«Stixiya» festivali", date: "2027-05-27", venue: "Festival of electronic music, art and science", price: 600000, category: "other", city: "Toshkent", language: "uz" }
];

const rowIds = ["all-events-row", "popular-row", "news-row", "kids-row", "artists-row", "holiday-row", "culture-row", "theatre-row", "sport-row", "samarqand-row", "other-row"];
const weekDays = ["ya", "du", "se", "ch", "pa", "ju", "sh"];
const monthNames = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const dates = document.querySelector("#date-strip");
const searchInput = document.querySelector("#search-input");
const searchResults = document.querySelector("#search-results");
const activeFilters = {
  category: "",
  calendarDate: "",
  date: "",
  type: "",
  price: "",
  venue: "",
  city: "",
  language: ""
};
let sortAscending = true;
let noticeTimer;
let cart = new Map();
let activeTicketEvent = null;
let arenaZoom = 1;

function getDetailProfile(item) {
  const profiles = {
    concert: { age: "0+", format: "Jonli ijro", sessions: 6 },
    theatre: { age: "6+", format: "Teatr / spektakl", sessions: 5 },
    culture: { age: "7+", format: "Ko‘rgazma / ekskursiya", sessions: 10 },
    children: { age: "4+", format: "Bolalar uchun", sessions: 3 },
    sport: { age: "10+", format: "Sport tadbiri", sessions: 8 },
    other: { age: "6+", format: "Qiziqarli dastur", sessions: 4 }
  };
  if (item.category === "children" || item.title.toLowerCase().includes("bolalar")) {
    return profiles.children;
  }
  return profiles[item.category] || profiles.other;
}

function renderArenaSeats(item) {
  const seatsContainer = document.querySelector("#arena-seats");
  const stage = document.querySelector("#arena-stage");
  if (!seatsContainer) return;

  stage.textContent = item.venue === "Humo Arena" ? "Humo Arena sahnasi" : "Sahna";
  seatsContainer.replaceChildren();

  const priceTiers = [50000, 80000, 120000, 200000, 300000];
  const rowCount = 10;
  const seatsPerRow = 22;

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const row = document.createElement("div");
    row.className = "arena-seat-row";
    row.dataset.row = String(rowIndex);
    const rowName = String.fromCharCode(65 + rowIndex);
    const leftLabel = document.createElement("span");
    leftLabel.className = "arena-row-label";
    leftLabel.textContent = rowName;
    row.append(leftLabel);

    for (let seatIndex = 1; seatIndex <= seatsPerRow; seatIndex += 1) {
      const tier = Math.min(5, Math.max(1, 1 + Math.floor(rowIndex / 2)));
      const price = priceTiers[tier - 1];
      const seat = document.createElement("button");
      seat.type = "button";
      seat.className = "arena-seat";
      if (seatIndex === 5 || seatIndex === 19) seat.classList.add("arena-seat-aisle");
      seat.dataset.sector = `${rowName}${seatIndex}`;
      seat.dataset.price = String(price);
      seat.dataset.priceTier = String(tier);
      seat.setAttribute("aria-label", `${rowName} qatori, ${seatIndex}-o‘rindiq, ${price.toLocaleString("uz")} UZS`);
      seat.addEventListener("click", () => {
        seatsContainer.querySelectorAll(".arena-seat.selected").forEach((selected) => selected.classList.remove("selected"));
        seat.classList.add("selected");
        document.querySelector("#selected-sector").textContent = `${rowName}${seatIndex}`;
        document.querySelector("#selected-price").textContent = `${price.toLocaleString("uz")} UZS`;
        document.querySelector("#selected-ticket").hidden = false;
      });
      row.append(seat);
    }
    const rightLabel = document.createElement("span");
    rightLabel.className = "arena-row-label";
    rightLabel.textContent = rowName;
    row.append(rightLabel);
    seatsContainer.append(row);
  }
}

try {
  const savedCart = JSON.parse(localStorage.getItem("iticket-cart") || "[]");
  cart = new Map(savedCart.map((item) => [item.id, item]));
} catch {
  cart = new Map();
}

function saveCart() {
  localStorage.setItem("iticket-cart", JSON.stringify([...cart.values()]));
  updateCartBadge();
}

function updateCartBadge() {
  const cartButton = document.querySelector("#cart-button");
  if (!cartButton) return;
  let badge = cartButton.querySelector(".cart-badge");
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "cart-badge";
    cartButton.append(badge);
  }
  badge.textContent = String(cart.size);
  badge.hidden = cart.size === 0;
}

function addToCart(event) {
  if (event.soldOut) {
    showNotice("Bu tadbir uchun chiptalar tugagan");
    return;
  }
  cart.set(event.id, {
    id: event.id,
    title: event.title,
    image: event.image,
    price: event.price
  });
  saveCart();
  showNotice(`${event.title} savatchaga qo‘shildi`);
}

function dateLabel(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  const month = monthNames[date.getMonth()].toLocaleUpperCase("uz");
  return `${date.getDate()} ${month} ${date.getFullYear()}`;
}

function buildCalendar() {
  const start = new Date(2026, 11, 18);
  let currentMonth = start.getMonth();

  for (let offset = 0; offset < 30; offset += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + offset);
    const isoDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    if (date.getMonth() !== currentMonth) {
      const monthDivider = document.createElement("span");
      monthDivider.className = "month-divider";
      monthDivider.textContent = monthNames[date.getMonth()];
      dates.append(monthDivider);
      currentMonth = date.getMonth();
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = `date-item${date.getDay() === 0 ? " sunday" : ""}`;
    button.dataset.date = isoDate;
    button.setAttribute("aria-label", dateLabel(isoDate));
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `<span class="weekday">${weekDays[date.getDay()]}</span><span class="day-number">${date.getDate()}</span>`;
    dates.append(button);
  }
}

function createCard(event) {
  const article = document.createElement("article");
  article.className = `event-card${event.fullCard ? " event-card-full" : ""}`;
  article.dataset.eventId = event.id;
  article.dataset.title = event.title.toLocaleLowerCase("uz");
  article.dataset.date = event.date;
  article.dataset.venue = event.venue.toLocaleLowerCase("uz");
  article.dataset.price = String(event.price);
  article.dataset.category = event.category;
  article.dataset.city = event.city;
  article.dataset.language = event.language;
  article.setAttribute("aria-label", `${event.title}, ${dateLabel(event.date)}, ${event.venue}`);

  const image = document.createElement("img");
  image.className = "poster";
  image.src = `assets/${event.image}`;
  image.alt = event.title;
  image.loading = event.row === "theatre-row" || event.row === "kids-row" ? "eager" : "lazy";
  article.append(image);

  if (!event.fullCard) {
    const date = document.createElement("p");
    date.className = "event-date-label";
    date.textContent = dateLabel(event.date);
    const title = document.createElement("h3");
    title.className = "event-title";
    title.textContent = event.title;
    const venue = document.createElement("p");
    venue.className = "event-venue";
    venue.textContent = event.venue;
    article.append(date, title, venue);
  }

  const cartButton = document.createElement("button");
  cartButton.type = "button";
  cartButton.className = "event-card-cart";
  cartButton.disabled = event.soldOut === true;
  cartButton.setAttribute("aria-label", event.soldOut ? "Chiptalar tugagan" : `${event.title} biletini savatchaga qo‘shish`);
  cartButton.innerHTML = event.soldOut
    ? "Tugagan"
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg><span>Savatchaga</span>`;
  cartButton.addEventListener("click", (clickEvent) => {
    clickEvent.stopPropagation();
    addToCart(event);
  });
  article.append(cartButton);

  return article;
}

function renderCards() {
  for (const rowId of rowIds) {
    const row = document.getElementById(rowId);
    const rowEvents = events.filter((event) => event.row === rowId);
    row.replaceChildren(...rowEvents.map(createCard));
  }
}

function matchesFilters(card, query) {
  const searchable = `${card.dataset.title} ${card.dataset.venue}`.toLocaleLowerCase("uz");
  const price = Number(card.dataset.price);
  const matchesCategory = !activeFilters.category ||
    (activeFilters.category === "samarqand"
      ? card.dataset.city === "Samarqand"
      : card.dataset.category === activeFilters.category);
  const matchesDate = (!activeFilters.calendarDate || card.dataset.date === activeFilters.calendarDate) &&
    (!activeFilters.date || card.dataset.date === activeFilters.date);
  const matchesPrice = !activeFilters.price ||
    (activeFilters.price === "low" && price <= 50000) ||
    (activeFilters.price === "mid" && price > 50000 && price <= 100000) ||
    (activeFilters.price === "high" && price > 100000);
  const matchesVenue = !activeFilters.venue || card.dataset.venue.includes(activeFilters.venue.toLocaleLowerCase("uz"));
  const matchesCity = !activeFilters.city || card.dataset.city === activeFilters.city;
  const matchesLanguage = !activeFilters.language || card.dataset.language === activeFilters.language;
  const matchesType = !activeFilters.type || card.dataset.category === activeFilters.type;
  return (!query || searchable.includes(query)) && matchesCategory && matchesDate && matchesPrice &&
    matchesVenue && matchesCity && matchesLanguage && matchesType;
}

function applyFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase("uz");
  let visibleCount = 0;

  document.querySelectorAll(".event-card").forEach((card) => {
    const visible = matchesFilters(card, query);
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  document.querySelectorAll(".event-section").forEach((section) => {
    const row = section.querySelector(".event-row");
    section.hidden = !row || row.querySelector(".event-card:not([hidden])") === null;
  });
  document.querySelector("#no-results").hidden = visibleCount > 0;
}

function hideHeroCarousel() {
  const carousel = document.querySelector("#hero-carousel");
  if (carousel) {
    carousel.hidden = true;
  }
}

function hideDashboardPanel() {
  const panel = document.querySelector(".dashboard-panel");
  if (panel) panel.hidden = true;
}

function showPageLoader() {
  const loader = document.querySelector("#page-loader");
  document.body.classList.add("loading-page");
  loader.classList.add("visible");
}

function hidePageLoader() {
  const loader = document.querySelector("#page-loader");
  loader.classList.remove("visible");
  document.body.classList.remove("loading-page");
}

function applyCategoryView(category) {
  document.querySelector(".all-events-section").hidden = category !== "all";
  document.querySelector(".calendar-filter").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderSearchResults() {
  const query = searchInput.value.trim().toLocaleLowerCase("uz");
  searchResults.replaceChildren();

  if (!query) {
    searchResults.hidden = true;
    return;
  }

  const matches = events.filter((event) => {
    const searchable = `${event.title} ${event.venue} ${event.city}`.toLocaleLowerCase("uz");
    return searchable.includes(query);
  }).slice(0, 8);

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = "Mos tadbir topilmadi.";
    searchResults.append(empty);
  } else {
    matches.forEach((event) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "search-result";
      button.setAttribute("role", "option");
      button.innerHTML = `
        <img src="assets/${event.image}" alt="" />
        <span class="search-result-copy">
          <strong>${event.title}</strong>
          <span>${dateLabel(event.date)} · ${event.venue}</span>
        </span>
      `;
      button.addEventListener("click", () => {
        searchResults.hidden = true;
        searchInput.value = event.title;
        applyFilters();
        document.querySelector(".page-width.results-area").scrollIntoView({ behavior: "smooth", block: "start" });
        const card = document.querySelector(`[data-event-id="${event.id}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
      });
      searchResults.append(button);
    });
  }

  searchResults.hidden = false;
}

function openFirstSearchResult() {
  const query = searchInput.value.trim().toLocaleLowerCase("uz");
  if (!query) {
    searchResults.hidden = true;
    return;
  }

  const match = events.find((event) => {
    const searchable = `${event.title} ${event.venue} ${event.city}`.toLocaleLowerCase("uz");
    return searchable.includes(query);
  });
  if (!match) {
    renderSearchResults();
    return;
  }

  applyFilters();
  searchResults.hidden = true;
  document.querySelector(".page-width.results-area").scrollIntoView({ behavior: "smooth", block: "start" });
  const card = document.querySelector(`[data-event-id="${match.id}"]`);
  if (card) card.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
}

function showNotice(message) {
  const notice = document.querySelector("#notice");
  notice.textContent = message;
  notice.classList.add("visible");
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove("visible"), 2200);
}

function showPopup(message) {
  const popup = document.querySelector("#popup");
  popup.textContent = message;
  popup.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { popup.hidden = true; }, 2500);
}

function renderDashboard() {
  const dates = document.querySelector("#dashboard-dates");
  if (dates) {
    const items = [
      ["J", "23"], ["S", "24"], ["Ch", "25"], ["P", "26"], ["J", "27"], ["Sh", "28"], ["Y", "29"]
    ];
    dates.innerHTML = items.map(([weekday, day], index) =>
      `<button type="button" class="dashboard-date${index === 3 ? " active" : ""}" data-date="2026-12-${day}" data-day="${day}" aria-pressed="${index === 3}"><span>${weekday}</span><strong>${day}</strong></button>`
    ).join("");
  }

  const featuredEvent = events.find((event) => event.id === "popular-bel") || events[0];
  const featured = document.querySelector("#dashboard-featured");
  if (featured && featuredEvent) {
    featured.innerHTML = `
      <img src="assets/${featuredEvent.image}" alt="" />
      <div><strong>${featuredEvent.title}</strong><span>${featuredEvent.venue}</span></div>
    `;
  }

  const hotEvents = events.filter((event) => event.fullCard).slice(0, 3);
  const hotList = document.querySelector("#dashboard-hot-list");
  if (hotList) {
    hotList.innerHTML = hotEvents.map((event) => `
      <article class="dashboard-hot-item" data-event-id="${event.id}">
        <img src="assets/${event.image}" alt="" />
        <div><strong>${event.title}</strong><small>⭐ 4.8 · ${event.venue}</small></div>
        <em>${event.price.toLocaleString("uz")} UZS dan</em>
      </article>
    `).join("");
    hotList.querySelectorAll(".dashboard-hot-item").forEach((hotItem) => {
      hotItem.addEventListener("click", () => {
        const item = events.find((event) => event.id === hotItem.dataset.eventId);
        if (item) openTicketDetail(item);
      });
    });
  }

  document.querySelectorAll(".dashboard-nav-item, .dashboard-category-grid button").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category;
      document.querySelectorAll(".nav-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.category === category);
      });
      document.querySelectorAll(".dashboard-nav-item").forEach((item) => item.classList.toggle("active", item === button));
      if (category) {
        activeFilters.category = category;
        applyFilters();
        hideDashboardPanel();
      }
    });
  });

  document.querySelectorAll(".dashboard-date").forEach((button) => {
    button.addEventListener("click", () => {
      const alreadyActive = button.classList.contains("active");
      document.querySelectorAll(".dashboard-date").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      if (alreadyActive) {
        activeFilters.calendarDate = "";
      } else {
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        activeFilters.calendarDate = button.dataset.date;
      }
      applyFilters();

      const matchingEvent = events.find((event) => event.date === button.dataset.date);
      if (matchingEvent && featured) {
        featured.innerHTML = `
          <img src="assets/${matchingEvent.image}" alt="" />
          <div><strong>${matchingEvent.title}</strong><span>${matchingEvent.venue}</span></div>
        `;
      }
    });
  });
}

buildCalendar();
renderCards();
renderDashboard();
applyFilters();
updateCartBadge();

showPageLoader();
setTimeout(hidePageLoader, 650);

document.addEventListener("click", (event) => {
  const card = event.target.closest(".event-card");
  if (!card || card.hidden || event.target.closest(".event-card-cart")) return;
  const eventId = card.dataset.eventId;
  const item = events.find((candidate) => candidate.id === eventId);
  if (!item) return;
  openTicketDetail(item);
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  hideHeroCarousel();
  openFirstSearchResult();
});
searchInput.addEventListener("input", () => {
  hideHeroCarousel();
  applyFilters();
  renderSearchResults();
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") searchResults.hidden = true;
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("#search-form")) searchResults.hidden = true;
});

document.querySelector("#category-nav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  hideHeroCarousel();
  hideDashboardPanel();
  const category = button.dataset.category;
  activeFilters.category = category === "all" ? "" : category;
  document.querySelectorAll(".nav-chip").forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle("active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });

  showPageLoader();
  setTimeout(() => {
    applyFilters();
    applyCategoryView(category);
    hidePageLoader();
  }, 420);
});

dates.addEventListener("click", (event) => {
  const button = event.target.closest(".date-item");
  if (!button) return;
  hideHeroCarousel();
  const isSelected = activeFilters.calendarDate === button.dataset.date;
  activeFilters.calendarDate = isSelected ? "" : button.dataset.date;
  dates.querySelectorAll(".date-item").forEach((item) => {
    const selected = item.dataset.date === activeFilters.calendarDate;
    item.classList.toggle("selected", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  applyFilters();
});

document.querySelector("#date-next").addEventListener("click", () => {
  hideHeroCarousel();
  dates.scrollBy({ left: 260, behavior: "smooth" });
});
dates.addEventListener("wheel", (event) => {
  if (event.deltaY !== 0) dates.scrollLeft += event.deltaY;
}, { passive: true });

[
  ["date-filter", "date"],
  ["type-filter", "type"],
  ["price-filter", "price"],
  ["venue-filter", "venue"],
  ["city-filter", "city"],
  ["language-filter", "language"]
].forEach(([id, filterName]) => {
  document.getElementById(id).addEventListener("change", (event) => {
    hideHeroCarousel();
    activeFilters[filterName] = event.target.value;
    applyFilters();
  });
});

document.querySelectorAll(".section-arrows .round-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    const row = button.closest(".event-section").querySelector(".event-row");
    const direction = Number(button.dataset.scroll);
    row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: "smooth" });
  });
});

document.querySelector("#sort-button").addEventListener("click", () => {
  hideHeroCarousel();
  sortAscending = !sortAscending;
  rowIds.forEach((rowId) => {
    const row = document.getElementById(rowId);
    const cards = [...row.children].sort((a, b) => {
      const comparison = a.dataset.date.localeCompare(b.dataset.date);
      return sortAscending ? comparison : -comparison;
    });
    row.replaceChildren(...cards);
  });
  document.querySelector("#sort-button").setAttribute("aria-label", sortAscending ? "Sana bo‘yicha o‘sish tartibida" : "Sana bo‘yicha kamayish tartibida");
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
document.querySelector("#notifications-button").addEventListener("click", () => {
  showPopup("Yangi bildirishnomalar yo‘q");
});
document.querySelector("#cart-button").addEventListener("click", () => {
  if (cart.size === 0) {
    showPopup("Savat hozircha bo‘sh");
    return;
  }
  showPopup(`Savatchada ${cart.size} ta chipta`);
});
document.querySelector("#language-toggle").addEventListener("click", () => {
  showPopup("O‘zbekcha");
});
document.querySelector("#country-button").addEventListener("click", () => {
  showNotice("O‘zbekiston");
});

function closeEventModal() {
  document.querySelector("#event-modal").hidden = true;
  document.body.style.overflow = "";
}
function closeTicketDetail() {
  document.querySelector("#ticket-detail").hidden = true;
  document.body.style.overflow = "";
}
function openTicketTypeModal() {
  if (!activeTicketEvent) return;
  const types = [
    ["Kattalar", "Standart", 100000],
    ["Bolalar", "Standart", 80000],
    ["Instruktor bilan", "Standart", 200000],
    ["Jihoz bilan", "Standart", 50000]
  ];
  const grid = document.querySelector("#ticket-type-grid");
  grid.innerHTML = types.map(([title, kind, price], index) => `
    <article class="ticket-type-card" data-price="${price}">
      <h3>${title}</h3>
      <div class="ticket-kind"><span>${kind}</span><strong>${price.toLocaleString("uz")} UZS</strong></div>
      <div class="ticket-quantity">
        <button type="button" class="ticket-quantity-minus" aria-label="${title} kamaytirish">−</button>
        <input type="number" min="0" max="99" value="0" readonly aria-label="${title} miqdori" />
        <button type="button" class="ticket-quantity-plus" aria-label="${title} oshirish">＋</button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".ticket-type-card").forEach((card) => {
    const input = card.querySelector("input");
    card.querySelector(".ticket-quantity-minus").addEventListener("click", () => {
      input.value = String(Math.max(0, Number(input.value) - 1));
      updateTicketTypeTotal();
    });
    card.querySelector(".ticket-quantity-plus").addEventListener("click", () => {
      input.value = String(Math.min(99, Number(input.value) + 1));
      updateTicketTypeTotal();
    });
  });

  updateTicketTypeTotal();
  document.querySelector("#ticket-type-modal").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeTicketTypeModal() {
  document.querySelector("#ticket-type-modal").hidden = true;
  document.body.style.overflow = "";
}
function updateTicketTypeTotal() {
  let total = 0;
  let quantity = 0;
  document.querySelectorAll(".ticket-type-card").forEach((card) => {
    const count = Number(card.querySelector("input").value);
    quantity += count;
    total += count * Number(card.dataset.price);
  });
  document.querySelector("#ticket-type-total").textContent = `${total.toLocaleString("uz")} UZS`;
  document.querySelector("#ticket-type-footer").hidden = quantity === 0;
}
function openTicketDetail(item) {
  activeTicketEvent = item;
  arenaZoom = 1;
  const profile = getDetailProfile(item);
  const language = item.language === "ru" ? "Rus tili" : "O‘zbek tili";
  const wideImage = item.id === "popular-filarmoniya"
    ? "slide-filarmoniya.jpg"
    : item.id === "popular-jenisbek"
      ? "slide-jenisbek.jpg"
      : item.id === "popular-yangi-yil"
        ? "slide-yangi-yil.jpg"
        : item.id === "popular-bel"
          ? "hero.png"
          : item.image;
  document.querySelector("#ticket-detail-banner-image").src = `assets/${wideImage}`;
  document.querySelector("#ticket-detail-banner-image").alt = item.title;
  document.querySelector("#ticket-detail-date").textContent =
    `${dateLabel(item.date)} • ${item.venue}`;
  document.querySelector("#ticket-detail-title").textContent = item.title;
  document.querySelector("#ticket-detail-meta").textContent =
    `◷ ${profile.sessions} Seans  •  ${item.venue}`;
  document.querySelector("#ticket-detail-price-tag").textContent =
    `◫ ${item.price.toLocaleString("uz")} UZS`;
  document.querySelector("#ticket-detail-age").textContent = `♙ ${profile.age}`;
  document.querySelector("#ticket-detail-language").textContent = `◉ ${language}`;
  document.querySelector("#ticket-detail-format").textContent = `▥ ${profile.format}`;
  const baseDate = new Date(`${item.date}T12:00:00`);
  const sessionOffsets = item.category === "children" ? [0, 2, 5] : [0, 1, 3];
  const sessionTimes = item.category === "children"
    ? ["19:00 - 21:00", "11:00 - 13:00", "19:00 - 21:00"]
    : ["19:00 - 21:30", "18:00 - 20:00", "20:00 - 22:30"];
  const sessions = document.querySelector("#ticket-sessions");
  sessions.innerHTML = sessionOffsets.map((offset, index) => {
    const sessionDate = new Date(baseDate);
    sessionDate.setDate(baseDate.getDate() + offset);
    const day = String(sessionDate.getDate()).padStart(2, "0");
    const price = item.price || 380000;
    return `
      <button type="button" class="ticket-session${index === 0 ? " selected" : ""}" data-index="${index}" data-price="${price}">
        <span class="ticket-session-day"><strong>${day}</strong><span>dek</span></span>
        <span class="ticket-session-time">${sessionTimes[index]}</span>
        <span class="ticket-session-meta"><strong>${price.toLocaleString("uz")} UZS dan</strong><span>4+</span></span>
      </button>
    `;
  }).join("");
  sessions.querySelectorAll(".ticket-session").forEach((session) => {
    session.addEventListener("click", () => {
      sessions.querySelectorAll(".ticket-session").forEach((item) => item.classList.remove("selected"));
      session.classList.add("selected");
      const price = Number(session.dataset.price);
      document.querySelector("#ticket-detail-price-tag").textContent =
        `◫ ${price.toLocaleString("uz")} UZS`;
    });
  });
  document.querySelector("#ticket-detail-description").textContent =
    `${dateLabel(item.date)}, ${item.venue} joylashuvida «${item.title}» tadbiri bo‘lib o‘tadi.`;
  const detailBuyButton = document.querySelector("#ticket-detail-buy");
  detailBuyButton.disabled = item.soldOut === true;
  detailBuyButton.textContent = item.soldOut ? "Chiptalar tugagan" : "Chipta xarid qilish";
  document.querySelector("#ticket-detail-venue-name").textContent = item.venue;
  document.querySelector("#ticket-detail-address").textContent =
    `${item.city || "Toshkent"}, O‘zbekiston — ${item.venue}`;
  document.querySelector("#ticket-detail-phone").textContent = "+998 94 800 55 55";
  document.querySelector("#ticket-detail-gallery").src = `assets/${item.image}`;

  const legendPrices = [
    ["120 000 UZS", "#5da5df"],
    ["150 000 UZS", "#5a91ce"],
    ["200 000 UZS", "#ffd05a"],
    ["250 000 UZS", "#63bfa7"],
    ["320 000 UZS", "#42b6ac"],
    ["350 000 UZS", "#42b4df"],
    ["380 000 UZS", "#d66a61"],
    ["500 000 UZS", "#9b69c8"]
  ];
  document.querySelector("#ticket-price-legend").innerHTML = legendPrices
    .map(([label, color]) => `<button type="button"><i style="background:${color}"></i>${label}</button>`)
    .join("");

  document.querySelector("#selected-ticket").hidden = true;
  document.querySelectorAll(".arena-sector, .arena-fan, .arena-center").forEach((sector) => sector.classList.remove("selected"));
  document.querySelector("#arena-map").style.transform = "scale(1)";
  document.querySelector("#ticket-seat-view").hidden = false;
  renderArenaSeats(item);
  const arenaStage = document.querySelector(".arena-stage");
  if (arenaStage) arenaStage.textContent = item.venue === "Humo Arena" ? "Sahna" : "Zal";
  const arenaMap = document.querySelector("#arena-map");
  arenaMap.classList.remove("entered");
  void arenaMap.offsetWidth;
  arenaMap.classList.add("entered");
  const arenaThemes = {
    concert: { ring: "#78b7df", zone: "#2f80c4", center: "#59a8d8" },
    theatre: { ring: "#c7a4d8", zone: "#8d62aa", center: "#a77fc2" },
    culture: { ring: "#9bb9a5", zone: "#6d9581", center: "#83a992" },
    children: { ring: "#86cce8", zone: "#56aaca", center: "#70bdd8" },
    sport: { ring: "#86bed2", zone: "#407fa1", center: "#5a9bb8" },
    other: { ring: "#b6b9d1", zone: "#70779e", center: "#8e94b3" }
  };
  const theme = arenaThemes[item.category] || arenaThemes.other;
  arenaMap.style.setProperty("--arena-ring", theme.ring);
  arenaMap.style.setProperty("--arena-zone", theme.zone);
  arenaMap.style.setProperty("--arena-center", theme.center);
  document.querySelector("#ticket-detail").hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector("#ticket-detail").scrollTo({ top: 0 });
}
document.querySelector(".event-modal-backdrop").addEventListener("click", closeEventModal);
document.querySelector(".event-modal-close").addEventListener("click", closeEventModal);
document.querySelector(".event-modal-buy").addEventListener("click", () => {
  const buyButton = document.querySelector(".event-modal-buy");
  const item = events.find((candidate) => candidate.id === buyButton.dataset.eventId);
  closeEventModal();
  if (item) openTicketDetail(item);
});
document.querySelector(".ticket-detail-close").addEventListener("click", closeTicketDetail);
document.querySelector(".ticket-detail-back").addEventListener("click", closeTicketDetail);
document.querySelector(".ticket-detail-backdrop").addEventListener("click", closeTicketDetail);
document.querySelector("#ticket-detail-buy").addEventListener("click", () => {
  openTicketTypeModal();
});
document.querySelector(".ticket-type-close").addEventListener("click", closeTicketTypeModal);
document.querySelector(".ticket-type-backdrop").addEventListener("click", closeTicketTypeModal);
document.querySelector("#ticket-type-add-cart").addEventListener("click", () => {
  let totalQuantity = 0;
  document.querySelectorAll(".ticket-type-card").forEach((card) => {
    const count = Number(card.querySelector("input").value);
    if (count === 0) return;
    totalQuantity += count;
    const title = card.querySelector("h3").textContent;
    const price = Number(card.dataset.price);
    const id = `${activeTicketEvent.id}-${title}-${count}`;
    cart.set(id, {
      id,
      title: `${activeTicketEvent.title} — ${title} × ${count}`,
      image: activeTicketEvent.image,
      price: price * count
    });
  });
  if (totalQuantity === 0) return;
  saveCart();
  closeTicketTypeModal();
  showNotice(`${totalQuantity} ta chipta savatchaga qo‘shildi`);
});
document.querySelector("#ticket-favorite").addEventListener("click", (event) => {
  const selected = event.currentTarget.classList.toggle("selected");
  event.currentTarget.textContent = selected ? "♥" : "♡";
  showNotice(selected ? "Sevimlilarga qo‘shildi" : "Sevimlilardan olib tashlandi");
});
document.querySelector("#ticket-share").addEventListener("click", async () => {
  if (navigator.share) {
    await navigator.share({ title: activeTicketEvent?.title || "iTicket", url: location.href });
  } else {
    await navigator.clipboard?.writeText(location.href);
    showNotice("Tadbir havolasi nusxalandi");
  }
});

document.querySelectorAll(".arena-sector, .arena-fan, .arena-center").forEach((sector) => {
  sector.addEventListener("click", () => {
    document.querySelectorAll(".arena-sector, .arena-fan, .arena-center").forEach((item) => item.classList.remove("selected"));
    sector.classList.add("selected");
    const price = Number(sector.dataset.price);
    document.querySelector("#selected-sector").textContent = sector.dataset.sector;
    document.querySelector("#selected-price").textContent = `${price.toLocaleString("uz")} UZS`;
    document.querySelector("#selected-ticket").hidden = false;
  });
});

document.querySelector("#selected-add-cart").addEventListener("click", () => {
  if (!activeTicketEvent) return;
  const selectedSector = document.querySelector("#selected-sector").textContent;
  const selectedPrice = Number(document.querySelector("#selected-price").textContent.replace(/\D/g, ""));
  cart.set(`${activeTicketEvent.id}-${selectedSector}`, {
    id: `${activeTicketEvent.id}-${selectedSector}`,
    title: `${activeTicketEvent.title} — ${selectedSector}`,
    image: activeTicketEvent.image,
    price: selectedPrice
  });
  saveCart();
  showNotice(`${selectedSector} sektori savatchaga qo‘shildi`);
});

function setArenaZoom(nextZoom) {
  arenaZoom = Math.max(.75, Math.min(1.5, nextZoom));
  document.querySelector("#arena-map").style.transform = `scale(${arenaZoom})`;
}
document.querySelector("#arena-zoom-in").addEventListener("click", () => setArenaZoom(arenaZoom + .15));
document.querySelector("#arena-zoom-out").addEventListener("click", () => setArenaZoom(arenaZoom - .15));
document.querySelector("#arena-fullscreen").addEventListener("click", () => {
  const view = document.querySelector("#ticket-seat-view");
  if (document.fullscreenElement) document.exitFullscreen();
  else if (view.requestFullscreen) view.requestFullscreen();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!document.querySelector("#ticket-type-modal").hidden) closeTicketTypeModal();
  else if (!document.querySelector("#ticket-detail").hidden) closeTicketDetail();
  else if (!document.querySelector("#event-modal").hidden) closeEventModal();
});

const heroCarousel = document.querySelector("#hero-carousel");
const heroSlides = [...heroCarousel.querySelectorAll(".hero-slide")];
const heroIndicators = [...heroCarousel.querySelectorAll(".hero-indicators button")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentHeroSlide = 0;
let heroTimer;

function showHeroSlide(index) {
  currentHeroSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === currentHeroSlide;
    slide.classList.toggle("active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });
  heroIndicators.forEach((indicator, indicatorIndex) => {
    const active = indicatorIndex === currentHeroSlide;
    indicator.classList.toggle("active", active);
    if (active) indicator.setAttribute("aria-current", "true");
    else indicator.removeAttribute("aria-current");
  });
}

function stopHeroAutoplay() {
  clearInterval(heroTimer);
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  if (!reducedMotion && !document.hidden) {
    heroTimer = setInterval(() => showHeroSlide(currentHeroSlide + 1), 5000);
  }
}

heroCarousel.querySelector(".hero-previous").addEventListener("click", () => {
  showHeroSlide(currentHeroSlide - 1);
  startHeroAutoplay();
});
heroCarousel.querySelector(".hero-next").addEventListener("click", () => {
  showHeroSlide(currentHeroSlide + 1);
  startHeroAutoplay();
});
heroIndicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    showHeroSlide(index);
    startHeroAutoplay();
  });
});
heroCarousel.addEventListener("mouseenter", stopHeroAutoplay);
heroCarousel.addEventListener("mouseleave", startHeroAutoplay);
heroCarousel.addEventListener("focusin", stopHeroAutoplay);
heroCarousel.addEventListener("focusout", (event) => {
  if (!heroCarousel.contains(event.relatedTarget)) startHeroAutoplay();
});
heroCarousel.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    showHeroSlide(currentHeroSlide - 1);
    startHeroAutoplay();
  } else if (event.key === "ArrowRight") {
    showHeroSlide(currentHeroSlide + 1);
    startHeroAutoplay();
  }
});
document.addEventListener("visibilitychange", startHeroAutoplay);
startHeroAutoplay();
