export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5' | 'ch6' | 'ep1' | 'ep2';

export type RegionId =
  | 'ambarino'
  | 'new-hanover'
  | 'lemoyne'
  | 'west-elizabeth'
  | 'new-austin'
  | 'guarma'
  | 'various';

export type ThemeId = 'outlaw' | 'journal';

export interface BilingualItem {
  id: string;
  nameTr: string;
  nameEn: string;
  region?: RegionId;
  locationTr?: string;
  chapter?: ChapterId;
  missable?: boolean;
  missableNoteTr?: string | null;
  notesTr?: string;
  official100?: boolean;
  mapQuery?: string;
}

export interface MissionWarning {
  id: string;
  titleTr: string;
  detailTr: string;
  severity: 'critical' | 'missable' | 'tip';
  /** Optional checklist item IDs that satisfy this warning when checked */
  linkedItemIds?: string[];
}

export interface GoldObjective {
  id: string;
  textTr: string;
  textEn: string;
}

export interface Mission {
  id: string;
  order: number;
  chapter: ChapterId;
  nameTr: string;
  nameEn: string;
  giver: string;
  region: RegionId;
  locationTr: string;
  prerequisites: string[];
  hasGoldMedal: boolean;
  isOptional?: boolean;
  isSpecialEdition?: boolean;
  goldObjectives: GoldObjective[];
  /** Layer 1: 🔴 Önce Yap (Son Şans / PONR) */
  beforeWarnings: MissionWarning[];
  /** Layer 2: 🟠 Görev İçinde Kaçırma */
  duringWarnings: MissionWarning[];
  /** Layer 3: 🔵 Mücadele & Verimlilik İpucu */
  tipWarnings: MissionWarning[];
}

export interface AnimalEntry extends BilingualItem {
  index: number;
  canTrack: boolean;
  canKill: boolean;
  canSkin: boolean;
  isGuarma?: boolean;
  isLegendary?: boolean;
}

export interface AnimalSubProgress {
  study?: boolean;
  track?: boolean;
  kill?: boolean;
  skin?: boolean;
}

export interface EquipmentEntry extends BilingualItem {
  group: 'tools' | 'gunsmith' | 'satchels' | 'trinkets' | 'reinforced';
  effectTr?: string;
}

export interface FishEntry extends BilingualItem {
  isLegendary: boolean;
  isSpecialLegendary?: boolean;
  baitTr: string;
}

export interface GangEntry extends BilingualItem {
  hideoutsTr: string;
  ambushCountTr: string;
  campsTr: string;
}

export interface HorseCoat {
  id: string;
  nameTr: string;
  nameEn: string;
  locationTr: string;
  region: RegionId;
  isPc115?: boolean;
  missableNoteTr?: string | null;
}

export interface HorseBreedEntry extends BilingualItem {
  coats: HorseCoat[];
}

export interface PlantEntry extends BilingualItem {
  herbalist9Restricted?: boolean;
  usageTr?: string;
}

export interface WeaponEntry extends BilingualItem {
  category:
    | 'revolver'
    | 'pistol'
    | 'rifle'
    | 'repeater'
    | 'shotgun'
    | 'sniper'
    | 'bow'
    | 'throwable'
    | 'melee';
  unlockTr: string;
  isBonusExcluded?: boolean;
}

export interface CigaretteCardEntry extends BilingualItem {
  setId: string;
  setNameTr: string;
  setNameEn: string;
  cardNumber: number;
}

export interface CigaretteSetInfo {
  id: string;
  nameTr: string;
  nameEn: string;
  rewardTr: string;
}

export interface MaterialDef {
  id: string;
  nameTr: string;
  nameEn: string;
  category: 'pelt' | 'carcass' | 'legendary' | 'feather' | 'orchid' | 'other';
  region: RegionId;
  huntingTipTr?: string;
}

export interface RecipeIngredient {
  materialId: string;
  count: number;
}

export interface CraftableItem extends BilingualItem {
  source:
    | 'pearson-satchel'
    | 'pearson-cosmetic'
    | 'trapper-set'
    | 'trapper-single'
    | 'trapper-accessory'
    | 'trapper-saddle'
    | 'trapper-reinforced'
    | 'exotic'
    | 'hunting-request';
  groupNameTr?: string;
  groupNameEn?: string;
  price?: string;
  unlockReqTr?: string;
  ingredients: RecipeIngredient[];
}

export interface CampLedgerItem extends BilingualItem {
  categoryTr: string;
  cost: string;
  effectTr: string;
}

export interface StrangerMissionPart {
  id: string;
  partLabelTr: string;
  partLabelEn: string;
  titleTr: string;
  titleEn: string;
  waitTimeTr: string;
  locationTr: string;
  whatToDoTr: string;
  missableNoteTr?: string;
  rewardTr?: string;
}

export interface StrangerMissionEntry extends BilingualItem {
  availabilityTr: string;
  partsTr: string;
  arthurOnly?: boolean;
  saveForJohnTipTr?: string;
  parts: StrangerMissionPart[];
}

export interface CampRequestEntry extends BilingualItem {
  requester: string;
  requestedItemTr: string;
  requestedItemEn: string;
  availabilityTr: string;
  rewardTr: string;
  triggerTipTr: string;
}

export interface CompanionActivityEntry extends BilingualItem {
  companion: string;
  activityTypeTr: string;
  ponrTr: string;
  isSpecialEdition?: boolean;
}

export interface HatMaskEntry extends BilingualItem {
  hatType: 'stolen' | 'found' | 'mask';
}

