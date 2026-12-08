import { Mission } from '../types/checklist';

export const MISSIONS: Mission[] = [
  {
    "id": "ch1-01",
    "order": 1,
    "chapter": "ch1",
    "nameTr": "Batıdan Gelen Kanun Kaçakları",
    "nameEn": "Outlaws from the West",
    "giver": "Dutch",
    "region": "ambarino",
    "locationTr": "Colter -> Adler Çiftliği",
    "prerequisites": [],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-outlaws-from-the-west-1",
        "textTr": "Çatışma sırasında hiç hasar alma.",
        "textEn": "Take no damage during the shootout"
      },
      {
        "id": "gold-outlaws-from-the-west-2",
        "textTr": "Adler Ranch konumundan en az 6 eşya yağmala.",
        "textEn": "Loot 6 or more items from Adler Ranch"
      },
      {
        "id": "gold-outlaws-from-the-west-3",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch1-01-horse",
        "titleTr": "Mahogany Bay Tennessee Walker (Tek Örnek!)",
        "detailTr": "Adler Çiftliği ahırından aldığın bu at oyundaki tek Mahogany Bay Tennessee Walker'dır — Bölüm 2'de ahıra ulaşınca SATMA, koleksiyon için sakla!",
        "severity": "missable",
        "linkedItemIds": [
          "horse-coat-tennessee-walker-mahogany-bay-ba-lang-at-tek-rnek"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch1-01-tip",
        "titleTr": "Yağmalama & Altın Hedef",
        "detailTr": "Çiftlik evindeki 6+ eşyayı (çekmeceler, dolaplar) mutlaka yağmala; altın madalya için çatışmada hiç hasar alma.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch1-02",
    "order": 2,
    "chapter": "ch1",
    "nameTr": "Bir Hatıranın Peşinde",
    "nameEn": "Enter, Pursued by a Memory",
    "giver": "Abigail",
    "region": "ambarino",
    "locationTr": "Colter -> Dağ Yamacı",
    "prerequisites": [
      "ch1-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-enter-pursued-by-a-memory-1",
        "textTr": "Hiç hasar almadan tüm kurtları öldür.",
        "textEn": "Kill all the wolves without taking any damage"
      },
      {
        "id": "gold-enter-pursued-by-a-memory-2",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch1-02-tip",
        "titleTr": "Kurt Sürüsü",
        "detailTr": "Altın madalya için tüm kurtları hiç hasar almadan öldür ve en az %80 isabet koru (Kısa Namlu Pompalı burada açılır).",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch1-03",
    "order": 3,
    "chapter": "ch1",
    "nameTr": "Yaratılışın Ardından",
    "nameEn": "The Aftermath of Genesis",
    "giver": "Pearson",
    "region": "ambarino",
    "locationTr": "Colter",
    "prerequisites": [
      "ch1-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-aftermath-of-genesis-1",
        "textTr": "Her iki geyiği de tek okla öldür.",
        "textEn": "Kill each deer with one arrow"
      },
      {
        "id": "gold-the-aftermath-of-genesis-2",
        "textTr": "İki geyiği de ürkütme.",
        "textEn": "Do not spook either deer"
      },
      {
        "id": "gold-the-aftermath-of-genesis-3",
        "textTr": "İkinci geyikte temiz av (clean kill) yap.",
        "textEn": "Get a clean kill on the second deer"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch1-03-tip",
        "titleTr": "Yay & Temiz Av Eğitimi",
        "detailTr": "Bu görevde Yay (Bow) açılır. İki geyiği tek okla indirerek hem altın madalya hem temiz av pratiği yap.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch1-04",
    "order": 4,
    "chapter": "ch1",
    "nameTr": "Eski Dostlar",
    "nameEn": "Old Friends",
    "giver": "Dutch",
    "region": "ambarino",
    "locationTr": "Colter -> Ewing Basin",
    "prerequisites": [
      "ch1-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-old-friends-1",
        "textTr": "Kieran'ı 45 saniye içinde yakalayıp kementle bağla.",
        "textEn": "Catch and hogtie Kieran within 45 seconds"
      },
      {
        "id": "gold-old-friends-2",
        "textTr": "Aynı Dead Eye kullanımında 3 O'Driscoll öldür.",
        "textEn": "Kill 3 O’Driscolls in the same Dead Eye use"
      },
      {
        "id": "gold-old-friends-3",
        "textTr": "15 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 15 minutes 30 seconds"
      },
      {
        "id": "gold-old-friends-4",
        "textTr": "15 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 15 headshots"
      },
      {
        "id": "gold-old-friends-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch1-04-tip",
        "titleTr": "Altın Madalya İpucu",
        "detailTr": "15 kafadan vuruş için Dead Eye'ı dikkatli kullan ve kaçan O'Driscoll'u 45 saniye içinde kementle yakala.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch1-05",
    "order": 5,
    "chapter": "ch1",
    "nameTr": "Leviticus Cornwall da Kim?",
    "nameEn": "Who the Hell is Leviticus Cornwall?",
    "giver": "Dutch",
    "region": "new-hanover",
    "locationTr": "Colter -> Tren Soygunu",
    "prerequisites": [
      "ch1-03",
      "ch1-04"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-who-the-hell-is-leviticus-cornwall-1",
        "textTr": "Lenny trenden sarkarken onu kurtar.",
        "textEn": "Save Lenny when he is hanging from the train"
      },
      {
        "id": "gold-who-the-hell-is-leviticus-cornwall-2",
        "textTr": "Treni durdurduktan sonra muhafızları 1 dakika 30 saniye içinde etkisiz hale getir.",
        "textEn": "After stopping the train, take out the guards within 1 minute 30 seconds"
      },
      {
        "id": "gold-who-the-hell-is-leviticus-cornwall-3",
        "textTr": "Çatışma sırasında hiç hasar alma.",
        "textEn": "Take no damage during the shootout"
      },
      {
        "id": "gold-who-the-hell-is-leviticus-cornwall-4",
        "textTr": "10 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 10 headshots"
      },
      {
        "id": "gold-who-the-hell-is-leviticus-cornwall-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch1-05-docs",
        "titleTr": "2 KAÇIRILABİLİR BELGE (Tren Vagonu!)",
        "detailTr": "Cornwall'un özel tren vagonuna girdiğinde masadan 'Mining Company Letter to Cornwall' ve 'Oil Company Letter to Cornwall' mektuplarını MUTLAKA AL!",
        "severity": "missable",
        "linkedItemIds": [
          "doc-01-mining-company-letter-to-cor",
          "doc-02-oil-company-letter-to-cornwa"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch1-05-tip",
        "titleTr": "Dinamit Açılır",
        "detailTr": "Bu görevde Dinamit otomatik açılır. Tren durduktan sonra vagonu hızlıca tarayıp mektupları almayı unutma!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch1-06",
    "order": 6,
    "chapter": "ch1",
    "nameTr": "Doğuya Doğru",
    "nameEn": "Eastward Bound",
    "giver": "Hosea",
    "region": "new-hanover",
    "locationTr": "Colter -> Horseshoe Overlook",
    "prerequisites": [
      "ch1-05"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-eastward-bound-1",
        "textTr": "Pick up Javier when entering Horseshoe Overlook",
        "textEn": "Pick up Javier when entering Horseshoe Overlook"
      },
      {
        "id": "gold-eastward-bound-2",
        "textTr": "6 dakika içinde tamamla.",
        "textEn": "Complete within 6 minutes"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch1-06-pre",
        "titleTr": "Bölüm 1 Sonu",
        "detailTr": "Colter kampı kapanıyor (Bölüm 1'deki 2 tren mektubunu aldıysan başka kaçırılabilir öğe kalmadı). Bölüm 2'de özgür dünya açılıyor!",
        "severity": "tip"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch1-06-tip",
        "titleTr": "Horseshoe Overlook'a Varış",
        "detailTr": "Bölüm 2 başlar başlamaz önce Kamp Defterini, Efsanevi Erkek Geyiği (Buck Antler Trinket!) ve Legend of the East Çantasını hedefle!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-01",
    "order": 7,
    "chapter": "ch2",
    "nameTr": "Kibar Toplum, Valentine Usulü",
    "nameEn": "Polite Society, Valentine Style",
    "giver": "Uncle",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook -> Valentine",
    "prerequisites": [
      "ch1-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-polite-society-valentine-style-1",
        "textTr": "Kaçan araba atını sahibine geri götür.",
        "textEn": "Return the lost wagon horse to its owner"
      },
      {
        "id": "gold-polite-society-valentine-style-2",
        "textTr": "Karen'ı 45 saniye içinde bul.",
        "textEn": "Find Karen within 45 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-01-tip",
        "titleTr": "Valentine Açıldı!",
        "detailTr": "Bu görev sonrası Valentine Doktoru arka oda soygununu (ücretsiz Schofield Revolver!) ve Valentine barındaki kavgacı Jon'dan Classic Raccoon Mountain Hat'i (ARTHUR ZORUNLU!) alabilirsin.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-02",
    "order": 8,
    "chapter": "ch2",
    "nameTr": "Dinlenen Amerikalılar",
    "nameEn": "Americans at Rest",
    "giver": "Javier",
    "region": "new-hanover",
    "locationTr": "Valentine Barı (Smithfield's)",
    "prerequisites": [
      "ch1-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-americans-at-rest-1",
        "textTr": "Javier'i 15 saniye içinde kurtar.",
        "textEn": "Save Javier within 15 seconds"
      },
      {
        "id": "gold-americans-at-rest-2",
        "textTr": "Tommy'yi 1 dakika 30 saniye içinde alt et.",
        "textEn": "Defeat Tommy within 1 minute 30 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch2-02-doc",
        "titleTr": "Charity Handbill (Thomas Downes İlanı)",
        "detailTr": "Valentine'da bağış toplayan Thomas Downes'ın masasından 'Charity Handbill' broşürünü borç görevinden ÖNCE mutlaka al!",
        "severity": "critical",
        "linkedItemIds": [
          "doc-03-charity-handbill"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-02-tip",
        "titleTr": "Bar Kavgası",
        "detailTr": "Tommy'yi 15 saniye içinde kurtararak altın madalyayı kolayca al.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-03",
    "order": 9,
    "chapter": "ch2",
    "nameTr": "Zedelenmiş Bir Ego ile Çıkış",
    "nameEn": "Exit, Pursued by a Bruised Ego",
    "giver": "Hosea",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook -> Grizzlies East",
    "prerequisites": [
      "ch1-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-exit-pursued-by-a-bruised-ego-1",
        "textTr": "Ayının izini 1 dakika 30 saniye içinde sür.",
        "textEn": "Track the bear within 1 minute 30 seconds"
      },
      {
        "id": "gold-exit-pursued-by-a-bruised-ego-2",
        "textTr": "Ayıyı en az 6 kez vur.",
        "textEn": "Shoot the bear at least 6 times"
      },
      {
        "id": "gold-exit-pursued-by-a-bruised-ego-3",
        "textTr": "12 dakika içinde tamamla.",
        "textEn": "Complete within 12 minutes"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch2-03-shire",
        "titleTr": "RAVEN BLACK SHIRE — SATMA! (TEK ÖRNEK!)",
        "detailTr": "Hosea'nın verdiği dev kuzgun siyahı Shire atı oyundaki TEK örnektir! Ahıra gidince SATMA, ahır slotuna kaydet (veya ucuz bir at alıp onu sakla)!",
        "severity": "missable",
        "linkedItemIds": [
          "horse-coat-shire-raven-black-hosean-n-at-tek-rnek"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch2-03-tip",
        "titleTr": "Efsanevi Hayvanlar & Ahırlar Açıldı!",
        "detailTr": "Bu görev biter bitmez: 1) Efsanevi Erkek Geyiği (Big Valley) avlayıp Buck Antler Trinket yap (3★ post şansı artar!). 2) Lake Isabella'ya gidip Beyaz Arap Atını ücretsiz al!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-04",
    "order": 10,
    "chapter": "ch2",
    "nameTr": "Tefecilik ve Diğer Günahlar I–II (Altın Madalyasız)",
    "nameEn": "Money Lending and Other Sins - I & II",
    "giver": "Leopold Strauss",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook",
    "prerequisites": [
      "ch1-06"
    ],
    "hasGoldMedal": false,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch2-04-watch",
        "titleTr": "Wróbel'in Evindeki Antik Saat (Antique Watch) & Chick Haritası",
        "detailTr": "Wróbel'in evinde çekmeceyi açıp borcu aldıktan sonra dışarı çıkıp geri dönerek Antik Saati alabilirsin! Chick Matthews'tan Chick'in Hazine Haritasını al. Ayrıca Wróbel'in ahırında Dapple Dark Grey Hungarian Halfbred atı vardır!",
        "severity": "missable"
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch2-04-tip",
        "titleTr": "Kamp Defteri (Ledger) AÇILDI!",
        "detailTr": "İlk borcu kamp kasasına koyduğun anda Kamp Defteri açılır! Hemen Leather Working Tools ($225) + Dutch/Arthur Çadırları (Fast Travel!) al ve Pearson Çantalarına başla!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-05",
    "order": 11,
    "chapter": "ch2",
    "nameTr": "Sosyal Bir Ziyaret",
    "nameEn": "Paying a Social Call",
    "giver": "Kieran",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook -> Six Point Cabin",
    "prerequisites": [
      "ch1-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-paying-a-social-call-1",
        "textTr": "4 O'Driscoll'u sessizce öldür.",
        "textEn": "Silently kill 4 O’Driscolls"
      },
      {
        "id": "gold-paying-a-social-call-2",
        "textTr": "12 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 12 headshots"
      },
      {
        "id": "gold-paying-a-social-call-3",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      },
      {
        "id": "gold-paying-a-social-call-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-05-tip",
        "titleTr": "Fırlatma Bıçağı & Çifte Pompalı",
        "detailTr": "Görevde Fırlatma Bıçağı açılır; kulübe şöminesinin üstündeki Çifte Pompalı Tüfeği (Double-Barreled Shotgun) ücretsiz al!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-06",
    "order": 12,
    "chapter": "ch2",
    "nameTr": "İyi, Dürüst, Yılan Yağı",
    "nameEn": "Good, Honest, Snake Oil",
    "giver": "Şerif Malloy",
    "region": "new-hanover",
    "locationTr": "Valentine Şerif Ofisi",
    "prerequisites": [
      "ch1-06"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-good-honest-snake-oil-1",
        "textTr": "Benedict Allbright'ın uçurumdan düşmesini engelle.",
        "textEn": "Stop Benedict Albright falling off the cliff"
      },
      {
        "id": "gold-good-honest-snake-oil-2",
        "textTr": "Allbright'ı 1 dakika 15 saniye içinde kementle bağla.",
        "textEn": "Hogtie Allbright within 1 minute 15 seconds"
      },
      {
        "id": "gold-good-honest-snake-oil-3",
        "textTr": "Allbright'ı 1 dakika 30 saniye içinde şerife teslim et.",
        "textEn": "Return Allbright to the sheriff within 1 minute 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-06-tip",
        "titleTr": "Ödül Avları Açıldı!",
        "detailTr": "Bu görev Valentine'daki ilk hikaye ödül avıdır (Benedict Allbright). Tamamlayınca Ellie Anne Swan ödül avı da açılır.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-07",
    "order": 13,
    "chapter": "ch2",
    "nameTr": "Amerika'nın Omurgası",
    "nameEn": "The Spines of America",
    "giver": "Hosea",
    "region": "new-hanover",
    "locationTr": "Emerald Ranch -> Carmody Dell",
    "prerequisites": [
      "ch2-03"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-spines-of-america-1",
        "textTr": "Carmody Dell'deki her şeyi yağmala.",
        "textEn": "Loot everything from Carmody Dell"
      },
      {
        "id": "gold-the-spines-of-america-2",
        "textTr": "Kimseye görünme.",
        "textEn": "Don’t get spotted"
      },
      {
        "id": "gold-the-spines-of-america-3",
        "textTr": "Arabayı 1 dakika 10 saniye içinde Emerald Ranch'e teslim et.",
        "textEn": "Deliver the wagon to Emerald Ranch within 1 minute 10 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-07-tip",
        "titleTr": "Emerald Ranch Kaçakçısı (Fence) Açıldı!",
        "detailTr": "Seamus (Vagon & Değerli Eşya Kaçakçısı) bu görevle açılır — altın külçelerini satıp Tılsım/Muska üretmeye hemen başlayabilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-08",
    "order": 14,
    "chapter": "ch2",
    "nameTr": "Sessiz Bir Zaman",
    "nameEn": "A Quiet Time",
    "giver": "Dutch",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook -> Valentine",
    "prerequisites": [
      "ch2-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-quiet-time-1",
        "textTr": "Eski bir rakiple (Tommy) barışmaya çalış.",
        "textEn": "Try to make amends with an old rival"
      },
      {
        "id": "gold-a-quiet-time-2",
        "textTr": "Lenny'yi üst katta suçüstü yakala.",
        "textEn": "Catch Lenny in the act"
      },
      {
        "id": "gold-a-quiet-time-3",
        "textTr": "Tutuklanma.",
        "textEn": "Don’t get arrested"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-08-tip",
        "titleTr": "LENNY!!",
        "detailTr": "Altın madalya için üst katta Lenny'yi 'uygunsuz' yakala, polislerden yakalanmadan kaç ve eski dostunla barış.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-09",
    "order": 15,
    "chapter": "ch2",
    "nameTr": "Günahsız Olan Kim?",
    "nameEn": "Who is Not Without Sin",
    "giver": "Reverend Swanson",
    "region": "new-hanover",
    "locationTr": "Flatneck Station",
    "prerequisites": [
      "ch1-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-who-is-not-without-sin-1",
        "textTr": "Win 2 hands of Poker",
        "textEn": "Win 2 hands of Poker"
      },
      {
        "id": "gold-who-is-not-without-sin-2",
        "textTr": "Rahip Swanson'ı 2 dakika 5 saniye içinde kampa geri götür.",
        "textEn": "Returned Reverend to camp within 2 minutes 5 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-09-tip",
        "titleTr": "Gambler 10 Kısa Yolu!",
        "detailTr": "Bu görevdeki poker masasında ilk elden itibaren All-In yaparak kazanmak çok kolaydır — Gambler 10 için görev tekrarı altın değerindedir!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-10",
    "order": 16,
    "chapter": "ch2",
    "nameTr": "İlkler Sonuncu Olacaktır",
    "nameEn": "The First Shall Be Last",
    "giver": "Javier",
    "region": "west-elizabeth",
    "locationTr": "Blackwater Yakını (Upper Montana)",
    "prerequisites": [
      "ch2-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-first-shall-be-last-1",
        "textTr": "Javier ile nehir kenarındaki ödül avcılarını sessizce öldür.",
        "textEn": "Silently kill the Bounty Hunters by the river with Javier"
      },
      {
        "id": "gold-the-first-shall-be-last-2",
        "textTr": "Sean'ı kurtarmak için ipi vur.",
        "textEn": "Shoot the rope to free Sean"
      },
      {
        "id": "gold-the-first-shall-be-last-3",
        "textTr": "10 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 10 headshots"
      },
      {
        "id": "gold-the-first-shall-be-last-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch2-10-bolt",
        "titleTr": "ERKEN BOLT-ACTION RIFLE FIRSATI!",
        "detailTr": "Kanyona tırmanıp ilk 2 nöbetçiyi sessizce indirdikten sonra solda duran 2 ödül avcısından SOLDakini kafadan vurup öldürürsen, Bölüm 3'ü beklemeden Bolt-Action Rifle düşer!",
        "severity": "tip"
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch2-10-tip",
        "titleTr": "Javier Bill Kurtarma Etkinliği Açılır",
        "detailTr": "Bu görev sonrası serbest dolaşırken Javier yanına gelip Bill'i kurtarma yoldaş etkinliğini tetikleyebilir.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-11",
    "order": 17,
    "chapter": "ch2",
    "nameTr": "Uysallara Ne Mutlu?",
    "nameEn": "Blessed are the Meek?",
    "giver": "Micah",
    "region": "west-elizabeth",
    "locationTr": "Strawberry Hapishanesi",
    "prerequisites": [
      "ch2-08"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-blessed-are-the-meek-1",
        "textTr": "Kaçarken tüm atlı kanun adamlarını 55 saniye içinde öldür.",
        "textEn": "While escaping, kill all mounted Lawman within 55 seconds"
      },
      {
        "id": "gold-blessed-are-the-meek-2",
        "textTr": "15 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 15 headshots"
      },
      {
        "id": "gold-blessed-are-the-meek-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-blessed-are-the-meek-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-11-tip",
        "titleTr": "İkinci Tabanca Kılıfı (Off-Hand Holster) Açıldı!",
        "detailTr": "Micah sana ikinci tabanca kılıfını verir — artık çift tabanca taşıyabilirsin. Not: Bu görevden sonra Micah'ı kamp dışında uzun süre bekletip huzurla gezebilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-12",
    "order": 18,
    "chapter": "ch2",
    "nameTr": "Tefecilik ve Diğer Günahlar III (Thomas Downes)",
    "nameEn": "Money Lending and Other Sins - III",
    "giver": "Leopold Strauss",
    "region": "new-hanover",
    "locationTr": "Downes Ranch (Valentine Batısı)",
    "prerequisites": [
      "ch2-04"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-money-lending-and-other-sins-iii-1",
        "textTr": "2 dakika 10 saniye içinde tamamla.",
        "textEn": "Complete within 2 minutes 10 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch2-12-pre",
        "titleTr": "Charity Handbill Kontrolü",
        "detailTr": "Thomas Downes'ın Valentine'daki bağış masasından 'Charity Handbill' ilanını aldıysan devam et!",
        "severity": "critical",
        "linkedItemIds": [
          "doc-03-charity-handbill"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-12-tip",
        "titleTr": "Balıkçılık Görevini Açar",
        "detailTr": "Bu zorunlu görev sonrası Abigail'in 'A Fisher of Men' (Olta) görevi açılır.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-13",
    "order": 19,
    "chapter": "ch2",
    "nameTr": "İnsan Avcısı (Olta Açılır!)",
    "nameEn": "A Fisher of Men",
    "giver": "Abigail",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook -> Dakota River",
    "prerequisites": [
      "ch2-12"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-fisher-of-men-1",
        "textTr": "Nehre vardıktan sonra 1 dakika 30 saniye içinde bir balık yakala.",
        "textEn": "After arriving at the river, catch a fish within 1 minute 30 seconds"
      },
      {
        "id": "gold-a-fisher-of-men-2",
        "textTr": "7 dakika 20 saniye içinde tamamla.",
        "textEn": "Complete within 7 minutes 20 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-13-tip",
        "titleTr": "OLTA AÇILDI! Balıkçılık & Jeremy Gill!",
        "detailTr": "Artık Jeremy Gill'in 'A Fisher of Fish' görevine başlayabilir (ilk konuşmadan önce Fisherman's Hat düşür-al!) ve Survivalist mücadelelerine geçebilirsin.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-14",
    "order": 20,
    "chapter": "ch2",
    "nameTr": "Yağ Dökülmesi I–II (Kaçırılabilir Opsiyonel!)",
    "nameEn": "Pouring Forth Oil - II",
    "giver": "John Marston",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook -> Cornwall Oil",
    "prerequisites": [
      "ch2-01",
      "ch2-10"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-pouring-forth-oil-ii-1",
        "textTr": "Petrol vagonunu 1 dakika 45 saniye içinde teslim noktasına götür.",
        "textEn": "Deliver the wagon to the drop off within 1 minute 45 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch2-14-pre",
        "titleTr": "ÖNCE YAP: Petrol Vagonunu Kendin Çal!",
        "detailTr": "Eğer çok uzun beklersen John vagonu kendisi çalar ve Pouring Forth Oil II (Altın Madalya!) KAÇIRILIR! Açılır açılmaz kendin yap!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-14-tip",
        "titleTr": "Hızlı İpucu",
        "detailTr": "Cornwall petrol rafinerisinin dışındaki 2 atı okla korkutup vagonu kapıdan kaçırırsan tek kurşun sıkmadan temizce çalarsın!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-15",
    "order": 21,
    "chapter": "ch2",
    "nameTr": "Yağ Dökülmesi IV (Tren Soygunu)",
    "nameEn": "Pouring Forth Oil - IV",
    "giver": "John Marston",
    "region": "new-hanover",
    "locationTr": "Scarlett Meadows Tren Yolu",
    "prerequisites": [
      "ch2-14"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-pouring-forth-oil-iv-1",
        "textTr": "Sean tek bir el ateş etmeden tüm tren muhafızlarını öldür.",
        "textEn": "Kill all the train guards before Sean fires a shot"
      },
      {
        "id": "gold-pouring-forth-oil-iv-2",
        "textTr": "Bagaj vagonundaki tüm ganimetleri topla.",
        "textEn": "Clear the baggage car of loot"
      },
      {
        "id": "gold-pouring-forth-oil-iv-3",
        "textTr": "Kanun adamlarından 1 dakika 30 saniye içinde kaç.",
        "textEn": "Escape the Law within 1 minute 30 seconds"
      },
      {
        "id": "gold-pouring-forth-oil-iv-4",
        "textTr": "Dead Eye ile 10 düşman öldür.",
        "textEn": "Get 10 kills in Dead Eye"
      },
      {
        "id": "gold-pouring-forth-oil-iv-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-15-tip",
        "titleTr": "Manuel Dead Eye İşaretleme Açıldı!",
        "detailTr": "Bu görevde Dead Eye seviyesi artar ve hedefleri manuel olarak (Q/R1) işaretleyebilirsin — 3★ avcılık çok kolaylaşır!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-16",
    "order": 22,
    "chapter": "ch2",
    "nameTr": "Bir Zamanlar Gerçekten Sevdik I–III (Opsiyonel Onur Görevi!)",
    "nameEn": "We Loved Once and True - III",
    "giver": "Mary Linton",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook Mektup -> Valentine",
    "prerequisites": [
      "ch2-01"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-we-loved-once-and-true-iii-1",
        "textTr": "Chelonian tarikatını barışçıl biçimde ikna edip Jamie'yi al.",
        "textEn": "Peacefully convince the Chelonians to let you take Jamie"
      },
      {
        "id": "gold-we-loved-once-and-true-iii-2",
        "textTr": "Jamie'yi 2 dakika içinde Mary'ye geri götür.",
        "textEn": "Return Jamie to Mary within 2 minutes"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch2-16-pre",
        "titleTr": "KAÇIRILABİLİR ONUR GÖREVİ!",
        "detailTr": "Mary'nin yardım teklifini reddetme! Bölüm 2 bitmeden ('A Strange Kindness' öncesi) tamamla — yoksa hem görev hem Altın Madalya kaçırılır!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-16-tip",
        "titleTr": "Şefkatli Yaklaşım",
        "detailTr": "Jamie'ye zarar vermeden atla takip edip silahını elinden vur — altın madalya için 2 dakikada geri götür.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-17",
    "order": 23,
    "chapter": "ch2",
    "nameTr": "Amerikan Kırsal Sahnesi (Ch 3'e Devredebilir)",
    "nameEn": "An American Pastoral Scene",
    "giver": "Micah",
    "region": "west-elizabeth",
    "locationTr": "Strawberry Kuzeybatısı (Micah'ın Kampı)",
    "prerequisites": [
      "ch2-11"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-an-american-pastoral-scene-1",
        "textTr": "Arabayı koruyan atlı muhafızların her birini kafadan vur.",
        "textEn": "Headshot each of the mounted guards protecting the wagon"
      },
      {
        "id": "gold-an-american-pastoral-scene-2",
        "textTr": "Dead Eye ile 10 düşman öldür.",
        "textEn": "Get 10 kills in Dead Eye"
      },
      {
        "id": "gold-an-american-pastoral-scene-3",
        "textTr": "6 dakika içinde tamamla.",
        "textEn": "Complete within 6 minutes"
      },
      {
        "id": "gold-an-american-pastoral-scene-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch2-17-hat",
        "titleTr": "LIBERTY HAT & DUTCH ARANIYOR POSTERİ!",
        "detailTr": "1) Çatışmadaki O'Driscoll düşmanlarından kaçırılabilir 'Liberty Hat' düşebilir — mutlaka kontrol et! 2) Görev sonrası Micah'ın terk ettiği kampa dönüp 'Dutch van der Linde Wanted Poster' belgesini al!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-liberty-hat",
          "doc-06-dutch-van-der-linde-wanted-p"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch2-17-tip",
        "titleTr": "Lancaster Repeater",
        "detailTr": "Bu görevde Lancaster Repeater otomatik verilir. Ayrıca Bölüm 2 bitirmeden yapmak zorunda değilsin (Bölüm 3'e devredebilir).",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-18",
    "order": 24,
    "chapter": "ch2",
    "nameTr": "Koyunlar ve Keçiler (BÖLÜM 2 BÜYÜK PONR!)",
    "nameEn": "The Sheep and the Goats",
    "giver": "John Marston",
    "region": "new-hanover",
    "locationTr": "Valentine",
    "prerequisites": [
      "ch2-15"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-sheep-and-the-goats-1",
        "textTr": "Tüm koyunları Valentine'daki ağıla sür.",
        "textEn": "Herd all the sheep in to the pen in Valentine"
      },
      {
        "id": "gold-the-sheep-and-the-goats-2",
        "textTr": "25 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 25 headshots"
      },
      {
        "id": "gold-the-sheep-and-the-goats-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-the-sheep-and-the-goats-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch2-18-ponr",
        "titleTr": "🔴 BÖLÜM 2 SON ŞANS (PONR)! Önce Hepsini Bitir!",
        "detailTr": "Bu görev sonrası kamp taşınma aşamasına girer! Önce şunları tamamla: 1) Pearson Tavşan İsteği (ÖZEL SCOUT CEKETİ!), 2) Dutch's Speech Notes (Horseshoe Overlook), 3) Bölüm 2 Yoldaş Aktiviteleri (Charles Av, Javier Chez Porter, Lenny Bıçak), 4) Bölüm 2 Kamp İstekleri (Abigail, Jack x2, Javier, Mary-Beth), 5) We Loved Once and True I-III!",
        "severity": "critical",
        "linkedItemIds": [
          "camp-req-07-simon-pearson-unskinned-rabbit-car",
          "doc-04-dutchs-speech-notes",
          "comp-act-01-charles-smith-bison-hunting",
          "comp-act-02-javier-escuella-home-robbery",
          "comp-act-03-lenny-summers-five-finger-fi",
          "ch2-16"
        ]
      }
    ],
    "duringWarnings": [
      {
        "id": "w-ch2-18-newsboy",
        "titleTr": "NEWSBOY CAP FIRSATI!",
        "detailTr": "Valentine çatışmasındaki düşmanlardan kaçırılabilir 'Newsboy Cap' düşebilir — yerdeki parlayan şapkalara mutlaka bak!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-newsboy-cap"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch2-18-tip",
        "titleTr": "Rolling Block Rifle Açıldı",
        "detailTr": "Görevde Rolling Block Keskin Nişancı Tüfeği ücretsiz alınır.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch2-19",
    "order": 25,
    "chapter": "ch2",
    "nameTr": "Garip Bir Nezaket (Bölüm 2 Finali)",
    "nameEn": "A Strange Kindness",
    "giver": "Dutch",
    "region": "new-hanover",
    "locationTr": "Horseshoe Overlook -> Clemens Point",
    "prerequisites": [
      "ch2-18",
      "ch2-12",
      "ch2-13",
      "ch2-11"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-strange-kindness-1",
        "textTr": "Esiri 1 dakika 40 saniye içinde ailesine geri götür.",
        "textEn": "Return the captive to his family within 1 minute 40 seconds"
      },
      {
        "id": "gold-a-strange-kindness-2",
        "textTr": "5 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 5 headshots"
      },
      {
        "id": "gold-a-strange-kindness-3",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      },
      {
        "id": "gold-a-strange-kindness-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch2-19-ponr",
        "titleTr": "Horseshoe Overlook'a Veda!",
        "detailTr": "Bu görevi başlattığın anda Bölüm 3 (Clemens Point) başlar. Bölüm 2'ye özel kamp istekleri ve Dutch's Speech Notes kalıcı olarak kapanır!",
        "severity": "critical",
        "linkedItemIds": [
          "camp-req-07-simon-pearson-unskinned-rabbit-car",
          "doc-04-dutchs-speech-notes"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch2-19-tip",
        "titleTr": "Evans Repeater Açıldı!",
        "detailTr": "Bölüm 3 başlar başlamaz silahçılardan Evans Repeater ($300) ve Kamp Defterinden Kamp Sandalı ($450 — İguana adası!) alabilirsin.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-01",
    "order": 26,
    "chapter": "ch3",
    "nameTr": "Yeni Güney",
    "nameEn": "The New South",
    "giver": "Dutch / Hosea",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Rhodes",
    "prerequisites": [
      "ch2-19"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-new-south-1",
        "textTr": "Anders Anderson'ı tek bir darbe almadan nakavt et.",
        "textEn": "Knock out Anders Anderson without taking a hit"
      },
      {
        "id": "gold-the-new-south-2",
        "textTr": "Anders Anderson'ı yakalayıp 5 dakika 30 saniye içinde hapishaneye teslim et.",
        "textEn": "Catch and return Anders Anderson to jail within 5 minutes 30 seconds"
      },
      {
        "id": "gold-the-new-south-3",
        "textTr": "Dutch ve Hosea ile birlikte bir balık yakala.",
        "textEn": "Catch a fish with Dutch and Hosea"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-01-tip",
        "titleTr": "Korsan Şapkası & İguana Adası!",
        "detailTr": "Clemens Point kampından tekneyle batıdaki adalara geçip Tricorn Hat + 3★ Yeşil İguana + Küba Kara Yengeci topla!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-02",
    "order": 27,
    "chapter": "ch3",
    "nameTr": "Kadınların Oy Hakkı Üzerine Sorular",
    "nameEn": "Further Questions of Female Suffrage",
    "giver": "Pearson / Sadie",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Rhodes",
    "prerequisites": [
      "ch2-19"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-further-questions-of-female-suffrage-1",
        "textTr": "Lemoyne Raiders saldırısını 1 dakikadan kısa sürede püskürt.",
        "textEn": "Fend off the Lemoyne Raiders in less than 1 minute"
      },
      {
        "id": "gold-further-questions-of-female-suffrage-2",
        "textTr": "5 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 5 headshots"
      },
      {
        "id": "gold-further-questions-of-female-suffrage-3",
        "textTr": "En az %85 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 85% accuracy"
      },
      {
        "id": "gold-further-questions-of-female-suffrage-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-02-tip",
        "titleTr": "Rhodes Kısıtlaması",
        "detailTr": "Bölüm 3'te Rhodes içinde silah çekemezsin — kasaba soygunlarını ve kavgaları öncesinde/sonrasında planla.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-03",
    "order": 28,
    "chapter": "ch3",
    "nameTr": "Tefecilik ve Diğer Günahlar IV (Altın Madalyasız — Opsiyonel)",
    "nameEn": "Money Lending and Other Sins - IV",
    "giver": "Leopold Strauss",
    "region": "lemoyne",
    "locationTr": "Clemens Point",
    "prerequisites": [
      "ch2-19"
    ],
    "hasGoldMedal": false,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [],
    "beforeWarnings": [
      {
        "id": "w-ch3-03-pre",
        "titleTr": "Bölüm 3 Bitmeden Tamamla!",
        "detailTr": "Gwyn Hughes ve Winton Holmes borç tahsilatları Bölüm 3'e özeldir (Winton Holmes'tan Beyaz Puma postu da alınır!).",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-03-tip",
        "titleTr": "Catfish Jacksons Notu",
        "detailTr": "Algie Davison (Catfish Jacksons) ev soygunu borç tahsilatıyla bağlantılıdır; evin içindeki Sigara Kartlarını da toplamayı unutma!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-04",
    "order": 29,
    "chapter": "ch3",
    "nameTr": "Amerikan Damıtması",
    "nameEn": "American Distillation",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Rhodes Şerif Ofisi",
    "prerequisites": [
      "ch3-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-american-distillation-1",
        "textTr": "Kampa dönüş yarışını kazan.",
        "textEn": "Win the race back to camp"
      },
      {
        "id": "gold-american-distillation-2",
        "textTr": "Görevi hiç hasar almadan tamamla.",
        "textEn": "Complete the mission without taking any damage"
      },
      {
        "id": "gold-american-distillation-3",
        "textTr": "10 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 10 headshots"
      },
      {
        "id": "gold-american-distillation-4",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-04-tip",
        "titleTr": "Dutch ile At Yarışı",
        "detailTr": "Görev sonundaki yarışta kestirmeyi kullanıp Dutch'ı geçerek altın madalyayı al!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-05",
    "order": 30,
    "chapter": "ch3",
    "nameTr": "Gerçek Aşkın Akışı I–II (Kaçırılabilir Opsiyonel!)",
    "nameEn": "The Course of True Love - II",
    "giver": "Beau Gray",
    "region": "lemoyne",
    "locationTr": "Caliga Hall",
    "prerequisites": [
      "ch2-19"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-course-of-true-love-ii-1",
        "textTr": "Kimseye görünmeden Penelope'ye ulaş.",
        "textEn": "Reach Penelope without getting spotted"
      },
      {
        "id": "gold-the-course-of-true-love-ii-2",
        "textTr": "3 dakika içinde tamamla.",
        "textEn": "Complete within 3 minutes"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch3-05-pre",
        "titleTr": "Bölüm 3 Kaçırılabilir Görev!",
        "detailTr": "Beau Gray ve Penelope Braithwaite hikaye dizisi Bölüm 3 sonunda kapanır — mutlaka tamamla!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-05-tip",
        "titleTr": "Braithwaites' Secret POI!",
        "detailTr": "Braithwaite Manor arazisindeyken güneybatıdaki kilitli tuvalet kulübesine uğrayıp KAÇIRILABİLİR 'Braithwaites' Secret' POI'sini mutlaka çizdir!",
        "severity": "tip",
        "linkedItemIds": [
          "poi-21-braithwaites-secret"
        ]
      }
    ]
  },
  {
    "id": "ch3-06",
    "order": 31,
    "chapter": "ch3",
    "nameTr": "Gerçek Aşkın Akışı III (Kaçırılabilir Opsiyonel!)",
    "nameEn": "The Course of True Love - III",
    "giver": "Penelope Braithwaite",
    "region": "lemoyne",
    "locationTr": "Braithwaite Manor",
    "prerequisites": [
      "ch3-05"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-course-of-true-love-iii-1",
        "textTr": "4 dakika 15 saniye içinde tamamla.",
        "textEn": "Complete within 4 minutes 15 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-06-tip",
        "titleTr": "Hızlı İpucu",
        "detailTr": "Kadın hakları yürüyüşünü 4 dakika 15 saniye içinde tamamla.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-07",
    "order": 32,
    "chapter": "ch3",
    "nameTr": "Dürüst Bir Hata",
    "nameEn": "An Honest Mistake",
    "giver": "Uncle",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Cornwall Vagonu",
    "prerequisites": [
      "ch3-01",
      "ch3-04"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-an-honest-mistake-1",
        "textTr": "Uncle köşeye sıkıştığında onu kurtar.",
        "textEn": "Save Uncle when he is overpowered"
      },
      {
        "id": "gold-an-honest-mistake-2",
        "textTr": "20 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 20 headshots"
      },
      {
        "id": "gold-an-honest-mistake-3",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      },
      {
        "id": "gold-an-honest-mistake-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch3-07-hat",
        "titleTr": "NEWSBOY CAP FIRSATI!",
        "detailTr": "Ahırdaki çatışmada düşmanlardan kaçırılabilir 'Newsboy Cap' düşebilir — kontrol et!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-newsboy-cap"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch3-07-tip",
        "titleTr": "Altın Madalya",
        "detailTr": "Ahırdan 1 dakikadan kısa sürede kaç ve 20 kafadan vuruş yap.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-08",
    "order": 33,
    "chapter": "ch3",
    "nameTr": "Giderken Bağışlamayı Vaaz Etmek",
    "nameEn": "Preaching Forgiveness as He Went",
    "giver": "Lenny",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Shady Belle",
    "prerequisites": [
      "ch3-04"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-preaching-forgiveness-as-he-went-1",
        "textTr": "Uzun dürbünlü tüfekle 10 Lemoyne Raiders üyesi öldür.",
        "textEn": "Kill 10 Lemoyne Raiders with a long scoped rifle"
      },
      {
        "id": "gold-preaching-forgiveness-as-he-went-2",
        "textTr": "Görevi 11 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 11 minutes and 30 seconds"
      },
      {
        "id": "gold-preaching-forgiveness-as-he-went-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-preaching-forgiveness-as-he-went-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-08-tip",
        "titleTr": "Bolt-Action Rifle Verilir",
        "detailTr": "Eğer Bölüm 2'de erken almadıysan, Bolt-Action Rifle bu görevde otomatik açılır!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-09",
    "order": 34,
    "chapter": "ch3",
    "nameTr": "Sodom? Gomorra'ya Dönüş (Valentine Banka Soygunu!)",
    "nameEn": "Sodom? Back to Gomorrah",
    "giver": "Bill",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Valentine Bankası",
    "prerequisites": [
      "ch3-07",
      "ch3-08"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-sodom-back-to-gomorrah-1",
        "textTr": "Bankadaki tüm kasaları yağmala.",
        "textEn": "Loot all the safes"
      },
      {
        "id": "gold-sodom-back-to-gomorrah-2",
        "textTr": "Atlı kaçış sırasında 5 atlı kanun adamını kafadan vur.",
        "textEn": "Headshot 5 mounted Lawmen during the horseback escape"
      },
      {
        "id": "gold-sodom-back-to-gomorrah-3",
        "textTr": "Downes Çiftliği'ne 1 dakika 55 saniye içinde ulaş.",
        "textEn": "Get to Downes Ranch within 1 minute 55 seconds"
      },
      {
        "id": "gold-sodom-back-to-gomorrah-4",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-sodom-back-to-gomorrah-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-09-tip",
        "titleTr": "Büyük Nakit ($2.500+)!",
        "detailTr": "Bu görevden sonra nakit sıkıntın biter — tüm Kamp Defteri yükseltmelerini ve silahlarını tamamlayabilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-10",
    "order": 35,
    "chapter": "ch3",
    "nameTr": "Reklamcılık, Yeni Amerikan Sanatı I–II",
    "nameEn": "Advertising, the New American Art - II",
    "giver": "Hosea",
    "region": "lemoyne",
    "locationTr": "Braithwaite Manor -> Rhodes Barı",
    "prerequisites": [
      "ch2-19"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-advertising-the-new-american-art-ii-1",
        "textTr": "Barda 5 Lemoyne Raiders üyesini kafadan vur.",
        "textEn": "Headshot 5 Lemoyne Raiders in the saloon"
      },
      {
        "id": "gold-advertising-the-new-american-art-ii-2",
        "textTr": "En az %90 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 90% accuracy"
      },
      {
        "id": "gold-advertising-the-new-american-art-ii-3",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-10-tip",
        "titleTr": "Hızlı İpucu",
        "detailTr": "Rhodes barında kaçak içki dağıtırken çıkan çatışmada 5 kafadan vuruş yap.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-11",
    "order": 36,
    "chapter": "ch3",
    "nameTr": "Spor İçin Sihirbazlar (KRİTİK KAÇIRILABİLİR SİLAH & BELGE!)",
    "nameEn": "Magicians for Sport",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Braithwaite Ormanı",
    "prerequisites": [
      "ch3-10"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-magicians-for-sport-1",
        "textTr": "Trelawny'nin karavanındaki tüm ipuçlarını incele.",
        "textEn": "Inspect all the clues in Trelawny’s Caravan"
      },
      {
        "id": "gold-magicians-for-sport-2",
        "textTr": "İz sürerken Trelawny'nin izinden en fazla 30 fit (9 m) mesafede kal.",
        "textEn": "While tracking, stay within 30 feet of the Trelawny’s trail"
      },
      {
        "id": "gold-magicians-for-sport-3",
        "textTr": "Mısır tarlasındaki 2 ödül avcısını 1 dakika içinde öldür.",
        "textEn": "Kill 2 Bounty Hunters in the cornfields within 1 minute"
      },
      {
        "id": "gold-magicians-for-sport-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch3-11-rifle",
        "titleTr": "🟠 RARE ROLLING BLOCK RIFLE — TEK ŞANS!",
        "detailTr": "Ahırın üst katından sana ateş eden keskin nişancı ödül avcısını öldürdükten sonra YUKARI ÇIKIP YERDEN 'Rare Rolling Block Rifle' silahını MUTLAKA AL! Bu oyundaki TEK fırsattır!",
        "severity": "missable",
        "linkedItemIds": [
          "weapon-rare-rolling-block-rifle"
        ]
      },
      {
        "id": "w-ch3-11-doc",
        "titleTr": "🟠 MINE SHARE BELGESİ!",
        "detailTr": "Ahır / kulübe alanında 'Mine Share' belgesini mutlaka yağmala!",
        "severity": "missable",
        "linkedItemIds": [
          "doc-25-mine-share"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch3-11-tip",
        "titleTr": "Trelawny'yi İz Sür",
        "detailTr": "Görev bitmeden önce ahırın üst katına tırmanmayı kesinlikle unutma!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-12",
    "order": 37,
    "chapter": "ch3",
    "nameTr": "Akşam Yemeği İçin At Eti (At Kaçakçısı Açılır!)",
    "nameEn": "Horse Flesh for Dinner",
    "giver": "John / Javier",
    "region": "lemoyne",
    "locationTr": "Caliga Hall -> Braithwaite Ahırı",
    "prerequisites": [
      "ch3-11"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-horse-flesh-for-dinner-1",
        "textTr": "Sana atları gösteren ahır görevlisini öldür.",
        "textEn": "Kill the stable hand showing you the horses"
      },
      {
        "id": "gold-horse-flesh-for-dinner-2",
        "textTr": "Aygırı 10 saniye içinde yakala.",
        "textEn": "Catch the stallion within 10 seconds"
      },
      {
        "id": "gold-horse-flesh-for-dinner-3",
        "textTr": "5 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 5 headshots"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-12-tip",
        "titleTr": "Bandit 6 + Erken Dark Bay Turkoman!",
        "detailTr": "Bu görev At Kaçakçısını (Horse Fence) açar (Bandit 6 için şart!). Ayrıca ahırdaki Koyu Doru Türkmen Atını (Dark Bay Turkoman) besleyip Seviye 1 bağ kurarsan görev sonrası ücretsiz sahip olabilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-13",
    "order": 38,
    "chapter": "ch3",
    "nameTr": "Çok Aşağılık Yerlerdeki Dostlar",
    "nameEn": "Friends in Very Low Places",
    "giver": "Trelawny",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Rhodes Postanesi",
    "prerequisites": [
      "ch3-12"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-friends-in-very-low-places-1",
        "textTr": "Görevi kimseye fark edilmeden tamamla.",
        "textEn": "Complete the mission without being spotted"
      },
      {
        "id": "gold-friends-in-very-low-places-2",
        "textTr": "8 dakika 10 saniye içinde tamamla.",
        "textEn": "Complete within 8 minutes 10 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-13-tip",
        "titleTr": "Sessiz Soygun",
        "detailTr": "Altın madalya için hiç fark edilmeden posta arabasından sandığı çal.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-14",
    "order": 39,
    "chapter": "ch3",
    "nameTr": "Tütünün İnce Zevkleri",
    "nameEn": "The Fine Joys of Tobacco",
    "giver": "Hosea / Sean",
    "region": "lemoyne",
    "locationTr": "Caliga Hall",
    "prerequisites": [
      "ch3-10"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-fine-joys-of-tobacco-1",
        "textTr": "Sean'ın araba deposunda dikkatini dağıttığı Gray muhafızını sessizce öldür.",
        "textEn": "Silently kill the Gray Sean distracts in the wagon store"
      },
      {
        "id": "gold-the-fine-joys-of-tobacco-2",
        "textTr": "Tarlaları 2 dakika 20 saniye içinde alkolle ıslat.",
        "textEn": "Douse the fields within 2 minutes 20 seconds"
      },
      {
        "id": "gold-the-fine-joys-of-tobacco-3",
        "textTr": "Kaçış sırasında 5 Gray adamı öldür.",
        "textEn": "Kill 5 Grays during the escape"
      },
      {
        "id": "gold-the-fine-joys-of-tobacco-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-14-tip",
        "titleTr": "Ateş Şişesi (Fire Bottle) Açıldı",
        "detailTr": "Görevde Ateş Şişesi otomatik verilir; ahırdan atları sessizce serbest bırak.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-15",
    "order": 40,
    "chapter": "ch3",
    "nameTr": "Barışı Sağlayanlara Ne Mutlu (BILL PONR!)",
    "nameEn": "Blessed are the Peacemakers",
    "giver": "Micah / Dutch",
    "region": "lemoyne",
    "locationTr": "Clemens Point",
    "prerequisites": [
      "ch3-13",
      "ch3-14"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-blessed-are-the-peacemakers-1",
        "textTr": "Kendini kurtarıp 1 dakika içinde kendi yaranı dağla.",
        "textEn": "Free yourself and perform self-surgery within 1 minute"
      },
      {
        "id": "gold-blessed-are-the-peacemakers-2",
        "textTr": "O'Driscoll kampından kendi silahlarını geri al.",
        "textEn": "Recover your weapons from the O’Driscoll’s camp"
      },
      {
        "id": "gold-blessed-are-the-peacemakers-3",
        "textTr": "Seni döven ve vuran O'Driscoll çete üyelerini öldür.",
        "textEn": "Kill the O’Driscoll gang members that beat and shot you"
      },
      {
        "id": "gold-blessed-are-the-peacemakers-4",
        "textTr": "O'Driscoll kampından fark edilmeden kaç.",
        "textEn": "Escape the O’Driscoll’s camp without being spotted"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch3-15-ponr",
        "titleTr": "🔴 BILL & TILLY ARABA SOYGUNU SON ŞANS (PONR)!",
        "detailTr": "Bu göreve başlamadan önce Bill Williamson & Tilly Posta Arabası Soygunu (Coach Robbery) yoldaş etkinliğini MUTLAKA TAMAMLA — yoksa kalıcı olarak kapanır!",
        "severity": "critical",
        "linkedItemIds": [
          "comp-act-05-bill-williamson-and-tilly-co"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-15-tip",
        "titleTr": "Silahlarını Geri Al",
        "detailTr": "O'Driscoll kampından kaçarken kamp merkezindeki masadan kendi silahlarını almayı unutma!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-16",
    "order": 41,
    "chapter": "ch3",
    "nameTr": "Güzel Bir Kasabada Kısa Bir Yürüyüş (SEAN PONR!)",
    "nameEn": "A Short Walk in a Pretty Town",
    "giver": "Bill / Micah / Sean",
    "region": "lemoyne",
    "locationTr": "Rhodes",
    "prerequisites": [
      "ch3-15"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-short-walk-in-a-pretty-town-1",
        "textTr": "Bill'i kurtarırken Dead Eye ile 3 kanun adamı öldür.",
        "textEn": "Kill 3 Lawmen in Dead Eye while saving Bill"
      },
      {
        "id": "gold-a-short-walk-in-a-pretty-town-2",
        "textTr": "Görevi yalnızca tek elli tabancalarla (sidearms) tamamla.",
        "textEn": "Complete using only sidearms"
      },
      {
        "id": "gold-a-short-walk-in-a-pretty-town-3",
        "textTr": "4 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 4 minutes 30 seconds"
      },
      {
        "id": "gold-a-short-walk-in-a-pretty-town-4",
        "textTr": "20 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 20 headshots"
      },
      {
        "id": "gold-a-short-walk-in-a-pretty-town-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch3-16-ponr",
        "titleTr": "🔴 SEAN SON ŞANS (PONR)! Önce Sean Etkinliklerini Bitir!",
        "detailTr": "Bu görevi başlattığında Sean ile bir daha etkinlik yapamazsın! Önce: 1) Sean — Lonnie's Shack Ev Soygunu, 2) Sean & Mary-Beth — Posta Arabası Soygunu, 3) Sean — Kentucky Bourbon Kamp İsteği!",
        "severity": "critical",
        "linkedItemIds": [
          "comp-act-06-sean-macguire-home-robbery-l",
          "comp-act-07-sean-macguire-and-mary-beth-",
          "camp-req-06-sean-macguire-kentucky-bourbon"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-16-tip",
        "titleTr": "Rhodes Çatışması",
        "detailTr": "Altın madalya için sadece tabanca kullanarak 3 polis öldür ve 20 kafadan vuruş yap.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-17",
    "order": 42,
    "chapter": "ch3",
    "nameTr": "Kan Davaları, Eski ve Modern (BÖLÜM 3 PONR!)",
    "nameEn": "Blood Feuds, Ancient and Modern",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Braithwaite Manor",
    "prerequisites": [
      "ch3-16"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-blood-feuds-ancient-and-modern-1",
        "textTr": "kafadan vuruş Gareth and Gerald Braithwaite",
        "textEn": "Headshot Gareth and Gerald Braithwaite"
      },
      {
        "id": "gold-blood-feuds-ancient-and-modern-2",
        "textTr": "20 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 20 headshots"
      },
      {
        "id": "gold-blood-feuds-ancient-and-modern-3",
        "textTr": "En az %85 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 85% accuracy"
      },
      {
        "id": "gold-blood-feuds-ancient-and-modern-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch3-17-ponr",
        "titleTr": "🔴 BÖLÜM 3 SON ŞANS (PONR)! Clemens Point Kapanıyor!",
        "detailTr": "Önce şunları tamamla: 1) Money Lending IV, 2) Course of True Love I–III, 3) Kieran Balık Tutma (Efsanevi Bluegill!), Javier Balık, Micah Bıçak, Tilly Domino, 4) Hosea (2x Ginseng), Kieran (2x Burdock), Molly (Pocket Mirror), Tilly (Necklace) Kamp İstekleri!",
        "severity": "critical",
        "linkedItemIds": [
          "comp-act-08-javier-escuella-fishing",
          "comp-act-09-kieran-duffy-fishing-legenda",
          "comp-act-10-micah-bell-five-finger-fille",
          "comp-act-11-tilly-jackson-dominoes",
          "camp-req-16-hosea-matthews-2x-american-ginseng",
          "camp-req-17-kieran-duffy-2x-burdock-root",
          "camp-req-18-molly-oshea-pocket-mirror",
          "camp-req-19-tilly-jackson-necklace",
          "ch3-03",
          "ch3-05",
          "ch3-06"
        ]
      }
    ],
    "duringWarnings": [
      {
        "id": "w-ch3-17-loot",
        "titleTr": "🟠 BRAITHWAITE KONAĞI: MEKTUP & ALTIN KALKAN!",
        "detailTr": "Konağın üst katında Catherine Braithwaite'in odasına girmeden önce / girerken 'Letter to Angelo Bronte' belgesini ve şömine üstündeki 'Gold Shield' değerli eşyasını MUTLAKA AL! (Görev sonrası küllerde Catherine'in broşu da var!)",
        "severity": "missable",
        "linkedItemIds": [
          "doc-26-letter-to-angelo-bronte"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch3-17-tip",
        "titleTr": "Efsanevi Sahne",
        "detailTr": "Braithwaite baskını sonrası yanan konağa geri dönüp Catherine'in cesedinden Altın Broşu alabilirsin.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch3-18",
    "order": 43,
    "chapter": "ch3",
    "nameTr": "Shady Belle Savaşı (Bölüm 3 Finali)",
    "nameEn": "The Battle of Shady Belle",
    "giver": "Dutch / John",
    "region": "lemoyne",
    "locationTr": "Clemens Point -> Shady Belle",
    "prerequisites": [
      "ch3-17"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-battle-of-shady-belle-1",
        "textTr": "Shady Belle'deki tüm Lemoyne Raiders üyelerini öldür.",
        "textEn": "Kill all the Lemoyne Raiders in Shady Belle"
      },
      {
        "id": "gold-the-battle-of-shady-belle-2",
        "textTr": "Shady Belle'den iki cesedi 1 dakika 40 saniye içinde temizle.",
        "textEn": "Clear two bodies from Shady Belle within 1 minute 40 seconds"
      },
      {
        "id": "gold-the-battle-of-shady-belle-3",
        "textTr": "11 dakika içinde tamamla.",
        "textEn": "Complete within 11 minutes"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch3-18-tip",
        "titleTr": "Bölüm 4 & M1899 Tabanca Açıldı!",
        "detailTr": "Bu görev sonrası Saint Denis Silahçısında M1899 Tabanca ($350) açılır! Ayrıca Shady Belle'de Micah'ın çadırında 'Letter to Micah from Amos' belgesini al!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-01",
    "order": 44,
    "chapter": "ch4",
    "nameTr": "Medeniyetin Zevkleri",
    "nameEn": "The Joys of Civilization",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ch3-18"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-joys-of-civilization-1",
        "textTr": "Sokak çocuğunu pazara ulaşmadan yakala.",
        "textEn": "Catch the street urchin before he reaches the market"
      },
      {
        "id": "gold-the-joys-of-civilization-2",
        "textTr": "5 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 5 minutes 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-01-tip",
        "titleTr": "Yarı Otomatik Tabanca & Saint Denis",
        "detailTr": "Bu görev sonrası Semi-Automatic Pistol ve Saint Denis yabancı görevleri (Charles Châtenay, Marko Dragic, Andrew Bell III) açılmaya başlar.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-02",
    "order": 45,
    "chapter": "ch4",
    "nameTr": "Angelo Bronte, Bir Onur Adamı",
    "nameEn": "Angelo Bronte, a Man of Honor",
    "giver": "Dutch / John",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ch4-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-angelo-bronte-a-man-of-honor-1",
        "textTr": "Mezarlıktaki köpek ve sarhoş adamla karşılaş.",
        "textEn": "Encounter the dog and the drunk"
      },
      {
        "id": "gold-angelo-bronte-a-man-of-honor-2",
        "textTr": "Polise fark edilme.",
        "textEn": "Don’t get spotted by the law"
      },
      {
        "id": "gold-angelo-bronte-a-man-of-honor-3",
        "textTr": "10 dakika 40 saniye içinde tamamla.",
        "textEn": "Complete within 10 minutes 40 seconds"
      },
      {
        "id": "gold-angelo-bronte-a-man-of-honor-4",
        "textTr": "4 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 4 headshots"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-02-tip",
        "titleTr": "Mezarlık Çatışması",
        "detailTr": "Altın madalya için mezarlık köpeğini sev, sarhoşla karşılaş ve 10 dakika 40 saniye içinde bitir.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-03",
    "order": 46,
    "chapter": "ch4",
    "nameTr": "Tefecilik ve Diğer Günahlar V (Altın Madalyasız — Opsiyonel)",
    "nameEn": "Money Lending and Other Sins - V",
    "giver": "Leopold Strauss",
    "region": "lemoyne",
    "locationTr": "Shady Belle",
    "prerequisites": [
      "ch4-02"
    ],
    "hasGoldMedal": false,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [],
    "beforeWarnings": [
      {
        "id": "w-ch4-03-pre",
        "titleTr": "Bölüm 4 Kaçırılabilir Borç Görevi!",
        "detailTr": "Algie Davison (Catfish Jacksons) borç tahsilatını Bölüm 4 bitmeden tamamla!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch4-04",
    "order": 47,
    "chapter": "ch4",
    "nameTr": "Bir Kardeşe Yardım Et (Kaçırılabilir Onur Görevi!)",
    "nameEn": "Help a Brother Out",
    "giver": "Brother Dorkins",
    "region": "lemoyne",
    "locationTr": "Saint Denis Pazarı",
    "prerequisites": [
      "ch4-02"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-help-a-brother-out-1",
        "textTr": "Dükkan sahibini tehdit etmeden esirleri bul.",
        "textEn": "Find the captives without threatening the store owner"
      },
      {
        "id": "gold-help-a-brother-out-2",
        "textTr": "2 dakika 45 saniye içinde tamamla.",
        "textEn": "Complete within 2 minutes 45 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch4-04-pre",
        "titleTr": "KAÇIRILABİLİR BÖLÜM 4 GÖREVİ!",
        "detailTr": "Banking, the Old American Art görevinden önce mutlaka yap — yoksa 'Brothers and Sisters, One and All' ve Bölüm 6'daki 'Of Men and Angels' da kaçırılır!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch4-05",
    "order": 48,
    "chapter": "ch4",
    "nameTr": "Kardeşler, Hep Birlikte (Kaçırılabilir Onur Görevi!)",
    "nameEn": "Brothers and Sisters, One and All",
    "giver": "Sister Calderón",
    "region": "lemoyne",
    "locationTr": "Saint Denis Kilisesi",
    "prerequisites": [
      "ch4-04"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-brothers-and-sisters-one-and-all-1",
        "textTr": "Çocuğu 19 saniye içinde bul.",
        "textEn": "Find the kid within 19 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch4-05-pre",
        "titleTr": "KAÇIRILABİLİR BÖLÜM 4 GÖREVİ!",
        "detailTr": "Banking öncesi mutlaka tamamla!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch4-06",
    "order": 49,
    "chapter": "ch4",
    "nameTr": "Babalık ve Diğer Hayaller I–II (Kaçırılabilir Onur Görevi!)",
    "nameEn": "Fatherhood and Other Dreams - II",
    "giver": "Mary Linton",
    "region": "lemoyne",
    "locationTr": "Saint Denis (Mektup)",
    "prerequisites": [
      "ch4-02"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-fatherhood-and-other-dreams-ii-1",
        "textTr": "Arabayı yakalayıp 1 dakika 45 saniye içinde tenha noktaya götür.",
        "textEn": "Catch the wagon and take it to the secluded spot within 1 minute 45 seconds"
      },
      {
        "id": "gold-fatherhood-and-other-dreams-ii-2",
        "textTr": "Mary'yi tiyatroya götür.",
        "textEn": "Take Mary to the theater"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch4-06-pre",
        "titleTr": "KAÇIRILABİLİR BÖLÜM 4 GÖREVİ!",
        "detailTr": "Mary'ye yardım etmeyi kabul et ve Banking öncesi tamamla!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch4-07",
    "order": 50,
    "chapter": "ch4",
    "nameTr": "Altın Kafes (The Gilded Cage)",
    "nameEn": "The Gilded Cage",
    "giver": "Hosea / Dutch",
    "region": "lemoyne",
    "locationTr": "Saint Denis Belediye Başkanı Konağı",
    "prerequisites": [
      "ch4-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-gilded-cage-1",
        "textTr": "Partide içki doldur, bir konuğun kıyafetine iltifat et, bir hediye kabul et ve bir hayat kurtar.",
        "textEn": "While at the party, pour some drinks, compliment a guest’s attire, accept a gift and save a life"
      },
      {
        "id": "gold-the-gilded-cage-2",
        "textTr": "Hizmetçiyi fark edilmeden takip et.",
        "textEn": "Follow the servant without being detected"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch4-07-docs",
        "titleTr": "🟠 2 KAÇIRILABİLİR BELGE (Belediye Başkanı Partisi)!",
        "detailTr": "Parti sırasında hizmetçiyi takip edip üst kata çıktığında ofis masasından 'Letter to Bronte from the Mayor' belgesini ve 'Theatre Ticket'ı MUTLAKA AL!",
        "severity": "missable",
        "linkedItemIds": [
          "doc-28-letter-to-bronte-from-the-ma",
          "doc-29-theatre-ticket"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch4-07-tip",
        "titleTr": "LeMat Revolver + Egzotikler + Belediye Başkanı Görevleri AÇILDI!",
        "detailTr": "Bu görev biter bitmez: 1) Saint Denis Silahçısından LeMat Revolver ($317) al, 2) Algernon Wasp Egzotiklerine başla, 3) Belediye Başkanı Lemieux mektubunu bekle!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-08",
    "order": 51,
    "chapter": "ch4",
    "nameTr": "Hayır, Hayır ve Üç Kere Hayır (ANTHONY FOREMAN UYARISI!)",
    "nameEn": "No, No and Thrice, No",
    "giver": "Susan Grimshaw",
    "region": "lemoyne",
    "locationTr": "Shady Belle -> Rhodes Yakını",
    "prerequisites": [
      "ch4-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-no-no-and-thrice-no-1",
        "textTr": "Kovalamaca sırasında iki Foreman adamını da bizzat kendin öldür.",
        "textEn": "Kill both of the Foreman boys yourself during the chase"
      },
      {
        "id": "gold-no-no-and-thrice-no-2",
        "textTr": "En az %90 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 90% accuracy"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch4-08-foreman",
        "titleTr": "🔴 ANTHONY FOREMAN'I ÖLDÜRME — SERBEST BIRAK!",
        "detailTr": "Görevin sonunda Anthony Foreman'ı yakaladığında KESİNLİKLE ÖLDÜRME, 'Spare' (Bağışla) seç! Öldürürsen Epilogue'daki 14 Ödül Avından biri olan 'Anthony Foreman Ödül Avı' KALICI OLARAK KAÇIRILIR!",
        "severity": "critical"
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch4-08-tip",
        "titleTr": "Leopard Appaloosa Fırsatı",
        "detailTr": "Anthony Foreman'ın bindiği Benekli Leopar Appaloosa atı bu görev sonunda serbest kalır — istersen eyerleyip alabilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-09",
    "order": 52,
    "chapter": "ch4",
    "nameTr": "Güzel Bir Sefahat Gecesi (Nehir Gemisi Soygunu)",
    "nameEn": "A Fine Night of Debauchery",
    "giver": "Trelawny",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ch4-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-fine-night-of-debauchery-1",
        "textTr": "Strauss'un yardımı olmadan Poker oyununu kazan.",
        "textEn": "Win the game of Poker without Strauss’s help"
      },
      {
        "id": "gold-a-fine-night-of-debauchery-2",
        "textTr": "Kimliğin açığa çıktıktan sonra 35 saniyeden kısa sürede gemiden kaç.",
        "textEn": "After your cover is blown, escape the boat in under 35 seconds"
      },
      {
        "id": "gold-a-fine-night-of-debauchery-3",
        "textTr": "5 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 5 headshots"
      },
      {
        "id": "gold-a-fine-night-of-debauchery-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-09-tip",
        "titleTr": "Silahşorlar Finali & High Roller Revolver Açıldı!",
        "detailTr": "Bu görev sonrası: 1) Valentine barına dönüp 'The Noblest of Men, and a Woman' finalini (Calloway's Revolver!) bitir, 2) Fence'den High Roller Revolver al! Ayrıca poker kısmı Gambler 10 için harikadır!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-10",
    "order": 53,
    "chapter": "ch4",
    "nameTr": "Yüksek ve Düşük Finans (Special/Ultimate Ed. Opsiyonel)",
    "nameEn": "High and Low Finance (Rhodes Bank Robbery)",
    "giver": "Charles Smith",
    "region": "lemoyne",
    "locationTr": "Shady Belle -> Rhodes Bankası",
    "prerequisites": [
      "ch4-02"
    ],
    "hasGoldMedal": false,
    "isOptional": true,
    "isSpecialEdition": true,
    "goldObjectives": [],
    "beforeWarnings": [
      {
        "id": "w-ch4-10-pre",
        "titleTr": "Special/Ultimate Edition İçeriği",
        "detailTr": "Yalnızca Special veya Ultimate Edition sahiplerine açıktır; Banking öncesi yapılmalıdır.",
        "severity": "tip"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch4-11",
    "order": 54,
    "chapter": "ch4",
    "nameTr": "Amerikan Babaları I–II",
    "nameEn": "American Fathers - II",
    "giver": "Evelyn Miller / Rains Fall",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ch4-07"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-american-fathers-ii-1",
        "textTr": "Vagonun içine saklanarak fabrikaya sız.",
        "textEn": "Infiltrate the factory by hiding in the wagon"
      },
      {
        "id": "gold-american-fathers-ii-2",
        "textTr": "Danbury'nin ofisine fark edilmeden ulaş.",
        "textEn": "Reach Danbury’s office without being detected"
      },
      {
        "id": "gold-american-fathers-ii-3",
        "textTr": "Kaçış sırasında atlı takipçilerin tamamını öldür.",
        "textEn": "Kill all the horseback pursuers during the escape"
      },
      {
        "id": "gold-american-fathers-ii-4",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-11-tip",
        "titleTr": "Gizli Giriş",
        "detailTr": "Cornwall petrol rafinerisinde kimseyi öldürmeden ofise sızarak altın madalyayı al.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-12",
    "order": 55,
    "chapter": "ch4",
    "nameTr": "Atlılar, Kıyametler",
    "nameEn": "Horsemen, Apocalypses",
    "giver": "Sadie Adler",
    "region": "lemoyne",
    "locationTr": "Shady Belle",
    "prerequisites": [
      "ch4-07",
      "ch4-08"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-horsemen-apocalypses-1",
        "textTr": "Teknedeki O'Driscoll'ları karaya inmeden vur.",
        "textEn": "Shoot the O’Driscoll’s in the boat before they disembark"
      },
      {
        "id": "gold-horsemen-apocalypses-2",
        "textTr": "Görevi yalnızca tek elli tabancalarla (sidearms) tamamla.",
        "textEn": "Complete using only sidearms"
      },
      {
        "id": "gold-horsemen-apocalypses-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-horsemen-apocalypses-4",
        "textTr": "15 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 15 headshots"
      },
      {
        "id": "gold-horsemen-apocalypses-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-12-tip",
        "titleTr": "Shady Belle Baskını",
        "detailTr": "O'Driscoll saldırısında 15 kafadan vuruş yap ve en az %70 isabet koru.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-13",
    "order": 56,
    "chapter": "ch4",
    "nameTr": "Şehir Zevkleri (Tramvay Soygunu)",
    "nameEn": "Urban Pleasures",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ch4-12"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-urban-pleasures-1",
        "textTr": "Tramvay istasyonundaki tüm müşterileri soy.",
        "textEn": "Rob all the customers in the trolley station"
      },
      {
        "id": "gold-urban-pleasures-2",
        "textTr": "Tramvay üzerindeyken 10 polis öldür.",
        "textEn": "Kill 10 lawmen while on the trolley"
      },
      {
        "id": "gold-urban-pleasures-3",
        "textTr": "Hiçbir polisin arabanın arkasına atlamasına izin verme.",
        "textEn": "Prevent any lawmen jumping on the back of the wagon"
      },
      {
        "id": "gold-urban-pleasures-4",
        "textTr": "Lenny'nin fırlattığı dinamiti havada vur.",
        "textEn": "Shoot the dynamite Lenny throws"
      },
      {
        "id": "gold-urban-pleasures-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-13-tip",
        "titleTr": "Dinamit İpucu",
        "detailTr": "Kaçış sırasında takip eden at arabasını dinamitle patlatmak altın madalya hedefidir.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-14",
    "order": 57,
    "chapter": "ch4",
    "nameTr": "Kırsal Uğraşlar (Dev Timsah!)",
    "nameEn": "Country Pursuits",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Lagras",
    "prerequisites": [
      "ch4-13"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-country-pursuits-1",
        "textTr": "Jules'u 1 dakika 40 saniye içinde tekneye geri götür.",
        "textEn": "Return Jules to the skiff within 1 minute 40 seconds"
      },
      {
        "id": "gold-country-pursuits-2",
        "textTr": "Efsanevi Boğa Timsahı (Bullgator) 5 kez vur.",
        "textEn": "Shoot the Bullgator 5 times"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-14-tip",
        "titleTr": "Timsah Görevi",
        "detailTr": "Bu görev Efsanevi Boğa Timsahının hikayesini başlatır (Bölüm 6 başlangıcında avlanabilir olacak).",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-15",
    "order": 58,
    "chapter": "ch4",
    "nameTr": "İntikam Soğuk Yenen Bir Yemektir",
    "nameEn": "Revenge is a Dish Best Eaten",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Lagras -> Bronte Konağı",
    "prerequisites": [
      "ch4-14"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-revenge-is-a-dish-best-eaten-1",
        "textTr": "Search every room in Bronte's mansion",
        "textEn": "Search every room in Bronte’s mansion"
      },
      {
        "id": "gold-revenge-is-a-dish-best-eaten-2",
        "textTr": "Bronte'yi 1 dakika 30 saniye içinde tekneye taşı.",
        "textEn": "Carry Bronte to the skiff within 1 minute 30 seconds"
      },
      {
        "id": "gold-revenge-is-a-dish-best-eaten-3",
        "textTr": "20 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 20 headshots"
      },
      {
        "id": "gold-revenge-is-a-dish-best-eaten-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch4-15-docs",
        "titleTr": "🟠 2 KAÇIRILABİLİR BELGE (Bronte Konağı)!",
        "detailTr": "Angelo Bronte'nin konağında mutlaka 'List of Accounts' ve 'Telegram to Police Chief Lambert' belgelerini al! Ayrıca Bronte'den Mauser Pistol erken düşer!",
        "severity": "missable",
        "linkedItemIds": [
          "doc-30-list-of-accounts",
          "doc-31-telegram-to-police-chief-lam"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch4-15-tip",
        "titleTr": "SON HAZIRLIK!",
        "detailTr": "Bir sonraki görev 'Banking, the Old American Art' BÜYÜK KAMP PONR'udur — tüm kamp yükseltmelerini ve Shady Belle etkinliklerini şimdi bitir!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch4-16",
    "order": 59,
    "chapter": "ch4",
    "nameTr": "Bankacılık, Eski Amerikan Sanatı (BÜYÜK KAMP PONR!)",
    "nameEn": "Banking, the Old American Art",
    "giver": "Dutch",
    "region": "lemoyne",
    "locationTr": "Shady Belle -> Saint Denis Bankası",
    "prerequisites": [
      "ch4-15"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-banking-the-old-american-art-1",
        "textTr": "Kasayı hiç hata yapmadan aç.",
        "textEn": "Crack the safe without making any mistakes"
      },
      {
        "id": "gold-banking-the-old-american-art-2",
        "textTr": "Görevi yalnızca tek elli tabancalarla (sidearms) tamamla.",
        "textEn": "Complete using only sidearms"
      },
      {
        "id": "gold-banking-the-old-american-art-3",
        "textTr": "25 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 25 headshots"
      },
      {
        "id": "gold-banking-the-old-american-art-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch4-16-ponr1",
        "titleTr": "🔴 BÜYÜK KAMP PONR! Kamp Defteri & Pearson Kozmetikleri KAPANIR!",
        "detailTr": "Bu görevi başlattığın anda Kamp Defteri, 17 Pearson Kamp Kozmetiği, $250 Bağış başarımı, tüm Bölüm 2–4 Kamp İstekleri (Bill, Charles x2, Dutch, Hosea, Lenny, Pearson Pusula, Susan, Sadie), 'Letter to Micah from Amos' ve tüm Bölüm 4 Yoldaş Aktiviteleri (Lenny, Micah, Pearson, Uncle) KALICI OLARAK KAPANIR!",
        "severity": "critical",
        "linkedItemIds": [
          "doc-27-letter-to-micah-from-amos",
          "comp-act-12-lenny-summers-coach-robbery",
          "comp-act-13-micah-bell-coach-robbery",
          "comp-act-14-simon-pearson-crayfish-hunti",
          "comp-act-15-uncle-cattle-rustling",
          "camp-req-20-sadie-adler-harmonica",
          "ledger-camp-ledger-full-donation-250-trophy"
        ]
      },
      {
        "id": "w-ch4-16-ponr2",
        "titleTr": "🔴 BÖLÜM 4 OPSİYONEL GÖREVLER KONTROLÜ!",
        "detailTr": "Money Lending V, Help a Brother Out, Brothers and Sisters One and All, Fatherhood and Other Dreams I–II görevlerini bitirmeden BAŞLAMA!",
        "severity": "critical",
        "linkedItemIds": [
          "ch4-03",
          "ch4-04",
          "ch4-05",
          "ch4-06"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch4-16-tip",
        "titleTr": "Bölüm 5 Guarma'ya Gidiş!",
        "detailTr": "Bu görev doğrudan Bölüm 5 Guarma adasına bağlanır — Guarma'daki 8 kaçırılabilir hayvana ve Sun Hat'e hazır ol!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch5-01",
    "order": 60,
    "chapter": "ch5",
    "nameTr": "Yeni Dünyaya Hoş Geldiniz",
    "nameEn": "Welcome to the New World",
    "giver": "Otomatik",
    "region": "guarma",
    "locationTr": "Guarma Adası",
    "prerequisites": [
      "ch4-16"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-welcome-to-the-new-world-1",
        "textTr": "Zincirli mahkumlarla yürürken geride kalma.",
        "textEn": "Do not fall behind while walking with the chain gang"
      },
      {
        "id": "gold-welcome-to-the-new-world-2",
        "textTr": "10 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 10 headshots"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch5-01-tip",
        "titleTr": "Guarma'ya Varış",
        "detailTr": "Bu ilk görevde serbest gezemezsin; hemen sonraki görevden itibaren kamp dışına çıkıp 8 Guarma hayvanını toplayacaksın!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch5-02",
    "order": 61,
    "chapter": "ch5",
    "nameTr": "Nazik ve Hayırsever Bir Despot",
    "nameEn": "A Kind and Benevolent Despot",
    "giver": "Dutch",
    "region": "guarma",
    "locationTr": "Guarma — Aguasdulces",
    "prerequisites": [
      "ch5-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-kind-and-benevolent-despot-1",
        "textTr": "Javier'i 2 dakikadan kısa sürede güvenli yere ulaştır.",
        "textEn": "Get Javier to safety in under 2 minutes"
      },
      {
        "id": "gold-a-kind-and-benevolent-despot-2",
        "textTr": "10 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 10 headshots"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch5-02-hat",
        "titleTr": "🟠 SUN HAT (Güneş Şapkası — GUARMA'YA ÖZEL!)",
        "detailTr": "Guarma askerlerinden parlayan 'Sun Hat' şapkasını mutlaka yerden alıp tak ki gardıroba kalıcı kaydedilsin!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-sun-hat"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch5-02-tip",
        "titleTr": "Serbest Av Zamanı Başlıyor!",
        "detailTr": "Bu görevden sonra 'Hell Hath No Fury'ye kadar adada rahatça gezip 3 Makav Papağanı, 3 Boa Yılanı, Fer-de-Lance ve Kızıl Ayaklı Sümsük Kuşunu (Red-Footed Booby) avla!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch5-03",
    "order": 62,
    "chapter": "ch5",
    "nameTr": "Vahşet Serbest Kaldı",
    "nameEn": "Savagery Unleashed",
    "giver": "Hercule",
    "region": "guarma",
    "locationTr": "Guarma",
    "prerequisites": [
      "ch5-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-savagery-unleashed-1",
        "textTr": "Tüm işçileri 4 saniye içinde serbest bırak.",
        "textEn": "Release all the workers within 4 seconds"
      },
      {
        "id": "gold-savagery-unleashed-2",
        "textTr": "Görevi 5 dakika 40 saniye içinde tamamla.",
        "textEn": "Compete within 5 minutes 40 seconds"
      },
      {
        "id": "gold-savagery-unleashed-3",
        "textTr": "8 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 8 headshots"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch5-03-hat",
        "titleTr": "SUN HAT KONTROLÜ!",
        "detailTr": "Henüz almadıysan bu çatışmada Guarma askerlerinden 'Sun Hat' şapkasını mutlaka al!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-sun-hat"
        ]
      }
    ],
    "tipWarnings": []
  },
  {
    "id": "ch5-04",
    "order": 63,
    "chapter": "ch5",
    "nameTr": "Cehennemin Öfkesi",
    "nameEn": "Hell Hath No Fury",
    "giver": "Hercule / Dutch",
    "region": "guarma",
    "locationTr": "Guarma Kalesi",
    "prerequisites": [
      "ch5-03"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-hell-hath-no-fury-1",
        "textTr": "4 teknenin kıyıya ulaşmasını engelle.",
        "textEn": "Prevent 4 boats from reaching the shore"
      },
      {
        "id": "gold-hell-hath-no-fury-2",
        "textTr": "Tek bir atış bile ıskalamadan savaş gemisini batır.",
        "textEn": "Destroy the Naval ship without missing a shot"
      },
      {
        "id": "gold-hell-hath-no-fury-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch5-04-ponr",
        "titleTr": "🔴 GUARMA HAYVANLARI İÇİN SON SERBEST ZAMAN!",
        "detailTr": "Bu görevi bitirince doğrudan 'Paradise Mercifully Departed' açılır! Önce TÜM 8 Guarma Hayvanını (3 Makav: Blue & Yellow, Great Green, Scarlet; 3 Boa: Red, Rainbow, Sunglow; Fer-de-Lance; Red-Footed Booby) İncele/Öldür/Yüz ve Sun Hat'i al!",
        "severity": "critical",
        "linkedItemIds": [
          "animal-124-red-footed-booby",
          "animal-093-blue-and-yellow-macaw",
          "animal-094-great-green-macaw",
          "animal-095-scarlet-macaw",
          "animal-132-red-boa-snake",
          "animal-133-rainbow-boa-snake",
          "animal-134-sunglow-boa-snake",
          "animal-136-fer-de-lance-snake",
          "hat-stolen-sun-hat"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch5-05",
    "order": 64,
    "chapter": "ch5",
    "nameTr": "Cennetten Merhametle Ayrılış (GUARMA NİHAİ PONR!)",
    "nameEn": "Paradise Mercifully Departed",
    "giver": "Dutch",
    "region": "guarma",
    "locationTr": "Guarma Limanı -> Ana Kara",
    "prerequisites": [
      "ch5-04"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-paradise-mercifully-departed-1",
        "textTr": "İlk 2 nöbetçiyi fark edilmeden öldür.",
        "textEn": "Kill the first 2 sentries without being spotted"
      },
      {
        "id": "gold-paradise-mercifully-departed-2",
        "textTr": "Kaptana 1 dakika 45 saniye içinde tekneye kadar eşlik et.",
        "textEn": "Escort the captain to the boat within 1 minute 45 seconds"
      },
      {
        "id": "gold-paradise-mercifully-departed-3",
        "textTr": "6 dakika 45 saniye içinde tamamla.",
        "textEn": "Complete within 6 minutes 45 seconds"
      },
      {
        "id": "gold-paradise-mercifully-departed-4",
        "textTr": "25 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 25 headshots"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch5-05-ponr",
        "titleTr": "🔴 GUARMA NİHAİ DÖNÜŞÜ OLMAYAN NOKTA!",
        "detailTr": "Bu görevi tamamladığında Guarma'ya bir daha ASLA dönemezsin! 8 Guarma Hayvanı + Sun Hat TAMAMLANDI MI?!",
        "severity": "critical",
        "linkedItemIds": [
          "animal-124-red-footed-booby",
          "animal-093-blue-and-yellow-macaw",
          "animal-094-great-green-macaw",
          "animal-095-scarlet-macaw",
          "animal-132-red-boa-snake",
          "animal-133-rainbow-boa-snake",
          "animal-134-sunglow-boa-snake",
          "animal-136-fer-de-lance-snake",
          "hat-stolen-sun-hat"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch5-06",
    "order": 65,
    "chapter": "ch5",
    "nameTr": "Sevgili Tacitus Amca",
    "nameEn": "Dear Uncle Tacitus",
    "giver": "Otomatik",
    "region": "lemoyne",
    "locationTr": "Van Horn -> Shady Belle -> Lakay",
    "prerequisites": [
      "ch5-05"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-dear-uncle-tacitus-1",
        "textTr": "Shady Belle'den Pinkerton'lara fark edilmeden ayrıl.",
        "textEn": "Leave Shady Belle without being detected by the Pinkertons"
      },
      {
        "id": "gold-dear-uncle-tacitus-2",
        "textTr": "8 dakika içinde tamamla.",
        "textEn": "Complete within 8 minutes"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch5-06-tip",
        "titleTr": "Ana Karaya Dönüş",
        "detailTr": "Shady Belle'de Pinkerton'lara yakalanmadan mektubu al ve Lakay'a ulaş.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch5-07",
    "order": 66,
    "chapter": "ch5",
    "nameTr": "Geçici Neşe",
    "nameEn": "Fleeting Joy",
    "giver": "Otomatik",
    "region": "lemoyne",
    "locationTr": "Lakay",
    "prerequisites": [
      "ch5-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-fleeting-joy-1",
        "textTr": "Dead Eye pususu sırasında 2 Pinkerton öldür.",
        "textEn": "Kill 2 Pinkertons during the Dead Eye ambush"
      },
      {
        "id": "gold-fleeting-joy-2",
        "textTr": "Gatling makineli tüfeğiyle 5 kafadan vuruş yap.",
        "textEn": "Get 5 headshots with the Gatling Gun"
      },
      {
        "id": "gold-fleeting-joy-3",
        "textTr": "Gatling makineli tüfeğiyle en az %70 isabet oranı yakala.",
        "textEn": "Get at least 70% accuracy with the Gatling Gun"
      },
      {
        "id": "gold-fleeting-joy-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch5-07-tip",
        "titleTr": "Gatling Savunması",
        "detailTr": "Altın madalya için 2 Pinkerton'u Dead Eye ile hızlıca indir ve Gatling silahıyla %70 isabet tuttur.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch5-08",
    "order": 67,
    "chapter": "ch5",
    "nameTr": "Yol Ayrımı",
    "nameEn": "A Fork in the Road",
    "giver": "Sadie",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ch5-07"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-fork-in-the-road-1",
        "textTr": "3 dakika 5 saniye içinde tamamla.",
        "textEn": "Complete within 3 minutes 5 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch5-08-tip",
        "titleTr": "Bölüm 6 Hazırlığı",
        "detailTr": "Saint Denis'teki doktor sahnesi sonrası Arthur'un yolculuğunun son perdesi başlıyor — Arthur'a özel tüm yabancı görevleri (Fundraiser, Mercies of Knowledge, Widow of Willard's Rest, Braithwaites' Secret) Bölüm 6 bitmeden bitir!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch5-09",
    "order": 68,
    "chapter": "ch5",
    "nameTr": "Burası Murfree Ülkesi (Bölüm 5 Finali)",
    "nameEn": "That's Murfee Country",
    "giver": "Dutch / Charles",
    "region": "new-hanover",
    "locationTr": "Lakay -> Beaver Hollow",
    "prerequisites": [
      "ch5-08"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-that-s-murfee-country-1",
        "textTr": "Meredith'i 2 dakika içinde annesine teslim et.",
        "textEn": "Deliver Meredith to her mother within 2 minutes"
      },
      {
        "id": "gold-that-s-murfee-country-2",
        "textTr": "15 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 15 headshots"
      },
      {
        "id": "gold-that-s-murfee-country-3",
        "textTr": "En az %85 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 85% accuracy"
      },
      {
        "id": "gold-that-s-murfee-country-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch5-09-tip",
        "titleTr": "Efsanevi Boğa Timsahı & Bölüm 6 Açıldı!",
        "detailTr": "Bu görev bittiği anda Bayou Nwa'da Efsanevi Boğa Timsahı (Legendary Bullgator) avlanabilir olur! Ayrıca Willard's Rest'te Charlotte Balfour yabancı görevi açılır.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-01",
    "order": 69,
    "chapter": "ch6",
    "nameTr": "İkarus ve Dostları",
    "nameEn": "Icarus and Friends",
    "giver": "Sadie Adler",
    "region": "lemoyne",
    "locationTr": "Saint Denis (Sıcak Hava Balonu)",
    "prerequisites": [
      "ch5-09"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-icarus-and-friends-1",
        "textTr": "Tüm yolculuk boyunca balonu doğru irtifada tut.",
        "textEn": "Keep the balloon at the correct altitude for the entire journey"
      },
      {
        "id": "gold-icarus-and-friends-2",
        "textTr": "Balondan 5 kafadan vuruş yap.",
        "textEn": "Get 5 headshots from the balloon"
      },
      {
        "id": "gold-icarus-and-friends-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-icarus-and-friends-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-01-tip",
        "titleTr": "Sisika Gözlemi",
        "detailTr": "Balonu doğru yükseklikte tut ve O'Driscoll'lardan 5 kafadan vuruş al.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-02",
    "order": 70,
    "chapter": "ch6",
    "nameTr": "Ziyaret Saatleri (Sisika Baskını)",
    "nameEn": "Visiting Hours",
    "giver": "Sadie Adler",
    "region": "lemoyne",
    "locationTr": "Copperhead Landing -> Sisika",
    "prerequisites": [
      "ch6-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-visiting-hours-1",
        "textTr": "Kuleden keskin nişancılık yaparken her iki hapishane gardiyanını da kafadan vur.",
        "textEn": "Get headshots on both Prison Guards when sniping from the tower"
      },
      {
        "id": "gold-visiting-hours-2",
        "textTr": "2 dakika 45 saniye içinde tekneye kaç.",
        "textEn": "Escape to the boat within 2 minutes 45 seconds"
      },
      {
        "id": "gold-visiting-hours-3",
        "textTr": "9 dakika içinde tamamla.",
        "textEn": "Complete within 9 minutes"
      },
      {
        "id": "gold-visiting-hours-4",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      },
      {
        "id": "gold-visiting-hours-5",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-02-tip",
        "titleTr": "Tekrarlı Pompalı (Repeating Shotgun)",
        "detailTr": "Bu görev sonrası silahçılarda Repeating Shotgun açılır. Ayrıca Sisika adasına daha sonra tekneyle dönüp Efsanevi Bullhead Catfish'i yakalayabilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-03",
    "order": 71,
    "chapter": "ch6",
    "nameTr": "Sadece Sosyal Bir Ziyaret",
    "nameEn": "Just a Social Call",
    "giver": "Micah / Dutch",
    "region": "new-hanover",
    "locationTr": "Annesburg",
    "prerequisites": [
      "ch6-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-just-a-social-call-1",
        "textTr": "kafadan vuruş 3 mounted düşman",
        "textEn": "Headshot 3 mounted enemies"
      },
      {
        "id": "gold-just-a-social-call-2",
        "textTr": "Cornwall'u öldürdükten sonra 2 dakika 45 saniye içinde atlara ulaş.",
        "textEn": "After killing Cornwall, reach the horses within 2 minutes 45 seconds"
      },
      {
        "id": "gold-just-a-social-call-3",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "w-ch6-03-hat",
        "titleTr": "NEWSBOY CAP SON GÖREV FIRSATI!",
        "detailTr": "Annesburg çatışmasında düşmanlardan 'Newsboy Cap' düşebilir — henüz almadıysan kontrol et!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-newsboy-cap"
        ]
      }
    ],
    "tipWarnings": []
  },
  {
    "id": "ch6-04",
    "order": 72,
    "chapter": "ch6",
    "nameTr": "Tefecilik ve Diğer Günahlar VI–VII (Altın Madalyasız — Opsiyonel)",
    "nameEn": "Money Lending and Other Sins - VI & VII",
    "giver": "Leopold Strauss",
    "region": "new-hanover",
    "locationTr": "Beaver Hollow",
    "prerequisites": [
      "ch6-03"
    ],
    "hasGoldMedal": false,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [],
    "beforeWarnings": [
      {
        "id": "w-ch6-04-pre",
        "titleTr": "KAÇIRILABİLİR BÖLÜM 6 BORÇ GÖREVLERİ!",
        "detailTr": "Arthur Londonderry ve J. John Weathers borçlarını bağışlayarak tamamla -> Strauss kamptan kovulur! 'Our Best Selves' öncesi tamamla!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-05",
    "order": 73,
    "chapter": "ch6",
    "nameTr": "İnsanlar ve Melekler Üzerine I–II (Altın Madalyasız — Opsiyonel)",
    "nameEn": "Of Men and Angels - I & II",
    "giver": "Sister Calderón",
    "region": "lemoyne",
    "locationTr": "Saint Denis Kilisesi",
    "prerequisites": [
      "ch4-05",
      "ch6-03"
    ],
    "hasGoldMedal": false,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [],
    "beforeWarnings": [
      {
        "id": "w-ch6-05-pre",
        "titleTr": "🔴 'The Fine Art of Conversation' ÖNCESİ YAP!",
        "detailTr": "Bu görev 'The Fine Art of Conversation' görevine başladığın anda KALICI OLARAK KAPANIR! Saint Denis'te Rahibe Calderón'a yiyecek/para bağışla!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-06",
    "order": 74,
    "chapter": "ch6",
    "nameTr": "Bağışlanma Arama I (Kaçırılabilir Onur Görevi!)",
    "nameEn": "Do Not Seek Absolution - I",
    "giver": "Edith Downes",
    "region": "new-hanover",
    "locationTr": "Annesburg (Yüksek Onur Seviye 4+ Gerekir!)",
    "prerequisites": [
      "ch6-03"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-do-not-seek-absolution-i-1",
        "textTr": "1 dakika 20 saniye içinde tamamla.",
        "textEn": "Complete within 1 minute 20 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch6-06-pre",
        "titleTr": "YÜKSEK ONUR (RANK 4+) GEREKLİ!",
        "detailTr": "Edith Downes'ı Annesburg'da görmek için Onur seviyen en az +4 olmalıdır! 'Our Best Selves' öncesi tamamla.",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-07",
    "order": 75,
    "chapter": "ch6",
    "nameTr": "Bağışlanma Arama II (Kaçırılabilir Onur Görevi!)",
    "nameEn": "Do Not Seek Absolution - II",
    "giver": "Edith Downes",
    "region": "new-hanover",
    "locationTr": "Annesburg Madeni",
    "prerequisites": [
      "ch6-06"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-do-not-seek-absolution-ii-1",
        "textTr": "Edith Downes'ı 1 dakika 10 saniye içinde bul.",
        "textEn": "Find Edith Downes within 1 minute 10 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-08",
    "order": 76,
    "chapter": "ch6",
    "nameTr": "Gerçek Aşkın Akışı IV–V (Kaçırılabilir Onur Görevi!)",
    "nameEn": "The Course of True Love - V",
    "giver": "Penelope Braithwaite",
    "region": "lemoyne",
    "locationTr": "Beaver Hollow Mektup -> Braithwaite Manor",
    "prerequisites": [
      "ch3-06",
      "ch6-03"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-course-of-true-love-v-1",
        "textTr": "Treni takip eden 5 Braithwaite adamını kafadan vur.",
        "textEn": "Headshot 5 of Braithwaites as they pursue the train"
      },
      {
        "id": "gold-the-course-of-true-love-v-2",
        "textTr": "7 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 7 minutes 30 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch6-08-pre",
        "titleTr": "Bölüm 6 Kaçırılabilir Görev!",
        "detailTr": "'Our Best Selves' öncesi tamamla — Beau ve Penelope'nin kaçışına yardım et!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-09",
    "order": 77,
    "chapter": "ch6",
    "nameTr": "Serbest Kalan Öfke",
    "nameEn": "A Rage Unleashed",
    "giver": "Reverend Swanson / Eagle Flies",
    "region": "new-hanover",
    "locationTr": "Beaver Hollow -> Ordu Gemisi",
    "prerequisites": [
      "ch6-03"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-rage-unleashed-1",
        "textTr": "Teknedeki 2 askeri nakavt et.",
        "textEn": "Knock out 2 soldiers on the boat"
      },
      {
        "id": "gold-a-rage-unleashed-2",
        "textTr": "Atları toplayıp 1 dakika 30 saniye içinde kıyıya ulaş.",
        "textEn": "Round up the horses and reach shore within 1 minute 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-09-tip",
        "titleTr": "Çoklu Dallanma Başlar",
        "detailTr": "Bu görev sonrası Rains Fall (Owl Feather Trinket!), Sadie (Widow), Dutch (Favored Sons) ve Goodbye Dear Friend dalları açılır.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-10",
    "order": 78,
    "chapter": "ch6",
    "nameTr": "Van Horn'un Zevkleri",
    "nameEn": "The Delights of Van Horn",
    "giver": "Micah / Bill",
    "region": "new-hanover",
    "locationTr": "Van Horn Trading Post",
    "prerequisites": [
      "ch6-03"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-delights-of-van-horn-1",
        "textTr": "Uzun dürbünlü tüfekle 5 askeri kafadan vur.",
        "textEn": "Headshot 5 soldiers with a long scoped rifle"
      },
      {
        "id": "gold-the-delights-of-van-horn-2",
        "textTr": "En az %85 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 85% accuracy"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-11",
    "order": 79,
    "chapter": "ch6",
    "nameTr": "Hoşça Kal, Sevgili Dostum",
    "nameEn": "Goodbye, Dear Friend",
    "giver": "Sadie Adler",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ch6-09"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-goodbye-dear-friend-1",
        "textTr": "Colm'un destek ekibini 45 saniye içinde bul.",
        "textEn": "Find Colm’s back up within 45 seconds"
      },
      {
        "id": "gold-goodbye-dear-friend-2",
        "textTr": "Uzun dürbünlü tüfekle 8 kafadan vuruş yap.",
        "textEn": "Get 8 headshots with a long scoped rifle"
      },
      {
        "id": "gold-goodbye-dear-friend-3",
        "textTr": "6 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 6 minutes 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-11-tip",
        "titleTr": "Carcano Rifle Açıldı!",
        "detailTr": "Bu görevde Carcano Keskin Nişancı Tüfeği otomatik açılır!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-12",
    "order": 80,
    "chapter": "ch6",
    "nameTr": "Bayan Sadie Adler, Dul I–II (Kaçırılabilir!)",
    "nameEn": "Mrs. Sadie Adler, Widow - II",
    "giver": "Sadie Adler",
    "region": "new-hanover",
    "locationTr": "Beaver Hollow -> Hanging Dog Ranch",
    "prerequisites": [
      "ch6-11"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-mrs-sadie-adler-widow-ii-1",
        "textTr": "Ahırdaki keskin nişancıyı kafadan vur.",
        "textEn": "Headshot the sniper in the barn"
      },
      {
        "id": "gold-mrs-sadie-adler-widow-ii-2",
        "textTr": "Ahırı hiç hasar almadan güvenli hale getir.",
        "textEn": "Secure the barn without taking any damage"
      },
      {
        "id": "gold-mrs-sadie-adler-widow-ii-3",
        "textTr": "5 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 5 minutes 30 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch6-12-pre",
        "titleTr": "KAÇIRILABİLİR BÖLÜM 6 GÖREVİ!",
        "detailTr": "'Our Best Selves' öncesi tamamla!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [
      {
        "id": "w-ch6-12-doc",
        "titleTr": "🟠 LETTER TO TOM FROM COLM BELGESİ!",
        "detailTr": "Hanging Dog Ranch baskını sırasında üst kattaki ahır/ev içinden 'Letter to Tom from Colm' belgesini mutlaka al!",
        "severity": "missable",
        "linkedItemIds": [
          "doc-36-letter-to-tom-from-colm"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch6-12-tip",
        "titleTr": "Litchfield Repeater",
        "detailTr": "Bu görevde Litchfield Repeater otomatik açılır.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-13",
    "order": 81,
    "chapter": "ch6",
    "nameTr": "Yeni Başlayanlar İçin Arkeoloji (OWL FEATHER TRINKET — SIFIR ÖLDÜRME!)",
    "nameEn": "Archeology for Beginners",
    "giver": "Rains Fall",
    "region": "ambarino",
    "locationTr": "Wapiti Kızılderili Bölgesi",
    "prerequisites": [
      "ch6-09"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-archeology-for-beginners-1",
        "textTr": "Kutsal emanetleri fark edilmeden geri al.",
        "textEn": "Recover the relics without being detected"
      },
      {
        "id": "gold-archeology-for-beginners-2",
        "textTr": "Kutsal emanetleri 1 dakika 30 saniye içinde geri al.",
        "textEn": "Recover the relics within 1 minute 30 seconds"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch6-13-pre",
        "titleTr": "KAÇIRILABİLİR GÖREV & MUSKA!",
        "detailTr": "Rains Fall'a yardım etmeyi mutlaka kabul et!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [
      {
        "id": "w-ch6-13-owl",
        "titleTr": "🔴 TEK BİR ASKER BİLE ÖLDÜRME -> OWL FEATHER TRINKET!",
        "detailTr": "Ordu kampındaki kutsal emanetleri alırken KESİNLİKLE KİMSEYİ ÖLDÜRME! Gizlice sızıp emanetleri alırsan Rains Fall sana oyundaki en iyi ve KAÇIRILABİLİR muska olan 'Owl Feather Trinket'ı hediye eder!",
        "severity": "critical",
        "linkedItemIds": [
          "eq-trinket-owl-feather-trinket"
        ]
      }
    ],
    "tipWarnings": [
      {
        "id": "w-ch6-13-tip",
        "titleTr": "Gizlilik İpucu",
        "detailTr": "Gece/akşam kampın etrafından dolaşıp çadır arkalarından sızarak tek kurşun atmadan emanetleri alabilirsin.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-14",
    "order": 82,
    "chapter": "ch6",
    "nameTr": "Hırsızlar Arasında Onur (Kaçırılabilir!)",
    "nameEn": "Honor, Amongst Thieves",
    "giver": "Captain Monroe",
    "region": "ambarino",
    "locationTr": "Wapiti Kızılderili Bölgesi",
    "prerequisites": [
      "ch6-13"
    ],
    "hasGoldMedal": true,
    "isOptional": true,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-honor-amongst-thieves-1",
        "textTr": "Aşıyı fark edilmeden geri al.",
        "textEn": "Recover the vaccine without being detected"
      },
      {
        "id": "gold-honor-amongst-thieves-2",
        "textTr": "5 dakika içinde tamamla.",
        "textEn": "Complete within 5 minutes"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch6-14-pre",
        "titleTr": "KAÇIRILABİLİR GÖREV!",
        "detailTr": "Yüzbaşı Monroe'ya aşı çalmasında yardım etmeyi kabul et!",
        "severity": "critical"
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-15",
    "order": 83,
    "chapter": "ch6",
    "nameTr": "Gözde Oğullar",
    "nameEn": "Favored Sons",
    "giver": "Dutch",
    "region": "ambarino",
    "locationTr": "Wapiti Yakını",
    "prerequisites": [
      "ch6-09"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-favored-sons-1",
        "textTr": "Topun başındaki askeri 45 saniye içinde öldür.",
        "textEn": "Kill the soldier on the cannon within 45 seconds"
      },
      {
        "id": "gold-favored-sons-2",
        "textTr": "35 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 35 headshots"
      },
      {
        "id": "gold-favored-sons-3",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-16",
    "order": 84,
    "chapter": "ch6",
    "nameTr": "Hiçbir Yere Giden Köprü",
    "nameEn": "The Bridge to Nowhere",
    "giver": "John Marston",
    "region": "new-hanover",
    "locationTr": "Bacchus Bridge",
    "prerequisites": [
      "ch6-15"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-bridge-to-nowhere-1",
        "textTr": "Dinamiti 1 dakika 35 saniye içinde yerleştir.",
        "textEn": "Plant the dynamite within 1 minute 35 seconds"
      },
      {
        "id": "gold-the-bridge-to-nowhere-2",
        "textTr": "Üzerine gelen trenden 19 saniye içinde kaç.",
        "textEn": "Escape the oncoming train within 19 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-17",
    "order": 85,
    "chapter": "ch6",
    "nameTr": "Sohbetin İnce Sanatı (OF MEN AND ANGELS PONR!)",
    "nameEn": "The Fine Art of Conversation",
    "giver": "Trelawny / Swanson",
    "region": "new-hanover",
    "locationTr": "Beaver Hollow -> Emerald Station",
    "prerequisites": [
      "ch6-10",
      "ch6-11"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-fine-art-of-conversation-1",
        "textTr": "Kaçış sırasında takipçilerden birinin atını öldür.",
        "textEn": "Kill a pursuers horse during the escape"
      },
      {
        "id": "gold-the-fine-art-of-conversation-2",
        "textTr": "9 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 9 minutes 30 seconds"
      },
      {
        "id": "gold-the-fine-art-of-conversation-3",
        "textTr": "En az %75 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 75% accuracy"
      },
      {
        "id": "gold-the-fine-art-of-conversation-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch6-17-ponr",
        "titleTr": "🔴 'OF MEN AND ANGELS' İÇİN SON ŞANS (PONR)!",
        "detailTr": "Bu göreve başlamadan önce Saint Denis'te Rahibe Calderón'un 'Of Men and Angels I–II' görevini tamamla — aksi halde o görev kapanır (ve tren istasyonundaki unutulmaz Rahibe sahnesi değişir)!",
        "severity": "critical",
        "linkedItemIds": [
          "ch6-05"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ch6-18",
    "order": 86,
    "chapter": "ch6",
    "nameTr": "Kralın Oğlu",
    "nameEn": "The King's Son",
    "giver": "Charles Smith",
    "region": "new-hanover",
    "locationTr": "Fort Wallace",
    "prerequisites": [
      "ch6-17",
      "ch6-16"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-king-s-son-1",
        "textTr": "Fort Wallace'a sızarken Eagle Flies'a giden yoldaki her askeri kafadan vur.",
        "textEn": "While infiltrating Fort Wallace, headshot every soldier blocking your way to Eagle Flies"
      },
      {
        "id": "gold-the-king-s-son-2",
        "textTr": "Kanoyla kaçarken 15 düşman öldür.",
        "textEn": "Kill 15 enemies while escaping in the canoe"
      },
      {
        "id": "gold-the-king-s-son-3",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-18-tip",
        "titleTr": "Military Mountie Hat",
        "detailTr": "Fort Wallace askerlerinden çalınabilir 'Military Mountie Hat' düşebilir.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-19",
    "order": 87,
    "chapter": "ch6",
    "nameTr": "Son Oğlum",
    "nameEn": "My Last Boy",
    "giver": "Dutch / Eagle Flies",
    "region": "new-hanover",
    "locationTr": "Beaver Hollow -> Cornwall Petrol Rafinerisi",
    "prerequisites": [
      "ch6-18"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-my-last-boy-1",
        "textTr": "Paytah'ı kurtar.",
        "textEn": "Save Paytah"
      },
      {
        "id": "gold-my-last-boy-2",
        "textTr": "30 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 30 headshots"
      },
      {
        "id": "gold-my-last-boy-3",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      },
      {
        "id": "gold-my-last-boy-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-19-tip",
        "titleTr": "ARTHUR İÇİN SON HAZIRLIK!",
        "detailTr": "Bir sonraki görev 'Our Best Selves' Arthur'un NİHAİ PONR'udur! Şimdi tüm Arthur'a özel yabancı görevleri, belgeleri ve Aberdeen Domuz Çiftliği para aktarım taktiğini yapabilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-20",
    "order": 88,
    "chapter": "ch6",
    "nameTr": "En İyi Halimiz (NİHAİ ARTHUR PONR!)",
    "nameEn": "Our Best Selves",
    "giver": "Dutch",
    "region": "new-hanover",
    "locationTr": "Beaver Hollow",
    "prerequisites": [
      "ch6-19"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-our-best-selves-1",
        "textTr": "Dutch'ın atından atladıktan sonra Dead Eye ile kafadan vuruş yap.",
        "textEn": "Get a headshot in Dead Eye after jumping from Dutch’s Horse"
      },
      {
        "id": "gold-our-best-selves-2",
        "textTr": "11 dakika içinde tamamla.",
        "textEn": "Complete within 11 minutes"
      },
      {
        "id": "gold-our-best-selves-3",
        "textTr": "Trende savaşarak ilerlerken en az %80 isabet oranı yakala.",
        "textEn": "Fight through the train with at least 80% accuracy"
      },
      {
        "id": "gold-our-best-selves-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "w-ch6-20-ponr1",
        "titleTr": "🔴 NİHAİ ARTHUR PONR! Bu Görev Doğrudan Finalle Bağlanır!",
        "detailTr": "Bu görevi başlattığın anda Arthur ile serbest dünyaya DÖNEMEZSİN! Önce MUTLAKA KONTROL ET:\n• Yabancı Görevleri: Fundraiser, The Mercies of Knowledge (7 bölüm), The Widow of Willard's Rest (Charlotte!), Arcadia for Amateurs Part III\n• The Veteran: Part I–III'ü bitir ama PART IV'Ü JOHN'A SAKLA (Buell atı!)\n• Şapkalar: Classic Raccoon Mountain Hat (Epilogue bug!) + Newsboy Cap\n• POI: Braithwaites' Secret (Arthur zorunlu!)\n• Ev Soygunu: Van Horn Mansion\n• Belgeler: Zoological Compendium & Rambles (çadırda), Chelonian Handbill, Letter from Charlotte\n• Opsiyonel Görevler: Money Lending VI–VII, Do Not Seek Absolution I–II, Course of True Love V, Archeology (Owl Feather!), Honor Amongst Thieves, Sadie Widow!",
        "severity": "critical",
        "linkedItemIds": [
          "stranger-fundraiser",
          "stranger-the-mercies-of-knowledge",
          "stranger-the-widow-of-willards-rest",
          "hat-stolen-classic-raccoon-mountain-hat",
          "poi-21-braithwaites-secret",
          "robbery-10-willards-rest-van-horn",
          "doc-08-a-zoological-compendium-of-e",
          "doc-09-rambles-through-woods-and-pl",
          "doc-35-letter-from-charlotte",
          "eq-trinket-owl-feather-trinket"
        ]
      },
      {
        "id": "w-ch6-20-ponr2",
        "titleTr": "🔴 BÖLÜM 6 OPSİYONEL GÖREVLER SON ŞANS (PONR)!",
        "detailTr": "Our Best Selves başlamadan önce tüm kaçırılabilir Bölüm 6 opsiyonel hikaye görevlerini tamamladığından emin ol (Money Lending VI–VII, Do Not Seek Absolution I–II, Course of True Love V, Sadie Widow II, Archeology for Beginners, Honor Amongst Thieves).",
        "severity": "critical",
        "linkedItemIds": [
          "ch6-04",
          "ch6-06",
          "ch6-07",
          "ch6-08",
          "ch6-12",
          "ch6-13",
          "ch6-14"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-20-tip",
        "titleTr": "Aberdeen Domuz Çiftliği Bankası İpucu",
        "detailTr": "Arthur'un tüm parasını John'a aktarmak istersen, bu görevden hemen önce Aberdeen Domuz Çiftliğine gidip ikramı iç, paranı çaldır ve geri alma — Epilogue'da John ile tablonun arkasından tamamını alabilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ch6-21",
    "order": 89,
    "chapter": "ch6",
    "nameTr": "Red Dead Redemption (Bölüm 6 Finali)",
    "nameEn": "Red Dead Redemption",
    "giver": "Otomatik",
    "region": "new-hanover",
    "locationTr": "Beaver Hollow",
    "prerequisites": [
      "ch6-20"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-red-dead-redemption-1",
        "textTr": "Deniz fenerinden Sadie'yi korurken 7 kafadan vuruş yap.",
        "textEn": "Get 7 headshots while covering Sadie from the lighthouse"
      },
      {
        "id": "gold-red-dead-redemption-2",
        "textTr": "Sadie yakalandıktan sonra 1 dakika içinde Abigail ve Sadie'ye ulaş.",
        "textEn": "After Sadie is captured, reach Abigail and Sadie within 1 minute"
      },
      {
        "id": "gold-red-dead-redemption-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-red-dead-redemption-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "w-ch6-21-tip",
        "titleTr": "Efsanenin Sonu",
        "detailTr": "Yüksek onurla John'a yardım etme veya paraya dönme seçimi sonrası Epilogue 1 başlar.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ep1-01",
    "order": 90,
    "chapter": "ep1",
    "nameTr": "Tekerlek (WORN FLAT CAP KAÇIRILABİLİR!)",
    "nameEn": "The Wheel",
    "giver": "Otomatik",
    "region": "west-elizabeth",
    "locationTr": "Strawberry -> Pronghorn Ranch",
    "prerequisites": [
      "ch6-21"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-wheel-1",
        "textTr": "Hiç malzeme düşürmeden Pronghorn Çiftliği'ne ulaş.",
        "textEn": "Reach Pronghorn Ranch without dropping any supplies"
      },
      {
        "id": "gold-the-wheel-2",
        "textTr": "Vagonu 1 dakika içinde geri al.",
        "textEn": "Reclaim the wagon within 1 minute"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "ep1-01-hat",
        "titleTr": "🟠 WORN FLAT CAP — DÜŞÜR VE YERDEN AL!",
        "detailTr": "John bu görev boyunca 'Worn Flat Cap' takar. Kafasından düşürtüp (at/engel/yumruk) yerden geri almazsan gardırobunda kalıcı olarak KAYDEDİLMEZ!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-worn-flat-cap"
        ]
      }
    ],
    "tipWarnings": []
  },
  {
    "id": "ep1-02",
    "order": 91,
    "chapter": "ep1",
    "nameTr": "Basit Zevkler (JOHN'S GAMBLER'S HAT KAÇIRILABİLİR!)",
    "nameEn": "Simple Pleasures",
    "giver": "Tom Dickens",
    "region": "west-elizabeth",
    "locationTr": "Pronghorn Ranch",
    "prerequisites": [
      "ep1-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-simple-pleasures-1",
        "textTr": "İnek sağarken bir kovayı 10 saniye içinde doldur.",
        "textEn": "When milking, fill a bucket within 10 seconds"
      },
      {
        "id": "gold-simple-pleasures-2",
        "textTr": "5 dakika 15 saniye içinde tamamla.",
        "textEn": "Complete within 5 minutes 15 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [
      {
        "id": "ep1-02-hat",
        "titleTr": "🟠 JOHN'S GAMBLER'S HAT — DÜŞÜR VE YERDEN AL!",
        "detailTr": "John bu görevde 'John's Gambler's Hat' takar. Bir boğaya/düşmana vurdurarak kafasından düşürtüp yerden geri al ki gardırobuna kalıcı kaydedilsin!",
        "severity": "missable",
        "linkedItemIds": [
          "hat-stolen-johns-gamblers-hat"
        ]
      }
    ],
    "tipWarnings": []
  },
  {
    "id": "ep1-03",
    "order": 92,
    "chapter": "ep1",
    "nameTr": "Yeni Başlayanlar İçin Çiftçilik",
    "nameEn": "Farming, for Beginners",
    "giver": "Tom Dickens",
    "region": "west-elizabeth",
    "locationTr": "Pronghorn Ranch",
    "prerequisites": [
      "ep1-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-farming-for-beginners-1",
        "textTr": "Çitin ilk bölümünü 1 dakika 30 saniye içinde tamir et.",
        "textEn": "Fix the first section of fence in 1 minute 30 seconds"
      },
      {
        "id": "gold-farming-for-beginners-2",
        "textTr": "Boğanın darbesinden kaçın.",
        "textEn": "Avoid being hit by the bull"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep1-04",
    "order": 93,
    "chapter": "ep1",
    "nameTr": "Yeni Başlayanlar İçin Babalık",
    "nameEn": "Fatherhood, for Beginners",
    "giver": "Abigail",
    "region": "west-elizabeth",
    "locationTr": "Pronghorn Ranch",
    "prerequisites": [
      "ep1-02"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-fatherhood-for-beginners-1",
        "textTr": "Jeremiah'ı 45 saniye içinde yor.",
        "textEn": "Tire out Jeremiah within 45 seconds"
      },
      {
        "id": "gold-fatherhood-for-beginners-2",
        "textTr": "Feed Jeremiah a treat",
        "textEn": "Feed Jeremiah a treat"
      },
      {
        "id": "gold-fatherhood-for-beginners-3",
        "textTr": "Jack'e atı onu sırtından atmadan binicilik öğret.",
        "textEn": "Teach Jack to ride without his horse bucking him off"
      },
      {
        "id": "gold-fatherhood-for-beginners-4",
        "textTr": "Pronghorn Çiftliği'ne dönüş yarışını kazan.",
        "textEn": "Win the race back to Pronghorn Ranch"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep1-05",
    "order": 94,
    "chapter": "ep1",
    "nameTr": "Eski Alışkanlıklar",
    "nameEn": "Old Habits",
    "giver": "Tom Dickens",
    "region": "west-elizabeth",
    "locationTr": "Pronghorn Ranch",
    "prerequisites": [
      "ep1-03",
      "ep1-04"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-old-habits-1",
        "textTr": "Laramie adamını tek bir darbe almadan alt et.",
        "textEn": "Defeat the Laramie without taking a hit"
      },
      {
        "id": "gold-old-habits-2",
        "textTr": "Laramie adamını 25 saniye içinde alt et.",
        "textEn": "Defeat the Laramie within 25 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep1-06",
    "order": 95,
    "chapter": "ep1",
    "nameTr": "Jim Milton Yine At Sırtında mı?",
    "nameEn": "Jim Milton Rides, Again?",
    "giver": "David Geddes",
    "region": "west-elizabeth",
    "locationTr": "Pronghorn Ranch -> Hanging Dog Ranch",
    "prerequisites": [
      "ep1-05"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-jim-milton-rides-again-1",
        "textTr": "Çift tabanca (dual wield) kullanarak 10 düşman öldür.",
        "textEn": "Get 10 kills while dual wielding sidearms"
      },
      {
        "id": "gold-jim-milton-rides-again-2",
        "textTr": "15 kafadan vuruş (Headshot) yap.",
        "textEn": "Get 15 headshots"
      },
      {
        "id": "gold-jim-milton-rides-again-3",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "ep1-06-tip",
        "titleTr": "Laramie Çetesi Üssü Temizlenir",
        "detailTr": "Hanging Dog Ranch'teki Laramie çetesi bu görevle otomatik temizlenir.",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ep1-07",
    "order": 96,
    "chapter": "ep1",
    "nameTr": "Aptallar İçin Babalık",
    "nameEn": "Fatherhood, for Idiots",
    "giver": "Abigail",
    "region": "west-elizabeth",
    "locationTr": "Pronghorn Ranch -> Strawberry",
    "prerequisites": [
      "ep1-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-fatherhood-for-idiots-1",
        "textTr": "Dead Eye ile tüm 3 düşmanı öldür.",
        "textEn": "Kill all 3 enemies in Dead Eye"
      },
      {
        "id": "gold-fatherhood-for-idiots-2",
        "textTr": "Yüzleşmeden sonra 1 dakika 30 saniye içinde Pronghorn Çiftliği'ne dön.",
        "textEn": "After the confrontation, return to Pronghorn Ranch within 1 minute 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep1-08",
    "order": 97,
    "chapter": "ep1",
    "nameTr": "Annelik",
    "nameEn": "Motherhood",
    "giver": "Abigail",
    "region": "west-elizabeth",
    "locationTr": "Pronghorn Ranch",
    "prerequisites": [
      "ep1-07"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-motherhood-1",
        "textTr": "1 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 1 minute 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "ep1-08-tip",
        "titleTr": "Arthur'un Tüm Eşyaları & Serbest Dünya Açıldı!",
        "detailTr": "Bu görev sonrası John kendi klasik kıyafetini ve Arthur'un çantasındaki tüm eşyaları/silahları geri alır — artık New Austin'e güvenle geçebilirsin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ep1-09",
    "order": 98,
    "chapter": "ep1",
    "nameTr": "Kazançlı Bir İş",
    "nameEn": "Gainful Employment",
    "giver": "Sadie Adler",
    "region": "west-elizabeth",
    "locationTr": "Blackwater Barı",
    "prerequisites": [
      "ep1-08"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-gainful-employment-1",
        "textTr": "Strawberry'ye vardıktan sonra 30 saniye içinde aranan hedefi bul.",
        "textEn": "After arriving in Strawberry, locate the bounty within 30 seconds"
      },
      {
        "id": "gold-gainful-employment-2",
        "textTr": "Atına bindikten sonra hedefi 1 dakika 15 saniye içinde yakalayıp kementle bağla.",
        "textEn": "After mounting your horse, catch and hogtie the bounty within 1 minute 15 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep1-10",
    "order": 99,
    "chapter": "ep1",
    "nameTr": "Toprak Sahibi Sınıflar (Altın Madalyasız)",
    "nameEn": "The Landowning Classes",
    "giver": "Banka Memuru",
    "region": "west-elizabeth",
    "locationTr": "Blackwater Bankası",
    "prerequisites": [
      "ep1-08"
    ],
    "hasGoldMedal": false,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep1-11",
    "order": 100,
    "chapter": "ep1",
    "nameTr": "Soyluların Evi mi? (Epilogue 1 Finali)",
    "nameEn": "Home of the Gentry?",
    "giver": "Uncle / Banka",
    "region": "west-elizabeth",
    "locationTr": "Blackwater -> Beecher's Hope",
    "prerequisites": [
      "ep1-09",
      "ep1-10"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-home-of-the-gentry-1",
        "textTr": "2 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 2 minutes 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "ep1-11-tip",
        "titleTr": "Beecher's Hope & New Austin Özgürlüğü!",
        "detailTr": "Epilogue 2 başlar — New Austin'deki 5 kısıtlı Herbalist 9 bitkisi, 8 Dinozor Kemiği, 3 Efsanevi Hayvan, 2 Efsanevi Balık, 4 Del Lobo üssü, 9 Mezar ve The Veteran IV (Buell!) şimdi tamamen senin!",
        "severity": "tip"
      }
    ]
  },
  {
    "id": "ep2-01",
    "order": 101,
    "chapter": "ep2",
    "nameTr": "Çıplak Elle Dostluklar",
    "nameEn": "Bare Knuckle Friendships",
    "giver": "Uncle",
    "region": "lemoyne",
    "locationTr": "Saint Denis",
    "prerequisites": [
      "ep1-11"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-bare-knuckle-friendships-1",
        "textTr": "Saint Denis'e vardıktan sonra 1 dakika 50 saniye içinde Charles'ı bul.",
        "textEn": "After arriving in Saint Denis, find Charles within 1 minute 50 seconds"
      },
      {
        "id": "gold-bare-knuckle-friendships-2",
        "textTr": "Guido Martelli'nin tüm adamlarını 10 saniye içinde öldür.",
        "textEn": "Kill all of the Guido Martelli’s men within 10 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-02",
    "order": 102,
    "chapter": "ep2",
    "nameTr": "Yeni Başlayanlar İçin Ev Tadilatı",
    "nameEn": "Home Improvement for Beginners",
    "giver": "Uncle",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope",
    "prerequisites": [
      "ep2-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-home-improvement-for-beginners-1",
        "textTr": "18 saniye içinde tamamla.",
        "textEn": "Complete within 18 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-03",
    "order": 103,
    "chapter": "ep2",
    "nameTr": "Dürüst Bir Günün Emeği",
    "nameEn": "An Honest Day's Labors",
    "giver": "Sadie Adler",
    "region": "west-elizabeth",
    "locationTr": "Blackwater -> New Austin",
    "prerequisites": [
      "ep2-01"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-an-honest-day-s-labors-1",
        "textTr": "Atlı kaçış sırasında Langton'ın tüm adamlarını öldür.",
        "textEn": "Kill all of Langton’s men during the horseback escape"
      },
      {
        "id": "gold-an-honest-day-s-labors-2",
        "textTr": "Yaklaşımını seçtikten sonra Shane Finley ile 5 dakika içinde kaç.",
        "textEn": "After choosing your approach, escape with Shane Finley within 5 minutes"
      },
      {
        "id": "gold-an-honest-day-s-labors-3",
        "textTr": "En az %70 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 70% accuracy"
      },
      {
        "id": "gold-an-honest-day-s-labors-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-04",
    "order": 104,
    "chapter": "ep2",
    "nameTr": "Alet Çantası",
    "nameEn": "The Tool Box",
    "giver": "Charles / Uncle",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope -> Manzanita Post",
    "prerequisites": [
      "ep2-02",
      "ep2-03"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-the-tool-box-1",
        "textTr": "Ağaçlarda saklanan tüm Skinner Brothers üyelerini kafadan vur.",
        "textEn": "Headshot all Skinner Brothers hiding up trees"
      },
      {
        "id": "gold-the-tool-box-2",
        "textTr": "Bay Wayne'i 2 dakika 15 saniye içinde bul.",
        "textEn": "Find Mr Wayne within 2 minutes 15 seconds"
      },
      {
        "id": "gold-the-tool-box-3",
        "textTr": "Görevi yalnızca tek elli tabancalarla (sidearms) tamamla.",
        "textEn": "Complete using only sidearms"
      },
      {
        "id": "gold-the-tool-box-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-05",
    "order": 105,
    "chapter": "ep2",
    "nameTr": "Yeni Bir Kudüs (Ev İnşası!)",
    "nameEn": "A New Jerusalem",
    "giver": "Charles / Uncle",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope",
    "prerequisites": [
      "ep2-04"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-new-jerusalem-1",
        "textTr": "Çivileri en az %80 isabetle çak.",
        "textEn": "Hammer the nails in with 80% accuracy"
      },
      {
        "id": "gold-a-new-jerusalem-2",
        "textTr": "Görevi 3 dakika 35 saniye içinde tamamla.",
        "textEn": "Complete with 3 minutes 35 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "ep2-05-tip",
        "titleTr": "Charles Kartal Tüyü İsteği!",
        "detailTr": "Beecher's Hope inşa edildikten sonra Charles ile konuşup KAÇIRILABİLİR 'Kartal Tüyü' (Eagle Feather) kamp isteğini 'American Venom'dan ÖNCE mutlaka yap!",
        "severity": "tip",
        "linkedItemIds": [
          "camp-req-21-charles-smith-eagle-feather"
        ]
      }
    ]
  },
  {
    "id": "ep2-06",
    "order": 106,
    "chapter": "ep2",
    "nameTr": "Eski Bir Dost İçin Hızlı Bir İyilik",
    "nameEn": "A Quick Favor for an Old Friend",
    "giver": "Sadie Adler",
    "region": "west-elizabeth",
    "locationTr": "Blackwater",
    "prerequisites": [
      "ep2-05"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-quick-favor-for-an-old-friend-1",
        "textTr": "Cortez'in adamlarını 30 saniye içinde Rhodes'tan kaçır.",
        "textEn": "Force Cortez’s men to flee from Rhodes within 30 seconds"
      },
      {
        "id": "gold-a-quick-favor-for-an-old-friend-2",
        "textTr": "Sadie'yi uzun dürbünlü tüfekle korurken 5 kafadan vuruş yap.",
        "textEn": "Get 5 headshots while covering Sadie with a long scoped rifle"
      },
      {
        "id": "gold-a-quick-favor-for-an-old-friend-3",
        "textTr": "Nişan almadan (hip fire) 4 düşman öldür.",
        "textEn": "Get 4 hip fire kills"
      },
      {
        "id": "gold-a-quick-favor-for-an-old-friend-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-07",
    "order": 107,
    "chapter": "ep2",
    "nameTr": "Uncle'ın Kötü Günü",
    "nameEn": "Uncle's Bad Day",
    "giver": "Charles Smith",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope -> Tall Trees",
    "prerequisites": [
      "ep2-06"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-uncle-s-bad-day-1",
        "textTr": "Yay kullanarak 5 kafadan vuruş yap.",
        "textEn": "Get 5 headshots using the bow"
      },
      {
        "id": "gold-uncle-s-bad-day-2",
        "textTr": "Uncle'ı kurtardıktan sonra 3 dakika 10 saniye içinde Beecher's Hope'a dön.",
        "textEn": "After freeing Uncle, return to Beechers Hope within 3 minutes 10 seconds"
      },
      {
        "id": "gold-uncle-s-bad-day-3",
        "textTr": "En az %80 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 80% accuracy"
      },
      {
        "id": "gold-uncle-s-bad-day-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-08",
    "order": 108,
    "chapter": "ep2",
    "nameTr": "Kadınların En İyisi (Altın Madalyasız)",
    "nameEn": "The Best of Women",
    "giver": "Abigail",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope",
    "prerequisites": [
      "ep2-07"
    ],
    "hasGoldMedal": false,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-09",
    "order": 109,
    "chapter": "ep2",
    "nameTr": "Tekrar Denemek",
    "nameEn": "Trying Again",
    "giver": "Abigail",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope",
    "prerequisites": [
      "ep2-08"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-trying-again-1",
        "textTr": "Bir balık yakala.",
        "textEn": "Catch a fish"
      },
      {
        "id": "gold-trying-again-2",
        "textTr": "5 dakika 20 saniye içinde tamamla.",
        "textEn": "Complete within 5 minutes 20 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-10",
    "order": 110,
    "chapter": "ep2",
    "nameTr": "Gerçekten Büyük Bir Alçak",
    "nameEn": "A Really Big Bastard",
    "giver": "Sadie Adler",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope -> Tall Trees",
    "prerequisites": [
      "ep2-08"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-really-big-bastard-1",
        "textTr": "Ayı üzerine saldırırken onu 4 kez vur.",
        "textEn": "Shoot the bear 4 times as it charges"
      },
      {
        "id": "gold-a-really-big-bastard-2",
        "textTr": "Dead Eye ile her iki rakip ödül avcısını da kafadan vur.",
        "textEn": "Headshot both the rival bounty hunters in Dead Eye"
      },
      {
        "id": "gold-a-really-big-bastard-3",
        "textTr": "7 dakika 15 saniye içinde tamamla.",
        "textEn": "Complete within 7 minutes 15 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-11",
    "order": 111,
    "chapter": "ep2",
    "nameTr": "Hayal Edilen Yeni Bir Gelecek",
    "nameEn": "A New Future Imagined",
    "giver": "Abigail",
    "region": "west-elizabeth",
    "locationTr": "Beecher's Hope -> Blackwater",
    "prerequisites": [
      "ep2-09",
      "ep2-10"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-a-new-future-imagined-1",
        "textTr": "7 dakika 30 saniye içinde tamamla.",
        "textEn": "Complete within 7 minutes 30 seconds"
      }
    ],
    "beforeWarnings": [],
    "duringWarnings": [],
    "tipWarnings": []
  },
  {
    "id": "ep2-12",
    "order": 112,
    "chapter": "ep2",
    "nameTr": "Amerikan Zehri (Büyük Final!)",
    "nameEn": "American Venom",
    "giver": "Sadie Adler",
    "region": "ambarino",
    "locationTr": "Beecher's Hope -> Mount Hagen",
    "prerequisites": [
      "ep2-11"
    ],
    "hasGoldMedal": true,
    "isOptional": false,
    "isSpecialEdition": false,
    "goldObjectives": [
      {
        "id": "gold-american-venom-1",
        "textTr": "Sadie'nin Cleet'i 35 saniye içinde yakalamasına yardım et.",
        "textEn": "Help Sadie catch Cleet within 35 seconds"
      },
      {
        "id": "gold-american-venom-2",
        "textTr": "Charles'ı vuran keskin nişancıyı kafadan vur.",
        "textEn": "Headshot the sniper who shoots Charles"
      },
      {
        "id": "gold-american-venom-3",
        "textTr": "En az %85 isabet oranıyla tamamla.",
        "textEn": "Complete with at least 85% accuracy"
      },
      {
        "id": "gold-american-venom-4",
        "textTr": "Hiç sağlık eşyası (tonik/yiyecek) kullanmadan görevi tamamla.",
        "textEn": "Complete the mission without taking any health items"
      }
    ],
    "beforeWarnings": [
      {
        "id": "ep2-12-ponr",
        "titleTr": "🔴 CHARLES KARTAL TÜYÜ İSTEĞİ SON ŞANS!",
        "detailTr": "American Venom bittikten sonra Charles çiftlikten ayrılır — 'Charles Smith: Eagle Feather' kamp isteğini henüz yapmadıysan ÖNCE YAP!",
        "severity": "critical",
        "linkedItemIds": [
          "camp-req-21-charles-smith-eagle-feather"
        ]
      }
    ],
    "duringWarnings": [],
    "tipWarnings": [
      {
        "id": "ep2-12-tip",
        "titleTr": "FİNAL SONRASI: Micah's Revolver + $20.000 + Uncle İsteği!",
        "detailTr": "Görev bitince: 1) $20.000 kazanırsın, 2) Mount Hagen zirvesine geri dönüp 'Micah's Revolver'ı al, 3) Beecher's Hope'ta Uncle ile konuşup 5 eşyalı ilaç isteğini bitir, 4) 9 Mezarı (son olarak Arthur'u!) ziyaret edip TRUE %100'ü taçlandır!",
        "severity": "tip",
        "linkedItemIds": [
          "weapon-micahs-revolver",
          "camp-req-22-uncle-home-remedy-ingredie"
        ]
      }
    ]
  }
];
