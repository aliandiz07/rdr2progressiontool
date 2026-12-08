import { StrangerMissionPart } from '../types/checklist';

/**
 * reddead.fandom.com/wiki kaynaklarına göre 27 Yabancı Görevinin (Stranger Missions)
 * tüm bölüm (part) dökümleri, partlar arası bekleme süreleri / saat & hikaye kilitleri,
 * konumları, görev içi yapılacakları ve part bazlı kaçırılabilir detayları.
 */
export const STRANGER_MISSION_PARTS: Record<string, StrangerMissionPart[]> = {
  'stranger-arcadia-for-amateurs': [
    {
      id: 'sp-arcadia-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Çakal ve Fotoğraf Çantası',
      titleEn: 'Coyote & Camera Bag',
      waitTimeTr: 'Bölüm 2 başından itibaren açık (Gündüz saatleri)',
      locationTr: 'Strawberry güneydoğusu, nehir kıyısı (West Elizabeth yazısının "I"-"A" arası).',
      whatToDoTr:
        'Vahşi yaşam fotoğrafçısı Albert Mason ile konuş. Çantasını kapıp kaçan çakalı atla kovala, çantayı yere bıraktığında alıp Albert\'a geri getir.',
      rewardTr: 'Onur + Albert Mason serisinin açılışı',
    },
    {
      id: 'sp-arcadia-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Kurt Sürüsü',
      titleEn: 'Wolf Pack',
      waitTimeTr: 'Bölüm I sonrası 2–3 oyun günü (48–72 saat) bekle',
      locationTr: 'Wallace Station kuzeybatısı (Cumberland Forest / Big Valley sınırı).',
      whatToDoTr:
        'Albert kurtları fotoğraflamak için yem bırakmıştır ancak kurt sürüsü saldırır. Dead Eye ile tüm kurtları temizleyip Albert\'ı koru.',
      rewardTr: 'Onur + Kurt postu/leşi toplama imkanı',
    },
    {
      id: 'sp-arcadia-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Vahşi At Sürüsü',
      titleEn: 'Wild Horses',
      waitTimeTr: 'Bölüm II sonrası 2–3 oyun günü (48–72 saat) bekle',
      locationTr: 'Emerald Ranch kuzeyi (Heartland Overflow / Heartland Oil Fields yakını).',
      whatToDoTr:
        'At sırtında vahşi at sürüsünü ürkütmeden Albert\'ın kamerasına doğru güdüp fotoğraf çekmesine yardım et.',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR! Bu bölüm SADECE Arthur (Bölüm 2–6) ile oynanabilir; Epilogue\'a bırakırsan Bölüm III kalıcı olarak atlanır! Ayrıca sürüdeki Silver Dapple Pinto Missouri Fox Trotter atını iz sürerek erken yakalama fırsatı buradadır.',
      rewardTr: 'Kurtların Fotoğrafı (Wolf Photograph)',
    },
    {
      id: 'sp-arcadia-4',
      partLabelTr: 'Bölüm IV',
      partLabelEn: 'Part IV',
      titleTr: 'Bataklık Timsahları',
      titleEn: 'Swamp Alligators',
      waitTimeTr: 'Bölüm III sonrası 2–3 oyun günü (48–72 saat) bekle',
      locationTr: 'Lagras / Bayou Nwa doğu kıyısı.',
      whatToDoTr:
        'Albert ile sandala bin ve bataklıktaki 3 işaretli noktaya yavaşça kürek çekerek timsahları yakından fotoğraflamasını sağla.',
      rewardTr: 'Onur',
    },
    {
      id: 'sp-arcadia-5',
      partLabelTr: 'Bölüm V',
      partLabelEn: 'Part V',
      titleTr: 'Uçurumdaki Kartallar',
      titleEn: 'Eagles on the Cliff',
      waitTimeTr: 'Bölüm IV sonrası 2–3 oyun günü (48–72 saat) bekle (Epilogue bug riskine karşı Bölüm 6 öncesi bitir)',
      locationTr: 'Mount Shann batı yamacı (Strawberry batısı, uçurum kenarı).',
      whatToDoTr:
        'Kartalları çekerken uçurumdan düşmek üzere olan Albert\'ı yakalayıp kurtar ve vedalaş. (Saint Denis sanat galerisinde Bölüm 4 "The Artist\'s Way" sırasında Albert\'ın çektiği fotoğraflar sergilenir!)',
      rewardTr: 'Onur + Seri tamamlama',
    },
  ],

  'stranger-the-smell-of-the-grease-paint': [
    {
      id: 'sp-grease-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Van Horn Barı ve Bertram',
      titleEn: 'Van Horn Saloon & Bertram',
      waitTimeTr: 'Bölüm 2 başından itibaren açık',
      locationTr: 'Van Horn Trading Post barı.',
      whatToDoTr:
        'Miss Marjorie ile konuş, barda ortalığı dağıtan dev Bertram ile yumruk kavgası yapıp onu sakinleştir. Ardından kaybolan cüce illüzyonist Magnifico\'yu bulmayı kabul et.',
    },
    {
      id: 'sp-grease-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Magnifico Kovalamacası',
      titleEn: 'Chasing Magnifico',
      waitTimeTr: 'Bekleme yok — Bölüm I biter bitmez hemen haritada açılır',
      locationTr: 'Van Horn güneybatısındaki orman kampı (Kamassa Nehri / Bluewater Marsh kuzeyi).',
      whatToDoTr:
        'Duman bombalarıyla ışınlanıp kaçan Magnifico\'yu ağaç tepelerine ve tren raylarına kadar kovala, sonunda onu ikna edip Miss Marjorie\'ye teslim et.',
      rewardTr: 'Saint Denis tiyatro gösterisi daveti',
    },
    {
      id: 'sp-grease-3',
      partLabelTr: 'Final (Opsiyonel)',
      partLabelEn: 'Finale (Theater Show)',
      titleTr: 'Théâtre Râleur Gösterisi ve Pay',
      titleEn: 'Théâtre Râleur Show & Cut',
      waitTimeTr: 'Bölüm II sonrası 1–2 oyun günü (24–48 saat) bekle',
      locationTr: 'Saint Denis — Théâtre Râleur.',
      whatToDoTr:
        'Tiyatroya bilet alıp Miss Marjorie, Bertram ve Magnifico\'nun canlı gösterisini izle; gösteri bitiminde gişeden sana bırakılan zarfı/payını al.',
      rewardTr: '$40 Nakit + Özel Tiyatro Gösterisi',
    },
  ],

  'stranger-fundraiser': [
    {
      id: 'sp-fundraiser-1',
      partLabelTr: 'Bölüm I (Tek Aşama)',
      partLabelEn: 'Part I (Single Part)',
      titleTr: 'Quincy Harris Anıtı Bağışı',
      titleEn: 'Quincy Harris Memorial Donation',
      waitTimeTr: 'Bölüm 2–6 arasında gündüz vakti açık (Bekleme süresi yok)',
      locationTr: 'Saint Denis ana caddesi, terzi dükkanının karşısı.',
      whatToDoTr:
        'Quincy Harris Anıt Binası için bağış toplayan kadına $20 bağışla.',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR! SADECE ARTHUR (Bölüm 2–6) ile yapılabilir! Bağış yaparsan Epilogue\'da bina tamamlandığında duvardaki bağışçı plaketinde Arthur Morgan\'ın adı kalıcı olarak görünür.',
      rewardTr: 'Onur + Epilogue anıt plaketinde Arthur\'un adı',
    },
  ],

  'stranger-the-noblest-of-men-and-a-woman': [
    {
      id: 'sp-gunslingers-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Theodore Levin ve 4 Silahşor Fotoğrafı',
      titleEn: 'Theodore Levin & 4 Photographs',
      waitTimeTr: 'Bölüm 2 başından itibaren açık',
      locationTr: 'Valentine — Keane\'s Saloon (küçük bar).',
      whatToDoTr:
        'Yazar Theodore Levin ve yaşlı silahşor Jim "Boy" Calloway ile konuş. Çantandaki Belgeler > Fotoğraflar kısmından 4 silahşorun fotoğrafının ARKA YÜZÜNÜ oku; ancak o zaman haritada 4 işaret açılır.',
      rewardTr: 'Fotoğraf Makinesi (Camera — 77 Ekipman Compendium!)',
    },
    {
      id: 'sp-gunslingers-2',
      partLabelTr: 'Silahşor 1/4',
      partLabelEn: 'Gunslinger 1/4',
      titleTr: 'Flaco Hernández',
      titleEn: 'Flaco Hernández',
      waitTimeTr: 'Fotoğrafını inceledikten hemen sonra açık (sıra serbest)',
      locationTr: 'Cairn Lake (Ambarino — Grizzlies West, karlı göl kulübesi).',
      whatToDoTr:
        'Del Lobo nöbetçilerini geçip kulübenin önünde Flaco ile düello yap; yendikten sonra cesedinin fotoğrafını çek.',
      missableNoteTr:
        'KAÇIRILABİLİR SİLAH! Düello bittikten sonra yerden "Flaco\'s Revolver" silahını MUTLAKA AL; bölgeyi terk edersen kalıcı kaybolur!',
      rewardTr: "Flaco's Revolver (Eşsiz Silah)",
    },
    {
      id: 'sp-gunslingers-3',
      partLabelTr: 'Silahşor 2/4',
      partLabelEn: 'Gunslinger 2/4',
      titleTr: 'Emmet Granger',
      titleEn: 'Emmet Granger',
      waitTimeTr: 'Fotoğrafını inceledikten hemen sonra açık (sıra serbest)',
      locationTr: 'Flatneck Station doğusu, domuz çiftliği (The Heartlands).',
      whatToDoTr:
        'Domuz ahırını temizleyip gübre yığınını dinamitle patlat; öfkelenen Emmet ile düello yap ve fotoğrafını çek.',
      missableNoteTr:
        'KAÇIRILABİLİR SİLAH! Düello sonrası yerden "Granger\'s Revolver" silahını MUTLAKA AL; bölgeyi terk edersen kalıcı kaybolur!',
      rewardTr: "Granger's Revolver (Eşsiz Silah)",
    },
    {
      id: 'sp-gunslingers-4',
      partLabelTr: 'Silahşor 3/4',
      partLabelEn: 'Gunslinger 3/4',
      titleTr: 'Billy Midnight',
      titleEn: 'Billy Midnight',
      waitTimeTr: 'Fotoğrafını inceledikten hemen sonra açık (sıra serbest)',
      locationTr: 'Rhodes tren istasyonu -> hareketli trenin üstü.',
      whatToDoTr:
        'Rhodes istasyonundaki memurla konuşup trene bin; Billy Midnight\'ı vagonlar boyunca kovalayıp trenin çatısında düello yap ve fotoğrafını çek.',
      missableNoteTr:
        'KAÇIRILABİLİR SİLAH! Düello bittiği anda tren çatısındaki "Midnight\'s Pistol" silahını MUTLAKA AL; trenden inersen bir daha geri dönemezsin!',
      rewardTr: "Midnight's Pistol (Eşsiz Silah)",
    },
    {
      id: 'sp-gunslingers-5',
      partLabelTr: 'Silahşor 4/4',
      partLabelEn: 'Gunslinger 4/4',
      titleTr: 'Black Belle',
      titleEn: 'Black Belle',
      waitTimeTr: 'Fotoğrafını inceledikten hemen sonra açık (sıra serbest)',
      locationTr: 'Bluewater Marsh kuzeydoğu bataklık kulübesi.',
      whatToDoTr:
        'Ödül avcılarını dinamit tuzakları ve çatışmayla temizlemesine yardım et, ardından Black Belle\'in fotoğrafını çek (düello yok, dostça biter).',
      rewardTr: 'Black Belle Fotoğrafı',
    },
    {
      id: 'sp-gunslingers-6',
      partLabelTr: 'Bölüm II & III',
      partLabelEn: 'Part II & III',
      titleTr: 'Valentine\'a Dönüş ve Saint Denis Nehir Gemisi',
      titleEn: 'Return to Valentine & Grand Korrigan',
      waitTimeTr: 'HİKAYE KİLİDİ: 4 silahşor bittikten sonra Bölüm 4 "A Fine Night of Debauchery" tamamlanana kadar açılmaz!',
      locationTr: 'Valentine (Keane\'s Saloon) -> Saint Denis rıhtımındaki nehir gemisi (Grand Korrigan).',
      whatToDoTr:
        'Bölüm 4 kilidi açılınca Valentine\'daki barmenden Levin ve Calloway\'in yerini öğren (Part II), hemen ardından Saint Denis limanındaki gemide onlarla konuş (Part III).',
    },
    {
      id: 'sp-gunslingers-7',
      partLabelTr: 'Bölüm IV (Final)',
      partLabelEn: 'Part IV (Finale)',
      titleTr: 'Slim Grant ve Brandywine Drop Düellosu',
      titleEn: 'Slim Grant & Brandywine Drop Duel',
      waitTimeTr: 'Bekleme yok — Bölüm III biter bitmez hemen haritada açılır',
      locationTr: 'Annesburg kuzeyindeki kanun kaçağı kampı -> Brandywine Drop şelale kenarı.',
      whatToDoTr:
        'Kampı temizleyip Şerif Slim Grant\'i bağlayarak Brandywine Drop\'a götür. Finalde Jim "Boy" Calloway ile düello yap.',
      missableNoteTr:
        'KAÇIRILABİLİR SİLAH! Calloway\'i yendikten sonra yerden "Calloway\'s Revolver" silahını MUTLAKA AL! (Süre geçmeden yerden alman şarttır.)',
      rewardTr: "Calloway's Revolver + $350 (Kitap yayımlanınca)",
    },
  ],

  'stranger-smoking-and-other-hobbies': [
    {
      id: 'sp-smoking-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Phineas T. Ramsbottom ile Tanışma',
      titleEn: 'Meeting Phineas T. Ramsbottom',
      waitTimeTr: 'Bölüm 2 "Who is Not Without Sin" görevi tamamlandıktan sonra açılır',
      locationTr: 'Flatneck Station (The Heartlands).',
      whatToDoTr:
        'İstasyon platformundaki koleksiyoncu Phineas ile konuşup 12 set Sigara Kartı toplama görevini başlat.',
    },
    {
      id: 'sp-smoking-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: '12 Set (144 Kart) Toplama ve Postalama',
      titleEn: 'Collect & Mail All 12 Sets (144 Cards)',
      waitTimeTr: 'Postalama arası bekleme yok — her ödül postalandıktan 1–2 oyun günü (24–48 saat) sonra postaneye gelir',
      locationTr: 'Tüm harita veya herhangi bir Bakkalda (General Store) Premium Sigara satın alarak (Legend of the East çantasıyla çok hızlı).',
      whatToDoTr:
        'Resmi %100 için 1 set, True %100 ve 560/560 Compendium için 12 setin tamamını (144/144 kart) toplayıp herhangi bir postaneden Phineas\'a postala.',
      missableNoteTr:
        'İlk seti postaladıktan sonra gelen "Vintage Civil War Handcuffs" eşyasını Kaçakçı\'ya (Fence) SATMA! Alligator Tooth Talisman üretimi için zorunludur!',
      rewardTr: 'İlk set: Vintage Civil War Handcuffs + Her set için $50–$100 ve özel eşya',
    },
    {
      id: 'sp-smoking-3',
      partLabelTr: 'Bölüm III (Final)',
      partLabelEn: 'Part III (Finale)',
      titleTr: '12/12 Set Büyük Ödülü',
      titleEn: 'All 12 Sets Final Mail Reward',
      waitTimeTr: '12. set postalandıktan 24–48 oyun saati (1–2 oyun günü) sonra postaneyi kontrol et',
      locationTr: 'Herhangi bir Postane (Post Office).',
      whatToDoTr:
        'Son mektubu ve $200 büyük ödülü postaneden teslim alarak görevi eksiksiz tamamla.',
      rewardTr: '$200 Nakit + Toplam $900+ set ödülleri',
    },
  ],

  'stranger-a-test-of-faith': [
    {
      id: 'sp-bones-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Deborah MacGuiness ile Tanışma',
      titleEn: 'Meeting Deborah MacGuiness',
      waitTimeTr: 'Bölüm 2 başından itibaren açık',
      locationTr: 'The Heartlands — Horseshoe Overlook güneydoğusu (kazı alanı).',
      whatToDoTr:
        'Amatör paleontolog Deborah ile konuşup 30 Dinozor Kemiği koordinatını bulma görevini al.',
    },
    {
      id: 'sp-bones-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'İlk 22 Dinozor Kemiği (Arthur Bölgesi)',
      titleEn: 'First 22 Dinosaur Bones (Arthur Map)',
      waitTimeTr: '1. ve 15. kemik postalandıktan 24 saat sonra postaneden ara ödüller gelir',
      locationTr: 'New Hanover, Ambarino, Lemoyne ve West Elizabeth (Big Valley).',
      whatToDoTr:
        'Bölüm 2–6 arasında erişilebilen 22 kemiği inceleyip herhangi bir postaneden Deborah\'ya postala. 1. kemikte Kuvars Parçası (Quartz Chunk), 15. kemikte Kafatası Heykeli (Skull Statue) ödülü gelir.',
      missableNoteTr:
        '1. kemik ödülü olan "Quartz Chunk" (Kuvars Parçası) eşyasını SATMA! Bear Claw Talisman üretimi için zorunludur.',
      rewardTr: '1. kemik: Quartz Chunk | 15. kemik: Skull Statue',
    },
    {
      id: 'sp-bones-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Son 8 New Austin Dinozor Kemiği',
      titleEn: 'Final 8 New Austin Dinosaur Bones',
      waitTimeTr: 'HİKAYE KİLİDİ: Epilogue 1\'de New Austin açılınca güvenli şekilde tamamlanır',
      locationTr: 'New Austin (Hennigan\'s Stead, Cholla Springs, Rio Bravo, Gaptooth Ridge).',
      whatToDoTr:
        'New Austin\'deki son 8 dinozor kemiğini bulup 30/30 koordinatın tamamını postaneden gönder.',
    },
    {
      id: 'sp-bones-4',
      partLabelTr: 'Bölüm IV (Final)',
      partLabelEn: 'Part IV (Finale)',
      titleTr: 'Deborah\'nın Ahırı ve Çene Kemiği Bıçağı',
      titleEn: 'Deborah\'s Barn & Jawbone Knife',
      waitTimeTr: '30. kemik postalandıktan 24 oyun saati (1 oyun günü) sonra postaneden davet mektubunu al ve oku',
      locationTr: 'Firwood Rise (Cumberland Forest — Valentine kuzeyi ahır).',
      whatToDoTr:
        'Postaneden gelen davet mektubunu çantandan oku, Firwood Rise\'daki ahıra gidip Deborah\'nın "Totalisaurus" iskeletini gör ve ödülünü al.',
      rewardTr: 'Çene Kemiği Bıçağı (Jawbone Knife — 63 Silah Compendium!)',
    },
  ],

  'stranger-geology-for-beginners': [
    {
      id: 'sp-geology-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Francis Sinclair ile Tanışma',
      titleEn: 'Meeting Francis Sinclair',
      waitTimeTr: 'Bölüm 2 başından itibaren açık',
      locationTr: 'Strawberry kuzeybatısındaki küçük kulübe (Big Valley).',
      whatToDoTr:
        'Gizemli zaman yolcusu Francis Sinclair ile konuşup haritaya dağılmış 10 Kaya Oymasının koordinatlarını bulma görevini al.',
    },
    {
      id: 'sp-geology-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: '10 Kaya Oymasını İncele ve Postala',
      titleEn: 'Find & Mail All 10 Rock Carvings',
      waitTimeTr: 'Tamamı Bölüm 2\'de Arthur ile toplanabilir; 1. ve 5. oyma sonrası 24 saat içinde posta ödülleri gelir',
      locationTr: 'Ambarino, New Hanover ve West Elizabeth dağ/uçurum yüzeyleri (New Austin\'de yok!).',
      whatToDoTr:
        '10 kaya oymasının tamamını inceleyip günlüğe çiz ve herhangi bir postaneden Francis\'e gönder. (1. oymada Kentucky Bourbon + $10, 5. oymada Kaya Heykeli.)',
      rewardTr: '1. oyma: $10 + Bourbon | 5. oyma: Rock Statue ($25)',
    },
    {
      id: 'sp-geology-3',
      partLabelTr: 'Bölüm III (Final)',
      partLabelEn: 'Part III (Finale)',
      titleTr: 'Kulübeye Dönüş ve Eski Pirinç Pusula',
      titleEn: 'Return to Cabin & Old Brass Compass',
      waitTimeTr: '10. oyma postalandıktan 2 oyun günü (48 saat) sonra postaneden davet mektubunu al ve oku',
      locationTr: 'Francis Sinclair\'in kulübesi (Strawberry kuzeybatısı).',
      whatToDoTr:
        'Davet mektubunu okuyup kulübeye dön ve gizemli final ara sahnesini izle. Ara sahneden sonra kulübeye TEKRAR GİRİP masanın üzerindeki Eski Pirinç Pusulayı al!',
      missableNoteTr:
        'KRİTİK EŞYA! Final ara sahnesi bitince kulübeden hemen uzaklaşma; tekrar içeri girip masadan "Old Brass Compass" (Eski Pirinç Pusula) eşyasını al! Raven Claw Talisman (Kuzgun Pençesi Tılsımı) için zorunludur.',
      rewardTr: 'Eski Pirinç Pusula (Old Brass Compass)',
    },
  ],

  'stranger-a-better-world-a-new-friend': [
    {
      id: 'sp-hunting-1',
      partLabelTr: 'Bölüm I (İstek 1)',
      partLabelEn: 'Part I (Request 1)',
      titleTr: 'İlan Panosu ve 1. Avcılık İsteği',
      titleEn: 'Poster & Hunting Request 1',
      waitTimeTr: 'Bölüm 2 başından itibaren açık (DİKKAT: "The Ties That Bind Us" aktifken posterler kaybolabilir!)',
      locationTr: 'Valentine, Rhodes, Saint Denis, Van Horn veya Armadillo tren istasyonu duvarındaki "Wildlife Art Exhibition" posteri.',
      whatToDoTr:
        'Posteri oku; Kusursuz (3★) Tavşan leşi ve Kusursuz Sincap leşini toplayıp herhangi bir postaneden Bayan Hobbs\'a gönder.',
      missableNoteTr:
        'BUG UYARISI: Bir sonraki listenin leşlerini önceden çantanda bekletme; çürüyebilir veya liste sayacı buglanabilir. Küçük hayvanları (kuş/sincap/fare) çantan çürütmez, büyük leşi (tavşan/keseli sıçan/kunduz) EN SON avla!',
      rewardTr: '$50 Nakit (24 saat sonra postayla)',
    },
    {
      id: 'sp-hunting-2',
      partLabelTr: 'Bölüm II (İstek 2)',
      partLabelEn: 'Part II (Request 2)',
      titleTr: '2. Avcılık İsteği',
      titleEn: 'Hunting Request 2',
      waitTimeTr: '1. istek postalandıktan 24 oyun saati (1 oyun günü) sonra postaneden mektubu al',
      locationTr: 'Herhangi bir Postane -> Avcılık (Kardinal, Fare, Ağaçkakan).',
      whatToDoTr:
        'Kusursuz (3★) Kardinal, Kusursuz Fare ve Kusursuz Ağaçkakan leşlerini (Small Game Arrow ile) toplayıp postala.',
      rewardTr: '$75 Nakit',
    },
    {
      id: 'sp-hunting-3',
      partLabelTr: 'Bölüm III (İstek 3)',
      partLabelEn: 'Part III (Request 3)',
      titleTr: '3. Avcılık İsteği',
      titleEn: 'Hunting Request 3',
      waitTimeTr: '2. istek postalandıktan 24 oyun saati sonra postaneden yeni mektubu al',
      locationTr: 'Herhangi bir Postane -> Avcılık (Çipmunk, Keseli Sıçan, Sarıasma, Kızılgerdan).',
      whatToDoTr:
        'Kusursuz (3★) Çipmunk, Keseli Sıçan (Opossum — en son avla!), Sarıasma (Oriole) ve Kızılgerdan (Robin) leşlerini toplayıp postala.',
      rewardTr: '$100 Nakit',
    },
    {
      id: 'sp-hunting-4',
      partLabelTr: 'Bölüm IV (İstek 4)',
      partLabelEn: 'Part IV (Request 4)',
      titleTr: '4. Avcılık İsteği',
      titleEn: 'Hunting Request 4',
      waitTimeTr: '3. istek postalandıktan 24 oyun saati sonra postaneden yeni mektubu al',
      locationTr: 'Herhangi bir Postane -> Avcılık (Ötücü Kuş, Serçe, Kurbağa, Kokarca, Kurbağa/Bullfrog).',
      whatToDoTr:
        'Kusursuz (3★) Ötücü Kuş (Songbird), Serçe (Sparrow), Kara Kurbağası (Toad), Çizgili Kokarca (Skunk — en son avla!) ve Boğa Kurbağası (Bullfrog) leşlerini toplayıp postala.',
      missableNoteTr:
        '4. istek bittikten sonra Bayan Hobbs tatile çıkar ve 5. liste Arthur ile açılmaz; Bölüm 2–6 arasında "Letter from Ms. Hobbs" belgesini postaneden alıp okumayı unutma!',
      rewardTr: '$125 Nakit',
    },
    {
      id: 'sp-hunting-5',
      partLabelTr: 'Bölüm V (İstek 5)',
      partLabelEn: 'Part V (Request 5)',
      titleTr: '5. Avcılık İsteği (Epilogue)',
      titleEn: 'Hunting Request 5 (Epilogue)',
      waitTimeTr: 'HİKAYE KİLİDİ: Epilogue 1–2\'ye geçince postaneden 5. liste mektubu gelir',
      locationTr: 'Herhangi bir Postane -> Avcılık (Sedir Kuşu, Yarasa, Mavi Alakarga, Karga, Kunduz).',
      whatToDoTr:
        'Kusursuz (3★) Sedir Kuşu (Cedar Waxwing), Yarasa (Bat — Elysian Pool mağarası), Mavi Alakarga (Blue Jay), Karga (Crow) ve Kunduz (Beaver — en son avla!) leşlerini toplayıp postala.',
      rewardTr: '$150 Nakit + Bayan Hobbs Davet Mektubu (24 saat sonra)',
    },
    {
      id: 'sp-hunting-6',
      partLabelTr: 'Final ("It\'s Art")',
      partLabelEn: 'Finale ("It\'s Art")',
      titleTr: 'Bayan Hobbs Ziyareti ve Sincap Heykeli Saklambacı',
      titleEn: 'Ms. Hobbs Cabin & Squirrel Statue',
      waitTimeTr: '5. istek postalandıktan 24 oyun saati sonra postaneden davet mektubunu al ve oku',
      locationTr: 'Strawberry kuzeyindeki Bayan Hobbs\'un kulübesi -> Beecher\'s Hope şöminesi -> 6 gizli konum (sonuncusu Mount Shann!).',
      whatToDoTr:
        'Kulübeden Sincap Heykelini (John Marston kılıklı!) alıp Beecher\'s Hope şöminesine koy. Her 24 saatte bir Abigail heykeli yeni bir yere saklar (sandık, baca, ahır, Mount Shann zirvesi); hepsini bularak "It\'s Art" başarımını ve görevi tamamla.',
      rewardTr: 'Sincap Heykeli + "It\'s Art" Kupası + Resmi %100 şartı',
    },
  ],

  'stranger-all-that-glitters': [
    {
      id: 'sp-glitters-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Kaşif Máximo ve İlk Hazine Haritası',
      titleEn: 'Explorer Máximo & Map 1',
      waitTimeTr: 'Bölüm 2 başından itibaren açık (Tek karşılaşma)',
      locationTr: 'Flatneck Station batısındaki kayalık tepe (Dakota Nehri doğusu).',
      whatToDoTr:
        'Uçurum kenarında dürbünle bakan hazine avcısı Máximo ile konuş. Jack Hall Gang 1. Hazine Haritasını $10\'a satın al (veya onu soyarak bedava al).',
      missableNoteTr:
        'Eğer haritayı Máximo\'dan almazsan/kaçırırsan ileride Kaçakçı\'dan (Fence) satın alabilirsin ama Yabancı Görevi kaydı için Máximo ile konuşmak şarttır.',
      rewardTr: 'Jack Hall Gang Hazine Haritası 1',
    },
    {
      id: 'sp-glitters-2',
      partLabelTr: 'Devam (Hazine Zinciri)',
      partLabelEn: 'Follow-up (Treasure Chain)',
      titleTr: 'Jack Hall Gang 3 Hazine Haritasını Tamamla',
      titleEn: 'Complete Jack Hall Gang Treasure Chain',
      waitTimeTr: 'Bekleme yok — 3 harita art arda hemen yapılabilir',
      locationTr: 'Caliban\'s Seat -> Cotorra Springs gayzerleri -> O\'Creagh\'s Run göl adası.',
      whatToDoTr:
        '1. harita ile Caliban\'s Seat uçurumundan 2. haritayı, Cotorra Springs taş yığınından 3. haritayı, O\'Creagh\'s Run ortasındaki adadan 2 Altın Külçeyi al.',
      rewardTr: '2 Altın Külçe ($1,000) + Explorer Mücadelesi ilerlemesi',
    },
  ],

  'stranger-hes-british-of-course': [
    {
      id: 'sp-british-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Margaret ve Devrilmiş Sirk Karavanı',
      titleEn: 'Margaret & Wrecked Caravan',
      waitTimeTr: 'Bölüm 3 "The New South" görevi sonrası açılır',
      locationTr: 'Lemoyne — Emerald Ranch güneyi / Bluewater Marsh batısı yol kenarı.',
      whatToDoTr:
        'Sirk yöneticisi Margaret ile konuş ve kaçan 3 "egzotik" hayvanını (zebra, kaplan, aslan) geri getirmeyi kabul et.',
    },
    {
      id: 'sp-british-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Kaçak "Zebra" (Boyalı Katır)',
      titleEn: 'The "Zebra" (Painted Mule)',
      waitTimeTr: 'Bekleme yok — Bölüm I biter bitmez haritada açılır (gerekirse 24 saat uyu)',
      locationTr: 'Emerald Ranch batısı (Heartlands çayırları).',
      whatToDoTr:
        'Zebra desenine boyanmış katırı bul, sakinleştirip kementle veya binerek Margaret\'ın karavanına geri götür.',
    },
    {
      id: 'sp-british-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Kaçak "Kaplan" (Puma)',
      titleEn: 'The "Tiger" (Cougar)',
      waitTimeTr: 'Bekleme yok — hemen Rhodes güneydoğusunda açılır',
      locationTr: 'Rhodes yakını / Caliga Hall civarı (yardımcı Sally Nash).',
      whatToDoTr:
        'Sally Nash ile konuş; Eagle Eye ile izleri takip edip kaplan desenine boyanmış pumayı bir köpek leşiyle kafese çek ve kapağı kapat (veya bayılt/taşı).',
    },
    {
      id: 'sp-british-4',
      partLabelTr: 'Bölüm IV',
      partLabelEn: 'Part IV',
      titleTr: 'Gerçek Aslan (Emerald Ranch)',
      titleEn: 'The Real Lion (Emerald Ranch)',
      waitTimeTr: 'Bekleme yok — Bölüm III bitince Emerald Ranch\'te hemen açılır',
      locationTr: 'Emerald Ranch ahırı ve çevresi.',
      whatToDoTr:
        'Ahırdaki kanlı izleri incele; bu sefer karşına GERÇEK bir Afrika aslanı çıkacak! Dead Eye ile ahırın içinde aslanı vur.',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR! Aslanı öldürdükten sonra cesedinden "Lion\'s Paw" (Aslan Pençesi) eşyasını MUTLAKA YAĞMALA! Almadan ayrılırsan Lion\'s Paw Trinket (77 Ekipman) kalıcı olarak kaçırılır!',
      rewardTr: "Lion's Paw (Aslan Pençesi — Trinket malzemesi!)",
    },
    {
      id: 'sp-british-5',
      partLabelTr: 'Bölüm V (Final)',
      partLabelEn: 'Part V (Finale)',
      titleTr: 'Margaret\'a Dönüş ve Zümrüt Ödülü',
      titleEn: 'Return to Margaret & Emerald',
      waitTimeTr: 'Bekleme yok — hemen karavana dön',
      locationTr: 'Margaret\'ın karavanı (Lemoyne).',
      whatToDoTr:
        'Margaret\'a aslanın gerçek olduğunu ve öldüğünü haber verip eşsiz Zümrüt ödülünü teslim al.',
      rewardTr: 'Eşsiz Zümrüt ($50–$250 arası Kaçakçı\'da satılabilir veya koleksiyon olarak saklanabilir)',
    },
  ],

  'stranger-no-good-deed': [
    {
      id: 'sp-nogooddeed-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Dr. Alphonse Renaud ile Tanışma',
      titleEn: 'Meeting Dr. Alphonse Renaud',
      waitTimeTr: 'Bölüm 3 "American Distillation" görevi tamamlandıktan sonra açılır',
      locationTr: 'Rhodes kasabası (tıp arabası çalınmış doktor).',
      whatToDoTr:
        'İlaç vagonu çalınan Dr. Alphonse Renaud ile konuşup vagonu geri getirmeyi kabul et.',
    },
    {
      id: 'sp-nogooddeed-2',
      partLabelTr: 'Bölüm II (Final)',
      partLabelEn: 'Part II (Finale)',
      titleTr: 'İlaç Vagonunu Geri Alma',
      titleEn: 'Recovering the Medicine Wagon',
      waitTimeTr: 'Bekleme yok — hemen devam eder',
      locationTr: 'Rhodes çevresi / Lemoyne Raiders kampı.',
      whatToDoTr:
        'Vagonu çalan Lemoyne Raiders üyelerini temizle (veya gizlice kaçır) ve ilaç vagonunu hasarsız biçimde Dr. Renaud\'ya teslim et.',
      rewardTr: 'Özel Sağlık Kürü Broşürü (Special Health Cure Pamphlet) + Onur',
    },
  ],

  'stranger-the-iniquities-of-history': [
    {
      id: 'sp-iniquities-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Jeremiah Compson ile Tanışma',
      titleEn: 'Meeting Jeremiah Compson',
      waitTimeTr: 'Bölüm 3 "An Honest Mistake" görevi tamamlandıktan sonra açılır',
      locationTr: 'Rhodes tren istasyonu bankı.',
      whatToDoTr:
        'Bankta oturan yaşlı Jeremiah Compson ile konuş ve haczedilen evindeki 3 kişisel eşyasını geri almayı kabul et.',
    },
    {
      id: 'sp-iniquities-2',
      partLabelTr: 'Bölüm II (Final)',
      partLabelEn: 'Part II (Finale)',
      titleTr: 'Compson\'s Stead ve Karanlık Gerçek',
      titleEn: 'Compson\'s Stead & The Ledger',
      waitTimeTr: 'Bekleme yok — hemen haritada işaretlenen eve git',
      locationTr: 'Compson\'s Stead (Rhodes batısı) -> Jeremiah\'ın kamp ateşi.',
      whatToDoTr:
        'Evdeki izinsiz girişçileri geçip Cep Saatini (şömine), Tabancayı ve bodrumdaki Gizli Defteri (köle avcısı kayıtları!) bul. Jeremiah\'ın kampına dönüp defteri ateşe at; sonunda onu öldürsen bile Onur KAYA GİBİ ARTAR (+Onur).',
      rewardTr: 'Yüksek Onur + Compson\'ın eşyaları',
    },
  ],

  'stranger-a-fisher-of-fish': [
    {
      id: 'sp-fisher-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Jeremy Gill ile Tanışma ve Harita',
      titleEn: 'Meeting Jeremy Gill & Map',
      waitTimeTr: 'Bölüm 2 "A Fisher of Men" (Jack ile balık) görevi sonrası açılır',
      locationTr: 'Gill Landing (Flatneck Station güneydoğusu, Flat Iron Lake iskelesi).',
      whatToDoTr:
        'Ünlü balıkçı Jeremy Gill ile konuşup 13 Efsanevi Balık haritasını al. Ardından Lagras Yem Dükkanından 3 Özel Yemi (Special Lake/River/Swamp Lure) satın al.',
      missableNoteTr:
        'KAÇIRILABİLİR ŞAPKA! Jeremy Gill ile konuşmadan ÖNCE yakınına uyarı ateşi veya çarpma yaparak onu korkut; yere düşen parlayan "Fisherman\'s Hat" şapkasını takıp gardıroba kalıcı kaydet! (Son şans Part III finalidir.)',
      rewardTr: 'Efsanevi Balık Haritası (Legendary Fish Map)',
    },
    {
      id: 'sp-fisher-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: '13 Efsanevi Balığı Yakala ve Postala',
      titleEn: 'Catch & Mail All 13 Legendary Fish',
      waitTimeTr: 'Postalama arası bekleme yok (10 balık Arthur ile; son 3 New Austin balığı Epilogue\'da)',
      locationTr: 'Tüm harita + New Austin (Lake Don Julio, San Luis River, Stillwater Creek) -> Postane.',
      whatToDoTr:
        '13 Efsanevi Balığı yakalayıp herhangi bir postaneden Jeremy Gill\'e postala. 1. balıkta Özel Göl Yemi, 10. balıkta $45 + Özel Çarklı Olta/Spinner ödülleri 24 saat sonra postayla gelir.',
      rewardTr: '10. balık: Special Spinner (her balığı yakalar!) + Nakit',
    },
    {
      id: 'sp-fisher-3',
      partLabelTr: 'Bölüm III (Final)',
      partLabelEn: 'Part III (Finale)',
      titleTr: 'Rio Bravo ve Efsanevi Kanal Yayın Balığı',
      titleEn: 'Rio Bravo & Legendary Channel Catfish',
      waitTimeTr: '13. balık postalandıktan 24–48 oyun saati sonra (Epilogue\'da) postaneden Jeremy Gill davet mektubunu al',
      locationTr: 'Gill Landing -> Rio Bravo (New Austin güney kıyısı).',
      whatToDoTr:
        'Postaneden daveti okuyup Gill Landing\'e git, Jeremy ile Rio Bravo\'ya yolculuk yap. Final sahnesinde dev yayın balığı Jeremy\'yi suya çeker; suya çekilen olta ve balık Compendium\'a "Legendary Channel Catfish" olarak işlenir (yakalanamaz).',
      missableNoteTr:
        'SON ŞANS! Eğer Bölüm I\'de almadıysan, Jeremy suya çekilince kıyıda kalan "Fisherman\'s Hat" şapkasını HEMEN YERDEN AL! Ayrıca yerdeki "Special Spinner"ı al.',
      rewardTr: 'Legendary Channel Catfish Compendium kaydı + Fisherman\'s Hat son şans',
    },
  ],

  'stranger-oh-brother': [
    {
      id: 'sp-ohbrother-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Şişe Vurma Gösterisi',
      titleEn: 'Shooting Bottles off Their Heads',
      waitTimeTr: 'Bölüm 4 başından itibaren açık (Gündüz saatleri)',
      locationTr: 'Valentine ana cadde, bakkal önü (Helen, Proetus ve Acrisius).',
      whatToDoTr:
        'Helen\'i etkilemeye çalışan ikizlerin başındaki şişeleri Dead Eye kullanarak kafalarına değmeden vur.',
      missableNoteTr:
        'Şişe yerine ikizlerden birini vurursan görev başarısız olur / yeniden dene; tabanca ile Dead Eye kullanmak en güvenlisidir.',
    },
    {
      id: 'sp-ohbrother-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Dayanıklılık Testi (Yumruk ve Tekme)',
      titleEn: 'Endurance Test (Punch & Kick)',
      waitTimeTr: 'Bölüm I sonrası 1–2 oyun günü (24–48 saat) bekle ve Valentine\'dan uzaklaşıp dön',
      locationTr: 'Valentine arka bahçesi (otel / ana cadde arkası).',
      whatToDoTr:
        'İkizler dayanıklılıklarını kanıtlamak için senden yumruk/tekme atmanı ister; yönlendirmelere uyup ikisine de vur (silah çekme!).',
    },
    {
      id: 'sp-ohbrother-3',
      partLabelTr: 'Bölüm III (Final)',
      partLabelEn: 'Part III (Finale)',
      titleTr: 'Cumberland Falls Şelale Varilleri',
      titleEn: 'Cumberland Falls Barrels',
      waitTimeTr: 'Bölüm II sonrası 1–2 oyun günü (24–48 saat) bekle',
      locationTr: 'Cumberland Falls (Valentine güneybatısı şelale tepesi).',
      whatToDoTr:
        'Varillerin içinde şelaleden atlayan ikizleri aşağıda nehir kıyısına inerek sudan kurtar ve Helen ile olan hikayeyi tamamla.',
      rewardTr: 'Onur + İkizlerle komik final',
    },
  ],

  'stranger-the-ties-that-bind-us': [
    {
      id: 'sp-ties-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: '5 Aranıyor Posterini İndir',
      titleEn: 'Remove 5 Wanted Posters',
      waitTimeTr: 'Bölüm 3/4 ("The Joys of Civilization" sonrası garanti; bazı sürümlerde Ch 3) — Rhodes güneyi',
      locationTr: 'Rhodes güneyi tren rayları yakını -> Rhodes kasabası (istasyon, silahçı/cenazeci, şerif önü, ana cadde direği + rakip ödül avcısı).',
      whatToDoTr:
        'Kaçak mahkumlar Sampson Black ve Wendell White ile konuşup Rhodes\'taki 5 aranıyor posterini topla (5. posteri elinde tutan ödül avcısından al).',
      missableNoteTr:
        'DİKKAT 1: Mahkumları Şerife teslim edersen görev zinciri Bölüm I\'de KALICI BİTER ve Bölüm II–V kaçırılır! DİKKAT 2: Bu görev açıkken tren istasyonlarındaki Avcılık İstekleri posteri buglanıp kaybolabilir — hemen bitir!',
    },
    {
      id: 'sp-ties-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Posterleri Kamp Ateşinde Yak',
      titleEn: 'Burn Posters in the Campfire',
      waitTimeTr: 'Bekleme yok — 5 posteri toplar toplamaz kamplarına dön',
      locationTr: 'Rhodes güneyi mahkumların ilk kampı.',
      whatToDoTr:
        'Toplanan 5 posteri kamp ateşine atıp yak; yüksek Onur kazanır ve hikayeyi devam ettirirsin.',
      rewardTr: 'Onur',
    },
    {
      id: 'sp-ties-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Hasta Mahkumları Bul (Dewberry Creek)',
      titleEn: 'Sick Convicts at Dewberry Creek',
      waitTimeTr: 'Bölüm II sonrası en az 24 oyun saati (1 tam oyun günü) bekle',
      locationTr: 'Dewberry Creek (Rhodes kuzeyi / Emerald Ranch güneybatısı ormanlık kamp).',
      whatToDoTr:
        'Zehirli ot yiyip hastalanan Bay Black ve Bay White\'ı yeni kamplarında bul.',
    },
    {
      id: 'sp-ties-4',
      partLabelTr: 'Bölüm IV',
      partLabelEn: 'Part IV',
      titleTr: 'Sağlık Kürü (Medicine) Ver',
      titleEn: 'Give Health Cure',
      waitTimeTr: 'Bekleme yok — çantanda Sağlık Kürü varsa hemen ver',
      locationTr: 'Dewberry Creek kampı.',
      whatToDoTr:
        'Hasta mahkumlara bir adet Sağlık Kürü (Health Cure) verip iyileşmelerini sağla.',
      rewardTr: 'Onur + Altın Külçe Parçası (Gold Nugget)',
    },
    {
      id: 'sp-ties-5',
      partLabelTr: 'Bölüm V (Final)',
      partLabelEn: 'Part V (Finale)',
      titleTr: 'Big Valley Ağaç Evi (Stilt Shack)',
      titleEn: 'Stilt Shack in Big Valley',
      waitTimeTr: 'Bölüm IV sonrası en az 24 oyun saati (1 tam oyun günü) bekle',
      locationTr: 'Big Valley kuzeyi — Stilt Shack (Hanging Dog Ranch batısındaki direkli ev).',
      whatToDoTr:
        'Yeni hayat kuran Bay Black ve Bay White\'ı ağaç evlerinde ziyaret edip son diyaloglarını dinleyerek seriyi tamamla.',
      rewardTr: 'Onur + Seri tamamlama',
    },
  ],

  'stranger-the-artists-way': [
    {
      id: 'sp-artist-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Doyle\'s Tavern ve Konyak',
      titleEn: 'Doyle\'s Tavern & Brandy',
      waitTimeTr: 'Bölüm 4 "The Joys of Civilization" görevi sonrası açılır',
      locationTr: 'Saint Denis kuzeyi — Doyle\'s Tavern barı.',
      whatToDoTr:
        'Eksantrik Fransız ressam Charles Châtenay\'ye bir konyak ısmarla; sana kaba bir çizim ("Whole Ass" eskizi) verip ayrılır.',
      rewardTr: 'Charles\'ın Çizimi (Eşsiz eşya)',
    },
    {
      id: 'sp-artist-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Ara Sokaktaki Öfkeli Koca',
      titleEn: 'Angry Husband in the Alley',
      waitTimeTr: 'Bölüm I sonrası 24–48 oyun saati (1–2 gün) bekle; Saint Denis\'ten çıkıp geri dön',
      locationTr: 'Saint Denis — Doyle\'s Tavern güneydoğusundaki ara sokak.',
      whatToDoTr:
        'Karısıyla yakalandığı için silah çeken öfkeli kocaya müdahale edip Charles\'ı kurtar; Charles seni sergisine davet eder.',
    },
    {
      id: 'sp-artist-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Galerie Laurent Sergi Kavgası',
      titleEn: 'Galerie Laurent Exhibition Brawl',
      waitTimeTr: 'Bölüm II sonrası 24–48 oyun saati (1–2 gün) bekle',
      locationTr: 'Saint Denis merkezi — Galerie Laurent sanat galerisi.',
      whatToDoTr:
        'Üst kattaki skandal portreleri incele (eğer Albert Mason serisini yaptıysan onun fotoğraflarını da duvarda görürsün!). Çıkan büyük kavgada silahsız yumruklarla Charles\'ı koru.',
    },
    {
      id: 'sp-artist-4',
      partLabelTr: 'Bölüm IV (Final)',
      partLabelEn: 'Part IV (Finale)',
      titleTr: 'Limandan Kaçış ve Tahiti Mektubu',
      titleEn: 'Dock Escape & Letter from Tahiti',
      waitTimeTr: 'Bölüm III sonrası 48 oyun saati (2 tam oyun günü) bekle; bitiminden 24–48 saat sonra postayla mektup gelir',
      locationTr: 'Saint Denis silahçı yakını kemer -> Saint Denis Limanı rıhtımı.',
      whatToDoTr:
        'Kılık değiştirmiş Charles\'ı tramvayların arkasına saklanarak öfkeli kalabalıktan geçirip limana götür, rıhtımdaki kavgayı kazan ve gemiye bindir. 1–2 gün sonra postaneden Tahiti mektubunu al.',
      missableNoteTr:
        'Charles\'ın verdiği çizimi hemen satma — mektup gelip Charles ünlü olduktan sonra çizimin Kaçakçı\'daki (Fence) değeri artar!',
      rewardTr: 'Tahiti Mektubu + Değerlenen Charles Çizimi',
    },
  ],

  'stranger-a-bright-bouncing-boy': [
    {
      id: 'sp-dragic-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Saint Denis Göleti ve Uzaktan Kumandalı Tekne',
      titleEn: 'Saint Denis Pond & RC Boat',
      waitTimeTr: 'Bölüm 4 başından itibaren GÜNDÜZ saatlerinde açık',
      locationTr: 'Saint Denis güneybatısındaki park göleti (Marko Dragic).',
      whatToDoTr:
        'Mucit Marko Dragic\'in uzaktan kumandalı oyuncak savaş teknesini kullanarak göletteki minyatür gemileri ve mayınları torpidoyla batır.',
    },
    {
      id: 'sp-dragic-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Doverhill Laboratuvarı ve Fırtına Deneyi',
      titleEn: 'Doverhill Lab & Thunderstorm',
      waitTimeTr: 'Bölüm I sonrası en az 24 saat bekle + SADECE GECE (22:00–05:00) ve FIRTINALI HAVA şart!',
      locationTr: 'Doverhill (Haritanın en kuzeydoğusu — Roanoke Ridge kuzeyi).',
      whatToDoTr:
        'Fırtına çıkmadıysa yakınlarda kamp kurup geceye uyu. Dedektörle 3 yıldırım noktasını bulup paratonerleri yerleştir, kuleye çıkıp şalterleri indirerek robota can ver.',
    },
    {
      id: 'sp-dragic-3',
      partLabelTr: 'Bölüm III (Gizli Final)',
      partLabelEn: 'Part III (Hidden Finale)',
      titleTr: 'Laboratuvara Dönüş, Elektrikli Fener ve Robot',
      titleEn: 'Return to Lab, Electric Lantern & Robot',
      waitTimeTr: 'Bölüm II sonrası en az 48 oyun saati (2 tam oyun günü) bekle (HARİTADA İKON ÇIKMAYABİLİR — kapıdan kendin gir!)',
      locationTr: 'Doverhill laboratuvarı -> (Bonus) Colter batısı karlı dağ zirvesi.',
      whatToDoTr:
        '48 saat sonra laboratuvara dön; Dragic\'i yerde ölü bulacaksın. Yanından Elektrikli Feneri (Electric Lantern) al. Feneri açtığında ışığı kırmızıya dönen yönü takip edersen karlı dağda "Papa" diyen robotu bulursun!',
      missableNoteTr:
        'KAÇIRILABİLİR BELGELER & EKİPMAN! Laboratuvar masalarından "Inventor\'s Note" ve "Inventor\'s Plan" belgelerini MUTLAKA AL ve yerdeki "Electric Lantern"ı (77 Ekipman Compendium!) kesinlikle unutma!',
      rewardTr: 'Elektrikli Fener (Electric Lantern) + 2 Kaçırılabilir Belge',
    },
  ],

  'stranger-the-mercies-of-knowledge': [
    {
      id: 'sp-mercies-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Profesör Andrew Bell III ve "Aşk Makinesi"',
      titleEn: 'Prof. Andrew Bell III & Moonshine Request',
      waitTimeTr: 'SADECE ARTHUR (Bölüm 4–6) — Bölüm 4 başından itibaren açık',
      locationTr: 'Saint Denis kuzeydoğu caddesi (Prof. Andrew Bell III).',
      whatToDoTr:
        'İcadını çalıştırmak için 100 galon kaçak içki (moonshine) isteyen Profesör Bell ile konuş.',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR SERİ! Tüm 7 bölüm Bölüm 6 ("Our Best Selves") bitmeden Arthur ile tamamlanmalıdır; Epilogue\'da tamamen kaybolur!',
    },
    {
      id: 'sp-mercies-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Rhodes İstasyonunda Alden\'den İpucu',
      titleEn: 'Tip from Alden at Rhodes Station',
      waitTimeTr: 'Bekleme yok — hemen Rhodes tren istasyonuna git',
      locationTr: 'Rhodes tren istasyonu gişesi (Alden).',
      whatToDoTr:
        'İstasyon memuru Alden ile konuşup kaçak içki vagonunun güzergah bilgisini al.',
    },
    {
      id: 'sp-mercies-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Kaçak İçki Vagonunu Çal',
      titleEn: 'Steal the Moonshine Wagon',
      waitTimeTr: 'Bekleme yok — hemen Bluewater Marsh güzergahına git',
      locationTr: 'Bluewater Marsh -> Saint Denis.',
      whatToDoTr:
        'Bluewater Marsh\'tan gelen kaçak içki vagonunu durdur, korumaları etkisiz hale getir ve vagonu Profesör Bell\'e teslim et.',
    },
    {
      id: 'sp-mercies-4',
      partLabelTr: 'Bölüm IV',
      partLabelEn: 'Part IV',
      titleTr: 'Polis Şefi Lambert\'ten İdam İzni',
      titleEn: 'Execution Permit from Chief Lambert',
      waitTimeTr: 'Bekleme yok — hemen Saint Denis Polis Merkezine git',
      locationTr: 'Saint Denis Polis Merkezi (Şef Lambert).',
      whatToDoTr:
        'İcadın aslında bir elektrikli sandalye olduğunu öğren. Polis Şefi Lambert\'ten $100 karşılığında resmi izin belgesini al (pazarlıkla fiyatı düşürebilirsin).',
    },
    {
      id: 'sp-mercies-5',
      partLabelTr: 'Bölüm V',
      partLabelEn: 'Part V',
      titleTr: 'Denek Aranıyor Posteri',
      titleEn: 'Test Subject Wanted Poster',
      waitTimeTr: 'Bekleme yok — hemen Profesör Bell\'e dön',
      locationTr: 'Saint Denis (Profesör Bell\'in atölyesi).',
      whatToDoTr:
        'İzni teslim et; Profesör senden kanun kaçağı Wilson J. McDaniels\'ı canlı yakalamanı ister ve aranıyor posterini verir.',
    },
    {
      id: 'sp-mercies-6',
      partLabelTr: 'Bölüm VI',
      partLabelEn: 'Part VI',
      titleTr: 'Wilson J. McDaniels\'ı Canlı Yakala',
      titleEn: 'Capture Wilson J. McDaniels Alive',
      waitTimeTr: 'Bekleme yok — hemen Moonstone Pond\'a git',
      locationTr: 'Moonstone Pond (Grizzlies East, Ambarino) -> Saint Denis.',
      whatToDoTr:
        'Kampındaki haydutları temizle, Wilson J. McDaniels\'ı öldürmeden kementle bağla ve Saint Denis\'teki Profesör Bell\'e teslim et.',
    },
    {
      id: 'sp-mercies-7',
      partLabelTr: 'Bölüm VII (Final)',
      partLabelEn: 'Part VII (Finale)',
      titleTr: 'Halka Açık Elektrikli Sandalye Deneyi',
      titleEn: 'Public Electric Chair Demonstration',
      waitTimeTr: 'Bölüm VI sonrası 1–2 oyun günü (24–48 saat) bekle',
      locationTr: 'Saint Denis kuzeydoğu darağacı / meydan.',
      whatToDoTr:
        'Halka açık korkunç elektrikli sandalye deneyini izle; makine aşırı yüklenip kontrolden çıkar.',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR BELGE! Gösteri sonunda Profesör Andrew Bell III\'ün cesedinden/sahadan "Electric Chair Blueprint" (Elektrikli Sandalye Planı) belgesini MUTLAKA YAĞMALA!',
      rewardTr: 'Electric Chair Blueprint (Kaçırılabilir Belge)',
    },
  ],

  'stranger-idealism-and-pragmatism-for-beginners': [
    {
      id: 'sp-mayor-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Profesör Shiftacre\'ı Korkut',
      titleEn: 'Intimidate Professor Shiftacre',
      waitTimeTr: 'Bölüm 4 "The Gilded Cage" sonrası birkaç oyun günü bekle -> Postaneden Belediye Başkanı Mektubunu al & Çantadan OKU -> SADECE GECE (22:00–05:00)',
      locationTr: 'Saint Denis — Belediye Başkanı Henri Lemieux\'nün konağı -> Sanat Galerisi ara sokağı.',
      whatToDoTr:
        'Gece konağa gidip Başkan Lemieux ile konuş. Galeriden çıkan Prof. Shiftacre\'ı ara sokağa kadar takip edip korkut ve tabloların sahte olduğu iddiasından vazgeçir; ardından yardımcı Jean-Marc\'a rapor ver.',
    },
    {
      id: 'sp-mayor-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Hector Fellowes ve Kırmızı Posta Arabası',
      titleEn: 'Hector Fellowes Stagecoach',
      waitTimeTr: 'Bölüm I sonrası birkaç oyun günü (2–3 gün) bekle -> Postaneden 2. Mektubu al & OKU -> SADECE GECE (22:00–05:00)',
      locationTr: 'Belediye Başkanı Konağı -> Bayou Nwa yolu (kırmızı posta arabası).',
      whatToDoTr:
        'Gece konağa dön. Gazeteci Hector Fellowes\'un Bayou Nwa\'dan geçen kırmızı posta arabasına bin, onu camdan sarkıtarak kütüphane bağışını kabul ettir.',
    },
    {
      id: 'sp-mayor-3',
      partLabelTr: 'Bölüm III (Final)',
      partLabelEn: 'Part III (Finale)',
      titleTr: 'Jean-Marc Kararı',
      titleEn: 'Jean-Marc\'s Fate',
      waitTimeTr: 'Bölüm II sonrası birkaç oyun günü (2–3 gün) bekle -> Postaneden 3. Mektubu al & OKU -> SADECE GECE (22:00–05:00)',
      locationTr: 'Saint Denis — Belediye Başkanı Konağı -> Bataklık kıyısı.',
      whatToDoTr:
        'Başkan, yolsuzluklarını ifşa edecek yardımcısı Jean-Marc\'ı öldürmeni ister. İki kalıcı seçim: Jean-Marc\'ı öldürürsen Onur düşer ama Saint Denis\'teki TÜM dükkanlarda kalıcı %10 indirim kazanırsın; bağışlarsan yüksek Onur kazanırsın ve Epilogue\'da Başkan görevden alınır.',
      missableNoteTr:
        'KALICI SEÇİM: %10 kalıcı Saint Denis dükkan indirimi (öldür) vs. Yüksek Onur & Epilogue hikaye sonucu (bağışla). İki seçim de True %100\'ü bozmaz.',
      rewardTr: 'Öldürürsen: Saint Denis %10 Kalıcı İndirim | Bağışlarsan: Yüksek Onur',
    },
  ],

  'stranger-duchesses-and-other-animals': [
    {
      id: 'sp-exotics-1',
      partLabelTr: 'Bölüm I (Giriş + Liste 1)',
      partLabelEn: 'Part I (Intro + List 1)',
      titleTr: 'Algernon Wasp ve 1. Egzotik Listesi',
      titleEn: 'Algernon Wasp & Exotic List 1',
      waitTimeTr: 'Bölüm 4 "The Gilded Cage" görevi sonrası açılır (Listeler arası bekleme yok; kuş/orkide yeniden doğma süresi 2–3 oyun günü)',
      locationTr: 'Saint Denis kuzeyindeki cam sera (Algernon Wasp).',
      whatToDoTr:
        '5 Küçük Ak Balıkçıl Tüyü (Little Egret), 5 Kırmızımsı Ak Balıkçıl Tüyü (Reddish Egret), 5 Kar Ak Balıkçıl Tüyü (Snowy Egret) ve 15 Gecenin Hanımı Orkidesi (Lady of the Night Orchid) teslim et.',
      missableNoteTr:
        'ALTIN İPUCU: Görev aktifken istenen kuşların doğma oranı oyun tarafından düşürülür! Tüm balıkçıl/kaşıkçı tüylerini mümkünse Bölüm 2–3\'te önceden topla (orkideler son 1 tane kalana kadar önceden toplanabilir).',
      rewardTr: '$100 Nakit',
    },
    {
      id: 'sp-exotics-2',
      partLabelTr: 'Bölüm II (Liste 2)',
      partLabelEn: 'Part II (List 2)',
      titleTr: '2. Egzotik Listesi (Balıkçıl Tüyleri ve Orkideler)',
      titleEn: 'Exotic List 2 (Heron Plumes & Orchids)',
      waitTimeTr: 'Bekleme yok — 1. liste teslim edilince hemen başlar',
      locationTr: 'Bayou Nwa / Bluewater Marsh -> Algernon\'un Serası.',
      whatToDoTr:
        '20 Balıkçıl Tüyü (Heron Plumes), 7 Hanım Terliği Orkidesi (Lady Slipper Orchid) ve 10 Mokasen Çiçeği Orkidesi (Moccasin Flower Orchid) teslim et.',
      rewardTr: '$125 Nakit',
    },
    {
      id: 'sp-exotics-3',
      partLabelTr: 'Bölüm III (Liste 3)',
      partLabelEn: 'Part III (List 3)',
      titleTr: '3. Egzotik Listesi (Timsah Yumurtaları)',
      titleEn: 'Exotic List 3 (Gator Eggs & Orchids)',
      waitTimeTr: 'Bekleme yok — 2. liste teslim edilince hemen başlar',
      locationTr: 'Bayou Nwa kıyıları -> Algernon\'un Serası.',
      whatToDoTr:
        '25 Timsah Yumurtası (Gator Eggs), 3 Acuna Yıldızı Orkidesi, 7 Puro Orkidesi (Cigar Orchid) ve 5 Hayalet Orkidesi (Ghost Orchid) teslim et.',
      rewardTr: '$150 Nakit',
    },
    {
      id: 'sp-exotics-4',
      partLabelTr: 'Bölüm IV (Liste 4)',
      partLabelEn: 'Part IV (List 4)',
      titleTr: '4. Egzotik Listesi (Kaşıkçı Tüyleri)',
      titleEn: 'Exotic List 4 (Spoonbill Plumes)',
      waitTimeTr: 'Bekleme yok — 3. liste teslim edilince hemen başlar',
      locationTr: 'Bayou Nwa / Scarlett Meadows -> Algernon\'un Serası.',
      whatToDoTr:
        '30 Kaşıkçı Tüyü (Spoonbill Plumes), 5 Gece Kokulu Orkide (Night Scented), 10 Sıçan Kuyruğu Orkidesi (Rat Tail) ve 5 Örümcek Orkidesi (Spider Orchid) teslim et.',
      rewardTr: '$175 Nakit',
    },
    {
      id: 'sp-exotics-5',
      partLabelTr: 'Bölüm V (Liste 5)',
      partLabelEn: 'Part V (List 5)',
      titleTr: '5. Egzotik Listesi (Son Orkideler)',
      titleEn: 'Exotic List 5 (Final Orchids)',
      waitTimeTr: 'Bekleme yok — 4. liste teslim edilince hemen başlar',
      locationTr: 'Lemoyne, Ambarino, Roanoke Ridge -> Algernon\'un Serası.',
      whatToDoTr:
        '5 İstiridye Kabuğu Orkidesi (Clamshell), 5 Ejderha Ağzı Orkidesi (Dragon\'s Mouth), 5 Kraliçe Orkidesi (Queen\'s Orchid) ve 10 Serçe Yumurtası Orkidesi (Sparrow\'s Egg) topla.',
    },
    {
      id: 'sp-exotics-6',
      partLabelTr: 'Bölüm VI (Final)',
      partLabelEn: 'Part VI (Finale)',
      titleTr: 'Final Teslimi: Algernon\'s Revolver ve Egzotik Şapka',
      titleEn: 'Final Delivery: Revolver & Exotic Hat',
      waitTimeTr: 'Bekleme yok — 5. listeyi teslim ettiğin an tamamlanır',
      locationTr: 'Algernon Wasp\'in Serası (Saint Denis kuzeyi).',
      whatToDoTr:
        'Son orkideleri teslim edip ara sahneyi izle; benzersiz kabartmalı tabanca ve egzotik şapka anında envanterine eklenir.',
      rewardTr: "Algernon's Revolver (63 Silah!) + Exotic Hat + $200",
    },
  ],

  'stranger-the-widow-of-willards-rest': [
    {
      id: 'sp-widow-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Mezarlık, Tavşan Avı ve Kurtlar',
      titleEn: 'Grave, Rabbit Hunting & Wolves',
      waitTimeTr: 'Bölüm 6 başlangıcı ("A Fork in the Road" sonrası) — SADECE ARTHUR İLE BAŞLATIP BİTİR!',
      locationTr: 'Willard\'s Rest (Haritanın en kuzeydoğusu, Brandywine Drop yukarısı).',
      whatToDoTr:
        'Kocasının mezarında yas tutan Charlotte Balfour\'a tavşan izi sürmeyi ve yüzmeyi öğret; kulübeye dönerken saldıran kurt sürüsünü temizle.',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR! Eğer Arthur ile Bölüm I\'i başlatıp Bölüm II\'yi tamamlamadan Bölüm 6\'yı bitirirsen, Charlotte tek başına hayatta kalamaz ve Epilogue\'da ölü bulunur!',
    },
    {
      id: 'sp-widow-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Tüfek Atış Dersi ve Fare',
      titleEn: 'Rifle Practice & Rat',
      waitTimeTr: 'Bölüm I sonrası 1–3 oyun günü (24–72 saat) bekle',
      locationTr: 'Willard\'s Rest kulübesi.',
      whatToDoTr:
        'Charlotte\'a kocasının tüfeğiyle şişelere nişan almayı öğret ve kulübeye giren fareyi vurmasına yardım et. Bu bölüm bitince Charlotte kendi başına hayatta kalmayı öğrenmiş olur.',
    },
    {
      id: 'sp-widow-3',
      partLabelTr: 'Bölüm III (Arthur Finali)',
      partLabelEn: 'Part III (Arthur Finale)',
      titleTr: 'Akşam Yemeği ve Charlotte\'ın Mektubu',
      titleEn: 'Dinner & Letter from Charlotte',
      waitTimeTr: 'Bölüm II sonrası 2–3 oyun günü (48–72 saat) bekle — "Our Best Selves" ÖNCESİ ZORUNLU!',
      locationTr: 'Willard\'s Rest kulübesi.',
      whatToDoTr:
        'Charlotte\'ın hazırladığı akşam yemeğine katıl; Arthur öksürük kriziyle bayılır ve uyandığında Charlotte avlanmaya gitmiş olur. Evde sana bıraktığı her şeyi alabilirsin.',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR BELGE! Uyandığında masanın üzerindeki "Letter from Charlotte" mektubunu MUTLAKA AL! Bu bölüm yalnızca Arthur ile oynanabilir.',
      rewardTr: 'Letter from Charlotte (Kaçırılabilir Belge) + Evdeki $100+ para & eşyalar',
    },
    {
      id: 'sp-widow-4',
      partLabelTr: 'Bölüm IV (Epilogue Ziyareti)',
      partLabelEn: 'Part IV (Epilogue Visit)',
      titleTr: 'John Marston\'ın Ziyareti',
      titleEn: 'John Marston\'s Visit',
      waitTimeTr: 'Epilogue 1–2 (Arthur ilk 2–3 bölümü tamamladıysa)',
      locationTr: 'Willard\'s Rest kulübesi.',
      whatToDoTr:
        'John ile Charlotte\'ı ziyaret et; Arthur\'un anısını yad ederler ve Charlotte kulübeden istediğini alabileceğini söyler.',
      rewardTr: 'Özel Epilogue diyalogu + Kulübe eşyaları',
    },
  ],

  'stranger-the-wisdom-of-the-elders': [
    {
      id: 'sp-elders-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Köprü Altındaki Lemuel',
      titleEn: 'Lemuel Under the Bridge',
      waitTimeTr: 'Bölüm 5 "Fleeting Joy" görevi sonrası açılır',
      locationTr: 'Van Horn batısı / Fort Brennand kuzeyi tren köprüsü altı -> Butcher Creek.',
      whatToDoTr:
        'Köprü altında "Butcher Creek" diye sayıklayan Lemuel\'i atına yükleyip köye götür ve köy büyüğü Obediah Hinton\'a teslim et (saldırınca bayılt).',
    },
    {
      id: 'sp-elders-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Kuduz Köpek Saldırısı ve Şaman',
      titleEn: 'Rabid Dogs & The Shaman',
      waitTimeTr: 'Bölüm I sonrası en az 24 oyun saati bekle + SADECE GECE YARISI (00:00–06:00 arası)!',
      locationTr: 'Butcher Creek köyü (Obediah Hinton).',
      whatToDoTr:
        'Gece yarısı köye gidip Obediah ile konuş; köye saldıran kuduz köpek sürüsünü Dead Eye ile temizle. Ardından kendini "Şaman" diye tanıtan sahtekar ortaya çıkıp lanetten bahseder.',
    },
    {
      id: 'sp-elders-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: '13 Lanetli Muskayı Yok Et',
      titleEn: 'Destroy 13 Cursed Charms',
      waitTimeTr: 'Bölüm II sonrası hemen veya 24 saat sonra açık',
      locationTr: 'Butcher Creek çevresi orman ve dere kenarı ağaç dalları.',
      whatToDoTr:
        'Eagle Eye açıp çıngırak seslerini takip ederek ağaç dallarına asılı 13 lanetli muskayı vurup yok et.',
    },
    {
      id: 'sp-elders-4',
      partLabelTr: 'Bölüm IV',
      partLabelEn: 'Part IV',
      titleTr: 'Sahte Şaman ile Yüzleşme',
      titleEn: 'Confronting the Fraud Shaman',
      waitTimeTr: 'Bekleme yok — 13 muska yok edilince hemen Obediah\'a dön',
      locationTr: 'Butcher Creek (Obediah Hinton).',
      whatToDoTr:
        'Şaman lanetin serbest kaldığını öne sürerek köylüleri korkutmaya çalışır. Şamanı tehdit edip kaçır; Obediah sana Şamanın kimsenin girmesine izin vermediği Elysian Pool madeninden bahseder.',
    },
    {
      id: 'sp-elders-5',
      partLabelTr: 'Bölüm V (Final)',
      partLabelEn: 'Part V (Finale)',
      titleTr: 'Zehirli Maden ve Gerçeğin İfşası',
      titleEn: 'Toxic Mine & Exposing the Truth',
      waitTimeTr: 'Bekleme yok — hemen Elysian Pool kuzeyindeki madene git',
      locationTr: 'Elysian Pool şelale arkası/yakını terk edilmiş maden -> Butcher Creek.',
      whatToDoTr:
        'Madenden zehirli kurşun-arsenik su örneğini al; Şaman girişi patlatınca su altı tünelinden Elysian Pool\'a kaç. Köye dönüp maden şirketinin kağıdını imzalatmaya çalışan Şamana zehirli suyu içirerek oyunu boz.',
      rewardTr: 'Onur + Elysian Pool maden sırrının çözülmesi',
    },
  ],

  'stranger-the-veteran': [
    {
      id: 'sp-veteran-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Hamish Sinclair ve Kaçan At Buell',
      titleEn: 'Hamish Sinclair & Runaway Buell',
      waitTimeTr: 'Bölüm 6 başından itibaren açık (Gündüz saatleri)',
      locationTr: 'O\'Creagh\'s Run gölü güneybatı kıyısı (Grizzlies East, Ambarino).',
      whatToDoTr:
        'Protez bacağı eyerinde takılı kalan atı Buell\'in sırtından düşen gazi Hamish Sinclair\'e yardım et; Buell\'i sakinleştirip Hamish\'e geri getir.',
    },
    {
      id: 'sp-veteran-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Göldeki "Zorba" — Efsanevi Kuzey Turnası',
      titleEn: 'Fishing for "The Tyrant" (Legendary Northern Pike)',
      waitTimeTr: 'Bölüm I sonrası en az 24 oyun saati bekle + SADECE GÜNDÜZ (06:00–18:00)',
      locationTr: 'O\'Creagh\'s Run — Hamish\'in kulübesi.',
      whatToDoTr:
        'Hamish ile sandala binip gölde dev Efsanevi Kuzey Turnasını (Legendary Northern Pike) yakala.',
      missableNoteTr:
        'Compendium Notu: Bu görevdeki "Legendary Northern Pike" (Efsanevi Kuzey Turnası) yalnızca bu bölümde yakalanır ve 30 Balık Compendium\'una işlenir!',
      rewardTr: 'Legendary Northern Pike (Efsanevi Balık Compendium)',
    },
    {
      id: 'sp-veteran-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Kurt Sürüsü Avı',
      titleEn: 'Hunting the Wolf Pack',
      waitTimeTr: 'Bölüm II sonrası en az 24 oyun saati bekle + SADECE GÜNDÜZ (06:00–18:00)',
      locationTr: 'O\'Creagh\'s Run — Hamish\'in kulübesi.',
      whatToDoTr:
        'Hamish ile birlikte bölgedeki büyük kurt sürüsünün izini sür, saldırıyı püskürt ve alfa kurdu avla.',
    },
    {
      id: 'sp-veteran-4',
      partLabelTr: 'Bölüm IV (Final — JOHN\'A SAKLA!)',
      partLabelEn: 'Part IV (Finale — Save for John!)',
      titleTr: 'Dev Yaban Domuzu ve Eşsiz At Buell',
      titleEn: 'Giant Boar & Buell the Horse',
      waitTimeTr: 'Bölüm III sonrası en az 24 oyun saati bekle + SADECE GÜNDÜZ (06:00–18:00) — EPILOGUE\'A SAKLAMAK ŞİDDETLE ÖNERİLİR!',
      locationTr: 'O\'Creagh\'s Run — Hamish\'in kulübesi.',
      whatToDoTr:
        'Hamish ile dev yaban domuzunu avla. Hamish ölümcül yaralanır ve son nefesinde eşsiz Dutch Warmblood atı Buell\'i sana emanet eder; Buell\'i ahıra kaydet!',
      missableNoteTr:
        'TRUE %100 ALTIN KURALI! Bölüm I–III\'ü Arthur ile yap ama Bölüm IV\'ü Epilogue\'da JOHN\'A SAKLA! Arthur ile bitirirsen Buell Bölüm 6 finalinde kalıcı olarak ölür; John ile yaparsan tek örnek Cremello Gold Buell sonsuza dek ahırında kalır!',
      rewardTr: 'Buell (Cremello Gold Dutch Warmblood — Oyundaki Tek Örnek!)',
    },
  ],

  'stranger-the-american-inferno-burnt-out': [
    {
      id: 'sp-inferno-1',
      partLabelTr: 'Bölüm I',
      partLabelEn: 'Part I',
      titleTr: 'Ünlü Yazar Evelyn Miller ile Tanışma',
      titleEn: 'Meeting Author Evelyn Miller',
      waitTimeTr: 'SADECE JOHN — Epilogue 1 "Home of the Gentry?" görevi tamamlandıktan sonra açılır',
      locationTr: 'West Elizabeth — Upper Montana River yamacı (Strawberry güneyi).',
      whatToDoTr:
        'Dutch\'ın kitaplarına hayran olduğu yazar Evelyn Miller ile tepe yamacında sohbet et; seni Tall Trees\'teki Tanner\'s Reach kulübesine davet eder.',
    },
    {
      id: 'sp-inferno-2',
      partLabelTr: 'Bölüm II',
      partLabelEn: 'Part II',
      titleTr: 'Tuzaktaki Geyik ve Avcılarla Çatışma',
      titleEn: 'Trapped Deer & Hunters',
      waitTimeTr: 'Bölüm I sonrası en az 24 oyun saati (1 tam oyun günü) bekle',
      locationTr: 'Tanner\'s Reach (Tall Trees, West Elizabeth).',
      whatToDoTr:
        'Miller\'ı ormanda takip et, ayı kapanına yakalanan geyiği kurtar ve ardından Miller\'ı yumruklayan avcı kampıyla çatışıp onu koru.',
    },
    {
      id: 'sp-inferno-3',
      partLabelTr: 'Bölüm III',
      partLabelEn: 'Part III',
      titleTr: 'Kapıya 1. Kez Yiyecek Bırakma',
      titleEn: 'Leave Provisions (1st Time)',
      waitTimeTr: 'Bölüm II sonrası en az 24 oyun saati (1 tam oyun günü) bekle',
      locationTr: 'Tanner\'s Reach kulübesi (Tall Trees).',
      whatToDoTr:
        'Son kitabını yazmak için kendini kulübeye kilitleyen ve oruç tutan Evelyn Miller\'ın kapısına 1. kez yiyecek bırak.',
    },
    {
      id: 'sp-inferno-4',
      partLabelTr: 'Bölüm IV',
      partLabelEn: 'Part IV',
      titleTr: 'Kapıya 2. Kez Yiyecek Bırakma',
      titleEn: 'Leave Provisions (2nd Time)',
      waitTimeTr: 'Bölüm III sonrası 2–3 oyun günü (48–72 saat) bekle',
      locationTr: 'Tanner\'s Reach kulübesi (Tall Trees).',
      whatToDoTr:
        'Kapıyı hâlâ açmayan Miller için verandaya 2. kez yiyecek bırak. (Bazı oyuncularda 24–48 saat sonra kısa bir ek ziyaret daha gerekebilir.)',
    },
    {
      id: 'sp-inferno-5',
      partLabelTr: 'Bölüm V (Final)',
      partLabelEn: 'Part V (Finale)',
      titleTr: 'El Yazması ve Kulübeyi Yakma',
      titleEn: 'The Manuscript & Burning the Cabin',
      waitTimeTr: 'Bölüm IV sonrası 2–3 oyun günü (48–72 saat) bekle',
      locationTr: 'Tanner\'s Reach kulübesi (Tall Trees).',
      whatToDoTr:
        'Sineklerin üşüştüğü kulübenin kapısını kır; açlıktan ölen Miller\'ın masasından "The American Inferno" el yazmasını al ve son vasiyeti gereği Ateş Şişesi (Fire Bottle) veya gaz lambasıyla kulübeyi yak.',
      missableNoteTr:
        'KAÇIRILABİLİR EŞYA! Kulübeyi ateşe vermeden ÖNCE masanın üzerindeki Altın Cep Saatini (Gold Pocket Watch) ve "The American Inferno" el yazmasını mutlaka al!',
      rewardTr: 'The American Inferno El Yazması + Altın Cep Saati',
    },
  ],

  'stranger-american-dreams': [
    {
      id: 'sp-dreams-1',
      partLabelTr: 'İpucu 1/3',
      partLabelEn: 'Clue 1/3',
      titleTr: '1. Cinayet Yeri (Valentine Demiryolu Köprüsü)',
      titleEn: 'Murder Scene 1 (Valentine Bridge)',
      waitTimeTr: 'Bölüm 2 başından itibaren açık (3 ipucu herhangi bir sırada bulunabilir)',
      locationTr: 'Valentine güneyi, ahşap tren köprüsünün hemen altı (The Heartlands).',
      whatToDoTr:
        'Köprü ayağındaki korkunç cinayet yerini incele ve kesik başın ağzındaki 1. Parçalanmış Harita parçasını al.',
    },
    {
      id: 'sp-dreams-2',
      partLabelTr: 'İpucu 2/3',
      partLabelEn: 'Clue 2/3',
      titleTr: '2. Cinayet Yeri (Braithwaite Manor Doğusu)',
      titleEn: 'Murder Scene 2 (East of Braithwaite Manor)',
      waitTimeTr: 'Bekleme yok — hemen gidilebilir',
      locationTr: 'Braithwaite Manor doğusu / Meadows ormanındaki büyük ağaç (Scarlett Meadows, Lemoyne).',
      whatToDoTr:
        'Ağaca bağlı kurbanı incele ve kesik baştan 2. Parçalanmış Harita parçasını al.',
    },
    {
      id: 'sp-dreams-3',
      partLabelTr: 'İpucu 3/3',
      partLabelEn: 'Clue 3/3',
      titleTr: '3. Cinayet Yeri (Wallace Station Güneybatısı)',
      titleEn: 'Murder Scene 3 (SW of Wallace Station)',
      waitTimeTr: 'Bekleme yok — 3 parça bitince Çantadan birleştirilmiş haritayı MUTLAKA İNCELE!',
      locationTr: 'Wallace Station güneybatısı, büyük kayanın üstü (Big Valley, West Elizabeth).',
      whatToDoTr:
        'Kaya üzerindeki 3. cinayet yerinden son harita parçasını al. Çantandaki Belgeler > Haritalar kısmından birleşik haritayı (Pieced-Together Map) açıp incele; ancak o zaman Lucky\'s Cabin işareti açılır!',
    },
    {
      id: 'sp-dreams-4',
      partLabelTr: 'Final (Lucky\'s Cabin)',
      partLabelEn: 'Finale (Lucky\'s Cabin)',
      titleTr: 'Edmund Lowry Jr.\'ın Bodrumu ve Şerife Teslim',
      titleEn: 'Edmund Lowry Jr.\'s Basement & Sheriff',
      waitTimeTr: 'Birleşik haritayı okuduktan hemen sonra açılır (Bodrum kapısı etkileşimi çıkmazsa gece 22:00–05:00 saatini dene)',
      locationTr: 'Lucky\'s Cabin (Valentine güneybatısı) -> Valentine Şerif Ofisi.',
      whatToDoTr:
        'Harabe kulübenin bodrumuna inip ipuçlarını incele, saldıran seri katil Edmund Lowry Jr.\'ı bayıltıp bağla ve Valentine Şerifine teslim et (son anda Şerife saldırdığında katili vur).',
      missableNoteTr:
        'KRİTİK KAÇIRILABİLİR BELGELER! Katil saldırmadan ÖNCE bodrumdaki masalardan "Letter to Edmund from Mother" ve "Letter to the Editor" belgelerini MUTLAKA AL! Görev bitince bodrum kalıcı olarak kilitlenir!',
      rewardTr: '$20 Ödül + 2 Kaçırılabilir Belge',
    },
  ],

  'stranger-a-fine-night-for-it': [
    {
      id: 'sp-finenight-1',
      partLabelTr: 'Önkoşul (Tetikleyici)',
      partLabelEn: 'Prerequisite (Trigger)',
      titleTr: 'Gece İlk Night Folk Karşılaşması',
      titleEn: 'First Night Folk Chance Encounter',
      waitTimeTr: 'Bölüm 2+ — SADECE GECE (22:00–05:00) Bayou Nwa / Bluewater Marsh bölgesinde',
      locationTr: 'Bluewater Marsh / Lakay / Lagras çevresi bataklık yolları.',
      whatToDoTr:
        'Görevin haritada çıkması için gece vakti bataklıkta en az 1 rastgele Night Folk olayı (ağlayan kadın, asılı ceset pususu, meşaleli grup veya ürken at) yaşayıp hayatta kal.',
    },
    {
      id: 'sp-finenight-2',
      partLabelTr: 'Bölüm I (Ana Görev)',
      partLabelEn: 'Part I (Main Mission)',
      titleTr: 'Yaşlı Cajun ve Bataklık Kulübesi Temizliği',
      titleEn: 'Old Cajun & Clearing the Swamp Cabin',
      waitTimeTr: 'Önkoşul sonrası SADECE GECE (22:00–05:00) — kamp ateşi çıkmazsa bölgeden uzaklaşıp gece geri dön',
      locationTr: 'Lagras kuzeybatısı yol kenarı kamp ateşi (Bayou Nwa).',
      whatToDoTr:
        'Yaşlı Cajun ile konuşup Night Folk\'un bastığı evine git. Dalga dalga saldıran sessiz bıçaklı Night Folk üyelerini (yakın mesafede tek darbede öldürürler, pompalı/Dead Eye kullan!) temizle.',
      missableNoteTr:
        'KAÇIRILABİLİR ŞAPKA FIRSATI! Kulübenin dışındaki bağlı kurban/çatışma çevresinde nadir "Liberty Hat" (40 Çalınabilir Şapkadan biri) düşme şansı vardır — parlarsa hemen yerden alıp kaydet!',
      rewardTr: 'Altın Diş (Gold Tooth) + Kusursuz (3★) Misk Sıçanı Postu',
    },
  ],

  'stranger-to-the-ends-of-the-earth': [
    {
      id: 'sp-william-1',
      partLabelTr: 'Bölüm I (Ana Görev)',
      partLabelEn: 'Part I (Initial Mission)',
      titleTr: 'William ile Tanışma ve 4× Civanperçemi (Yarrow)',
      titleEn: 'Meeting William & 4× Yarrow',
      waitTimeTr: 'Bölüm 2 başından itibaren açık (Patch 1.15+ PC & Konsol; gündüz saatleri)',
      locationTr: 'Heartland Oil Fields güneyi / Twin Stack Pass yakını (The Heartlands, New Hanover).',
      whatToDoTr:
        'Gezgin botanikçi William ile kampında konuş ve şifalı bitki araştırması için 4 adet Civanperçemi (Yarrow) toplayıp ver. (Bölüm 1 sonu "Eastward Bound" görevinde Hosea\'nın verdiği Yarrow çantandaysa anında teslim edebilirsin!)',
      missableNoteTr:
        'DİKKAT: Görev sonunda kampından ayrılırken yanlışlıkla William\'ın atına binme veya silah çekme — hemen düşmanlaşıp kaçar ve o karşılaşma yarıda kalır.',
      rewardTr: 'Onur + At Diriltici (Horse Reviver)',
    },
    {
      id: 'sp-william-2',
      partLabelTr: 'Takip Karşılaşması 1/4 (1899)',
      partLabelEn: 'Follow-up Encounter 1/4 (1899)',
      titleTr: 'Adaçayı İsteği (Hummingbird / Red / Desert Sage)',
      titleEn: 'Sage Request',
      waitTimeTr: 'Sabit geri sayım yok — farklı bölgeleri dolaş, ana görev ilerlet veya birkaç oyun günü uyu (rastgele kamp doğumu)',
      locationTr: 'New Hanover, Lemoyne veya West Elizabeth kırsal yolları (Dewberry Creek, Emerald Ranch, Ringneck Creek, Clemens Point çevresi).',
      whatToDoTr:
        'Kamp ateşinden duman yükselen William\'ı kırsalda tekrar bul ve istediği Adaçayı (Sage — genellikle Hummingbird Sage veya bölgeye göre Adaçayı türü) bitkilerini toplayıp teslim et.',
      rewardTr: 'Onur + Özel Mucize Toniği (Special Miracle Tonic — Herbalist 7 için çok faydalı!)',
    },
    {
      id: 'sp-william-3',
      partLabelTr: 'Takip Karşılaşması 2/4 (1899)',
      partLabelEn: 'Follow-up Encounter 2/4 (1899)',
      titleTr: 'Frenk Üzümü İsteği (Golden Currant / Blackcurrant)',
      titleEn: 'Currant Request',
      waitTimeTr: 'Önceki karşılaşmadan uzaklaşıp zaman geçirdikten sonra (rastgele kamp doğumu)',
      locationTr: 'New Hanover (Roanoke Ridge / The Heartlands), Lemoyne (Scarlett Meadows) veya West Elizabeth kırsal kampları.',
      whatToDoTr:
        'William\'ın yeni kampında istediği Frenk Üzümü (Currant — özellikle Golden Currant) bitkilerini toplayıp kendisine ver.',
      rewardTr: 'Onur + Özel Mucize Toniği (Special Miracle Tonic)',
    },
    {
      id: 'sp-william-4',
      partLabelTr: 'Takip Karşılaşması 3/4 (1899)',
      partLabelEn: 'Follow-up Encounter 3/4 (1899)',
      titleTr: '1899 Son Bitki İsteği (Adaçayı / Şifalı Ot)',
      titleEn: 'Final 1899 Herb Request',
      waitTimeTr: 'Önceki karşılaşmadan sonra kırsalda dolaşma / uyuma (Arthur ile 1899\'da en fazla 3 takip karşılaşması gerçekleşir)',
      locationTr: 'New Hanover, Lemoyne veya West Elizabeth açık dünya kamp noktaları.',
      whatToDoTr:
        'Arthur ile 1899 yılındaki 3. ve son takip karşılaşmasında William\'ın istediği şifalı bitkileri (Sage / Currant varyantı) teslim et.',
      rewardTr: 'Onur + Özel Mucize Toniği (Special Miracle Tonic)',
    },
    {
      id: 'sp-william-5',
      partLabelTr: 'Takip Karşılaşması 4/4 (1907 Epilogue)',
      partLabelEn: 'Follow-up Encounter 4/4 (1907 Epilogue)',
      titleTr: 'New Austin Karşılaşması ve Yabani Gümüşdüğme (Wild Feverfew)',
      titleEn: 'New Austin Encounter & Wild Feverfew',
      waitTimeTr: 'HİKAYE KİLİDİ: Epilogue (1907) döneminde New Austin açılınca (Arthur ile başlanmadıysa tüm karşılaşmalar 1907\'de de yapılabilir)',
      locationTr: 'New Austin kırsalı (Cholla Springs / Hennigan\'s Stead / Gaptooth Ridge kamp noktaları).',
      whatToDoTr:
        'John Marston ile New Austin\'de kamp kuran William\'ı bul ve yalnızca New Austin\'de yetişen Yabani Gümüşdüğme (Wild Feverfew) bitkisini toplayıp ver.',
      missableNoteTr:
        'New Austin bitkisi olan Wild Feverfew doğal olarak Epilogue\'da toplanır; böylece hem William\'ın son karşılaşmasını hem de Herbalist 9 / 43 Bitki Compendium\'unu güvenle tamamlarsın.',
      rewardTr: 'Onur + Özel Mucize Toniği (Special Miracle Tonic)',
    },
  ],
};
