import {
  EquipmentEntry,
  FishEntry,
  GangEntry,
  HorseBreedEntry,
  PlantEntry,
  WeaponEntry,
} from '../types/checklist';

export const EQUIPMENT: EquipmentEntry[] = [
  {
    "id": "eq-tool-lasso",
    "nameTr": "Kement",
    "nameEn": "Lasso",
    "group": "tools",
    "locationTr": "Bölüm 1 başından itibaren çantada.",
    "region": "various"
  },
  {
    "id": "eq-tool-binoculars",
    "nameTr": "Dürbün",
    "nameEn": "Binoculars",
    "group": "tools",
    "locationTr": "Bölüm 1 başından itibaren çantada (hayvan incelemek için kritik).",
    "region": "various"
  },
  {
    "id": "eq-tool-fishing-rod",
    "nameTr": "Olta",
    "nameEn": "Fishing Rod",
    "group": "tools",
    "locationTr": "Bölüm 2 'A Fisher of Men' görevinde otomatik açılır.",
    "region": "new-hanover"
  },
  {
    "id": "eq-tool-electric-lantern",
    "nameTr": "Elektrikli Fener",
    "nameEn": "Electric Lantern",
    "group": "tools",
    "locationTr": "Yabancı Görevi 'A Bright Bouncing Boy' (Marko Dragic) sonunda laboratuvardan alınır (kırmızı ışık robotu gösterir!).",
    "region": "new-hanover"
  },
  {
    "id": "eq-tool-old-lantern",
    "nameTr": "Eski Fener",
    "nameEn": "Old Lantern",
    "group": "tools",
    "locationTr": "Bölüm 1 başından itibaren çantada.",
    "region": "various"
  },
  {
    "id": "eq-tool-camera",
    "nameTr": "Fotoğraf Makinesi",
    "nameEn": "Camera",
    "group": "tools",
    "locationTr": "Bölüm 2 'The Noblest of Men, and a Woman' (Valentine barı) başlangıcında alınır.",
    "region": "new-hanover"
  },
  {
    "id": "eq-gunsmith-upgraded-gun-belt",
    "nameTr": "Geliştirilmiş Silah Kemeri",
    "nameEn": "Upgraded Gun Belt",
    "group": "gunsmith",
    "locationTr": "Herhangi bir Silahçıdan (Gunsmith) satın alınır. Mühimmat kapasitesini artırır.",
    "region": "various"
  },
  {
    "id": "eq-gunsmith-upgraded-holster",
    "nameTr": "Geliştirilmiş Tabanca Kılıfı",
    "nameEn": "Upgraded Holster",
    "group": "gunsmith",
    "locationTr": "Herhangi bir Silahçıdan satın alınır. Silah bozulmasını %20 azaltır.",
    "region": "various"
  },
  {
    "id": "eq-gunsmith-upgraded-off-hand-holster",
    "nameTr": "Geliştirilmiş İkinci Tabanca Kılıfı",
    "nameEn": "Upgraded Off-Hand Holster",
    "group": "gunsmith",
    "locationTr": "Bölüm 2 'Blessed are the Meek?' (Micah) sonrası Silahçıdan satın alınır.",
    "region": "various"
  },
  {
    "id": "eq-gunsmith-upgraded-bandolier",
    "nameTr": "Geliştirilmiş Mermi Kemeri",
    "nameEn": "Upgraded Bandolier",
    "group": "gunsmith",
    "locationTr": "Herhangi bir Silahçıdan satın alınır. Tüfek/Repeater cephane kapasitesini artırır.",
    "region": "various"
  },
  {
    "id": "eq-satchel-materials-satchel",
    "nameTr": "Malzeme Çantası",
    "nameEn": "Materials Satchel",
    "group": "satchels",
    "locationTr": "Pearson üretimi (Bölüm 2–4) veya Epilogue'da Fence.",
    "region": "new-hanover"
  },
  {
    "id": "eq-satchel-tonics-satchel",
    "nameTr": "Tonik Çantası",
    "nameEn": "Tonics Satchel",
    "group": "satchels",
    "locationTr": "Pearson üretimi (Bölüm 2–4) veya Epilogue'da Fence.",
    "region": "new-hanover"
  },
  {
    "id": "eq-satchel-ingredients-satchel",
    "nameTr": "Ot ve Malzeme Çantası",
    "nameEn": "Ingredients Satchel",
    "group": "satchels",
    "locationTr": "Pearson üretimi (Bölüm 2–4) veya Epilogue'da Fence.",
    "region": "new-hanover"
  },
  {
    "id": "eq-satchel-kit-satchel",
    "nameTr": "Teçhizat Çantası",
    "nameEn": "Kit Satchel",
    "group": "satchels",
    "locationTr": "Pearson üretimi (Bölüm 2–4) veya Epilogue'da Fence.",
    "region": "new-hanover"
  },
  {
    "id": "eq-satchel-valuables-satchel",
    "nameTr": "Değerli Eşya Çantası",
    "nameEn": "Valuables Satchel",
    "group": "satchels",
    "locationTr": "Pearson üretimi (Bölüm 2–4) veya Epilogue'da Fence.",
    "region": "new-hanover"
  },
  {
    "id": "eq-satchel-provisions-satchel",
    "nameTr": "Erzak Çantası",
    "nameEn": "Provisions Satchel",
    "group": "satchels",
    "locationTr": "Pearson üretimi (Bölüm 2–4) veya Epilogue'da Fence.",
    "region": "new-hanover"
  },
  {
    "id": "eq-satchel-legend-of-the-east-satchel",
    "nameTr": "Doğu'nun Efsanesi Çantası",
    "nameEn": "Legend of the East Satchel",
    "group": "satchels",
    "locationTr": "Önceki 6 çantayı bitirince Pearson üretimi — her eşyadan 99 taşıma kapasitesi!",
    "region": "new-hanover"
  },
  {
    "id": "eq-trinket-alligator-tooth-talisman",
    "nameTr": "Timsah Dişi Tılsımı",
    "nameEn": "Alligator Tooth Talisman",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Timsah Dişi + Eski İç Savaş Kelepçesi (1 Sigara Kartı seti!) + Altın Eklemli Bilezik.",
    "effectTr": "Dead Eye çekirdek tüketimini %10 azaltır.",
    "region": "lemoyne",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Vintage Civil War Handcuffs: 12'lik herhangi bir Sigara Kartı setini tamamlayıp postalayınca posta yoluyla gelir."
  },
  {
    "id": "eq-trinket-bear-claw-talisman",
    "nameTr": "Ayı Pençesi Tılsımı",
    "nameEn": "Bear Claw Talisman",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Ayı Pençesi + Gümüş Zincir Bilezik + Kuvars Parçası (1 Dinozor Kemiği!).",
    "effectTr": "Sağlık çekirdeği tüketimini %10 azaltır.",
    "region": "ambarino",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Quartz Chunk: İlk Dinozor Kemiğini postalayınca posta yoluyla gelir — sakın Fence'e satma!"
  },
  {
    "id": "eq-trinket-bison-horn-talisman",
    "nameTr": "Bizon Boynuzu Tılsımı",
    "nameEn": "Bison Horn Talisman",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Beyaz Bizon Boynuzu + Abalone Kabuğu Parçası (Rhodes eski ev) + Gümüş Küpe.",
    "effectTr": "Dayanıklılık (Stamina) çekirdeği tüketimini %10 azaltır.",
    "region": "ambarino",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Abalone Shell Fragment: Rhodes kuzeyindeki terk edilmiş Radley's House güney odası çalışma masası üzerinde (kilitli kutuda değil, açıkta!)."
  },
  {
    "id": "eq-trinket-boar-tusk-talisman",
    "nameTr": "Yaban Domuzu Dişi Tılsımı",
    "nameEn": "Boar Tusk Talisman",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Domuz Dişi + Kobalt Taşlaşmış Ağaç (Lake Isabella KB) + Altın Küpe.",
    "effectTr": "At sağlık & stamina tüketimini %10 azaltır.",
    "region": "lemoyne",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Cobalt Petrified Wood: Lake Isabella kuzeybatı kıyısında kaya çıkıntısı altındaki devrilmiş at arabası ve donmuş ceset yanındaki sandıkta."
  },
  {
    "id": "eq-trinket-raven-claw-talisman",
    "nameTr": "Kuzgun Pençesi Tılsımı",
    "nameEn": "Raven Claw Talisman",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Eski Pirinç Pusula (Francis Sinclair kulübesi — 10 Kaya Oyması!).",
    "effectTr": "Tüm silahların yıpranmasını %20 yavaşlatır.",
    "region": "west-elizabeth",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Old Brass Compass: 10 Kaya Oymasını (Rock Carvings) postaladıktan sonra Francis Sinclair'in kulübesine (Strawberry KB) geri dönünce masa üzerinden alınır."
  },
  {
    "id": "eq-trinket-beaver-tooth-trinket",
    "nameTr": "Kunduz Dişi Muskası",
    "nameEn": "Beaver Tooth Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Kunduz Dişi.",
    "effectTr": "Silah bozulmasını %10 yavaşlatır.",
    "region": "new-hanover",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-buck-antler-trinket",
    "nameTr": "Erkek Geyik Boynuzu Muskası",
    "nameEn": "Buck Antler Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Erkek Geyik Boynuzu — İLK YAPILMASI GEREKEN MUSKA!",
    "effectTr": "Hayvan yüzerken daha yüksek yıldızlı (3★) post elde etme şansını ciddi oranda artırır!",
    "region": "west-elizabeth",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-cougar-fang-trinket",
    "nameTr": "Puma Dişi Muskası",
    "nameEn": "Cougar Fang Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Puma Dişi (New Austin — Epilogue).",
    "effectTr": "Dayanıklılık XP kazanımını %10 artırır.",
    "region": "new-austin",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-coyote-fang-trinket",
    "nameTr": "Çakal Dişi Muskası",
    "nameEn": "Coyote Fang Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Çakal Dişi.",
    "effectTr": "Dead Eye XP kazanımını %10 artırır.",
    "region": "lemoyne",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-elk-antler-trinket",
    "nameTr": "Kanada Geyiği Boynuzu Muskası",
    "nameEn": "Elk Antler Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Elk Boynuzu.",
    "effectTr": "Yağmadan kazanılan parayı %10 artırır.",
    "region": "new-hanover",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-fox-claw-trinket",
    "nameTr": "Tilki Pençesi Muskası",
    "nameEn": "Fox Claw Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Tilki Pençesi.",
    "effectTr": "Kartal Gözü (Eagle Eye) süresini +5 saniye uzatır.",
    "region": "lemoyne",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-lions-paw-trinket",
    "nameTr": "Aslan Pençesi Muskası",
    "nameEn": "Lion's Paw Trinket",
    "group": "trinkets",
    "locationTr": "Yabancı Görevi 'He's British, of Course IV' sonunda Aslanı öldürüp pençesini MUTLAKA yağmala, Fence'de üret!",
    "effectTr": "Dayanıklılık (Stamina) XP kazanımını %10 artırır.",
    "region": "lemoyne",
    "missable": true,
    "missableNoteTr": "KAÇIRILABİLİR! 'He's British, of Course IV' görevinde Aslanı kestikten sonra pençeyi yağmalamadan çıkma!"
  },
  {
    "id": "eq-trinket-moose-antler-trinket",
    "nameTr": "Sığın Boynuzu Muskası",
    "nameEn": "Moose Antler Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Sığın (Moose) Boynuzu.",
    "effectTr": "Sağlık XP kazanımını %10 artırır.",
    "region": "new-hanover",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-panthers-eye-trinket",
    "nameTr": "Panter Gözü Muskası",
    "nameEn": "Panther's Eye Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Giaguaro Panteri Gözü (Master Hunter 10!).",
    "effectTr": "Dead Eye çubuğunun tükenme hızını %10 yavaşlatır.",
    "region": "lemoyne",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-pronghorn-horn-trinket",
    "nameTr": "Antilop Boynuzu Muskası",
    "nameEn": "Pronghorn Horn Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Antilop Boynuzu (New Austin — Epilogue).",
    "effectTr": "At sırtındaki hayvan leşlerinin çürümesini kalıcı olarak durdurur!",
    "region": "new-austin",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-ram-horn-trinket",
    "nameTr": "Koç Boynuzu Muskası",
    "nameEn": "Ram Horn Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Bighorn Koç Boynuzu.",
    "effectTr": "Kekik, Kekikotu (Oregano) ve Yabani Nane toplarken miktarı 2 katına çıkarır.",
    "region": "ambarino",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-tatanka-bison-horn-trinket",
    "nameTr": "Tatanka Bizonu Boynuzu Muskası",
    "nameEn": "Tatanka Bison Horn Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Tatanka Bizon Boynuzu (New Austin — Epilogue).",
    "effectTr": "Yakın dövüşte alınan hasarı %10 azaltır.",
    "region": "new-austin",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-wolf-heart-trinket",
    "nameTr": "Kurt Kalbi Muskası",
    "nameEn": "Wolf Heart Trinket",
    "group": "trinkets",
    "locationTr": "Fence üretimi: Efsanevi Kurt Kalbi.",
    "effectTr": "Sarhoş olmak için gereken içki miktarını 2 katına çıkarır.",
    "region": "ambarino",
    "missable": false,
    "missableNoteTr": null
  },
  {
    "id": "eq-trinket-owl-feather-trinket",
    "nameTr": "Baykuş Tüyü Muskası (KAÇIRILABİLİR!)",
    "nameEn": "Owl Feather Trinket",
    "group": "trinkets",
    "locationTr": "Bölüm 6 'Archeology for Beginners' görevinde TEK BİR ASKER BİLE ÖLDÜRMEDEN emanetleri al -> Rains Fall hediye eder!",
    "effectTr": "Sağlık, Stamina ve Dead Eye çekirdeklerinin tüketimini %15 azaltır.",
    "region": "ambarino",
    "missable": true,
    "missableNoteTr": "KRİTİK KAÇIRILABİLİR! 'Archeology for Beginners' görevinde kimseyi öldürmeden gizlice kalıntıları al!"
  },
  {
    "id": "eq-trinket-cat-eye-trinket",
    "nameTr": "Kedi Gözü Muskası (PC/1.15+)",
    "nameEn": "Cat Eye Trinket",
    "group": "trinkets",
    "locationTr": "Flat Iron Lake güneyindeki küçük adada (Braithwaite Manor batısı) kilitli sandık.",
    "effectTr": "Güçlendirici toniklerin etki süresini %20 uzatır.",
    "region": "lemoyne",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Flat Iron Lake'in en güneyindeki küçük adanın (Braithwaite Manor batısı) batı kıyısındaki içki kasaları ve kürk battaniye yanındaki kilitli sandıkta."
  },
  {
    "id": "eq-trinket-crow-beak-trinket",
    "nameTr": "Karga Gagası Muskası (PC/1.15+)",
    "nameEn": "Crow Beak Trinket",
    "group": "trinkets",
    "locationTr": "Elemental Trail Hazine Haritası son ödülü — Coot's Chapel (Armadillo güneydoğusu, Cholla Springs) batı mezarlığı haç yanı taş altı (Epilogue).",
    "effectTr": "Yağmadan elde edilen cephaneyi %10 artırır.",
    "region": "new-austin",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Aynı gömüde 1 Gold Bar ($500) da bulunur."
  },
  {
    "id": "eq-trinket-hawk-talon-trinket",
    "nameTr": "Şahin Pençesi Muskası (PC/1.15+)",
    "nameEn": "Hawk Talon Trinket",
    "group": "trinkets",
    "locationTr": "Deadboot Creek (Colter batısı, donmuş dere) yanındaki küçük kilitli sandık.",
    "effectTr": "Yay gererken Stamina tüketimini %30 azaltır.",
    "region": "ambarino",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Colter batısındaki Deadboot Creek şelalesinin üst tarafındaki terk edilmiş kamp alanındaki küçük kilitli sandıkta."
  },
  {
    "id": "eq-trinket-shark-tooth-trinket",
    "nameTr": "Köpekbalığı Dişi Muskası (PC/1.15+)",
    "nameEn": "Shark Tooth Trinket",
    "group": "trinkets",
    "locationTr": "Annesburg kuzeydoğu kıyısında, haritanın en doğusundaki gemi enkazı yanındaki sandık.",
    "effectTr": "At bağı (Horse Bonding) XP kazanımını %10 artırır.",
    "region": "new-hanover",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Annesburg kuzeydoğu kıyısında (haritanın en doğusu) karaya vurmuş gemi enkazı yanındaki kilitli sandıkta."
  },
  {
    "id": "eq-trinket-turtle-shell-trinket",
    "nameTr": "Kaplumbağa Kabuğu Muskası (PC/1.15+)",
    "nameEn": "Turtle Shell Trinket",
    "group": "trinkets",
    "locationTr": "Gaptooth Breach madeni girişindeki gizli sandık (New Austin — Epilogue).",
    "effectTr": "Sağlık yenilenme hızını %10 artırır.",
    "region": "new-austin",
    "missable": false,
    "missableNoteTr": null,
    "notesTr": "Gaptooth Breach madenindeki en büyük binanın arkasında, ahşap dış merdivenlerin altındaki kilitli sandıkta."
  },
  {
    "id": "eq-reinf-bandit-bandolier",
    "nameTr": "Haydut Mermi Kemeri",
    "nameEn": "Bandit Bandolier",
    "group": "reinforced",
    "locationTr": "Haydut (Bandit) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-bandit-gun-belt",
    "nameTr": "Haydut Silah Kemeri",
    "nameEn": "Bandit Gun Belt",
    "group": "reinforced",
    "locationTr": "Haydut (Bandit) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-bandit-holster",
    "nameTr": "Haydut Tabanca Kılıfı",
    "nameEn": "Bandit Holster",
    "group": "reinforced",
    "locationTr": "Haydut (Bandit) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-bandit-off-hand-holster",
    "nameTr": "Haydut İkinci Tabanca Kılıfı",
    "nameEn": "Bandit Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Haydut (Bandit) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-explorer-bandolier",
    "nameTr": "Kaşif Mermi Kemeri",
    "nameEn": "Explorer Bandolier",
    "group": "reinforced",
    "locationTr": "Kaşif (Explorer) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-explorer-gun-belt",
    "nameTr": "Kaşif Silah Kemeri",
    "nameEn": "Explorer Gun Belt",
    "group": "reinforced",
    "locationTr": "Kaşif (Explorer) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-explorer-holster",
    "nameTr": "Kaşif Tabanca Kılıfı",
    "nameEn": "Explorer Holster",
    "group": "reinforced",
    "locationTr": "Kaşif (Explorer) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-explorer-off-hand-holster",
    "nameTr": "Kaşif İkinci Tabanca Kılıfı",
    "nameEn": "Explorer Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Kaşif (Explorer) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-gambler-bandolier",
    "nameTr": "Kumarbaz Mermi Kemeri",
    "nameEn": "Gambler Bandolier",
    "group": "reinforced",
    "locationTr": "Kumarbaz (Gambler) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-gambler-gun-belt",
    "nameTr": "Kumarbaz Silah Kemeri",
    "nameEn": "Gambler Gun Belt",
    "group": "reinforced",
    "locationTr": "Kumarbaz (Gambler) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-gambler-holster",
    "nameTr": "Kumarbaz Tabanca Kılıfı",
    "nameEn": "Gambler Holster",
    "group": "reinforced",
    "locationTr": "Kumarbaz (Gambler) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-gambler-off-hand-holster",
    "nameTr": "Kumarbaz İkinci Tabanca Kılıfı",
    "nameEn": "Gambler Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Kumarbaz (Gambler) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-herbalist-bandolier",
    "nameTr": "Bitkibilimci Mermi Kemeri",
    "nameEn": "Herbalist Bandolier",
    "group": "reinforced",
    "locationTr": "Bitkibilimci (Herbalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-herbalist-gun-belt",
    "nameTr": "Bitkibilimci Silah Kemeri",
    "nameEn": "Herbalist Gun Belt",
    "group": "reinforced",
    "locationTr": "Bitkibilimci (Herbalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-herbalist-holster",
    "nameTr": "Bitkibilimci Tabanca Kılıfı",
    "nameEn": "Herbalist Holster",
    "group": "reinforced",
    "locationTr": "Bitkibilimci (Herbalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-herbalist-off-hand-holster",
    "nameTr": "Bitkibilimci İkinci Tabanca Kılıfı",
    "nameEn": "Herbalist Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Bitkibilimci (Herbalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-horseman-bandolier",
    "nameTr": "Binici Mermi Kemeri",
    "nameEn": "Horseman Bandolier",
    "group": "reinforced",
    "locationTr": "Binici (Horseman) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-horseman-gun-belt",
    "nameTr": "Binici Silah Kemeri",
    "nameEn": "Horseman Gun Belt",
    "group": "reinforced",
    "locationTr": "Binici (Horseman) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-horseman-holster",
    "nameTr": "Binici Tabanca Kılıfı",
    "nameEn": "Horseman Holster",
    "group": "reinforced",
    "locationTr": "Binici (Horseman) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-horseman-off-hand-holster",
    "nameTr": "Binici İkinci Tabanca Kılıfı",
    "nameEn": "Horseman Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Binici (Horseman) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-master-hunter-bandolier",
    "nameTr": "Usta Avcı Mermi Kemeri",
    "nameEn": "Master Hunter Bandolier",
    "group": "reinforced",
    "locationTr": "Usta Avcı (Master Hunter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-master-hunter-gun-belt",
    "nameTr": "Usta Avcı Silah Kemeri",
    "nameEn": "Master Hunter Gun Belt",
    "group": "reinforced",
    "locationTr": "Usta Avcı (Master Hunter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-master-hunter-holster",
    "nameTr": "Usta Avcı Tabanca Kılıfı",
    "nameEn": "Master Hunter Holster",
    "group": "reinforced",
    "locationTr": "Usta Avcı (Master Hunter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-master-hunter-off-hand-holster",
    "nameTr": "Usta Avcı İkinci Tabanca Kılıfı",
    "nameEn": "Master Hunter Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Usta Avcı (Master Hunter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-sharpshooter-bandolier",
    "nameTr": "Keskin Nişancı Mermi Kemeri",
    "nameEn": "Sharpshooter Bandolier",
    "group": "reinforced",
    "locationTr": "Keskin Nişancı (Sharpshooter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-sharpshooter-gun-belt",
    "nameTr": "Keskin Nişancı Silah Kemeri",
    "nameEn": "Sharpshooter Gun Belt",
    "group": "reinforced",
    "locationTr": "Keskin Nişancı (Sharpshooter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-sharpshooter-holster",
    "nameTr": "Keskin Nişancı Tabanca Kılıfı",
    "nameEn": "Sharpshooter Holster",
    "group": "reinforced",
    "locationTr": "Keskin Nişancı (Sharpshooter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-sharpshooter-off-hand-holster",
    "nameTr": "Keskin Nişancı İkinci Tabanca Kılıfı",
    "nameEn": "Sharpshooter Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Keskin Nişancı (Sharpshooter) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-survivalist-bandolier",
    "nameTr": "Hayatta Kalma Mermi Kemeri",
    "nameEn": "Survivalist Bandolier",
    "group": "reinforced",
    "locationTr": "Hayatta Kalma (Survivalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-survivalist-gun-belt",
    "nameTr": "Hayatta Kalma Silah Kemeri",
    "nameEn": "Survivalist Gun Belt",
    "group": "reinforced",
    "locationTr": "Hayatta Kalma (Survivalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-survivalist-holster",
    "nameTr": "Hayatta Kalma Tabanca Kılıfı",
    "nameEn": "Survivalist Holster",
    "group": "reinforced",
    "locationTr": "Hayatta Kalma (Survivalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-survivalist-off-hand-holster",
    "nameTr": "Hayatta Kalma İkinci Tabanca Kılıfı",
    "nameEn": "Survivalist Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Hayatta Kalma (Survivalist) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-weapons-expert-bandolier",
    "nameTr": "Silah Uzmanı Mermi Kemeri",
    "nameEn": "Weapons Expert Bandolier",
    "group": "reinforced",
    "locationTr": "Silah Uzmanı (Weapons Expert) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-weapons-expert-gun-belt",
    "nameTr": "Silah Uzmanı Silah Kemeri",
    "nameEn": "Weapons Expert Gun Belt",
    "group": "reinforced",
    "locationTr": "Silah Uzmanı (Weapons Expert) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-weapons-expert-holster",
    "nameTr": "Silah Uzmanı Tabanca Kılıfı",
    "nameEn": "Weapons Expert Holster",
    "group": "reinforced",
    "locationTr": "Silah Uzmanı (Weapons Expert) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  },
  {
    "id": "eq-reinf-weapons-expert-off-hand-holster",
    "nameTr": "Silah Uzmanı İkinci Tabanca Kılıfı",
    "nameEn": "Weapons Expert Off-Hand Holster",
    "group": "reinforced",
    "locationTr": "Silah Uzmanı (Weapons Expert) Mücadele aşamalarını tamamlayıp Tuzakçıdan (Trapper) satın al.",
    "region": "various"
  }
];

export const FISH: FishEntry[] = [
  {
    "id": "fish-bluegill",
    "nameTr": "Mavi Solungaçlı Balık",
    "nameEn": "Bluegill",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Peynir Yemi (Cheese Bait)",
    "region": "new-hanover",
    "locationTr": "Nehir ve göllerin tamamı (Clemens Point, Flat Iron Lake)."
  },
  {
    "id": "fish-bullhead-catfish",
    "nameTr": "Koca Kafalı Yayın Balığı",
    "nameEn": "Bullhead Catfish",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Mısır / Peynir Yemi",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa, Lagras bataklık suları."
  },
  {
    "id": "fish-chain-pickerel",
    "nameTr": "Zincirli Turna Balığı",
    "nameEn": "Chain Pickerel",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Mısır Yemi (Corn Bait)",
    "region": "new-hanover",
    "locationTr": "Dakota River, Dewberry Creek, Kamassa River."
  },
  {
    "id": "fish-channel-catfish",
    "nameTr": "Kanal Yayın Balığı",
    "nameEn": "Channel Catfish",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Bataklık Yemi / Kerevit",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa & Kamassa River güneyi."
  },
  {
    "id": "fish-lake-sturgeon",
    "nameTr": "Göl Mersin Balığı",
    "nameEn": "Lake Sturgeon",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Göl Sahtesi (Lake Lure)",
    "region": "lemoyne",
    "locationTr": "Flat Iron Lake, Saint Denis güney kıyısı."
  },
  {
    "id": "fish-largemouth-bass",
    "nameTr": "Büyük Ağızlı Levrek",
    "nameEn": "Largemouth Bass",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Kerevit / Nehir Sahtesi",
    "region": "lemoyne",
    "locationTr": "Flat Iron Lake güneyi, San Luis River, Kamassa River."
  },
  {
    "id": "fish-longnose-gar",
    "nameTr": "Uzun Burunlu Zargana (Gar)",
    "nameEn": "Longnose Gar",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Bataklık Sahtesi (Swamp Lure)",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa & Lagras."
  },
  {
    "id": "fish-muskie",
    "nameTr": "Büyük Turna (Muskie)",
    "nameEn": "Muskie",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Nehir / Göl Sahtesi",
    "region": "new-hanover",
    "locationTr": "Lake Isabella, Owanjila, Van Horn feneri kıyısı."
  },
  {
    "id": "fish-northern-pike",
    "nameTr": "Kuzey Turna Balığı",
    "nameEn": "Northern Pike",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Nehir Sahtesi (River Lure)",
    "region": "new-hanover",
    "locationTr": "Dakota River (Valentine güneyi), Cattail Pond."
  },
  {
    "id": "fish-perch",
    "nameTr": "Tatlı Su Levreği (Perch)",
    "nameEn": "Perch",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Ekmek Yemi (Bread Bait)",
    "region": "new-hanover",
    "locationTr": "Nehir ve göllerin tamamı (Elysian Pool, Kamassa River)."
  },
  {
    "id": "fish-redfin-pickerel",
    "nameTr": "Kızıl Yüzgeçli Turna",
    "nameEn": "Redfin Pickerel",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Ekmek Yemi (Bread Bait)",
    "region": "new-hanover",
    "locationTr": "Dakota River, Lower Montana River, Mattock Pond."
  },
  {
    "id": "fish-rock-bass",
    "nameTr": "Kaya Levreği",
    "nameEn": "Rock Bass",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Peynir / Doğal Yem",
    "region": "west-elizabeth",
    "locationTr": "Aurora Basin, Owanjila, San Luis River."
  },
  {
    "id": "fish-smallmouth-bass",
    "nameTr": "Küçük Ağızlı Levrek",
    "nameEn": "Smallmouth Bass",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Cırcır Böceği / Nehir Sahtesi",
    "region": "west-elizabeth",
    "locationTr": "Owanjila, Upper Montana River, Dakota River."
  },
  {
    "id": "fish-sockeye-salmon",
    "nameTr": "Kızıl Somon (Sockeye)",
    "nameEn": "Sockeye Salmon",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Nehir Sahtesi (River Lure)",
    "region": "ambarino",
    "locationTr": "O'Creagh's Run, Lake Isabella, Dakota River kuzeyi."
  },
  {
    "id": "fish-steelhead-trout",
    "nameTr": "Çelikbaş Alabalık",
    "nameEn": "Steelhead Trout",
    "isLegendary": false,
    "isSpecialLegendary": false,
    "baitTr": "Solucan / Nehir Sahtesi",
    "region": "new-hanover",
    "locationTr": "Dakota River, Kamassa River, Clemens Point kıyısı."
  },
  {
    "id": "fish-legendary-bluegill",
    "nameTr": "Efsanevi Mavi Solungaçlı",
    "nameEn": "Legendary Bluegill",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Göl Sahtesi (Special Lake Lure)",
    "region": "lemoyne",
    "locationTr": "Flat Iron Lake (Clemens Point ve adalar arası — Bölüm 3 Kieran ile balık tutarken de açılır!)."
  },
  {
    "id": "fish-legendary-bullhead-catfish",
    "nameTr": "Efsanevi Koca Kafalı Yayın",
    "nameEn": "Legendary Bullhead Catfish",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "lemoyne",
    "locationTr": "Sisika Hapishanesi adası (tekne ile gidilir)."
  },
  {
    "id": "fish-legendary-chain-pickerel",
    "nameTr": "Efsanevi Zincirli Turna",
    "nameEn": "Legendary Chain Pickerel",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "new-hanover",
    "locationTr": "Dakota River (Flatneck Station kuzeybatısı)."
  },
  {
    "id": "fish-legendary-lake-sturgeon",
    "nameTr": "Efsanevi Göl Mersin Balığı",
    "nameEn": "Legendary Lake Sturgeon",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "lemoyne",
    "locationTr": "Saint Denis güneybatısındaki demiryolu köprüsü üzerinden!"
  },
  {
    "id": "fish-legendary-largemouth-bass",
    "nameTr": "Efsanevi Büyük Ağızlı Levrek",
    "nameEn": "Legendary Largemouth Bass",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "new-austin",
    "locationTr": "San Luis River (Lake Don Julio güneyi — Epilogue)."
  },
  {
    "id": "fish-legendary-longnose-gar",
    "nameTr": "Efsanevi Uzun Burunlu Gar",
    "nameEn": "Legendary Longnose Gar",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Bataklık Sahtesi",
    "region": "lemoyne",
    "locationTr": "Lagras bataklığı (Lagras yazısının hemen kuzeydoğusu)."
  },
  {
    "id": "fish-legendary-muskie",
    "nameTr": "Efsanevi Büyük Turna (Muskie)",
    "nameEn": "Legendary Muskie",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "new-hanover",
    "locationTr": "Van Horn Trading Post deniz feneri kayalıkları."
  },
  {
    "id": "fish-legendary-perch",
    "nameTr": "Efsanevi Tatlı Su Levreği",
    "nameEn": "Legendary Perch",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "new-hanover",
    "locationTr": "Elysian Pool (Van Horn batısı)."
  },
  {
    "id": "fish-legendary-redfin-pickerel",
    "nameTr": "Efsanevi Kızıl Yüzgeçli Turna",
    "nameEn": "Legendary Redfin Pickerel",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "new-austin",
    "locationTr": "Stillwater Creek (Thieves Landing batısı — Epilogue)."
  },
  {
    "id": "fish-legendary-rock-bass",
    "nameTr": "Efsanevi Kaya Levreği",
    "nameEn": "Legendary Rock Bass",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Göl Sahtesi",
    "region": "west-elizabeth",
    "locationTr": "Aurora Basin (Tall Trees batısı — Epilogue)."
  },
  {
    "id": "fish-legendary-smallmouth-bass",
    "nameTr": "Efsanevi Küçük Ağızlı Levrek",
    "nameEn": "Legendary Smallmouth Bass",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Göl Sahtesi",
    "region": "west-elizabeth",
    "locationTr": "Owanjila Gölü (Strawberry batısı)."
  },
  {
    "id": "fish-legendary-sockeye-salmon",
    "nameTr": "Efsanevi Kızıl Somon",
    "nameEn": "Legendary Sockeye Salmon",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Göl Sahtesi",
    "region": "ambarino",
    "locationTr": "Lake Isabella (Grizzlies West — Beyaz Arap Atı ile aynı yerde!)."
  },
  {
    "id": "fish-legendary-steelhead-trout",
    "nameTr": "Efsanevi Çelikbaş Alabalık",
    "nameEn": "Legendary Steelhead Trout",
    "isLegendary": true,
    "isSpecialLegendary": false,
    "baitTr": "Özel Nehir Sahtesi",
    "region": "new-hanover",
    "locationTr": "Willard's Rest (Brandywine Drop şelalesi altı, haritanın en kuzeydoğusu)."
  },
  {
    "id": "fish-legendary-northern-pike-tyrant",
    "nameTr": "Efsanevi Kuzey Turnası (Tiran — The Veteran II)",
    "nameEn": "Legendary Northern Pike (Tyrant)",
    "isLegendary": true,
    "isSpecialLegendary": true,
    "baitTr": "Hamish'in Özel Sahtesi",
    "region": "ambarino",
    "locationTr": "Yabancı Görevi 'The Veteran II' sırasında O'Creagh's Run gölünde Hamish ile yakalanır (Compendium girişi!)."
  },
  {
    "id": "fish-legendary-channel-catfish",
    "nameTr": "Efsanevi Kanal Yayın Balığı (Jeremy Gill Finali)",
    "nameEn": "Legendary Channel Catfish",
    "isLegendary": true,
    "isSpecialLegendary": true,
    "baitTr": "Özel Çarkıfelek / Final Görevi",
    "region": "new-austin",
    "locationTr": "13 Efsanevi Balığı postaladıktan sonra Rio Bravo'da Jeremy Gill final göreviyle Compendium'a eklenir (yakalanamaz, gizem balığı!)."
  }
];

export const GANGS: GangEntry[] = [
  {
    "id": "gang-odriscoll-boys",
    "nameTr": "O'Driscoll Çetesi",
    "nameEn": "O'Driscoll Boys",
    "region": "new-hanover",
    "hideoutsTr": "Six Point Cabin (Bölüm 2 hikaye) & Hanging Dog Ranch (Big Valley — Bölüm 2–6 temizle, Epilogue'da Laramie geçer!).",
    "ambushCountTr": "10 farklı pusu noktası (Heartlands, Cumberland, Big Valley).",
    "campsTr": "Heartlands & Big Valley kampları.",
    "official100": true
  },
  {
    "id": "gang-lemoyne-raiders",
    "nameTr": "Lemoyne Akıncıları",
    "nameEn": "Lemoyne Raiders",
    "region": "lemoyne",
    "hideoutsTr": "Shady Belle (Bölüm 3 öncesi & Bölüm 6+ temizle).",
    "ambushCountTr": "16 farklı pusu noktası (Scarlett Meadows, Bayou Nwa, Saint Denis köprüleri — Gatling arabası pususuna DİKKAT!).",
    "campsTr": "Scarlett Meadows & Bolger Glade kampları.",
    "official100": true
  },
  {
    "id": "gang-murfree-brood",
    "nameTr": "Murfree Soyu",
    "nameEn": "Murfree Brood",
    "region": "new-hanover",
    "hideoutsTr": "Beaver Hollow (Bölüm 5 sonu hikaye göreviyle temizlenir).",
    "ambushCountTr": "12 farklı pusu (Roanoke Ridge ormanları, tuzak çukuru, yanan vagon).",
    "campsTr": "Roanoke Ridge & Butcher Creek çevresi kampları.",
    "official100": true
  },
  {
    "id": "gang-skinner-brothers",
    "nameTr": "Skinner Kardeşler",
    "nameEn": "Skinner Brothers",
    "region": "west-elizabeth",
    "hideoutsTr": "Tall Trees (Epilogue 1+ — sabit üs yerine çoklu kamp baskınları).",
    "ambushCountTr": "Tall Trees orman içi pusular ve yanan araba tuzakları.",
    "campsTr": "Tall Trees derin orman kampları (Epilogue).",
    "official100": true
  },
  {
    "id": "gang-del-lobo-gang",
    "nameTr": "Del Lobo Çetesi",
    "nameEn": "Del Lobo Gang",
    "region": "new-austin",
    "hideoutsTr": "Fort Mercer, Thieves Landing, Gaptooth Breach, Solomon's Folly (Epilogue — 4 üs!).",
    "ambushCountTr": "New Austin yolları ve kanyon pusuları.",
    "campsTr": "Rio Bravo, Gaptooth Ridge, Hennigan's Stead kampları.",
    "official100": true
  },
  {
    "id": "gang-laramie-gang",
    "nameTr": "Laramie Çetesi",
    "nameEn": "Laramie Gang",
    "region": "west-elizabeth",
    "hideoutsTr": "Hanging Dog Ranch (Epilogue 1 'Jim Milton Rides, Again?' göreviyle otomatik temizlenir!).",
    "ambushCountTr": "Pronghorn Ranch çevresi (Epilogue 1 hikaye).",
    "campsTr": "Hanging Dog Ranch (Epilogue).",
    "official100": true
  }
];

export const HORSES: HorseBreedEntry[] = [
  {
    "id": "horse-american-paint",
    "nameTr": "Amerikan Alacası (American Paint)",
    "nameEn": "American Paint",
    "region": "west-elizabeth",
    "coats": [
      {
        "id": "horse-coat-american-paint-overo",
        "nameTr": "Overo",
        "nameEn": "Overo",
        "locationTr": "Yabani (Big Valley / New Austin) ve çete kampları.",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-american-paint-tobiano",
        "nameTr": "Tobiano",
        "nameEn": "Tobiano",
        "locationTr": "Yabani (Heartlands / Big Valley) ve NPC kampları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-american-paint-splashed-white",
        "nameTr": "Sıçramış Beyaz (Splashed White)",
        "nameEn": "Splashed White",
        "locationTr": "Yalnızca rastgele NPC kamp ateşlerinde (Heartlands / Roanoke) doğar — çok nadir!",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-american-standardbred",
    "nameTr": "Amerikan Standart Irkı",
    "nameEn": "American Standardbred",
    "region": "west-elizabeth",
    "coats": [
      {
        "id": "horse-coat-american-standardbred-black",
        "nameTr": "Siyah",
        "nameEn": "Black",
        "locationTr": "Yabani (Big Valley — Little Creek River ovası).",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-american-standardbred-buckskin",
        "nameTr": "Geyik Derisi (Buckskin)",
        "nameEn": "Buckskin",
        "locationTr": "Yabani (Big Valley / Cumberland Forest).",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-american-standardbred-palomino-dapple",
        "nameTr": "Benekli Palomino",
        "nameEn": "Palomino Dapple",
        "locationTr": "Valentine Ahırı (Bölüm 2+ — $150) veya rastgele olay (nal çakan adam).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-american-standardbred-silver-tail-buckskin",
        "nameTr": "Gümüş Kuyruklu Buckskin",
        "nameEn": "Silver Tail Buckskin",
        "locationTr": "Tumbleweed Ahırı (Epilogue — $400).",
        "region": "new-austin",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-andalusian",
    "nameTr": "Endülüs Atı (Andalusian)",
    "nameEn": "Andalusian",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-andalusian-dark-bay",
        "nameTr": "Koyu Doru (Dark Bay)",
        "nameEn": "Dark Bay",
        "locationTr": "Strawberry Ahırı (Bölüm 2+ — $140).",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-andalusian-rose-gray",
        "nameTr": "Gül Grisi (Rose Gray)",
        "nameEn": "Rose Gray",
        "locationTr": "Van Horn Ahırı (Bölüm 6+ — $440).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-andalusian-perlino",
        "nameTr": "Perlino (PC/1.15+)",
        "nameEn": "Perlino",
        "locationTr": "Yabani — Brandywine Drop şelalesinin doğu kıyısında (Bölüm 2'den itibaren ücretsiz en iyi cesur atlardan!).",
        "region": "new-hanover",
        "isPc115": true,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-appaloosa",
    "nameTr": "Appaloosa",
    "nameEn": "Appaloosa",
    "region": "ambarino",
    "coats": [
      {
        "id": "horse-coat-appaloosa-blanket",
        "nameTr": "Örtülü (Blanket)",
        "nameEn": "Blanket",
        "locationTr": "Yabani (Big Valley / Cattail Pond).",
        "region": "ambarino",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-appaloosa-leopard-blanket",
        "nameTr": "Leopar Örtülü",
        "nameEn": "Leopard Blanket",
        "locationTr": "Yabani (Ambarino / Big Valley).",
        "region": "ambarino",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-appaloosa-brown-leopard",
        "nameTr": "Kahverengi Leopar",
        "nameEn": "Brown Leopard",
        "locationTr": "Tumbleweed Ahırı (Epilogue — $450).",
        "region": "new-austin",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-appaloosa-leopard",
        "nameTr": "Leopar",
        "nameEn": "Leopard",
        "locationTr": "Bölüm 4 'No, No and Thrice, No' görevinde Anthony Foreman'ın atı VEYA Van Horn Ahırı (Bölüm 6).",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-appaloosa-few-spotted",
        "nameTr": "Az Benekli (Few Spotted — PC/1.15+)",
        "nameEn": "Few Spotted",
        "locationTr": "Yabani (Big Valley / Ambarino) veya NPC kampları.",
        "region": "west-elizabeth",
        "isPc115": true,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-arabian",
    "nameTr": "Arap Atı (Arabian)",
    "nameEn": "Arabian",
    "region": "ambarino",
    "coats": [
      {
        "id": "horse-coat-arabian-white",
        "nameTr": "Beyaz Arap Atı",
        "nameEn": "White",
        "locationTr": "Yabani — Lake Isabella batı kıyısı (Bölüm 2 'Exit Pursued by a Bruised Ego' sonrası hemen alınabilir!).",
        "region": "ambarino",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-arabian-black",
        "nameTr": "Siyah Arap Atı",
        "nameEn": "Black",
        "locationTr": "Saint Denis Ahırı (Bölüm 4+ — $1050) VEYA Saint Denis gece soyguncu rastgele olayı (Bölüm 2+ ücretsiz!).",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-arabian-rose-gray-bay",
        "nameTr": "Gül Grisi Doru (En Yüksek İstatistik!)",
        "nameEn": "Rose Gray Bay",
        "locationTr": "Blackwater Ahırı (Epilogue — $1250).",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-arabian-warped-brindle",
        "nameTr": "Çizgili Alaca (Warped Brindle — PC/1.15+)",
        "nameEn": "Warped Brindle",
        "locationTr": "Yabani — Wapiti Kızılderili Bölgesi batı tepeleri (Bölüm 2+).",
        "region": "ambarino",
        "isPc115": true,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-arabian-red-chestnut",
        "nameTr": "Kızıl Kestane (Red Chestnut — PC/1.15+)",
        "nameEn": "Red Chestnut",
        "locationTr": "Yabani — Owanjila Gölü batı ormanları (Bölüm 2+).",
        "region": "west-elizabeth",
        "isPc115": true,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-ardennes",
    "nameTr": "Ardennes Savaş Atı",
    "nameEn": "Ardennes",
    "region": "lemoyne",
    "coats": [
      {
        "id": "horse-coat-ardennes-bay-roan",
        "nameTr": "Doru Kır (Bay Roan)",
        "nameEn": "Bay Roan",
        "locationTr": "Scarlett Meadows Ahırı (Bölüm 2+ — $140).",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-ardennes-strawberry-roan",
        "nameTr": "Çilek Kırı (Strawberry Roan)",
        "nameEn": "Strawberry Roan",
        "locationTr": "Van Horn Ahırı (Bölüm 6+ — $450).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-ardennes-iron-grey-roan-pre-order-bonus",
        "nameTr": "Demir Grisi Kır (Ön Sipariş Bonusu)",
        "nameEn": "Iron Grey Roan (Pre-Order Bonus)",
        "locationTr": "Yalnızca Ön Sipariş / Special Edition sahiplerine Valentine Ahırında ücretsiz.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-belgian-draft",
    "nameTr": "Belçika Yük Atı",
    "nameEn": "Belgian Draft",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-belgian-draft-blond-chestnut",
        "nameTr": "Sarı Kestane",
        "nameEn": "Blond Chestnut",
        "locationTr": "Vagon ve posta arabası çeken atlar (her bölgede bol).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-belgian-draft-mealy-chestnut",
        "nameTr": "Unlu Kestane",
        "nameEn": "Mealy Chestnut",
        "locationTr": "Vagon ve çiftlik arabası çeken atlar.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-dutch-warmblood",
    "nameTr": "Hollanda Sıcakkanlısı",
    "nameEn": "Dutch Warmblood",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-dutch-warmblood-sooty-buckskin",
        "nameTr": "İsli Buckskin",
        "nameEn": "Sooty Buckskin",
        "locationTr": "Scarlett Meadows Ahırı ($150) veya altın arayıcı NPC'ler.",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-dutch-warmblood-seal-brown",
        "nameTr": "Fok Kahvesi",
        "nameEn": "Seal Brown",
        "locationTr": "Strawberry Ahırı ($150) veya Valentine Ahırı.",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-dutch-warmblood-chocolate-roan",
        "nameTr": "Çikolata Kırı",
        "nameEn": "Chocolate Roan",
        "locationTr": "Valentine Ahırı (Bölüm 2+ — $450).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-dutch-warmblood-cremello-gold-buell",
        "nameTr": "Krem Altın — BUELL (TEK ÖRNEK!)",
        "nameEn": "Cremello Gold (Buell!)",
        "locationTr": "Yabancı Görevi 'The Veteran IV' sonunda Hamish'in hediyesi. KRİTİK: Bölüm 6'da bitirirsen Arthur ile kaybolur; Part IV'ü Epilogue'a John'a sakla!",
        "region": "ambarino",
        "isPc115": false,
        "missableNoteTr": "TEK ÖRNEK! The Veteran IV'ü Epilogue'a (John) sakla ki Buell kalıcı ahırında kalsın!"
      }
    ]
  },
  {
    "id": "horse-hungarian-halfbred",
    "nameTr": "Macar Yarımkanı",
    "nameEn": "Hungarian Halfbred",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-hungarian-halfbred-flaxen-chestnut",
        "nameTr": "Keten Kestane",
        "nameEn": "Flaxen Chestnut",
        "locationTr": "Yabani (Heartlands / Big Valley) ve Ödül Avcıları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-hungarian-halfbred-piebald-tobiano",
        "nameTr": "Alaca Tobiano",
        "nameEn": "Piebald Tobiano",
        "locationTr": "Ödül avcıları, kanun adamları ve Bölüm 5 'Dear Uncle Tacitus' başlangıcı.",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-hungarian-halfbred-dapple-dark-grey",
        "nameTr": "Benekli Koyu Gri",
        "nameEn": "Dapple Dark Grey",
        "locationTr": "Valentine Ahırı (Bölüm 2+ — $150) veya Bölüm 2 Wróbel borç tahsilat ahırı.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-kentucky-saddler",
    "nameTr": "Kentucky Binek Atı",
    "nameEn": "Kentucky Saddler",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-kentucky-saddler-black",
        "nameTr": "Siyah",
        "nameEn": "Black",
        "locationTr": "Yabani ve NPC sürücüler.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-kentucky-saddler-chestnut-pinto",
        "nameTr": "Kestane Alaca",
        "nameEn": "Chestnut Pinto",
        "locationTr": "Yabani (Heartlands / Scarlett Meadows).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-kentucky-saddler-grey",
        "nameTr": "Gri",
        "nameEn": "Grey",
        "locationTr": "Yabani ve kasaba atları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-kentucky-saddler-silver-bay",
        "nameTr": "Gümüş Doru",
        "nameEn": "Silver Bay",
        "locationTr": "Yabani (Big Valley / Heartlands).",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-kentucky-saddler-buttermilk-buckskin",
        "nameTr": "Ayran Buckskin (PC/1.15+)",
        "nameEn": "Buttermilk Buckskin",
        "locationTr": "Yabani (Heartlands / Big Valley / New Austin).",
        "region": "new-hanover",
        "isPc115": true,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-missouri-fox-trotter",
    "nameTr": "Missouri Fox Trotter",
    "nameEn": "Missouri Fox Trotter",
    "region": "lemoyne",
    "coats": [
      {
        "id": "horse-coat-missouri-fox-trotter-amber-champagne",
        "nameTr": "Kehribar Şampanya",
        "nameEn": "Amber Champagne",
        "locationTr": "Scarlett Meadows Ahırı (Bölüm 4+ — $950).",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-missouri-fox-trotter-silver-dapple-pinto",
        "nameTr": "Gümüş Benekli Alaca",
        "nameEn": "Silver Dapple Pinto",
        "locationTr": "Blackwater Ahırı (Epilogue — $950) — ayrıca Bölüm 2 'Arcadia for Amateurs III' fotoğraf görevinde yakalama tekniğiyle erken alınabilir.",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-morgan",
    "nameTr": "Morgan",
    "nameEn": "Morgan",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-morgan-bay",
        "nameTr": "Doru",
        "nameEn": "Bay",
        "locationTr": "Yabani ve tüm ahırlar ($55).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-morgan-bay-roan",
        "nameTr": "Doru Kır",
        "nameEn": "Bay Roan",
        "locationTr": "Yabani (Heartlands / Big Valley).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-morgan-flaxen-chestnut",
        "nameTr": "Keten Kestane",
        "nameEn": "Flaxen Chestnut",
        "locationTr": "Yabani ve NPC'ler.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-morgan-palomino",
        "nameTr": "Palomino",
        "nameEn": "Palomino",
        "locationTr": "Valentine Ahırı ($15) ve yabani.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-morgan-liver-chestnut",
        "nameTr": "Ciğer Kestane (PC/1.15+)",
        "nameEn": "Liver Chestnut",
        "locationTr": "Yabani (Big Valley / Heartlands / New Austin).",
        "region": "new-hanover",
        "isPc115": true,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-mustang",
    "nameTr": "Mustang",
    "nameEn": "Mustang",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-mustang-wild-bay",
        "nameTr": "Yabani Doru",
        "nameEn": "Wild Bay",
        "locationTr": "Yabani (Heartlands — Heartland Overflow çevresi).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-mustang-grullo-dun",
        "nameTr": "Kül Boz (Grullo Dun)",
        "nameEn": "Grullo Dun",
        "locationTr": "Yabani (Heartlands & Big Valley).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-mustang-tiger-striped-bay",
        "nameTr": "Kaplan Çizgili Doru",
        "nameEn": "Tiger Striped Bay",
        "locationTr": "Yabani — Rio Del Lobo Rock güneyi (New Austin — Epilogue; en nadir yabani Mustang!).",
        "region": "new-austin",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-nokota",
    "nameTr": "Nokota",
    "nameEn": "Nokota",
    "region": "lemoyne",
    "coats": [
      {
        "id": "horse-coat-nokota-white-roan",
        "nameTr": "Beyaz Kır",
        "nameEn": "White Roan",
        "locationTr": "Yabani (Cumberland Forest / Big Valley / New Austin).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-nokota-blue-roan",
        "nameTr": "Mavi Kır",
        "nameEn": "Blue Roan",
        "locationTr": "Yabani (Heartlands / Big Valley) & hazine avcıları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-nokota-reverse-dapple-roan",
        "nameTr": "Ters Benekli Kır",
        "nameEn": "Reverse Dapple Roan",
        "locationTr": "Saint Denis Ahırı (Bölüm 4+ — $450).",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-shire",
    "nameTr": "Shire Dev Yük Atı",
    "nameEn": "Shire",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-shire-dark-bay",
        "nameTr": "Koyu Doru",
        "nameEn": "Dark Bay",
        "locationTr": "Vagon ve posta arabaları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-shire-light-grey",
        "nameTr": "Açık Gri",
        "nameEn": "Light Grey",
        "locationTr": "Vagon ve yük arabaları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-shire-raven-black-hosean-n-at-tek-rnek",
        "nameTr": "Kuzgun Siyahı (TEK ÖRNEK!)",
        "nameEn": "Raven Black (Hosea'nın Atı — TEK ÖRNEK!)",
        "locationTr": "Bölüm 2 'Exit Pursued by a Bruised Ego' görevinde Hosea'nın verdiği dev siyah Shire. DİKKAT: Ahırda SATMA, ahıra kaydet — oyunda başka örneği yoktur!",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": "KAÇIRILABİLİR TEK ÖRNEK! Bölüm 2'de Hosea ile ahıra gidince SATMA, ahır slotuna sakla!"
      }
    ]
  },
  {
    "id": "horse-suffolk-punch",
    "nameTr": "Suffolk Punch",
    "nameEn": "Suffolk Punch",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-suffolk-punch-sorrel",
        "nameTr": "Al (Sorrel)",
        "nameEn": "Sorrel",
        "locationTr": "Vagon ve çiftlik arabaları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-suffolk-punch-red-chestnut",
        "nameTr": "Kızıl Kestane",
        "nameEn": "Red Chestnut",
        "locationTr": "Vagon ve çiftlik arabaları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-tennessee-walker",
    "nameTr": "Tennessee Walker",
    "nameEn": "Tennessee Walker",
    "region": "new-hanover",
    "coats": [
      {
        "id": "horse-coat-tennessee-walker-black-rabicano",
        "nameTr": "Siyah Rabicano",
        "nameEn": "Black Rabicano",
        "locationTr": "Yabani ve NPC'ler.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-tennessee-walker-chestnut",
        "nameTr": "Kestane",
        "nameEn": "Chestnut",
        "locationTr": "Yabani ve NPC'ler.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-tennessee-walker-dapple-bay",
        "nameTr": "Benekli Doru",
        "nameEn": "Dapple Bay",
        "locationTr": "Yabani ve Valentine/Scarlett Ahırları.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-tennessee-walker-flaxen-roan",
        "nameTr": "Keten Kır",
        "nameEn": "Flaxen Roan",
        "locationTr": "Tumbleweed Ahırı (Epilogue — $150).",
        "region": "new-austin",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-tennessee-walker-red-roan",
        "nameTr": "Kızıl Kır",
        "nameEn": "Red Roan",
        "locationTr": "Yabani (Heartlands / Scarlett Meadows).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-tennessee-walker-gold-palomino",
        "nameTr": "Altın Palomino (PC/1.15+)",
        "nameEn": "Gold Palomino",
        "locationTr": "Yabani (Heartlands / Big Valley / New Austin).",
        "region": "new-hanover",
        "isPc115": true,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-tennessee-walker-mahogany-bay-ba-lang-at-tek-rnek",
        "nameTr": "Maun Doru (Bölüm 1 Adler Çiftliği — TEK ÖRNEK!)",
        "nameEn": "Mahogany Bay (Başlangıç Atı — TEK ÖRNEK!)",
        "locationTr": "Bölüm 1 'Outlaws from the West' görevinde Sadie'nin ahırından alınan başlangıç atı! Satarsan bir daha bulamazsın.",
        "region": "ambarino",
        "isPc115": false,
        "missableNoteTr": "TEK ÖRNEK! Oyundaki tek Mahogany Bay Tennessee Walker — koleksiyon için ahırda tut!"
      }
    ]
  },
  {
    "id": "horse-thoroughbred",
    "nameTr": "İngiliz Safkanı (Thoroughbred)",
    "nameEn": "Thoroughbred",
    "region": "west-elizabeth",
    "coats": [
      {
        "id": "horse-coat-thoroughbred-blood-bay",
        "nameTr": "Kan Doru",
        "nameEn": "Blood Bay",
        "locationTr": "Yabani (Heartlands / Big Valley).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-thoroughbred-dapple-grey",
        "nameTr": "Benekli Gri",
        "nameEn": "Dapple Grey",
        "locationTr": "Yabani (Heartlands / Big Valley).",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-thoroughbred-brindle",
        "nameTr": "Çizgili (Brindle)",
        "nameEn": "Brindle",
        "locationTr": "Strawberry Ahırı (Bölüm 3+ — $450) & O'Driscoll pusu binicisi.",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-thoroughbred-reverse-dapple-black-ultimate-ed",
        "nameTr": "Ters Benekli Siyah (Special/Ultimate Edition)",
        "nameEn": "Reverse Dapple Black (Ultimate Ed.)",
        "locationTr": "Special/Ultimate Edition sahiplerine Valentine Ahırında ücretsiz.",
        "region": "new-hanover",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  },
  {
    "id": "horse-turkoman",
    "nameTr": "Türkmen Atı (Turkoman)",
    "nameEn": "Turkoman",
    "region": "lemoyne",
    "coats": [
      {
        "id": "horse-coat-turkoman-gold",
        "nameTr": "Altın",
        "nameEn": "Gold",
        "locationTr": "Saint Denis Ahırı (Bölüm 4+ — $950).",
        "region": "lemoyne",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-turkoman-dark-bay",
        "nameTr": "Koyu Doru",
        "nameEn": "Dark Bay",
        "locationTr": "Blackwater Ahırı (Epilogue — $925) — ayrıca Bölüm 3 'Horse Flesh for Dinner' görevinde Braithwaite ahırından erken bağlama tekniğiyle alınabilir!",
        "region": "west-elizabeth",
        "isPc115": false,
        "missableNoteTr": null
      },
      {
        "id": "horse-coat-turkoman-silver",
        "nameTr": "Gümüş",
        "nameEn": "Silver",
        "locationTr": "Tumbleweed Ahırı (Epilogue — $950).",
        "region": "new-austin",
        "isPc115": false,
        "missableNoteTr": null
      }
    ]
  }
];

export const PLANTS: PlantEntry[] = [
  {
    "id": "plant-acunas-star-orchid",
    "nameTr": "Acuna'nın Yıldızı Orkidesi",
    "nameEn": "Acuna's Star Orchid",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa / Shady Belle bataklık ağaçları (Egzotik 3).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-alaskan-ginseng",
    "nameTr": "Alaska Ginsengi",
    "nameEn": "Alaskan Ginseng",
    "region": "ambarino",
    "locationTr": "Ambarino & Roanoke Ridge kuzeyi (Chez Porter bahçesinde 5 kök birden!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-american-ginseng",
    "nameTr": "Amerikan Ginsengi",
    "nameEn": "American Ginseng",
    "region": "new-hanover",
    "locationTr": "Heartlands, Cumberland Forest, Big Valley ormanları.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-bay-bolete",
    "nameTr": "Kestane Mantarı (Bay Bolete)",
    "nameEn": "Bay Bolete",
    "region": "new-hanover",
    "locationTr": "Big Valley, Cumberland Forest, Roanoke Ridge ağaç dipleri.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-blackberry",
    "nameTr": "Böğürtlen",
    "nameEn": "Blackberry",
    "region": "west-elizabeth",
    "locationTr": "Big Valley, Dakota River kıyıları, Diablo Ridge.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-blackcurrant",
    "nameTr": "Siyah Frenk Üzümü (Herbalist 9 Kısıtlı!)",
    "nameEn": "Blackcurrant",
    "region": "new-austin",
    "locationTr": "SADECE New Austin (Gaptooth Ridge, Rio Bravo, Cholla Springs) — Epilogue!",
    "herbalist9Restricted": true
  },
  {
    "id": "plant-burdock-root",
    "nameTr": "Dulavratotu Kökü",
    "nameEn": "Burdock Root",
    "region": "new-hanover",
    "locationTr": "Nehir ve göl kenarları (Dakota River, Kamassa River).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-chanterelles",
    "nameTr": "Sarı Kız Mantarı (Chanterelles)",
    "nameEn": "Chanterelles",
    "region": "lemoyne",
    "locationTr": "Scarlett Meadows, Bolger Glade, Roanoke Ridge orman tabanı.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-cigar-orchid",
    "nameTr": "Puro Orkidesi",
    "nameEn": "Cigar Orchid",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa & Bluewater Marsh ağaçları (Egzotik 3).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-clamshell-orchid",
    "nameTr": "İstiridye Orkidesi",
    "nameEn": "Clamshell Orchid",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa / Lagras çevresi (Egzotik 5).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-common-bullrush",
    "nameTr": "Sazlık Otu (Bullrush)",
    "nameEn": "Common Bullrush",
    "region": "new-hanover",
    "locationTr": "Tüm göl, bataklık ve nehir kıyıları (zehirli değildir ama kusturur!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-creeping-thyme",
    "nameTr": "Kekik (Creeping Thyme)",
    "nameEn": "Creeping Thyme",
    "region": "new-hanover",
    "locationTr": "Heartlands, Horseshoe Overlook, Scarlett Meadows (Altın Dead Eye eti için!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-desert-sage",
    "nameTr": "Çöl Adaçayı (Herbalist 9 Kısıtlı!)",
    "nameEn": "Desert Sage",
    "region": "new-austin",
    "locationTr": "SADECE New Austin (Gaptooth Ridge, Cholla Springs) — Epilogue!",
    "herbalist9Restricted": true
  },
  {
    "id": "plant-dragons-mouth-orchid",
    "nameTr": "Ejderha Ağzı Orkidesi",
    "nameEn": "Dragon's Mouth Orchid",
    "region": "ambarino",
    "locationTr": "Grizzlies East (O'Creagh's Run & Moonstone Pond — Egzotik 5).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-english-mace",
    "nameTr": "İngiliz Topuzu Otu (English Mace)",
    "nameEn": "English Mace",
    "region": "ambarino",
    "locationTr": "Ambarino (Grizzlies East) ve New Austin (Cholla Springs).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-evergreen-huckleberry",
    "nameTr": "Yaban Mersini (Evergreen Huckleberry)",
    "nameEn": "Evergreen Huckleberry",
    "region": "lemoyne",
    "locationTr": "Kamassa River kıyıları, Bluewater Marsh, Bayou Nwa.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-ghost-orchid",
    "nameTr": "Hayalet Orkide",
    "nameEn": "Ghost Orchid",
    "region": "lemoyne",
    "locationTr": "Bluewater Marsh yüksek ağaç gövdeleri (Egzotik 3).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-golden-currant",
    "nameTr": "Altın Frenk Üzümü",
    "nameEn": "Golden Currant",
    "region": "new-hanover",
    "locationTr": "Roanoke Ridge, Annesburg batısı, Great Plains.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-hummingbird-sage",
    "nameTr": "Sinek Kuşu Adaçayı",
    "nameEn": "Hummingbird Sage",
    "region": "lemoyne",
    "locationTr": "Scarlett Meadows, Bolger Glade, Big Valley ormanları.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-indian-tobacco",
    "nameTr": "Kızılderili Tütünü",
    "nameEn": "Indian Tobacco",
    "region": "new-hanover",
    "locationTr": "Heartlands, Scarlett Meadows, Lemoyne çimenlikleri (Yılan Yağı üretimi!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-lady-slipper-orchid",
    "nameTr": "Kadın Terliği Orkidesi",
    "nameEn": "Lady Slipper Orchid",
    "region": "west-elizabeth",
    "locationTr": "Big Valley & Black Bone Forest orman tabanı (Egzotik 2).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-lady-of-the-night-orchid",
    "nameTr": "Gecenin Hanımı Orkidesi",
    "nameEn": "Lady of the Night Orchid",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa ağaç gövdeleri (Egzotik 1).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-milkweed",
    "nameTr": "İpek Otu (Milkweed)",
    "nameEn": "Milkweed",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa, Bluewater Marsh, Kamassa River kıyıları.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-moccasin-flower-orchid",
    "nameTr": "Mokasen Çiçeği Orkidesi",
    "nameEn": "Moccasin Flower Orchid",
    "region": "new-hanover",
    "locationTr": "Roanoke Ridge & Butcher Creek ormanları (Egzotik 2).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-night-scented-orchid",
    "nameTr": "Gece Kokulu Orkide",
    "nameEn": "Night Scented Orchid",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa (Lakay & Saint Denis kuzeyi — Egzotik 4).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-oleander-sage",
    "nameTr": "Zakkum Adaçayı (Zehirli!)",
    "nameEn": "Oleander Sage",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa & Kamassa River kıyıları (Zehirli Ok & Bıçak üretimi!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-oregano",
    "nameTr": "Kekikotu (Oregano)",
    "nameEn": "Oregano",
    "region": "new-hanover",
    "locationTr": "Heartlands, Valentine çevresi (Altın Stamina eti için!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-parasol-mushroom",
    "nameTr": "Şemsiye Mantarı",
    "nameEn": "Parasol Mushroom",
    "region": "new-hanover",
    "locationTr": "Heartlands, Scarlett Meadows, Big Valley çimenlikleri.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-prairie-poppy",
    "nameTr": "Çayır Gelinciği (Herbalist 9 Kısıtlı!)",
    "nameEn": "Prairie Poppy",
    "region": "west-elizabeth",
    "locationTr": "SADECE Great Plains (Blackwater batısı — Epilogue güvenli; Arthur ile kaçamak toplanabilir!).",
    "herbalist9Restricted": true
  },
  {
    "id": "plant-queens-orchid",
    "nameTr": "Kraliçe Orkidesi",
    "nameEn": "Queen's Orchid",
    "region": "lemoyne",
    "locationTr": "Bluewater Marsh & Bayou Nwa (Egzotik 5).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-rams-head",
    "nameTr": "Koç Başı Mantarı (Ram's Head)",
    "nameEn": "Ram's Head",
    "region": "west-elizabeth",
    "locationTr": "Big Valley, Cumberland Forest, Grizzlies East ağaç dipleri.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-rat-tail-orchid",
    "nameTr": "Sıçan Kuyruğu Orkidesi",
    "nameEn": "Rat Tail Orchid",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa bataklık ağaçları (Egzotik 4).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-red-raspberry",
    "nameTr": "Kırmızı Ahududu",
    "nameEn": "Red Raspberry",
    "region": "new-hanover",
    "locationTr": "Heartlands, Cumberland Forest, Big Valley.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-red-sage",
    "nameTr": "Kızıl Adaçayı (Herbalist 9 Kısıtlı!)",
    "nameEn": "Red Sage",
    "region": "new-austin",
    "locationTr": "SADECE New Austin (Rio Bravo, Fort Mercer çevresi) — Epilogue!",
    "herbalist9Restricted": true
  },
  {
    "id": "plant-sparrows-egg-orchid",
    "nameTr": "Serçe Yumurtası Orkidesi",
    "nameEn": "Sparrow's Egg Orchid",
    "region": "new-hanover",
    "locationTr": "Roanoke Ridge orman tabanı (Egzotik 5).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-spider-orchid",
    "nameTr": "Örümcek Orkidesi",
    "nameEn": "Spider Orchid",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa bataklık ağaçları (Egzotik 4).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-vanilla-flower",
    "nameTr": "Vanilya Çiçeği",
    "nameEn": "Vanilla Flower",
    "region": "lemoyne",
    "locationTr": "Bayou Nwa & Bluewater Marsh ağaç gövdeleri.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-violet-snowdrop",
    "nameTr": "Mor Kardelen",
    "nameEn": "Violet Snowdrop",
    "region": "ambarino",
    "locationTr": "Cumberland Forest kuzeyi, Grizzlies East/West dağ etekleri.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-wild-carrot",
    "nameTr": "Yabani Havuç",
    "nameEn": "Wild Carrot",
    "region": "various",
    "locationTr": "Tüm haritada bol (at beslemek için en iyisi!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-wild-feverfew",
    "nameTr": "Yabani Kasımpatı (Herbalist 9 Kısıtlı!)",
    "nameEn": "Wild Feverfew",
    "region": "new-austin",
    "locationTr": "SADECE New Austin (Hennigan's Stead, Cholla Springs) — Epilogue!",
    "herbalist9Restricted": true
  },
  {
    "id": "plant-wild-mint",
    "nameTr": "Yabani Nane",
    "nameEn": "Wild Mint",
    "region": "new-hanover",
    "locationTr": "Nehir ve göl kenarları (Altın Sağlık eti için!).",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-wintergreen-berry",
    "nameTr": "Kışyeşili Meyvesi",
    "nameEn": "Wintergreen Berry",
    "region": "new-hanover",
    "locationTr": "Roanoke Ridge, Cumberland Forest, Ambarino çamlıkları.",
    "herbalist9Restricted": false
  },
  {
    "id": "plant-yarrow",
    "nameTr": "Civanperçemi (Yarrow)",
    "nameEn": "Yarrow",
    "region": "new-hanover",
    "locationTr": "Heartlands, Scarlett Meadows, Big Valley (Sağlık İksiri üretimi!).",
    "herbalist9Restricted": false
  }
];

export const WEAPONS: WeaponEntry[] = [
  {
    "id": "weapon-cattleman-revolver",
    "nameTr": "Cattleman Altıpatları",
    "nameEn": "Cattleman Revolver",
    "category": "revolver",
    "unlockTr": "Bölüm 1 başlangıç silahı.",
    "locationTr": "Bölüm 1 başlangıç silahı.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch1",
    "region": "ambarino"
  },
  {
    "id": "weapon-flacos-revolver",
    "nameTr": "Flaco'nun Altıpatları (KAÇIRILABİLİR!)",
    "nameEn": "Flaco's Revolver",
    "category": "revolver",
    "unlockTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Cairn Lake'te Flaco Hernandez'i yendikten sonra YERDEN AL!",
    "locationTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Cairn Lake'te Flaco Hernandez'i yendikten sonra YERDEN AL!",
    "missable": true,
    "missableNoteTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Cairn Lake'te Flaco Hernandez'i yendikten sonra YERDEN AL!",
    "chapter": "ch2",
    "region": "ambarino"
  },
  {
    "id": "weapon-grangers-revolver",
    "nameTr": "Granger'ın Altıpatları (KAÇIRILABİLİR!)",
    "nameEn": "Granger's Revolver",
    "category": "revolver",
    "unlockTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Flatneck Station doğusunda Emmet Granger'ı yendikten sonra YERDEN AL!",
    "locationTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Flatneck Station doğusunda Emmet Granger'ı yendikten sonra YERDEN AL!",
    "missable": true,
    "missableNoteTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Flatneck Station doğusunda Emmet Granger'ı yendikten sonra YERDEN AL!",
    "chapter": "ch2",
    "region": "new-hanover"
  },
  {
    "id": "weapon-double-action-revolver",
    "nameTr": "Çift Hareketli Altıpatlar",
    "nameEn": "Double-Action Revolver",
    "category": "revolver",
    "unlockTr": "Bölüm 2+ tüm silahçılar veya Lonnie's Shack (Sean ile ev soygunu).",
    "locationTr": "Bölüm 2+ tüm silahçılar veya Lonnie's Shack (Sean ile ev soygunu).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various",
    "notesTr": "Lonnie's Shack soygununda yatak altından ücretsiz alınır; evde ayrıca $75 zula ve 'Senator Thaddeus Waxman' Sigara Kartı vardır."
  },
  {
    "id": "weapon-algernons-revolver",
    "nameTr": "Algernon'un Altıpatları",
    "nameEn": "Algernon's Revolver",
    "category": "revolver",
    "unlockTr": "Algernon Wasp'ın 5 aşamalı Egzotik görevi ('Duchesses and Other Animals') final ödülü.",
    "locationTr": "Algernon Wasp'ın 5 aşamalı Egzotik görevi ('Duchesses and Other Animals') final ödülü.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch4",
    "region": "lemoyne"
  },
  {
    "id": "weapon-schofield-revolver",
    "nameTr": "Schofield Altıpatları",
    "nameEn": "Schofield Revolver",
    "category": "revolver",
    "unlockTr": "Bölüm 2+ tüm silahçılar veya Valentine Doktoru arka oda soygunu kasası (ücretsiz!).",
    "locationTr": "Bölüm 2+ tüm silahçılar veya Valentine Doktoru arka oda soygunu kasası (ücretsiz!).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "new-hanover",
    "notesTr": "Valentine Doktoru arka odasında ücretsiz alınır; aynı odada masada ~$50, Silver Pocket Watch ve duvar kasası bulunur."
  },
  {
    "id": "weapon-otis-millers-revolver",
    "nameTr": "Otis Miller'ın Altıpatları",
    "nameEn": "Otis Miller's Revolver",
    "category": "revolver",
    "unlockTr": "Cholla Springs kuzeyindeki mağarada (New Austin — Epilogue, Yırtık Hazine Haritası ödülü).",
    "locationTr": "Cholla Springs kuzeyindeki mağarada (New Austin — Epilogue, Yırtık Hazine Haritası ödülü).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ep1",
    "region": "new-austin",
    "notesTr": "Cholla Springs kuzeyi mağara sandığında (Rattlesnake Hollow kuzeyi) silahla birlikte koleksiyonluk Erotik Fotoğraflar (Erotic Photographs) da bulunur."
  },
  {
    "id": "weapon-calloways-revolver",
    "nameTr": "Calloway'in Altıpatları (KAÇIRILABİLİR!)",
    "nameEn": "Calloway's Revolver",
    "category": "revolver",
    "unlockTr": "Bölüm 4 'A Fine Night of Debauchery' sonrası 'The Noblest of Men, and a Woman' finalinde Jim Boy Calloway'i yenip YERDEN AL!",
    "locationTr": "Bölüm 4 'A Fine Night of Debauchery' sonrası 'The Noblest of Men, and a Woman' finalinde Jim Boy Calloway'i yenip YERDEN AL!",
    "missable": true,
    "missableNoteTr": "Bölüm 4 'A Fine Night of Debauchery' sonrası 'The Noblest of Men, and a Woman' finalinde Jim Boy Calloway'i yenip YERDEN AL!",
    "chapter": "ch4",
    "region": "new-hanover"
  },
  {
    "id": "weapon-micahs-revolver",
    "nameTr": "Micah'ın Altıpatları",
    "nameEn": "Micah's Revolver",
    "category": "revolver",
    "unlockTr": "Epilogue 2 'American Venom' tamamlandıktan sonra Mount Hagen zirvesine geri dönüp Micah'ın donmuş cesedinden al!",
    "locationTr": "Epilogue 2 'American Venom' tamamlandıktan sonra Mount Hagen zirvesine geri dönüp Micah'ın donmuş cesedinden al!",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ep2",
    "region": "ambarino"
  },
  {
    "id": "weapon-johns-cattleman-revolver",
    "nameTr": "John'un Cattleman Altıpatları",
    "nameEn": "John's Cattleman Revolver",
    "category": "revolver",
    "unlockTr": "Epilogue 1 başlangıcında otomatik verilir.",
    "locationTr": "Epilogue 1 başlangıcında otomatik verilir.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ep1",
    "region": "west-elizabeth"
  },
  {
    "id": "weapon-high-roller-double-action-revolver",
    "nameTr": "High Roller Altıpatları (PC/1.15+)",
    "nameEn": "High Roller Double-Action Revolver",
    "category": "revolver",
    "unlockTr": "Bölüm 4 'A Fine Night of Debauchery' sonrası herhangi bir Fence'den (Kaçakçı) satın alınır.",
    "locationTr": "Bölüm 4 'A Fine Night of Debauchery' sonrası herhangi bir Fence'den (Kaçakçı) satın alınır.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch4",
    "region": "various"
  },
  {
    "id": "weapon-lemat-revolver",
    "nameTr": "LeMat Altıpatları (Patch 1.15+/1.21+)",
    "nameEn": "LeMat Revolver",
    "category": "revolver",
    "unlockTr": "Bölüm 4 'The Gilded Cage' sonrası Saint Denis Silahçısından ($317) satın alınır (9 mermi + 1 pompalı namlu!).",
    "locationTr": "Bölüm 4 'The Gilded Cage' sonrası Saint Denis Silahçısından ($317) satın alınır (9 mermi + 1 pompalı namlu!).",
    "missable": false,
    "chapter": "ch4",
    "region": "lemoyne"
  },
  {
    "id": "weapon-volcanic-pistol",
    "nameTr": "Volcanic Tabanca",
    "nameEn": "Volcanic Pistol",
    "category": "pistol",
    "unlockTr": "Bölüm 2+ tüm silahçılardan satın alınır.",
    "locationTr": "Bölüm 2+ tüm silahçılardan satın alınır.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various"
  },
  {
    "id": "weapon-semi-automatic-pistol",
    "nameTr": "Yarı Otomatik Tabanca",
    "nameEn": "Semi-Automatic Pistol",
    "category": "pistol",
    "unlockTr": "Bölüm 4 'The Joys of Civilization' sonrası Valentine & Saint Denis silahçıları.",
    "locationTr": "Bölüm 4 'The Joys of Civilization' sonrası Valentine & Saint Denis silahçıları.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch4",
    "region": "various"
  },
  {
    "id": "weapon-mauser-pistol",
    "nameTr": "Mauser Tabanca",
    "nameEn": "Mauser Pistol",
    "category": "pistol",
    "unlockTr": "Bölüm 5 sonrası silahçılar (ayrıca Bölüm 4 'Revenge is a Dish Best Eaten'da Bronte'den düşer).",
    "locationTr": "Bölüm 5 sonrası silahçılar (ayrıca Bölüm 4 'Revenge is a Dish Best Eaten'da Bronte'den düşer).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch5",
    "region": "lemoyne"
  },
  {
    "id": "weapon-m1899-pistol",
    "nameTr": "M1899 Tabanca (PC/1.15+)",
    "nameEn": "M1899 Pistol",
    "category": "pistol",
    "unlockTr": "Bölüm 4 'The Battle of Shady Belle' sonrası Saint Denis Silahçısından ($350) satın alınır.",
    "locationTr": "Bölüm 4 'The Battle of Shady Belle' sonrası Saint Denis Silahçısından ($350) satın alınır.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch4",
    "region": "lemoyne"
  },
  {
    "id": "weapon-midnights-pistol",
    "nameTr": "Midnight'ın Tabancası (KAÇIRILABİLİR!)",
    "nameEn": "Midnight's Pistol",
    "category": "pistol",
    "unlockTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Rhodes treninde Billy Midnight'ı yendikten sonra YERDEN AL!",
    "locationTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Rhodes treninde Billy Midnight'ı yendikten sonra YERDEN AL!",
    "missable": true,
    "missableNoteTr": "Yabancı Görevi 'The Noblest of Men, and a Woman' — Rhodes treninde Billy Midnight'ı yendikten sonra YERDEN AL!",
    "chapter": "ch2",
    "region": "lemoyne"
  },
  {
    "id": "weapon-varmint-rifle",
    "nameTr": "Küçük Av Tüfeği (Varmint Rifle)",
    "nameEn": "Varmint Rifle",
    "category": "rifle",
    "unlockTr": "Bölüm 2+ tüm silahçılar ($72 — 3★ tavşan/porsuk/kunduz/kuş avı için zorunlu!).",
    "locationTr": "Bölüm 2+ tüm silahçılar ($72 — 3★ tavşan/porsuk/kunduz/kuş avı için zorunlu!).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various"
  },
  {
    "id": "weapon-springfield-rifle",
    "nameTr": "Springfield Tüfeği",
    "nameEn": "Springfield Rifle",
    "category": "rifle",
    "unlockTr": "Bölüm 2+ tüm silahçılar ($120 — erken oyun 3★ geyik/ayı/panter avı için harika).",
    "locationTr": "Bölüm 2+ tüm silahçılar ($120 — erken oyun 3★ geyik/ayı/panter avı için harika).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various"
  },
  {
    "id": "weapon-bolt-action-rifle",
    "nameTr": "Sürgülü Tüfek (Bolt-Action Rifle)",
    "nameEn": "Bolt-Action Rifle",
    "category": "rifle",
    "unlockTr": "Bölüm 3 'Preaching Forgiveness as He Went'te otomatik (ayrıca Bölüm 2 'The First Shall Be Last'te soldaki nöbetçiden erken alınabilir!).",
    "locationTr": "Bölüm 3 'Preaching Forgiveness as He Went'te otomatik (ayrıca Bölüm 2 'The First Shall Be Last'te soldaki nöbetçiden erken alınabilir!).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch3",
    "region": "lemoyne"
  },
  {
    "id": "weapon-carbine-repeater",
    "nameTr": "Carbine Tekrarlı Tüfeği",
    "nameEn": "Carbine Repeater",
    "category": "repeater",
    "unlockTr": "Bölüm 1 'Outlaws from the West' görevinde otomatik.",
    "locationTr": "Bölüm 1 'Outlaws from the West' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch1",
    "region": "ambarino"
  },
  {
    "id": "weapon-lancaster-repeater",
    "nameTr": "Lancaster Tekrarlı Tüfeği",
    "nameEn": "Lancaster Repeater",
    "category": "repeater",
    "unlockTr": "Bölüm 2 'An American Pastoral Scene' görevinde otomatik (veya Rhodes Silahçı bodrum soygunuyla erken ücretsiz!).",
    "locationTr": "Bölüm 2 'An American Pastoral Scene' görevinde otomatik (veya Rhodes Silahçı bodrum soygunuyla erken ücretsiz!).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "lemoyne",
    "notesTr": "Rhodes Silahçısı bodrum soygunuyla Bölüm 2 başında ücretsiz alınabilir; bodrumda ayrıca kasa kutusu/nakit vardır."
  },
  {
    "id": "weapon-litchfield-repeater",
    "nameTr": "Litchfield Tekrarlı Tüfeği",
    "nameEn": "Litchfield Repeater",
    "category": "repeater",
    "unlockTr": "Bölüm 6 'Mrs. Sadie Adler, Widow' görevinde otomatik.",
    "locationTr": "Bölüm 6 'Mrs. Sadie Adler, Widow' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch6",
    "region": "new-hanover"
  },
  {
    "id": "weapon-evans-repeater",
    "nameTr": "Evans Tekrarlı Tüfeği (PC/1.15+)",
    "nameEn": "Evans Repeater",
    "category": "repeater",
    "unlockTr": "Bölüm 3 'A Strange Kindness' tamamlandıktan sonra tüm silahçılardan ($300) satın alınır.",
    "locationTr": "Bölüm 3 'A Strange Kindness' tamamlandıktan sonra tüm silahçılardan ($300) satın alınır.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch3",
    "region": "various"
  },
  {
    "id": "weapon-double-barreled-shotgun",
    "nameTr": "Çifte Pompalı Tüfek",
    "nameEn": "Double-Barreled Shotgun",
    "category": "shotgun",
    "unlockTr": "Bölüm 2 'Paying a Social Call' kulübesinden veya tüm silahçılardan.",
    "locationTr": "Bölüm 2 'Paying a Social Call' kulübesinden veya tüm silahçılardan.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "new-hanover",
    "notesTr": "Six Point Cabin (Bölüm 2 'Paying a Social Call' — şömine üstünde + evde $30+) veya Big Valley Hermit Woman kulübesinden ücretsiz alınabilir."
  },
  {
    "id": "weapon-sawed-off-shotgun",
    "nameTr": "Kısa Namlu Pompalı",
    "nameEn": "Sawed-Off Shotgun",
    "category": "shotgun",
    "unlockTr": "Bölüm 1 'Enter, Pursued by a Memory' görevinde otomatik.",
    "locationTr": "Bölüm 1 'Enter, Pursued by a Memory' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch1",
    "region": "ambarino"
  },
  {
    "id": "weapon-pump-action-shotgun",
    "nameTr": "Pompalı Tüfek (Pump-Action)",
    "nameEn": "Pump-Action Shotgun",
    "category": "shotgun",
    "unlockTr": "Bölüm 2 Chez Porter ev soygununda tavan arasından ücretsiz veya tüm silahçılardan.",
    "locationTr": "Bölüm 2 Chez Porter ev soygununda tavan arasından ücretsiz veya tüm silahçılardan.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "ambarino",
    "notesTr": "Chez Porter evinde ücretsiz alınır; ahır tavan arasında sandık ($50+ + Jewelry Bag) ve dışarıda 5 Alaska Ginseng bulunur."
  },
  {
    "id": "weapon-semi-auto-shotgun",
    "nameTr": "Yarı Otomatik Pompalı",
    "nameEn": "Semi-Auto Shotgun",
    "category": "shotgun",
    "unlockTr": "Watson's Cabin bodrumundan Bölüm 2'de ücretsiz veya Bölüm 4 silahçılardan!",
    "locationTr": "Watson's Cabin bodrumundan Bölüm 2'de ücretsiz veya Bölüm 4 silahçılardan!",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "west-elizabeth",
    "notesTr": "Watson's Cabin bodrumundan ücretsiz alınır; 2. ziyarette 4 oğlunu yenince masadaki $70 gizli zula açılır."
  },
  {
    "id": "weapon-repeating-shotgun",
    "nameTr": "Tekrarlı Pompalı Tüfek",
    "nameEn": "Repeating Shotgun",
    "category": "shotgun",
    "unlockTr": "Bölüm 6 'Visiting Hours' sonrası tüm silahçılardan.",
    "locationTr": "Bölüm 6 'Visiting Hours' sonrası tüm silahçılardan.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch6",
    "region": "various"
  },
  {
    "id": "weapon-rare-shotgun",
    "nameTr": "Nadir Pompalı Tüfek (KAÇIRILABİLİR!)",
    "nameEn": "Rare Shotgun",
    "category": "shotgun",
    "unlockTr": "Manito Glade (Annesburg kuzeyi) kulübesindeki Münzevi (Hermit) adamı yenip HEMEN YERDEN AL! (Ölürsen veya almadan gidersen kaybolur!)",
    "locationTr": "Manito Glade (Annesburg kuzeyi) kulübesindeki Münzevi (Hermit) adamı yenip HEMEN YERDEN AL! (Ölürsen veya almadan gidersen kaybolur!)",
    "missable": true,
    "missableNoteTr": "Manito Glade (Annesburg kuzeyi) kulübesindeki Münzevi (Hermit) adamı yenip HEMEN YERDEN AL! (Ölürsen veya almadan gidersen kaybolur!)",
    "chapter": "ch2",
    "region": "new-hanover",
    "notesTr": "Manito Glade kulübesindeki yatak yanı çekmecesinde Torn Treasure Map parçası (Otis Miller's Revolver) da bulunur."
  },
  {
    "id": "weapon-rolling-block-rifle",
    "nameTr": "Rolling Block Keskin Nişancı Tüfeği",
    "nameEn": "Rolling Block Rifle",
    "category": "sniper",
    "unlockTr": "Bölüm 2 'The Sheep and the Goats' görevinde otomatik.",
    "locationTr": "Bölüm 2 'The Sheep and the Goats' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "new-hanover"
  },
  {
    "id": "weapon-rare-rolling-block-rifle",
    "nameTr": "Nadir Rolling Block Tüfeği (KAÇIRILABİLİR!)",
    "nameEn": "Rare Rolling Block Rifle",
    "category": "sniper",
    "unlockTr": "Bölüm 3 'Magicians for Sport' görevinde ahırın üst katındaki keskin nişancı ödül avcısını öldürünce DÜŞTÜĞÜ YERDEN MUTLAKA AL!",
    "locationTr": "Bölüm 3 'Magicians for Sport' görevinde ahırın üst katındaki keskin nişancı ödül avcısını öldürünce DÜŞTÜĞÜ YERDEN MUTLAKA AL!",
    "missable": true,
    "missableNoteTr": "Bölüm 3 'Magicians for Sport' görevinde ahırın üst katındaki keskin nişancı ödül avcısını öldürünce DÜŞTÜĞÜ YERDEN MUTLAKA AL!",
    "chapter": "ch3",
    "region": "lemoyne"
  },
  {
    "id": "weapon-carcano-rifle",
    "nameTr": "Carcano Keskin Nişancı Tüfeği",
    "nameEn": "Carcano Rifle",
    "category": "sniper",
    "unlockTr": "Bölüm 6 'Goodbye, Dear Friend' görevinde otomatik.",
    "locationTr": "Bölüm 6 'Goodbye, Dear Friend' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch6",
    "region": "lemoyne"
  },
  {
    "id": "weapon-bow",
    "nameTr": "Yay (Bow)",
    "nameEn": "Bow",
    "category": "bow",
    "unlockTr": "Bölüm 1 'The Aftermath of Genesis' görevinde otomatik.",
    "locationTr": "Bölüm 1 'The Aftermath of Genesis' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch1",
    "region": "ambarino"
  },
  {
    "id": "weapon-throwing-knife",
    "nameTr": "Fırlatma Bıçağı",
    "nameEn": "Throwing Knife",
    "category": "throwable",
    "unlockTr": "Bölüm 2 'Paying a Social Call' görevinde otomatik.",
    "locationTr": "Bölüm 2 'Paying a Social Call' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "new-hanover"
  },
  {
    "id": "weapon-tomahawk",
    "nameTr": "Savaş Baltası (Tomahawk)",
    "nameEn": "Tomahawk",
    "category": "throwable",
    "unlockTr": "Bölüm 2 'The First Shall Be Last' sonrası tüm Fence & tuzakçılardan.",
    "locationTr": "Bölüm 2 'The First Shall Be Last' sonrası tüm Fence & tuzakçılardan.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various"
  },
  {
    "id": "weapon-ancient-tomahawk",
    "nameTr": "Antik Savaş Baltası",
    "nameEn": "Ancient Tomahawk",
    "category": "throwable",
    "unlockTr": "Calumet Ravine doğusundaki kırık hedefte saplı (Wapiti doğusu).",
    "locationTr": "Calumet Ravine doğusundaki kırık hedefte saplı (Wapiti doğusu).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "ambarino"
  },
  {
    "id": "weapon-dynamite",
    "nameTr": "Dinamit",
    "nameEn": "Dynamite",
    "category": "throwable",
    "unlockTr": "Bölüm 1 'Who the Hell is Leviticus Cornwall?' görevinde otomatik.",
    "locationTr": "Bölüm 1 'Who the Hell is Leviticus Cornwall?' görevinde otomatik.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch1",
    "region": "new-hanover"
  },
  {
    "id": "weapon-fire-bottle",
    "nameTr": "Ateş Şişesi (Molotof)",
    "nameEn": "Fire Bottle",
    "category": "throwable",
    "unlockTr": "Bölüm 3 'The Fine Joys of Tobacco' görevinde otomatik veya Fence.",
    "locationTr": "Bölüm 3 'The Fine Joys of Tobacco' görevinde otomatik veya Fence.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch3",
    "region": "lemoyne"
  },
  {
    "id": "weapon-volatile-fire-bottle",
    "nameTr": "Parlayıcı Ateş Şişesi",
    "nameEn": "Volatile Fire Bottle",
    "category": "throwable",
    "unlockTr": "Kamp ateşinde üretim (Broşür: Brush Fire yanmış vagon yanı kilitli kutuda ücretsiz veya 'Pouring Forth Oil' sonrası Fence).",
    "locationTr": "Kamp ateşinde üretim (Broşür: Brush Fire yanmış vagon yanı kilitli kutuda ücretsiz veya 'Pouring Forth Oil' sonrası Fence).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various",
    "notesTr": "Brush Fire kilitli kutusunda broşürle birlikte Gold Nugget, Miracle Tonic ve Ground Coffee bulunur. Çantadan broşürü okumayı unutma!"
  },
  {
    "id": "weapon-volatile-dynamite",
    "nameTr": "Parlayıcı Dinamit",
    "nameEn": "Volatile Dynamite",
    "category": "throwable",
    "unlockTr": "Kamp ateşinde üretim (broşür Fence veya Hani's Bethel yakını).",
    "locationTr": "Kamp ateşinde üretim (broşür Fence veya Hani's Bethel yakını).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various",
    "notesTr": "Hani's Bethel kulübesi dışındaki kırık vagon altındaki kilitli kutuda ücretsiz bulunur (veya Bölüm 3 'American Distillation' sonrası Fence). Kulübe içinde 'Mysterious Sermon' mektubu vardır."
  },
  {
    "id": "weapon-improved-throwing-knife",
    "nameTr": "Geliştirilmiş Fırlatma Bıçağı",
    "nameEn": "Improved Throwing Knife",
    "category": "throwable",
    "unlockTr": "Kamp ateşinde üretim (Fırlatma Bıçağı + Kartal/Şahin Tüyü).",
    "locationTr": "Kamp ateşinde üretim (Fırlatma Bıçağı + Kartal/Şahin Tüyü).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various",
    "notesTr": "Bölüm 2 başında otomatik açılır; açık dünyada fiziksel broşür aramaya gerek yoktur."
  },
  {
    "id": "weapon-poison-throwing-knife",
    "nameTr": "Zehirli Fırlatma Bıçağı",
    "nameEn": "Poison Throwing Knife",
    "category": "throwable",
    "unlockTr": "Kamp ateşinde üretim (Broşür: Saint Denis kuzeyi bataklık kulübesi — Zakkum Adaçayı + Bıçak).",
    "locationTr": "Kamp ateşinde üretim (Broşür: Saint Denis kuzeyi bataklık kulübesi — Zakkum Adaçayı + Bıçak).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "lemoyne",
    "notesTr": "Saint Denis kuzey sınırı / mezarlık kuzeydoğu köşesindeki küçük harabe kulübenin gevşek döşeme tahtası altında ücretsiz bulunur (veya Bölüm 2 sonrası Fence)."
  },
  {
    "id": "weapon-improved-tomahawk",
    "nameTr": "Geliştirilmiş Savaş Baltası",
    "nameEn": "Improved Tomahawk",
    "category": "throwable",
    "unlockTr": "Kamp ateşinde üretim (Tomahawk + Baykuş/Şahin/Kartal Tüyü).",
    "locationTr": "Kamp ateşinde üretim (Tomahawk + Baykuş/Şahin/Kartal Tüyü).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "various",
    "notesTr": "Bölüm 2 başında otomatik açılır; açık dünyada fiziksel broşür aramaya gerek yoktur."
  },
  {
    "id": "weapon-homing-tomahawk",
    "nameTr": "Hedef Takipli Savaş Baltası",
    "nameEn": "Homing Tomahawk",
    "category": "throwable",
    "unlockTr": "Kamp ateşinde üretim (Broşür: Moonstone Pond / Fence — Baykuş Tüyü + Tomahawk).",
    "locationTr": "Kamp ateşinde üretim (Broşür: Moonstone Pond / Fence — Baykuş Tüyü + Tomahawk).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "ambarino",
    "notesTr": "Moonstone Pond güneyindeki yıkılmış kulübenin (Flattened Cabin — devrilmiş ağaçtan çatıya gir) içindeki kilitli kutuda bulunur; kulübe önündeki kütükte Hewing Hatchet saplıdır."
  },
  {
    "id": "weapon-unarmed",
    "nameTr": "Silahsız (Yumruk)",
    "nameEn": "Unarmed",
    "category": "melee",
    "unlockTr": "Başlangıçtan itibaren açık.",
    "locationTr": "Başlangıçtan itibaren açık.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch1",
    "region": "various"
  },
  {
    "id": "weapon-hunting-knife",
    "nameTr": "Av Bıçağı",
    "nameEn": "Hunting Knife",
    "category": "melee",
    "unlockTr": "Başlangıçtan itibaren açık.",
    "locationTr": "Başlangıçtan itibaren açık.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch1",
    "region": "various"
  },
  {
    "id": "weapon-hatchet",
    "nameTr": "Nacak (Hatchet)",
    "nameEn": "Hatchet",
    "category": "melee",
    "unlockTr": "Bölüm 5 sonrası Fence'den satın alınır.",
    "locationTr": "Bölüm 5 sonrası Fence'den satın alınır.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch5",
    "region": "various"
  },
  {
    "id": "weapon-broken-pirate-sword",
    "nameTr": "Kırık Korsan Kılıcı",
    "nameEn": "Broken Pirate Sword",
    "category": "melee",
    "unlockTr": "Saint Denis güneyindeki küçük adada batık kayığın içinde saplı!",
    "locationTr": "Saint Denis güneyindeki küçük adada batık kayığın içinde saplı!",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "lemoyne"
  },
  {
    "id": "weapon-machete",
    "nameTr": "Pala (Machete)",
    "nameEn": "Machete",
    "category": "melee",
    "unlockTr": "Bölüm 5 sonrası Fence'den satın alınır (veya Bölüm 3 'Blood Feuds'da Night Folk'tan).",
    "locationTr": "Bölüm 5 sonrası Fence'den satın alınır (veya Bölüm 3 'Blood Feuds'da Night Folk'tan).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch5",
    "region": "lemoyne"
  },
  {
    "id": "weapon-civil-war-knife",
    "nameTr": "İç Savaş Bıçağı",
    "nameEn": "Civil War Knife",
    "category": "melee",
    "unlockTr": "Fort Brennand (Van Horn güneybatısı) bodrumundaki sandıkta.",
    "locationTr": "Fort Brennand (Van Horn güneybatısı) bodrumundaki sandıkta.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "new-hanover",
    "notesTr": "Fort Brennand bodrumunda Civil War Hardee Hat, Gold Nugget ve Civil War Report belgesi; gözetleme kulesinde Sigara Kartı ve Guarma Rum bulunur."
  },
  {
    "id": "weapon-jawbone-knife",
    "nameTr": "Çene Kemiği Bıçağı",
    "nameEn": "Jawbone Knife",
    "category": "melee",
    "unlockTr": "30 Dinozor Kemiğinin tamamını bulup Deborah MacGuiness'e gönderince ödül!",
    "locationTr": "30 Dinozor Kemiğinin tamamını bulup Deborah MacGuiness'e gönderince ödül!",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ep1",
    "region": "new-hanover"
  },
  {
    "id": "weapon-wide-blade-knife",
    "nameTr": "Geniş Namlu Bıçak",
    "nameEn": "Wide-Blade Knife",
    "category": "melee",
    "unlockTr": "Beryl's Dream madeni (Mount Shann batısı) içindeki cesette saplı (patlatıcı kolunu indir!).",
    "locationTr": "Beryl's Dream madeni (Mount Shann batısı) içindeki cesette saplı (patlatıcı kolunu indir!).",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "west-elizabeth",
    "notesTr": "Beryl's Dream madeni içinde ışıklı Miner's Hat de bulunur."
  },
  {
    "id": "weapon-antler-knife",
    "nameTr": "Geyik Boynuzlu Bıçak",
    "nameEn": "Antler Knife",
    "category": "melee",
    "unlockTr": "Hanging Dog Ranch kuzeybatısındaki ölü ayının yanında saplı.",
    "locationTr": "Hanging Dog Ranch kuzeybatısındaki ölü ayının yanında saplı.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "west-elizabeth"
  },
  {
    "id": "weapon-ornate-dagger",
    "nameTr": "Süslü Hançer (Vampir — KAÇIRILABİLİR!)",
    "nameEn": "Ornate Dagger",
    "category": "melee",
    "unlockTr": "Saint Denis'teki 5 gizemli duvar yazısını incele -> gece 00:00-01:00 kilise güney sokağında Vampiri yenip HANÇERİ HEMEN AL!",
    "locationTr": "Saint Denis'teki 5 gizemli duvar yazısını incele -> gece 00:00-01:00 kilise güney sokağında Vampiri yenip HANÇERİ HEMEN AL!",
    "missable": true,
    "missableNoteTr": "Saint Denis'teki 5 gizemli duvar yazısını incele -> gece 00:00-01:00 kilise güney sokağında Vampiri yenip HANÇERİ HEMEN AL!",
    "chapter": "ch2",
    "region": "lemoyne"
  },
  {
    "id": "weapon-rusted-double-bit-hatchet",
    "nameTr": "Paslı Çift Ağızlı Balta",
    "nameEn": "Rusted Double Bit Hatchet",
    "category": "melee",
    "unlockTr": "Annesburg kömür madeni kuzeyindeki ağaç kütüğüne saplı.",
    "locationTr": "Annesburg kömür madeni kuzeyindeki ağaç kütüğüne saplı.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "new-hanover"
  },
  {
    "id": "weapon-viking-hatchet",
    "nameTr": "Viking Baltası",
    "nameEn": "Viking Hatchet",
    "category": "melee",
    "unlockTr": "Annesburg kuzeydoğusundaki Eski Viking Mezarı (Old Tomb POI) sunağında.",
    "locationTr": "Annesburg kuzeydoğusundaki Eski Viking Mezarı (Old Tomb POI) sunağında.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "new-hanover",
    "notesTr": "Old Tomb POI içinde Viking Helmet ve Ancient Viking Comb da bulunur."
  },
  {
    "id": "weapon-rusted-hunter-hatchet",
    "nameTr": "Paslı Avcı Baltası",
    "nameEn": "Rusted Hunter Hatchet",
    "category": "melee",
    "unlockTr": "O'Creagh's Run güneydoğusundaki Martha's Swain kulübesinin (Grizzlies East) batısındaki ağaç kütüğünde.",
    "locationTr": "O'Creagh's Run güneydoğusundaki Martha's Swain kulübesinin (Grizzlies East) batısındaki ağaç kütüğünde.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "ambarino",
    "notesTr": "Martha's Swain kulübesi içinde Molly'nin kamp isteği Pocket Mirror ve Garfield mektubu var."
  },
  {
    "id": "weapon-hunter-hatchet",
    "nameTr": "Avcı Baltası",
    "nameEn": "Hunter Hatchet",
    "category": "melee",
    "unlockTr": "Window Rock güneyindeki kulübenin yanındaki ağaç kütüğünde.",
    "locationTr": "Window Rock güneyindeki kulübenin yanındaki ağaç kütüğünde.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "ambarino",
    "notesTr": "Dodd's Bluff (Ambarino) kulübesi kuzeyindeki kütükte. Kulübe içinde Gold Nugget ve konserve somon/pomade bulunur."
  },
  {
    "id": "weapon-hewing-hatchet",
    "nameTr": "Yontma Baltası",
    "nameEn": "Hewing Hatchet",
    "category": "melee",
    "unlockTr": "Moonstone Pond güney kıyısındaki ağaç kütüğünde.",
    "locationTr": "Moonstone Pond güney kıyısındaki ağaç kütüğünde.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "ambarino",
    "notesTr": "Moonstone Pond güneyindeki Flattened Cabin önündeki kütükte; kulübe içinde Homing Tomahawk Pamphlet yer alır."
  },
  {
    "id": "weapon-double-bit-hatchet",
    "nameTr": "Çift Ağızlı Balta",
    "nameEn": "Double Bit Hatchet",
    "category": "melee",
    "unlockTr": "Wallace Station kuzeybatısındaki ağaç kütüğünde.",
    "locationTr": "Wallace Station kuzeybatısındaki ağaç kütüğünde.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch2",
    "region": "west-elizabeth"
  },
  {
    "id": "weapon-cleaver",
    "nameTr": "Satır (Cleaver)",
    "nameEn": "Cleaver",
    "category": "melee",
    "unlockTr": "Bölüm 5 sonrası Fence'den satın alınır.",
    "locationTr": "Bölüm 5 sonrası Fence'den satın alınır.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ch5",
    "region": "various"
  },
  {
    "id": "weapon-johns-knife",
    "nameTr": "John'un Bıçağı",
    "nameEn": "John's Knife",
    "category": "melee",
    "unlockTr": "Epilogue 1 başlangıcında otomatik verilir.",
    "locationTr": "Epilogue 1 başlangıcında otomatik verilir.",
    "missable": false,
    "missableNoteTr": null,
    "chapter": "ep1",
    "region": "west-elizabeth"
  }
];

export const BONUS_WEAPONS: WeaponEntry[] = [
  {
    "id": "weapon-bonus-stone-hatchet",
    "nameTr": "Taş Balta (İsteğe Bağlı GTA Online Bonus Silahı)",
    "nameEn": "Stone Hatchet",
    "category": "melee",
    "unlockTr": "Yalnızca GTA Online'da Maude Eccles ödül avı görevini tamamlayıp aynı Rockstar hesabıyla bağlananlar için Owanjila kuzeyindeki Kızılderili Mezarlığında (Native Burial) açılır. Standart 63/63 Hikaye Compendium sayacına dahil değildir.",
    "locationTr": "Native Burial (Owanjila kuzeyi) — Yalnızca GTAO bonusu.",
    "missable": false,
    "isBonusExcluded": true,
    "region": "west-elizabeth"
  }
];
