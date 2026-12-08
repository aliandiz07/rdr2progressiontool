import { WorldLootEntry } from '../types/checklist';

export const WORLD_LOOT: WorldLootEntry[] = [
  // =========================================================================
  // 1. SABİT ALTIN KÜLÇELERİ & INGOTLAR (gold) — Harita Gerektirmeyenler
  // =========================================================================
  {
    id: 'wloot-gold-limpany-bar',
    nameTr: 'Limpany Altın Külçesi ($500)',
    nameEn: 'Limpany Gold Bar',
    collectibleType: 'world-loot',
    lootCategory: 'gold',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Horseshoe Overlook güneyindeki yanmış Limpany kasabası, Şerif Ofisi (Sheriff\'s Office) masası altındaki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '1 Altın Külçesi ($500)',
    notesTr:
      'Kilitli kutunun içinde 1 Altın Külçesi ile birlikte Özel At Uyarıcısı (Special Horse Stimulant) broşürü bulunur. Külçeyi aldıktan sonra kutu kapağını kapatırsan bölümler ilerledikçe yeniden doğabilir.',
    mapQuery: 'Limpany RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Limpany',
      'https://www.ign.com/wikis/red-dead-redemption-2/Gold_Bar_Locations',
    ],
  },
  {
    id: 'wloot-gold-cotorra-train-wreck',
    nameTr: 'Cotorra Springs Tren Enkazı Altınları ($1.000)',
    nameEn: 'Cotorra Springs Train Wreck 2 Gold Bars',
    collectibleType: 'world-loot',
    lootCategory: 'gold',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Cotorra Springs güneybatısı ve Granite Pass doğusundaki demiryolu köprüsü altındaki vadide dik duran sarı tren vagonu içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '2 Altın Külçesi ($1.000)',
    notesTr:
      'Kuzey yamacındaki dar kaya çıkıntısından zıplayarak dik duran vagonun üst açıklığından içeri inilir; uç kısımda 2 adet Altın Külçesi yer alır. Vadi tabanındaki yatay vagonda ayrıca mücevher sandığı bulunur.',
    mapQuery: 'Cotorra Springs train wreck RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Cotorra_Springs',
      'https://www.ign.com/wikis/red-dead-redemption-2/Gold_Bar_Locations',
    ],
  },
  {
    id: 'wloot-gold-braithwaite-manor',
    nameTr: 'Braithwaite Malikânesi Yıkıntısı Altın Külçesi ($500)',
    nameEn: 'Braithwaite Manor Ruins Gold Bar',
    collectibleType: 'world-loot',
    lootCategory: 'gold',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Braithwaite Manor ana konak yıkıntısı içi, yanmış tuğla duvarların doğu odasındaki yarı gömülü kilitli kutu.',
    chapter: 'ch4',
    missable: false,
    missableNoteTr: null,
    rewardTr: '1 Altın Külçesi ($500)',
    notesTr:
      'Bölüm 3 finali "Blood Feuds, Ancient and Modern" sonrasında konak yandıktan sonra Bölüm 4\'ten itibaren alınabilir. Aynı yıkıntıda Catherine\'in yanmış cesedinden kaçırılabilir broşu da yağmalanır.',
    mapQuery: 'Braithwaite Manor RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Braithwaite_Manor',
      'https://www.ign.com/wikis/red-dead-redemption-2/Gold_Bar_Locations',
    ],
  },
  {
    id: 'wloot-gold-rhodes-prisoner-rocks',
    nameTr: 'Rhodes Mahkum İpucu Altın Külçesi ($500)',
    nameEn: 'Rhodes Escaped Prisoner Gold Bar',
    collectibleType: 'world-loot',
    lootCategory: 'gold',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Rhodes su kulesinin güneybatısı, haritada "RHODES" yazısındaki "S" harfi güneyinde raylara yakın üç büyük kaya arası yarık.',
    chapter: 'ch2',
    missable: true,
    missableNoteTr:
      'KAÇIRILABİLİR! Lemoyne\'da zincirli kaçan mahkumun prangasını vurup kurtarmazsan kayalar arasındaki altın ipucu tetiklenmez ve külçe etkileşimi açılmaz.',
    rewardTr: '1 Altın Külçesi ($500)',
    notesTr:
      'Crawdad Willies veya Rhodes çevresinde karşılaşılan firari mahkumu kurtarıp ödül olarak yerini söylemesini bekledikten sonra üç büyük kayanın arasındaki boşluğu inceleyerek alınır.',
    mapQuery: 'Rhodes RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Crawdad_Willies',
      'https://www.ign.com/wikis/red-dead-redemption-2/Gold_Bar_Locations',
    ],
  },
  {
    id: 'wloot-gold-ridgewood-farm-ingot',
    nameTr: 'Ridgewood Çiftliği Altın Ingotu ($300)',
    nameEn: 'Ridgewood Farm Gold Ingot',
    collectibleType: 'world-loot',
    lootCategory: 'gold',
    region: 'new-austin',
    locationTr:
      'Cholla Springs / Gaptooth Ridge sınırı — Ridgewood Farm yerleşkesindeki küçük kulübe ve ambar arkasında sundurma yanındaki kilitli kutu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '1 Altın Ingotu ($300)',
    notesTr:
      'Harita gerektirmeden alınabilen tek sabit Altın Ingotu noktasıdır (Epilogue sonrası güvenli). Kutunun içindeki ingot doğrudan etkileşimle alınamazsa çatıya çıkıp kutunun üstüne inerek veya yürüyüp düşürerek yerden toplanır.',
    mapQuery: 'Ridgewood Farm RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ridgewood_Farm',
      'https://www.ign.com/wikis/red-dead-redemption-2/Gold_Bar_Locations',
    ],
  },
  {
    id: 'wloot-gold-big-valley-wrecked-wagon',
    nameTr: 'Owanjila Devrilmiş At Arabası Altınları ($75)',
    nameEn: 'Owanjila Wrecked Wagon 3 Gold Nuggets',
    collectibleType: 'world-loot',
    lootCategory: 'gold',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley — Lake Owanjila kuzeybatı kıyısı, Upper Montana River\'ın göle döküldüğü patika kenarındaki devrilmiş at arabası altı kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '3 Altın Parçası / Gold Nuggets ($75)',
    notesTr:
      'Kırık at arabasının yanındaki veya altındaki kilitli kutuda sabit 3 adet Gold Nugget yer alır. West Elizabeth\'te Bölüm 2\'de görev gerektirmeden alınabilen temiz erken altın kaynağıdır.',
    mapQuery: 'Lake Owanjila RDR2',
    sources: [
      'https://www.ign.com/wikis/red-dead-redemption-2/West_Elizabeth',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-gold-thieves-landing-boat',
    nameTr: 'Thieves\' Landing Demirli Tekne Altınları ($75–$100)',
    nameEn: 'Thieves\' Landing Docked Boat Gold Nuggets',
    collectibleType: 'world-loot',
    lootCategory: 'gold',
    region: 'new-austin',
    locationTr:
      'Hennigan\'s Stead — Thieves\' Landing yerleşkesinin arka iskelesine demirli büyük teknenin açık kapısından inilen alt güverte odası.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '3–4 Altın Parçası / Gold Nuggets ($75–$100) + Nakit',
    notesTr:
      'Del Lobo çetesini temizledikten sonra iskeledeki tekneye çıkıp merdivenden alt kamaraya inildiğinde variller ve açık kasalar üzerinde birden fazla sabit Gold Nugget ve nakit yığını bulunur.',
    mapQuery: 'Thieves Landing RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Thieves%27_Landing',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Austin',
    ],
  },

  // =========================================================================
  // 2. ÜCRETSİZ AÇIK DÜNYA ÜRETİM BROŞÜRLERİ (pamphlet) — 15 Adet
  // =========================================================================
  {
    id: 'wloot-pamphlet-special-horse-stimulant',
    nameTr: 'Özel At Uyarıcısı Broşürü',
    nameEn: 'Special Horse Stimulant Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Yanmış Limpany kasabasındaki eski taş memur binasının ahşap masa alt bölmesindeki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Özel At Uyarıcısı (Special Horse Stimulant)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Alternatif olarak Bölüm 3 sonrası Fence\'ten satın alınabilir. Limpany\'deki sabit büyük değerli zula ile aynı ahşap masa alt bölmesinden çıkan kilitli kutuda yer alır.',
    mapQuery: 'Limpany RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-volatile-fire-bottle',
    nameTr: 'Parlayıcı Ateş Şişesi Broşürü',
    nameEn: 'Volatile Fire Bottle Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Horseshoe Overlook kuzeybatısı, Dakota River doğu yakasındaki yanmış kamp (Brush Fire) vagon yanı kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Parlayıcı Ateş Şişesi (Volatile Fire Bottle)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Konum M1\'deki #05 Brush Fire (poi-05-brush-fire) kartında yer alır; kutudaki ek ganimetler orada takip edilir, burada yalnızca ücretsiz broşür takip edilir. Alternatif: Pouring Forth Oil sonrası Fence.',
    mapQuery: 'Brush Fire RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-volatile-dynamite',
    nameTr: 'Parlayıcı Dinamit Broşürü',
    nameEn: 'Volatile Dynamite Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Emerald Ranch kuzeyi, Hani\'s Bethel kulübesinin dışındaki kırık vagon altındaki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Parlayıcı Dinamit (Volatile Dynamite)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Konum M1\'deki Hani\'s Bethel (shack-off-10-hanis-bethel) kulübe kartında yer alır; burada yalnızca ücretsiz üretim broşürü takip edilir. Alternatif: Bölüm 3 American Distillation sonrası Fence.',
    mapQuery: 'Hani\'s Bethel RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://www.ign.com/wikis/red-dead-redemption-2/Weapons',
    ],
  },
  {
    id: 'wloot-pamphlet-poison-arrow',
    nameTr: 'Zehirli Ok Broşürü',
    nameEn: 'Poison Arrow Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Bacchus Station doğusundaki Mysterious Hill Home (Hobbit Evi) kulübesinin ön kapısı dışındaki küçük kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Zehirli Ok (Poison Arrow)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Konum M1\'deki #31 Mysterious Hill Home (poi-31-mysterious-hill-home) kartında yer alır; burada yalnızca ücretsiz üretim broşürü takip edilir. Büyük hayvan avında tek okla temiz düşüş sağlar.',
    mapQuery: 'Mysterious Hill Home RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://www.ign.com/wikis/red-dead-redemption-2/Points_of_Interest',
    ],
  },
  {
    id: 'wloot-pamphlet-homing-tomahawk',
    nameTr: 'Hedef Takipli Savaş Baltası Broşürü',
    nameEn: 'Homing Tomahawk Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Moonstone Pond güneyindeki çökmüş kulübe (Flattened Cabin) içindeki kilitli kutu (devrilmiş ağaçtan çatıya çıkıp içeri atla).',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Hedef Takipli Savaş Baltası (Homing Tomahawk)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Konum M1\'deki Silahlar (weapon-hewing-hatchet / weapon-homing-tomahawk) kartlarında yer alır; burada yalnızca ücretsiz broşür takip edilir. Alternatif: Bölüm 4 The Gilded Cage sonrası Fence.',
    mapQuery: 'Moonstone Pond RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-special-health-cure',
    nameTr: 'Özel Sağlık Kürü Broşürü',
    nameEn: 'Special Health Cure Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Moonstone Pond kuzeyindeki Face in Cliff kaya oymasının ahşap iskelesi yanındaki sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Özel Sağlık Kürü (Special Health Cure)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Konum M1\'deki #29 Face in Cliff (poi-29-face-in-cliff) kartında yer alır; sandıktaki diğer ganimetler orada takip edilir, burada yalnızca ücretsiz broşür takip edilir. Alternatif: Pouring Forth Oil sonrası Fence.',
    mapQuery: 'Face in Cliff RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://www.ign.com/wikis/red-dead-redemption-2/Points_of_Interest',
    ],
  },
  {
    id: 'wloot-pamphlet-dynamite-arrow',
    nameTr: 'Dinamit Oku Broşürü',
    nameEn: 'Dynamite Arrow Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Wapiti Indian Reservation yerleşkesinin hemen güneyindeki küçük ahşap köprü altındaki kilitli kutu (harabe yapı yakını).',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Dinamit Oku (Dynamite Arrow)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Bölüm 2\'de hiçbir görev beklemeden ücretsiz alınabilir (Alternatif: Bölüm 3 A Short Walk in a Pretty Town sonrası Fence).',
    mapQuery: 'Wapiti Indian Reservation RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-special-horse-medicine',
    nameTr: 'Özel At İlacı Broşürü',
    nameEn: 'Special Horse Medicine Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Van Horn güneybatısındaki Fort Brennand kalesinin güneydoğu köşesi dış ahşap rampa ve merdiven altındaki sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Özel At İlacı (Special Horse Medicine)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Konum M1\'deki Şapkalar ve Silahlar (hat-found-civil-war-hardee-hat / weapon-civil-war-knife) kartlarında yer alır; kalenin bodrum ganimetleri orada, burada yalnızca ücretsiz broşür takip edilir.',
    mapQuery: 'Fort Brennand RDR2',
    sources: [
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
      'https://www.ign.com/wikis/red-dead-redemption-2/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-incendiary-buckshot',
    nameTr: 'Yanıcı Saçma Broşürü',
    nameEn: 'Incendiary Buckshot Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'lemoyne',
    locationTr:
      'Bluewater Marsh — Saint Denis kuzeyi nehir kıyısındaki Copperhead Landing terk edilmiş kulübe içinde gevşek döşeme tahtası altındaki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Yanıcı Saçma (Incendiary Buckshot)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Kulübe içindeki gevşek döşeme tahtasını kaldırarak alınır. Alternatif olarak Pouring Forth Oil sonrası Fence\'ten satın alınabilir.',
    mapQuery: 'Copperhead Landing RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-poison-throwing-knife',
    nameTr: 'Zehirli Fırlatma Bıçağı Broşürü',
    nameEn: 'Poison Throwing Knife Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'lemoyne',
    locationTr:
      'Bayou Nwa — Saint Denis Mezarlığı\'nın kuzeydoğu köşesinin hemen dışındaki küçük harabe kulübede gevşek döşeme tahtası altı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Zehirli Fırlatma Bıçağı (Poison Throwing Knife)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Küçük yıkık kulübenin içindeki gevşek döşeme tahtası altında yer alır; ayrıca kulübenin oyuk duvarı içinde gizli bir kilitli kutu (nakit/mücevher) daha bulunur (tam içeriğe girmek için kulübenin içine doğru adım at). Silahlar sekmesindeki Zehirli Fırlatma Bıçağı üretimi için gereklidir.',
    mapQuery: 'Saint Denis Cemetery RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-special-snake-oil',
    nameTr: 'Özel Yılan Yağı Broşürü',
    nameEn: 'Special Snake Oil Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Eris Field doğusundaki demiryolu rayları kenarında bulunan küçük yıkık kulübenin döşeme tahtası altı kilitli kutusu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Özel Yılan Yağı (Special Snake Oil)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Eris Field doğu hattındaki rayların yanındaki küçük harabe kulübededir. Alternatif: Bölüm 3 American Distillation sonrası Fence.',
    mapQuery: 'Eris Field RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Eris_Field',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-special-horse-reviver',
    nameTr: 'Özel At Canlandırıcı Broşürü',
    nameEn: 'Special Horse Reviver Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Mattock Pond doğusu ve Hill Haven Ranch güneybatısı arasında, köpekli küçük evin yakınındaki oyuk ağaç kütüğü içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Özel At Canlandırıcı (Special Horse Reviver)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Kilitli kutu yerine oyuk ağaç kütüğünün içindedir; Eagle Eye ile kolayca fark edilir. Alternatif: Bölüm 3 American Distillation sonrası Fence.',
    mapQuery: 'Mattock Pond RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-special-bitters',
    nameTr: 'Özel Acı Tonik Broşürü',
    nameEn: 'Special Bitters Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley — Owanjila Barajı (Owanjila Dam) güneyindeki kırık ahşap kasalar ve at arabası enkazı yanındaki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Özel Acı Tonik (Special Bitters)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Barajın hemen güneyindeki kayalık uçurum kıyısında dağılmış kasaların arasındadır. Alternatif: Bölüm 2 sonrası Fence.',
    mapQuery: 'Owanjila Dam RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pamphlets',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },
  {
    id: 'wloot-pamphlet-special-miracle-tonic',
    nameTr: 'Özel Mucize Tonik Broşürü',
    nameEn: 'Special Miracle Tonic Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley — Little Creek River güneyi ve Mount Shann kuzeybatısı arasındaki kayalık platoda kanlı çadır yanındaki sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Özel Mucize Tonik (Special Miracle Tonic)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Herbalist 7 mücadelesi için kritik olan 5 özel tonikten biridir. Alternatif: Bölüm 3 A Short Walk in a Pretty Town sonrası Fence.',
    mapQuery: 'Little Creek River RDR2',
    sources: [
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
      'https://www.gamespot.com/articles/red-dead-redemption-2-pamphlets-locations-guide/1100-6463110/',
    ],
  },
  {
    id: 'wloot-pamphlet-explosive-slug',
    nameTr: 'Patlayıcı Pompalı Fişeği Broşürü (Simyacı Evi Olayı)',
    nameEn: 'Explosive Slug Pamphlet',
    collectibleType: 'world-loot',
    lootCategory: 'pamphlet',
    region: 'new-austin',
    locationTr:
      'Gaptooth Ridge / Cholla Springs sınırı — Tumbleweed kuzeydoğusu, Rathskeller Fork güneydoğusundaki Alchemist\'s House (Patlayan Ev) yanındaki kilitli kutu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Ücretsiz üretim tarifi: Patlayıcı Pompalı Fişeği (Explosive Slug)',
    notesTr:
      'Çantadan mutlaka Oku (Read)! Özel dünya olayı: Alchemist\'s House kulübesine ilk yaklaştığında Anthony adlı simyacının deneyi yüzünden ev senaryolu olarak havaya uçar ve yanar; yangın söndükten sonra dışarıdaki kilitli kutudan broşür ve mermi alınır. Alternatif: Bölüm 3 sonrası Fence.',
    mapQuery: 'Alchemist\'s House RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Alchemist%27s_House',
      'https://reddeadredemption2.wiki.fextralife.com/Pamphlets',
    ],
  },

  // =========================================================================
  // 3. BENZERSİZ ÖZEL EŞYALAR (unique) — 15 Adet
  // =========================================================================
  {
    id: 'wloot-unique-female-fertility-statue',
    nameTr: 'Dişi Bereket Heykelciği',
    nameEn: 'Female Fertility Statue',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Van Horn kuzeyindeki terk edilmiş Roadside Brothel (Argil Rise) ön verandasında iskelet yanındaki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Benzersiz Değerli Eşya ($25)',
    notesTr:
      'Fence\'e $25 karşılığında satılabilen benzersiz heykelciktir; birkaç oyun günü geçtikten sonra aynı kilitli kutuda yeniden doğabilir.',
    mapQuery: 'Roadside Brothel RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Female_Fertility_Statue',
      'https://www.rdr2.org/guides/unique-items-locations/',
    ],
  },
  {
    id: 'wloot-unique-male-fertility-statue',
    nameTr: 'Erkek Bereket Heykelciği',
    nameEn: 'Fertility Statue (Male)',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'new-austin',
    locationTr:
      'Hennigan\'s Stead — Güneydoğu nehir kıyısındaki The Old Bacchus Place ahşap kulübesinin taş şömine ve baca içi.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Benzersiz Değerli Eşya ($25)',
    notesTr:
      'Dikkat: Ambarino\'daki Bacchus Station ile karıştırılmamalıdır; New Austin\'deki The Old Bacchus Place kulübesinin bacasındadır. Tek seferlik eşyadır, satılırsa geri alınamaz.',
    mapQuery: 'The Old Bacchus Place RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Fertility_Statue',
      'https://www.ign.com/wikis/red-dead-redemption-2/Fertility_Statues',
    ],
  },
  {
    id: 'wloot-unique-shrunken-head',
    nameTr: 'Küçültülmüş Kafa',
    nameEn: 'Shrunken Head',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'lemoyne',
    locationTr:
      'Bayou Nwa — Lakay bataklık yerleşkesindeki vudu sunaklı ahşap kulübe içinde masa üstündeki kırmızı cam kavanoz.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Benzersiz Değerli Eşya ($15)',
    notesTr:
      'Sunak üzerindeki kırmızı kavanozu inceleyip kırarak çantaya eklenir (M1 maskesindeki yarı batık kulübeden farklı yapıdadır). Satılırsa geri alınamaz.',
    mapQuery: 'Lakay RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valuables',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-unique-fluorite-gem',
    nameTr: 'Florit Değerli Taşı',
    nameEn: 'Fluorite',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — O\'Creagh\'s Run kuzeybatısı, haritada "AMBARINO" yazısındaki "N" harfi altındaki dik dağ yamacı kartal yuvası.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Benzersiz Değerli Taş ($25)',
    notesTr:
      'Mount Hagen\'da değil, O\'Creagh\'s Run kuzeybatısındaki doğu uçurum yamacında dar tırmanış patikasının sonundaki kartal yuvasındadır. Ammolite ile aynı yuvada tek seferlik bulunur.',
    mapQuery: 'O\'Creagh\'s Run RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Fluorite',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-unique-ammolite-gem',
    nameTr: 'Ammolit Değerli Taşı',
    nameEn: 'Ammolite',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — O\'Creagh\'s Run kuzeybatısı, haritada "AMBARINO" yazısındaki "N" harfi altındaki doğu uçurum yamacı kartal yuvası.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Benzersiz Değerli Taş ($25)',
    notesTr:
      'Florit Değerli Taşı ile aynı kartal yuvasından alınır; tek seferlik benzersiz mineraldir ve Fence\'e satılırsa geri gelmez.',
    mapQuery: 'O\'Creagh\'s Run RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ammolite',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-unique-native-american-ring',
    nameTr: 'Kızılderili Yüzüğü',
    nameEn: 'Native American Ring',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'various',
    locationTr:
      'Rastgele Kamp Ateşi Olayı — Heartlands veya West Elizabeth kırlarında Fort Riggs anılarını anlatan eski ABD askeri gazisinin kampı.',
    chapter: 'ch2',
    missable: true,
    missableNoteTr:
      'KAÇIRILABİLİR! Rastgele kamp ateşi olayı sırasında sarhoş eski askere 1 şişe viski verip sızdıktan sonra yağmalamazsan tekrar çıkmayabilir.',
    rewardTr: 'Benzersiz Değerli Yüzük ($10–$25)',
    notesTr:
      'Eski asker Fort Riggs\'te yaptıklarını anlattıktan sonra bayıldığında üzerinden yağmalanır. Çantada hatıra olarak saklanabilir; satılırsa geri alınamaz.',
    mapQuery: 'Fort Riggs RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Native_American_Ring',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-unique-catherines-brooch',
    nameTr: 'Catherine\'in Broşu',
    nameEn: 'Catherine\'s Brooch',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Yanmış Braithwaite Manor yıkıntısı içi, Catherine Braithwaite\'in küller arasındaki cesedi.',
    chapter: 'ch3',
    missable: true,
    missableNoteTr:
      'BÖLÜM 3–4 KAÇIRILABİLİR! "Blood Feuds, Ancient and Modern" sonrası konağa dönüp cesedi erken yağmalamazsan ilerleyen bölümlerde ceset kaybolur.',
    rewardTr: 'Benzersiz Değerli Broş ($25)',
    notesTr:
      'Braithwaite Malikânesi Altın Külçesi ile aynı enkazda, Catherine Braithwaite\'in yanmış cesedinden yağmalanır.',
    mapQuery: 'Braithwaite Manor RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Catherine%27s_Brooch',
      'https://www.ign.com/wikis/red-dead-redemption-2/Blood_Feuds,_Ancient_and_Modern',
    ],
  },
  {
    id: 'wloot-unique-gold-shield',
    nameTr: 'Altın Kalkan (Braithwaite Armalı)',
    nameEn: 'Gold Shield',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Braithwaite Manor ana konağı üst kat ana yatak odasındaki şömine rafı üstü (görev sırasında).',
    chapter: 'ch3',
    missable: true,
    missableNoteTr:
      'KRİTİK KAÇIRILABİLİR! Sadece Bölüm 3 "Blood Feuds, Ancient and Modern" görevinde konak yanmadan hemen önce üst kat şömine rafından alınabilir.',
    rewardTr: 'Benzersiz Hatıra Eşyası ($0 — Satılamaz)',
    notesTr:
      'Baskın sırasında Catherine\'in odasındaki şömine üstünden alınır. Fence\'e satılamaz (değeri $0), çantada kalıcı hatıra olarak kalır veya kamp kutusuna bağışlanabilir.',
    mapQuery: 'Braithwaite Manor RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Gold_Shield',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-unique-reutlinger-pocket-watch',
    nameTr: 'Reutlinger Cep Saati',
    nameEn: 'Reutlinger Pocket Watch',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'lemoyne',
    locationTr:
      'Bayou Nwa / Saint Denis — Bölüm 4 "A Fine Night of Debauchery" görevindeki Grand Korrigan nehir kumar gemisi poker masası.',
    chapter: 'ch4',
    missable: true,
    missableNoteTr:
      'BÖLÜM 4 GÖREV ÖDÜLÜ! "A Fine Night of Debauchery" görevinde yüksek bahisli poker masasında Desmond Blythe\'ı iflas ettirerek kazanılır; görev sonrası Fence\'e satarsan geri alamazsın.',
    rewardTr: 'Benzersiz Lüks Cep Saati ($155)',
    notesTr:
      'Oyundaki tek İsviçre yapımı benzersiz lüks cep saatidir. Çantadan "Ekipman (Kit) / Saat" olarak kuşanılıp silah tekerinden kullanılabilir; koleksiyon için satılmaması önerilir.',
    mapQuery: 'Saint Denis RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Reutlinger_Pocket_Watch',
      'https://reddeadredemption2.wiki.fextralife.com/A+Fine+Night+of+Debauchery',
    ],
  },
  {
    id: 'wloot-unique-jimmy-brooks-pen',
    nameTr: 'Jimmy Brooks\'un Kalemi',
    nameEn: 'Jimmy Brooks\' Pen',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Valentine ile Cumberland Forest arası uçurum kenarı, Bölüm 2 "Polite Society, Valentine Style" görev sonu.',
    chapter: 'ch2',
    missable: true,
    missableNoteTr:
      'KAÇIRILABİLİR! "Polite Society, Valentine Style" görevinde Jimmy Brooks\'u uçurumdan düşmekten kurtarırsan hediye eder; öldürürsen veya düşmesine izin verirsen alınamaz.',
    rewardTr: 'Benzersiz Çelik Dolma Kalem ($10)',
    notesTr:
      'Mary-Beth\'in kamp isteği olan sıradan Dolma Kalem (Fountain Pen) yerine verilemez; Arthur\'un merhamet hatırası olarak çantada saklanır.',
    mapQuery: 'Valentine RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Jimmy_Brooks%27_Pen',
      'https://www.ign.com/wikis/red-dead-redemption-2/Polite_Society,_Valentine_Style',
    ],
  },
  {
    id: 'wloot-unique-antique-watch-wrobel',
    nameTr: 'Antika Cep Saati (Bay Wróbel)',
    nameEn: 'Antique Watch',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Valentine güneybatısı Painted Sky çiftlik evi içi çekmece, Bölüm 2 "Money Lending and Other Sins II" görevi.',
    chapter: 'ch2',
    missable: true,
    missableNoteTr:
      'KAÇIRILABİLİR! Borç görevinde diğer eşyalarla borcu kapatıp çekmecedeki saati almaz ve sonradan dönerek alırsan çantanda saklayabilirsin; doğrudan borca sayılırsa kampa gider.',
    rewardTr: 'Benzersiz Antika Cep Saati ($25)',
    notesTr:
      'Jeremiah Compson görevindeki antika saatten farklıdır. Çekmeceyi açıp saati almadan borcu tamamladıktan sonra eve dönüp alırsan kişisel saat olarak kullanabilirsin.',
    mapQuery: 'Painted Sky RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Antique_Watch',
      'https://www.ign.com/wikis/red-dead-redemption-2/Money_Lending_and_Other_Sins',
    ],
  },
  {
    id: 'wloot-unique-penelopes-bracelet',
    nameTr: 'Penelope\'nin Bileziği',
    nameEn: 'Penelope\'s Bracelet',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Rhodes / Riggs Station tren hattı, "The Course of True Love" görev zinciri ödülü.',
    chapter: 'ch3',
    missable: true,
    missableNoteTr:
      'KAÇIRILABİLİR! "The Course of True Love" yan görev zincirini tamamlamazsan veya Bölüm 6\'daki final kaçışında ödülü reddedersen elde edilemez.',
    rewardTr: 'Benzersiz Mücevher Bilezik ($30)',
    notesTr:
      'Penelope Braithwaite ve Beau Gray\'in kaçışına yardım edince teşekkür hediyesi olarak verilir; koleksiyon hatırası olarak saklanabilir.',
    mapQuery: 'Braithwaite Manor RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Penelope%27s_Bracelet',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-unique-margaret-emerald',
    nameTr: 'Sahte Zümrüt (Margaret Ödülü)',
    nameEn: 'Emerald',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Emerald Ranch doğusu, "He\'s British, of Course" yabancı görevi finali (Margaret\'in kervanı).',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Benzersiz Eşya (Yeşil Cam / $0–$50)',
    notesTr:
      'Dev bir zümrüt gibi görünse de gerçekte boyalı cam parçasıdır. Görevin kendisi Yabancı Görevler sekmesindedir; burada benzersiz çanta hatırası olarak takip edilir.',
    mapQuery: 'Emerald Ranch RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Emerald',
      'https://www.ign.com/wikis/red-dead-redemption-2/He%27s_British,_of_Course',
    ],
  },
  {
    id: 'wloot-unique-abalone-shell-fragment',
    nameTr: 'Abalone Kabuğu Parçası (Bizon Tılsımı Bileşeni)',
    nameEn: 'Abalone Shell Fragment',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Rhodes kuzeyindeki terk edilmiş Radley\'s House kulübesinin güney odasındaki çalışma masası üstü.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Tılsım Üretim Bileşeni (Bison Horn Talisman)',
    notesTr:
      'Kilitli kutuda değil, doğrudan masa üstünde açıkta durur. M1 Ekipman sekmesindeki Bison Horn Talisman (eq-trinket-bison-horn-talisman) üretimi için zorunlu açık dünya bileşenidir.',
    mapQuery: 'Radley\'s House RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Abalone_Shell_Fragment',
      'https://www.rdr2.org/guides/talismans-and-trinkets-guide/',
    ],
  },
  {
    id: 'wloot-unique-cobalt-petrified-wood',
    nameTr: 'Kobalt Taşlaşmış Ağaç (Domuz Tılsımı Bileşeni)',
    nameEn: 'Cobalt Petrified Wood',
    collectibleType: 'world-loot',
    lootCategory: 'unique',
    region: 'ambarino',
    locationTr:
      'Grizzlies West — Lake Isabella kuzeybatı kıyısında kaya çıkıntısı altındaki devrilmiş at arabası ve donmuş ceset yanındaki sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Tılsım Üretim Bileşeni (Boar Tusk Talisman)',
    notesTr:
      'Karlı kuzeybatı kıyısındaki açık kasa içindedir. M1 Ekipman sekmesindeki Boar Tusk Talisman (eq-trinket-boar-tusk-talisman) üretimi için zorunlu açık dünya bileşenidir.',
    mapQuery: 'Lake Isabella RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Cobalt_Petrified_Wood',
      'https://www.rdr2.org/guides/talismans-and-trinkets-guide/',
    ],
  },

  // =========================================================================
  // 4. KALICI XP / STAT İKSİRLERİ (elixir) — M1-Dışı 31 Sabit Nokta
  // =========================================================================
  // --- A) Valerian Root (Dead Eye XP — 13 Nokta) ---
  {
    id: 'wloot-elixir-valerian-limpany',
    nameTr: 'Valerian Root — Limpany Saloon',
    nameEn: 'Valerian Root (Limpany Saloon)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Yanmış Limpany kasabasındaki yanmış Saloon binasının üst kat pencere pervazı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Saloon kalıntısının üst kat pencere eşiğinde tek seferlik sabit iksir şişesi olarak bulunur.',
    mapQuery: 'Limpany RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://www.rdr2.org/guides/valerian-root-locations/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-emerald-ranch',
    nameTr: 'Valerian Root — Emerald Ranch Kulesi',
    nameEn: 'Valerian Root (Emerald Ranch Tower)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Emerald Ranch yerleşkesindeki büyük su kulesinin hemen yanındaki küçük ahşap kulenin en üst katı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Yan kulenin dış veya iç ahşap merdiveninden en tepeye tırmanılarak raf/korkuluk yanından alınır.',
    mapQuery: 'Emerald Ranch RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Hanover',
    ],
  },
  {
    id: 'wloot-elixir-valerian-greenbank-mill',
    nameTr: 'Valerian Root — Old Greenbank Mill',
    nameEn: 'Valerian Root (Old Greenbank Mill)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Flatneck Station doğusundaki terk edilmiş Old Greenbank Mill değirmeninin batı merdiveninden çıkılan alt çatı pencere pervazı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Batı cephesindeki ahşap merdivenle alt çatıya çıkılır; merdiven dibinde ek küçük kilitli kutu da yer alır.',
    mapQuery: 'Old Greenbank Mill RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-calibans-seat',
    nameTr: 'Valerian Root — Caliban\'s Seat Zirve Kampı',
    nameEn: 'Valerian Root (Caliban\'s Seat)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Valentine güneyindeki Caliban\'s Seat kayalıklarının tepe platosundaki terk edilmiş kamp.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Kayalıkların güney yamacından patikayla tepeye çıkılarak terk edilmiş kamp malzemelerinin yanından alınır.',
    mapQuery: 'Caliban\'s Seat RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://www.ign.com/wikis/red-dead-redemption-2/Caliban%27s_Seat',
    ],
  },
  {
    id: 'wloot-elixir-valerian-annesburg',
    nameTr: 'Valerian Root — Annesburg Maden Kulesi',
    nameEn: 'Valerian Root (Annesburg Mine Tower)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Annesburg kömür madeni tesisindeki yüksek ahşap kulelerden birinin üst platform korkuluk kenarı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Maden işçilerine görünmeden veya gündüz merdivenlerden kule platformuna çıkılarak korkuluk köşesinden alınır.',
    mapQuery: 'Annesburg RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-beaver-hollow',
    nameTr: 'Valerian Root — Beaver Hollow Mağarası',
    nameEn: 'Valerian Root (Beaver Hollow Cave)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Beaver Hollow mağara sisteminin batı iç galerisindeki ahşap sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Bölüm 2–5 arası Murfree Brood çetesini temizledikten sonra veya Bölüm 6\'da kamp olarak kullanılırken mağara içinden güvenle alınır.',
    mapQuery: 'Beaver Hollow RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-dakota-river',
    nameTr: 'Valerian Root — Dakota River Kayası',
    nameEn: 'Valerian Root (Dakota River Bank)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Painted Sky kuzeybatısında Dakota River kıyısı, olta kamışı yaslı büyük kayanın altı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Nehir kıyısındaki büyük kayanın gölge tarafında dayanmış olta kamışının hemen dibinde durur.',
    mapQuery: 'Painted Sky RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-the-loft-railroad',
    nameTr: 'Valerian Root — The Loft Güneyi Raylar',
    nameEn: 'Valerian Root (The Loft Railroad)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — The Loft gözetleme kulesinin hemen güneyindeki demiryolu rayları kenarında kırık ahşap kasa içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Ray kenarındaki parçalanmış ahşap kasanın içinde yer alır; The Loft cephanelik bodrumuyla birlikte aynı gezide toplanabilir.',
    mapQuery: 'The Loft RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-mount-hagen',
    nameTr: 'Valerian Root — Mount Hagen Dağ Kulübesi',
    nameEn: 'Valerian Root (Mount Hagen Cabin)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'ambarino',
    locationTr:
      'Grizzlies West — Mount Hagen karlı yamacındaki küçük ahşap dağ kulübesi içindeki ağaç kütüğü üstü.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Soğuğa dayanıklı kıyafetle dağ kulübesine girildiğinde masa yerine kullanılan ağaç kütüğü üzerinde durur.',
    mapQuery: 'Mount Hagen RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://www.rdr2.org/guides/valerian-root-locations/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-cotorra-train',
    nameTr: 'Valerian Root — Cotorra Springs Tren Enkazı',
    nameEn: 'Valerian Root (Cotorra Springs Train Wreck)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Cotorra Springs güneybatısındaki tren enkazında vadi tabanındaki yatay devrilmiş vagon içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Altın külçelerinin bulunduğu dik vagonun altındaki devrilmiş yatay vagonun kasa bölümünden alınır.',
    mapQuery: 'Cotorra Springs RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Cotorra_Springs',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-elixir-valerian-fort-riggs-north',
    nameTr: 'Valerian Root — Fort Riggs Kuzeyi Kulübe',
    nameEn: 'Valerian Root (North of Fort Riggs)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'west-elizabeth',
    locationTr:
      'Tall Trees / Big Valley sınırı — Eski Fort Riggs kamp alanının kuzeyindeki terk edilmiş küçük kulübe yanındaki sandık üstü.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Tall Trees sınırının hemen kuzeyinde kaldığı için Bölüm 2\'de Arthur ile de risk almadan toplanabilir.',
    mapQuery: 'Fort Riggs RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-fort-mercer',
    nameTr: 'Valerian Root — Fort Mercer',
    nameEn: 'Valerian Root (Fort Mercer)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-austin',
    locationTr:
      'Rio Bravo — Del Lobo sığınağı Fort Mercer kalesinin kuzeybatı avlusundaki ahşap sandık üstü.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Epilogue\'da kale içindeki Del Lobo çetesi temizlendikten sonra kuzeybatı köşedeki kasaların üzerinden alınır.',
    mapQuery: 'Fort Mercer RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-valerian-armadillo-camp',
    nameTr: 'Valerian Root — Armadillo Kuzeydoğusu Kamp',
    nameEn: 'Valerian Root (Armadillo NNE Camp)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-austin',
    locationTr:
      'Cholla Springs — Armadillo kasabasının kuzey-kuzeydoğusundaki terk edilmiş kampta çadır arkasındaki kilitli kutu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Dead Eye XP (Kalıcı İlerleme)',
    notesTr:
      'Epilogue sonrası güvenli olarak ziyaret edilen çöl kampındaki çadırın hemen arkasındaki kilitli kutuda bulunur.',
    mapQuery: 'Armadillo RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Valerian_Root',
      'https://rdr2map.com/',
    ],
  },

  // --- B) Aged Pirate Rum (Stamina XP — 8 Nokta) ---
  {
    id: 'wloot-elixir-rum-twin-stack-pass',
    nameTr: 'Aged Pirate Rum — Twin Stack Pass Kampı',
    nameEn: 'Aged Pirate Rum (Twin Stack Pass)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Twin Stack Pass ana yolunun kuzeyindeki kaya çıkıntısı üzerindeki terk edilmiş kamp kilitli kutusu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP (Kalıcı İlerleme)',
    notesTr:
      'Yolun kuzeyindeki yüksek kayalığa tırmanarak terk edilmiş kamp alanındaki sandıktan alınır.',
    mapQuery: 'Twin Stack Pass RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-rum-van-horn-lighthouse',
    nameTr: 'Aged Pirate Rum — Van Horn Deniz Feneri',
    nameEn: 'Aged Pirate Rum (Van Horn Lighthouse)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Van Horn Trading Post güneyindeki deniz fenerinin (Lighthouse) tabanındaki çalılıkların içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP (Kalıcı İlerleme)',
    notesTr:
      'Deniz fenerinin hemen dibindeki çalılıklarda yerde durur; Eagle Eye kullanmak şişeyi çabucak gösterir.',
    mapQuery: 'Van Horn Lighthouse RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-rum-ocreaghs-climber',
    nameTr: 'Aged Pirate Rum — O\'Creagh\'s Run Tırmanış Kampı',
    nameEn: 'Aged Pirate Rum (O\'Creagh\'s Run Climber Camp)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — O\'Creagh\'s Run kuzeybatısı dağ parkuru üzerindeki yüksek tırmanıcı kampı sandığı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP + ~$50 Nakit',
    notesTr:
      'Florit ve Ammolit değerli taşlarının bulunduğu kartal yuvasına çıkan dar dağ yamacı rotası üzerindedir.',
    mapQuery: 'O\'Creagh\'s Run RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-elixir-rum-shady-belle-stables',
    nameTr: 'Aged Pirate Rum — Shady Belle Ahırları',
    nameEn: 'Aged Pirate Rum (Shady Belle Stables)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Shady Belle malikânesinin güneydoğusundaki ahırların içindeki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP (Kalıcı İlerleme)',
    notesTr:
      'Bölüm 2\'de Lemoyne Raiders temizlenerek veya Bölüm 4 kampı sırasında ahır içindeki kutudan alınabilir.',
    mapQuery: 'Shady Belle RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-rum-clemens-point-boat',
    nameTr: 'Aged Pirate Rum — Clemens Point Kıyı Kayığı',
    nameEn: 'Aged Pirate Rum (Clemens Point Island Boat)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Clemens Point kampının kuzeybatısındaki yakın küçük adacık kıyısında karaya vurmuş kayıktaki kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP (Kalıcı İlerleme)',
    notesTr:
      'Kıyıya çok yakın küçük adacıkta yarısı kumda kalmış kayığın içindedir; batıdaki büyük korsan gemisi enkazı adasından ayrı bir noktadır.',
    mapQuery: 'Clemens Point RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-rum-macfarlanes-ranch',
    nameTr: 'Aged Pirate Rum — MacFarlane\'s Ranch Demirci',
    nameEn: 'Aged Pirate Rum (MacFarlane\'s Ranch Blacksmith)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-austin',
    locationTr:
      'Hennigan\'s Stead — MacFarlane\'s Ranch merkezindeki demirci dükkanının (Blacksmith) yatak altı kilitli kutusu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP (Kalıcı İlerleme)',
    notesTr:
      'Epilogue\'da erişilebilir; çiftlik merkezindeki demirci yapısının içindeki yatağın altında kilitli kutuda durur.',
    mapQuery: 'MacFarlane\'s Ranch RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-rum-mercer-station',
    nameTr: 'Aged Pirate Rum — Mercer Station',
    nameEn: 'Aged Pirate Rum (Mercer Station)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-austin',
    locationTr:
      'Cholla Springs — Yanmış ve harap durumdaki Mercer Station tren istasyonunun pencere pervazı.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP (Kalıcı İlerleme)',
    notesTr:
      'Yıkık istasyon binasının pencere kenarında açıkta durur; Epilogue sonrası alınabilir.',
    mapQuery: 'Mercer Station RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Austin',
    ],
  },
  {
    id: 'wloot-elixir-rum-solomons-folly',
    nameTr: 'Aged Pirate Rum — Solomon\'s Folly Bodrumu',
    nameEn: 'Aged Pirate Rum (Solomon\'s Folly Basement)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-austin',
    locationTr:
      'Gaptooth Ridge — Benedict Point güneyindeki Solomon\'s Folly yanık çiftlik evinin bodrum rafı.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Stamina XP (Kalıcı İlerleme)',
    notesTr:
      'Del Lobo çetesini temizledikten sonra yanık evin bodrumuna inilerek raf üzerinden alınır.',
    mapQuery: 'Solomon\'s Folly RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Aged_Pirate_Rum',
      'https://rdr2map.com/',
    ],
  },

  // --- C) Ginseng Elixir (Health XP — 10 Nokta) ---
  {
    id: 'wloot-elixir-ginseng-millesani-claim',
    nameTr: 'Ginseng Elixir — Millesani Claim',
    nameEn: 'Ginseng Elixir (Millesani Claim)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'ambarino',
    locationTr:
      'Grizzlies West — Terk edilmiş Millesani Claim maden girişinin doğusundaki kulübe içindeki açık ahşap kasa.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Karlı dağ bölgesindeki maden girişinin yanındaki işçi kulübesinin içinde yer alır.',
    mapQuery: 'Millesani Claim RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-cotorra-tunnel',
    nameTr: 'Ginseng Elixir — Cotorra Springs Tüneli',
    nameEn: 'Ginseng Elixir (Cotorra Springs Tunnel)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Cotorra Springs altından geçen demiryolu tünelinin batı girişi kenarı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Demiryolu tüneli ağzının hemen yanındaki kaya/zemin köşesinde sabit olarak bulunur.',
    mapQuery: 'Cotorra Springs RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-six-point-cabin',
    nameTr: 'Ginseng Elixir — Six Point Cabin',
    nameEn: 'Ginseng Elixir (Six Point Cabin)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'Cumberland Forest — O\'Driscoll sığınağı Six Point Cabin ana kulübesi içindeki mutfak lavabosu üstü kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Bölüm 2 "Paying a Social Call" görevi sırasında veya serbest dolaşımda kulübeyi temizledikten sonra mutfaktan alınır.',
    mapQuery: 'Six Point Cabin RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://www.ign.com/wikis/red-dead-redemption-2/Six_Point_Cabin',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-twin-stack-wagon',
    nameTr: 'Ginseng Elixir — Twin Stack Pass Kırık Vagon',
    nameEn: 'Ginseng Elixir (Twin Stack Pass Wagon)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Twin Stack Pass ana yol ayrımının hemen kuzeydoğusundaki devrilmiş vagon altı kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Kırık yük vagonunun altındaki kilitli kutudadır; yakındaki kaya çıkıntısında ayrıca Aged Pirate Rum bulunur.',
    mapQuery: 'Twin Stack Pass RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-flatneck-binoculars',
    nameTr: 'Ginseng Elixir — Flatneck Station Dürbün Yanı',
    nameEn: 'Ginseng Elixir (Flatneck Station Binoculars)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Flatneck Station yakını, Mount Shann manzarasına bakan sahipsiz dürbünün bulunduğu ağaç arkası.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Tepedeki sehpa/dürbün noktasının hemen arkasındaki ağacın kök dibinde yerde durur.',
    mapQuery: 'Flatneck Station RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-dakota-island',
    nameTr: 'Ginseng Elixir — Dakota River Adacığı',
    nameEn: 'Ginseng Elixir (Dakota River Island)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Valentine doğusu, Lucky\'s Cabin yakınındaki Dakota River ortasında bulunan küçük adacıkta ölü ağaç dibi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Nehir ortasındaki küçük kayalık adaya atla veya yüzerek geçildiğinde ölü ağaç gövdesi yanındaki çalılıklarda görülür.',
    mapQuery: 'Dakota River Valentine RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-annesburg-lookout',
    nameTr: 'Ginseng Elixir — Annesburg Kuzeyi Gözetleme Kulesi',
    nameEn: 'Ginseng Elixir (Annesburg Fire Lookout Tower)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Annesburg kasabasının kuzeyindeki ahşap yangın gözetleme kulesinin (Fire Lookout Tower) en üst platformu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Orman içindeki ahşap gözetleme kulesinin merdivenlerinden en tepeye çıkılarak kasa/zemin kenarından alınır.',
    mapQuery: 'Annesburg RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://shackmaps.com/',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-saint-denis-ship',
    nameTr: 'Ginseng Elixir — Saint Denis Kargo Gemisi',
    nameEn: 'Ginseng Elixir (Saint Denis Cargo Ship)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'lemoyne',
    locationTr:
      'Bayou Nwa — Saint Denis limanında rıhtıma bağlı büyük kargo gemisinin (Maria Isabella) üst güvertesi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Limandaki kargo gemisinin güverte yük balyalarının arasında bulunur; yasak bölge uyarısına dikkat edilmelidir.',
    mapQuery: 'Saint Denis Docks RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-owanjila-dam',
    nameTr: 'Ginseng Elixir — Owanjila Barajı Batısı',
    nameEn: 'Ginseng Elixir (West of Owanjila Dam)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley — Owanjila Barajı\'nın hemen batısında, devrilmiş kütük ile büyük kaya arasındaki zemin.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Yerde kütük ve kaya arasında durur; barajın güneyindeki Special Bitters broşürüyle aynı bölgede toplanabilir.',
    mapQuery: 'Owanjila Dam RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://www.ign.com/wikis/red-dead-redemption-2/West_Elizabeth',
    ],
  },
  {
    id: 'wloot-elixir-ginseng-manzanita-post',
    nameTr: 'Ginseng Elixir — Manzanita Post Doğusu',
    nameEn: 'Ginseng Elixir (East of Manzanita Post)',
    collectibleType: 'world-loot',
    lootCategory: 'elixir',
    region: 'west-elizabeth',
    locationTr:
      'Tall Trees — Manzanita Post yerleşkesinin doğusunda, avlanmış asılı hayvanların yanındaki ahşap masa üstü.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '+25% Health XP (Kalıcı İlerleme)',
    notesTr:
      'Epilogue öncesinde Tall Trees bölgesindeki Pinkerton devriyeleri nedeniyle hızlı girip çıkmak veya Epilogue\'u beklemek daha güvenlidir.',
    mapQuery: 'Manzanita Post RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Ginseng_Elixir',
      'https://www.rdr2.org/guides/ginseng-elixir-locations/',
    ],
  },

  // =========================================================================
  // 5. KİLİTLİ KUTULAR & GİZLİ ZULALAR (lockbox-stash) — 13 Adet
  // =========================================================================
  {
    id: 'wloot-stash-adler-ranch-ruins',
    nameTr: 'Adler Çiftliği Yıkıntısı Kilitli Kutusu',
    nameEn: 'Adler Ranch Ruins Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'ambarino',
    locationTr:
      'Grizzlies West — Colter kuzeybatısındaki yanmış Adler Ranch çiftliği kalıntıları arası kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Platin Zincir Kolye / Altın Bilezik + Değerli Eşyalar',
    notesTr:
      'Bölüm 1 açılış görevinde ev yandıktan sonra Bölüm 2\'den itibaren yıkıntılar arasında kalan kilitli kutu açılabilir; ahşap kirişte ayrıca hile kodu yazılıdır.',
    mapQuery: 'Adler Ranch RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Adler_Ranch',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-stash-deadboot-creek-tree',
    nameTr: 'Deadboot Creek Oyuk Ağaç Zulası',
    nameEn: 'Deadboot Creek Hollow Tree Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'ambarino',
    locationTr:
      'Grizzlies West — Colter batısındaki donmuş Deadboot Creek vadisi boyunca yarı yıkık oyuk ağaç gövdesi içi kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Nakit Cüzdanları (Billfolds) + Miracle Tonic',
    notesTr:
      'Eagle Eye açıldığında oyuk ağaç gövdesi içinde parlar (yukarı şelale kampındaki muska sandığı M1 Ekipman sekmesinde yer alır, bu ayrı bir ağaç zulasıdır).',
    mapQuery: 'Deadboot Creek RDR2',
    sources: [
      'https://rdr2map.com/',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-stash-the-loft-basement',
    nameTr: 'The Loft Cephanelik Bodrumu ve Kutusu',
    nameEn: 'The Loft Basement Armory and Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Haritanın kuzeydoğusundaki The Loft gözetleme kulesinin arka dış merdiveninden inilen bodrum ve kule içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Tam Cephane Stoğu + Dinamit + Kilitli Kutu Değerlileri',
    notesTr:
      'Dış merdivenle inilen bodrumda tüm silah sınıfları için yüksek hızlı/ekspres cephane, dinamit ve erzak; içerideki sandıkta değerli eşyalar yer alır.',
    mapQuery: 'The Loft RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/The_Loft',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-stash-huron-glen-log',
    nameTr: 'Huron Glen Devrilmiş Kütük Zulası',
    nameEn: 'Huron Glen Fallen Log Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Huron Glen güneyi, Butcher Creek batısındaki terk edilmiş vagon yanındaki oyuk devrilmiş ağaç kütüğü altı kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Large Jewelry Bag ($50) + Billfold ($20)',
    notesTr:
      'Çatışmaya girmeden erken dönemde toplanabilen yüksek değerli gizli mücevher ve nakit zulasıdır.',
    mapQuery: 'Huron Glen RDR2',
    sources: [
      'https://rdr2map.com/',
      'https://www.ign.com/wikis/red-dead-redemption-2/Roanoke_Ridge',
    ],
  },
  {
    id: 'wloot-stash-kamassa-river-chest',
    nameTr: 'Kamassa River Ölü Ağaç Sandığı',
    nameEn: 'Kamassa River Dead Tree Chest',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Van Horn güneybatısı, eski kale dışındaki Kamassa River kıyısında ölü ağaç gövdesi yanındaki açık sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Large Jewelry Bag ($50) + Gümüş Cep Saati',
    notesTr:
      'Nehir kenarındaki kıyı şeridinde bulunur; kale içi M1 ganimetlerinden tamamen ayrı açık dünya sandığıdır.',
    mapQuery: 'Kamassa River Roanoke Ridge RDR2',
    sources: [
      'https://rdr2map.com/',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Hanover',
    ],
  },
  {
    id: 'wloot-stash-carmody-dell-stash',
    nameTr: 'Carmody Dell Çiftliği Şömine ve Yatak Altı Zulası',
    nameEn: 'Carmody Dell Hidden Stashes',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Emerald Ranch kuzeybatısındaki Carmody Dell çiftlik evi şöminesi ve üst kat yatak altı kilitli kutusu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '~$250–$400 Nakit + Altın Cep Saati + Platin Yüzük',
    notesTr:
      'Bölüm 2 "The Spines of America" görevinde veya serbest soygunda şömine içi nakit, çekmecelerde saat/yüzük ve üst kattaki ev sahibini sorgulayınca yatak altında ekstra $150 kasa açılır.',
    mapQuery: 'Carmody Dell RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Carmody_Dell',
      'https://www.ign.com/wikis/red-dead-redemption-2/The_Spines_of_America',
    ],
  },
  {
    id: 'wloot-stash-shady-belle-dock-shack',
    nameTr: 'Shady Belle Rıhtım Kulübesi Zulası',
    nameEn: 'Shady Belle Dock Shack Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Shady Belle malikânesi arkasında, rıhtım ve küçük mezarlık yanındaki kulübede bulunan kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Large Jewelry Bag ($50) + Nakit',
    notesTr:
      'Birkaç oyun günü sonra yeniden doğabilen sabit değerli kilitli kutudur; güneydoğudaki ahırlarda ayrıca Aged Pirate Rum yer alır.',
    mapQuery: 'Shady Belle RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Shady_Belle',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-diablo-ridge-furniture',
    nameTr: 'Diablo Ridge Mobilya Yığını Kilitli Kutusu',
    nameEn: 'Diablo Ridge Furniture Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley — Diablo Ridge kuzeyi, Wallace Station güneydoğusundaki keskin yol virajı kenarındaki terk edilmiş mobilya yığını altı kilitli kutu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Large Jewelry Bag ($50) + Para Kesesi + Tonik',
    notesTr:
      'Yol kenarındaki masa ve sandalye enkazının altındadır; bölgeden uzaklaşıp geri dönünce yenilenebilen meşhur mücevher kutusudur.',
    mapQuery: 'Diablo Ridge RDR2',
    sources: [
      'https://www.gamespot.com/games/red-dead-redemption-2/',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-hanging-dog-ranch',
    nameTr: 'Hanging Dog Ranch Çiftlik Evi Zulası',
    nameEn: 'Hanging Dog Ranch Upstairs Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley — Little Creek River kuzeyindeki O\'Driscoll ana karargâhı Hanging Dog Ranch 2 katlı evin üst kat ranza alanı kilitli kutusu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '~$110+ Nakit + Mücevher',
    notesTr:
      'Çete temizlendikten sonra alt kapı kilitliyse çatı/veranda üzerinden üst kat penceresinden girilerek ranza kenarındaki kilitli kutu açılır.',
    mapQuery: 'Hanging Dog Ranch RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Hanging_Dog_Ranch',
      'https://www.ign.com/wikis/red-dead-redemption-2/Hanging_Dog_Ranch',
    ],
  },
  {
    id: 'wloot-stash-solomons-folly',
    nameTr: 'Solomon\'s Folly Baca ve Bodrum Zulası',
    nameEn: 'Solomon\'s Folly Chimney and Basement Stash',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Gaptooth Ridge — Benedict Point güneyindeki Del Lobo sığınağı Solomon\'s Folly yanık çiftlik evinin bacası ve bodrumu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '1 Altın Parçası ($25) + Large Jewelry Bag ($50) + Nakit',
    notesTr:
      'PC/1.15+ sürümüyle eklenen Del Lobo sığınağındadır. Çatışma sonrası bacadaki gizli bölmede Gold Nugget ve mücevher kesesi, bodrumda ek nakit alınır.',
    mapQuery: 'Solomon\'s Folly RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Solomon%27s_Folly',
      'https://www.gtabase.com/red-dead-redemption-2/locations/solomons-folly',
    ],
  },
  {
    id: 'wloot-stash-rio-del-lobo-house',
    nameTr: 'Río del Lobo Evi Kilitli Kutusu',
    nameEn: 'Rio del Lobo House Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Rio Bravo / Gaptooth Ridge sınırı — Río del Lobo Rock yakınındaki küçük Río del Lobo House kulübesi içi kilitli kutu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Large Jewelry Bag ($50) / Düğün Yüzüğü + Nakit',
    notesTr:
      'Epilogue\'da New Austin keşfi sırasında kulübe içinden toplanan sabit değerli kutulardandır.',
    mapQuery: 'Rio del Lobo House RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/R%C3%ADo_del_Lobo_House',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-armadillo-west-ruin',
    nameTr: 'Riley\'s Charge Kuzeyi Yıkıntı Ek Bina Zulası',
    nameEn: 'Riley\'s Charge North Ruin Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Cholla Springs — Armadillo batısı ve Riley\'s Charge kuzeyindeki terk edilmiş yıkıntı ek bina içi kilitli kutu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Jewelry Bag + Nakit',
    notesTr:
      'Epilogue\'da erişilen çöl kalıntıları içindeki gizli kilitli kutudur; Eagle Eye ile duvar dibinde kolayca bulunur.',
    mapQuery: 'Riley\'s Charge RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Cholla_Springs',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-twin-rocks-hideout',
    nameTr: 'Twin Rocks Sığınağı Kilitli Kutusu',
    nameEn: 'Twin Rocks Hideout Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Cholla Springs — Armadillo kuzeydoğusundaki Del Lobo sığınağı Twin Rocks yapıları içi kilitli kutu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Nakit + Değerli Eşyalar + Cephane',
    notesTr:
      'Sığınaktaki Del Lobo haydutları temizlendikten sonra ahşap yapı içerisindeki kilitli kutudan alınır.',
    mapQuery: 'Twin Rocks RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Twin_Rocks',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Austin',
    ],
  },

  // =========================================================================
  // 6. SABİT ÖZEL DÜNYA NOKTALARI (special-spot) — 2 Adet
  // =========================================================================
  {
    id: 'wloot-spot-whiskey-tree',
    nameTr: 'Viski Ağacı (Şişe Bulmacası)',
    nameEn: 'The Whiskey Tree',
    collectibleType: 'world-loot',
    lootCategory: 'special-spot',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Dewberry Creek batısı, Flatneck Station ile Horseshoe Overlook arasındaki şişelerle süslü yalnız ağaç.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '1 Gold Nugget ($25) + Ginseng Elixir (+25% Health XP)',
    notesTr:
      'Eagle Eye açıldığında dallardan sarkan tek bir şişe altın renginde parlar; o şişeyi vurunca yere 1 Gold Nugget düşer. Ağacın ana gövde çatalında ayrıca Ginseng Elixir gizlidir.',
    mapQuery: 'Whiskey Tree RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/The_Heartlands',
      'https://www.powerpyx.com/red-dead-redemption-2-whiskey-tree-gold-nugget-location/',
    ],
  },
  {
    id: 'wloot-spot-cotorra-lower-boxcar',
    nameTr: 'Cotorra Springs Alt Tren Vagonu Sandığı',
    nameEn: 'Cotorra Springs Derailed Boxcar Chest',
    collectibleType: 'world-loot',
    lootCategory: 'special-spot',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Cotorra Springs güneybatısındaki tren enkazında vadi tabanında yatay duran vagon içi sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Large Jewelry Bag ($50) + Para Kesesi + Nakit',
    notesTr:
      'Dik vagondaki 2 Altın Külçesine ek olarak vadi tabanındaki yan yatmış vagonun açık kapısından girilince içindeki sandıktan yüksek değerli mücevher kesesi ve nakit çıkar.',
    mapQuery: 'Cotorra Springs train wreck RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Cotorra_Springs',
      'https://www.ign.com/wikis/red-dead-redemption-2/Gold_Bar_Locations',
    ],
  },
  {
    id: 'wloot-stash-barrow-lagoon-stump',
    nameTr: 'Barrow Lagoon Güney Kıyısı Oyuk Kütük Kutusu',
    nameEn: 'Barrow Lagoon South Shore Stump Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'ambarino',
    locationTr:
      'Grizzlies West — Donmuş Barrow Lagoon güney kıyısındaki kayalar arasında bulunan yüksek oyuk ağaç kütüğü içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Para Cüzdanları (Billfolds) + Miracle Tonic',
    notesTr:
      'High Stakes Hazine Haritası 3\'ü barındıran göl üstü kütük köprüsünden ayrıdır; güney kıyı kayalıklarındaki dik ağaç kütüğünün kovuğunda gizli kilitli kutu yer alır.',
    mapQuery: 'Barrow Lagoon RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Barrow_Lagoon',
      'https://www.ign.com/wikis/red-dead-redemption-2/Ambarino',
    ],
  },
  {
    id: 'wloot-stash-cumberland-ridge-skeleton',
    nameTr: 'Cumberland Forest Batı Sırtı İskelet Sandığı',
    nameEn: 'Cumberland Forest Ridge Skeleton Chest',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'Cumberland Forest — Carmody Dell kuzey-kuzeybatısı, Fort Wallace güneydoğusu sırtında yalnız ağaç ve iki iskelet yanındaki gömülmemiş sandık.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '1 Large Jewelry Bag ($50) + 2 Small Jewelry Bag + ~$40 Nakit',
    notesTr:
      'Tepede kürekler ve iki iskeletle işaretlenmiş küçük kazı alanında açıkta duran sandıktan yüksek miktarda mücevher ve para kesesi toplanır.',
    mapQuery: 'Cumberland Forest RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Cumberland_Forest',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-cumberland-mail-wagon',
    nameTr: 'Fort Wallace Güneybatısı Posta Arabası Kilitli Kutusu',
    nameEn: 'Cumberland Forest Abandoned Mail Wagon Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'Cumberland Forest — Fort Wallace güneybatısı ve Valentine kuzeybatısı orman yolunda devrilmiş terk edilmiş ABD Posta Arabası (U.S. Mail Wagon) içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '5 Koleksiyonluk Mektup (Miriam Wegner Dahil) + Erzak',
    notesTr:
      'Kilitli kutunun içinden Judge Finley, Henrietta Douglas, Saint Denis Times-Tribune, William Errington ve Emerald Ranch gizemini çözen Miriam Wegner mektupları çıkar (belgeler Belgeler Arşivi sekmesinde de takip edilir).',
    mapQuery: 'Fort Wallace RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Documents_in_Redemption_2',
      'https://www.gamespot.com/games/red-dead-redemption-2/',
    ],
  },
  {
    id: 'wloot-stash-lone-chimney-roanoke',
    nameTr: 'Roanoke Ridge Yalnız Baca Altın & Mücevher Zulası',
    nameEn: 'Roanoke Ridge Lone Chimney Stash',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Elysian Pool güneyi ve Butcher Creek kuzeybatısı arasında tek başına ayakta duran yanmış taş baca oyuğu.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: '1 Altın Parçası / Gold Nugget ($25) + Small Jewelry Bag',
    notesTr:
      'Yanmış kulübeden geriye kalan yalnız tuğla bacanın içindeki gizli bölmeyi arka arkaya iki kez arayarak hem Gold Nugget hem de mücevher kesesini alabilirsin.',
    mapQuery: 'Butcher Creek RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Roanoke_Ridge',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-kamassa-bridge-lockbox',
    nameTr: 'Kamassa River Ahşap Köprü Altı Kilitli Kutusu',
    nameEn: 'Kamassa River Wooden Bridge Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Elysian Pool güneyinde Kamassa River akıntısı üzerindeki küçük ahşap köprü ayaklarının altı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Coin Cup + Mücevher + Nakit',
    notesTr:
      'Dere yatağındaki küçük ahşap köprünün altına eğilip bakıldığında kirişler arasına gizlenmiş kilitli kutu görülür.',
    mapQuery: 'Elysian Pool RDR2',
    sources: [
      'https://rdr2map.com/',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Hanover',
    ],
  },
  {
    id: 'wloot-stash-oil-fields-wagon',
    nameTr: 'Heartland Oil Fields Doğu Kavşağı Kırık Vagon Zulası',
    nameEn: 'Heartland Oil Fields East Crossroads Wagon Stash',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'The Heartlands — Heartland Oil Fields petrol tesislerinin hemen doğusundaki yol kavşağı kenarında devrilmiş eski at arabası altı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Nakit + Cephane / Değerli Eşya',
    notesTr:
      'Ana yolun hemen kenarındaki kırık vagon enkazının altında kalan sabit erken dönem kasa noktasıdır.',
    mapQuery: 'Heartland Oil Fields RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Heartland_Oil_Fields',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-van-horn-north-shipwreck',
    nameTr: 'Van Horn Kuzey Kıyısı Batık Gemi ve Kıyı Kutuları',
    nameEn: 'Van Horn Coast Shipwreck Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Van Horn Trading Post kuzey kıyısında sulara yarı batmış eski gemi gövdesi ve kıyı kayalıkları.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Mücevher + Değerli Eşyalar + Cephane',
    notesTr:
      'Annesburg kuzeydoğusundaki Shark Tooth Trinket gemi enkazından ayrıdır; Van Horn hemen kuzeyindeki batık tekne içi sandık sabit ganimet verir.',
    mapQuery: 'Van Horn Trading Post RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Van_Horn_Trading_Post',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-shady-belle-mausoleum',
    nameTr: 'Shady Belle Aile Mozolesi Kilitli Kutusu',
    nameEn: 'Shady Belle Family Mausoleum Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'lemoyne',
    locationTr:
      'Scarlett Meadows — Shady Belle ana konağının güneydoğusundaki küçük aile mezarlığı ve taş mozole içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Large Jewelry Bag ($50) + Para Cüzdanı (Billfold)',
    notesTr:
      'Rıhtım kulübesinden ayrı olarak mezarlıktaki küçük taş mozole içinde yer alır; kutu kapağı kapatılıp birkaç gün sonra dönülünce ganimeti yenilenir.',
    mapQuery: 'Shady Belle RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Shady_Belle',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-bluewater-bridge-skeleton',
    nameTr: 'Bluewater Marsh Sınırı Köprü Altı İskelet Sandığı',
    nameEn: 'Bluewater Marsh Bridge Skeleton Chest',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'lemoyne',
    locationTr:
      'Bluewater Marsh — Pleasance doğusundan Bluewater Marsh sınırına geçen ahşap yol köprüsünün altı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Coin Cup + Para Kesesi + Tonik',
    notesTr:
      'Köprünün altında ölü bir timsah ve insan iskeletinin hemen yanında yarı toprağa gömülü kilitli sandık yer alır.',
    mapQuery: 'Bluewater Marsh RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Bluewater_Marsh',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-montos-rest-wagon',
    nameTr: 'Monto\'s Rest Kaza Yapmış At Arabası Kilitli Kutusu',
    nameEn: 'Monto\'s Rest Crashed Wagon Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley — Strawberry kuzeydoğusundaki Monto\'s Rest uçurumu dibine yuvarlanmış kaza yapmış at arabası içi.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Wedding Certificate + Large Jewelry Bag / Değerli Eşyalar',
    notesTr:
      'Jim\'in cesedindeki kaçırılabilir Gelin Fotoğrafından (doc-13) ayrı olarak kaza arabasındaki kilitli kutuda evlilik cüzdanı ve mücevher kesesi bulunur.',
    mapQuery: 'Monto\'s Rest RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Monto%27s_Rest',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-bards-crossing-cliff',
    nameTr: 'Bard\'s Crossing Kıyı Kayalık Sandığı',
    nameEn: 'Bard\'s Crossing Cliffside Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'west-elizabeth',
    locationTr:
      'Big Valley / Great Plains sınırı — Bard\'s Crossing tren köprüsü batı yakası kıyı kayalıkları altındaki kaya çıkıntısı.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Değerli Eşyalar + Nakit',
    notesTr:
      'Patikadan aşağı kıyı kayalıklarına dikkatlice inilerek büyük kaya çıkıntısının altındaki gizli kilitli sandık açılır.',
    mapQuery: 'Bard\'s Crossing RDR2',
    sources: [
      'https://www.ign.com/wikis/red-dead-redemption-2/West_Elizabeth',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-fort-mercer-chests',
    nameTr: 'Fort Mercer Kalesi Ganimet ve Para Sandıkları',
    nameEn: 'Fort Mercer Strongboxes & Loot Chests',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Rio Bravo — Del Lobo sığınağı Fort Mercer kalesinin avlu odaları, ahır bölümü ve üst ahşap balkonlarındaki çoklu sandıklar.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: '$50–$100+ Toplam Nakit + Değerli Eşyalar',
    notesTr:
      'Epilogue\'da Del Lobo sığınağı temizlendikten sonra kalenin alt ve üst katlarındaki tüm odalarda birden fazla kilitli kutu ve para sandığı toplanabilir (kuzeybatı köşede ayrıca Valerian Root vardır).',
    mapQuery: 'Fort Mercer RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Fort_Mercer',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Austin',
    ],
  },
  {
    id: 'wloot-stash-tumbleweed-chests',
    nameTr: 'Tumbleweed Konak ve Şerif Çevresi Sandıkları',
    nameEn: 'Tumbleweed Mansion & Town Chests',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Gaptooth Ridge — Tumbleweed kasabasındaki eski tepe konağı, terk edilmiş yapılar ve ahır içindeki sabit sandıklar.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Nakit + Altın/Gümüş Cep Saati + Değerli Eşyalar',
    notesTr:
      'Epilogue\'da erişilir; kasaba içi ve tepedeki eski konak odalarında çok sayıda kilitli kutu ve cep saati/nakit sandığı bulunur (yakalanmamaya dikkat).',
    mapQuery: 'Tumbleweed RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Tumbleweed',
      'https://rdr2map.com/',
    ],
  },
  {
    id: 'wloot-stash-pikes-basin-hideout',
    nameTr: 'Pike\'s Basin Kanyonu Del Lobo Lider Sandığı',
    nameEn: 'Pike\'s Basin Del Lobo Leader Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Hennigan\'s Stead — MacFarlane\'s Ranch kuzeyindeki Pike\'s Basin kanyonunun en üst kampındaki lider çadırı.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Nakit + Mücevher / Değerli Eşyalar',
    notesTr:
      'Epilogue\'da kanyonu tutan Del Lobo çetesi temizlendikten sonra en dip tepe çadırının içindeki kilitli kutudan alınır.',
    mapQuery: 'Pike\'s Basin RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Pike%27s_Basin',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Austin',
    ],
  },
  {
    id: 'wloot-stash-gaptooth-breach-office',
    nameTr: 'Gaptooth Breach Maden İdari Kulübesi Kutusu',
    nameEn: 'Gaptooth Breach Office Shack Lockbox',
    collectibleType: 'world-loot',
    lootCategory: 'lockbox-stash',
    region: 'new-austin',
    locationTr:
      'Gaptooth Ridge — Gaptooth Breach maden yerleşkesindeki işçi/idari kulübe içi masa ve yatak altı kilitli kutu.',
    chapter: 'ep1',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Nakit + Değerli Eşyalar + Maden Erzağı',
    notesTr:
      'Dış merdiven altındaki Turtle Shell Trinket sandığından (M1 Ekipman) ayrıdır; Epilogue\'da maden Del Lobo sığınağı temizlenince iç odalardan toplanır.',
    mapQuery: 'Gaptooth Breach RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Gaptooth_Breach',
      'https://www.ign.com/wikis/red-dead-redemption-2/New_Austin',
    ],
  },
  {
    id: 'wloot-spot-witchs-cauldron',
    nameTr: 'Cadı Kazanı (Gizemli Sıvı Kulübesi)',
    nameEn: 'The Witch\'s Cauldron',
    collectibleType: 'world-loot',
    lootCategory: 'special-spot',
    region: 'ambarino',
    locationTr:
      'Grizzlies East — Haritada "AMBARINO" yazısındaki "N" harfinin hemen kuzeyindeki ormanlık yamaçta derme çatma açık kulübe.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Tüm Çekirdekleri Tam Doldurma/Güçlendirme (Tek Seferlik)',
    notesTr:
      'Resmi 50 Günlük Çizimine (POI) dahil olmayan benzersiz özel dünya noktasıdır. Kazandaki sıvıyı içince Arthur/John bayılıp ormanda uyanır ve tüm çekirdekleri yenilenir (oyunda 1 kez içilebilir); kulübede ayrıca Moonshine, Snake Oil ve kuzgun bulunur.',
    mapQuery: 'Witch\'s Cauldron RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Witch%27s_Cauldron',
      'https://www.ign.com/wikis/red-dead-redemption-2/Easter_Eggs_and_Secrets',
    ],
  },
  {
    id: 'wloot-spot-poor-joes-treehouse',
    nameTr: 'Ormanın Kralı Ağaç Evi (Poor Joe\'s Treehouse)',
    nameEn: 'Poor Joe\'s Treehouse',
    collectibleType: 'world-loot',
    lootCategory: 'special-spot',
    region: 'new-hanover',
    locationTr:
      'Roanoke Ridge — Annesburg kuzeydoğusu / Doverhill batısındaki ormanda yüksek ağaç dalları arasına kurulmuş ahşap platform.',
    chapter: 'ch2',
    missable: false,
    missableNoteTr: null,
    rewardTr: 'Benzersiz Özel Keşif / Diyalog Noktası',
    notesTr:
      'Resmi 50 POI veya kulübe listesinde yer almayan özel keşif noktasıdır; kendini "Ormanın Kralı" ilan eden Poor Joe ile diyalog ve ağaç platformu gözlemlenebilir.',
    mapQuery: 'King of the Forest RDR2',
    sources: [
      'https://reddead.fandom.com/wiki/Poor_Joe',
      'https://www.ign.com/wikis/red-dead-redemption-2/Easter_Eggs_and_Secrets',
    ],
  },
];
