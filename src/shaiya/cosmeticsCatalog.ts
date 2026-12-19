// AUTO-GENERATED from authentic Shaiya data files (Item.dec.SData, DualLayerClothes.dec.SData, Wing.MON, Vehicle_*.MON, mount_seats.json, CHR1 binaries)
import type { MallItem } from '../types/shaiya';
import type { MountModelSpec, PetModelSpec, WingsModelSpec, CostumeArmorSlotKey } from './cosmetics3d';

export type ExtraWingsId =
  | 'wings_azul_mal'
  | 'wings_bag_apis'
  | 'wings_bag_hatch1'
  | 'wings_bag_hatch2'
  | 'wings_bag_imp'
  | 'wings_bag_spirit'
  | 'wings_bag_undine'
  | 'wings_chi45'
  | 'wings_chi_15'
  | 'wings_chi_17'
  | 'wings_china_01'
  | 'wings_china_02'
  | 'wings_china_03'
  | 'wings_china_04'
  | 'wings_china_05'
  | 'wings_china_06'
  | 'wings_china_07'
  | 'wings_china_08'
  | 'wings_china_09'
  | 'wings_china_10'
  | 'wings_dragon_10'
  | 'wings_dragon_11'
  | 'wings_dragon_12'
  | 'wings_dragon_2'
  | 'wings_dragon_3'
  | 'wings_dragon_4'
  | 'wings_dragon_5'
  | 'wings_dragon_6'
  | 'wings_dragon_7'
  | 'wings_dragon_8'
  | 'wings_dragon_9'
  | 'wings_herra'
  | 'wings_lila_fant'
  | 'wings_lucifer'
  | 'wings_ovi'
  | 'wings_realeza'
  | 'wings_rojas_dem'
  | 'wings_verde_fant'
  | 'wings_wing_02'
  | 'wings_wing_11'
  | 'wings_wing_12'
  | 'wings_wing_13'
;

export type ExtraCostumeId =
  | 'dlc_1'
  | 'dlc_2'
  | 'dlc_3'
  | 'dlc_4'
  | 'dlc_5'
  | 'dlc_6'
  | 'dlc_7'
  | 'dlc_8'
  | 'dlc_9'
  | 'dlc_10'
  | 'dlc_11'
  | 'dlc_12'
  | 'dlc_13'
  | 'dlc_14'
  | 'dlc_15'
  | 'dlc_16'
  | 'dlc_17'
  | 'dlc_18'
  | 'dlc_19'
  | 'dlc_20'
  | 'dlc_21'
  | 'dlc_22'
  | 'dlc_23'
  | 'dlc_24'
  | 'dlc_25'
  | 'dlc_26'
  | 'dlc_27'
  | 'dlc_28'
  | 'dlc_29'
  | 'dlc_30'
  | 'dlc_31'
  | 'dlc_32'
  | 'dlc_33'
  | 'dlc_34'
  | 'dlc_35'
  | 'dlc_36'
  | 'dlc_37'
  | 'dlc_38'
  | 'dlc_39'
  | 'dlc_40'
  | 'dlc_41'
;

export type ExtraPetId =
  | 'pet_m_1'
  | 'pet_m_2'
  | 'pet_m_3'
  | 'pet_m_4'
  | 'pet_m_5'
  | 'pet_m_6'
  | 'pet_m_7'
  | 'pet_m_8'
  | 'pet_m_9'
  | 'pet_m_10'
  | 'pet_m_11'
  | 'pet_m_12'
  | 'pet_m_13'
  | 'pet_m_14'
  | 'pet_m_15'
  | 'pet_m_16'
  | 'pet_m_17'
  | 'pet_m_18'
  | 'pet_m_19'
  | 'pet_m_20'
  | 'pet_m_21'
  | 'pet_m_22'
  | 'pet_m_23'
  | 'pet_m_24'
  | 'pet_m_25'
  | 'pet_m_26'
  | 'pet_m_27'
  | 'pet_m_28'
  | 'pet_m_29'
  | 'pet_m_30'
  | 'pet_m_31'
  | 'pet_m_32'
  | 'pet_m_33'
  | 'pet_m_34'
  | 'pet_m_35'
  | 'pet_m_36'
  | 'pet_m_37'
  | 'pet_m_38'
  | 'pet_m_39'
  | 'pet_m_40'
  | 'pet_m_41'
  | 'pet_m_42'
  | 'pet_m_43'
  | 'pet_m_44'
  | 'pet_m_45'
  | 'pet_m_46'
  | 'pet_m_47'
  | 'pet_m_48'
  | 'pet_m_49'
  | 'pet_m_50'
  | 'pet_m_51'
  | 'pet_m_52'
  | 'pet_m_53'
  | 'pet_m_54'
  | 'pet_m_55'
  | 'pet_m_56'
  | 'pet_m_57'
  | 'pet_m_58'
  | 'pet_m_59'
  | 'pet_m_61'
  | 'pet_m_62'
  | 'pet_m_63'
  | 'pet_m_64'
  | 'pet_m_65'
  | 'pet_m_66'
  | 'pet_m_67'
  | 'pet_m_68'
  | 'pet_m_69'
  | 'pet_m_70'
  | 'pet_m_71'
  | 'pet_m_72'
  | 'pet_m_73'
  | 'pet_m_74'
  | 'pet_m_75'
  | 'pet_m_76'
  | 'pet_m_77'
  | 'pet_m_78'
  | 'pet_m_79'
  | 'pet_m_80'
  | 'pet_m_81'
  | 'pet_m_82'
  | 'pet_m_83'
  | 'pet_m_84'
  | 'pet_m_85'
  | 'pet_m_86'
  | 'pet_m_87'
  | 'pet_m_88'
  | 'pet_m_89'
  | 'pet_m_90'
  | 'pet_m_91'
  | 'pet_m_92'
  | 'pet_m_93'
  | 'pet_m_94'
  | 'pet_m_95'
  | 'pet_m_96'
  | 'pet_m_97'
  | 'pet_m_98'
  | 'pet_m_99'
  | 'pet_m_100'
  | 'pet_m_101'
  | 'pet_m_102'
  | 'pet_m_103'
  | 'pet_m_104'
  | 'pet_m_105'
  | 'pet_m_106'
  | 'pet_m_107'
  | 'pet_m_108'
  | 'pet_m_109'
  | 'pet_m_111'
  | 'pet_m_112'
  | 'pet_m_113'
  | 'pet_m_114'
  | 'pet_m_115'
  | 'pet_m_116'
  | 'pet_m_117'
  | 'pet_m_118'
  | 'pet_m_119'
  | 'pet_m_120'
  | 'pet_m_121'
  | 'pet_m_122'
  | 'pet_m_123'
;

export type ExtraMountId =
  | 'mount_de_0'
  | 'mount_de_1'
  | 'mount_de_10'
  | 'mount_de_11'
  | 'mount_de_12'
  | 'mount_de_13'
  | 'mount_de_16'
  | 'mount_de_17'
  | 'mount_de_19'
  | 'mount_de_2'
  | 'mount_de_20'
  | 'mount_de_3'
  | 'mount_de_4'
  | 'mount_de_5'
  | 'mount_de_6'
  | 'mount_de_7'
  | 'mount_de_8'
  | 'mount_de_9'
  | 'mount_el_0'
  | 'mount_el_1'
  | 'mount_el_10'
  | 'mount_el_11'
  | 'mount_el_12'
  | 'mount_el_13'
  | 'mount_el_16'
  | 'mount_el_17'
  | 'mount_el_19'
  | 'mount_el_2'
  | 'mount_el_20'
  | 'mount_el_3'
  | 'mount_el_4'
  | 'mount_el_5'
  | 'mount_el_6'
  | 'mount_el_7'
  | 'mount_el_8'
  | 'mount_el_9'
  | 'mount_hu_0'
  | 'mount_hu_1'
  | 'mount_hu_10'
  | 'mount_hu_11'
  | 'mount_hu_12'
  | 'mount_hu_13'
  | 'mount_hu_16'
  | 'mount_hu_17'
  | 'mount_hu_19'
  | 'mount_hu_2'
  | 'mount_hu_20'
  | 'mount_hu_3'
  | 'mount_hu_4'
  | 'mount_hu_5'
  | 'mount_hu_6'
  | 'mount_hu_7'
  | 'mount_hu_8'
  | 'mount_hu_9'
  | 'mount_pegasus_flamingstar'
  | 'mount_pegasus_halloween'
  | 'mount_pegasus_pinkpearl'
  | 'mount_pegasus_skydancer'
  | 'mount_pegasus_starburst'
  | 'mount_star_black'
  | 'mount_star_white'
  | 'mount_unicorn_black'
  | 'mount_v_103'
  | 'mount_v_104'
  | 'mount_v_107'
  | 'mount_v_11'
  | 'mount_v_12'
  | 'mount_v_13'
  | 'mount_v_14'
  | 'mount_v_16'
  | 'mount_v_17'
  | 'mount_v_18'
  | 'mount_v_19'
  | 'mount_v_20'
  | 'mount_v_21'
  | 'mount_v_22'
  | 'mount_v_23'
  | 'mount_v_24'
  | 'mount_v_25'
  | 'mount_v_26'
  | 'mount_v_27'
  | 'mount_v_28'
  | 'mount_v_29'
  | 'mount_v_30'
  | 'mount_v_31'
  | 'mount_v_32'
  | 'mount_v_33'
  | 'mount_v_34'
  | 'mount_v_35'
  | 'mount_v_36'
  | 'mount_v_37'
  | 'mount_v_38'
  | 'mount_v_39'
  | 'mount_v_40'
  | 'mount_v_41'
  | 'mount_v_42'
  | 'mount_v_43'
  | 'mount_v_44'
  | 'mount_v_45'
  | 'mount_v_46'
  | 'mount_v_47'
  | 'mount_v_48'
  | 'mount_v_49'
  | 'mount_v_5'
  | 'mount_v_50'
  | 'mount_v_51'
  | 'mount_v_52'
  | 'mount_v_53'
  | 'mount_v_54'
  | 'mount_v_55'
  | 'mount_v_56'
  | 'mount_v_57'
  | 'mount_v_58'
  | 'mount_v_59'
  | 'mount_v_6'
  | 'mount_v_60'
  | 'mount_v_61'
  | 'mount_v_62'
  | 'mount_v_63'
  | 'mount_v_64'
  | 'mount_v_65'
  | 'mount_v_66'
  | 'mount_v_67'
  | 'mount_v_68'
  | 'mount_v_69'
  | 'mount_v_70'
  | 'mount_v_71'
  | 'mount_v_72'
  | 'mount_v_73'
  | 'mount_v_74'
  | 'mount_v_75'
  | 'mount_v_76'
  | 'mount_v_77'
  | 'mount_v_78'
  | 'mount_v_79'
  | 'mount_v_80'
  | 'mount_v_81'
  | 'mount_v_82'
  | 'mount_v_83'
  | 'mount_v_84'
  | 'mount_v_85'
  | 'mount_v_91'
  | 'mount_v_92'
  | 'mount_vi_0'
  | 'mount_vi_1'
  | 'mount_vi_10'
  | 'mount_vi_11'
  | 'mount_vi_12'
  | 'mount_vi_13'
  | 'mount_vi_16'
  | 'mount_vi_17'
  | 'mount_vi_19'
  | 'mount_vi_2'
  | 'mount_vi_20'
  | 'mount_vi_3'
  | 'mount_vi_4'
  | 'mount_vi_5'
  | 'mount_vi_6'
  | 'mount_vi_7'
  | 'mount_vi_8'
  | 'mount_vi_9'
;

export const EXTRA_WINGS_SPECS: Record<ExtraWingsId, WingsModelSpec> = {
  "wings_azul_mal": {
    "url": "/shaiya/wings_azul_mal.bin",
    "scale": 0.859,
    "offsetY": -0.142,
    "offsetZ": 0.03,
    "accentHex": "#3b82f6"
  },
  "wings_bag_apis": {
    "url": "/shaiya/wings_bag_apis.bin",
    "scale": 0.517,
    "offsetY": -0.51,
    "offsetZ": 0.04,
    "accentHex": "#f59e0b"
  },
  "wings_bag_hatch1": {
    "url": "/shaiya/wings_bag_hatch1.bin",
    "scale": 0.634,
    "offsetY": -0.895,
    "offsetZ": 0.04,
    "accentHex": "#38bdf8"
  },
  "wings_bag_hatch2": {
    "url": "/shaiya/wings_bag_hatch2.bin",
    "scale": 0.634,
    "offsetY": -0.895,
    "offsetZ": 0.04,
    "accentHex": "#fb7185"
  },
  "wings_bag_imp": {
    "url": "/shaiya/wings_bag_imp.bin",
    "scale": 0.432,
    "offsetY": -0.372,
    "offsetZ": 0.04,
    "accentHex": "#ef4444"
  },
  "wings_bag_spirit": {
    "url": "/shaiya/wings_bag_spirit.bin",
    "scale": 0.532,
    "offsetY": -0.209,
    "offsetZ": 0.04,
    "accentHex": "#34d399"
  },
  "wings_bag_undine": {
    "url": "/shaiya/wings_bag_undine.bin",
    "scale": 0.767,
    "offsetY": -0.798,
    "offsetZ": 0.04,
    "accentHex": "#60a5fa"
  },
  "wings_chi45": {
    "url": "/shaiya/wings_chi45.bin",
    "scale": 0.92,
    "offsetY": -0.102,
    "offsetZ": 0.03,
    "accentHex": "#4ade80"
  },
  "wings_chi_15": {
    "url": "/shaiya/wings_chi_15.bin",
    "scale": 0.859,
    "offsetY": -0.142,
    "offsetZ": 0.03,
    "accentHex": "#3b82f6"
  },
  "wings_chi_17": {
    "url": "/shaiya/wings_chi_17.bin",
    "scale": 0.766,
    "offsetY": -0.159,
    "offsetZ": 0.03,
    "accentHex": "#fb923c"
  },
  "wings_china_01": {
    "url": "/shaiya/wings_china_01.bin",
    "scale": 0.69,
    "offsetY": -0.026,
    "offsetZ": 0.03,
    "accentHex": "#eab308"
  },
  "wings_china_02": {
    "url": "/shaiya/wings_china_02.bin",
    "scale": 0.928,
    "offsetY": -0.264,
    "offsetZ": 0.03,
    "accentHex": "#10b981"
  },
  "wings_china_03": {
    "url": "/shaiya/wings_china_03.bin",
    "scale": 0.926,
    "offsetY": -0.166,
    "offsetZ": 0.03,
    "accentHex": "#ec4899"
  },
  "wings_china_04": {
    "url": "/shaiya/wings_china_04.bin",
    "scale": 0.913,
    "offsetY": -0.181,
    "offsetZ": 0.03,
    "accentHex": "#6366f1"
  },
  "wings_china_05": {
    "url": "/shaiya/wings_china_05.bin",
    "scale": 0.58,
    "offsetY": -0.141,
    "offsetZ": 0.03,
    "accentHex": "#14b8a6"
  },
  "wings_china_06": {
    "url": "/shaiya/wings_china_06.bin",
    "scale": 0.842,
    "offsetY": 0.038,
    "offsetZ": 0.03,
    "accentHex": "#f59e0b"
  },
  "wings_china_07": {
    "url": "/shaiya/wings_china_07.bin",
    "scale": 0.986,
    "offsetY": -0.064,
    "offsetZ": 0.03,
    "accentHex": "#e2e8f0"
  },
  "wings_china_08": {
    "url": "/shaiya/wings_china_08.bin",
    "scale": 0.811,
    "offsetY": -0.016,
    "offsetZ": 0.03,
    "accentHex": "#22d3ee"
  },
  "wings_china_09": {
    "url": "/shaiya/wings_china_09.bin",
    "scale": 0.953,
    "offsetY": 0.001,
    "offsetZ": 0.03,
    "accentHex": "#f97316"
  },
  "wings_china_10": {
    "url": "/shaiya/wings_china_10.bin",
    "scale": 0.825,
    "offsetY": -0.019,
    "offsetZ": 0.03,
    "accentHex": "#f43f5e"
  },
  "wings_dragon_10": {
    "url": "/shaiya/wings_dragon_10.bin",
    "scale": 0.825,
    "offsetY": -0.019,
    "offsetZ": 0.03,
    "accentHex": "#e2e8f0"
  },
  "wings_dragon_11": {
    "url": "/shaiya/wings_dragon_11.bin",
    "scale": 1.15,
    "offsetY": 0.28,
    "offsetZ": 0.03,
    "accentHex": "#22d3ee"
  },
  "wings_dragon_12": {
    "url": "/shaiya/wings_dragon_12.bin",
    "scale": 0.729,
    "offsetY": -0.12,
    "offsetZ": 0.03,
    "accentHex": "#f97316"
  },
  "wings_dragon_2": {
    "url": "/shaiya/wings_dragon_2.bin",
    "scale": 0.856,
    "offsetY": 0.0,
    "offsetZ": 0.03,
    "accentHex": "#38bdf8"
  },
  "wings_dragon_3": {
    "url": "/shaiya/wings_dragon_3.bin",
    "scale": 0.926,
    "offsetY": -0.166,
    "offsetZ": 0.03,
    "accentHex": "#a855f7"
  },
  "wings_dragon_4": {
    "url": "/shaiya/wings_dragon_4.bin",
    "scale": 0.913,
    "offsetY": -0.181,
    "offsetZ": 0.03,
    "accentHex": "#eab308"
  },
  "wings_dragon_5": {
    "url": "/shaiya/wings_dragon_5.bin",
    "scale": 0.58,
    "offsetY": -0.141,
    "offsetZ": 0.03,
    "accentHex": "#10b981"
  },
  "wings_dragon_6": {
    "url": "/shaiya/wings_dragon_6.bin",
    "scale": 0.842,
    "offsetY": 0.038,
    "offsetZ": 0.03,
    "accentHex": "#ec4899"
  },
  "wings_dragon_7": {
    "url": "/shaiya/wings_dragon_7.bin",
    "scale": 0.986,
    "offsetY": -0.064,
    "offsetZ": 0.03,
    "accentHex": "#6366f1"
  },
  "wings_dragon_8": {
    "url": "/shaiya/wings_dragon_8.bin",
    "scale": 0.811,
    "offsetY": -0.016,
    "offsetZ": 0.03,
    "accentHex": "#14b8a6"
  },
  "wings_dragon_9": {
    "url": "/shaiya/wings_dragon_9.bin",
    "scale": 0.953,
    "offsetY": 0.001,
    "offsetZ": 0.03,
    "accentHex": "#f59e0b"
  },
  "wings_herra": {
    "url": "/shaiya/wings_herra.bin",
    "scale": 0.766,
    "offsetY": -0.159,
    "offsetZ": 0.03,
    "accentHex": "#fb923c"
  },
  "wings_lila_fant": {
    "url": "/shaiya/wings_lila_fant.bin",
    "scale": 0.867,
    "offsetY": 0.253,
    "offsetZ": 0.03,
    "accentHex": "#c084fc"
  },
  "wings_lucifer": {
    "url": "/shaiya/wings_lucifer.bin",
    "scale": 1.15,
    "offsetY": 0.28,
    "offsetZ": 0.03,
    "accentHex": "#c084fc"
  },
  "wings_ovi": {
    "url": "/shaiya/wings_ovi.bin",
    "scale": 0.54,
    "offsetY": -0.928,
    "offsetZ": 0.055,
    "accentHex": "#fef08a"
  },
  "wings_realeza": {
    "url": "/shaiya/wings_realeza.bin",
    "scale": 0.838,
    "offsetY": 0.023,
    "offsetZ": 0.03,
    "accentHex": "#facc15"
  },
  "wings_rojas_dem": {
    "url": "/shaiya/wings_rojas_dem.bin",
    "scale": 0.652,
    "offsetY": -0.211,
    "offsetZ": 0.03,
    "accentHex": "#dc2626"
  },
  "wings_verde_fant": {
    "url": "/shaiya/wings_verde_fant.bin",
    "scale": 0.92,
    "offsetY": -0.102,
    "offsetZ": 0.03,
    "accentHex": "#4ade80"
  },
  "wings_wing_02": {
    "url": "/shaiya/wings_wing_02.bin",
    "scale": 0.928,
    "offsetY": -0.264,
    "offsetZ": 0.03,
    "accentHex": "#f472b6"
  },
  "wings_wing_11": {
    "url": "/shaiya/wings_wing_11.bin",
    "scale": 0.967,
    "offsetY": -0.95,
    "offsetZ": 0.055,
    "accentHex": "#fde047"
  },
  "wings_wing_12": {
    "url": "/shaiya/wings_wing_12.bin",
    "scale": 0.928,
    "offsetY": -0.264,
    "offsetZ": 0.03,
    "accentHex": "#38bdf8"
  },
  "wings_wing_13": {
    "url": "/shaiya/wings_wing_13.bin",
    "scale": 0.926,
    "offsetY": -0.166,
    "offsetZ": 0.03,
    "accentHex": "#a78bfa"
  }
};