export interface DocumentEntry extends BilingualItem {
  availabilityTr: string;
  ponrTr: string;
}

export interface ChallengeEntry extends BilingualItem {
  categoryId:
    | 'bandit'
    | 'explorer'
    | 'gambler'
    | 'herbalist'
    | 'horseman'
    | 'master-hunter'
    | 'sharpshooter'
    | 'survivalist'
    | 'weapons-expert';
  categoryTr: string;
  rank: number;
  descriptionTr: string;
  descriptionEn: string;
  tipTr?: string;
}

export type WorldLootCategory =
  | 'gold'
  | 'pamphlet'
  | 'unique'
  | 'elixir'
  | 'lockbox-stash'
  | 'special-spot';

export interface WorldLootEntry extends BilingualItem {
  collectibleType: 'world-loot';
  lootCategory: WorldLootCategory;
  rewardTr?: string;
  sources?: string[];
}

export type ArchiveDocCategory =
  | 'letter'
  | 'note'
  | 'book'
  | 'photograph'
  | 'handbill'
  | 'newspaper'
  | 'map';

export interface ArchiveDocumentEntry extends BilingualItem {
  collectibleType: 'document-archive';
  docCategory: ArchiveDocCategory;
  availabilityTr?: string;
  linkedTreasureId?: string;
}

export interface TreasureStep {
  id: string;
  stepNumber: number;
  titleTr: string;
  titleEn: string;
  locationTr: string;
  rewardTr?: string;
  linkedDocumentIds?: string[];
}

export interface CollectibleEntry extends BilingualItem {
  collectibleType:
    | 'dinosaur-bone'
    | 'dreamcatcher'
    | 'rock-carving'
    | 'grave'
    | 'treasure'
    | 'poi'
    | 'shack-official'
    | 'shack-bonus'
    | 'robbery-store'
    | 'robbery-home'
    | 'bounty'
    | 'legendary-animal'
    | 'legendary-fish'
    | 'random-encounter';
  subGroupTr?: string;
  rewardTr?: string;
  steps?: TreasureStep[];
  linkedDocumentIds?: string[];
}

export interface Official100PlayerCheck {
  id: string;
  nameTr: string;
  nameEn: string;
  detailTr: string;
  group: 'player' | 'misc';
}

export interface SaveProfile {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  /** General checked item IDs (missions, collectibles, crafting, equipment, weapons, etc.) */
  checked: Record<string, boolean>;
  /** Animal 4-way compendium tracking: study, track, kill, skin */
  animalProgress: Record<string, AnimalSubProgress>;
  /** Horse coat tracking */
  horseCoats: Record<string, boolean>;
  /** Mission gold objective tracking */
  goldObjectives: Record<string, boolean>;
  /** Individual part tracking for the 26 Stranger Missions */
  strangerParts: Record<string, boolean>;
  /** Herbalist 9 live 43-plant tracker (separate from general plant compendium!) */
  herbalist9Plants: Record<string, boolean>;
  /** Smart Hunting Inventory: how many of each material the player currently holds or already sold to Trapper/Pearson */
  materialInventory: Record<string, number>;
  /** Warning overrides acknowledged in DUR! modal */
  acknowledgedWarnings: Record<string, boolean>;
  /** Treasure step completion tracking (R4) */
  treasureSteps?: Record<string, boolean>;
}

export interface AppStorageState {
  version: number;
  activeProfileId: string;
  theme: ThemeId;
  spoilerShield: boolean;
  profiles: SaveProfile[];
}

export const CHAPTER_META: Record<
  ChapterId,
  { order: number; labelTr: string; campTr: string; color: string }
> = {
  ch1: { order: 1, labelTr: 'Bölüm 1: Colter', campTr: 'Colter', color: '#7da1c4' },
  ch2: { order: 2, labelTr: 'Bölüm 2: Horseshoe Overlook', campTr: 'Horseshoe Overlook', color: '#8ab060' },
  ch3: { order: 3, labelTr: 'Bölüm 3: Clemens Point', campTr: 'Clemens Point', color: '#d4a853' },
  ch4: { order: 4, labelTr: 'Bölüm 4: Shady Belle', campTr: 'Shady Belle', color: '#d47c42' },
  ch5: { order: 5, labelTr: 'Bölüm 5: Guarma', campTr: 'Guarma / Lakay', color: '#3ea396' },
  ch6: { order: 6, labelTr: 'Bölüm 6: Beaver Hollow', campTr: 'Beaver Hollow', color: '#c43e3e' },
  ep1: { order: 7, labelTr: 'Epilogue 1: Pronghorn Çiftliği', campTr: 'Pronghorn Ranch', color: '#a884c4' },
  ep2: { order: 8, labelTr: 'Epilogue 2: Beecher\'s Hope', campTr: 'Beecher\'s Hope', color: '#c89b3c' },
};

export const REGION_META: Record<RegionId, { labelTr: string; labelEn: string }> = {
  ambarino: { labelTr: 'Ambarino (Grizzlies)', labelEn: 'Ambarino' },
  'new-hanover': { labelTr: 'New Hanover', labelEn: 'New Hanover' },
  lemoyne: { labelTr: 'Lemoyne', labelEn: 'Lemoyne' },
  'west-elizabeth': { labelTr: 'West Elizabeth', labelEn: 'West Elizabeth' },
  'new-austin': { labelTr: 'New Austin', labelEn: 'New Austin' },
  guarma: { labelTr: 'Guarma (Bölüm 5)', labelEn: 'Guarma' },
  various: { labelTr: 'Çeşitli / Tüm Harita', labelEn: 'Various Regions' },
};
