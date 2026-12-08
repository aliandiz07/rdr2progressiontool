import { CampLedgerItem, CraftableItem, MaterialDef } from '../types/checklist';

export const MATERIALS: Record<string, MaterialDef> = {
  "legendary-bear-pelt": {
    "id": "legendary-bear-pelt",
    "nameTr": "Efsanevi Bharati Boz Ayı Postu",
    "nameEn": "Legendary Bear Pelt",
    "category": "legendary",
    "region": "ambarino",
    "huntingTipTr": "Bölüm 2 Hosea görevi sonrası Grizzlies East (O'Creagh's Run kuzeyi)."
  },
  "perfect-bison-pelt": {
    "id": "perfect-bison-pelt",
    "nameTr": "Kusursuz Bizon Postu (3★)",
    "nameEn": "Perfect Bison Pelt",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek / Keskin Nişancı kafadan — Heartland Overflow batısı."
  },
  "perfect-bull-hide": {
    "id": "perfect-bull-hide",
    "nameTr": "Kusursuz Boğa Derisi (3★)",
    "nameEn": "Perfect Bull Hide",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek kafadan — Carmody Dell, Hill Haven Ranch, Guthrie Farm."
  },
  "perfect-boar-pelt": {
    "id": "perfect-boar-pelt",
    "nameTr": "Kusursuz Yaban Domuzu Postu (3★)",
    "nameEn": "Perfect Boar Pelt",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Tüfek (Bolt Action) — Bluewater Marsh, Scarlett Meadows, Big Valley."
  },
  "perfect-rabbit-pelt": {
    "id": "perfect-rabbit-pelt",
    "nameTr": "Kusursuz Tavşan Postu (3★)",
    "nameEn": "Perfect Rabbit Pelt",
    "category": "pelt",
    "region": "various",
    "huntingTipTr": "Varmint Rifle — Tüm haritada bol."
  },
  "perfect-raccoon-pelt": {
    "id": "perfect-raccoon-pelt",
    "nameTr": "Kusursuz Rakun Postu (3★)",
    "nameEn": "Perfect Raccoon Pelt",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Varmint Rifle — Gece saatlerinde Bolger Glade, Dewberry Creek, Big Valley."
  },
  "perfect-beaver-pelt": {
    "id": "perfect-beaver-pelt",
    "nameTr": "Kusursuz Kunduz Postu (3★)",
    "nameEn": "Perfect Beaver Pelt",
    "category": "pelt",
    "region": "west-elizabeth",
    "huntingTipTr": "Varmint Rifle — Owanjila Gölü kıyıları ve Elysian Pool güneyi."
  },
  "hawk-feather": {
    "id": "hawk-feather",
    "nameTr": "Şahin Tüyü",
    "nameEn": "Hawk Feather",
    "category": "feather",
    "region": "ambarino",
    "huntingTipTr": "Cumberland Forest, Grizzlies, Twin Stack Pass."
  },
  "legendary-buck-pelt": {
    "id": "legendary-buck-pelt",
    "nameTr": "Efsanevi Erkek Geyik Postu",
    "nameEn": "Legendary Buck Pelt",
    "category": "legendary",
    "region": "west-elizabeth",
    "huntingTipTr": "Big Valley (Strawberry kuzeybatısı) — İLK AVLA! Buck Antler Trinket 3★ post şansını artırır!"
  },
  "perfect-ram-hide": {
    "id": "perfect-ram-hide",
    "nameTr": "Kusursuz Bighorn Koç Derisi (3★)",
    "nameEn": "Perfect Ram Hide",
    "category": "pelt",
    "region": "ambarino",
    "huntingTipTr": "Tüfek — Cattail Pond, Cumberland Forest, Valentine batısı."
  },
  "perfect-elk-pelt": {
    "id": "perfect-elk-pelt",
    "nameTr": "Kusursuz Kanada Geyiği (Elk) Postu (3★)",
    "nameEn": "Perfect Elk Pelt",
    "category": "pelt",
    "region": "ambarino",
    "huntingTipTr": "Tüfek + Express kafadan — Cattail Pond, Cumberland Falls, Ambarino."
  },
  "legendary-fox-pelt": {
    "id": "legendary-fox-pelt",
    "nameTr": "Efsanevi Tilki Postu",
    "nameEn": "Legendary Fox Pelt",
    "category": "legendary",
    "region": "lemoyne",
    "huntingTipTr": "Mattock Pond (Rhodes kuzeyi)."
  },
  "legendary-beaver-pelt": {
    "id": "legendary-beaver-pelt",
    "nameTr": "Efsanevi Kunduz Postu",
    "nameEn": "Legendary Beaver Pelt",
    "category": "legendary",
    "region": "new-hanover",
    "huntingTipTr": "Elysian Pool güneybatısı (Van Horn batısı)."
  },
  "legendary-boar-pelt": {
    "id": "legendary-boar-pelt",
    "nameTr": "Efsanevi Yaban Domuzu Postu",
    "nameEn": "Legendary Boar Pelt",
    "category": "legendary",
    "region": "lemoyne",
    "huntingTipTr": "Bluewater Marsh (Lagras kuzeyi)."
  },
  "cardinal-feather": {
    "id": "cardinal-feather",
    "nameTr": "Kardinal Kuşu Tüyü",
    "nameEn": "Cardinal Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Dakota River & Kamassa River nehir kayaları."
  },
  "legendary-tatanka-bison-pelt": {
    "id": "legendary-tatanka-bison-pelt",
    "nameTr": "Efsanevi Tatanka Bizon Postu",
    "nameEn": "Legendary Tatanka Bison Pelt",
    "category": "legendary",
    "region": "new-austin",
    "huntingTipTr": "Hennigan's Stead (Manteca Falls güneyi — Epilogue)."
  },
  "legendary-cougar-pelt": {
    "id": "legendary-cougar-pelt",
    "nameTr": "Efsanevi Puma Postu",
    "nameEn": "Legendary Cougar Pelt",
    "category": "legendary",
    "region": "new-austin",
    "huntingTipTr": "Gaptooth Ridge (Tumbleweed batısı — Epilogue)."
  },
  "turkey-feather": {
    "id": "turkey-feather",
    "nameTr": "Hindi Tüyü",
    "nameEn": "Turkey Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Ormanlık alanlar, Horseshoe Overlook çevresi."
  },
  "legendary-wolf-pelt": {
    "id": "legendary-wolf-pelt",
    "nameTr": "Efsanevi Kurt Postu",
    "nameEn": "Legendary Wolf Pelt",
    "category": "legendary",
    "region": "ambarino",
    "huntingTipTr": "Cotorra Springs (Bacchus Bridge batısı)."
  },
  "perfect-goat-hide": {
    "id": "perfect-goat-hide",
    "nameTr": "Kusursuz Keçi Derisi (3★)",
    "nameEn": "Perfect Goat Hide",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Repeater / Yay — Larned Sod, Emerald Ranch, Rathskeller Fork."
  },
  "legendary-coyote-pelt": {
    "id": "legendary-coyote-pelt",
    "nameTr": "Efsanevi Çakal Postu",
    "nameEn": "Legendary Coyote Pelt",
    "category": "legendary",
    "region": "lemoyne",
    "huntingTipTr": "Scarlett Meadows (Rhodes kuzeybatısı, eski değirmen yakını)."
  },
  "eagle-feather": {
    "id": "eagle-feather",
    "nameTr": "Kartal Tüyü",
    "nameEn": "Eagle Feather",
    "category": "feather",
    "region": "ambarino",
    "huntingTipTr": "Dağ zirveleri, Dakota River kayaları, Mount Shann."
  },
  "legendary-pronghorn-hide": {
    "id": "legendary-pronghorn-hide",
    "nameTr": "Efsanevi Antilop Derisi",
    "nameEn": "Legendary Pronghorn Hide",
    "category": "legendary",
    "region": "new-austin",
    "huntingTipTr": "Rio Del Lobo Rock (New Austin — Epilogue)."
  },
  "perfect-moose-pelt": {
    "id": "perfect-moose-pelt",
    "nameTr": "Kusursuz Sığın (Moose) Postu (3★)",
    "nameEn": "Perfect Moose Pelt",
    "category": "pelt",
    "region": "ambarino",
    "huntingTipTr": "Tüfek + Express — Lake Isabella, Cairn Lake, Brandywine Drop, Owanjila."
  },
  "perfect-fox-pelt": {
    "id": "perfect-fox-pelt",
    "nameTr": "Kusursuz Tilki Postu (3★)",
    "nameEn": "Perfect Fox Pelt",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Repeater kafadan — Rhodes çevresi, Heartlands, Big Valley."
  },
  "perfect-cow-hide": {
    "id": "perfect-cow-hide",
    "nameTr": "Kusursuz İnek Derisi (3★)",
    "nameEn": "Perfect Cow Hide",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek kafadan — Emerald Ranch, Carmody Dell, Guthrie Farm."
  },
  "perfect-muskrat-pelt": {
    "id": "perfect-muskrat-pelt",
    "nameTr": "Kusursuz Misk Sıçanı Postu (3★)",
    "nameEn": "Perfect Muskrat Pelt",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Varmint Rifle — Nehir kıyıları, Bayou Nwa, Owanjila."
  },
  "legendary-alligator-skin": {
    "id": "legendary-alligator-skin",
    "nameTr": "Efsanevi Boğa Timsahı Derisi",
    "nameEn": "Legendary Alligator Skin",
    "category": "legendary",
    "region": "lemoyne",
    "huntingTipTr": "Bölüm 6 'That's Murfree Country' sonrası Bayou Nwa (Lagras batısı)."
  },
  "perfect-snake-skin": {
    "id": "perfect-snake-skin",
    "nameTr": "Kusursuz Yılan Derisi (3★)",
    "nameEn": "Perfect Snake Skin",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Küçük Av Oku kafadan — Bayou Nwa suları, Dewberry Creek, Flat Iron Lake adaları."
  },
  "legendary-panther-pelt": {
    "id": "legendary-panther-pelt",
    "nameTr": "Efsanevi Giaguaro Panteri Postu",
    "nameEn": "Legendary Panther Pelt",
    "category": "legendary",
    "region": "lemoyne",
    "huntingTipTr": "Master Hunter 9 tamamlandıktan sonra Bolger Glade güneyi!"
  },
  "perfect-gila-monster-skin": {
    "id": "perfect-gila-monster-skin",
    "nameTr": "Kusursuz Gila Canavarı Derisi (3★)",
    "nameEn": "Perfect Gila Monster Skin",
    "category": "pelt",
    "region": "new-austin",
    "huntingTipTr": "Varmint Rifle — New Austin (Cholla Springs / Rio Bravo)."
  },
  "legendary-bighorn-ram-hide": {
    "id": "legendary-bighorn-ram-hide",
    "nameTr": "Efsanevi Bighorn Koçu Derisi",
    "nameEn": "Legendary Bighorn Ram Hide",
    "category": "legendary",
    "region": "ambarino",
    "huntingTipTr": "Cattail Pond (Valentine batısı)."
  },
  "legendary-moose-pelt": {
    "id": "legendary-moose-pelt",
    "nameTr": "Efsanevi Sığın (Moose) Postu",
    "nameEn": "Legendary Moose Pelt",
    "category": "legendary",
    "region": "new-hanover",
    "huntingTipTr": "Roanoke Ridge kuzeydoğusu (Willard's Rest yakını)."
  },
  "perfect-wolf-pelt": {
    "id": "perfect-wolf-pelt",
    "nameTr": "Kusursuz Kurt Postu (3★)",
    "nameEn": "Perfect Wolf Pelt",
    "category": "pelt",
    "region": "ambarino",
    "huntingTipTr": "Tüfek / Yay kafadan — Grizzlies, Cotorra Springs, Big Valley."
  },
  "legendary-white-bison-pelt": {
    "id": "legendary-white-bison-pelt",
    "nameTr": "Efsanevi Beyaz Bizon Postu",
    "nameEn": "Legendary White Bison Pelt",
    "category": "legendary",
    "region": "ambarino",
    "huntingTipTr": "Lake Isabella kuzey kıyısı."
  },
  "legendary-elk-pelt": {
    "id": "legendary-elk-pelt",
    "nameTr": "Efsanevi Kanada Geyiği (Elk) Postu",
    "nameEn": "Legendary Elk Pelt",
    "category": "legendary",
    "region": "new-hanover",
    "huntingTipTr": "Bacchus Station doğusu (Fort Wallace kuzeydoğusu)."
  },
  "perfect-sheep-hide": {
    "id": "perfect-sheep-hide",
    "nameTr": "Kusursuz Koyun Derisi (3★)",
    "nameEn": "Perfect Sheep Hide",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek/Yay — Emerald Ranch, Valentine ağılları."
  },
  "perfect-pronghorn-hide": {
    "id": "perfect-pronghorn-hide",
    "nameTr": "Kusursuz Antilop Derisi (3★)",
    "nameEn": "Perfect Pronghorn Hide",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek — Heartlands, Big Valley, New Austin."
  },
  "perfect-collared-peccary-pig-pelt": {
    "id": "perfect-collared-peccary-pig-pelt",
    "nameTr": "Kusursuz Yakalı Pekari Postu (3★)",
    "nameEn": "Perfect Collared Peccary Pig Pelt",
    "category": "pelt",
    "region": "new-austin",
    "huntingTipTr": "Tüfek/Repeater — New Austin (Armadillo/Cholla Springs)."
  },
  "perfect-iguana-skin": {
    "id": "perfect-iguana-skin",
    "nameTr": "Kusursuz İguana Derisi (3★)",
    "nameEn": "Perfect Iguana Skin",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Varmint Rifle — Clemens Point batısındaki Flat Iron Lake adaları (Bölüm 3'ten itibaren kolay!)."
  },
  "perfect-panther-pelt": {
    "id": "perfect-panther-pelt",
    "nameTr": "Kusursuz Panter Postu (3★)",
    "nameEn": "Perfect Panther Pelt",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Tüfek + Express kafadan — Old Harry Fen ormanı (Braithwaite Manor güneydoğusu)."
  },
  "perfect-buck-pelt": {
    "id": "perfect-buck-pelt",
    "nameTr": "Kusursuz Erkek Geyik Postu (3★)",
    "nameEn": "Perfect Buck Pelt",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek kafadan — Big Valley, Heartlands, Cumberland Forest."
  },
  "perfect-ox-hide": {
    "id": "perfect-ox-hide",
    "nameTr": "Kusursuz Öküz Derisi (3★)",
    "nameEn": "Perfect Ox Hide",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek kafadan — Emerald Ranch, Guthrie Farm, Braithwaite Manor."
  },
  "perfect-coyote-pelt": {
    "id": "perfect-coyote-pelt",
    "nameTr": "Kusursuz Çakal Postu (3★)",
    "nameEn": "Perfect Coyote Pelt",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Repeater kafadan — Heartlands, Scarlett Meadows, Hennigan's Stead."
  },
  "perfect-deer-pelt": {
    "id": "perfect-deer-pelt",
    "nameTr": "Kusursuz Geyik Postu (3★)",
    "nameEn": "Perfect Deer Pelt",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek veya Yay + Normal Ok kafadan — Her bölgede bol."
  },
  "perfect-pig-hide": {
    "id": "perfect-pig-hide",
    "nameTr": "Kusursuz Domuz Derisi (3★)",
    "nameEn": "Perfect Pig Hide",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Tüfek/Yay — Flatneck Station, Valentine ahırları, Granger's Hoggery."
  },
  "perfect-armadillo-pelt": {
    "id": "perfect-armadillo-pelt",
    "nameTr": "Kusursuz Armadillo Postu (3★)",
    "nameEn": "Perfect Armadillo Pelt",
    "category": "pelt",
    "region": "new-austin",
    "huntingTipTr": "Varmint Rifle — Cholla Springs / New Austin."
  },
  "perfect-cougar-pelt": {
    "id": "perfect-cougar-pelt",
    "nameTr": "Kusursuz Puma Postu (3★)",
    "nameEn": "Perfect Cougar Pelt",
    "category": "pelt",
    "region": "west-elizabeth",
    "huntingTipTr": "Tüfek + Express veya Zehirli Ok — Black Bone Forest (Tuzakçı yolu) ve Roanoke Ridge."
  },
  "perfect-black-bear-pelt": {
    "id": "perfect-black-bear-pelt",
    "nameTr": "Kusursuz Kara Ayı Postu (3★)",
    "nameEn": "Perfect Black Bear Pelt",
    "category": "pelt",
    "region": "west-elizabeth",
    "huntingTipTr": "Tüfek + Express mermi — Big Valley, Roanoke Ridge, Bayou kuzeyi."
  },
  "perfect-badger-pelt": {
    "id": "perfect-badger-pelt",
    "nameTr": "Kusursuz Porsuk Postu (3★)",
    "nameEn": "Perfect Badger Pelt",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Varmint Rifle — Bolger Glade, Riggs Station, Heartlands (gece daha sık)."
  },
  "perfect-alligator-skin": {
    "id": "perfect-alligator-skin",
    "nameTr": "Kusursuz Timsah Derisi (3★)",
    "nameEn": "Perfect Alligator Skin",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Tüfek (Bolt Action/Springfield) ile kafadan tek atış — Bayou Nwa."
  },
  "perfect-bear-pelt": {
    "id": "perfect-bear-pelt",
    "nameTr": "Kusursuz Boz Ayı Postu (3★)",
    "nameEn": "Perfect Grizzly Bear Pelt",
    "category": "pelt",
    "region": "west-elizabeth",
    "huntingTipTr": "Tüfek / Keskin Nişancı + Express mermi kafadan — Big Valley / Wallace Station kuzeybatısı."
  },
  "robin-feather": {
    "id": "robin-feather",
    "nameTr": "Kızılgerdan (Robin) Tüyü",
    "nameEn": "Robin Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Fort Brennand duvarları ve Upper Montana River kayaları."
  },
  "oriole-feather": {
    "id": "oriole-feather",
    "nameTr": "Sarıasma (Oriole) Tüyü",
    "nameEn": "Oriole Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Dakota River, Ringneck Creek, Fort Brennand çevresi."
  },
  "raven-feather": {
    "id": "raven-feather",
    "nameTr": "Kuzgun Tüyü",
    "nameEn": "Raven Feather",
    "category": "feather",
    "region": "various",
    "huntingTipTr": "Leşlerin etrafında her yerde bol."
  },
  "woodpecker-feather": {
    "id": "woodpecker-feather",
    "nameTr": "Ağaçkakan Tüyü",
    "nameEn": "Woodpecker Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Fort Brennand, Braithwaite ormanları, Little Creek River."
  },
  "chicken-feather": {
    "id": "chicken-feather",
    "nameTr": "Tavuk Tüyü",
    "nameEn": "Chicken Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Emerald Ranch, Lagras, Rathskeller Fork."
  },
  "goose-feather": {
    "id": "goose-feather",
    "nameTr": "Kaz Tüyü",
    "nameEn": "Goose Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Heartland Overflow ve Bard's Crossing."
  },
  "quail-feather": {
    "id": "quail-feather",
    "nameTr": "Bıldırcın Tüyü",
    "nameEn": "Quail Feather",
    "category": "feather",
    "region": "west-elizabeth",
    "huntingTipTr": "Great Plains, Big Valley, Scarlett Meadows."
  },
  "pheasant-feather": {
    "id": "pheasant-feather",
    "nameTr": "Sülün Tüyü",
    "nameEn": "Pheasant Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Heartlands ve Scarlett Meadows çimenlikleri."
  },
  "owl-feather": {
    "id": "owl-feather",
    "nameTr": "Baykuş Tüyü",
    "nameEn": "Owl Feather",
    "category": "feather",
    "region": "lemoyne",
    "huntingTipTr": "Gece saatlerinde Emerald Ranch, Bayou Nwa, Tall Trees."
  },
  "rooster-feather": {
    "id": "rooster-feather",
    "nameTr": "Horoz Tüyü",
    "nameEn": "Rooster Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Emerald Ranch, Downes Ranch, Lagras."
  },
  "songbird-feather": {
    "id": "songbird-feather",
    "nameTr": "Ötücü Kuş (Songbird) Tüyü",
    "nameEn": "Songbird Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Kamassa River / Dakota River kayalıkları, Fort Brennand."
  },
  "sparrow-feather": {
    "id": "sparrow-feather",
    "nameTr": "Serçe Tüyü",
    "nameEn": "Sparrow Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Dakota River kıyıları ve Fort Brennand."
  },
  "cedar-waxwing-feather": {
    "id": "cedar-waxwing-feather",
    "nameTr": "Sedir İpek Kuşu Tüyü",
    "nameEn": "Cedar Waxwing Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Sürü halinde uçarlar — Heartlands / Roanoke Ridge."
  },
  "blue-jay-feather": {
    "id": "blue-jay-feather",
    "nameTr": "Mavi Alakarga Tüyü",
    "nameEn": "Blue Jay Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Roanoke Ridge / Kamassa River kayalıkları."
  },
  "duck-feather": {
    "id": "duck-feather",
    "nameTr": "Ördek Tüyü",
    "nameEn": "Duck Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Heartland Overflow, Dakota River, Owanjila."
  },
  "perfect-opossum-pelt": {
    "id": "perfect-opossum-pelt",
    "nameTr": "Kusursuz Keseli Sıçan Postu (3★)",
    "nameEn": "Perfect Opossum Pelt",
    "category": "pelt",
    "region": "west-elizabeth",
    "huntingTipTr": "Varmint Rifle — Gece saatlerinde Riggs Station, Black Bone Forest, Ringneck Creek."
  },
  "pigeon-feather": {
    "id": "pigeon-feather",
    "nameTr": "Güvercin Tüyü",
    "nameEn": "Pigeon Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Bard's Crossing demiryolu köprüsü korkulukları!"
  },
  "perfect-rat-pelt": {
    "id": "perfect-rat-pelt",
    "nameTr": "Kusursuz Sıçan Postu (3★)",
    "nameEn": "Perfect Rat Pelt",
    "category": "pelt",
    "region": "lemoyne",
    "huntingTipTr": "Küçük Av Oku (Small Game Arrow) — Saint Denis barı rastgele olayı (2 kez!), Limpany, Elysian Pool mağarası."
  },
  "crow-feather": {
    "id": "crow-feather",
    "nameTr": "Karga Tüyü",
    "nameEn": "Crow Feather",
    "category": "feather",
    "region": "various",
    "huntingTipTr": "Tüm haritada bol."
  },
  "vulture-feather": {
    "id": "vulture-feather",
    "nameTr": "Akbaba Tüyü",
    "nameEn": "Vulture Feather",
    "category": "feather",
    "region": "new-hanover",
    "huntingTipTr": "Leş bırakıp bekle; ayrıca Twin Stack Pass / New Austin."
  },
  "seagull-feather": {
    "id": "seagull-feather",
    "nameTr": "Martı Tüyü",
    "nameEn": "Seagull Feather",
    "category": "feather",
    "region": "lemoyne",
    "huntingTipTr": "Flat Iron Lake kıyıları, Saint Denis limanı, Van Horn."
  },
  "perfect-skunk-pelt": {
    "id": "perfect-skunk-pelt",
    "nameTr": "Kusursuz Kokarca Postu (3★)",
    "nameEn": "Perfect Skunk Pelt",
    "category": "pelt",
    "region": "west-elizabeth",
    "huntingTipTr": "Varmint Rifle — Gece Black Bone Forest, Riggs Station, Ringneck Creek."
  },
  "perfect-squirrel-pelt": {
    "id": "perfect-squirrel-pelt",
    "nameTr": "Kusursuz Sincap Postu (3★)",
    "nameEn": "Perfect Squirrel Pelt",
    "category": "pelt",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — Ormanlık alanlar, Horseshoe Overlook çevresi."
  },
  "loon-feather": {
    "id": "loon-feather",
    "nameTr": "Dalgıç Kuşu (Loon) Tüyü",
    "nameEn": "Loon Feather",
    "category": "feather",
    "region": "west-elizabeth",
    "huntingTipTr": "Owanjila Gölü, O'Creagh's Run, Elysian Pool."
  },
  "condor-feather": {
    "id": "condor-feather",
    "nameTr": "Kondor Tüyü",
    "nameEn": "Condor Feather",
    "category": "feather",
    "region": "new-austin",
    "huntingTipTr": "New Austin kanyonları (Rio Bravo, Gaptooth Ridge)."
  },
  "perfect-ram-carcass": {
    "id": "perfect-ram-carcass",
    "nameTr": "Kusursuz Bighorn Koç Leşi (3★ - Bütün)",
    "nameEn": "Perfect Ram Carcass",
    "category": "carcass",
    "region": "ambarino",
    "huntingTipTr": "Yüzmeden bütün leş olarak Pearson'a bağışla."
  },
  "perfect-pronghorn-carcass": {
    "id": "perfect-pronghorn-carcass",
    "nameTr": "Kusursuz Antilop Leşi (3★ - Bütün)",
    "nameEn": "Perfect Pronghorn Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Yüzmeden bütün leş olarak Pearson'a bağışla."
  },
  "moose-antler": {
    "id": "moose-antler",
    "nameTr": "Sığın (Moose) Boynuzu",
    "nameEn": "Moose Antler",
    "category": "other",
    "region": "ambarino",
    "huntingTipTr": "Erkek Batı Sığını (Western Bull Moose) avla (yıldız fark etmez)."
  },
  "perfect-wolf-carcass": {
    "id": "perfect-wolf-carcass",
    "nameTr": "Kusursuz Kurt Leşi (3★ - Bütün)",
    "nameEn": "Perfect Wolf Carcass",
    "category": "carcass",
    "region": "ambarino",
    "huntingTipTr": "Yüzmeden bütün leş olarak Pearson'a bağışla."
  },
  "elk-antler": {
    "id": "elk-antler",
    "nameTr": "Kanada Geyiği (Elk) Boynuzu",
    "nameEn": "Elk Antler",
    "category": "other",
    "region": "ambarino",
    "huntingTipTr": "Erkek Kanada Geyiği (Bull Elk) avla (yıldız fark etmez)."
  },
  "buck-antlers": {
    "id": "buck-antlers",
    "nameTr": "Erkek Geyik Boynuzu",
    "nameEn": "Buck Antlers",
    "category": "other",
    "region": "new-hanover",
    "huntingTipTr": "Ak Kuyruklu Erkek Geyik (Whitetail Buck) avla (yıldız fark etmez)."
  },
  "snowy-egret-plume": {
    "id": "snowy-egret-plume",
    "nameTr": "Kar Beyazı Ak Balıkçıl Tüyü (Egzotik)",
    "nameEn": "Snowy Egret Plume",
    "category": "feather",
    "region": "lemoyne",
    "huntingTipTr": "İPUCU: Bölüm 2-3'te Bayou Nwa'dan önceden topla (görev başlayınca spawn düşer!)."
  },
  "little-egret-plume": {
    "id": "little-egret-plume",
    "nameTr": "Küçük Ak Balıkçıl Tüyü (Egzotik)",
    "nameEn": "Little Egret Plume",
    "category": "feather",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa bataklıkları — görev başlamadan önce biriktir!"
  },
  "reddish-egret-plume": {
    "id": "reddish-egret-plume",
    "nameTr": "Kızıl Ak Balıkçıl Tüyü (Egzotik)",
    "nameEn": "Reddish Egret Plume",
    "category": "feather",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa / Bluewater Marsh — önceden topla!"
  },
  "lady-of-the-night-orchid": {
    "id": "lady-of-the-night-orchid",
    "nameTr": "Gecenin Hanımı Orkidesi",
    "nameEn": "Lady of the Night Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa & Scarlett Meadows ağaç gövdeleri."
  },
  "heron-plume": {
    "id": "heron-plume",
    "nameTr": "Balıkçıl Tüyü (Egzotik)",
    "nameEn": "Heron Plume",
    "category": "feather",
    "region": "lemoyne",
    "huntingTipTr": "Bluewater Marsh & Bayou Nwa (Great Blue / Tricolored Heron)."
  },
  "lady-slipper-orchid": {
    "id": "lady-slipper-orchid",
    "nameTr": "Kadın Terliği Orkidesi",
    "nameEn": "Lady Slipper Orchid",
    "category": "orchid",
    "region": "west-elizabeth",
    "huntingTipTr": "Big Valley & West Elizabeth orman tabanı."
  },
  "moccasin-flower-orchid": {
    "id": "moccasin-flower-orchid",
    "nameTr": "Mokasen Çiçeği Orkidesi",
    "nameEn": "Moccasin Flower Orchid",
    "category": "orchid",
    "region": "new-hanover",
    "huntingTipTr": "Roanoke Ridge & Butcher Creek çevresi."
  },
  "gator-egg": {
    "id": "gator-egg",
    "nameTr": "Timsah Yumurtası (Egzotik)",
    "nameEn": "Gator Egg",
    "category": "other",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa & Bluewater Marsh kıyılarındaki yuvalar (yuva başına 3-5 yumurta)."
  },
  "acunas-star-orchid": {
    "id": "acunas-star-orchid",
    "nameTr": "Acuna'nın Yıldızı Orkidesi",
    "nameEn": "Acuna's Star Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa (Shady Belle / Caliga Hall bataklık ağaçları)."
  },
  "cigar-orchid": {
    "id": "cigar-orchid",
    "nameTr": "Puro Orkidesi",
    "nameEn": "Cigar Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa & Bluewater Marsh ağaçları."
  },
  "ghost-orchid": {
    "id": "ghost-orchid",
    "nameTr": "Hayalet Orkide",
    "nameEn": "Ghost Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bluewater Marsh & Bayou Nwa yüksek ağaç gövdeleri."
  },
  "spoonbill-plume": {
    "id": "spoonbill-plume",
    "nameTr": "Pembe Kaşıkçı Tüyü (Egzotik)",
    "nameEn": "Spoonbill Plume",
    "category": "feather",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa / Kamassa River güney kıyıları — görevden önce topla!"
  },
  "night-scented-orchid": {
    "id": "night-scented-orchid",
    "nameTr": "Gece Kokulu Orkide",
    "nameEn": "Night Scented Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa ağaç gövdeleri (Lakay & Saint Denis kuzeyi)."
  },
  "rat-tail-orchid": {
    "id": "rat-tail-orchid",
    "nameTr": "Sıçan Kuyruğu Orkidesi",
    "nameEn": "Rat Tail Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa ağaçları."
  },
  "spider-orchid": {
    "id": "spider-orchid",
    "nameTr": "Örümcek Orkidesi",
    "nameEn": "Spider Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa ağaçları."
  },
  "clamshell-orchid": {
    "id": "clamshell-orchid",
    "nameTr": "İstiridye Orkidesi",
    "nameEn": "Clamshell Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bayou Nwa / Lagras çevresi."
  },
  "dragons-mouth-orchid": {
    "id": "dragons-mouth-orchid",
    "nameTr": "Ejderha Ağzı Orkidesi",
    "nameEn": "Dragon's Mouth Orchid",
    "category": "orchid",
    "region": "ambarino",
    "huntingTipTr": "Grizzlies East (O'Creagh's Run & Moonstone Pond çevresi)."
  },
  "queens-orchid": {
    "id": "queens-orchid",
    "nameTr": "Kraliçe Orkidesi",
    "nameEn": "Queen's Orchid",
    "category": "orchid",
    "region": "lemoyne",
    "huntingTipTr": "Bluewater Marsh & Bayou Nwa bataklıkları."
  },
  "sparrow-egg-orchid": {
    "id": "sparrow-egg-orchid",
    "nameTr": "Serçe Yumurtası Orkidesi",
    "nameEn": "Sparrow Egg Orchid",
    "category": "orchid",
    "region": "new-hanover",
    "huntingTipTr": "Roanoke Ridge orman tabanı."
  },
  "perfect-squirrel-carcass": {
    "id": "perfect-squirrel-carcass",
    "nameTr": "Kusursuz Sincap Leşi (3★ - Bütün)",
    "nameEn": "Perfect Squirrel Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-rabbit-carcass": {
    "id": "perfect-rabbit-carcass",
    "nameTr": "Kusursuz Tavşan Leşi (3★ - Bütün)",
    "nameEn": "Perfect Rabbit Carcass",
    "category": "carcass",
    "region": "various",
    "huntingTipTr": "Varmint Rifle — YÜZME! En son avla ve hemen postala (bozulur)."
  },
  "perfect-cardinal-carcass": {
    "id": "perfect-cardinal-carcass",
    "nameTr": "Kusursuz Kardinal Leşi (3★ - Bütün)",
    "nameEn": "Perfect Cardinal Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-rat-carcass": {
    "id": "perfect-rat-carcass",
    "nameTr": "Kusursuz Sıçan Leşi (3★ - Bütün)",
    "nameEn": "Perfect Rat Carcass",
    "category": "carcass",
    "region": "lemoyne",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-woodpecker-carcass": {
    "id": "perfect-woodpecker-carcass",
    "nameTr": "Kusursuz Ağaçkakan Leşi (3★ - Bütün)",
    "nameEn": "Perfect Woodpecker Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-chipmunk-carcass": {
    "id": "perfect-chipmunk-carcass",
    "nameTr": "Kusursuz Çizgili Sincap Leşi (3★ - Bütün)",
    "nameEn": "Perfect Chipmunk Carcass",
    "category": "carcass",
    "region": "west-elizabeth",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-opossum-carcass": {
    "id": "perfect-opossum-carcass",
    "nameTr": "Kusursuz Keseli Sıçan Leşi (3★ - Bütün)",
    "nameEn": "Perfect Opossum Carcass",
    "category": "carcass",
    "region": "west-elizabeth",
    "huntingTipTr": "Varmint Rifle — YÜZME! En son avla ve hemen postala."
  },
  "perfect-oriole-carcass": {
    "id": "perfect-oriole-carcass",
    "nameTr": "Kusursuz Sarıasma Leşi (3★ - Bütün)",
    "nameEn": "Perfect Oriole Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-robin-carcass": {
    "id": "perfect-robin-carcass",
    "nameTr": "Kusursuz Kızılgerdan Leşi (3★ - Bütün)",
    "nameEn": "Perfect Robin Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-songbird-carcass": {
    "id": "perfect-songbird-carcass",
    "nameTr": "Kusursuz Ötücü Kuş Leşi (3★ - Bütün)",
    "nameEn": "Perfect Songbird Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-sparrow-carcass": {
    "id": "perfect-sparrow-carcass",
    "nameTr": "Kusursuz Serçe Leşi (3★ - Bütün)",
    "nameEn": "Perfect Sparrow Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-toad-carcass": {
    "id": "perfect-toad-carcass",
    "nameTr": "Kusursuz Kara Kurbağası Leşi (3★ - Bütün)",
    "nameEn": "Perfect Toad Carcass",
    "category": "carcass",
    "region": "lemoyne",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-bullfrog-carcass": {
    "id": "perfect-bullfrog-carcass",
    "nameTr": "Kusursuz Boğa Kurbağası Leşi (3★ - Bütün)",
    "nameEn": "Perfect Bullfrog Carcass",
    "category": "carcass",
    "region": "lemoyne",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-skunk-carcass": {
    "id": "perfect-skunk-carcass",
    "nameTr": "Kusursuz Kokarca Leşi (3★ - Bütün)",
    "nameEn": "Perfect Skunk Carcass",
    "category": "carcass",
    "region": "west-elizabeth",
    "huntingTipTr": "Varmint Rifle — YÜZME! En son avla ve hemen postala."
  },
  "perfect-cedar-waxwing-carcass": {
    "id": "perfect-cedar-waxwing-carcass",
    "nameTr": "Kusursuz Sedir İpek Kuşu Leşi (3★ - Bütün)",
    "nameEn": "Perfect Cedar Waxwing Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-bat-carcass": {
    "id": "perfect-bat-carcass",
    "nameTr": "Kusursuz Yarasa Leşi (3★ - Bütün)",
    "nameEn": "Perfect Bat Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — Elysian Pool mağarası. YÜZME!"
  },
  "perfect-blue-jay-carcass": {
    "id": "perfect-blue-jay-carcass",
    "nameTr": "Kusursuz Mavi Alakarga Leşi (3★ - Bütün)",
    "nameEn": "Perfect Blue Jay Carcass",
    "category": "carcass",
    "region": "new-hanover",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-crow-carcass": {
    "id": "perfect-crow-carcass",
    "nameTr": "Kusursuz Karga Leşi (3★ - Bütün)",
    "nameEn": "Perfect Crow Carcass",
    "category": "carcass",
    "region": "various",
    "huntingTipTr": "Küçük Av Oku — YÜZME! Çantada bozulmaz."
  },
  "perfect-beaver-carcass": {
    "id": "perfect-beaver-carcass",
    "nameTr": "Kusursuz Kunduz Leşi (3★ - Bütün)",
    "nameEn": "Perfect Beaver Carcass",
    "category": "carcass",
    "region": "west-elizabeth",
    "huntingTipTr": "Varmint Rifle — YÜZME! En son avla ve hemen postala (Epilogue 1 sonrası!)."
  }
};

export const CAMP_LEDGER: CampLedgerItem[] = [
  {
    "id": "ledger-first-things-first-dutchs-lodging",
    "nameTr": "İlk Önce Önemli Olanlar (Dutch'ın Çadırı)",
    "nameEn": "First Things First (Dutch's Lodging)",
    "categoryTr": "Barınma",
    "cost": "$220",
    "effectTr": "Diğer çete üyelerinin kamp bağışlarını artırır.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-next-in-line-arthurs-lodging-and-fast-travel",
    "nameTr": "Sıradaki (Arthur'un Çadırı & Hızlı Seyahat Haritası)",
    "nameEn": "Next in Line (Arthur's Lodging & Fast Travel)",
    "categoryTr": "Barınma",
    "cost": "$325",
    "effectTr": "Kamp haritasından Hızlı Seyahat (Fast Travel) açılır!",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-leather-working-tools",
    "nameTr": "Deri İşleme Aletleri",
    "nameEn": "Leather Working Tools",
    "categoryTr": "Üretim",
    "cost": "$225",
    "effectTr": "Pearson'da tüm Çantaların ve Kamp Kozmetiklerinin üretimini açar!",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-medicine-wagon-tier-1",
    "nameTr": "İlaç Arabası — Seviye 1",
    "nameEn": "Medicine Wagon - Tier 1",
    "categoryTr": "İlaç",
    "cost": "$30",
    "effectTr": "Temel sağlık tonikleri ve ilaç stoku.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-medicine-wagon-tier-2",
    "nameTr": "İlaç Arabası — Seviye 2",
    "nameEn": "Medicine Wagon - Tier 2",
    "categoryTr": "İlaç",
    "cost": "$75",
    "effectTr": "İleri düzey sağlık tonikleri + Tonik Çantası önkoşulu.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-medicine-wagon-tier-3",
    "nameTr": "İlaç Arabası — Seviye 3",
    "nameEn": "Medicine Wagon - Tier 3",
    "categoryTr": "İlaç",
    "cost": "$125",
    "effectTr": "En kaliteli ilaç ve şifa iksirleri.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-provisions-wagon-tier-1",
    "nameTr": "Erzak Arabası — Seviye 1",
    "nameEn": "Provisions Wagon - Tier 1",
    "categoryTr": "Erzak",
    "cost": "$30",
    "effectTr": "Temel konserve ve erzak stoku.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-provisions-wagon-tier-2",
    "nameTr": "Erzak Arabası — Seviye 2",
    "nameEn": "Provisions Wagon - Tier 2",
    "categoryTr": "Erzak",
    "cost": "$75",
    "effectTr": "Zenginleştirilmiş erzak + Erzak Çantası önkoşulu.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-provisions-wagon-tier-3",
    "nameTr": "Erzak Arabası — Seviye 3",
    "nameEn": "Provisions Wagon - Tier 3",
    "categoryTr": "Erzak",
    "cost": "$125",
    "effectTr": "Alkol, tütün ve üst düzey kamp erzakı.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-munitions-wagon-tier-1",
    "nameTr": "Mühimmat Arabası — Seviye 1",
    "nameEn": "Munitions Wagon - Tier 1",
    "categoryTr": "Mühimmat",
    "cost": "$30",
    "effectTr": "Standart cephane stoku.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-munitions-wagon-tier-2",
    "nameTr": "Mühimmat Arabası — Seviye 2",
    "nameEn": "Munitions Wagon - Tier 2",
    "categoryTr": "Mühimmat",
    "cost": "$75",
    "effectTr": "Yüksek Hızlı (High Velocity) cephane ve bıçaklar.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-munitions-wagon-tier-3",
    "nameTr": "Mühimmat Arabası — Seviye 3",
    "nameEn": "Munitions Wagon - Tier 3",
    "categoryTr": "Mühimmat",
    "cost": "$125",
    "effectTr": "Express mermi, dinamit ve ateş şişeleri.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-horse-station",
    "nameTr": "At İstasyonu (Horse Station)",
    "nameEn": "Horse Station",
    "categoryTr": "Kamp",
    "cost": "$300",
    "effectTr": "Ahıra gitmeden kamptan kayıtlı atlarını çağırabilirsin.",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-chicken-coop",
    "nameTr": "Tavuk Kümesi",
    "nameEn": "Chicken Coop",
    "categoryTr": "Kamp",
    "cost": "$175",
    "effectTr": "Pearson'ın kamp güvecini altın çekirdekli (Gold Core) yapar!",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-camp-boat-chapter-3",
    "nameTr": "Kamp Sandalı (Bölüm 3)",
    "nameEn": "Camp Boat (Chapter 3)",
    "categoryTr": "Kamp",
    "cost": "$450",
    "effectTr": "Clemens Point kıyısında tekne açar (Flat Iron Lake İguana adasına geçiş için mükemmel!).",
    "chapter": "ch3",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  },
  {
    "id": "ledger-camp-ledger-full-donation-250-trophy",
    "nameTr": "Kamp Kasasına $250 Bağış ('Give to the Poor')",
    "nameEn": "Camp Ledger Full Donation ($250 Trophy)",
    "categoryTr": "Bağış",
    "cost": "$250",
    "effectTr": "Bölüm 2–4 arasında kamp kasasına toplam $250 nakit bağışı (Kaçırılabilir Başarım!).",
    "chapter": "ch2",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Kamp Defteri kalıcı olarak kaybolur!",
    "region": "new-hanover"
  }
];

export const PEARSON_SATCHELS: CraftableItem[] = [
  {
    "id": "satchel-materials-satchel",
    "nameTr": "Malzeme Çantası",
    "nameEn": "Materials Satchel",
    "source": "pearson-satchel",
    "groupNameTr": "Pearson Çantaları",
    "groupNameEn": "Pearson Satchels",
    "unlockReqTr": "Kamp ateşinde 3 tarif üret",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-iguana-skin",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "notesTr": "Deri İşleme Aletleri (Leather Working Tools — $225 Kamp Defteri) gerektirir. Epilogue'da Fence'den satın alınabilir ama Bölüm 2'de üretmek oyunu katbekat kolaylaştırır!"
  },
  {
    "id": "satchel-tonics-satchel",
    "nameTr": "Tonik Çantası",
    "nameEn": "Tonics Satchel",
    "source": "pearson-satchel",
    "groupNameTr": "Pearson Çantaları",
    "groupNameEn": "Pearson Satchels",
    "unlockReqTr": "İlaç Arabasını 2 kez yükselt",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-buck-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-elk-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "notesTr": "Deri İşleme Aletleri (Leather Working Tools — $225 Kamp Defteri) gerektirir. Epilogue'da Fence'den satın alınabilir ama Bölüm 2'de üretmek oyunu katbekat kolaylaştırır!"
  },
  {
    "id": "satchel-ingredients-satchel",
    "nameTr": "Malzeme & Ot Çantası",
    "nameEn": "Ingredients Satchel",
    "source": "pearson-satchel",
    "groupNameTr": "Pearson Çantaları",
    "groupNameEn": "Pearson Satchels",
    "unlockReqTr": "Pearson'a 5 hayvan leşi bağışla",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-badger-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-squirrel-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "notesTr": "Deri İşleme Aletleri (Leather Working Tools — $225 Kamp Defteri) gerektirir. Epilogue'da Fence'den satın alınabilir ama Bölüm 2'de üretmek oyunu katbekat kolaylaştırır!"
  },
  {
    "id": "satchel-kit-satchel",
    "nameTr": "Teçhizat Çantası",
    "nameEn": "Kit Satchel",
    "source": "pearson-satchel",
    "groupNameTr": "Pearson Çantaları",
    "groupNameEn": "Pearson Satchels",
    "unlockReqTr": "Kamp kasasına 3 değerli eşya bağışla",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-elk-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-panther-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "notesTr": "Deri İşleme Aletleri (Leather Working Tools — $225 Kamp Defteri) gerektirir. Epilogue'da Fence'den satın alınabilir ama Bölüm 2'de üretmek oyunu katbekat kolaylaştırır!"
  },
  {
    "id": "satchel-valuables-satchel",
    "nameTr": "Değerli Eşya Çantası",
    "nameEn": "Valuables Satchel",
    "source": "pearson-satchel",
    "groupNameTr": "Pearson Çantaları",
    "groupNameEn": "Pearson Satchels",
    "unlockReqTr": "Kamp kasasına $50 bağışla",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-beaver-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-rabbit-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "notesTr": "Deri İşleme Aletleri (Leather Working Tools — $225 Kamp Defteri) gerektirir. Epilogue'da Fence'den satın alınabilir ama Bölüm 2'de üretmek oyunu katbekat kolaylaştırır!"
  },
  {
    "id": "satchel-provisions-satchel",
    "nameTr": "Erzak Çantası",
    "nameEn": "Provisions Satchel",
    "source": "pearson-satchel",
    "groupNameTr": "Pearson Çantaları",
    "groupNameEn": "Pearson Satchels",
    "unlockReqTr": "Erzak Arabasını 2 kez yükselt",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-bison-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-raccoon-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "notesTr": "Deri İşleme Aletleri (Leather Working Tools — $225 Kamp Defteri) gerektirir. Epilogue'da Fence'den satın alınabilir ama Bölüm 2'de üretmek oyunu katbekat kolaylaştırır!"
  },
  {
    "id": "satchel-legend-of-the-east-satchel",
    "nameTr": "Doğu'nun Efsanesi Çantası (99 Kapasite!)",
    "nameEn": "Legend of the East Satchel",
    "source": "pearson-satchel",
    "groupNameTr": "Pearson Çantaları",
    "groupNameEn": "Pearson Satchels",
    "unlockReqTr": "Önceki 6 çantanın tamamını üret (Bölüm 2'de bitirilmesi şiddetle önerilir!)",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-cougar-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-wolf-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "notesTr": "Deri İşleme Aletleri (Leather Working Tools — $225 Kamp Defteri) gerektirir. Epilogue'da Fence'den satın alınabilir ama Bölüm 2'de üretmek oyunu katbekat kolaylaştırır!"
  }
];

export const PEARSON_COSMETICS: CraftableItem[] = [
  {
    "id": "camp-cosmetic-alligator-skull",
    "nameTr": "Timsah Kafatası",
    "nameEn": "Alligator Skull",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Arthur'un çadırı için kafatası dekoru",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-alligator-skin",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-big-horn-ram-skull",
    "nameTr": "Bighorn Koç Kafatası",
    "nameEn": "Big Horn Ram Skull",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Arthur'un çadırı için kafatası dekoru",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-ram-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-cougar-pelt-covered-chest",
    "nameTr": "Puma Postu Kaplı Sandık",
    "nameEn": "Cougar Pelt Covered Chest",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Arthur'un çadırı sandık kaplaması",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-cougar-pelt",
        "count": 2
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-boar-skin-table-cover",
    "nameTr": "Yaban Domuzu Derisi Masa Örtüsü",
    "nameEn": "Boar Skin Table Cover",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Arthur'un çadırı masa örtüsü",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-ox-hide-rug",
    "nameTr": "Öküz Derisi Halı",
    "nameEn": "Ox Hide Rug",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Arthur'un çadırı için halı",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-ox-hide",
        "count": 2
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-boar-skin-rug",
    "nameTr": "Yaban Domuzu Derisi Halı",
    "nameEn": "Boar Skin Rug",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "John'un çadırı için halı",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 4
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-pronghorn-leather-table-tops",
    "nameTr": "Antilop Derisi Masa Kaplamaları",
    "nameEn": "Pronghorn Leather Table Tops",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Kamp masaları için deri örtü",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-pronghorn-hide",
        "count": 2
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-pronghorn-skull",
    "nameTr": "Antilop Kafatası",
    "nameEn": "Pronghorn Skull",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Erzak arabası (Chuckwagon) için kafatası",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-pronghorn-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-moose-antlers",
    "nameTr": "Sığın (Moose) Boynuzları",
    "nameEn": "Moose Antlers",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Ana kamp ateşi dekoru",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "moose-antler",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-wolf-skull",
    "nameTr": "Kurt Kafatası",
    "nameEn": "Wolf Skull",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Ana kamp ateşi dekoru",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-wolf-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-snake-skin-banjo-head",
    "nameTr": "Yılan Derisi Banjo Başlığı",
    "nameEn": "Snake Skin Banjo Head",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Ana kamp ateşindeki banjo için kaplama",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-snake-skin",
        "count": 2
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-campfire-seat-cover",
    "nameTr": "Kamp Ateşi Oturak Örtüsü",
    "nameEn": "Campfire Seat Cover",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Ana kamp ateşi oturak kaplaması",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-beaver-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-muskrat-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-fox-pelt",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-campfire-log-seat-cover",
    "nameTr": "Kamp Ateşi Kütük Örtüsü",
    "nameEn": "Campfire Log Seat Cover",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Ana kamp ateşi kütük oturak kaplaması",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-wolf-pelt",
        "count": 2
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-lean-to-cow-hide-ground-cover",
    "nameTr": "İnek Derisi Zemin Örtüsü",
    "nameEn": "Lean-to Cow Hide Ground Cover",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Ana kamp ateşi yanındaki sığınak zemini",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-cow-hide",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-scout-fire-ground-cover",
    "nameTr": "Gözcü Ateşi Zemin Örtüsü",
    "nameEn": "Scout Fire Ground Cover",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Gözcü kamp ateşi (Scout Fire) zemin örtüsü",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "perfect-goat-hide",
        "count": 2
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-elk-antlers",
    "nameTr": "Kanada Geyiği (Elk) Boynuzları",
    "nameEn": "Elk Antlers",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Gözcü kamp ateşi dekoru",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "elk-antler",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  },
  {
    "id": "camp-cosmetic-hanging-bones",
    "nameTr": "Asılı Kemikler",
    "nameEn": "Hanging Bones",
    "source": "pearson-cosmetic",
    "groupNameTr": "Pearson Kamp Kozmetikleri (Bölüm 2–4 PONR!)",
    "groupNameEn": "Pearson Camp Cosmetics",
    "notesTr": "Gözcü kamp ateşi kemik dekoru",
    "missable": true,
    "missableNoteTr": "Bölüm 4 sonu (\"Banking, the Old American Art\") sonrası Pearson kamp tezgahı KAPANIR! Bölüm 4 bitmeden tüm 17 kozmetiği tamamla.",
    "ingredients": [
      {
        "materialId": "buck-antlers",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2"
  }
];

export const TRAPPER_ITEMS: CraftableItem[] = [
  {
    "id": "trapper-set-legendary-bear-head-hat",
    "nameTr": "Efsanevi Ayı Head Şapkası",
    "nameEn": "Legendary Bear Head Hat",
    "source": "trapper-set",
    "groupNameTr": "Ayı Avcısı Seti",
    "groupNameEn": "The Bear Hunter",
    "price": "$40.00",
    "ingredients": [
      {
        "materialId": "legendary-bear-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-bear-coat",
    "nameTr": "Efsanevi Ayı Paltosu",
    "nameEn": "Legendary Bear Coat",
    "source": "trapper-set",
    "groupNameTr": "Ayı Avcısı Seti",
    "groupNameEn": "The Bear Hunter",
    "price": "$28.00",
    "ingredients": [
      {
        "materialId": "legendary-bear-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-bison-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-bear-ropers",
    "nameTr": "Efsanevi Ayı Ropers",
    "nameEn": "Legendary Bear Ropers",
    "source": "trapper-set",
    "groupNameTr": "Ayı Avcısı Seti",
    "groupNameEn": "The Bear Hunter",
    "price": "$34.00",
    "ingredients": [
      {
        "materialId": "legendary-bear-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-bull-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-boar-riding-gloves",
    "nameTr": "Yaban Domuzu Riding Eldiveni",
    "nameEn": "Boar Riding Gloves",
    "source": "trapper-set",
    "groupNameTr": "Ayı Avcısı Seti",
    "groupNameEn": "The Bear Hunter",
    "price": "$15.00",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-rabbit-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-raccoon-mountain-hat",
    "nameTr": "Raccoon Mountain Şapkası",
    "nameEn": "Raccoon Mountain Hat",
    "source": "trapper-set",
    "groupNameTr": "Ödüllü Geyik Seti",
    "groupNameEn": "The Trophy Buck",
    "price": "$21.00",
    "ingredients": [
      {
        "materialId": "perfect-raccoon-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-beaver-pelt",
        "count": 1
      },
      {
        "materialId": "hawk-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-buck-vest",
    "nameTr": "Efsanevi Erkek Geyik Yeleği",
    "nameEn": "Legendary Buck Vest",
    "source": "trapper-set",
    "groupNameTr": "Ödüllü Geyik Seti",
    "groupNameEn": "The Trophy Buck",
    "price": "$26.00",
    "ingredients": [
      {
        "materialId": "legendary-buck-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-ram-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-fox-moccasins",
    "nameTr": "Efsanevi Tilki Mokaseni",
    "nameEn": "Legendary Fox Moccasins",
    "source": "trapper-set",
    "groupNameTr": "Ödüllü Geyik Seti",
    "groupNameEn": "The Trophy Buck",
    "price": "$40.00",
    "ingredients": [
      {
        "materialId": "perfect-elk-pelt",
        "count": 1
      },
      {
        "materialId": "legendary-fox-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-buck-and-fox-range-gloves",
    "nameTr": "Efsanevi Erkek Geyik & Tilki Range Eldiveni",
    "nameEn": "Legendary Buck & Fox Range Gloves",
    "source": "trapper-set",
    "groupNameTr": "Ödüllü Geyik Seti",
    "groupNameEn": "The Trophy Buck",
    "price": "$28.00",
    "ingredients": [
      {
        "materialId": "legendary-buck-pelt",
        "count": 1
      },
      {
        "materialId": "legendary-fox-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-beaver-flop-hat",
    "nameTr": "Efsanevi Kunduz Flop Şapkası",
    "nameEn": "Legendary Beaver Flop Hat",
    "source": "trapper-set",
    "groupNameTr": "Rüya Kapanı Seti",
    "groupNameEn": "The Dreamcatcher",
    "price": "$22.00",
    "ingredients": [
      {
        "materialId": "legendary-beaver-pelt",
        "count": 1
      },
      {
        "materialId": "legendary-boar-pelt",
        "count": 1
      },
      {
        "materialId": "cardinal-feather",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-bison-vest",
    "nameTr": "Efsanevi Bizon Yeleği",
    "nameEn": "Legendary Bison Vest",
    "source": "trapper-set",
    "groupNameTr": "Rüya Kapanı Seti",
    "groupNameEn": "The Dreamcatcher",
    "price": "$30.00",
    "ingredients": [
      {
        "materialId": "legendary-tatanka-bison-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-bison-batwing-chaps",
    "nameTr": "Efsanevi Bizon Batwing Tozluğu",
    "nameEn": "Legendary Bison Batwing Chaps",
    "source": "trapper-set",
    "groupNameTr": "Rüya Kapanı Seti",
    "groupNameEn": "The Dreamcatcher",
    "price": "$32.00",
    "ingredients": [
      {
        "materialId": "legendary-tatanka-bison-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-boar-and-bison-fowlers",
    "nameTr": "Efsanevi Yaban Domuzu & Bizon Fowlers",
    "nameEn": "Legendary Boar & Bison Fowlers",
    "source": "trapper-set",
    "groupNameTr": "Rüya Kapanı Seti",
    "groupNameEn": "The Dreamcatcher",
    "price": "$37.00",
    "ingredients": [
      {
        "materialId": "legendary-boar-pelt",
        "count": 1
      },
      {
        "materialId": "legendary-tatanka-bison-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-beaver-cavalry-gloves",
    "nameTr": "Efsanevi Kunduz Cavalry Eldiveni",
    "nameEn": "Legendary Beaver Cavalry Gloves",
    "source": "trapper-set",
    "groupNameTr": "Rüya Kapanı Seti",
    "groupNameEn": "The Dreamcatcher",
    "price": "$18.00",
    "ingredients": [
      {
        "materialId": "legendary-beaver-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-cougar-flop-hat",
    "nameTr": "Efsanevi Puma Flop Şapkası",
    "nameEn": "Legendary Cougar Flop Hat",
    "source": "trapper-set",
    "groupNameTr": "Yırtıcı Canavar Seti",
    "groupNameEn": "The Beast of Prey",
    "price": "$19.00",
    "ingredients": [
      {
        "materialId": "legendary-cougar-pelt",
        "count": 1
      },
      {
        "materialId": "turkey-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-cougar-and-wolf-vest",
    "nameTr": "Efsanevi Puma & Kurt Yeleği",
    "nameEn": "Legendary Cougar & Wolf Vest",
    "source": "trapper-set",
    "groupNameTr": "Yırtıcı Canavar Seti",
    "groupNameEn": "The Beast of Prey",
    "price": "$42.00",
    "ingredients": [
      {
        "materialId": "legendary-cougar-pelt",
        "count": 1
      },
      {
        "materialId": "legendary-wolf-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-wolf-batwing-chaps",
    "nameTr": "Efsanevi Kurt Batwing Tozluğu",
    "nameEn": "Legendary Wolf Batwing Chaps",
    "source": "trapper-set",
    "groupNameTr": "Yırtıcı Canavar Seti",
    "groupNameEn": "The Beast of Prey",
    "price": "$34.00",
    "ingredients": [
      {
        "materialId": "legendary-wolf-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-goat-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-bull-fowler-boots",
    "nameTr": "Boğa Fowler Botu",
    "nameEn": "Bull Fowler Boots",
    "source": "trapper-set",
    "groupNameTr": "Yırtıcı Canavar Seti",
    "groupNameEn": "The Beast of Prey",
    "price": "$29.00",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-bull-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-cougar-riding-gloves",
    "nameTr": "Efsanevi Puma Riding Eldiveni",
    "nameEn": "Legendary Cougar Riding Gloves",
    "source": "trapper-set",
    "groupNameTr": "Yırtıcı Canavar Seti",
    "groupNameEn": "The Beast of Prey",
    "price": "$20.00",
    "ingredients": [
      {
        "materialId": "legendary-cougar-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-coyote-mountain-hat",
    "nameTr": "Efsanevi Çakal Mountain Şapkası",
    "nameEn": "Legendary Coyote Mountain Hat",
    "source": "trapper-set",
    "groupNameTr": "Avcı Seti",
    "groupNameEn": "The Huntsman",
    "price": "$23.00",
    "ingredients": [
      {
        "materialId": "legendary-coyote-pelt",
        "count": 1
      },
      {
        "materialId": "eagle-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-pronghorn-coat",
    "nameTr": "Efsanevi Antilop Paltosu",
    "nameEn": "Legendary Pronghorn Coat",
    "source": "trapper-set",
    "groupNameTr": "Avcı Seti",
    "groupNameEn": "The Huntsman",
    "price": "$35.00",
    "ingredients": [
      {
        "materialId": "legendary-pronghorn-hide",
        "count": 1
      },
      {
        "materialId": "perfect-moose-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-coyote-half-chaps",
    "nameTr": "Efsanevi Çakal Half Tozluğu",
    "nameEn": "Legendary Coyote Half Chaps",
    "source": "trapper-set",
    "groupNameTr": "Avcı Seti",
    "groupNameEn": "The Huntsman",
    "price": "$20.00",
    "ingredients": [
      {
        "materialId": "legendary-coyote-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-fox-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-workmans-pride-boots",
    "nameTr": "İşçi Gururu Botu",
    "nameEn": "Workman's Pride Boots",
    "source": "trapper-set",
    "groupNameTr": "Avcı Seti",
    "groupNameEn": "The Huntsman",
    "price": "$28.00",
    "ingredients": [
      {
        "materialId": "perfect-cow-hide",
        "count": 1
      },
      {
        "materialId": "perfect-goat-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-pronghorn-range-gloves",
    "nameTr": "Efsanevi Antilop Range Eldiveni",
    "nameEn": "Legendary Pronghorn Range Gloves",
    "source": "trapper-set",
    "groupNameTr": "Avcı Seti",
    "groupNameEn": "The Huntsman",
    "price": "$17.00",
    "ingredients": [
      {
        "materialId": "legendary-pronghorn-hide",
        "count": 1
      },
      {
        "materialId": "perfect-muskrat-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-alligator-gamblers-hat",
    "nameTr": "Efsanevi Timsah Gambler's Şapkası",
    "nameEn": "Legendary Alligator Gambler's Hat",
    "source": "trapper-set",
    "groupNameTr": "Ölüm Dönüşü Seti",
    "groupNameEn": "The Death Roll",
    "price": "$22.00",
    "ingredients": [
      {
        "materialId": "legendary-alligator-skin",
        "count": 1
      },
      {
        "materialId": "perfect-snake-skin",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-panther-cloak",
    "nameTr": "Efsanevi Panter Pelerini",
    "nameEn": "Legendary Panther Cloak",
    "source": "trapper-set",
    "groupNameTr": "Ölüm Dönüşü Seti",
    "groupNameEn": "The Death Roll",
    "price": "$45.00",
    "ingredients": [
      {
        "materialId": "legendary-panther-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-alligator-vest",
    "nameTr": "Efsanevi Timsah Yeleği",
    "nameEn": "Legendary Alligator Vest",
    "source": "trapper-set",
    "groupNameTr": "Ölüm Dönüşü Seti",
    "groupNameEn": "The Death Roll",
    "price": "$35.00",
    "ingredients": [
      {
        "materialId": "legendary-alligator-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-alligator-fowlers",
    "nameTr": "Efsanevi Timsah Fowlers",
    "nameEn": "Legendary Alligator Fowlers",
    "source": "trapper-set",
    "groupNameTr": "Ölüm Dönüşü Seti",
    "groupNameEn": "The Death Roll",
    "price": "$35.00",
    "ingredients": [
      {
        "materialId": "legendary-alligator-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-panther-range-gloves",
    "nameTr": "Efsanevi Panter Range Eldiveni",
    "nameEn": "Legendary Panther Range Gloves",
    "source": "trapper-set",
    "groupNameTr": "Ölüm Dönüşü Seti",
    "groupNameEn": "The Death Roll",
    "price": "$30.00",
    "ingredients": [
      {
        "materialId": "legendary-panther-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-gila-monster-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-ram-hat",
    "nameTr": "Efsanevi Koç Şapkası",
    "nameEn": "Legendary Ram Hat",
    "source": "trapper-set",
    "groupNameTr": "İz Sürücü Seti",
    "groupNameEn": "The Stalker",
    "price": "$17.00",
    "ingredients": [
      {
        "materialId": "legendary-bighorn-ram-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-moose-hunting-jacket",
    "nameTr": "Efsanevi Sığın Hunting Jacket",
    "nameEn": "Legendary Moose Hunting Jacket",
    "source": "trapper-set",
    "groupNameTr": "İz Sürücü Seti",
    "groupNameEn": "The Stalker",
    "price": "$24.00",
    "ingredients": [
      {
        "materialId": "legendary-moose-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-wolf-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-ram-batwing-chaps",
    "nameTr": "Efsanevi Koç Batwing Tozluğu",
    "nameEn": "Legendary Ram Batwing Chaps",
    "source": "trapper-set",
    "groupNameTr": "İz Sürücü Seti",
    "groupNameEn": "The Stalker",
    "price": "$33.00",
    "ingredients": [
      {
        "materialId": "legendary-bighorn-ram-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-moose-moccasins",
    "nameTr": "Efsanevi Sığın Mokaseni",
    "nameEn": "Legendary Moose Moccasins",
    "source": "trapper-set",
    "groupNameTr": "İz Sürücü Seti",
    "groupNameEn": "The Stalker",
    "price": "$22.00",
    "ingredients": [
      {
        "materialId": "legendary-moose-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-cow-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-ram-rifleman-gloves",
    "nameTr": "Efsanevi Koç Rifleman Eldiveni",
    "nameEn": "Legendary Ram Rifleman Gloves",
    "source": "trapper-set",
    "groupNameTr": "İz Sürücü Seti",
    "groupNameEn": "The Stalker",
    "price": "$12.00",
    "ingredients": [
      {
        "materialId": "legendary-bighorn-ram-hide",
        "count": 1
      },
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-white-bison-hat",
    "nameTr": "Efsanevi Beyaz Bizon Şapkası",
    "nameEn": "Legendary White Bison Hat",
    "source": "trapper-set",
    "groupNameTr": "Hayalet Bizon Seti",
    "groupNameEn": "The Ghost Bison",
    "price": "$45.00",
    "ingredients": [
      {
        "materialId": "legendary-white-bison-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-white-bison-coat",
    "nameTr": "Efsanevi Beyaz Bizon Paltosu",
    "nameEn": "Legendary White Bison Coat",
    "source": "trapper-set",
    "groupNameTr": "Hayalet Bizon Seti",
    "groupNameEn": "The Ghost Bison",
    "price": "$29.00",
    "ingredients": [
      {
        "materialId": "legendary-white-bison-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-elk-half-chaps",
    "nameTr": "Efsanevi Elk Geyiği Half Tozluğu",
    "nameEn": "Legendary Elk Half Chaps",
    "source": "trapper-set",
    "groupNameTr": "Hayalet Bizon Seti",
    "groupNameEn": "The Ghost Bison",
    "price": "$16.00",
    "ingredients": [
      {
        "materialId": "legendary-elk-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-sheep-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-elk-moccasins",
    "nameTr": "Efsanevi Elk Geyiği Mokaseni",
    "nameEn": "Legendary Elk Moccasins",
    "source": "trapper-set",
    "groupNameTr": "Hayalet Bizon Seti",
    "groupNameEn": "The Ghost Bison",
    "price": "$30.00",
    "ingredients": [
      {
        "materialId": "legendary-elk-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-goat-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-legendary-elk-range-gloves",
    "nameTr": "Efsanevi Elk Geyiği Range Eldiveni",
    "nameEn": "Legendary Elk Range Gloves",
    "source": "trapper-set",
    "groupNameTr": "Hayalet Bizon Seti",
    "groupNameEn": "The Ghost Bison",
    "price": "$13.00",
    "ingredients": [
      {
        "materialId": "legendary-elk-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-ram-sombrero",
    "nameTr": "Koç Sombrero",
    "nameEn": "Ram Sombrero",
    "source": "trapper-set",
    "groupNameTr": "Çıngıraklı Yılan Seti",
    "groupNameEn": "The Rattler",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "perfect-ram-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-outdoorsmen-vest",
    "nameTr": "Doğa Adamı Yeleği",
    "nameEn": "Outdoorsmen Vest",
    "source": "trapper-set",
    "groupNameTr": "Çıngıraklı Yılan Seti",
    "groupNameEn": "The Rattler",
    "price": "$22.00",
    "ingredients": [
      {
        "materialId": "perfect-pronghorn-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-javelina-half-chaps",
    "nameTr": "Pekari Half Tozluğu",
    "nameEn": "Javelina Half Chaps",
    "source": "trapper-set",
    "groupNameTr": "Çıngıraklı Yılan Seti",
    "groupNameEn": "The Rattler",
    "price": "$18.00",
    "ingredients": [
      {
        "materialId": "perfect-collared-peccary-pig-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-snake-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-iguana-range-gloves",
    "nameTr": "İguana Range Eldiveni",
    "nameEn": "Iguana Range Gloves",
    "source": "trapper-set",
    "groupNameTr": "Çıngıraklı Yılan Seti",
    "groupNameEn": "The Rattler",
    "price": "$27.00",
    "ingredients": [
      {
        "materialId": "perfect-collared-peccary-pig-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-iguana-skin",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-goat-flop-hat",
    "nameTr": "Keçi Flop Şapkası",
    "nameEn": "Goat Flop Hat",
    "source": "trapper-set",
    "groupNameTr": "Sürücü Seti",
    "groupNameEn": "The Wrangler",
    "price": "$12.00",
    "ingredients": [
      {
        "materialId": "perfect-pronghorn-hide",
        "count": 1
      },
      {
        "materialId": "perfect-goat-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-trappers-cloak",
    "nameTr": "Trapper's Pelerini",
    "nameEn": "Trapper's Cloak",
    "source": "trapper-set",
    "groupNameTr": "Sürücü Seti",
    "groupNameEn": "The Wrangler",
    "price": "$32.00",
    "ingredients": [
      {
        "materialId": "perfect-sheep-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-no-mans-vest",
    "nameTr": "Issız Diyar Yeleği",
    "nameEn": "No-Man's Vest",
    "source": "trapper-set",
    "groupNameTr": "Sürücü Seti",
    "groupNameEn": "The Wrangler",
    "price": "$27.00",
    "ingredients": [
      {
        "materialId": "perfect-panther-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-goat-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-two-toned-moccasins",
    "nameTr": "İki Renkli Mokasen",
    "nameEn": "Two-Toned Moccasins",
    "source": "trapper-set",
    "groupNameTr": "Sürücü Seti",
    "groupNameEn": "The Wrangler",
    "price": "$15.00",
    "ingredients": [
      {
        "materialId": "perfect-buck-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-moose-range-gloves",
    "nameTr": "Sığın Range Eldiveni",
    "nameEn": "Moose Range Gloves",
    "source": "trapper-set",
    "groupNameTr": "Sürücü Seti",
    "groupNameEn": "The Wrangler",
    "price": "$22.00",
    "ingredients": [
      {
        "materialId": "perfect-moose-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-elk-flop-hat",
    "nameTr": "Elk Geyiği Flop Şapkası",
    "nameEn": "Elk Flop Hat",
    "source": "trapper-set",
    "groupNameTr": "Vahşi At Terbiyecisi Seti",
    "groupNameEn": "The Bronco Buster",
    "price": "$12.00",
    "ingredients": [
      {
        "materialId": "perfect-elk-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-coyote-scout-jacket",
    "nameTr": "Çakal Scout Jacket",
    "nameEn": "Coyote Scout Jacket",
    "source": "trapper-set",
    "groupNameTr": "Vahşi At Terbiyecisi Seti",
    "groupNameEn": "The Bronco Buster",
    "price": "$20.00",
    "ingredients": [
      {
        "materialId": "perfect-ox-hide",
        "count": 1
      },
      {
        "materialId": "perfect-coyote-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-huntsman-vest",
    "nameTr": "Huntsman Yeleği",
    "nameEn": "Huntsman Vest",
    "source": "trapper-set",
    "groupNameTr": "Vahşi At Terbiyecisi Seti",
    "groupNameEn": "The Bronco Buster",
    "price": "$25.00",
    "ingredients": [
      {
        "materialId": "perfect-sheep-hide",
        "count": 1
      },
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-boar-fringed-shotgun-chaps",
    "nameTr": "Yaban Domuzu Fringed Shotgun Tozluğu",
    "nameEn": "Boar Fringed Shotgun Chaps",
    "source": "trapper-set",
    "groupNameTr": "Vahşi At Terbiyecisi Seti",
    "groupNameEn": "The Bronco Buster",
    "price": "$25.00",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-pigskin-rifleman-gloves",
    "nameTr": "Pigskin Rifleman Eldiveni",
    "nameEn": "Pigskin Rifleman Gloves",
    "source": "trapper-set",
    "groupNameTr": "Vahşi At Terbiyecisi Seti",
    "groupNameEn": "The Bronco Buster",
    "price": "$8.00",
    "ingredients": [
      {
        "materialId": "perfect-pig-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-muskrat-cavalry-hat",
    "nameTr": "Misk Sıçanı Cavalry Şapkası",
    "nameEn": "Muskrat Cavalry Hat",
    "source": "trapper-set",
    "groupNameTr": "Yağmacı Seti",
    "groupNameEn": "The Marauder",
    "price": "$15.00",
    "ingredients": [
      {
        "materialId": "perfect-rabbit-pelt",
        "count": 4
      },
      {
        "materialId": "perfect-muskrat-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-principal-vest",
    "nameTr": "Asil Yelek",
    "nameEn": "Principal Vest",
    "source": "trapper-set",
    "groupNameTr": "Yağmacı Seti",
    "groupNameEn": "The Marauder",
    "price": "$18.00",
    "ingredients": [
      {
        "materialId": "perfect-cow-hide",
        "count": 1
      },
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-bull-fringed-shotgun-chaps",
    "nameTr": "Boğa Fringed Shotgun Tozluğu",
    "nameEn": "Bull Fringed Shotgun Chaps",
    "source": "trapper-set",
    "groupNameTr": "Yağmacı Seti",
    "groupNameEn": "The Marauder",
    "price": "$18.00",
    "ingredients": [
      {
        "materialId": "perfect-bull-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-snake-skin-cavalry-gloves",
    "nameTr": "Yılan Skin Cavalry Eldiveni",
    "nameEn": "Snake Skin Cavalry Gloves",
    "source": "trapper-set",
    "groupNameTr": "Yağmacı Seti",
    "groupNameEn": "The Marauder",
    "price": "$26.00",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-snake-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-plantation-slouch-hat",
    "nameTr": "Plantation Slouch Şapkası",
    "nameEn": "Plantation Slouch Hat",
    "source": "trapper-set",
    "groupNameTr": "Ödül Avcısı Seti",
    "groupNameEn": "The Bounty Hunter",
    "price": "$15.00",
    "ingredients": [
      {
        "materialId": "perfect-bison-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-beaver-hunting-jacket",
    "nameTr": "Kunduz Hunting Jacket",
    "nameEn": "Beaver Hunting Jacket",
    "source": "trapper-set",
    "groupNameTr": "Ödül Avcısı Seti",
    "groupNameEn": "The Bounty Hunter",
    "price": "$21.00",
    "ingredients": [
      {
        "materialId": "perfect-cow-hide",
        "count": 1
      },
      {
        "materialId": "perfect-beaver-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-sheepskin-vest",
    "nameTr": "Koyun Postu Yelek",
    "nameEn": "Sheepskin Vest",
    "source": "trapper-set",
    "groupNameTr": "Ödül Avcısı Seti",
    "groupNameEn": "The Bounty Hunter",
    "price": "$20.00",
    "ingredients": [
      {
        "materialId": "perfect-sheep-hide",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-pronghorn-half-chaps",
    "nameTr": "Antilop Half Tozluğu",
    "nameEn": "Pronghorn Half Chaps",
    "source": "trapper-set",
    "groupNameTr": "Ödül Avcısı Seti",
    "groupNameEn": "The Bounty Hunter",
    "price": "$7.00",
    "ingredients": [
      {
        "materialId": "perfect-pronghorn-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-buck-riding-gloves",
    "nameTr": "Erkek Geyik Riding Eldiveni",
    "nameEn": "Buck Riding Gloves",
    "source": "trapper-set",
    "groupNameTr": "Ödül Avcısı Seti",
    "groupNameEn": "The Bounty Hunter",
    "price": "$5.00",
    "ingredients": [
      {
        "materialId": "perfect-buck-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-beaver-drifter-hat",
    "nameTr": "Kunduz Drifter Şapkası",
    "nameEn": "Beaver Drifter Hat",
    "source": "trapper-set",
    "groupNameTr": "Gözü Kara (Desperado) Seti",
    "groupNameEn": "The Desperado",
    "price": "$20.00",
    "ingredients": [
      {
        "materialId": "perfect-beaver-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-wolf-coat",
    "nameTr": "Kurt Paltosu",
    "nameEn": "Wolf Coat",
    "source": "trapper-set",
    "groupNameTr": "Gözü Kara (Desperado) Seti",
    "groupNameEn": "The Desperado",
    "price": "$25.00",
    "ingredients": [
      {
        "materialId": "perfect-ram-hide",
        "count": 1
      },
      {
        "materialId": "perfect-wolf-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-billy-vest",
    "nameTr": "Keçi & Armadillo Yeleği (Billy)",
    "nameEn": "Billy Vest",
    "source": "trapper-set",
    "groupNameTr": "Gözü Kara (Desperado) Seti",
    "groupNameEn": "The Desperado",
    "price": "$32.00",
    "ingredients": [
      {
        "materialId": "perfect-armadillo-pelt",
        "count": 2
      },
      {
        "materialId": "perfect-goat-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-boar-and-bull-fowler-boots",
    "nameTr": "Yaban Domuzu & Boğa Fowler Botu",
    "nameEn": "Boar & Bull Fowler Boots",
    "source": "trapper-set",
    "groupNameTr": "Gözü Kara (Desperado) Seti",
    "groupNameEn": "The Desperado",
    "price": "$31.00",
    "ingredients": [
      {
        "materialId": "perfect-ox-hide",
        "count": 1
      },
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-winter-cavalry-gloves",
    "nameTr": "Kışlık Süvari Eldiveni",
    "nameEn": "Winter Cavalry Gloves",
    "source": "trapper-set",
    "groupNameTr": "Gözü Kara (Desperado) Seti",
    "groupNameEn": "The Desperado",
    "price": "$25.00",
    "ingredients": [
      {
        "materialId": "perfect-rabbit-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-muskrat-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-coyote-gamblers-hat",
    "nameTr": "Çakal Gambler's Şapkası",
    "nameEn": "Coyote Gambler's Hat",
    "source": "trapper-set",
    "groupNameTr": "Gece Sürücüsü Seti",
    "groupNameEn": "The Night Wrangler",
    "price": "$16.00",
    "ingredients": [
      {
        "materialId": "perfect-coyote-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-cougar-cutaway-coat",
    "nameTr": "Puma Cutaway Paltosu",
    "nameEn": "Cougar Cutaway Coat",
    "source": "trapper-set",
    "groupNameTr": "Gece Sürücüsü Seti",
    "groupNameEn": "The Night Wrangler",
    "price": "$39.00",
    "ingredients": [
      {
        "materialId": "perfect-cougar-pelt",
        "count": 2
      },
      {
        "materialId": "perfect-black-bear-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-wilderness-vest",
    "nameTr": "Yaban Yeleği",
    "nameEn": "Wilderness Vest",
    "source": "trapper-set",
    "groupNameTr": "Gece Sürücüsü Seti",
    "groupNameEn": "The Night Wrangler",
    "price": "$28.00",
    "ingredients": [
      {
        "materialId": "perfect-wolf-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-panther-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-moose-half-chaps",
    "nameTr": "Sığın Half Tozluğu",
    "nameEn": "Moose Half Chaps",
    "source": "trapper-set",
    "groupNameTr": "Gece Sürücüsü Seti",
    "groupNameEn": "The Night Wrangler",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "perfect-moose-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-badger-rifleman-gloves",
    "nameTr": "Porsuk Rifleman Eldiveni",
    "nameEn": "Badger Rifleman Gloves",
    "source": "trapper-set",
    "groupNameTr": "Gece Sürücüsü Seti",
    "groupNameEn": "The Night Wrangler",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "perfect-badger-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-grenadier-hat",
    "nameTr": "Grenadier Şapkası",
    "nameEn": "Grenadier Hat",
    "source": "trapper-set",
    "groupNameTr": "Dağ Adamı Seti",
    "groupNameEn": "The Mountain Man",
    "price": "$24.00",
    "ingredients": [
      {
        "materialId": "perfect-muskrat-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-beaver-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-ram-shotgun-coat",
    "nameTr": "Koç Shotgun Paltosu",
    "nameEn": "Ram Shotgun Coat",
    "source": "trapper-set",
    "groupNameTr": "Dağ Adamı Seti",
    "groupNameEn": "The Mountain Man",
    "price": "$45.00",
    "ingredients": [
      {
        "materialId": "perfect-ram-hide",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-country-vest",
    "nameTr": "Kırsal Yelek",
    "nameEn": "Country Vest",
    "source": "trapper-set",
    "groupNameTr": "Dağ Adamı Seti",
    "groupNameEn": "The Mountain Man",
    "price": "$25.00",
    "ingredients": [
      {
        "materialId": "perfect-buck-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-beaver-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-set-elk-riding-gloves",
    "nameTr": "Elk Geyiği Riding Eldiveni",
    "nameEn": "Elk Riding Gloves",
    "source": "trapper-set",
    "groupNameTr": "Dağ Adamı Seti",
    "groupNameEn": "The Mountain Man",
    "price": "$12.00",
    "ingredients": [
      {
        "materialId": "perfect-elk-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-alligator-ranch-cutter-saddle",
    "nameTr": "Timsah Derisi Çiftlik Eyeri",
    "nameEn": "Alligator Ranch Cutter Saddle",
    "source": "trapper-saddle",
    "groupNameTr": "Tuzakçı Eyerleri",
    "groupNameEn": "Trapper Saddles",
    "price": "$107.00",
    "ingredients": [
      {
        "materialId": "perfect-alligator-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-badger-mountain-hat",
    "nameTr": "Porsuk Mountain Şapkası",
    "nameEn": "Badger Mountain Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$26.00",
    "ingredients": [
      {
        "materialId": "perfect-badger-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-batwing-chaps",
    "nameTr": "Yarasa Kanatlı Tozluk",
    "nameEn": "Batwing Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$12.00",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-bear-batwing-chaps",
    "nameTr": "Ayı Batwing Tozluğu",
    "nameEn": "Bear Batwing Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$27.00",
    "ingredients": [
      {
        "materialId": "perfect-bear-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-bear-dakota-saddle",
    "nameTr": "Ayı Postu Dakota Eyeri",
    "nameEn": "Bear Dakota Saddle",
    "source": "trapper-saddle",
    "groupNameTr": "Tuzakçı Eyerleri",
    "groupNameEn": "Trapper Saddles",
    "price": "$98.00",
    "ingredients": [
      {
        "materialId": "perfect-bear-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-bear-fringed-shotgun-chaps",
    "nameTr": "Ayı Fringed Shotgun Tozluğu",
    "nameEn": "Bear Fringed Shotgun Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$38.00",
    "ingredients": [
      {
        "materialId": "perfect-black-bear-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-bear-grenadier-hat",
    "nameTr": "Ayı Grenadier Şapkası",
    "nameEn": "Bear Grenadier Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$24.00",
    "ingredients": [
      {
        "materialId": "perfect-black-bear-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-beaver-mountain-hat",
    "nameTr": "Kunduz Mountain Şapkası",
    "nameEn": "Beaver Mountain Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$28.00",
    "ingredients": [
      {
        "materialId": "perfect-beaver-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-beaver-roping-saddle",
    "nameTr": "Kunduz Postu Kement Eyeri",
    "nameEn": "Beaver Roping Saddle",
    "source": "trapper-saddle",
    "groupNameTr": "Tuzakçı Eyerleri",
    "groupNameEn": "Trapper Saddles",
    "price": "$96.00",
    "ingredients": [
      {
        "materialId": "perfect-beaver-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-bison-gamblers-hat",
    "nameTr": "Bizon Gambler's Şapkası",
    "nameEn": "Bison Gambler's Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$18.00",
    "ingredients": [
      {
        "materialId": "perfect-bison-pelt",
        "count": 1
      },
      {
        "materialId": "robin-feather",
        "count": 4
      },
      {
        "materialId": "oriole-feather",
        "count": 4
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-boar-mother-hubbard-saddle",
    "nameTr": "Yaban Domuzu Derisi Eyer",
    "nameEn": "Boar Mother Hubbard Saddle",
    "source": "trapper-saddle",
    "groupNameTr": "Tuzakçı Eyerleri",
    "groupNameEn": "Trapper Saddles",
    "price": "$90.00",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-cougar-mcclelland-saddle",
    "nameTr": "Puma Postu McClelland Eyeri",
    "nameEn": "Cougar McClelland Saddle",
    "source": "trapper-saddle",
    "groupNameTr": "Tuzakçı Eyerleri",
    "groupNameEn": "Trapper Saddles",
    "price": "$110.00",
    "ingredients": [
      {
        "materialId": "perfect-cougar-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-deer-cavalry-hat",
    "nameTr": "Geyik Cavalry Şapkası",
    "nameEn": "Deer Cavalry Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$20.00",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      },
      {
        "materialId": "raven-feather",
        "count": 10
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-deer-pelt-half-chaps",
    "nameTr": "Geyik Pelt Half Tozluğu",
    "nameEn": "Deer Pelt Half Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$9.00",
    "ingredients": [
      {
        "materialId": "perfect-deer-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-elk-fringed-shotgun-chaps",
    "nameTr": "Elk Geyiği Fringed Shotgun Tozluğu",
    "nameEn": "Elk Fringed Shotgun Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$21.00",
    "ingredients": [
      {
        "materialId": "perfect-elk-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-fox-mountain-hat",
    "nameTr": "Tilki Mountain Şapkası",
    "nameEn": "Fox Mountain Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$30.00",
    "ingredients": [
      {
        "materialId": "perfect-fox-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-gila-monster-gamblers-hat",
    "nameTr": "Gila Canavarı Gambler's Şapkası",
    "nameEn": "Gila Monster Gambler's Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$16.00",
    "ingredients": [
      {
        "materialId": "perfect-elk-pelt",
        "count": 1
      },
      {
        "materialId": "perfect-gila-monster-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-glorious-accessory",
    "nameTr": "Görkemli Şapka Tüy Aksesuarı",
    "nameEn": "Glorious Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "oriole-feather",
        "count": 1
      },
      {
        "materialId": "woodpecker-feather",
        "count": 4
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-hinterland-vest",
    "nameTr": "Taşra Yeleği",
    "nameEn": "Hinterland Vest",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$21.00",
    "ingredients": [
      {
        "materialId": "perfect-ram-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-homestead-accessory",
    "nameTr": "Çiftlik Şapka Tüy Aksesuarı",
    "nameEn": "Homestead Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "chicken-feather",
        "count": 1
      },
      {
        "materialId": "goose-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-huntsman-accessory",
    "nameTr": "Avcı Şapka Tüy Aksesuarı",
    "nameEn": "Huntsman Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "perfect-boar-pelt",
        "count": 1
      },
      {
        "materialId": "hawk-feather",
        "count": 1
      },
      {
        "materialId": "quail-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-iguana-big-valley-hat",
    "nameTr": "İguana Big Valley Şapkası",
    "nameEn": "Iguana Big Valley Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$14.00",
    "ingredients": [
      {
        "materialId": "perfect-cow-hide",
        "count": 1
      },
      {
        "materialId": "perfect-iguana-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-javelina-moccasins",
    "nameTr": "Pekari Mokaseni",
    "nameEn": "Javelina Moccasins",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$33.00",
    "ingredients": [
      {
        "materialId": "perfect-collared-peccary-pig-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-judicious-accessory",
    "nameTr": "Bilge Şapka Tüy Aksesuarı",
    "nameEn": "Judicious Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "pheasant-feather",
        "count": 1
      },
      {
        "materialId": "owl-feather",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-majestic-accessory",
    "nameTr": "Görkemli Horoz Tüy Aksesuarı",
    "nameEn": "Majestic Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$15.00",
    "ingredients": [
      {
        "materialId": "rooster-feather",
        "count": 4
      },
      {
        "materialId": "woodpecker-feather",
        "count": 2
      },
      {
        "materialId": "songbird-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-moccasins",
    "nameTr": "Geyik Derisi Mokasen",
    "nameEn": "Moccasins",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$17.00",
    "ingredients": [
      {
        "materialId": "perfect-buck-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-moose-batwing-chaps",
    "nameTr": "Sığın Batwing Tozluğu",
    "nameEn": "Moose Batwing Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "perfect-moose-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-muskrat-half-chaps",
    "nameTr": "Misk Sıçanı Half Tozluğu",
    "nameEn": "Muskrat Half Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$5.00",
    "ingredients": [
      {
        "materialId": "perfect-muskrat-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-native-accessory",
    "nameTr": "Yerli Şapka Tüy Aksesuarı",
    "nameEn": "Native Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$10.00",
    "ingredients": [
      {
        "materialId": "pheasant-feather",
        "count": 1
      },
      {
        "materialId": "sparrow-feather",
        "count": 4
      },
      {
        "materialId": "robin-feather",
        "count": 3
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-ox-fringed-shotgun-chaps",
    "nameTr": "Öküz Fringed Shotgun Tozluğu",
    "nameEn": "Ox Fringed Shotgun Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$15.00",
    "ingredients": [
      {
        "materialId": "perfect-ox-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-panther-trail-saddle",
    "nameTr": "Panter Postu İz Eyeri",
    "nameEn": "Panther Trail Saddle",
    "source": "trapper-saddle",
    "groupNameTr": "Tuzakçı Eyerleri",
    "groupNameEn": "Trapper Saddles",
    "price": "$102.00",
    "ingredients": [
      {
        "materialId": "perfect-panther-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-pilgrim-accessory",
    "nameTr": "Göçmen Şapka Tüy Aksesuarı",
    "nameEn": "Pilgrim Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$11.00",
    "ingredients": [
      {
        "materialId": "turkey-feather",
        "count": 1
      },
      {
        "materialId": "cedar-waxwing-feather",
        "count": 2
      },
      {
        "materialId": "blue-jay-feather",
        "count": 3
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-pioneer-accessory",
    "nameTr": "Öncü Şapka Tüy Aksesuarı",
    "nameEn": "Pioneer Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$11.00",
    "ingredients": [
      {
        "materialId": "turkey-feather",
        "count": 3
      },
      {
        "materialId": "duck-feather",
        "count": 3
      },
      {
        "materialId": "chicken-feather",
        "count": 3
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-pronghorn-flop-hat",
    "nameTr": "Antilop Flop Şapkası",
    "nameEn": "Pronghorn Flop Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$12.00",
    "ingredients": [
      {
        "materialId": "perfect-pronghorn-hide",
        "count": 1
      },
      {
        "materialId": "perfect-opossum-pelt",
        "count": 4
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-pursuer-accessory",
    "nameTr": "Takipçi Şapka Tüy Aksesuarı",
    "nameEn": "Pursuer Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$13.00",
    "ingredients": [
      {
        "materialId": "eagle-feather",
        "count": 2
      },
      {
        "materialId": "pigeon-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-rat-flat-cap",
    "nameTr": "Sıçan Flat Kasketi",
    "nameEn": "Rat Flat Cap",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$12.00",
    "ingredients": [
      {
        "materialId": "perfect-rat-pelt",
        "count": 10
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-rat-infantry-hardee-hat",
    "nameTr": "Sıçan Infantry Hardee Şapkası",
    "nameEn": "Rat Infantry Hardee Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$17.00",
    "ingredients": [
      {
        "materialId": "perfect-goat-hide",
        "count": 1
      },
      {
        "materialId": "perfect-rat-pelt",
        "count": 6
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-rattlesnake-vaquero-saddle",
    "nameTr": "Çıngıraklı Yılan Vaquero Eyeri",
    "nameEn": "Rattlesnake Vaquero Saddle",
    "source": "trapper-saddle",
    "groupNameTr": "Tuzakçı Eyerleri",
    "groupNameEn": "Trapper Saddles",
    "price": "$120.00",
    "ingredients": [
      {
        "materialId": "perfect-snake-skin",
        "count": 10
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-rococo-accessory",
    "nameTr": "Rokoko Şapka Tüy Aksesuarı",
    "nameEn": "Rococo Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$15.00",
    "ingredients": [
      {
        "materialId": "crow-feather",
        "count": 2
      },
      {
        "materialId": "cardinal-feather",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-rugged-wrangler-vest",
    "nameTr": "Sert Sürücü Yeleği",
    "nameEn": "Rugged Wrangler Vest",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$23.00",
    "ingredients": [
      {
        "materialId": "perfect-pig-hide",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-rustic-vest",
    "nameTr": "Rustik Puma Yeleği",
    "nameEn": "Rustic Vest",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$23.00",
    "ingredients": [
      {
        "materialId": "perfect-cougar-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-scavenger-accessory",
    "nameTr": "Leşçil Şapka Tüy Aksesuarı",
    "nameEn": "Scavenger Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$11.00",
    "ingredients": [
      {
        "materialId": "vulture-feather",
        "count": 1
      },
      {
        "materialId": "seagull-feather",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-sheep-batwing-chaps",
    "nameTr": "Koyun Batwing Tozluğu",
    "nameEn": "Sheep Batwing Chaps",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$35.00",
    "ingredients": [
      {
        "materialId": "perfect-sheep-hide",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-skunk-mountain-hat",
    "nameTr": "Kokarca Mountain Şapkası",
    "nameEn": "Skunk Mountain Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$23.00",
    "ingredients": [
      {
        "materialId": "perfect-skunk-pelt",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-skunk-trapper-boots",
    "nameTr": "Kokarca Trapper Botu",
    "nameEn": "Skunk Trapper Boots",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$39.00",
    "ingredients": [
      {
        "materialId": "perfect-skunk-pelt",
        "count": 2
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-snake-bulldogger-hat",
    "nameTr": "Yılan Boğadogger Şapkası",
    "nameEn": "Snake Bulldogger Hat",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$23.00",
    "ingredients": [
      {
        "materialId": "perfect-sheep-hide",
        "count": 1
      },
      {
        "materialId": "perfect-snake-skin",
        "count": 1
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-squirrel-flat-cap",
    "nameTr": "Sincap Flat Kasketi",
    "nameEn": "Squirrel Flat Cap",
    "source": "trapper-single",
    "groupNameTr": "Tekil Kıyafetler",
    "groupNameEn": "Individual Garments",
    "price": "$16.00",
    "ingredients": [
      {
        "materialId": "perfect-squirrel-pelt",
        "count": 6
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-stalker-accessory",
    "nameTr": "İz Sürücü Şapka Tüy Aksesuarı",
    "nameEn": "Stalker Accessory",
    "source": "trapper-accessory",
    "groupNameTr": "Şapka Tüy Aksesuarları",
    "groupNameEn": "Hat Accessories",
    "price": "$13.00",
    "ingredients": [
      {
        "materialId": "loon-feather",
        "count": 2
      },
      {
        "materialId": "condor-feather",
        "count": 1
      },
      {
        "materialId": "raven-feather",
        "count": 3
      }
    ],
    "region": "various"
  },
  {
    "id": "trapper-reinf-bandit-bandolier",
    "nameTr": "Haydut Mermi Kemeri",
    "nameEn": "Bandit Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Haydut (Bandit) Ekipmanı",
    "groupNameEn": "Bandit Equipment",
    "price": "$21.75",
    "unlockReqTr": "Bandit Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-bandit-holster",
    "nameTr": "Haydut Tabanca Kılıfı",
    "nameEn": "Bandit Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Haydut (Bandit) Ekipmanı",
    "groupNameEn": "Bandit Equipment",
    "price": "$16.00",
    "unlockReqTr": "Bandit Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-bandit-off-hand-holster",
    "nameTr": "Haydut İkinci Tabanca Kılıfı",
    "nameEn": "Bandit Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Haydut (Bandit) Ekipmanı",
    "groupNameEn": "Bandit Equipment",
    "price": "$16.00",
    "unlockReqTr": "Bandit Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-bandit-gun-belt",
    "nameTr": "Haydut Silah Kemeri",
    "nameEn": "Bandit Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Haydut (Bandit) Ekipmanı",
    "groupNameEn": "Bandit Equipment",
    "price": "$19.50",
    "unlockReqTr": "Bandit Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-explorer-bandolier",
    "nameTr": "Kaşif Mermi Kemeri",
    "nameEn": "Explorer Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Kaşif (Explorer) Ekipmanı",
    "groupNameEn": "Explorer Equipment",
    "price": "$34.75",
    "unlockReqTr": "Explorer Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-explorer-gun-belt",
    "nameTr": "Kaşif Silah Kemeri",
    "nameEn": "Explorer Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Kaşif (Explorer) Ekipmanı",
    "groupNameEn": "Explorer Equipment",
    "price": "$31.25",
    "unlockReqTr": "Explorer Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-explorer-holster",
    "nameTr": "Kaşif Tabanca Kılıfı",
    "nameEn": "Explorer Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Kaşif (Explorer) Ekipmanı",
    "groupNameEn": "Explorer Equipment",
    "price": "$25.25",
    "unlockReqTr": "Explorer Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-explorer-off-hand-holster",
    "nameTr": "Kaşif İkinci Tabanca Kılıfı",
    "nameEn": "Explorer Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Kaşif (Explorer) Ekipmanı",
    "groupNameEn": "Explorer Equipment",
    "price": "$25.25",
    "unlockReqTr": "Explorer Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-gambler-bandolier",
    "nameTr": "Kumarbaz Mermi Kemeri",
    "nameEn": "Gambler Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Kumarbaz (Gambler) Ekipmanı",
    "groupNameEn": "Gambler Equipment",
    "price": "$21.00",
    "unlockReqTr": "Gambler Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-gambler-gun-belt",
    "nameTr": "Kumarbaz Silah Kemeri",
    "nameEn": "Gambler Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Kumarbaz (Gambler) Ekipmanı",
    "groupNameEn": "Gambler Equipment",
    "price": "$18.75",
    "unlockReqTr": "Gambler Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-gambler-holster",
    "nameTr": "Kumarbaz Tabanca Kılıfı",
    "nameEn": "Gambler Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Kumarbaz (Gambler) Ekipmanı",
    "groupNameEn": "Gambler Equipment",
    "price": "$15.25",
    "unlockReqTr": "Gambler Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-gambler-off-hand-holster",
    "nameTr": "Kumarbaz İkinci Tabanca Kılıfı",
    "nameEn": "Gambler Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Kumarbaz (Gambler) Ekipmanı",
    "groupNameEn": "Gambler Equipment",
    "price": "$15.25",
    "unlockReqTr": "Gambler Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-herbalist-bandolier",
    "nameTr": "Bitkibilimci Mermi Kemeri",
    "nameEn": "Herbalist Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Bitkibilimci (Herbalist) Ekipmanı",
    "groupNameEn": "Herbalist Equipment",
    "price": "$30.25",
    "unlockReqTr": "Herbalist Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-herbalist-gun-belt",
    "nameTr": "Bitkibilimci Silah Kemeri",
    "nameEn": "Herbalist Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Bitkibilimci (Herbalist) Ekipmanı",
    "groupNameEn": "Herbalist Equipment",
    "price": "$27.25",
    "unlockReqTr": "Herbalist Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-herbalist-holster",
    "nameTr": "Bitkibilimci Tabanca Kılıfı",
    "nameEn": "Herbalist Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Bitkibilimci (Herbalist) Ekipmanı",
    "groupNameEn": "Herbalist Equipment",
    "price": "$22.00",
    "unlockReqTr": "Herbalist Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-herbalist-off-hand-holster",
    "nameTr": "Bitkibilimci İkinci Tabanca Kılıfı",
    "nameEn": "Herbalist Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Bitkibilimci (Herbalist) Ekipmanı",
    "groupNameEn": "Herbalist Equipment",
    "price": "$22.00",
    "unlockReqTr": "Herbalist Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-horseman-bandolier",
    "nameTr": "Binici Mermi Kemeri",
    "nameEn": "Horseman Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Binici (Horseman) Ekipmanı",
    "groupNameEn": "Horseman Equipment",
    "price": "$17.75",
    "unlockReqTr": "Horseman Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-horseman-gun-belt",
    "nameTr": "Binici Silah Kemeri",
    "nameEn": "Horseman Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Binici (Horseman) Ekipmanı",
    "groupNameEn": "Horseman Equipment",
    "price": "$16.00",
    "unlockReqTr": "Horseman Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-horseman-holster",
    "nameTr": "Binici Tabanca Kılıfı",
    "nameEn": "Horseman Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Binici (Horseman) Ekipmanı",
    "groupNameEn": "Horseman Equipment",
    "price": "$13.00",
    "unlockReqTr": "Horseman Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-horseman-off-hand-holster",
    "nameTr": "Binici İkinci Tabanca Kılıfı",
    "nameEn": "Horseman Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Binici (Horseman) Ekipmanı",
    "groupNameEn": "Horseman Equipment",
    "price": "$13.00",
    "unlockReqTr": "Horseman Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-master-hunter-bandolier",
    "nameTr": "Usta Avcı Mermi Kemeri",
    "nameEn": "Master Hunter Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Usta Avcı (Master Hunter) Ekipmanı",
    "groupNameEn": "Master Hunter Equipment",
    "price": "$24.50",
    "unlockReqTr": "Master Hunter Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-master-hunter-gun-belt",
    "nameTr": "Usta Avcı Silah Kemeri",
    "nameEn": "Master Hunter Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Usta Avcı (Master Hunter) Ekipmanı",
    "groupNameEn": "Master Hunter Equipment",
    "price": "$22.00",
    "unlockReqTr": "Master Hunter Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-master-hunter-holster",
    "nameTr": "Usta Avcı Tabanca Kılıfı",
    "nameEn": "Master Hunter Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Usta Avcı (Master Hunter) Ekipmanı",
    "groupNameEn": "Master Hunter Equipment",
    "price": "$18.00",
    "unlockReqTr": "Master Hunter Challege - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-master-hunter-off-hand-holster",
    "nameTr": "Usta Avcı İkinci Tabanca Kılıfı",
    "nameEn": "Master Hunter Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Usta Avcı (Master Hunter) Ekipmanı",
    "groupNameEn": "Master Hunter Equipment",
    "price": "$18.00",
    "unlockReqTr": "Master Hunter Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-sharpshooter-bandolier",
    "nameTr": "Keskin Nişancı Mermi Kemeri",
    "nameEn": "Sharpshooter Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Keskin Nişancı (Sharpshooter) Ekipmanı",
    "groupNameEn": "Sharpshooter Equipment",
    "price": "$20.00",
    "unlockReqTr": "Sharpshooter Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-sharpshooter-gun-belt",
    "nameTr": "Keskin Nişancı Silah Kemeri",
    "nameEn": "Sharpshooter Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Keskin Nişancı (Sharpshooter) Ekipmanı",
    "groupNameEn": "Sharpshooter Equipment",
    "price": "$18.00",
    "unlockReqTr": "Sharpshooter Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-sharpshooter-holster",
    "nameTr": "Keskin Nişancı Tabanca Kılıfı",
    "nameEn": "Sharpshooter Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Keskin Nişancı (Sharpshooter) Ekipmanı",
    "groupNameEn": "Sharpshooter Equipment",
    "price": "$14.75",
    "unlockReqTr": "Sharpshooter Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-sharpshooter-off-hand-holster",
    "nameTr": "Keskin Nişancı İkinci Tabanca Kılıfı",
    "nameEn": "Sharpshooter Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Keskin Nişancı (Sharpshooter) Ekipmanı",
    "groupNameEn": "Sharpshooter Equipment",
    "price": "$14.75",
    "unlockReqTr": "Sharpshooter Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-survivalist-bandolier",
    "nameTr": "Hayatta Kalma Uzmanı Mermi Kemeri",
    "nameEn": "Survivalist Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Hayatta Kalma Uzmanı (Survivalist) Ekipmanı",
    "groupNameEn": "Survivalist Equipment",
    "price": "$27.25",
    "unlockReqTr": "Survivalist Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-survivalist-gun-belt",
    "nameTr": "Hayatta Kalma Uzmanı Silah Kemeri",
    "nameEn": "Survivalist Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Hayatta Kalma Uzmanı (Survivalist) Ekipmanı",
    "groupNameEn": "Survivalist Equipment",
    "price": "$24.50",
    "unlockReqTr": "Survivalist Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-survivalist-holster",
    "nameTr": "Hayatta Kalma Uzmanı Tabanca Kılıfı",
    "nameEn": "Survivalist Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Hayatta Kalma Uzmanı (Survivalist) Ekipmanı",
    "groupNameEn": "Survivalist Equipment",
    "price": "$19.75",
    "unlockReqTr": "Survivalist Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-survivalist-off-hand-holster",
    "nameTr": "Hayatta Kalma Uzmanı İkinci Tabanca Kılıfı",
    "nameEn": "Survivalist Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Hayatta Kalma Uzmanı (Survivalist) Ekipmanı",
    "groupNameEn": "Survivalist Equipment",
    "price": "$19.75",
    "unlockReqTr": "Survivalist Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-weapons-expert-bandolier",
    "nameTr": "Silah Uzmanı Mermi Kemeri",
    "nameEn": "Weapons Expert Bandolier",
    "source": "trapper-reinforced",
    "groupNameTr": "Silah Uzmanı (Weapons Expert) Ekipmanı",
    "groupNameEn": "Weapons Expert Equipment",
    "price": "$17.00",
    "unlockReqTr": "Weapons Expert Mücadelesi - Aşama 10",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-weapons-expert-gun-belt",
    "nameTr": "Silah Uzmanı Silah Kemeri",
    "nameEn": "Weapons Expert Gun Belt",
    "source": "trapper-reinforced",
    "groupNameTr": "Silah Uzmanı (Weapons Expert) Ekipmanı",
    "groupNameEn": "Weapons Expert Equipment",
    "price": "$15.25",
    "unlockReqTr": "Weapons Expert Mücadelesi - Aşama 3",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-weapons-expert-holster",
    "nameTr": "Silah Uzmanı Tabanca Kılıfı",
    "nameEn": "Weapons Expert Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Silah Uzmanı (Weapons Expert) Ekipmanı",
    "groupNameEn": "Weapons Expert Equipment",
    "price": "$12.25",
    "unlockReqTr": "Weapons Expert Mücadelesi - Aşama 1",
    "ingredients": [],
    "region": "various"
  },
  {
    "id": "trapper-reinf-weapons-expert-off-hand-holster",
    "nameTr": "Silah Uzmanı İkinci Tabanca Kılıfı",
    "nameEn": "Weapons Expert Off-Hand Holster",
    "source": "trapper-reinforced",
    "groupNameTr": "Silah Uzmanı (Weapons Expert) Ekipmanı",
    "groupNameEn": "Weapons Expert Equipment",
    "price": "$12.25",
    "unlockReqTr": "Weapons Expert Mücadelesi - Aşama 7",
    "ingredients": [],
    "region": "various"
  }
];

export const EXOTICS_STAGES: CraftableItem[] = [
  {
    "id": "exotic-stage-1",
    "nameTr": "Egzotik İstek 1 — Algernon Wasp",
    "nameEn": "Exotics Part I",
    "source": "exotic",
    "groupNameTr": "Algernon Wasp Egzotikleri (5 Aşama)",
    "groupNameEn": "Duchesses and Other Animals",
    "notesTr": "Bölüm 4 'The Gilded Cage' sonrası Saint Denis kuzeyindeki sera. İPUCU: Tüyleri Bölüm 2–3'te önceden topla!",
    "ingredients": [
      {
        "materialId": "snowy-egret-plume",
        "count": 5
      },
      {
        "materialId": "little-egret-plume",
        "count": 5
      },
      {
        "materialId": "reddish-egret-plume",
        "count": 5
      },
      {
        "materialId": "lady-of-the-night-orchid",
        "count": 15
      }
    ],
    "region": "lemoyne",
    "chapter": "ch4",
    "official100": true
  },
  {
    "id": "exotic-stage-2",
    "nameTr": "Egzotik İstek 2 — Algernon Wasp",
    "nameEn": "Exotics Part II",
    "source": "exotic",
    "groupNameTr": "Algernon Wasp Egzotikleri (5 Aşama)",
    "groupNameEn": "Duchesses and Other Animals",
    "notesTr": "Balıkçıl tüylerini Bluewater Marsh'ta önceden biriktirmek saatler kazandırır.",
    "ingredients": [
      {
        "materialId": "heron-plume",
        "count": 20
      },
      {
        "materialId": "lady-slipper-orchid",
        "count": 7
      },
      {
        "materialId": "moccasin-flower-orchid",
        "count": 10
      }
    ],
    "region": "lemoyne",
    "chapter": "ch4",
    "official100": true
  },
  {
    "id": "exotic-stage-3",
    "nameTr": "Egzotik İstek 3 — Algernon Wasp",
    "nameEn": "Exotics Part III",
    "source": "exotic",
    "groupNameTr": "Algernon Wasp Egzotikleri (5 Aşama)",
    "groupNameEn": "Duchesses and Other Animals",
    "notesTr": "25 Timsah Yumurtası + Bayou Nwa orkideleri.",
    "ingredients": [
      {
        "materialId": "gator-egg",
        "count": 25
      },
      {
        "materialId": "acunas-star-orchid",
        "count": 3
      },
      {
        "materialId": "cigar-orchid",
        "count": 7
      },
      {
        "materialId": "ghost-orchid",
        "count": 5
      }
    ],
    "region": "lemoyne",
    "chapter": "ch4",
    "official100": true
  },
  {
    "id": "exotic-stage-4",
    "nameTr": "Egzotik İstek 4 — Algernon Wasp",
    "nameEn": "Exotics Part IV",
    "source": "exotic",
    "groupNameTr": "Algernon Wasp Egzotikleri (5 Aşama)",
    "groupNameEn": "Duchesses and Other Animals",
    "notesTr": "30 Pembe Kaşıkçı tüyü + Bayou Nwa orkideleri.",
    "ingredients": [
      {
        "materialId": "spoonbill-plume",
        "count": 30
      },
      {
        "materialId": "night-scented-orchid",
        "count": 5
      },
      {
        "materialId": "rat-tail-orchid",
        "count": 5
      },
      {
        "materialId": "spider-orchid",
        "count": 5
      }
    ],
    "region": "lemoyne",
    "chapter": "ch4",
    "official100": true
  },
  {
    "id": "exotic-stage-5",
    "nameTr": "Egzotik İstek 5 — Algernon Wasp (Final)",
    "nameEn": "Exotics Part V",
    "source": "exotic",
    "groupNameTr": "Algernon Wasp Egzotikleri (5 Aşama)",
    "groupNameEn": "Duchesses and Other Animals",
    "notesTr": "Tamamlanınca Egzotik Şapka (Exotic Hat) ve Algernon'un Tabancası (Algernon's Revolver) kazanılır!",
    "ingredients": [
      {
        "materialId": "clamshell-orchid",
        "count": 5
      },
      {
        "materialId": "dragons-mouth-orchid",
        "count": 5
      },
      {
        "materialId": "queens-orchid",
        "count": 5
      },
      {
        "materialId": "sparrow-egg-orchid",
        "count": 10
      }
    ],
    "region": "lemoyne",
    "chapter": "ch4",
    "official100": true
  }
];

export const HUNTING_REQUESTS: CraftableItem[] = [
  {
    "id": "hunting-request-1",
    "nameTr": "Avcılık İsteği 1 (Bölüm 2+)",
    "nameEn": "Hunting Request 1",
    "source": "hunting-request",
    "groupNameTr": "Bayan Hobbs Avcılık İstekleri (5 Aşama)",
    "groupNameEn": "A Better World, A New Friend",
    "notesTr": "Valentine/Rhodes/Saint Denis tren istasyonu panosundan ilanı al. Tüm leşler 3★ ve YÜZÜLMEMİŞ (bütün) olmalı!",
    "ingredients": [
      {
        "materialId": "perfect-squirrel-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-rabbit-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "official100": true
  },
  {
    "id": "hunting-request-2",
    "nameTr": "Avcılık İsteği 2 (Bölüm 2+)",
    "nameEn": "Hunting Request 2",
    "source": "hunting-request",
    "groupNameTr": "Bayan Hobbs Avcılık İstekleri (5 Aşama)",
    "groupNameEn": "A Better World, A New Friend",
    "notesTr": "Üçü de çantaya sığar ve bozulmaz (Küçük Av Oku kullan).",
    "ingredients": [
      {
        "materialId": "perfect-cardinal-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-rat-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-woodpecker-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "official100": true
  },
  {
    "id": "hunting-request-3",
    "nameTr": "Avcılık İsteği 3 (Bölüm 2+)",
    "nameEn": "Hunting Request 3",
    "source": "hunting-request",
    "groupNameTr": "Bayan Hobbs Avcılık İstekleri (5 Aşama)",
    "groupNameEn": "A Better World, A New Friend",
    "notesTr": "Keseli Sıçan (Opossum) at sırtında bozulur — önce 3 küçük hayvanı topla, en son Opossum avlayıp postala!",
    "ingredients": [
      {
        "materialId": "perfect-chipmunk-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-opossum-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-oriole-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-robin-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "official100": true
  },
  {
    "id": "hunting-request-4",
    "nameTr": "Avcılık İsteği 4 (Bölüm 2+)",
    "nameEn": "Hunting Request 4",
    "source": "hunting-request",
    "groupNameTr": "Bayan Hobbs Avcılık İstekleri (5 Aşama)",
    "groupNameEn": "A Better World, A New Friend",
    "notesTr": "Kokarca (Skunk) bozulur — diğer 4 küçük hayvanı çantada biriktir, en son Skunk avla!",
    "ingredients": [
      {
        "materialId": "perfect-songbird-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-sparrow-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-toad-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-bullfrog-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-skunk-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ch2",
    "official100": true
  },
  {
    "id": "hunting-request-5",
    "nameTr": "Avcılık İsteği 5 (Epilogue 1+)",
    "nameEn": "Hunting Request 5",
    "source": "hunting-request",
    "groupNameTr": "Bayan Hobbs Avcılık İstekleri (5 Aşama)",
    "groupNameEn": "A Better World, A New Friend",
    "notesTr": "Sadece Epilogue'da açılır! Kunduz (Beaver) en son avlanmalı. Ödül: Sincap Heykeli ('It's Art' başarımı).",
    "ingredients": [
      {
        "materialId": "perfect-cedar-waxwing-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-bat-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-blue-jay-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-crow-carcass",
        "count": 1
      },
      {
        "materialId": "perfect-beaver-carcass",
        "count": 1
      }
    ],
    "region": "new-hanover",
    "chapter": "ep1",
    "official100": true
  }
];

export const ALL_CRAFTABLES: CraftableItem[] = [
  ...PEARSON_SATCHELS,
  ...PEARSON_COSMETICS,
  ...TRAPPER_ITEMS,
  ...EXOTICS_STAGES,
  ...HUNTING_REQUESTS,
];