export const EXTRA_PET_SPECS: Record<ExtraPetId, PetModelSpec> = {
  "pet_m_1": {
    "url": "/shaiya/pet_m_1.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.007,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_2": {
    "url": "/shaiya/pet_m_2.bin",
    "scale": 0.487,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_3": {
    "url": "/shaiya/pet_m_3.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_4": {
    "url": "/shaiya/pet_m_4.bin",
    "scale": 0.593,
    "flying": false,
    "groundY": 0.003,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_5": {
    "url": "/shaiya/pet_m_5.bin",
    "scale": 0.446,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_6": {
    "url": "/shaiya/pet_m_6.bin",
    "scale": 0.434,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_7": {
    "url": "/shaiya/pet_m_7.bin",
    "scale": 0.156,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_8": {
    "url": "/shaiya/pet_m_8.bin",
    "scale": 0.156,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_9": {
    "url": "/shaiya/pet_m_9.bin",
    "scale": 0.156,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_10": {
    "url": "/shaiya/pet_m_10.bin",
    "scale": 0.156,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_11": {
    "url": "/shaiya/pet_m_11.bin",
    "scale": 0.32,
    "flying": false,
    "groundY": 0.01,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_12": {
    "url": "/shaiya/pet_m_12.bin",
    "scale": 0.308,
    "flying": false,
    "groundY": 0.005,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_13": {
    "url": "/shaiya/pet_m_13.bin",
    "scale": 0.944,
    "flying": false,
    "groundY": 0.182,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_14": {
    "url": "/shaiya/pet_m_14.bin",
    "scale": 0.439,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_15": {
    "url": "/shaiya/pet_m_15.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_16": {
    "url": "/shaiya/pet_m_16.bin",
    "scale": 0.408,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_17": {
    "url": "/shaiya/pet_m_17.bin",
    "scale": 0.374,
    "flying": false,
    "groundY": 0.003,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_18": {
    "url": "/shaiya/pet_m_18.bin",
    "scale": 0.469,
    "flying": true,
    "groundY": 0.534,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#a855f7"
  },
  "pet_m_19": {
    "url": "/shaiya/pet_m_19.bin",
    "scale": 0.304,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_20": {
    "url": "/shaiya/pet_m_20.bin",
    "scale": 0.153,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_21": {
    "url": "/shaiya/pet_m_21.bin",
    "scale": 0.408,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_22": {
    "url": "/shaiya/pet_m_22.bin",
    "scale": 0.299,
    "flying": false,
    "groundY": 0.014,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_23": {
    "url": "/shaiya/pet_m_23.bin",
    "scale": 0.301,
    "flying": false,
    "groundY": 0.002,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_24": {
    "url": "/shaiya/pet_m_24.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_25": {
    "url": "/shaiya/pet_m_25.bin",
    "scale": 0.313,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_26": {
    "url": "/shaiya/pet_m_26.bin",
    "scale": 0.26,
    "flying": false,
    "groundY": 0.009,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_27": {
    "url": "/shaiya/pet_m_27.bin",
    "scale": 0.328,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_28": {
    "url": "/shaiya/pet_m_28.bin",
    "scale": 0.469,
    "flying": false,
    "groundY": 0.002,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_29": {
    "url": "/shaiya/pet_m_29.bin",
    "scale": 0.559,
    "flying": false,
    "groundY": 0.003,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_30": {
    "url": "/shaiya/pet_m_30.bin",
    "scale": 0.685,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_31": {
    "url": "/shaiya/pet_m_31.bin",
    "scale": 0.685,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_32": {
    "url": "/shaiya/pet_m_32.bin",
    "scale": 0.685,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_33": {
    "url": "/shaiya/pet_m_33.bin",
    "scale": 0.136,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_34": {
    "url": "/shaiya/pet_m_34.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_35": {
    "url": "/shaiya/pet_m_35.bin",
    "scale": 0.534,
    "flying": false,
    "groundY": 0.01,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_36": {
    "url": "/shaiya/pet_m_36.bin",
    "scale": 0.702,
    "flying": false,
    "groundY": 0.246,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_37": {
    "url": "/shaiya/pet_m_37.bin",
    "scale": 0.457,
    "flying": false,
    "groundY": 0.005,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_38": {
    "url": "/shaiya/pet_m_38.bin",
    "scale": 0.356,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_39": {
    "url": "/shaiya/pet_m_39.bin",
    "scale": 0.465,
    "flying": false,
    "groundY": 0.027,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_40": {
    "url": "/shaiya/pet_m_40.bin",
    "scale": 0.32,
    "flying": false,
    "groundY": 0.01,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_41": {
    "url": "/shaiya/pet_m_41.bin",
    "scale": 0.34,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_42": {
    "url": "/shaiya/pet_m_42.bin",
    "scale": 0.387,
    "flying": true,
    "groundY": 0.373,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#a855f7"
  },
  "pet_m_43": {
    "url": "/shaiya/pet_m_43.bin",
    "scale": 0.315,
    "flying": true,
    "groundY": 0.5,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#4ade80"
  },
  "pet_m_44": {
    "url": "/shaiya/pet_m_44.bin",
    "scale": 0.404,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_45": {
    "url": "/shaiya/pet_m_45.bin",
    "scale": 0.208,
    "flying": false,
    "groundY": 0.002,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_46": {
    "url": "/shaiya/pet_m_46.bin",
    "scale": 0.311,
    "flying": false,
    "groundY": 0.109,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_47": {
    "url": "/shaiya/pet_m_47.bin",
    "scale": 0.369,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_48": {
    "url": "/shaiya/pet_m_48.bin",
    "scale": 0.319,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_49": {
    "url": "/shaiya/pet_m_49.bin",
    "scale": 0.179,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_50": {
    "url": "/shaiya/pet_m_50.bin",
    "scale": 0.179,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_51": {
    "url": "/shaiya/pet_m_51.bin",
    "scale": 0.179,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_52": {
    "url": "/shaiya/pet_m_52.bin",
    "scale": 0.323,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_53": {
    "url": "/shaiya/pet_m_53.bin",
    "scale": 0.258,
    "flying": false,
    "groundY": 0.017,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_54": {
    "url": "/shaiya/pet_m_54.bin",
    "scale": 0.676,
    "flying": false,
    "groundY": 0.003,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_55": {
    "url": "/shaiya/pet_m_55.bin",
    "scale": 0.676,
    "flying": false,
    "groundY": 0.003,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_56": {
    "url": "/shaiya/pet_m_56.bin",
    "scale": 0.548,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_57": {
    "url": "/shaiya/pet_m_57.bin",
    "scale": 0.548,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_58": {
    "url": "/shaiya/pet_m_58.bin",
    "scale": 0.548,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_59": {
    "url": "/shaiya/pet_m_59.bin",
    "scale": 0.347,
    "flying": false,
    "groundY": 0.007,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_61": {
    "url": "/shaiya/pet_m_61.bin",
    "scale": 0.301,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_62": {
    "url": "/shaiya/pet_m_62.bin",
    "scale": 0.476,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_63": {
    "url": "/shaiya/pet_m_63.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_64": {
    "url": "/shaiya/pet_m_64.bin",
    "scale": 0.392,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_65": {
    "url": "/shaiya/pet_m_65.bin",
    "scale": 0.395,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_66": {
    "url": "/shaiya/pet_m_66.bin",
    "scale": 0.47,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_67": {
    "url": "/shaiya/pet_m_67.bin",
    "scale": 0.426,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_68": {
    "url": "/shaiya/pet_m_68.bin",
    "scale": 0.403,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_69": {
    "url": "/shaiya/pet_m_69.bin",
    "scale": 0.403,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_70": {
    "url": "/shaiya/pet_m_70.bin",
    "scale": 0.434,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_71": {
    "url": "/shaiya/pet_m_71.bin",
    "scale": 0.419,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_72": {
    "url": "/shaiya/pet_m_72.bin",
    "scale": 0.528,
    "flying": false,
    "groundY": 0.003,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_73": {
    "url": "/shaiya/pet_m_73.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_74": {
    "url": "/shaiya/pet_m_74.bin",
    "scale": 0.658,
    "flying": false,
    "groundY": 0.019,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_75": {
    "url": "/shaiya/pet_m_75.bin",
    "scale": 0.131,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_76": {
    "url": "/shaiya/pet_m_76.bin",
    "scale": 0.582,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_77": {
    "url": "/shaiya/pet_m_77.bin",
    "scale": 0.325,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_78": {
    "url": "/shaiya/pet_m_78.bin",
    "scale": 0.12,
    "flying": false,
    "groundY": 0.027,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_79": {
    "url": "/shaiya/pet_m_79.bin",
    "scale": 0.758,
    "flying": false,
    "groundY": 0.008,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_80": {
    "url": "/shaiya/pet_m_80.bin",
    "scale": 0.416,
    "flying": false,
    "groundY": 0.017,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_81": {
    "url": "/shaiya/pet_m_81.bin",
    "scale": 0.444,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_82": {
    "url": "/shaiya/pet_m_82.bin",
    "scale": 0.244,
    "flying": true,
    "groundY": 0.606,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#a855f7"
  },
  "pet_m_83": {
    "url": "/shaiya/pet_m_83.bin",
    "scale": 0.346,
    "flying": true,
    "groundY": 0.384,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#4ade80"
  },
  "pet_m_84": {
    "url": "/shaiya/pet_m_84.bin",
    "scale": 0.422,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_85": {
    "url": "/shaiya/pet_m_85.bin",
    "scale": 0.057,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_86": {
    "url": "/shaiya/pet_m_86.bin",
    "scale": 0.05,
    "flying": false,
    "groundY": 0.007,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_87": {
    "url": "/shaiya/pet_m_87.bin",
    "scale": 0.13,
    "flying": false,
    "groundY": 0.002,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_88": {
    "url": "/shaiya/pet_m_88.bin",
    "scale": 0.308,
    "flying": false,
    "groundY": 0.005,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_89": {
    "url": "/shaiya/pet_m_89.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.007,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_90": {
    "url": "/shaiya/pet_m_90.bin",
    "scale": 0.206,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_91": {
    "url": "/shaiya/pet_m_91.bin",
    "scale": 0.225,
    "flying": true,
    "groundY": 0.528,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#4ade80"
  },
  "pet_m_92": {
    "url": "/shaiya/pet_m_92.bin",
    "scale": 0.313,
    "flying": false,
    "groundY": 0.067,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_93": {
    "url": "/shaiya/pet_m_93.bin",
    "scale": 0.41,
    "flying": false,
    "groundY": 0.005,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_94": {
    "url": "/shaiya/pet_m_94.bin",
    "scale": 0.23,
    "flying": false,
    "groundY": 0.025,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_95": {
    "url": "/shaiya/pet_m_95.bin",
    "scale": 0.248,
    "flying": false,
    "groundY": 0.049,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_96": {
    "url": "/shaiya/pet_m_96.bin",
    "scale": 0.271,
    "flying": false,
    "groundY": 0.002,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_97": {
    "url": "/shaiya/pet_m_97.bin",
    "scale": 0.255,
    "flying": false,
    "groundY": 0.01,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_98": {
    "url": "/shaiya/pet_m_98.bin",
    "scale": 0.242,
    "flying": false,
    "groundY": 0.027,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_99": {
    "url": "/shaiya/pet_m_99.bin",
    "scale": 0.658,
    "flying": false,
    "groundY": 0.019,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_100": {
    "url": "/shaiya/pet_m_100.bin",
    "scale": 0.214,
    "flying": false,
    "groundY": 0.011,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_101": {
    "url": "/shaiya/pet_m_101.bin",
    "scale": 0.485,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_102": {
    "url": "/shaiya/pet_m_102.bin",
    "scale": 0.298,
    "flying": false,
    "groundY": 0.001,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_103": {
    "url": "/shaiya/pet_m_103.bin",
    "scale": 0.291,
    "flying": false,
    "groundY": 0.012,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_104": {
    "url": "/shaiya/pet_m_104.bin",
    "scale": 0.469,
    "flying": true,
    "groundY": 0.534,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_105": {
    "url": "/shaiya/pet_m_105.bin",
    "scale": 0.202,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_106": {
    "url": "/shaiya/pet_m_106.bin",
    "scale": 0.95,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_107": {
    "url": "/shaiya/pet_m_107.bin",
    "scale": 0.374,
    "flying": false,
    "groundY": 0.003,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_108": {
    "url": "/shaiya/pet_m_108.bin",
    "scale": 0.32,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_109": {
    "url": "/shaiya/pet_m_109.bin",
    "scale": 0.469,
    "flying": true,
    "groundY": 0.534,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#f472b6"
  },
  "pet_m_111": {
    "url": "/shaiya/pet_m_111.bin",
    "scale": 0.822,
    "flying": true,
    "groundY": 0.37,
    "hoverAmp": 0.08,
    "hoverFreq": 3.0,
    "accentHex": "#ef4444"
  },
  "pet_m_112": {
    "url": "/shaiya/pet_m_112.bin",
    "scale": 0.417,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_113": {
    "url": "/shaiya/pet_m_113.bin",
    "scale": 0.488,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_114": {
    "url": "/shaiya/pet_m_114.bin",
    "scale": 0.453,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_115": {
    "url": "/shaiya/pet_m_115.bin",
    "scale": 0.632,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  },
  "pet_m_116": {
    "url": "/shaiya/pet_m_116.bin",
    "scale": 0.436,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#facc15"
  },
  "pet_m_117": {
    "url": "/shaiya/pet_m_117.bin",
    "scale": 0.391,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#f472b6"
  },
  "pet_m_118": {
    "url": "/shaiya/pet_m_118.bin",
    "scale": 0.338,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#94a3b8"
  },
  "pet_m_119": {
    "url": "/shaiya/pet_m_119.bin",
    "scale": 0.342,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#ef4444"
  },
  "pet_m_120": {
    "url": "/shaiya/pet_m_120.bin",
    "scale": 0.476,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#22d3ee"
  },
  "pet_m_121": {
    "url": "/shaiya/pet_m_121.bin",
    "scale": 0.392,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#fb923c"
  },
  "pet_m_122": {
    "url": "/shaiya/pet_m_122.bin",
    "scale": 0.395,
    "flying": false,
    "groundY": 0.0,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#a855f7"
  },
  "pet_m_123": {
    "url": "/shaiya/pet_m_123.bin",
    "scale": 0.47,
    "flying": false,
    "groundY": 0.004,
    "hoverAmp": 0.0,
    "hoverFreq": 0.0,
    "accentHex": "#4ade80"
  }
};

export const EXTRA_MOUNT_SPECS: Record<ExtraMountId, MountModelSpec> = {
  "mount_de_0": {
    "url": "/shaiya/mount_de_0.bin",
    "scale": 0.791,
    "groundY": 0.037,
    "saddleY": 1.26,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.634,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_de_1": {
    "url": "/shaiya/mount_de_1.bin",
    "scale": 0.732,
    "groundY": 0.002,
    "saddleY": 1.34,
    "seatZ": 0,
    "saddleBone": 17,
    "saddleOffsetY": 0.195,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_de_10": {
    "url": "/shaiya/mount_de_10.bin",
    "scale": 0.76,
    "groundY": 0.003,
    "saddleY": 1.317,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.631,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_de_11": {
    "url": "/shaiya/mount_de_11.bin",
    "scale": 0.92,
    "groundY": 0.008,
    "saddleY": 0.106,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.013,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_de_12": {
    "url": "/shaiya/mount_de_12.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.553,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.672,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_de_13": {
    "url": "/shaiya/mount_de_13.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.553,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.672,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_de_16": {
    "url": "/shaiya/mount_de_16.bin",
    "scale": 0.839,
    "groundY": 0.005,
    "saddleY": 1.737,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.711,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_de_17": {
    "url": "/shaiya/mount_de_17.bin",
    "scale": 0.8,
    "groundY": 0.009,
    "saddleY": 1.118,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": -0.12,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.7,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_de_19": {
    "url": "/shaiya/mount_de_19.bin",
    "scale": 0.686,
    "groundY": 0.025,
    "saddleY": 1.34,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.531,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_de_2": {
    "url": "/shaiya/mount_de_2.bin",
    "scale": 0.72,
    "groundY": 0.034,
    "saddleY": 1.26,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.791,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_de_20": {
    "url": "/shaiya/mount_de_20.bin",
    "scale": 0.699,
    "groundY": 0.1,
    "saddleY": 1.339,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.565,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_de_3": {
    "url": "/shaiya/mount_de_3.bin",
    "scale": 0.732,
    "groundY": 0.002,
    "saddleY": 1.34,
    "seatZ": 0,
    "saddleBone": 17,
    "saddleOffsetY": 0.195,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_de_4": {
    "url": "/shaiya/mount_de_4.bin",
    "scale": 0.686,
    "groundY": 0.025,
    "saddleY": 1.34,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.531,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_de_5": {
    "url": "/shaiya/mount_de_5.bin",
    "scale": 0.699,
    "groundY": 0.1,
    "saddleY": 1.339,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.565,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_de_6": {
    "url": "/shaiya/mount_de_6.bin",
    "scale": 0.92,
    "groundY": 0.008,
    "saddleY": 0.106,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.013,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_de_7": {
    "url": "/shaiya/mount_de_7.bin",
    "scale": 0.76,
    "groundY": 0.003,
    "saddleY": 1.347,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.67,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_de_8": {
    "url": "/shaiya/mount_de_8.bin",
    "scale": 0.699,
    "groundY": 0.1,
    "saddleY": 1.339,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.565,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_de_9": {
    "url": "/shaiya/mount_de_9.bin",
    "scale": 0.92,
    "groundY": 0.008,
    "saddleY": 0.106,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.013,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_el_0": {
    "url": "/shaiya/mount_el_0.bin",
    "scale": 1.056,
    "groundY": 0.005,
    "saddleY": 1.26,
    "seatZ": -0.147,
    "saddleBone": 3,
    "saddleOffsetY": 0.19,
    "saddleOffsetZ": -0.139,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_el_1": {
    "url": "/shaiya/mount_el_1.bin",
    "scale": 1.0,
    "groundY": 0.055,
    "saddleY": 1.261,
    "seatZ": -0.121,
    "saddleBone": 3,
    "saddleOffsetY": 0.161,
    "saddleOffsetZ": -0.122,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_el_10": {
    "url": "/shaiya/mount_el_10.bin",
    "scale": 0.729,
    "groundY": 0.006,
    "saddleY": 1.555,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.772,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_el_11": {
    "url": "/shaiya/mount_el_11.bin",
    "scale": 0.92,
    "groundY": 0.008,
    "saddleY": 0.106,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.013,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_el_12": {
    "url": "/shaiya/mount_el_12.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.553,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.672,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_el_13": {
    "url": "/shaiya/mount_el_13.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.553,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.672,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_el_16": {
    "url": "/shaiya/mount_el_16.bin",
    "scale": 0.839,
    "groundY": 0.005,
    "saddleY": 1.737,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.711,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_el_17": {
    "url": "/shaiya/mount_el_17.bin",
    "scale": 0.8,
    "groundY": 0.042,
    "saddleY": 1.116,
    "seatZ": 0,
    "saddleBone": 19,
    "saddleOffsetY": 0.05,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.7,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_el_19": {
    "url": "/shaiya/mount_el_19.bin",
    "scale": 0.783,
    "groundY": 0.073,
    "saddleY": 1.259,
    "seatZ": 0,
    "saddleBone": 4,
    "saddleOffsetY": 0.459,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_el_2": {
    "url": "/shaiya/mount_el_2.bin",
    "scale": 1.021,
    "groundY": 0.005,
    "saddleY": 1.26,
    "seatZ": 0.283,
    "saddleBone": 4,
    "saddleOffsetY": 0.242,
    "saddleOffsetZ": 0.278,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_el_20": {
    "url": "/shaiya/mount_el_20.bin",
    "scale": 0.76,
    "groundY": 0.007,
    "saddleY": 1.525,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.596,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_el_3": {
    "url": "/shaiya/mount_el_3.bin",
    "scale": 0.931,
    "groundY": 0.051,
    "saddleY": 1.261,
    "seatZ": -0.097,
    "saddleBone": 3,
    "saddleOffsetY": 0.255,
    "saddleOffsetZ": -0.104,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_el_4": {
    "url": "/shaiya/mount_el_4.bin",
    "scale": 0.941,
    "groundY": 0.088,
    "saddleY": 1.26,
    "seatZ": -0.097,
    "saddleBone": 3,
    "saddleOffsetY": 0.237,
    "saddleOffsetZ": -0.104,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_el_5": {
    "url": "/shaiya/mount_el_5.bin",
    "scale": 0.76,
    "groundY": 0.007,
    "saddleY": 1.272,
    "seatZ": 0.013,
    "saddleBone": 1,
    "saddleOffsetY": 0.639,
    "saddleOffsetZ": 0.017,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_el_6": {
    "url": "/shaiya/mount_el_6.bin",
    "scale": 0.92,
    "groundY": 0.008,
    "saddleY": 0.106,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.013,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_el_7": {
    "url": "/shaiya/mount_el_7.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.553,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.672,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_el_8": {
    "url": "/shaiya/mount_el_8.bin",
    "scale": 0.76,
    "groundY": 0.007,
    "saddleY": 1.231,
    "seatZ": 0.266,
    "saddleBone": 3,
    "saddleOffsetY": 0.21,
    "saddleOffsetZ": 0.35,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_el_9": {
    "url": "/shaiya/mount_el_9.bin",
    "scale": 0.92,
    "groundY": 0.008,
    "saddleY": 0.106,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.013,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_hu_0": {
    "url": "/shaiya/mount_hu_0.bin",
    "scale": 0.914,
    "groundY": 0.003,
    "saddleY": 1.377,
    "seatZ": -0.183,
    "saddleBone": 3,
    "saddleOffsetY": 0.144,
    "saddleOffsetZ": -0.2,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_hu_1": {
    "url": "/shaiya/mount_hu_1.bin",
    "scale": 0.797,
    "groundY": -0.001,
    "saddleY": 1.243,
    "seatZ": 0.083,
    "saddleBone": 4,
    "saddleOffsetY": 0.226,
    "saddleOffsetZ": 0.104,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_hu_10": {
    "url": "/shaiya/mount_hu_10.bin",
    "scale": 0.729,
    "groundY": 0.006,
    "saddleY": 1.291,
    "seatZ": 0.136,
    "saddleBone": 3,
    "saddleOffsetY": 0.409,
    "saddleOffsetZ": 0.186,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_hu_11": {
    "url": "/shaiya/mount_hu_11.bin",
    "scale": 0.92,
    "groundY": 0.087,
    "saddleY": 0.115,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.002,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_hu_12": {
    "url": "/shaiya/mount_hu_12.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.314,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.394,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_hu_13": {
    "url": "/shaiya/mount_hu_13.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.314,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.394,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_hu_16": {
    "url": "/shaiya/mount_hu_16.bin",
    "scale": 0.839,
    "groundY": 0.005,
    "saddleY": 1.737,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.711,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_hu_17": {
    "url": "/shaiya/mount_hu_17.bin",
    "scale": 0.8,
    "groundY": 0.042,
    "saddleY": 1.116,
    "seatZ": 0,
    "saddleBone": 19,
    "saddleOffsetY": 0.05,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.7,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_hu_19": {
    "url": "/shaiya/mount_hu_19.bin",
    "scale": 0.811,
    "groundY": 0.008,
    "saddleY": 1.67,
    "seatZ": 0,
    "saddleBone": 4,
    "saddleOffsetY": 0.775,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_hu_2": {
    "url": "/shaiya/mount_hu_2.bin",
    "scale": 0.914,
    "groundY": 0.003,
    "saddleY": 1.378,
    "seatZ": 0.095,
    "saddleBone": 4,
    "saddleOffsetY": 0.17,
    "saddleOffsetZ": 0.104,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_hu_20": {
    "url": "/shaiya/mount_hu_20.bin",
    "scale": 0.688,
    "groundY": 0.01,
    "saddleY": 1.497,
    "seatZ": 0,
    "saddleBone": 4,
    "saddleOffsetY": 0.83,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_hu_3": {
    "url": "/shaiya/mount_hu_3.bin",
    "scale": 0.799,
    "groundY": -0.001,
    "saddleY": 1.26,
    "seatZ": 0.073,
    "saddleBone": 4,
    "saddleOffsetY": 0.244,
    "saddleOffsetZ": 0.091,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_hu_4": {
    "url": "/shaiya/mount_hu_4.bin",
    "scale": 0.811,
    "groundY": 0.008,
    "saddleY": 1.267,
    "seatZ": 0.085,
    "saddleBone": 4,
    "saddleOffsetY": 0.278,
    "saddleOffsetZ": 0.104,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_hu_5": {
    "url": "/shaiya/mount_hu_5.bin",
    "scale": 0.8,
    "groundY": 0.011,
    "saddleY": 1.26,
    "seatZ": 0.191,
    "saddleBone": 4,
    "saddleOffsetY": 0.23,
    "saddleOffsetZ": 0.238,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_hu_6": {
    "url": "/shaiya/mount_hu_6.bin",
    "scale": 0.92,
    "groundY": 0.02,
    "saddleY": 0.115,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.002,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_hu_7": {
    "url": "/shaiya/mount_hu_7.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.314,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.394,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_hu_8": {
    "url": "/shaiya/mount_hu_8.bin",
    "scale": 0.8,
    "groundY": 0.011,
    "saddleY": 1.26,
    "seatZ": 0.12,
    "saddleBone": 4,
    "saddleOffsetY": 0.23,
    "saddleOffsetZ": 0.15,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_hu_9": {
    "url": "/shaiya/mount_hu_9.bin",
    "scale": 0.92,
    "groundY": 0.087,
    "saddleY": 0.115,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.002,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_pegasus_flamingstar": {
    "url": "/shaiya/mount_pegasus_flamingstar.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.76,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.48,
      0.16
    ]
  },
  "mount_pegasus_halloween": {
    "url": "/shaiya/mount_pegasus_halloween.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.76,
    "accentHex": "#fb923c",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_pegasus_pinkpearl": {
    "url": "/shaiya/mount_pegasus_pinkpearl.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.76,
    "accentHex": "#f472b6",
    "rgb": [
      0.96,
      0.48,
      0.72
    ]
  },
  "mount_pegasus_skydancer": {
    "url": "/shaiya/mount_pegasus_skydancer.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.76,
    "accentHex": "#38bdf8",
    "rgb": [
      0.32,
      0.78,
      1.0
    ]
  },
  "mount_pegasus_starburst": {
    "url": "/shaiya/mount_pegasus_starburst.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.76,
    "accentHex": "#facc15",
    "rgb": [
      1.0,
      0.85,
      0.28
    ]
  },
  "mount_star_black": {
    "url": "/shaiya/mount_star_black.bin",
    "scale": 0.46,
    "groundY": 0.34,
    "saddleY": 1.86,
    "seatZ": 0,
    "saddleBone": 20,
    "saddleOffsetY": 0.04,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.78,
    "accentHex": "#c084fc",
    "rgb": [
      0.75,
      0.45,
      1.0
    ]
  },
  "mount_star_white": {
    "url": "/shaiya/mount_star_white.bin",
    "scale": 0.72,
    "groundY": -0.886,
    "saddleY": 1.335,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.585,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.78,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.92,
      0.96,
      1.0
    ]
  },
  "mount_unicorn_black": {
    "url": "/shaiya/mount_unicorn_black.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.72,
    "accentHex": "#a855f7",
    "rgb": [
      0.72,
      0.38,
      1.0
    ]
  },
  "mount_v_103": {
    "url": "/shaiya/mount_v_103.bin",
    "scale": 0.86,
    "groundY": -0.143,
    "saddleY": 1.184,
    "seatZ": -0.258,
    "saddleBone": 40,
    "saddleOffsetY": 0.435,
    "saddleOffsetZ": -0.3,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_104": {
    "url": "/shaiya/mount_v_104.bin",
    "scale": 0.68,
    "groundY": 0.212,
    "saddleY": 1.268,
    "seatZ": -0.102,
    "saddleBone": 40,
    "saddleOffsetY": 1.353,
    "saddleOffsetZ": -0.15,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_107": {
    "url": "/shaiya/mount_v_107.bin",
    "scale": 0.803,
    "groundY": 0.001,
    "saddleY": 1.379,
    "seatZ": -0.04,
    "saddleBone": 2,
    "saddleOffsetY": 0.375,
    "saddleOffsetZ": -0.05,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_11": {
    "url": "/shaiya/mount_v_11.bin",
    "scale": 0.92,
    "groundY": 0.024,
    "saddleY": 0.115,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.002,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_12": {
    "url": "/shaiya/mount_v_12.bin",
    "scale": 0.86,
    "groundY": 0.009,
    "saddleY": 1.331,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.394,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_13": {
    "url": "/shaiya/mount_v_13.bin",
    "scale": 0.86,
    "groundY": 0.009,
    "saddleY": 1.331,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.394,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_14": {
    "url": "/shaiya/mount_v_14.bin",
    "scale": 0.6,
    "groundY": -0.336,
    "saddleY": 1.781,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 1.024,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_16": {
    "url": "/shaiya/mount_v_16.bin",
    "scale": 0.815,
    "groundY": 0.014,
    "saddleY": 1.628,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.714,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_17": {
    "url": "/shaiya/mount_v_17.bin",
    "scale": 0.8,
    "groundY": 0.042,
    "saddleY": 1.116,
    "seatZ": 0,
    "saddleBone": 19,
    "saddleOffsetY": 0.05,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.7,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_18": {
    "url": "/shaiya/mount_v_18.bin",
    "scale": 0.839,
    "groundY": 0.005,
    "saddleY": 1.723,
    "seatZ": 0.126,
    "saddleBone": 3,
    "saddleOffsetY": 0.694,
    "saddleOffsetZ": 0.15,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_19": {
    "url": "/shaiya/mount_v_19.bin",
    "scale": 0.809,
    "groundY": 0.001,
    "saddleY": 1.259,
    "seatZ": 0.084,
    "saddleBone": 4,
    "saddleOffsetY": 0.278,
    "saddleOffsetZ": 0.104,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_20": {
    "url": "/shaiya/mount_v_20.bin",
    "scale": 0.743,
    "groundY": 0.037,
    "saddleY": 1.259,
    "seatZ": 0.177,
    "saddleBone": 4,
    "saddleOffsetY": 0.23,
    "saddleOffsetZ": 0.238,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_21": {
    "url": "/shaiya/mount_v_21.bin",
    "scale": 0.6,
    "groundY": -0.336,
    "saddleY": 1.781,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 1.024,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_22": {
    "url": "/shaiya/mount_v_22.bin",
    "scale": 0.76,
    "groundY": 0.054,
    "saddleY": 1.506,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.426,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_23": {
    "url": "/shaiya/mount_v_23.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_24": {
    "url": "/shaiya/mount_v_24.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_25": {
    "url": "/shaiya/mount_v_25.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_26": {
    "url": "/shaiya/mount_v_26.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_27": {
    "url": "/shaiya/mount_v_27.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_28": {
    "url": "/shaiya/mount_v_28.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_29": {
    "url": "/shaiya/mount_v_29.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_30": {
    "url": "/shaiya/mount_v_30.bin",
    "scale": 0.92,
    "groundY": 0.088,
    "saddleY": 0.183,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.047,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_31": {
    "url": "/shaiya/mount_v_31.bin",
    "scale": 0.88,
    "groundY": -0.076,
    "saddleY": 0.998,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.466,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_32": {
    "url": "/shaiya/mount_v_32.bin",
    "scale": 0.88,
    "groundY": -0.076,
    "saddleY": 0.998,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.466,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_33": {
    "url": "/shaiya/mount_v_33.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.76,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_34": {
    "url": "/shaiya/mount_v_34.bin",
    "scale": 0.78,
    "groundY": -0.62,
    "saddleY": 1.35,
    "seatZ": 0.08,
    "saddleBone": 43,
    "saddleOffsetY": -0.09,
    "saddleOffsetZ": -0.06,
    "standingRider": false,
    "speedMult": 1.76,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_35": {
    "url": "/shaiya/mount_v_35.bin",
    "scale": 0.72,
    "groundY": -0.886,
    "saddleY": 1.296,
    "seatZ": -0.396,
    "saddleBone": 2,
    "saddleOffsetY": 0.459,
    "saddleOffsetZ": -0.55,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_36": {
    "url": "/shaiya/mount_v_36.bin",
    "scale": 0.46,
    "groundY": 0.34,
    "saddleY": 1.86,
    "seatZ": 0,
    "saddleBone": 20,
    "saddleOffsetY": 0.04,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.78,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_37": {
    "url": "/shaiya/mount_v_37.bin",
    "scale": 0.76,
    "groundY": 0.0,
    "saddleY": 1.428,
    "seatZ": 0.0,
    "saddleBone": 0,
    "saddleOffsetY": 1.006,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_38": {
    "url": "/shaiya/mount_v_38.bin",
    "scale": 0.909,
    "groundY": -0.898,
    "saddleY": 1.38,
    "seatZ": -0.455,
    "saddleBone": 1,
    "saddleOffsetY": 0.008,
    "saddleOffsetZ": -0.5,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_39": {
    "url": "/shaiya/mount_v_39.bin",
    "scale": 0.73,
    "groundY": 0.029,
    "saddleY": 1.261,
    "seatZ": 0.0,
    "saddleBone": 4,
    "saddleOffsetY": 0.296,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_40": {
    "url": "/shaiya/mount_v_40.bin",
    "scale": 0.828,
    "groundY": -0.007,
    "saddleY": 1.259,
    "seatZ": 0.207,
    "saddleBone": 3,
    "saddleOffsetY": 0.324,
    "saddleOffsetZ": 0.25,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_41": {
    "url": "/shaiya/mount_v_41.bin",
    "scale": 0.62,
    "groundY": 0.131,
    "saddleY": 1.381,
    "seatZ": 0.123,
    "saddleBone": 3,
    "saddleOffsetY": 0.409,
    "saddleOffsetZ": 0.2,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_42": {
    "url": "/shaiya/mount_v_42.bin",
    "scale": 0.6,
    "groundY": 0.119,
    "saddleY": 1.339,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.546,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_43": {
    "url": "/shaiya/mount_v_43.bin",
    "scale": 0.65,
    "groundY": 0.005,
    "saddleY": 1.341,
    "seatZ": 0.163,
    "saddleBone": 3,
    "saddleOffsetY": 0.57,
    "saddleOffsetZ": 0.25,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_44": {
    "url": "/shaiya/mount_v_44.bin",
    "scale": 0.62,
    "groundY": 0.011,
    "saddleY": 1.281,
    "seatZ": 0.062,
    "saddleBone": 1,
    "saddleOffsetY": 1.057,
    "saddleOffsetZ": 0.1,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_45": {
    "url": "/shaiya/mount_v_45.bin",
    "scale": 0.525,
    "groundY": 0.058,
    "saddleY": 1.339,
    "seatZ": 0.157,
    "saddleBone": 4,
    "saddleOffsetY": 0.449,
    "saddleOffsetZ": 0.3,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_46": {
    "url": "/shaiya/mount_v_46.bin",
    "scale": 0.471,
    "groundY": 0.092,
    "saddleY": 1.469,
    "seatZ": -0.047,
    "saddleBone": 8,
    "saddleOffsetY": -0.273,
    "saddleOffsetZ": -0.1,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_47": {
    "url": "/shaiya/mount_v_47.bin",
    "scale": 0.711,
    "groundY": -0.001,
    "saddleY": 1.73,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.673,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_48": {
    "url": "/shaiya/mount_v_48.bin",
    "scale": 0.736,
    "groundY": 0.012,
    "saddleY": 1.26,
    "seatZ": 0.662,
    "saddleBone": 1,
    "saddleOffsetY": 1.38,
    "saddleOffsetZ": 0.9,
    "standingRider": false,
    "speedMult": 1.72,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_49": {
    "url": "/shaiya/mount_v_49.bin",
    "scale": 0.736,
    "groundY": 0.012,
    "saddleY": 1.26,
    "seatZ": 0.662,
    "saddleBone": 1,
    "saddleOffsetY": 1.38,
    "saddleOffsetZ": 0.9,
    "standingRider": false,
    "speedMult": 1.72,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_5": {
    "url": "/shaiya/mount_v_5.bin",
    "scale": 0.743,
    "groundY": 0.037,
    "saddleY": 1.259,
    "seatZ": 0.177,
    "saddleBone": 4,
    "saddleOffsetY": 0.23,
    "saddleOffsetZ": 0.238,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_50": {
    "url": "/shaiya/mount_v_50.bin",
    "scale": 0.798,
    "groundY": 0.009,
    "saddleY": 1.261,
    "seatZ": 0.16,
    "saddleBone": 3,
    "saddleOffsetY": 0.405,
    "saddleOffsetZ": 0.2,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_51": {
    "url": "/shaiya/mount_v_51.bin",
    "scale": 0.62,
    "groundY": 0.021,
    "saddleY": 1.369,
    "seatZ": 0.0,
    "saddleBone": 5,
    "saddleOffsetY": 0.636,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_52": {
    "url": "/shaiya/mount_v_52.bin",
    "scale": 0.62,
    "groundY": 0.038,
    "saddleY": 1.263,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.659,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_53": {
    "url": "/shaiya/mount_v_53.bin",
    "scale": 0.62,
    "groundY": 0.038,
    "saddleY": 1.263,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.659,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_54": {
    "url": "/shaiya/mount_v_54.bin",
    "scale": 0.62,
    "groundY": 0.038,
    "saddleY": 1.263,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.659,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_55": {
    "url": "/shaiya/mount_v_55.bin",
    "scale": 0.62,
    "groundY": 0.038,
    "saddleY": 1.263,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.659,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_56": {
    "url": "/shaiya/mount_v_56.bin",
    "scale": 0.62,
    "groundY": 0.038,
    "saddleY": 1.263,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.659,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_57": {
    "url": "/shaiya/mount_v_57.bin",
    "scale": 0.711,
    "groundY": 0.03,
    "saddleY": 1.339,
    "seatZ": 0.178,
    "saddleBone": 3,
    "saddleOffsetY": 0.452,
    "saddleOffsetZ": 0.25,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_58": {
    "url": "/shaiya/mount_v_58.bin",
    "scale": 0.703,
    "groundY": -0.34,
    "saddleY": 1.381,
    "seatZ": 0.316,
    "saddleBone": 3,
    "saddleOffsetY": 0.286,
    "saddleOffsetZ": 0.45,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_59": {
    "url": "/shaiya/mount_v_59.bin",
    "scale": 0.738,
    "groundY": -0.761,
    "saddleY": 1.339,
    "seatZ": 0.0,
    "saddleBone": 4,
    "saddleOffsetY": 0.424,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_6": {
    "url": "/shaiya/mount_v_6.bin",
    "scale": 0.92,
    "groundY": 0.02,
    "saddleY": 0.115,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.002,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_60": {
    "url": "/shaiya/mount_v_60.bin",
    "scale": 0.794,
    "groundY": 0.0,
    "saddleY": 1.259,
    "seatZ": -0.556,
    "saddleBone": 30,
    "saddleOffsetY": 0.098,
    "saddleOffsetZ": -0.7,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_61": {
    "url": "/shaiya/mount_v_61.bin",
    "scale": 0.74,
    "groundY": 0.013,
    "saddleY": 1.261,
    "seatZ": 0,
    "saddleBone": 4,
    "saddleOffsetY": 0.451,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_62": {
    "url": "/shaiya/mount_v_62.bin",
    "scale": 0.76,
    "groundY": 0.004,
    "saddleY": 1.26,
    "seatZ": -0.152,
    "saddleBone": 2,
    "saddleOffsetY": 0.313,
    "saddleOffsetZ": -0.2,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_63": {
    "url": "/shaiya/mount_v_63.bin",
    "scale": 0.956,
    "groundY": -0.014,
    "saddleY": 1.26,
    "seatZ": 0.048,
    "saddleBone": 54,
    "saddleOffsetY": 0.024,
    "saddleOffsetZ": 0.05,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_64": {
    "url": "/shaiya/mount_v_64.bin",
    "scale": 0.645,
    "groundY": 0.019,
    "saddleY": 1.339,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.685,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_65": {
    "url": "/shaiya/mount_v_65.bin",
    "scale": 0.92,
    "groundY": -0.037,
    "saddleY": 1.104,
    "seatZ": 0.0,
    "saddleBone": 0,
    "saddleOffsetY": 0.14,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_66": {
    "url": "/shaiya/mount_v_66.bin",
    "scale": 0.695,
    "groundY": 0.031,
    "saddleY": 1.34,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.816,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_67": {
    "url": "/shaiya/mount_v_67.bin",
    "scale": 0.773,
    "groundY": -0.276,
    "saddleY": 1.261,
    "seatZ": 0.0,
    "saddleBone": 6,
    "saddleOffsetY": 0.453,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_68": {
    "url": "/shaiya/mount_v_68.bin",
    "scale": 0.455,
    "groundY": -0.052,
    "saddleY": 1.436,
    "seatZ": 0.068,
    "saddleBone": 4,
    "saddleOffsetY": 0.816,
    "saddleOffsetZ": 0.15,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_69": {
    "url": "/shaiya/mount_v_69.bin",
    "scale": 0.874,
    "groundY": 0.001,
    "saddleY": 1.483,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.502,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_70": {
    "url": "/shaiya/mount_v_70.bin",
    "scale": 0.874,
    "groundY": 0.001,
    "saddleY": 1.439,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.452,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_71": {
    "url": "/shaiya/mount_v_71.bin",
    "scale": 0.997,
    "groundY": 0.002,
    "saddleY": 1.26,
    "seatZ": 0.15,
    "saddleBone": 3,
    "saddleOffsetY": 0.237,
    "saddleOffsetZ": 0.15,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_72": {
    "url": "/shaiya/mount_v_72.bin",
    "scale": 0.997,
    "groundY": 0.002,
    "saddleY": 1.26,
    "seatZ": 0.15,
    "saddleBone": 3,
    "saddleOffsetY": 0.237,
    "saddleOffsetZ": 0.15,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_73": {
    "url": "/shaiya/mount_v_73.bin",
    "scale": 0.767,
    "groundY": 0.018,
    "saddleY": 1.26,
    "seatZ": 0.0,
    "saddleBone": 2,
    "saddleOffsetY": 0.193,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_74": {
    "url": "/shaiya/mount_v_74.bin",
    "scale": 0.547,
    "groundY": -0.021,
    "saddleY": 1.381,
    "seatZ": 0.657,
    "saddleBone": 5,
    "saddleOffsetY": 0.821,
    "saddleOffsetZ": 1.2,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_75": {
    "url": "/shaiya/mount_v_75.bin",
    "scale": 0.95,
    "groundY": 0.024,
    "saddleY": 1.261,
    "seatZ": 0.285,
    "saddleBone": 3,
    "saddleOffsetY": 0.311,
    "saddleOffsetZ": 0.3,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_76": {
    "url": "/shaiya/mount_v_76.bin",
    "scale": 0.95,
    "groundY": 0.024,
    "saddleY": 1.261,
    "seatZ": 0.285,
    "saddleBone": 3,
    "saddleOffsetY": 0.311,
    "saddleOffsetZ": 0.3,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_77": {
    "url": "/shaiya/mount_v_77.bin",
    "scale": 0.76,
    "groundY": -0.003,
    "saddleY": 1.366,
    "seatZ": -0.342,
    "saddleBone": 2,
    "saddleOffsetY": 0.462,
    "saddleOffsetZ": -0.45,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_78": {
    "url": "/shaiya/mount_v_78.bin",
    "scale": 0.76,
    "groundY": -0.003,
    "saddleY": 1.366,
    "seatZ": -0.342,
    "saddleBone": 2,
    "saddleOffsetY": 0.462,
    "saddleOffsetZ": -0.45,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_79": {
    "url": "/shaiya/mount_v_79.bin",
    "scale": 0.619,
    "groundY": 0.012,
    "saddleY": 1.38,
    "seatZ": 0,
    "saddleBone": 2,
    "saddleOffsetY": 1.134,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_80": {
    "url": "/shaiya/mount_v_80.bin",
    "scale": 0.939,
    "groundY": 0.03,
    "saddleY": 1.259,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.214,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_v_81": {
    "url": "/shaiya/mount_v_81.bin",
    "scale": 0.688,
    "groundY": -0.093,
    "saddleY": 1.34,
    "seatZ": 0.0,
    "saddleBone": 17,
    "saddleOffsetY": 0.602,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_v_82": {
    "url": "/shaiya/mount_v_82.bin",
    "scale": 0.738,
    "groundY": -0.164,
    "saddleY": 1.341,
    "seatZ": 0,
    "saddleBone": 1,
    "saddleOffsetY": 0.039,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.74,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_v_83": {
    "url": "/shaiya/mount_v_83.bin",
    "scale": 0.89,
    "groundY": -0.002,
    "saddleY": 1.259,
    "seatZ": -0.178,
    "saddleBone": 2,
    "saddleOffsetY": 0.479,
    "saddleOffsetZ": -0.2,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_v_84": {
    "url": "/shaiya/mount_v_84.bin",
    "scale": 0.79,
    "groundY": 0.011,
    "saddleY": 1.26,
    "seatZ": -0.119,
    "saddleBone": 2,
    "saddleOffsetY": 0.419,
    "saddleOffsetZ": -0.15,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_v_85": {
    "url": "/shaiya/mount_v_85.bin",
    "scale": 0.697,
    "groundY": 0.02,
    "saddleY": 1.335,
    "seatZ": 0.174,
    "saddleBone": 3,
    "saddleOffsetY": 0.606,
    "saddleOffsetZ": 0.25,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_v_91": {
    "url": "/shaiya/mount_v_91.bin",
    "scale": 0.731,
    "groundY": 0.009,
    "saddleY": 1.26,
    "seatZ": 0.146,
    "saddleBone": 3,
    "saddleOffsetY": 0.466,
    "saddleOffsetZ": 0.2,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_v_92": {
    "url": "/shaiya/mount_v_92.bin",
    "scale": 0.772,
    "groundY": 0.033,
    "saddleY": 1.381,
    "seatZ": 0.0,
    "saddleBone": 2,
    "saddleOffsetY": 0.513,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.75,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_vi_0": {
    "url": "/shaiya/mount_vi_0.bin",
    "scale": 0.975,
    "groundY": 0.078,
    "saddleY": 1.261,
    "seatZ": 0,
    "saddleBone": 19,
    "saddleOffsetY": 0.215,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_vi_1": {
    "url": "/shaiya/mount_vi_1.bin",
    "scale": 0.796,
    "groundY": 0.099,
    "saddleY": 1.261,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.512,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_vi_10": {
    "url": "/shaiya/mount_vi_10.bin",
    "scale": 0.882,
    "groundY": 0.003,
    "saddleY": 1.26,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.327,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_vi_11": {
    "url": "/shaiya/mount_vi_11.bin",
    "scale": 0.92,
    "groundY": 0.015,
    "saddleY": 0.098,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.001,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_vi_12": {
    "url": "/shaiya/mount_vi_12.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.357,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.444,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_vi_13": {
    "url": "/shaiya/mount_vi_13.bin",
    "scale": 0.86,
    "groundY": 0.0,
    "saddleY": 1.314,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.394,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_vi_16": {
    "url": "/shaiya/mount_vi_16.bin",
    "scale": 0.839,
    "groundY": 0.005,
    "saddleY": 1.737,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.711,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_vi_17": {
    "url": "/shaiya/mount_vi_17.bin",
    "scale": 0.8,
    "groundY": 0.009,
    "saddleY": 1.118,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": -0.12,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.7,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_vi_19": {
    "url": "/shaiya/mount_vi_19.bin",
    "scale": 0.815,
    "groundY": 0.001,
    "saddleY": 1.558,
    "seatZ": 0,
    "saddleBone": 4,
    "saddleOffsetY": 0.579,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_vi_2": {
    "url": "/shaiya/mount_vi_2.bin",
    "scale": 0.975,
    "groundY": 0.078,
    "saddleY": 1.261,
    "seatZ": 0,
    "saddleBone": 19,
    "saddleOffsetY": 0.215,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_vi_20": {
    "url": "/shaiya/mount_vi_20.bin",
    "scale": 0.704,
    "groundY": 0.012,
    "saddleY": 1.34,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.592,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  },
  "mount_vi_3": {
    "url": "/shaiya/mount_vi_3.bin",
    "scale": 0.796,
    "groundY": 0.099,
    "saddleY": 1.261,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.512,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#f97316",
    "rgb": [
      1.0,
      0.52,
      0.18
    ]
  },
  "mount_vi_4": {
    "url": "/shaiya/mount_vi_4.bin",
    "scale": 0.815,
    "groundY": 0.001,
    "saddleY": 1.936,
    "seatZ": 0.127,
    "saddleBone": 4,
    "saddleOffsetY": 1.043,
    "saddleOffsetZ": 0.156,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#e2e8f0",
    "rgb": [
      0.9,
      0.94,
      1.0
    ]
  },
  "mount_vi_5": {
    "url": "/shaiya/mount_vi_5.bin",
    "scale": 0.704,
    "groundY": 0.012,
    "saddleY": 1.34,
    "seatZ": 0,
    "saddleBone": 3,
    "saddleOffsetY": 0.592,
    "saddleOffsetZ": 0,
    "standingRider": false,
    "speedMult": 1.66,
    "accentHex": "#fde047",
    "rgb": [
      1.0,
      0.88,
      0.35
    ]
  },
  "mount_vi_6": {
    "url": "/shaiya/mount_vi_6.bin",
    "scale": 0.92,
    "groundY": 0.015,
    "saddleY": 0.098,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.001,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#38bdf8",
    "rgb": [
      0.35,
      0.78,
      1.0
    ]
  },
  "mount_vi_7": {
    "url": "/shaiya/mount_vi_7.bin",
    "scale": 0.838,
    "groundY": 0.003,
    "saddleY": 1.26,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.402,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#c084fc",
    "rgb": [
      0.78,
      0.48,
      1.0
    ]
  },
  "mount_vi_8": {
    "url": "/shaiya/mount_vi_8.bin",
    "scale": 0.823,
    "groundY": 0.014,
    "saddleY": 1.26,
    "seatZ": 0.0,
    "saddleBone": 3,
    "saddleOffsetY": 0.22,
    "saddleOffsetZ": 0.0,
    "standingRider": false,
    "speedMult": 1.68,
    "accentHex": "#ef4444",
    "rgb": [
      1.0,
      0.36,
      0.22
    ]
  },
  "mount_vi_9": {
    "url": "/shaiya/mount_vi_9.bin",
    "scale": 0.92,
    "groundY": 0.015,
    "saddleY": 0.098,
    "seatZ": 0,
    "saddleBone": 0,
    "saddleOffsetY": 0.001,
    "saddleOffsetZ": 0,
    "standingRider": true,
    "speedMult": 1.7,
    "accentHex": "#4ade80",
    "rgb": [
      0.35,
      0.92,
      0.55
    ]
  }
};

export const DLC_COSTUME_SLOTS: Record<ExtraCostumeId, Record<string, Partial<Record<CostumeArmorSlotKey, string>>>> = {
  "dlc_1": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_1.bin",
      "lower": "/shaiya/armor_dl_humf_lower_1.bin",
      "hand": "/shaiya/armor_dl_humf_hand_1.bin",
      "foot": "/shaiya/armor_dl_humf_foot_1.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_1.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_1.bin",
      "lower": "/shaiya/armor_dl_humm_lower_1.bin",
      "hand": "/shaiya/armor_dl_humm_hand_1.bin",
      "foot": "/shaiya/armor_dl_humm_foot_1.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_1.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_1.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_1.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_1.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_1.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_1.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_1.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_1.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_1.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_1.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_1.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_1.bin",
      "lower": "/shaiya/armor_dl_demf_lower_1.bin",
      "hand": "/shaiya/armor_dl_demf_hand_1.bin",
      "foot": "/shaiya/armor_dl_demf_foot_1.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_1.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_1.bin",
      "lower": "/shaiya/armor_dl_demr_lower_1.bin",
      "hand": "/shaiya/armor_dl_demr_hand_1.bin",
      "foot": "/shaiya/armor_dl_demr_foot_1.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_1.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_1.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_1.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_1.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_1.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_1.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_1.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_1.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_1.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_1.bin"
    }
  },
  "dlc_2": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_2.bin",
      "lower": "/shaiya/armor_dl_humf_lower_2.bin",
      "hand": "/shaiya/armor_dl_humf_hand_2.bin",
      "foot": "/shaiya/armor_dl_humf_foot_2.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_2.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_2.bin",
      "lower": "/shaiya/armor_dl_humm_lower_2.bin",
      "hand": "/shaiya/armor_dl_humm_hand_2.bin",
      "foot": "/shaiya/armor_dl_humm_foot_2.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_2.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_2.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_2.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_2.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_2.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_2.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_2.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_2.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_2.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_2.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_2.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_2.bin",
      "lower": "/shaiya/armor_dl_demf_lower_2.bin",
      "hand": "/shaiya/armor_dl_demf_hand_2.bin",
      "foot": "/shaiya/armor_dl_demf_foot_2.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_2.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_2.bin",
      "lower": "/shaiya/armor_dl_demr_lower_2.bin",
      "hand": "/shaiya/armor_dl_demr_hand_2.bin",
      "foot": "/shaiya/armor_dl_demr_foot_2.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_2.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_2.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_2.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_2.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_2.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_2.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_2.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_2.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_2.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_2.bin"
    }
  },
  "dlc_3": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_3.bin",
      "lower": "/shaiya/armor_dl_humf_lower_3.bin",
      "hand": "/shaiya/armor_dl_humf_hand_3.bin",
      "foot": "/shaiya/armor_dl_humf_foot_3.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_3.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_3.bin",
      "lower": "/shaiya/armor_dl_humm_lower_3.bin",
      "hand": "/shaiya/armor_dl_humm_hand_3.bin",
      "foot": "/shaiya/armor_dl_humm_foot_3.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_3.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_3.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_3.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_3.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_3.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_3.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_3.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_3.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_3.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_3.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_3.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_3.bin",
      "lower": "/shaiya/armor_dl_demf_lower_3.bin",
      "hand": "/shaiya/armor_dl_demf_hand_3.bin",
      "foot": "/shaiya/armor_dl_demf_foot_3.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_3.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_3.bin",
      "lower": "/shaiya/armor_dl_demr_lower_3.bin",
      "hand": "/shaiya/armor_dl_demr_hand_3.bin",
      "foot": "/shaiya/armor_dl_demr_foot_3.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_3.bin"
    },
    "vimm": {
      "lower": "/shaiya/armor_dl_vimm_lower_3.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_3.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_3.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_3.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_3.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_3.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_3.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_3.bin"
    }
  },
  "dlc_4": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_4.bin",
      "lower": "/shaiya/armor_dl_humf_lower_4.bin",
      "hand": "/shaiya/armor_dl_humf_hand_4.bin",
      "foot": "/shaiya/armor_dl_humf_foot_4.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_4.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_4.bin",
      "lower": "/shaiya/armor_dl_humm_lower_4.bin",
      "hand": "/shaiya/armor_dl_humm_hand_4.bin",
      "foot": "/shaiya/armor_dl_humm_foot_4.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_4.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_4.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_4.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_4.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_4.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_4.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_4.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_4.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_4.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_4.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_4.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_4.bin",
      "lower": "/shaiya/armor_dl_demf_lower_4.bin",
      "hand": "/shaiya/armor_dl_demf_hand_4.bin",
      "foot": "/shaiya/armor_dl_demf_foot_4.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_4.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_4.bin",
      "lower": "/shaiya/armor_dl_demr_lower_4.bin",
      "hand": "/shaiya/armor_dl_demr_hand_4.bin",
      "foot": "/shaiya/armor_dl_demr_foot_4.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_4.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_4.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_4.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_4.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_4.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_4.bin"
    },
    "viwr": {
      "hand": "/shaiya/armor_dl_viwr_hand_4.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_4.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_4.bin"
    }
  },
  "dlc_5": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_5.bin",
      "lower": "/shaiya/armor_dl_humf_lower_5.bin",
      "hand": "/shaiya/armor_dl_humf_hand_5.bin",
      "foot": "/shaiya/armor_dl_humf_foot_5.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_5.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_5.bin",
      "lower": "/shaiya/armor_dl_humm_lower_5.bin",
      "hand": "/shaiya/armor_dl_humm_hand_5.bin",
      "foot": "/shaiya/armor_dl_humm_foot_5.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_5.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_5.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_5.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_5.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_5.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_5.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_5.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_5.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_5.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_5.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_5.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_5.bin",
      "lower": "/shaiya/armor_dl_demf_lower_5.bin",
      "hand": "/shaiya/armor_dl_demf_hand_5.bin",
      "foot": "/shaiya/armor_dl_demf_foot_5.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_5.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_5.bin",
      "lower": "/shaiya/armor_dl_demr_lower_5.bin",
      "hand": "/shaiya/armor_dl_demr_hand_5.bin",
      "foot": "/shaiya/armor_dl_demr_foot_5.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_5.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_5.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_5.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_5.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_5.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_5.bin"
    },
    "viwr": {
      "hand": "/shaiya/armor_dl_viwr_hand_5.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_5.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_5.bin"
    }
  },
  "dlc_6": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_6.bin",
      "lower": "/shaiya/armor_dl_humf_lower_6.bin",
      "hand": "/shaiya/armor_dl_humf_hand_6.bin",
      "foot": "/shaiya/armor_dl_humf_foot_6.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_6.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_6.bin",
      "lower": "/shaiya/armor_dl_humm_lower_6.bin",
      "hand": "/shaiya/armor_dl_humm_hand_6.bin",
      "foot": "/shaiya/armor_dl_humm_foot_6.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_6.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_6.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_6.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_6.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_6.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_6.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_6.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_6.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_6.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_6.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_6.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_6.bin",
      "lower": "/shaiya/armor_dl_demf_lower_6.bin",
      "hand": "/shaiya/armor_dl_demf_hand_6.bin",
      "foot": "/shaiya/armor_dl_demf_foot_6.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_6.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_6.bin",
      "lower": "/shaiya/armor_dl_demr_lower_6.bin",
      "hand": "/shaiya/armor_dl_demr_hand_6.bin",
      "foot": "/shaiya/armor_dl_demr_foot_6.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_6.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_6.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_6.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_6.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_6.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_6.bin"
    },
    "viwr": {
      "hand": "/shaiya/armor_dl_viwr_hand_6.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_6.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_6.bin"
    }
  },
  "dlc_7": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_7.bin",
      "lower": "/shaiya/armor_dl_humf_lower_7.bin",
      "hand": "/shaiya/armor_dl_humf_hand_7.bin",
      "foot": "/shaiya/armor_dl_humf_foot_7.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_7.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_7.bin",
      "lower": "/shaiya/armor_dl_humm_lower_7.bin",
      "hand": "/shaiya/armor_dl_humm_hand_7.bin",
      "foot": "/shaiya/armor_dl_humm_foot_7.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_7.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_7.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_7.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_7.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_7.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_7.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_7.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_7.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_7.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_7.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_7.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_7.bin",
      "lower": "/shaiya/armor_dl_demf_lower_7.bin",
      "hand": "/shaiya/armor_dl_demf_hand_7.bin",
      "foot": "/shaiya/armor_dl_demf_foot_7.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_7.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_7.bin",
      "lower": "/shaiya/armor_dl_demr_lower_7.bin",
      "hand": "/shaiya/armor_dl_demr_hand_7.bin",
      "foot": "/shaiya/armor_dl_demr_foot_7.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_7.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_7.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_7.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_7.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_7.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_7.bin"
    },
    "viwr": {
      "hand": "/shaiya/armor_dl_viwr_hand_7.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_7.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_7.bin"
    }
  },
  "dlc_8": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_8.bin",
      "lower": "/shaiya/armor_dl_humf_lower_8.bin",
      "foot": "/shaiya/armor_dl_humf_foot_8.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_8.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_8.bin",
      "lower": "/shaiya/armor_dl_humm_lower_8.bin",
      "foot": "/shaiya/armor_dl_humm_foot_8.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_8.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_8.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_8.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_8.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_8.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_8.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_8.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_8.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_8.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_8.bin",
      "lower": "/shaiya/armor_dl_demf_lower_8.bin",
      "foot": "/shaiya/armor_dl_demf_foot_8.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_8.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_8.bin",
      "lower": "/shaiya/armor_dl_demr_lower_8.bin",
      "foot": "/shaiya/armor_dl_demr_foot_8.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_8.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_8.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_8.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_8.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_8.bin"
    },
    "viwr": {
      "foot": "/shaiya/armor_dl_viwr_foot_8.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_8.bin"
    }
  },
  "dlc_9": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_9.bin",
      "lower": "/shaiya/armor_dl_humf_lower_9.bin",
      "foot": "/shaiya/armor_dl_humf_foot_9.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_9.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_9.bin",
      "lower": "/shaiya/armor_dl_humm_lower_9.bin",
      "foot": "/shaiya/armor_dl_humm_foot_9.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_9.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_9.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_9.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_9.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_9.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_9.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_9.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_9.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_9.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_9.bin",
      "lower": "/shaiya/armor_dl_demf_lower_9.bin",
      "foot": "/shaiya/armor_dl_demf_foot_9.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_9.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_9.bin",
      "lower": "/shaiya/armor_dl_demr_lower_9.bin",
      "foot": "/shaiya/armor_dl_demr_foot_9.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_9.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_9.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_9.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_9.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_9.bin"
    },
    "viwr": {
      "foot": "/shaiya/armor_dl_viwr_foot_9.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_9.bin"
    }
  },
  "dlc_10": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_10.bin",
      "lower": "/shaiya/armor_dl_humf_lower_10.bin",
      "hand": "/shaiya/armor_dl_humf_hand_10.bin",
      "foot": "/shaiya/armor_dl_humf_foot_10.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_10.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_10.bin",
      "lower": "/shaiya/armor_dl_humm_lower_10.bin",
      "hand": "/shaiya/armor_dl_humm_hand_10.bin",
      "foot": "/shaiya/armor_dl_humm_foot_10.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_10.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_10.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_10.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_10.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_10.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_10.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_10.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_10.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_10.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_10.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_10.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_10.bin",
      "lower": "/shaiya/armor_dl_demf_lower_10.bin",
      "hand": "/shaiya/armor_dl_demf_hand_10.bin",
      "foot": "/shaiya/armor_dl_demf_foot_10.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_10.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_10.bin",
      "lower": "/shaiya/armor_dl_demr_lower_10.bin",
      "hand": "/shaiya/armor_dl_demr_hand_10.bin",
      "foot": "/shaiya/armor_dl_demr_foot_10.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_10.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_10.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_10.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_10.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_10.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_10.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_10.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_10.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_10.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_10.bin"
    }
  },
  "dlc_11": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_11.bin",
      "lower": "/shaiya/armor_dl_humf_lower_11.bin",
      "hand": "/shaiya/armor_dl_humf_hand_11.bin",
      "foot": "/shaiya/armor_dl_humf_foot_11.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_11.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_11.bin",
      "lower": "/shaiya/armor_dl_humm_lower_11.bin",
      "hand": "/shaiya/armor_dl_humm_hand_11.bin",
      "foot": "/shaiya/armor_dl_humm_foot_11.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_11.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_11.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_11.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_11.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_11.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_11.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_11.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_11.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_11.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_11.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_11.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_11.bin",
      "lower": "/shaiya/armor_dl_demf_lower_11.bin",
      "hand": "/shaiya/armor_dl_demf_hand_11.bin",
      "foot": "/shaiya/armor_dl_demf_foot_11.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_11.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_11.bin",
      "lower": "/shaiya/armor_dl_demr_lower_11.bin",
      "hand": "/shaiya/armor_dl_demr_hand_11.bin",
      "foot": "/shaiya/armor_dl_demr_foot_11.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_11.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_11.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_11.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_11.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_11.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_11.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_11.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_11.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_11.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_11.bin"
    }
  },
  "dlc_12": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_12.bin",
      "lower": "/shaiya/armor_dl_humf_lower_12.bin",
      "hand": "/shaiya/armor_dl_humf_hand_12.bin",
      "foot": "/shaiya/armor_dl_humf_foot_12.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_12.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_12.bin",
      "lower": "/shaiya/armor_dl_humm_lower_12.bin",
      "hand": "/shaiya/armor_dl_humm_hand_12.bin",
      "foot": "/shaiya/armor_dl_humm_foot_12.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_12.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_12.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_12.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_12.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_12.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_12.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_12.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_12.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_12.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_12.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_12.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_12.bin",
      "lower": "/shaiya/armor_dl_demf_lower_12.bin",
      "hand": "/shaiya/armor_dl_demf_hand_12.bin",
      "foot": "/shaiya/armor_dl_demf_foot_12.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_12.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_12.bin",
      "lower": "/shaiya/armor_dl_demr_lower_12.bin",
      "hand": "/shaiya/armor_dl_demr_hand_12.bin",
      "foot": "/shaiya/armor_dl_demr_foot_12.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_12.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_12.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_12.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_12.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_12.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_12.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_12.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_12.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_12.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_12.bin"
    }
  },
  "dlc_13": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_13.bin",
      "lower": "/shaiya/armor_dl_humf_lower_13.bin",
      "hand": "/shaiya/armor_dl_humf_hand_13.bin",
      "foot": "/shaiya/armor_dl_humf_foot_13.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_13.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_13.bin",
      "lower": "/shaiya/armor_dl_humm_lower_13.bin",
      "hand": "/shaiya/armor_dl_humm_hand_13.bin",
      "foot": "/shaiya/armor_dl_humm_foot_13.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_13.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_13.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_13.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_13.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_13.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_13.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_13.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_13.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_13.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_13.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_13.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_13.bin",
      "lower": "/shaiya/armor_dl_demf_lower_13.bin",
      "hand": "/shaiya/armor_dl_demf_hand_13.bin",
      "foot": "/shaiya/armor_dl_demf_foot_13.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_13.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_13.bin",
      "lower": "/shaiya/armor_dl_demr_lower_13.bin",
      "hand": "/shaiya/armor_dl_demr_hand_13.bin",
      "foot": "/shaiya/armor_dl_demr_foot_13.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_13.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_13.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_13.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_13.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_13.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_13.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_13.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_13.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_13.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_13.bin"
    }
  },
  "dlc_14": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_14.bin",
      "lower": "/shaiya/armor_dl_humf_lower_14.bin",
      "hand": "/shaiya/armor_dl_humf_hand_14.bin",
      "foot": "/shaiya/armor_dl_humf_foot_14.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_14.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_14.bin",
      "lower": "/shaiya/armor_dl_humm_lower_14.bin",
      "hand": "/shaiya/armor_dl_humm_hand_14.bin",
      "foot": "/shaiya/armor_dl_humm_foot_14.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_14.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_14.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_14.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_14.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_14.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_14.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_14.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_14.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_14.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_14.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_14.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_14.bin",
      "lower": "/shaiya/armor_dl_demf_lower_14.bin",
      "hand": "/shaiya/armor_dl_demf_hand_14.bin",
      "foot": "/shaiya/armor_dl_demf_foot_14.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_14.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_14.bin",
      "lower": "/shaiya/armor_dl_demr_lower_14.bin",
      "hand": "/shaiya/armor_dl_demr_hand_14.bin",
      "foot": "/shaiya/armor_dl_demr_foot_14.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_14.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_14.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_14.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_14.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_14.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_14.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_14.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_14.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_14.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_14.bin"
    }
  },
  "dlc_15": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_15.bin",
      "lower": "/shaiya/armor_dl_humf_lower_15.bin",
      "hand": "/shaiya/armor_dl_humf_hand_15.bin",
      "foot": "/shaiya/armor_dl_humf_foot_15.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_15.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_15.bin",
      "lower": "/shaiya/armor_dl_humm_lower_15.bin",
      "hand": "/shaiya/armor_dl_humm_hand_15.bin",
      "foot": "/shaiya/armor_dl_humm_foot_15.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_15.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_15.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_15.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_15.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_15.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_15.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_15.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_15.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_15.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_15.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_15.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_15.bin",
      "lower": "/shaiya/armor_dl_demf_lower_15.bin",
      "hand": "/shaiya/armor_dl_demf_hand_15.bin",
      "foot": "/shaiya/armor_dl_demf_foot_15.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_15.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_15.bin",
      "lower": "/shaiya/armor_dl_demr_lower_15.bin",
      "hand": "/shaiya/armor_dl_demr_hand_15.bin",
      "foot": "/shaiya/armor_dl_demr_foot_15.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_15.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_15.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_15.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_15.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_15.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_15.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_15.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_15.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_15.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_15.bin"
    }
  },
  "dlc_16": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_16.bin",
      "lower": "/shaiya/armor_dl_humf_lower_16.bin",
      "hand": "/shaiya/armor_dl_humf_hand_16.bin",
      "foot": "/shaiya/armor_dl_humf_foot_16.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_16.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_16.bin",
      "lower": "/shaiya/armor_dl_humm_lower_16.bin",
      "hand": "/shaiya/armor_dl_humm_hand_16.bin",
      "foot": "/shaiya/armor_dl_humm_foot_16.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_16.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_16.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_16.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_16.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_16.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_16.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_16.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_16.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_16.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_16.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_16.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_16.bin",
      "lower": "/shaiya/armor_dl_demf_lower_16.bin",
      "hand": "/shaiya/armor_dl_demf_hand_16.bin",
      "foot": "/shaiya/armor_dl_demf_foot_16.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_16.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_16.bin",
      "lower": "/shaiya/armor_dl_demr_lower_16.bin",
      "hand": "/shaiya/armor_dl_demr_hand_16.bin",
      "foot": "/shaiya/armor_dl_demr_foot_16.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_16.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_16.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_16.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_16.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_16.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_16.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_16.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_16.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_16.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_16.bin"
    }
  },
  "dlc_17": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_17.bin",
      "lower": "/shaiya/armor_dl_humf_lower_17.bin",
      "hand": "/shaiya/armor_dl_humf_hand_17.bin",
      "foot": "/shaiya/armor_dl_humf_foot_17.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_17.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_17.bin",
      "lower": "/shaiya/armor_dl_humm_lower_17.bin",
      "hand": "/shaiya/armor_dl_humm_hand_17.bin",
      "foot": "/shaiya/armor_dl_humm_foot_17.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_17.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_17.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_17.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_17.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_17.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_17.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_17.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_17.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_17.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_17.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_17.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_17.bin",
      "lower": "/shaiya/armor_dl_demf_lower_17.bin",
      "hand": "/shaiya/armor_dl_demf_hand_17.bin",
      "foot": "/shaiya/armor_dl_demf_foot_17.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_17.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_17.bin",
      "lower": "/shaiya/armor_dl_demr_lower_17.bin",
      "hand": "/shaiya/armor_dl_demr_hand_17.bin",
      "foot": "/shaiya/armor_dl_demr_foot_17.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_17.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_17.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_17.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_17.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_17.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_17.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_17.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_17.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_17.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_17.bin"
    }
  },
  "dlc_18": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_18.bin",
      "lower": "/shaiya/armor_dl_humf_lower_18.bin",
      "hand": "/shaiya/armor_dl_humf_hand_18.bin",
      "foot": "/shaiya/armor_dl_humf_foot_18.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_18.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_18.bin",
      "lower": "/shaiya/armor_dl_humm_lower_18.bin",
      "hand": "/shaiya/armor_dl_humm_hand_18.bin",
      "foot": "/shaiya/armor_dl_humm_foot_18.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_18.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_18.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_18.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_18.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_18.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_18.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_18.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_18.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_18.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_18.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_18.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_18.bin",
      "lower": "/shaiya/armor_dl_demf_lower_18.bin",
      "hand": "/shaiya/armor_dl_demf_hand_18.bin",
      "foot": "/shaiya/armor_dl_demf_foot_18.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_18.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_18.bin",
      "lower": "/shaiya/armor_dl_demr_lower_18.bin",
      "hand": "/shaiya/armor_dl_demr_hand_18.bin",
      "foot": "/shaiya/armor_dl_demr_foot_18.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_18.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_18.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_18.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_18.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_18.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_18.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_18.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_18.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_18.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_18.bin"
    }
  },
  "dlc_19": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_19.bin",
      "lower": "/shaiya/armor_dl_humf_lower_19.bin",
      "hand": "/shaiya/armor_dl_humf_hand_19.bin",
      "foot": "/shaiya/armor_dl_humf_foot_19.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_19.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_19.bin",
      "lower": "/shaiya/armor_dl_humm_lower_19.bin",
      "hand": "/shaiya/armor_dl_humm_hand_19.bin",
      "foot": "/shaiya/armor_dl_humm_foot_19.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_19.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_19.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_19.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_19.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_19.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_19.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_19.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_19.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_19.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_19.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_19.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_19.bin",
      "lower": "/shaiya/armor_dl_demf_lower_19.bin",
      "hand": "/shaiya/armor_dl_demf_hand_19.bin",
      "foot": "/shaiya/armor_dl_demf_foot_19.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_19.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_19.bin",
      "lower": "/shaiya/armor_dl_demr_lower_19.bin",
      "hand": "/shaiya/armor_dl_demr_hand_19.bin",
      "foot": "/shaiya/armor_dl_demr_foot_19.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_19.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_19.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_19.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_19.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_19.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_19.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_19.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_19.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_19.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_19.bin"
    }
  },
  "dlc_20": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_20.bin",
      "lower": "/shaiya/armor_dl_humf_lower_20.bin",
      "hand": "/shaiya/armor_dl_humf_hand_20.bin",
      "foot": "/shaiya/armor_dl_humf_foot_20.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_20.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_20.bin",
      "lower": "/shaiya/armor_dl_humm_lower_20.bin",
      "hand": "/shaiya/armor_dl_humm_hand_20.bin",
      "foot": "/shaiya/armor_dl_humm_foot_20.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_20.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_20.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_20.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_20.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_20.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_20.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_20.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_20.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_20.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_20.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_20.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_20.bin",
      "lower": "/shaiya/armor_dl_demf_lower_20.bin",
      "hand": "/shaiya/armor_dl_demf_hand_20.bin",
      "foot": "/shaiya/armor_dl_demf_foot_20.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_20.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_20.bin",
      "lower": "/shaiya/armor_dl_demr_lower_20.bin",
      "hand": "/shaiya/armor_dl_demr_hand_20.bin",
      "foot": "/shaiya/armor_dl_demr_foot_20.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_20.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_20.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_20.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_20.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_20.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_20.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_20.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_20.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_20.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_20.bin"
    }
  },
  "dlc_21": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_21.bin",
      "lower": "/shaiya/armor_dl_humf_lower_21.bin",
      "hand": "/shaiya/armor_dl_humf_hand_21.bin",
      "foot": "/shaiya/armor_dl_humf_foot_21.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_21.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_21.bin",
      "lower": "/shaiya/armor_dl_humm_lower_21.bin",
      "hand": "/shaiya/armor_dl_humm_hand_21.bin",
      "foot": "/shaiya/armor_dl_humm_foot_21.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_21.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_21.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_21.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_21.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_21.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_21.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_21.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_21.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_21.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_21.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_21.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_21.bin",
      "lower": "/shaiya/armor_dl_demf_lower_21.bin",
      "hand": "/shaiya/armor_dl_demf_hand_21.bin",
      "foot": "/shaiya/armor_dl_demf_foot_21.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_21.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_21.bin",
      "lower": "/shaiya/armor_dl_demr_lower_21.bin",
      "hand": "/shaiya/armor_dl_demr_hand_21.bin",
      "foot": "/shaiya/armor_dl_demr_foot_21.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_21.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_21.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_21.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_21.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_21.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_21.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_21.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_21.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_21.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_21.bin"
    }
  },
  "dlc_22": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_22.bin",
      "lower": "/shaiya/armor_dl_humf_lower_22.bin",
      "hand": "/shaiya/armor_dl_humf_hand_22.bin",
      "foot": "/shaiya/armor_dl_humf_foot_22.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_22.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_22.bin",
      "lower": "/shaiya/armor_dl_humm_lower_22.bin",
      "hand": "/shaiya/armor_dl_humm_hand_22.bin",
      "foot": "/shaiya/armor_dl_humm_foot_22.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_22.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_22.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_22.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_22.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_22.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_22.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_22.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_22.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_22.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_22.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_22.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_22.bin",
      "lower": "/shaiya/armor_dl_demf_lower_22.bin",
      "hand": "/shaiya/armor_dl_demf_hand_22.bin",
      "foot": "/shaiya/armor_dl_demf_foot_22.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_22.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_22.bin",
      "lower": "/shaiya/armor_dl_demr_lower_22.bin",
      "hand": "/shaiya/armor_dl_demr_hand_22.bin",
      "foot": "/shaiya/armor_dl_demr_foot_22.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_22.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_22.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_22.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_22.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_22.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_22.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_22.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_22.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_22.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_22.bin"
    }
  },
  "dlc_23": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_23.bin",
      "lower": "/shaiya/armor_dl_humf_lower_23.bin",
      "hand": "/shaiya/armor_dl_humf_hand_23.bin",
      "foot": "/shaiya/armor_dl_humf_foot_23.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_23.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_23.bin",
      "lower": "/shaiya/armor_dl_humm_lower_23.bin",
      "hand": "/shaiya/armor_dl_humm_hand_23.bin",
      "foot": "/shaiya/armor_dl_humm_foot_23.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_23.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_23.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_23.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_23.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_23.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_23.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_23.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_23.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_23.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_23.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_23.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_23.bin",
      "lower": "/shaiya/armor_dl_demf_lower_23.bin",
      "hand": "/shaiya/armor_dl_demf_hand_23.bin",
      "foot": "/shaiya/armor_dl_demf_foot_23.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_23.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_23.bin",
      "lower": "/shaiya/armor_dl_demr_lower_23.bin",
      "hand": "/shaiya/armor_dl_demr_hand_23.bin",
      "foot": "/shaiya/armor_dl_demr_foot_23.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_23.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_23.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_23.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_23.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_23.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_23.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_23.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_23.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_23.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_23.bin"
    }
  },
  "dlc_24": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_24.bin",
      "lower": "/shaiya/armor_dl_humf_lower_24.bin",
      "hand": "/shaiya/armor_dl_humf_hand_24.bin",
      "foot": "/shaiya/armor_dl_humf_foot_24.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_24.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_24.bin",
      "lower": "/shaiya/armor_dl_humm_lower_24.bin",
      "hand": "/shaiya/armor_dl_humm_hand_24.bin",
      "foot": "/shaiya/armor_dl_humm_foot_24.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_24.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_24.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_24.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_24.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_24.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_24.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_24.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_24.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_24.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_24.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_24.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_24.bin",
      "lower": "/shaiya/armor_dl_demf_lower_24.bin",
      "hand": "/shaiya/armor_dl_demf_hand_24.bin",
      "foot": "/shaiya/armor_dl_demf_foot_24.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_24.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_24.bin",
      "lower": "/shaiya/armor_dl_demr_lower_24.bin",
      "hand": "/shaiya/armor_dl_demr_hand_24.bin",
      "foot": "/shaiya/armor_dl_demr_foot_24.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_24.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_24.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_24.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_24.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_24.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_24.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_24.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_24.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_24.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_24.bin"
    }
  },
  "dlc_25": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_25.bin",
      "lower": "/shaiya/armor_dl_humf_lower_25.bin",
      "hand": "/shaiya/armor_dl_humf_hand_25.bin",
      "foot": "/shaiya/armor_dl_humf_foot_25.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_25.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_25.bin",
      "lower": "/shaiya/armor_dl_humm_lower_25.bin",
      "hand": "/shaiya/armor_dl_humm_hand_25.bin",
      "foot": "/shaiya/armor_dl_humm_foot_25.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_25.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_25.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_25.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_25.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_25.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_25.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_25.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_25.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_25.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_25.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_25.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_25.bin",
      "lower": "/shaiya/armor_dl_demf_lower_25.bin",
      "hand": "/shaiya/armor_dl_demf_hand_25.bin",
      "foot": "/shaiya/armor_dl_demf_foot_25.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_25.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_25.bin",
      "lower": "/shaiya/armor_dl_demr_lower_25.bin",
      "hand": "/shaiya/armor_dl_demr_hand_25.bin",
      "foot": "/shaiya/armor_dl_demr_foot_25.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_25.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_25.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_25.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_25.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_25.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_25.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_25.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_25.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_25.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_25.bin"
    }
  },
  "dlc_26": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_26.bin",
      "lower": "/shaiya/armor_dl_humf_lower_26.bin",
      "hand": "/shaiya/armor_dl_humf_hand_26.bin",
      "foot": "/shaiya/armor_dl_humf_foot_26.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_26.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_26.bin",
      "lower": "/shaiya/armor_dl_humm_lower_26.bin",
      "hand": "/shaiya/armor_dl_humm_hand_26.bin",
      "foot": "/shaiya/armor_dl_humm_foot_26.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_26.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_26.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_26.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_26.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_26.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_26.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_26.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_26.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_26.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_26.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_26.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_26.bin",
      "lower": "/shaiya/armor_dl_demf_lower_26.bin",
      "hand": "/shaiya/armor_dl_demf_hand_26.bin",
      "foot": "/shaiya/armor_dl_demf_foot_26.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_26.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_26.bin",
      "lower": "/shaiya/armor_dl_demr_lower_26.bin",
      "hand": "/shaiya/armor_dl_demr_hand_26.bin",
      "foot": "/shaiya/armor_dl_demr_foot_26.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_26.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_26.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_26.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_26.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_26.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_26.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_26.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_26.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_26.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_26.bin"
    }
  },
  "dlc_27": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_27.bin",
      "lower": "/shaiya/armor_dl_humf_lower_27.bin",
      "hand": "/shaiya/armor_dl_humf_hand_27.bin",
      "foot": "/shaiya/armor_dl_humf_foot_27.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_27.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_27.bin",
      "lower": "/shaiya/armor_dl_humm_lower_27.bin",
      "hand": "/shaiya/armor_dl_humm_hand_27.bin",
      "foot": "/shaiya/armor_dl_humm_foot_27.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_27.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_27.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_27.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_27.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_27.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_27.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_27.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_27.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_27.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_27.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_27.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_27.bin",
      "lower": "/shaiya/armor_dl_demf_lower_27.bin",
      "hand": "/shaiya/armor_dl_demf_hand_27.bin",
      "foot": "/shaiya/armor_dl_demf_foot_27.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_27.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_27.bin",
      "lower": "/shaiya/armor_dl_demr_lower_27.bin",
      "hand": "/shaiya/armor_dl_demr_hand_27.bin",
      "foot": "/shaiya/armor_dl_demr_foot_27.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_27.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_27.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_27.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_27.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_27.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_27.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_27.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_27.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_27.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_27.bin"
    }
  },
  "dlc_28": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_28.bin",
      "lower": "/shaiya/armor_dl_humf_lower_28.bin",
      "hand": "/shaiya/armor_dl_humf_hand_28.bin",
      "foot": "/shaiya/armor_dl_humf_foot_28.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_28.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_28.bin",
      "lower": "/shaiya/armor_dl_humm_lower_28.bin",
      "hand": "/shaiya/armor_dl_humm_hand_28.bin",
      "foot": "/shaiya/armor_dl_humm_foot_28.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_28.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_28.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_28.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_28.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_28.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_28.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_28.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_28.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_28.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_28.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_28.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_28.bin",
      "lower": "/shaiya/armor_dl_demf_lower_28.bin",
      "hand": "/shaiya/armor_dl_demf_hand_28.bin",
      "foot": "/shaiya/armor_dl_demf_foot_28.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_28.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_28.bin",
      "lower": "/shaiya/armor_dl_demr_lower_28.bin",
      "hand": "/shaiya/armor_dl_demr_hand_28.bin",
      "foot": "/shaiya/armor_dl_demr_foot_28.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_28.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_28.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_28.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_28.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_28.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_28.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_28.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_28.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_28.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_28.bin"
    }
  },
  "dlc_29": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_29.bin",
      "lower": "/shaiya/armor_dl_humf_lower_29.bin",
      "hand": "/shaiya/armor_dl_humf_hand_29.bin",
      "foot": "/shaiya/armor_dl_humf_foot_29.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_29.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_29.bin",
      "lower": "/shaiya/armor_dl_humm_lower_29.bin",
      "hand": "/shaiya/armor_dl_humm_hand_29.bin",
      "foot": "/shaiya/armor_dl_humm_foot_29.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_29.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_29.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_29.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_29.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_29.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_29.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_29.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_29.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_29.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_29.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_29.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_29.bin",
      "lower": "/shaiya/armor_dl_demf_lower_29.bin",
      "hand": "/shaiya/armor_dl_demf_hand_29.bin",
      "foot": "/shaiya/armor_dl_demf_foot_29.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_29.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_29.bin",
      "lower": "/shaiya/armor_dl_demr_lower_29.bin",
      "hand": "/shaiya/armor_dl_demr_hand_29.bin",
      "foot": "/shaiya/armor_dl_demr_foot_29.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_29.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_29.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_29.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_29.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_29.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_29.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_29.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_29.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_29.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_29.bin"
    }
  },
  "dlc_30": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_30.bin",
      "lower": "/shaiya/armor_dl_humf_lower_30.bin",
      "hand": "/shaiya/armor_dl_humf_hand_30.bin",
      "foot": "/shaiya/armor_dl_humf_foot_30.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_30.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_30.bin",
      "lower": "/shaiya/armor_dl_humm_lower_30.bin",
      "hand": "/shaiya/armor_dl_humm_hand_30.bin",
      "foot": "/shaiya/armor_dl_humm_foot_30.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_30.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_30.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_30.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_30.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_30.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_30.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_30.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_30.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_30.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_30.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_30.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_30.bin",
      "lower": "/shaiya/armor_dl_demf_lower_30.bin",
      "hand": "/shaiya/armor_dl_demf_hand_30.bin",
      "foot": "/shaiya/armor_dl_demf_foot_30.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_30.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_30.bin",
      "lower": "/shaiya/armor_dl_demr_lower_30.bin",
      "hand": "/shaiya/armor_dl_demr_hand_30.bin",
      "foot": "/shaiya/armor_dl_demr_foot_30.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_30.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_30.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_30.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_30.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_30.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_30.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_30.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_30.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_30.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_30.bin"
    }
  },
  "dlc_31": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_31.bin",
      "lower": "/shaiya/armor_dl_humf_lower_31.bin",
      "hand": "/shaiya/armor_dl_humf_hand_31.bin",
      "foot": "/shaiya/armor_dl_humf_foot_31.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_31.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_31.bin",
      "lower": "/shaiya/armor_dl_humm_lower_31.bin",
      "hand": "/shaiya/armor_dl_humm_hand_31.bin",
      "foot": "/shaiya/armor_dl_humm_foot_31.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_31.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_31.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_31.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_31.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_31.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_31.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_31.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_31.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_31.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_31.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_31.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_31.bin",
      "lower": "/shaiya/armor_dl_demf_lower_31.bin",
      "hand": "/shaiya/armor_dl_demf_hand_31.bin",
      "foot": "/shaiya/armor_dl_demf_foot_31.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_31.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_31.bin",
      "lower": "/shaiya/armor_dl_demr_lower_31.bin",
      "hand": "/shaiya/armor_dl_demr_hand_31.bin",
      "foot": "/shaiya/armor_dl_demr_foot_31.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_31.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_31.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_31.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_31.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_31.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_31.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_31.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_31.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_31.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_31.bin"
    }
  },
  "dlc_32": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_32.bin",
      "lower": "/shaiya/armor_dl_humf_lower_32.bin",
      "hand": "/shaiya/armor_dl_humf_hand_32.bin",
      "foot": "/shaiya/armor_dl_humf_foot_32.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_32.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_32.bin",
      "lower": "/shaiya/armor_dl_humm_lower_32.bin",
      "hand": "/shaiya/armor_dl_humm_hand_32.bin",
      "foot": "/shaiya/armor_dl_humm_foot_32.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_32.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_32.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_32.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_32.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_32.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_32.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_32.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_32.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_32.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_32.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_32.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_32.bin",
      "lower": "/shaiya/armor_dl_demf_lower_32.bin",
      "hand": "/shaiya/armor_dl_demf_hand_32.bin",
      "foot": "/shaiya/armor_dl_demf_foot_32.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_32.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_32.bin",
      "lower": "/shaiya/armor_dl_demr_lower_32.bin",
      "hand": "/shaiya/armor_dl_demr_hand_32.bin",
      "foot": "/shaiya/armor_dl_demr_foot_32.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_32.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_32.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_32.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_32.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_32.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_32.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_32.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_32.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_32.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_32.bin"
    }
  },
  "dlc_33": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_33.bin",
      "lower": "/shaiya/armor_dl_humf_lower_33.bin",
      "hand": "/shaiya/armor_dl_humf_hand_33.bin",
      "foot": "/shaiya/armor_dl_humf_foot_33.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_33.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_33.bin",
      "lower": "/shaiya/armor_dl_humm_lower_33.bin",
      "hand": "/shaiya/armor_dl_humm_hand_33.bin",
      "foot": "/shaiya/armor_dl_humm_foot_33.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_33.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_33.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_33.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_33.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_33.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_33.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_33.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_33.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_33.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_33.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_33.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_33.bin",
      "lower": "/shaiya/armor_dl_demf_lower_33.bin",
      "hand": "/shaiya/armor_dl_demf_hand_33.bin",
      "foot": "/shaiya/armor_dl_demf_foot_33.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_33.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_33.bin",
      "lower": "/shaiya/armor_dl_demr_lower_33.bin",
      "hand": "/shaiya/armor_dl_demr_hand_33.bin",
      "foot": "/shaiya/armor_dl_demr_foot_33.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_33.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_33.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_33.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_33.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_33.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_33.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_33.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_33.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_33.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_33.bin"
    }
  },
  "dlc_34": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_34.bin",
      "lower": "/shaiya/armor_dl_humf_lower_34.bin",
      "hand": "/shaiya/armor_dl_humf_hand_34.bin",
      "foot": "/shaiya/armor_dl_humf_foot_34.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_34.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_34.bin",
      "lower": "/shaiya/armor_dl_humm_lower_34.bin",
      "hand": "/shaiya/armor_dl_humm_hand_34.bin",
      "foot": "/shaiya/armor_dl_humm_foot_34.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_34.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_34.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_34.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_34.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_34.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_34.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_34.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_34.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_34.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_34.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_34.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_34.bin",
      "lower": "/shaiya/armor_dl_demf_lower_34.bin",
      "hand": "/shaiya/armor_dl_demf_hand_34.bin",
      "foot": "/shaiya/armor_dl_demf_foot_34.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_34.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_34.bin",
      "lower": "/shaiya/armor_dl_demr_lower_34.bin",
      "hand": "/shaiya/armor_dl_demr_hand_34.bin",
      "foot": "/shaiya/armor_dl_demr_foot_34.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_34.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_34.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_34.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_34.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_34.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_34.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_34.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_34.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_34.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_34.bin"
    }
  },
  "dlc_35": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_35.bin",
      "lower": "/shaiya/armor_dl_humf_lower_35.bin",
      "hand": "/shaiya/armor_dl_humf_hand_35.bin",
      "foot": "/shaiya/armor_dl_humf_foot_35.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_35.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_35.bin",
      "lower": "/shaiya/armor_dl_humm_lower_35.bin",
      "hand": "/shaiya/armor_dl_humm_hand_35.bin",
      "foot": "/shaiya/armor_dl_humm_foot_35.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_35.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_35.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_35.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_35.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_35.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_35.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_35.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_35.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_35.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_35.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_35.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_35.bin",
      "lower": "/shaiya/armor_dl_demf_lower_35.bin",
      "hand": "/shaiya/armor_dl_demf_hand_35.bin",
      "foot": "/shaiya/armor_dl_demf_foot_35.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_35.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_35.bin",
      "lower": "/shaiya/armor_dl_demr_lower_35.bin",
      "hand": "/shaiya/armor_dl_demr_hand_35.bin",
      "foot": "/shaiya/armor_dl_demr_foot_35.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_35.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_35.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_35.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_35.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_35.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_35.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_35.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_35.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_35.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_35.bin"
    }
  },
  "dlc_36": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_36.bin",
      "lower": "/shaiya/armor_dl_humf_lower_36.bin",
      "hand": "/shaiya/armor_dl_humf_hand_36.bin",
      "foot": "/shaiya/armor_dl_humf_foot_36.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_36.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_36.bin",
      "lower": "/shaiya/armor_dl_humm_lower_36.bin",
      "hand": "/shaiya/armor_dl_humm_hand_36.bin",
      "foot": "/shaiya/armor_dl_humm_foot_36.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_36.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_36.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_36.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_36.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_36.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_36.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_36.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_36.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_36.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_36.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_36.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_36.bin",
      "lower": "/shaiya/armor_dl_demf_lower_36.bin",
      "hand": "/shaiya/armor_dl_demf_hand_36.bin",
      "foot": "/shaiya/armor_dl_demf_foot_36.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_36.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_36.bin",
      "lower": "/shaiya/armor_dl_demr_lower_36.bin",
      "hand": "/shaiya/armor_dl_demr_hand_36.bin",
      "foot": "/shaiya/armor_dl_demr_foot_36.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_36.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_36.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_36.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_36.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_36.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_36.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_36.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_36.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_36.bin"
    }
  },
  "dlc_37": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_37.bin",
      "lower": "/shaiya/armor_dl_humf_lower_37.bin",
      "hand": "/shaiya/armor_dl_humf_hand_37.bin",
      "foot": "/shaiya/armor_dl_humf_foot_37.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_37.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_37.bin",
      "lower": "/shaiya/armor_dl_humm_lower_37.bin",
      "hand": "/shaiya/armor_dl_humm_hand_37.bin",
      "foot": "/shaiya/armor_dl_humm_foot_37.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_37.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_37.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_37.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_37.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_37.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_37.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_37.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_37.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_37.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_37.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_37.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_37.bin",
      "lower": "/shaiya/armor_dl_demf_lower_37.bin",
      "hand": "/shaiya/armor_dl_demf_hand_37.bin",
      "foot": "/shaiya/armor_dl_demf_foot_37.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_37.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_37.bin",
      "lower": "/shaiya/armor_dl_demr_lower_37.bin",
      "hand": "/shaiya/armor_dl_demr_hand_37.bin",
      "foot": "/shaiya/armor_dl_demr_foot_37.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_37.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_37.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_37.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_37.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_37.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_37.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_37.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_37.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_37.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_37.bin"
    }
  },
  "dlc_38": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_38.bin",
      "lower": "/shaiya/armor_dl_humf_lower_38.bin",
      "hand": "/shaiya/armor_dl_humf_hand_38.bin",
      "foot": "/shaiya/armor_dl_humf_foot_38.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_38.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_38.bin",
      "lower": "/shaiya/armor_dl_humm_lower_38.bin",
      "hand": "/shaiya/armor_dl_humm_hand_38.bin",
      "foot": "/shaiya/armor_dl_humm_foot_38.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_38.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_38.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_38.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_38.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_38.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_38.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_38.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_38.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_38.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_38.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_38.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_38.bin",
      "lower": "/shaiya/armor_dl_demf_lower_38.bin",
      "hand": "/shaiya/armor_dl_demf_hand_38.bin",
      "foot": "/shaiya/armor_dl_demf_foot_38.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_38.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_38.bin",
      "lower": "/shaiya/armor_dl_demr_lower_38.bin",
      "hand": "/shaiya/armor_dl_demr_hand_38.bin",
      "foot": "/shaiya/armor_dl_demr_foot_38.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_38.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_38.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_38.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_38.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_38.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_38.bin"
    },
    "viwr": {
      "lower": "/shaiya/armor_dl_viwr_lower_38.bin",
      "hand": "/shaiya/armor_dl_viwr_hand_38.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_38.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_38.bin"
    }
  },
  "dlc_39": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_39.bin",
      "lower": "/shaiya/armor_dl_humf_lower_39.bin",
      "hand": "/shaiya/armor_dl_humf_hand_39.bin",
      "foot": "/shaiya/armor_dl_humf_foot_39.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_39.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_39.bin",
      "lower": "/shaiya/armor_dl_humm_lower_39.bin",
      "hand": "/shaiya/armor_dl_humm_hand_39.bin",
      "foot": "/shaiya/armor_dl_humm_foot_39.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_39.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_39.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_39.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_39.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_39.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_39.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_39.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_39.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_39.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_39.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_39.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_39.bin",
      "lower": "/shaiya/armor_dl_demf_lower_39.bin",
      "hand": "/shaiya/armor_dl_demf_hand_39.bin",
      "foot": "/shaiya/armor_dl_demf_foot_39.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_39.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_39.bin",
      "lower": "/shaiya/armor_dl_demr_lower_39.bin",
      "hand": "/shaiya/armor_dl_demr_hand_39.bin",
      "foot": "/shaiya/armor_dl_demr_foot_39.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_39.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_39.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_39.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_39.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_39.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_39.bin"
    },
    "viwr": {
      "hand": "/shaiya/armor_dl_viwr_hand_39.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_39.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_39.bin"
    }
  },
  "dlc_40": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_40.bin",
      "lower": "/shaiya/armor_dl_humf_lower_40.bin",
      "hand": "/shaiya/armor_dl_humf_hand_40.bin",
      "foot": "/shaiya/armor_dl_humf_foot_40.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_40.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_40.bin",
      "lower": "/shaiya/armor_dl_humm_lower_40.bin",
      "hand": "/shaiya/armor_dl_humm_hand_40.bin",
      "foot": "/shaiya/armor_dl_humm_foot_40.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_40.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_40.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_40.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_40.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_40.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_40.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_40.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_40.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_40.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_40.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_40.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_40.bin",
      "lower": "/shaiya/armor_dl_demf_lower_40.bin",
      "hand": "/shaiya/armor_dl_demf_hand_40.bin",
      "foot": "/shaiya/armor_dl_demf_foot_40.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_40.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_40.bin",
      "lower": "/shaiya/armor_dl_demr_lower_40.bin",
      "hand": "/shaiya/armor_dl_demr_hand_40.bin",
      "foot": "/shaiya/armor_dl_demr_foot_40.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_40.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_40.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_40.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_40.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_40.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_40.bin"
    },
    "viwr": {
      "hand": "/shaiya/armor_dl_viwr_hand_40.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_40.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_40.bin"
    }
  },
  "dlc_41": {
    "humf": {
      "upper": "/shaiya/armor_dl_humf_upper_41.bin",
      "lower": "/shaiya/armor_dl_humf_lower_41.bin",
      "hand": "/shaiya/armor_dl_humf_hand_41.bin",
      "foot": "/shaiya/armor_dl_humf_foot_41.bin",
      "helmet": "/shaiya/armor_dl_humf_helmet_41.bin"
    },
    "humm": {
      "upper": "/shaiya/armor_dl_humm_upper_41.bin",
      "lower": "/shaiya/armor_dl_humm_lower_41.bin",
      "hand": "/shaiya/armor_dl_humm_hand_41.bin",
      "foot": "/shaiya/armor_dl_humm_foot_41.bin",
      "helmet": "/shaiya/armor_dl_humm_helmet_41.bin"
    },
    "elwr": {
      "upper": "/shaiya/armor_dl_elwr_upper_41.bin",
      "lower": "/shaiya/armor_dl_elwr_lower_41.bin",
      "hand": "/shaiya/armor_dl_elwr_hand_41.bin",
      "foot": "/shaiya/armor_dl_elwr_foot_41.bin",
      "helmet": "/shaiya/armor_dl_elwr_helmet_41.bin"
    },
    "elmm": {
      "upper": "/shaiya/armor_dl_elmm_upper_41.bin",
      "lower": "/shaiya/armor_dl_elmm_lower_41.bin",
      "hand": "/shaiya/armor_dl_elmm_hand_41.bin",
      "foot": "/shaiya/armor_dl_elmm_foot_41.bin",
      "helmet": "/shaiya/armor_dl_elmm_helmet_41.bin"
    },
    "demf": {
      "upper": "/shaiya/armor_dl_demf_upper_41.bin",
      "lower": "/shaiya/armor_dl_demf_lower_41.bin",
      "hand": "/shaiya/armor_dl_demf_hand_41.bin",
      "foot": "/shaiya/armor_dl_demf_foot_41.bin",
      "helmet": "/shaiya/armor_dl_demf_helmet_41.bin"
    },
    "demr": {
      "upper": "/shaiya/armor_dl_demr_upper_41.bin",
      "lower": "/shaiya/armor_dl_demr_lower_41.bin",
      "hand": "/shaiya/armor_dl_demr_hand_41.bin",
      "foot": "/shaiya/armor_dl_demr_foot_41.bin",
      "helmet": "/shaiya/armor_dl_demr_helmet_41.bin"
    },
    "vimm": {
      "upper": "/shaiya/armor_dl_vimm_upper_41.bin",
      "lower": "/shaiya/armor_dl_vimm_lower_41.bin",
      "hand": "/shaiya/armor_dl_vimm_hand_41.bin",
      "foot": "/shaiya/armor_dl_vimm_foot_41.bin",
      "helmet": "/shaiya/armor_dl_vimm_helmet_41.bin"
    },
    "viwr": {
      "hand": "/shaiya/armor_dl_viwr_hand_41.bin",
      "foot": "/shaiya/armor_dl_viwr_foot_41.bin",
      "helmet": "/shaiya/armor_dl_viwr_helmet_41.bin"
    }
  }
};

export const EXTRA_COSMETIC_MALL_ITEMS: MallItem[] = [
  {
    "id": "mall_wings_ovi",
    "name": "Alas Arcángel Ovi",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Arcángel Ovi de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 9,
    "accent": "#fef08a",
    "itemKind": "wings",
    "wingsId": "wings_ovi"
  },
  {
    "id": "mall_wings_azul_mal",
    "name": "Alas Azul Malignas",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Azul Malignas de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 27,
    "accent": "#3b82f6",
    "itemKind": "wings",
    "wingsId": "wings_azul_mal"
  },
  {
    "id": "mall_wings_wing_12",
    "name": "Alas Dragón Celesta",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Dragón Celesta de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 12,
    "accent": "#38bdf8",
    "itemKind": "wings",
    "wingsId": "wings_wing_12"
  },
  {
    "id": "mall_wings_wing_13",
    "name": "Alas Dragón Obsidiana",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Dragón Obsidiana de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 13,
    "accent": "#a78bfa",
    "itemKind": "wings",
    "wingsId": "wings_wing_13"
  },
  {
    "id": "mall_wings_china_01",
    "name": "Alas Imperiales Oriente 1",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 1 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 11,
    "accent": "#eab308",
    "itemKind": "wings",
    "wingsId": "wings_china_01"
  },
  {
    "id": "mall_wings_china_10",
    "name": "Alas Imperiales Oriente 10",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 10 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 20,
    "accent": "#f43f5e",
    "itemKind": "wings",
    "wingsId": "wings_china_10"
  },
  {
    "id": "mall_wings_china_02",
    "name": "Alas Imperiales Oriente 2",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 2 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 12,
    "accent": "#10b981",
    "itemKind": "wings",
    "wingsId": "wings_china_02"
  },
  {
    "id": "mall_wings_china_03",
    "name": "Alas Imperiales Oriente 3",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 3 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 13,
    "accent": "#ec4899",
    "itemKind": "wings",
    "wingsId": "wings_china_03"
  },
  {
    "id": "mall_wings_china_04",
    "name": "Alas Imperiales Oriente 4",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 4 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 14,
    "accent": "#6366f1",
    "itemKind": "wings",
    "wingsId": "wings_china_04"
  },
  {
    "id": "mall_wings_china_05",
    "name": "Alas Imperiales Oriente 5",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 5 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 15,
    "accent": "#14b8a6",
    "itemKind": "wings",
    "wingsId": "wings_china_05"
  },
  {
    "id": "mall_wings_china_06",
    "name": "Alas Imperiales Oriente 6",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 6 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 16,
    "accent": "#f59e0b",
    "itemKind": "wings",
    "wingsId": "wings_china_06"
  },
  {
    "id": "mall_wings_china_07",
    "name": "Alas Imperiales Oriente 7",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 7 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 17,
    "accent": "#e2e8f0",
    "itemKind": "wings",
    "wingsId": "wings_china_07"
  },
  {
    "id": "mall_wings_china_08",
    "name": "Alas Imperiales Oriente 8",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 8 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 18,
    "accent": "#22d3ee",
    "itemKind": "wings",
    "wingsId": "wings_china_08"
  },
  {
    "id": "mall_wings_china_09",
    "name": "Alas Imperiales Oriente 9",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Imperiales Oriente 9 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 19,
    "accent": "#f97316",
    "itemKind": "wings",
    "wingsId": "wings_china_09"
  },
  {
    "id": "mall_wings_lila_fant",
    "name": "Alas Lila Fantasía",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Lila Fantasía de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 26,
    "accent": "#c084fc",
    "itemKind": "wings",
    "wingsId": "wings_lila_fant"
  },
  {
    "id": "mall_wings_rojas_dem",
    "name": "Alas Rojas Demoníacas",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Rojas Demoníacas de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 25,
    "accent": "#dc2626",
    "itemKind": "wings",
    "wingsId": "wings_rojas_dem"
  },
  {
    "id": "mall_wings_wing_02",
    "name": "Alas Rosa Etérea",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Rosa Etérea de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 12,
    "accent": "#f472b6",
    "itemKind": "wings",
    "wingsId": "wings_wing_02"
  },
  {
    "id": "mall_wings_chi45",
    "name": "Alas Verde Fantasía (Chi)",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Verde Fantasía (Chi) de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 30,
    "accent": "#4ade80",
    "itemKind": "wings",
    "wingsId": "wings_chi45"
  },
  {
    "id": "mall_wings_dragon_10",
    "name": "Alas de Dragón 10",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 10 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 19,
    "accent": "#e2e8f0",
    "itemKind": "wings",
    "wingsId": "wings_dragon_10"
  },
  {
    "id": "mall_wings_dragon_11",
    "name": "Alas de Dragón 11",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 11 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 20,
    "accent": "#22d3ee",
    "itemKind": "wings",
    "wingsId": "wings_dragon_11"
  },
  {
    "id": "mall_wings_dragon_12",
    "name": "Alas de Dragón 12",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 12 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 21,
    "accent": "#f97316",
    "itemKind": "wings",
    "wingsId": "wings_dragon_12"
  },
  {
    "id": "mall_wings_dragon_2",
    "name": "Alas de Dragón 2",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 2 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 11,
    "accent": "#38bdf8",
    "itemKind": "wings",
    "wingsId": "wings_dragon_2"
  },
  {
    "id": "mall_wings_dragon_3",
    "name": "Alas de Dragón 3",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 3 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 12,
    "accent": "#a855f7",
    "itemKind": "wings",
    "wingsId": "wings_dragon_3"
  },
  {
    "id": "mall_wings_dragon_4",
    "name": "Alas de Dragón 4",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 4 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 13,
    "accent": "#eab308",
    "itemKind": "wings",
    "wingsId": "wings_dragon_4"
  },
  {
    "id": "mall_wings_dragon_5",
    "name": "Alas de Dragón 5",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 5 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 14,
    "accent": "#10b981",
    "itemKind": "wings",
    "wingsId": "wings_dragon_5"
  },
  {
    "id": "mall_wings_dragon_6",
    "name": "Alas de Dragón 6",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 6 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 15,
    "accent": "#ec4899",
    "itemKind": "wings",
    "wingsId": "wings_dragon_6"
  },
  {
    "id": "mall_wings_dragon_7",
    "name": "Alas de Dragón 7",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 7 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 16,
    "accent": "#6366f1",
    "itemKind": "wings",
    "wingsId": "wings_dragon_7"
  },
  {
    "id": "mall_wings_dragon_8",
    "name": "Alas de Dragón 8",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 8 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 17,
    "accent": "#14b8a6",
    "itemKind": "wings",
    "wingsId": "wings_dragon_8"
  },
  {
    "id": "mall_wings_dragon_9",
    "name": "Alas de Dragón 9",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Dragón 9 de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 18,
    "accent": "#f59e0b",
    "itemKind": "wings",
    "wingsId": "wings_dragon_9"
  },
  {
    "id": "mall_wings_lucifer",
    "name": "Alas de Engaño (Lucifer)",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Engaño (Lucifer) de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 2,
    "accent": "#c084fc",
    "itemKind": "wings",
    "wingsId": "wings_lucifer"
  },
  {
    "id": "mall_wings_chi_17",
    "name": "Alas de Herrería (Chi)",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Herrería (Chi) de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 29,
    "accent": "#fb923c",
    "itemKind": "wings",
    "wingsId": "wings_chi_17"
  },
  {
    "id": "mall_wings_realeza",
    "name": "Alas de Realeza",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas de Realeza de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 28,
    "accent": "#facc15",
    "itemKind": "wings",
    "wingsId": "wings_realeza"
  },
  {
    "id": "mall_wings_wing_11",
    "name": "Alas Ángel Dorado Ovi",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Alas Ángel Dorado Ovi de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 21,
    "accent": "#fde047",
    "itemKind": "wings",
    "wingsId": "wings_wing_11"
  },
  {
    "id": "mall_wings_bag_imp",
    "name": "Mochila Diablillo Imp",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Mochila Diablillo Imp de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 5,
    "accent": "#ef4444",
    "itemKind": "wings",
    "wingsId": "wings_bag_imp"
  },
  {
    "id": "mall_wings_bag_hatch1",
    "name": "Mochila Dragón Bebé I",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Mochila Dragón Bebé I de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 5,
    "accent": "#38bdf8",
    "itemKind": "wings",
    "wingsId": "wings_bag_hatch1"
  },
  {
    "id": "mall_wings_bag_hatch2",
    "name": "Mochila Dragón Bebé II",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Mochila Dragón Bebé II de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 5,
    "accent": "#fb7185",
    "itemKind": "wings",
    "wingsId": "wings_bag_hatch2"
  },
  {
    "id": "mall_wings_bag_apis",
    "name": "Mochila Espíritu Apis",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Mochila Espíritu Apis de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 5,
    "accent": "#f59e0b",
    "itemKind": "wings",
    "wingsId": "wings_bag_apis"
  },
  {
    "id": "mall_wings_bag_spirit",
    "name": "Mochila Espíritu Etain",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Mochila Espíritu Etain de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 5,
    "accent": "#34d399",
    "itemKind": "wings",
    "wingsId": "wings_bag_spirit"
  },
  {
    "id": "mall_wings_bag_undine",
    "name": "Mochila Ondina Marina",
    "price": 0,
    "tab": "Wings",
    "description": "Alas originales Mochila Ondina Marina de Shaiya.",
    "iconKind": "amulet",
    "spriteSheet": "icon_Wing",
    "spriteCell": 5,
    "accent": "#60a5fa",
    "itemKind": "wings",
    "wingsId": "wings_bag_undine"
  },
  {
    "id": "mall_dlc_1",
    "name": "Traje de Conejo",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje de Conejo original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 0,
    "accent": "#f472b6",
    "itemKind": "costume",
    "costumeId": "dlc_1"
  },
  {
    "id": "mall_dlc_2",
    "name": "Disfraz de Abeja",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Disfraz de Abeja original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 1,
    "accent": "#facc15",
    "itemKind": "costume",
    "costumeId": "dlc_2"
  },
  {
    "id": "mall_dlc_3",
    "name": "Uniforme Escolar",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Uniforme Escolar original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 2,
    "accent": "#60a5fa",
    "itemKind": "costume",
    "costumeId": "dlc_3"
  },
  {
    "id": "mall_dlc_4",
    "name": "Disfraz de Pingüino",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Disfraz de Pingüino original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 3,
    "accent": "#38bdf8",
    "itemKind": "costume",
    "costumeId": "dlc_4"
  },
  {
    "id": "mall_dlc_5",
    "name": "Traje de Gángster",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje de Gángster original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 4,
    "accent": "#94a3b8",
    "itemKind": "costume",
    "costumeId": "dlc_5"
  },
  {
    "id": "mall_dlc_6",
    "name": "Traje de Rugby",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje de Rugby original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 6,
    "accent": "#fb923c",
    "itemKind": "costume",
    "costumeId": "dlc_6"
  },
  {
    "id": "mall_dlc_7",
    "name": "Disfraz de Oso",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Disfraz de Oso original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 5,
    "accent": "#d97706",
    "itemKind": "costume",
    "costumeId": "dlc_7"
  },
  {
    "id": "mall_dlc_8",
    "name": "Traje de Mago",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje de Mago original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 8,
    "accent": "#a855f7",
    "itemKind": "costume",
    "costumeId": "dlc_8"
  },
  {
    "id": "mall_dlc_9",
    "name": "Traje Navideño",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje Navideño original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 9,
    "accent": "#ef4444",
    "itemKind": "costume",
    "costumeId": "dlc_9"
  },
  {
    "id": "mall_dlc_10",
    "name": "Emperador Dragón",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Emperador Dragón original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 10,
    "accent": "#f59e0b",
    "itemKind": "costume",
    "costumeId": "dlc_10"
  },
  {
    "id": "mall_dlc_11",
    "name": "Traje Dragón Oscuro",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje Dragón Oscuro original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 11,
    "accent": "#dc2626",
    "itemKind": "costume",
    "costumeId": "dlc_11"
  },
  {
    "id": "mall_dlc_12",
    "name": "Traje Imperial Oriental",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje Imperial Oriental original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 12,
    "accent": "#eab308",
    "itemKind": "costume",
    "costumeId": "dlc_12"
  },
  {
    "id": "mall_dlc_13",
    "name": "Traje de Detective",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje de Detective original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 13,
    "accent": "#f472b6",
    "itemKind": "costume",
    "costumeId": "dlc_13"
  },
  {
    "id": "mall_dlc_14",
    "name": "Traje de Boda",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje de Boda original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 14,
    "accent": "#fb923c",
    "itemKind": "costume",
    "costumeId": "dlc_14"
  },
  {
    "id": "mall_dlc_15",
    "name": "Camiseta Arsenal",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Arsenal original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 15,
    "accent": "#60a5fa",
    "itemKind": "costume",
    "costumeId": "dlc_15"
  },
  {
    "id": "mall_dlc_16",
    "name": "Camiseta Atlético",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Atlético original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 16,
    "accent": "#facc15",
    "itemKind": "costume",
    "costumeId": "dlc_16"
  },
  {
    "id": "mall_dlc_17",
    "name": "Camiseta Juventus",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Juventus original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 17,
    "accent": "#38bdf8",
    "itemKind": "costume",
    "costumeId": "dlc_17"
  },
  {
    "id": "mall_dlc_18",
    "name": "Camiseta Sporting",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Sporting original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 18,
    "accent": "#a855f7",
    "itemKind": "costume",
    "costumeId": "dlc_18"
  },
  {
    "id": "mall_dlc_19",
    "name": "Camiseta Brasil",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Brasil original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 19,
    "accent": "#ef4444",
    "itemKind": "costume",
    "costumeId": "dlc_19"
  },
  {
    "id": "mall_dlc_20",
    "name": "Camiseta Manchester",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Manchester original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 20,
    "accent": "#4ade80",
    "itemKind": "costume",
    "costumeId": "dlc_20"
  },
  {
    "id": "mall_dlc_21",
    "name": "Camiseta España",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta España original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 21,
    "accent": "#f472b6",
    "itemKind": "costume",
    "costumeId": "dlc_21"
  },
  {
    "id": "mall_dlc_22",
    "name": "Camiseta Argentina",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Argentina original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 22,
    "accent": "#fb923c",
    "itemKind": "costume",
    "costumeId": "dlc_22"
  },
  {
    "id": "mall_dlc_23",
    "name": "Camiseta Trabzonspor",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Trabzonspor original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 23,
    "accent": "#60a5fa",
    "itemKind": "costume",
    "costumeId": "dlc_23"
  },
  {
    "id": "mall_dlc_24",
    "name": "Camiseta Francia",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Francia original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 24,
    "accent": "#facc15",
    "itemKind": "costume",
    "costumeId": "dlc_24"
  },
  {
    "id": "mall_dlc_25",
    "name": "Camiseta Real Madrid",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Real Madrid original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 25,
    "accent": "#38bdf8",
    "itemKind": "costume",
    "costumeId": "dlc_25"
  },
  {
    "id": "mall_dlc_26",
    "name": "Camiseta Liverpñol",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Liverpñol original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 26,
    "accent": "#a855f7",
    "itemKind": "costume",
    "costumeId": "dlc_26"
  },
  {
    "id": "mall_dlc_27",
    "name": "Camiseta Italia",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Italia original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 27,
    "accent": "#ef4444",
    "itemKind": "costume",
    "costumeId": "dlc_27"
  },
  {
    "id": "mall_dlc_28",
    "name": "Camiseta Tottenham",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Tottenham original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 28,
    "accent": "#4ade80",
    "itemKind": "costume",
    "costumeId": "dlc_28"
  },
  {
    "id": "mall_dlc_29",
    "name": "Camiseta Wolfsburg",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Camiseta Wolfsburg original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 29,
    "accent": "#f472b6",
    "itemKind": "costume",
    "costumeId": "dlc_29"
  },
  {
    "id": "mall_dlc_30",
    "name": "Leopard Bikini",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Leopard Bikini original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 30,
    "accent": "#fb923c",
    "itemKind": "costume",
    "costumeId": "dlc_30"
  },
  {
    "id": "mall_dlc_31",
    "name": "Tropical Bikini",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Tropical Bikini original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 31,
    "accent": "#60a5fa",
    "itemKind": "costume",
    "costumeId": "dlc_31"
  },
  {
    "id": "mall_dlc_32",
    "name": "Diving Suit",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Diving Suit original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 32,
    "accent": "#facc15",
    "itemKind": "costume",
    "costumeId": "dlc_32"
  },
  {
    "id": "mall_dlc_33",
    "name": "Firebird",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Firebird original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 33,
    "accent": "#38bdf8",
    "itemKind": "costume",
    "costumeId": "dlc_33"
  },
  {
    "id": "mall_dlc_34",
    "name": "Disfraz de Vampiro",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Disfraz de Vampiro original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 34,
    "accent": "#a855f7",
    "itemKind": "costume",
    "costumeId": "dlc_34"
  },
  {
    "id": "mall_dlc_35",
    "name": "Disfraz de Pirata",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Disfraz de Pirata original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 35,
    "accent": "#ef4444",
    "itemKind": "costume",
    "costumeId": "dlc_35"
  },
  {
    "id": "mall_dlc_36",
    "name": "Traje Noble",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje Noble original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 36,
    "accent": "#4ade80",
    "itemKind": "costume",
    "costumeId": "dlc_36"
  },
  {
    "id": "mall_dlc_37",
    "name": "Navidad Tropical",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Navidad Tropical original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 37,
    "accent": "#f472b6",
    "itemKind": "costume",
    "costumeId": "dlc_37"
  },
  {
    "id": "mall_dlc_38",
    "name": "Edon",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Edon original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 40,
    "accent": "#fb923c",
    "itemKind": "costume",
    "costumeId": "dlc_38"
  },
  {
    "id": "mall_dlc_39",
    "name": "Aria",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Aria original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 38,
    "accent": "#60a5fa",
    "itemKind": "costume",
    "costumeId": "dlc_39"
  },
  {
    "id": "mall_dlc_40",
    "name": "Crisantemo",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Crisantemo original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 39,
    "accent": "#facc15",
    "itemKind": "costume",
    "costumeId": "dlc_40"
  },
  {
    "id": "mall_dlc_41",
    "name": "Traje Masacre",
    "price": 0,
    "tab": "Costumes",
    "description": "Atuendo DualLayer Traje Masacre original de Shaiya.",
    "iconKind": "boots",
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 41,
    "accent": "#38bdf8",
    "itemKind": "costume",
    "costumeId": "dlc_41"
  },
  {
    "id": "mall_pet_m_1",
    "name": "Pet: Águila",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Águila original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 0,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_1"
  },
  {
    "id": "mall_pet_m_2",
    "name": "Pet: Zorro",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Zorro original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 1,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_2"
  },
  {
    "id": "mall_pet_m_3",
    "name": "Pet: Lechuza",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Lechuza original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 2,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_3"
  },
  {
    "id": "mall_pet_m_4",
    "name": "Pet: Lobo",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Lobo original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 3,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_4"
  },
  {
    "id": "mall_pet_m_5",
    "name": "Pet: Croa de Raptor",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Croa de Raptor original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 4,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_5"
  },
  {
    "id": "mall_pet_m_6",
    "name": "Pet: Comadreja",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Comadreja original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 5,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_6"
  },
  {
    "id": "mall_pet_m_7",
    "name": "Pet: Golem rojo",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Golem rojo original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 51,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_7"
  },
  {
    "id": "mall_pet_m_8",
    "name": "Pet: Golem verde",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Golem verde original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 40,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_8"
  },
  {
    "id": "mall_pet_m_9",
    "name": "Pet: Golem azul",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Golem azul original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 41,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_9"
  },
  {
    "id": "mall_pet_m_10",
    "name": "Pet: Golem dorado",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Golem dorado original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 42,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_10"
  },
  {
    "id": "mall_pet_m_11",
    "name": "Pet: León blanco",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante León blanco original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 43,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_11"
  },
  {
    "id": "mall_pet_m_12",
    "name": "Pet: Albitro",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Albitro original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 44,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_12"
  },
  {
    "id": "mall_pet_m_13",
    "name": "Pet: Escorpin rojo",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Escorpin rojo original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 45,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_13"
  },
  {
    "id": "mall_pet_m_14",
    "name": "Pet: Gallo rojo",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Gallo rojo original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 46,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_14"
  },
  {
    "id": "mall_pet_m_15",
    "name": "Pet: Rana Gigante",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Rana Gigante original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 47,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_15"
  },
  {
    "id": "mall_pet_m_16",
    "name": "Pet: Lady fantasma",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Lady fantasma original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 48,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_16"
  },
  {
    "id": "mall_pet_m_17",
    "name": "Pet: Conejita bug",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Conejita bug original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 49,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_17"
  },
  {
    "id": "mall_pet_m_18",
    "name": "Pet: Pez globo bug",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Pez globo bug original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 50,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_18"
  },
  {
    "id": "mall_pet_m_19",
    "name": "Pet: Caballo fantasma",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Caballo fantasma original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 53,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_19"
  },
  {
    "id": "mall_pet_m_20",
    "name": "Pet: Troll",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Troll original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 54,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_20"
  },
  {
    "id": "mall_pet_m_21",
    "name": "Pet: Lady roja",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Lady roja original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 55,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_21"
  },
  {
    "id": "mall_pet_m_22",
    "name": "Pet: Espadachin",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Espadachin original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 56,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_22"
  },
  {
    "id": "mall_pet_m_23",
    "name": "Pet: Gordo",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Gordo original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 57,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_23"
  },
  {
    "id": "mall_pet_m_24",
    "name": "Pet: Rata dorada",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Rata dorada original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 58,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_24"
  },
  {
    "id": "mall_pet_m_25",
    "name": "Pet: Toro",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Toro original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 59,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_25"
  },
  {
    "id": "mall_pet_m_26",
    "name": "Pet: Franki",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Franki original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 60,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_26"
  },
  {
    "id": "mall_pet_m_27",
    "name": "Pet: Zobi",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Zobi original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 61,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_27"
  },
  {
    "id": "mall_pet_m_28",
    "name": "Pet: Espantapojaros Halloween",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Espantapojaros Halloween original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 16,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_28"
  },
  {
    "id": "mall_pet_m_29",
    "name": "Pet: Payaso de Halloween",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Payaso de Halloween original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 17,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_29"
  },
  {
    "id": "mall_pet_m_30",
    "name": "Pet: Oveja Blanca",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Oveja Blanca original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 18,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_30"
  },
  {
    "id": "mall_pet_m_31",
    "name": "Pet: Oveja Moteada",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Oveja Moteada original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 19,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_31"
  },
  {
    "id": "mall_pet_m_32",
    "name": "Pet: Oveja Negra",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Oveja Negra original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 20,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_32"
  },
  {
    "id": "mall_pet_m_33",
    "name": "Pet: Miniconejito",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Miniconejito original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 22,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_33"
  },
  {
    "id": "mall_pet_m_34",
    "name": "Pet: Gallina Molesta",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Gallina Molesta original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 21,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_34"
  },
  {
    "id": "mall_pet_m_35",
    "name": "Pet: Panda",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Panda original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 41,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_35"
  },
  {
    "id": "mall_pet_m_36",
    "name": "Pet: Panda Bebe",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Panda Bebe original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 42,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_36"
  },
  {
    "id": "mall_pet_m_37",
    "name": "Pet: MK-1",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK-1 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 6,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_37"
  },
  {
    "id": "mall_pet_m_38",
    "name": "Pet: MK2",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK2 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 7,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_38"
  },
  {
    "id": "mall_pet_m_39",
    "name": "Pet: MK3",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK3 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 8,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_39"
  },
  {
    "id": "mall_pet_m_40",
    "name": "Pet: MK4",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK4 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 9,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_40"
  },
  {
    "id": "mall_pet_m_41",
    "name": "Pet: MK5",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK5 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 10,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_41"
  },
  {
    "id": "mall_pet_m_42",
    "name": "Pet: MK6",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK6 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 11,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_42"
  },
  {
    "id": "mall_pet_m_43",
    "name": "Pet: MK7",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK7 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 12,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_43"
  },
  {
    "id": "mall_pet_m_44",
    "name": "Pet: Mk-8",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Mk-8 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 33,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_44"
  },
  {
    "id": "mall_pet_m_45",
    "name": "Pet: MK-9",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK-9 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 34,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_45"
  },
  {
    "id": "mall_pet_m_46",
    "name": "Pet: MK-10",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante MK-10 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 35,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_46"
  },
  {
    "id": "mall_pet_m_47",
    "name": "Pet: Draculina",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Draculina original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 36,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_47"
  },
  {
    "id": "mall_pet_m_48",
    "name": "Pet: Corupta",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Corupta original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 37,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_48"
  },
  {
    "id": "mall_pet_m_49",
    "name": "Pet: [SP] Chocolate",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante [SP] Chocolate original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 25,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_49"
  },
  {
    "id": "mall_pet_m_50",
    "name": "Pet: [SP] Bombon",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante [SP] Bombon original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 23,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_50"
  },
  {
    "id": "mall_pet_m_51",
    "name": "Pet: [SP] Merengue",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante [SP] Merengue original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 24,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_51"
  },
  {
    "id": "mall_pet_m_52",
    "name": "Pet: Fantasma",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Fantasma original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 38,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_52"
  },
  {
    "id": "mall_pet_m_53",
    "name": "Pet: Drogon",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Drogon original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 27,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_53"
  },
  {
    "id": "mall_pet_m_54",
    "name": "Pet: Lobo Fantasmal",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Lobo Fantasmal original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 28,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_54"
  },
  {
    "id": "mall_pet_m_55",
    "name": "Pet: Viento Gris",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Viento Gris original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 26,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_55"
  },
  {
    "id": "mall_pet_m_56",
    "name": "Pet: Perro Loco 3 semanas",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Perro Loco 3 semanas original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 30,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_56"
  },
  {
    "id": "mall_pet_m_57",
    "name": "Pet: Perro Loco Rockero 3 s",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Perro Loco Rockero 3 s original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 31,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_57"
  },
  {
    "id": "mall_pet_m_58",
    "name": "Pet: Perro Loco Fashionista 3 d",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Perro Loco Fashionista 3 d original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 29,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_58"
  },
  {
    "id": "mall_pet_m_59",
    "name": "Pet: Sño el Docil",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Sño el Docil original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 32,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_59"
  },
  {
    "id": "mall_pet_m_61",
    "name": "Pet: Cabra",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Cabra original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 39,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_61"
  },
  {
    "id": "mall_pet_m_62",
    "name": "Pet: Oveja Blanca",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Oveja Blanca original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 18,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_62"
  },
  {
    "id": "mall_pet_m_63",
    "name": "Pet: Tigre blanco",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Tigre blanco original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 52,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_63"
  },
  {
    "id": "mall_pet_m_64",
    "name": "Pet: Obscurro bugg",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Obscurro bugg original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 62,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_64"
  },
  {
    "id": "mall_pet_m_65",
    "name": "Pet: Jabali oro",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Jabali oro original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 106,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_65"
  },
  {
    "id": "mall_pet_m_66",
    "name": "Pet: Fox china",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Fox china original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 107,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_66"
  },
  {
    "id": "mall_pet_m_67",
    "name": "Pet: Vampiresa",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Vampiresa original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 108,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_67"
  },
  {
    "id": "mall_pet_m_68",
    "name": "Pet: Diosa furia",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Diosa furia original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 66,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_68"
  },
  {
    "id": "mall_pet_m_69",
    "name": "Pet: Diosa luz",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Diosa luz original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 67,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_69"
  },
  {
    "id": "mall_pet_m_70",
    "name": "Pet: Gini",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Gini original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 109,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_70"
  },
  {
    "id": "mall_pet_m_71",
    "name": "Pet: Gatituu",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Gatituu original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 110,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_71"
  },
  {
    "id": "mall_pet_m_72",
    "name": "Pet: Perrituu",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Perrituu original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 111,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_72"
  },
  {
    "id": "mall_pet_m_73",
    "name": "Pet: Alien",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Alien original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 112,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_73"
  },
  {
    "id": "mall_pet_m_74",
    "name": "Pet: Espiritu morado",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Espiritu morado original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 113,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_74"
  },
  {
    "id": "mall_pet_m_75",
    "name": "Pet: Oso armado",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Oso armado original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 73,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_75"
  },
  {
    "id": "mall_pet_m_76",
    "name": "Pet: Osituu",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Osituu original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 114,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_76"
  },
  {
    "id": "mall_pet_m_77",
    "name": "Pet: Diabla",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Diabla original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 75,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_77"
  },
  {
    "id": "mall_pet_m_78",
    "name": "Pet: Tigre Armado",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Tigre Armado original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 76,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_78"
  },
  {
    "id": "mall_pet_m_79",
    "name": "Pet: Espiritu Dragón",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Espiritu Dragón original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 115,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_79"
  },
  {
    "id": "mall_pet_m_80",
    "name": "Pet: Eespiritu Dragón",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Eespiritu Dragón original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 129,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_80"
  },
  {
    "id": "mall_pet_m_81",
    "name": "Pet: Nene",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Nene original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 116,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_81"
  },
  {
    "id": "mall_pet_m_82",
    "name": "Pet: Luna",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Luna original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 117,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_82"
  },
  {
    "id": "mall_pet_m_83",
    "name": "Pet: Gato volador",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Gato volador original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 118,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_83"
  },
  {
    "id": "mall_pet_m_84",
    "name": "Pet: Angela",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Angela original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 82,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_84"
  },
  {
    "id": "mall_pet_m_85",
    "name": "Pet: Vanus",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Vanus original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 83,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_85"
  },
  {
    "id": "mall_pet_m_86",
    "name": "Pet: Cripto",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Cripto original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 84,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_86"
  },
  {
    "id": "mall_pet_m_87",
    "name": "Pet: Queen",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Queen original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 85,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_87"
  },
  {
    "id": "mall_pet_m_88",
    "name": "Pet: Búho Negro",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Búho Negro original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 86,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_88"
  },
  {
    "id": "mall_pet_m_90",
    "name": "Pet: Dragón",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Dragón original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 87,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_90"
  },
  {
    "id": "mall_pet_m_91",
    "name": "Pet: Funko",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Funko original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 89,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_91"
  },
  {
    "id": "mall_pet_m_92",
    "name": "Pet: Rana Gigante",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Rana Gigante original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 88,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_92"
  },
  {
    "id": "mall_pet_m_93",
    "name": "Pet: Rabit Chino",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Rabit Chino original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 130,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_93"
  },
  {
    "id": "mall_pet_m_94",
    "name": "Pet: LEON",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante LEON original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 92,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_94"
  },
  {
    "id": "mall_pet_m_95",
    "name": "Pet: Shandocan",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Shandocan original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 93,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_95"
  },
  {
    "id": "mall_pet_m_96",
    "name": "Pet: Ciber rino",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Ciber rino original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 94,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_96"
  },
  {
    "id": "mall_pet_m_97",
    "name": "Pet: AVE",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante AVE original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 95,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_97"
  },
  {
    "id": "mall_pet_m_98",
    "name": "Pet: 3 cabesas",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante 3 cabesas original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 96,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_98"
  },
  {
    "id": "mall_pet_m_99",
    "name": "Pet: Espiritu rojo",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Espiritu rojo original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 119,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_99"
  },
  {
    "id": "mall_pet_m_100",
    "name": "Pet: Conejo bug",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Conejo bug original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 98,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_100"
  },
  {
    "id": "mall_pet_m_101",
    "name": "Pet: Fruta",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Fruta original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 99,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_101"
  },
  {
    "id": "mall_pet_m_102",
    "name": "Pet: Zombi",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Zombi original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 61,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_102"
  },
  {
    "id": "mall_pet_m_103",
    "name": "Pet: Litle World",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Litle World original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 101,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_103"
  },
  {
    "id": "mall_pet_m_104",
    "name": "Pet: Boss error",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Boss error original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 86,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_104"
  },
  {
    "id": "mall_pet_m_105",
    "name": "Pet: Oveja Peluche",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Oveja Peluche original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 102,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_105"
  },
  {
    "id": "mall_pet_m_106",
    "name": "Pet: Manga",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Manga original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 103,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_106"
  },
  {
    "id": "mall_pet_m_107",
    "name": "Pet: Error 49",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Error 49 original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 68,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_107"
  },
  {
    "id": "mall_pet_m_108",
    "name": "Pet: Rencor Oscuro",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Rencor Oscuro original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 88,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_108"
  },
  {
    "id": "mall_pet_m_111",
    "name": "Pet: Tiburon",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Tiburon original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 120,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_111"
  },
  {
    "id": "mall_pet_m_112",
    "name": "Pet: Calabasin",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Calabasin original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 121,
    "accent": "#22d3ee",
    "itemKind": "pet",
    "petId": "pet_m_112"
  },
  {
    "id": "mall_pet_m_113",
    "name": "Pet: Pajaraco",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Pajaraco original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 122,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_113"
  },
  {
    "id": "mall_pet_m_114",
    "name": "Pet: Bebe rex",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Bebe rex original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 123,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_114"
  },
  {
    "id": "mall_pet_m_115",
    "name": "Pet: Champiñon",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Champiñon original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 124,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_115"
  },
  {
    "id": "mall_pet_m_116",
    "name": "Pet: Ardilita",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Ardilita original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 125,
    "accent": "#facc15",
    "itemKind": "pet",
    "petId": "pet_m_116"
  },
  {
    "id": "mall_pet_m_117",
    "name": "Pet: Fantasmita",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Fantasmita original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 126,
    "accent": "#f472b6",
    "itemKind": "pet",
    "petId": "pet_m_117"
  },
  {
    "id": "mall_pet_m_118",
    "name": "Pet: Cerdo dark",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Cerdo dark original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 127,
    "accent": "#94a3b8",
    "itemKind": "pet",
    "petId": "pet_m_118"
  },
  {
    "id": "mall_pet_m_119",
    "name": "Pet: Cerdo chino",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Cerdo chino original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 128,
    "accent": "#ef4444",
    "itemKind": "pet",
    "petId": "pet_m_119"
  },
  {
    "id": "mall_pet_m_121",
    "name": "Pet: Mini Nordein",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Mini Nordein original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 12,
    "accent": "#fb923c",
    "itemKind": "pet",
    "petId": "pet_m_121"
  },
  {
    "id": "mall_pet_m_122",
    "name": "Pet: Mini Vail Mago",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Mini Vail Mago original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 53,
    "accent": "#a855f7",
    "itemKind": "pet",
    "petId": "pet_m_122"
  },
  {
    "id": "mall_pet_m_123",
    "name": "Pet: Mini Vail Guerrero",
    "price": 0,
    "tab": "Pets",
    "description": "Mascota acompañante Mini Vail Guerrero original de Teos.",
    "iconKind": "coin",
    "spriteSheet": "icon_pet",
    "spriteCell": 54,
    "accent": "#4ade80",
    "itemKind": "pet",
    "petId": "pet_m_123"
  },
  {
    "id": "mall_mount_pegasus_flamingstar",
    "name": "Pegaso Estrella Flameante",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Pegaso Estrella Flameante (+76% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_pegasus_flamingstar"
  },
  {
    "id": "mall_mount_pegasus_halloween",
    "name": "Pegaso de Halloween",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Pegaso de Halloween (+76% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#fb923c",
    "itemKind": "mount",
    "mountId": "mount_pegasus_halloween"
  },
  {
    "id": "mall_mount_pegasus_pinkpearl",
    "name": "Pegaso Perla Rosa",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Pegaso Perla Rosa (+76% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f472b6",
    "itemKind": "mount",
    "mountId": "mount_pegasus_pinkpearl"
  },
  {
    "id": "mall_mount_pegasus_skydancer",
    "name": "Pegaso Danzante del Cielo",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Pegaso Danzante del Cielo (+76% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_pegasus_skydancer"
  },
  {
    "id": "mall_mount_pegasus_starburst",
    "name": "Pegaso Destello Estelar",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Pegaso Destello Estelar (+76% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#facc15",
    "itemKind": "mount",
    "mountId": "mount_pegasus_starburst"
  },
  {
    "id": "mall_mount_star_black",
    "name": "Estrella Negra",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Estrella Negra (+78% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_star_black"
  },
  {
    "id": "mall_mount_star_white",
    "name": "Estrella Blanca",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Estrella Blanca (+78% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_star_white"
  },
  {
    "id": "mall_mount_unicorn_black",
    "name": "Unicornio Negro",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Unicornio Negro (+72% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#a855f7",
    "itemKind": "mount",
    "mountId": "mount_unicorn_black"
  },
  {
    "id": "mall_mount_v_5",
    "name": "Caballo Imperial Blanco",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Caballo Imperial Blanco (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_5"
  },
  {
    "id": "mall_mount_v_6",
    "name": "Tabla Snowboard Clásica",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Snowboard Clásica (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 98,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_6"
  },
  {
    "id": "mall_mount_v_11",
    "name": "Tabla de la Diosa",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla de la Diosa (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_11"
  },
  {
    "id": "mall_mount_v_12",
    "name": "Reno Navideño",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Reno Navideño (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_12"
  },
  {
    "id": "mall_mount_v_13",
    "name": "Reno Navideño Veloz",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Reno Navideño Veloz (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_13"
  },
  {
    "id": "mall_mount_v_14",
    "name": "Fénix Solar Alado",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Fénix Solar Alado (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_14"
  },
  {
    "id": "mall_mount_v_16",
    "name": "Cabra Navideña Luz",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Cabra Navideña Luz (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_16"
  },
  {
    "id": "mall_mount_v_17",
    "name": "Carreta de Halloween",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Carreta de Halloween (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_17"
  },
  {
    "id": "mall_mount_v_18",
    "name": "Cabra Navideña Furia",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Cabra Navideña Furia (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_18"
  },
  {
    "id": "mall_mount_v_19",
    "name": "Corcel Blindado Dorado",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Corcel Blindado Dorado (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_19"
  },
  {
    "id": "mall_mount_v_20",
    "name": "Corcel Blindado Real",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Corcel Blindado Real (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_20"
  },
  {
    "id": "mall_mount_v_21",
    "name": "Fénix Carmesí de Guerra",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Fénix Carmesí de Guerra (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_21"
  },
  {
    "id": "mall_mount_v_22",
    "name": "Elefante de Guerra (Azulfante)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Elefante de Guerra (Azulfante) (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_22"
  },
  {
    "id": "mall_mount_v_23",
    "name": "Tabla Surf Luz",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Luz (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_23"
  },
  {
    "id": "mall_mount_v_24",
    "name": "Tabla Surf Furia",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Furia (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_24"
  },
  {
    "id": "mall_mount_v_25",
    "name": "Tabla Surf Azul",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Azul (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_25"
  },
  {
    "id": "mall_mount_v_26",
    "name": "Tabla Surf Negra",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Negra (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_26"
  },
  {
    "id": "mall_mount_v_27",
    "name": "Tabla Surf Naranja",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Naranja (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_27"
  },
  {
    "id": "mall_mount_v_28",
    "name": "Tabla Surf Elegante",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Elegante (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_28"
  },
  {
    "id": "mall_mount_v_29",
    "name": "Tabla Surf Crazy Boy",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Crazy Boy (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_29"
  },
  {
    "id": "mall_mount_v_30",
    "name": "Tabla Surf Crazy Girl",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla Surf Crazy Girl (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_30"
  },
  {
    "id": "mall_mount_v_31",
    "name": "Nube Nimbus Blanca",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Nube Nimbus Blanca (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_31"
  },
  {
    "id": "mall_mount_v_32",
    "name": "Nube de Tormenta Negra",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Nube de Tormenta Negra (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_32"
  },
  {
    "id": "mall_mount_v_37",
    "name": "Rana Gigante",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Rana Gigante (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_37"
  },
  {
    "id": "mall_mount_v_38",
    "name": "Bestia Funko",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Bestia Funko (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_38"
  },
  {
    "id": "mall_mount_v_39",
    "name": "Shaiya Dragón buggg",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Shaiya Dragón buggg (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_39"
  },
  {
    "id": "mall_mount_v_40",
    "name": "Montura Mística #06",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Mística #06 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_40"
  },
  {
    "id": "mall_mount_v_41",
    "name": "Robot leopardo",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Robot leopardo (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_41"
  },
  {
    "id": "mall_mount_v_42",
    "name": "SANDOCAN",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura SANDOCAN (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_42"
  },
  {
    "id": "mall_mount_v_43",
    "name": "Rinoceronte",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Rinoceronte (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_43"
  },
  {
    "id": "mall_mount_v_44",
    "name": "Fénix",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Fénix (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_44"
  },
  {
    "id": "mall_mount_v_45",
    "name": "Can Cerbero",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Can Cerbero (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_45"
  },
  {
    "id": "mall_mount_v_46",
    "name": "Ice",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Ice (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_46"
  },
  {
    "id": "mall_mount_v_47",
    "name": "Conejo",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Conejo (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_47"
  },
  {
    "id": "mall_mount_v_48",
    "name": "Barril Oriental",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Barril Oriental (+72% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_48"
  },
  {
    "id": "mall_mount_v_49",
    "name": "Barril Cortapiernas",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Barril Cortapiernas (+72% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_49"
  },
  {
    "id": "mall_mount_v_50",
    "name": "Caballo Cíborg",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Caballo Cíborg (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_50"
  },
  {
    "id": "mall_mount_v_51",
    "name": "China cerdo feo",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura China cerdo feo (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_51"
  },
  {
    "id": "mall_mount_v_52",
    "name": "China cerdo guapo",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura China cerdo guapo (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_52"
  },
  {
    "id": "mall_mount_v_53",
    "name": "China cerdo jugueton",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura China cerdo jugueton (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_53"
  },
  {
    "id": "mall_mount_v_54",
    "name": "China cerdo delgado",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura China cerdo delgado (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_54"
  },
  {
    "id": "mall_mount_v_55",
    "name": "China cerdo cochino",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura China cerdo cochino (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_55"
  },
  {
    "id": "mall_mount_v_56",
    "name": "Cerdo estrellas",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Cerdo estrellas (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_56"
  },
  {
    "id": "mall_mount_v_57",
    "name": "Toro",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Toro (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_57"
  },
  {
    "id": "mall_mount_v_58",
    "name": "Dragón Esquelético",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Dragón Esquelético (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_58"
  },
  {
    "id": "mall_mount_v_59",
    "name": "Shaiya Dragón buggg",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Shaiya Dragón buggg (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_59"
  },
  {
    "id": "mall_mount_v_60",
    "name": "Caballo verde",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Caballo verde (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_60"
  },
  {
    "id": "mall_mount_v_61",
    "name": "Fox",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Fox (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_61"
  },
  {
    "id": "mall_mount_v_62",
    "name": "Unicornio tatuado",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Unicornio tatuado (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_62"
  },
  {
    "id": "mall_mount_v_63",
    "name": "Crustáceo",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Crustáceo (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_63"
  },
  {
    "id": "mall_mount_v_64",
    "name": "Tigre Armado",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tigre Armado (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_64"
  },
  {
    "id": "mall_mount_v_65",
    "name": "Escoba",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Escoba (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_65"
  },
  {
    "id": "mall_mount_v_66",
    "name": "León con alas",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura León con alas (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_66"
  },
  {
    "id": "mall_mount_v_67",
    "name": "Ave Fénix",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Ave Fénix (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_67"
  },
  {
    "id": "mall_mount_v_68",
    "name": "Dragón",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Dragón (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_68"
  },
  {
    "id": "mall_mount_v_69",
    "name": "Reno bug",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Reno bug (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_69"
  },
  {
    "id": "mall_mount_v_70",
    "name": "Reno bug 2",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Reno bug 2 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_70"
  },
  {
    "id": "mall_mount_v_71",
    "name": "Tigre",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tigre (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_71"
  },
  {
    "id": "mall_mount_v_72",
    "name": "Tigre 2",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tigre 2 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_72"
  },
  {
    "id": "mall_mount_v_73",
    "name": "Raptor",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Raptor (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_73"
  },
  {
    "id": "mall_mount_v_74",
    "name": "Lobo armado",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Lobo armado (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_74"
  },
  {
    "id": "mall_mount_v_75",
    "name": "Lobo de fuego",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Lobo de fuego (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_75"
  },
  {
    "id": "mall_mount_v_76",
    "name": "Caballo de fuego",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Caballo de fuego (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_76"
  },
  {
    "id": "mall_mount_v_77",
    "name": "Caballo sombra",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Caballo sombra (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_77"
  },
  {
    "id": "mall_mount_v_78",
    "name": "Can Cerbero Azul",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Can Cerbero Azul (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_78"
  },
  {
    "id": "mall_mount_v_79",
    "name": "Tigre de rayos",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tigre de rayos (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_79"
  },
  {
    "id": "mall_mount_v_80",
    "name": "Alien flotante",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Alien flotante (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_80"
  },
  {
    "id": "mall_mount_v_81",
    "name": "Montura Cripto",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Cripto (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_v_81"
  },
  {
    "id": "mall_mount_v_82",
    "name": "Montura Perrito",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Perrito (+74% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_v_82"
  },
  {
    "id": "mall_mount_v_83",
    "name": "Montura Dragón de Rayos",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Dragón de Rayos (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_v_83"
  },
  {
    "id": "mall_mount_v_84",
    "name": "Oso Azul",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Oso Azul (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_84"
  },
  {
    "id": "mall_mount_v_85",
    "name": "Montura Mística #49",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Mística #49 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_85"
  },
  {
    "id": "mall_mount_v_91",
    "name": "Dragón rojo malo",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Dragón rojo malo (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_91"
  },
  {
    "id": "mall_mount_v_92",
    "name": "Montura Mística #56",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Mística #56 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_v_92"
  },
  {
    "id": "mall_mount_v_103",
    "name": "Luna 2",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Luna 2 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_v_103"
  },
  {
    "id": "mall_mount_v_104",
    "name": "Montura Mística #68",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Mística #68 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_v_104"
  },
  {
    "id": "mall_mount_v_107",
    "name": "Montura Mística #71",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Mística #71 (+75% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_v_107"
  },
  {
    "id": "mall_mount_de_0",
    "name": "Piedra Invoca Basilisco (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Basilisco (Nordein) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_de_0"
  },
  {
    "id": "mall_mount_de_1",
    "name": "Piedra Invoca Basilisco Rojo (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Basilisco Rojo (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_de_1"
  },
  {
    "id": "mall_mount_de_10",
    "name": "Montura Nordein #10",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Nordein #10 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_de_10"
  },
  {
    "id": "mall_mount_de_11",
    "name": "Montura Nordein #11",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Nordein #11 (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_de_11"
  },
  {
    "id": "mall_mount_de_12",
    "name": "Reno Navideño (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Reno Navideño (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_de_12"
  },
  {
    "id": "mall_mount_de_13",
    "name": "Reno Navideño Veloz (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Reno Navideño Veloz (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_de_13"
  },
  {
    "id": "mall_mount_de_16",
    "name": "Cabra de Navidad (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Cabra de Navidad (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_de_16"
  },
  {
    "id": "mall_mount_de_17",
    "name": "Carreta de Halloween (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Carreta de Halloween (Nordein) (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_de_17"
  },
  {
    "id": "mall_mount_de_19",
    "name": "Montura Nordein #19",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Nordein #19 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_de_19"
  },
  {
    "id": "mall_mount_de_2",
    "name": "Piedra Invoca Dragón Rojo (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Dragón Rojo (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_de_2"
  },
  {
    "id": "mall_mount_de_20",
    "name": "Montura Nordein #20",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Nordein #20 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_de_20"
  },
  {
    "id": "mall_mount_de_3",
    "name": "Piedra Invoca Dragón Azul (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Dragón Azul (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_de_3"
  },
  {
    "id": "mall_mount_de_4",
    "name": "Piedra Invoca Rhino Armado (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Rhino Armado (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_de_4"
  },
  {
    "id": "mall_mount_de_5",
    "name": "Piedra Invoca Fénix Terrestre (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Fénix Terrestre (Nordein) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_de_5"
  },
  {
    "id": "mall_mount_de_6",
    "name": "Tabla de Snowboard Nordeins (Nordein)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla de Snowboard Nordeins (Nordein) (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_de_6"
  },
  {
    "id": "mall_mount_de_7",
    "name": "Montura Nordein #7",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Nordein #7 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_de_7"
  },
  {
    "id": "mall_mount_de_8",
    "name": "Montura Nordein #8",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Nordein #8 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_de_8"
  },
  {
    "id": "mall_mount_de_9",
    "name": "Montura Nordein #9",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Nordein #9 (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_de_9"
  },
  {
    "id": "mall_mount_el_0",
    "name": "Piedra Invoca Leopardos (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Leopardos (Elfo) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 98,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_el_0"
  },
  {
    "id": "mall_mount_el_1",
    "name": "Piedra Invoca Leopardo Rojo (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Leopardo Rojo (Elfo) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 98,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_el_1"
  },
  {
    "id": "mall_mount_el_10",
    "name": "Montura Elfo #10",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Elfo #10 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_el_10"
  },
  {
    "id": "mall_mount_el_16",
    "name": "Cabra de Navidad (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Cabra de Navidad (Elfo) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_el_16"
  },
  {
    "id": "mall_mount_el_17",
    "name": "Carreta de Halloween (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Carreta de Halloween (Elfo) (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_el_17"
  },
  {
    "id": "mall_mount_el_19",
    "name": "Montura Elfo #19",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Elfo #19 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_el_19"
  },
  {
    "id": "mall_mount_el_2",
    "name": "Piedra Invoca León de Plata (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca León de Plata (Elfo) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_el_2"
  },
  {
    "id": "mall_mount_el_20",
    "name": "Montura Elfo #20",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Elfo #20 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_el_20"
  },
  {
    "id": "mall_mount_el_3",
    "name": "Piedra Invoca León Rojo (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca León Rojo (Elfo) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_el_3"
  },
  {
    "id": "mall_mount_el_4",
    "name": "Piedra Invoca Tigre Blanco (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Tigre Blanco (Elfo) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_el_4"
  },
  {
    "id": "mall_mount_el_5",
    "name": "Piedra Invoca Unicornio Armado (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Unicornio Armado (Elfo) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_el_5"
  },
  {
    "id": "mall_mount_el_6",
    "name": "Tabla de Snowboard Elfos (Elfo)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla de Snowboard Elfos (Elfo) (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 98,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_el_6"
  },
  {
    "id": "mall_mount_el_7",
    "name": "Montura Elfo #7",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Elfo #7 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_el_7"
  },
  {
    "id": "mall_mount_el_8",
    "name": "Montura Elfo #8",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Elfo #8 (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_el_8"
  },
  {
    "id": "mall_mount_el_9",
    "name": "Montura Elfo #9",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Elfo #9 (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_el_9"
  },
  {
    "id": "mall_mount_hu_0",
    "name": "Piedra Invoca Caballos (Luz/Humano)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Caballos (Luz/Humano) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 98,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_hu_0"
  },
  {
    "id": "mall_mount_hu_1",
    "name": "Piedra Invoca Caballo Negro (Luz/Humano)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Caballo Negro (Luz/Humano) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 98,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_hu_1"
  },
  {
    "id": "mall_mount_hu_11",
    "name": "Montura Luz/Humano #11",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Luz/Humano #11 (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_hu_11"
  },
  {
    "id": "mall_mount_hu_19",
    "name": "Montura Luz/Humano #19",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Luz/Humano #19 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_hu_19"
  },
  {
    "id": "mall_mount_hu_2",
    "name": "Piedra Invoca Sunsteed (Luz/Humano)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Sunsteed (Luz/Humano) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_hu_2"
  },
  {
    "id": "mall_mount_hu_20",
    "name": "Montura Luz/Humano #20",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Luz/Humano #20 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_hu_20"
  },
  {
    "id": "mall_mount_hu_3",
    "name": "Piedra Invoca Cuerno de Plata (Luz/Humano)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Cuerno de Plata (Luz/Humano) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_hu_3"
  },
  {
    "id": "mall_mount_hu_4",
    "name": "Piedra Invoca Caballo Armado (Luz/Humano)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Caballo Armado (Luz/Humano) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_hu_4"
  },
  {
    "id": "mall_mount_hu_5",
    "name": "Piedra Invoca Caballo Fantasma (Luz/Humano)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Caballo Fantasma (Luz/Humano) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_hu_5"
  },
  {
    "id": "mall_mount_hu_6",
    "name": "Tabla de Snowboard Humanos (Luz/Humano)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla de Snowboard Humanos (Luz/Humano) (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 98,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_hu_6"
  },
  {
    "id": "mall_mount_hu_7",
    "name": "Montura Luz/Humano #7",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Luz/Humano #7 (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_hu_7"
  },
  {
    "id": "mall_mount_hu_8",
    "name": "Montura Luz/Humano #8",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Luz/Humano #8 (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_hu_8"
  },
  {
    "id": "mall_mount_hu_9",
    "name": "Montura Luz/Humano #9",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Luz/Humano #9 (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_hu_9"
  },
  {
    "id": "mall_mount_vi_0",
    "name": "Piedra Invoca Leopardo Negro (Vail)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Leopardo Negro (Vail) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_vi_0"
  },
  {
    "id": "mall_mount_vi_1",
    "name": "Piedra Invoca Jaguar (Vail)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Jaguar (Vail) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_vi_1"
  },
  {
    "id": "mall_mount_vi_11",
    "name": "Montura Vail #11",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Vail #11 (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_vi_11"
  },
  {
    "id": "mall_mount_vi_19",
    "name": "Montura Vail #19",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Vail #19 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_vi_19"
  },
  {
    "id": "mall_mount_vi_2",
    "name": "Piedra Invoca Lobo Sanguíneo (Vail)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Lobo Sanguíneo (Vail) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_vi_2"
  },
  {
    "id": "mall_mount_vi_20",
    "name": "Montura Vail #20",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Vail #20 (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_vi_20"
  },
  {
    "id": "mall_mount_vi_3",
    "name": "Piedra Invoca Sombra de Lobo (Vail)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Sombra de Lobo (Vail) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#f97316",
    "itemKind": "mount",
    "mountId": "mount_vi_3"
  },
  {
    "id": "mall_mount_vi_4",
    "name": "Piedra Invoca Basilisco Armado (Vail)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Basilisco Armado (Vail) (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#e2e8f0",
    "itemKind": "mount",
    "mountId": "mount_vi_4"
  },
  {
    "id": "mall_mount_vi_5",
    "name": "Piedra Invoca Dragón Dos Cabezas (Vail)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Piedra Invoca Dragón Dos Cabezas (Vail) (+66% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#fde047",
    "itemKind": "mount",
    "mountId": "mount_vi_5"
  },
  {
    "id": "mall_mount_vi_6",
    "name": "Tabla de Snowboard Vails (Vail)",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Tabla de Snowboard Vails (Vail) (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#38bdf8",
    "itemKind": "mount",
    "mountId": "mount_vi_6"
  },
  {
    "id": "mall_mount_vi_7",
    "name": "Montura Vail #7",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Vail #7 (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "accent": "#c084fc",
    "itemKind": "mount",
    "mountId": "mount_vi_7"
  },
  {
    "id": "mall_mount_vi_8",
    "name": "Montura Vail #8",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Vail #8 (+68% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 101,
    "accent": "#ef4444",
    "itemKind": "mount",
    "mountId": "mount_vi_8"
  },
  {
    "id": "mall_mount_vi_9",
    "name": "Montura Vail #9",
    "price": 0,
    "tab": "Mounts",
    "description": "Montura Montura Vail #9 (+70% velocidad).",
    "iconKind": "boots",
    "spriteSheet": "icon_somo",
    "spriteCell": 99,
    "accent": "#4ade80",
    "itemKind": "mount",
    "mountId": "mount_vi_9"
  }
];
