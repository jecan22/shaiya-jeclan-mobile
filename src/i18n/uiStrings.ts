import { AppLanguage } from './types';

export type UiKey =
  | 'lang.sectionTitle'
  | 'lang.sectionSubtitle'
  | 'lang.currentNote'
  // Common / Generic
  | 'common.close'
  | 'common.minimize'
  | 'common.cancel'
  | 'common.accept'
  | 'common.decline'
  | 'common.confirm'
  | 'common.save'
  | 'common.delete'
  | 'common.free'
  | 'common.gold'
  | 'common.levelShort'
  | 'common.pointsShort'
  | 'common.search'
  | 'common.none'
  | 'common.default'
  | 'common.equipped'
  | 'common.inUse'
  | 'common.remove'
  | 'common.equip'
  | 'common.buy'
  | 'common.buyAndEquip'
  | 'common.gift'
  | 'common.send'
  | 'common.online'
  | 'common.offline'
  | 'common.local'
  | 'common.on'
  | 'common.off'
  // Window Titles
  | 'win.mall'
  | 'win.status'
  | 'win.inventory'
  | 'win.skill'
  | 'win.quest'
  | 'win.guild'
  | 'win.blacksmith'
  | 'win.warehouse'
  | 'win.itemmail'
  | 'win.options'
  // Bottom Dock
  | 'dock.status'
  | 'dock.inventory'
  | 'dock.skill'
  | 'dock.quest'
  | 'dock.guild'
  | 'dock.mall'
  | 'dock.options'
  | 'dock.socialHint'
  | 'dock.systemBtn'
  | 'dock.systemMenuTitle'
  | 'dock.blacksmithItem'
  | 'dock.warehouseItem'
  | 'dock.itemmailItem'
  | 'dock.worldMapItem'
  | 'dock.itemMallItem'
  | 'dock.optionsItem'
  | 'dock.closeMenu'
  | 'dock.actionsTitle'
  | 'dock.action.sit'
  | 'dock.action.walk'
  | 'dock.action.autorun'
  | 'dock.action.pickup'
  | 'dock.action.attack'
  | 'dock.action.victory'
  | 'dock.action.beg'
  | 'dock.action.love'
  | 'dock.action.laugh'
  | 'dock.action.clap'
  | 'dock.action.greet'
  | 'dock.action.start'
  | 'dock.action.defeat'
  | 'dock.action.provoke'
  | 'dock.action.insult'
  | 'dock.action.market'
  | 'dock.emote.saludo'
  | 'dock.emote.suplicar'
  | 'dock.emote.triunfo'
  | 'dock.emote.provocar'
  | 'dock.emote.sentar'
  // Chat Panel
  | 'chat.walkBtn'
  | 'chat.walkTitleActive'
  | 'chat.walkTitleIdle'
  | 'chat.runBtn'
  | 'chat.runTitleActive'
  | 'chat.runTitleIdle'
  | 'chat.dragHeaderTitle'
  | 'chat.lockTitle'
  | 'chat.unlockTitle'
  | 'chat.shrinkTitle'
  | 'chat.expandTitle'
  | 'chat.hideTitle'
  | 'chat.resizeTitle'
  | 'chat.openChat'
  | 'chat.channel.todo'
  | 'chat.channel.normal'
  | 'chat.channel.zona'
  | 'chat.channel.intercambio'
  | 'chat.channel.grupo'
  | 'chat.channel.gremio'
  | 'chat.channel.susurro'
  | 'chat.placeholder.todo'
  | 'chat.placeholder.susurro'
  | 'chat.placeholder.susurroTarget'
  | 'chat.placeholder.other'
  | 'chat.sendBtn'
  // Touch & Mount Overlay
  | 'touch.jump'
  | 'touch.jumpTitle'
  | 'touch.attack'
  | 'touch.attackTitle'
  | 'touch.interact'
  | 'touch.interactTitle'
  | 'touch.sit'
  | 'touch.sitTitle'
  | 'touch.mountBtn'
  | 'touch.mountOnTitle'
  | 'touch.mountOffTitle'
  | 'touch.autoBtn'
  | 'touch.autoOnTitle'
  | 'touch.autoOffTitle'
  | 'touch.autoConfigTitle'
  // Minimap & HUD Bars
  | 'minimap.title'
  | 'minimap.worldMapTitle'
  | 'minimap.nearbyPlayersTitle'
  | 'hud.blessingTitle'
  | 'hud.blessingLabel'
  | 'hud.expLabel'
  | 'hud.hpPotTitle'
  | 'hud.mpPotTitle'
  | 'hud.barCollapseTitle'
  | 'hud.barExpandTitle'
  | 'hud.barDragTitle'
  | 'hud.barRotateVertTitle'
  | 'hud.barRotateHorizTitle'
  | 'hud.barAllSlotsTitle'
  | 'hud.barSingleRowTitle'
  | 'hud.barLockTitle'
  | 'hud.barUnlockTitle'
  | 'hud.barResetPosTitle'
  | 'hud.barClearSlotHint'
  | 'hud.playerFrameTitle'
  | 'hud.pwaInstall'
  | 'hud.pwaInstallTitle'
  | 'hud.pwaModalTitle'
  | 'hud.pwaStep1'
  | 'hud.pwaStep2'
  | 'hud.pwaStep3'
  | 'hud.pwaGotIt'
  | 'hud.offlineTitle'
  // Options Window
  | 'opt.resolutionTitle'
  | 'opt.resolution.baja'
  | 'opt.resolution.bajaSub'
  | 'opt.resolution.media'
  | 'opt.resolution.mediaSub'
  | 'opt.resolution.alta'
  | 'opt.resolution.altaSub'
  | 'opt.resolution.ultra'
  | 'opt.resolution.ultraSub'
  | 'opt.audioTitle'
  | 'opt.musicLabel'
  | 'opt.ambientLabel'
  | 'opt.sfxLabel'
  | 'opt.muteAll'
  | 'opt.unmuteAll'
  | 'opt.quickAccessTitle'
  | 'opt.btnBlacksmith'
  | 'opt.btnWarehouse'
  | 'opt.btnItemmail'
  | 'opt.btnGuild'
  | 'opt.btnSkills'
  | 'opt.btnQuests'
  | 'opt.controlsTitle'
  | 'opt.touchButtons'
  | 'opt.cameraSensitivity'
  | 'opt.screenOrientation'
  | 'opt.orientation.landscape'
  | 'opt.orientation.portrait'
  | 'opt.orientation.toggle'
  | 'opt.returnCharSelect'
  | 'opt.logoutAccount'
  // Status Window
  | 'status.classLabel'
  | 'status.modeLabel'
  | 'status.factionLabel'
  | 'status.attackSection'
  | 'status.atkMelee'
  | 'status.atkMagic'
  | 'status.defPhys'
  | 'status.resistMagic'
  | 'status.baseStatsSection'
  | 'status.pointsAvail'
  | 'status.kills'
  | 'status.deaths'
  | 'status.stat.str'
  | 'status.stat.rec'
  | 'status.stat.int'
  | 'status.stat.wis'
  | 'status.stat.dex'
  | 'status.stat.luc'
  // Inventory Window
  | 'inv.paperdollTitle'
  | 'inv.slot.casco'
  | 'inv.slot.armadura'
  | 'inv.slot.pantalon'
  | 'inv.slot.guantes'
  | 'inv.slot.botas'
  | 'inv.slot.arma'
  | 'inv.slot.escudo'
  | 'inv.slot.capa'
  | 'inv.slot.collar'
  | 'inv.slot.anillo1'
  | 'inv.slot.anillo2'
  | 'inv.slot.brazal1'
  | 'inv.slot.brazal2'
  | 'inv.slot.montura'
  | 'inv.slot.mascota'
  | 'inv.slot.traje'
  | 'inv.slot.alas'
  | 'inv.backpackTitle'
  | 'inv.filter.all'
  | 'inv.filter.wings'
  | 'inv.filter.costumes'
  | 'inv.filter.pets'
  | 'inv.filter.mounts'
  | 'inv.filter.gear'
  | 'inv.bagHint'
  | 'inv.activeInWorld'
  | 'inv.saved'
  | 'inv.emptyHint'
  | 'inv.itemHint'
  | 'inv.bagSummary'
  // Skills Window
  | 'skill.tab.Passive'
  | 'skill.tab.Basic'
  | 'skill.tab.Combat'
  | 'skill.tab.Special'
  | 'skill.pointsLabel'
  | 'skill.upgradeBtn'
  | 'skill.assignBtn'
  | 'skill.passiveBadge'
  | 'skill.emptyCategory'
  | 'skill.requires'
  // Quests Window
  | 'quest.available'
  | 'quest.inProgress'
  | 'quest.completed'
  | 'quest.reward'
  | 'quest.expLabel'
  | 'quest.goldLabel'
  | 'quest.empty'
  // Guild Window
  | 'guild.noGuildTitle'
  | 'guild.noGuildDesc'
  | 'guild.namePlaceholder'
  | 'guild.createBtn'
  | 'guild.rankLabel'
  | 'guild.membersLabel'
  | 'guild.noticeLabel'
  | 'guild.saveNoticeBtn'
  | 'guild.disbandBtn'
  // Blacksmith Window
  | 'bs.tab.reparar'
  | 'bs.tab.enlazar'
  | 'bs.tab.extraer'
  | 'bs.tab.encantar'
  | 'bs.tab.vender'
  | 'bs.tab.recrear'
  | 'bs.repairAllBtn'
  | 'bs.repairOneBtn'
  | 'bs.repairEmpty'
  | 'bs.selectGearLabel'
  | 'bs.selectLapisLabel'
  | 'bs.linkBtn'
  | 'bs.extractTitle'
  | 'bs.extractBtn'
  | 'bs.extractEmpty'
  | 'bs.enchantTitle'
  | 'bs.enchantChance'
  | 'bs.enchantBtn'
  | 'bs.enchantMax'
  | 'bs.sellTitle'
  | 'bs.sellBtn'
  | 'bs.recreateTitle'
  | 'bs.recreateBtn'
  | 'bs.noGear'
  | 'bs.noLapis'
  // Warehouse & Itemmail
  | 'wh.vaultTitle'
  | 'wh.vaultSub'
  | 'wh.withdrawBtn'
  | 'wh.invTitle'
  | 'wh.depositBtn'
  | 'wh.vaultEmpty'
  | 'wh.invEmpty'
  | 'im.title'
  | 'im.refreshBtn'
  | 'im.empty'
  | 'im.slotLabel'
  | 'im.takeBtn'
  // Item Mall + GLB Customizer
  | 'mall.balance'
  | 'mall.syncServer'
  | 'mall.liveBadge'
  | 'mall.glbTitle'
  | 'mall.glbUploadBtn'
  | 'mall.glbRemoveBtn'
  | 'mall.glbSub'
  | 'mall.glbShowEquip'
  | 'mall.glbHideEquip'
  | 'mall.glbSavedList'
  | 'mall.glbSaved'
  | 'mall.glbNoSaved'
  | 'mall.glbAdjustBtn'
  | 'mall.glbHideAdjustBtn'
  | 'mall.glbFitTitle'
  | 'mall.glbTab.weapon'
  | 'mall.glbTab.shield'
  | 'mall.glbTab.wings'
  | 'mall.glbTab.light'
  | 'mall.glbNoSlotPrefix'
  | 'mall.glbHideOriginal'
  | 'mall.glbHideOriginalTitle'
  | 'mall.glbAxisNote'
  | 'mall.glbPresetTitle'
  | 'mall.glbPresetRight'
  | 'mall.glbPresetBack'
  | 'mall.glbPresetLeft'
  | 'mall.glbPresetReset'
  | 'mall.glbScale'
  | 'mall.glbSide'
  | 'mall.glbHeight'
  | 'mall.glbDepth'
  | 'mall.glbRotX'
  | 'mall.glbRotY'
  | 'mall.glbRotZ'
  | 'mall.glbWingsHint'
  | 'mall.glbWingsBack'
  | 'mall.glbWingsHigh'
  | 'mall.glbWingsLow'
  | 'mall.glbWingsReset'
  | 'mall.glbShieldHint'
  | 'mall.glbShieldForearm'
  | 'mall.glbShieldHand'
  | 'mall.glbShieldBack'
  | 'mall.glbShieldReset'
  | 'mall.glbLightHint'
  | 'mall.glbLightNormal'
  | 'mall.glbLightFront'
  | 'mall.glbLightVivid'
  | 'mall.glbLightReset'
  | 'mall.glbFaceLight'
  | 'mall.glbBrightness'
  | 'mall.glbContrast'
  | 'mall.glbSaturation'
  | 'mall.glbTintColor'
  | 'mall.glbColor.white'
  | 'mall.glbColor.warm'
  | 'mall.glbColor.gold'
  | 'mall.glbColor.cool'
  | 'mall.glbColor.rose'
  | 'mall.glbColor.violet'
  | 'mall.glbColor.emerald'
  | 'mall.glbMountHeight'
  | 'mall.glbSpeed'
  | 'mall.glbRotMesh'
  | 'mall.glbPose'
  | 'mall.glbStand'
  | 'mall.glbAuto'
  | 'mall.glbSit'
  | 'mall.glbWalkSpeed'
  | 'mall.glbResetPos'
  | 'mall.searchPlaceholder'
  | 'mall.giftToPlaceholder'
  | 'mall.giftBtn'
  | 'mall.serverTag'
  // NPC & Portal Modals
  | 'npc.dialogGreeting'
  | 'npc.tab.quests'
  | 'npc.tab.gatekeeper'
  | 'npc.tab.shop'
  | 'npc.tab.blacksmith'
  | 'npc.tab.warehouse'
  | 'npc.questsEmpty'
  | 'npc.questAccept'
  | 'npc.questComplete'
  | 'npc.questInProgress'
  | 'npc.questDoneBadge'
  | 'npc.shopBuy'
  | 'npc.shopBuyEquip'
  | 'npc.gkOpenAtlas'
  | 'npc.gkSelectDest'
  | 'npc.gkMapId'
  | 'npc.gkGoBtn'
  | 'npc.gkClickHint'
  | 'npc.bsTitle'
  | 'npc.bsDesc'
  | 'npc.bsOpenBtn'
  | 'npc.whTitle'
  | 'npc.whDesc'
  | 'npc.whOpenBtn'
  | 'map.title'
  | 'map.tab.local'
  | 'map.tab.world'
  | 'map.tab.dungeons'
  | 'map.youAreHere'
  | 'map.currentMap'
  | 'map.activePortals'
  | 'map.noPortals'
  | 'map.travelBtn'
  | 'map.travelDirectBtn'
  | 'map.atlasHeading'
  | 'map.atlasSub'
  | 'map.hereBadge'
  | 'map.npcsCount'
  | 'map.portalsCount'
  | 'map.dungeonsHeading'
  | 'map.dungeonsSub'
  | 'map.enterBtn'
  | 'map.faction.luz'
  | 'map.faction.furia'
  | 'map.faction.neutral'
  | 'map.faction.pvp'
  // Startup Screens
  | 'start.serverName'
  | 'start.subtitle'
  | 'start.localTab'
  | 'start.onlineTab'
  | 'start.userLabel'
  | 'start.userPlaceholder'
  | 'start.passLabel'
  | 'start.passPlaceholder'
  | 'start.authServerLabel'
  | 'start.gameServerLabel'
  | 'start.loginBtn'
  | 'start.connecting'
  | 'start.loginLocalNote'
  | 'start.loginOnlineNote'
  | 'start.errNoUser'
  | 'start.errOnline'
  | 'start.factionTitle'
  | 'start.factionSubtitle'
  | 'start.luzTitle'
  | 'start.luzDesc'
  | 'start.luzRaces'
  | 'start.furiaTitle'
  | 'start.furiaDesc'
  | 'start.furiaRaces'
  | 'start.chooseFactionBtn'
  | 'start.charTitle'
  | 'start.charSubtitle'
  | 'start.backAccount'
  | 'start.changeFaction'
  | 'start.createNewChar'
  | 'start.charListTitle'
  | 'start.noCharsYet'
  | 'start.enterWorldBtn'
  | 'start.deleteCharBtn'
  | 'start.newCharFormTitle'
  | 'start.charNameLabel'
  | 'start.charNamePlaceholder'
  | 'start.raceClassLabel'
  | 'start.modeLabel'
  | 'start.createBtn'
  | 'start.errNoCharName'
  | 'start.errCharNameShort'
  | 'start.errCreate'
  | 'start.footerHint'
  // Multiplayer / World Overlays in App.tsx
  | 'world.partyTitle'
  | 'world.allianceTitle'
  | 'world.promoteAllianceBtn'
  | 'world.demotePartyBtn'
  | 'world.partyMembersCount'
  | 'world.partyLeaveBtn'
  | 'world.playersTitle'
  | 'world.playersServerBadge'
  | 'world.playersSectionHere'
  | 'world.playersSectionOther'
  | 'world.playersJoinBtn'
  | 'world.playersArenaBtn'
  | 'world.wsOnline'
  | 'world.wsReconnecting'
  | 'world.cancelInviteBtn'
  | 'world.playersCountOnline'
  | 'world.playersEmpty'
  | 'world.playersSameMap'
  | 'world.playersMapBadge'
  | 'world.playersGroupBtn'
  | 'world.playersDuelBtn'
  | 'world.targetPlayerClose'
  | 'world.targetInParty'
  | 'world.targetInDuel'
  | 'world.targetSameFaction'
  | 'world.targetEnemyFaction'
  | 'world.btnGroupInvite'
  | 'world.btnDuelInvite'
  | 'world.btnWhisper'
  | 'world.whisperPlaceholder'
  | 'world.whisperSendBtn'
  | 'world.duelCountdownTitle'
  | 'world.duelActiveTitle'
  | 'world.duelSurrenderBtn'
  | 'world.duelResultWin'
  | 'world.duelResultLose'
  | 'world.duelInviteTitle'
  | 'world.duelInviteText'
  | 'world.duelAcceptBtn'
  | 'world.duelDeclineBtn'
  | 'world.partyInviteTitle'
  | 'world.partyInviteText'
  | 'world.partyAcceptBtn'
  | 'world.allianceInviteTitle'
  | 'world.allianceInviteText'
  | 'world.allianceAcceptBtn'
  | 'world.partyDeclineBtn'
  | 'world.deathTitle'
  | 'world.deathSubtitle'
  | 'world.deathTownBtn'
  | 'world.deathHereBtn'
  // System / Chat / Emote runtime messages
  | 'msg.itemGain'
  | 'msg.diedCombat'
  | 'msg.diedOverlay'
  | 'msg.revivedGoddess'
  | 'msg.itemMailTaken'
  | 'msg.netDisconnected'
  | 'msg.duelInvited'
  | 'msg.duelInviteSent'
  | 'msg.duelDeclined'
  | 'msg.duelExpired'
  | 'msg.duelCancelled'
  | 'msg.duelCountdownStart'
  | 'msg.duelStarted'
  | 'msg.duelWon'
  | 'msg.duelLost'
  | 'msg.pvpKilledBy'
  | 'msg.pvpHitBy'
  | 'msg.pvpHitTarget'
  | 'msg.pvpKilledTarget'
  | 'msg.allyHealedYou'
  | 'msg.youHealedAlly'
  | 'msg.partyInvited'
  | 'msg.partyInviteSent'
  | 'msg.partyDeclined'
  | 'msg.partyInviteExpired'
  | 'msg.partyInviteCancelled'
  | 'msg.partyJoined'
  | 'msg.partyDisbanded'
  | 'msg.partyKillXp'
  | 'msg.alliancePromoted'
  | 'msg.allianceDemoted'
  | 'msg.teleportNearPlayer'
  | 'msg.whisperTo'
  | 'msg.whisperFrom'
  | 'msg.townRecallChanneling'
  | 'msg.insufficientMp'
  | 'msg.insufficientSp'
  | 'msg.skillHealSelf'
  | 'msg.skillBuffActivated'
  | 'msg.duelWaitCountdown'
  | 'msg.partyFriendlyHint'
  | 'msg.pvpFriendlyHint'
  | 'msg.noPotionsHp'
  | 'msg.noPotionsMp'
  | 'msg.noMountInWater'
  | 'msg.noMountEquipped'
  | 'msg.mountActivated'
  | 'msg.mountDismounted'
  | 'msg.needSkillPoints'
  | 'msg.skillUpgraded'
  | 'msg.insufficientAp'
  | 'msg.mallPurchaseError'
  | 'msg.wingsEquipped'
  | 'msg.wingsStored'
  | 'msg.costumeEquipped'
  | 'msg.costumeRemoved'
  | 'msg.petSummoned'
  | 'msg.petStored'
  | 'msg.mallReadyInv'
  | 'msg.mallReceived'
  | 'msg.insufficientApGift'
  | 'msg.giftError'
  | 'msg.giftSent'
  | 'msg.itemMailReceived'
  | 'msg.warehouseFull'
  | 'msg.warehouseStoreError'
  | 'msg.warehouseStored'
  | 'msg.warehouseWithdrawn'
  | 'msg.equippedWeapon'
  | 'msg.equippedShield'
  | 'msg.equippedArmor'
  | 'msg.helmShown'
  | 'msg.helmHidden'
  | 'msg.glbRemoved'
  | 'msg.glbEquipped'
  | 'msg.glbUploaded'
  | 'msg.glbDeleted'
  | 'msg.questAccepted'
  | 'msg.questCompleted'
  | 'msg.noGold'
  | 'msg.shopBought'
  | 'msg.shopBoughtEquip'
  | 'msg.gatekeeperMoved'
  | 'msg.portalTraveled'
  | 'msg.needGoldGatekeeper'
  | 'msg.bsAllRepaired'
  | 'msg.bsOneRepaired'
  | 'msg.bsSlotsFull'
  | 'msg.bsLinked'
  | 'msg.bsExtracted'
  | 'msg.bsNoGoldEnchant'
  | 'msg.bsEnchantSuccess'
  | 'msg.bsEnchantFail'
  | 'msg.bsUnequipToSell'
  | 'msg.bsSold'
  | 'msg.bsNeedGoldRecreate'
  | 'msg.bsRecreated'
  | 'msg.guildNameShort'
  | 'msg.guildNeedGold'
  | 'msg.guildFounded'
  | 'msg.guildDisbanded'
  | 'msg.guildNoticeUpdated'
  | 'msg.travelingMap'
  | 'msg.cmdTravelRiver'
  | 'msg.cmdTravelWaterfall'
  | 'msg.cmdReturnVillage'
  | 'msg.cmdInvCleared'
  | 'msg.cmdEquipCleared'
  | 'msg.cmdCmoveUsage'
  | 'msg.cmdCmoveDone'
  | 'msg.noMobNear'
  | 'msg.killedMob'
  | 'msg.questProgress'
  | 'msg.questReady'
  | 'msg.dismountedWater'
  | 'msg.respawnTown'
  | 'msg.respawnHere'
  | 'msg.loadingMap'
  | 'msg.loadingEntities'
  | 'msg.loadingMobs'
  | 'msg.emoteStand'
  | 'msg.emoteSit'
  | 'msg.emoteSalute'
  | 'msg.emoteBow'
  | 'msg.emoteTriumph'
  | 'msg.emoteTaunt'
  | 'msg.emoteLove'
  | 'msg.emoteLaugh'
  | 'msg.emoteClap'
  | 'msg.emoteStart'
  | 'msg.emoteDefeat'
  | 'msg.emoteInsult'
  | 'msg.emoteMissing'
  | 'msg.remoteEmote.saludo'
  | 'msg.remoteEmote.suplicar'
  | 'msg.remoteEmote.triunfo'
  | 'msg.remoteEmote.provocar'
  | 'msg.remoteEmote.sentar'
  | 'msg.remoteEmote.amor'
  | 'msg.remoteEmote.reir'
  | 'msg.remoteEmote.aplaudir'
  | 'msg.remoteEmote.vamos'
  | 'msg.remoteEmote.derrota'
  | 'msg.remoteEmote.insultar'
  | 'msg.remoteEmote.default'
  | 'msg.guildDefaultNotice'
  | 'msg.welcomeWorld';

export const UI_STRINGS: Record<AppLanguage, Record<UiKey, string>> = {
  es: {
    'lang.sectionTitle': 'Idioma del Juego',
    'lang.sectionSubtitle': 'Cambia al instante menús, misiones, mapas y descripciones.',
    'lang.currentNote': 'Idioma activo: Español',

    'common.close': 'Cerrar',
    'common.minimize': 'Minimizar',
    'common.cancel': 'Cancelar',
    'common.accept': 'Aceptar',
    'common.decline': 'Rechazar',
    'common.confirm': 'Confirmar',
    'common.save': 'Guardar',
    'common.delete': 'Eliminar',
    'common.free': 'Gratis',
    'common.gold': 'Oro',
    'common.levelShort': 'Nv.',
    'common.pointsShort': 'pts',
    'common.search': 'Buscar',
    'common.none': 'Ninguna',
    'common.default': 'Por defecto',
    'common.equipped': 'Equipado',
    'common.inUse': 'En uso',
    'common.remove': 'Quitar',
    'common.equip': 'Equipar',
    'common.buy': 'Comprar',
    'common.buyAndEquip': 'Comprar y Equipar',
    'common.gift': 'Regalar',
    'common.send': 'Enviar',
    'common.online': 'En línea',
    'common.offline': 'Sin conexión',
    'common.local': 'Local',
    'common.on': 'ON',
    'common.off': 'OFF',

    'win.mall': 'Item Mall',
    'win.status': 'Estado [T]',
    'win.inventory': 'Inventario [I]',
    'win.skill': 'Habilidades [K]',
    'win.quest': 'Misiones [U]',
    'win.guild': 'Gremio',
    'win.blacksmith': 'Herrero',
    'win.warehouse': 'Almacén',
    'win.itemmail': 'Itemmail',
    'win.options': 'Opciones',

    'dock.status': 'Estado',
    'dock.inventory': 'Inventario',
    'dock.skill': 'Habilidades',
    'dock.quest': 'Misiones',
    'dock.guild': 'Gremio',
    'dock.mall': 'Item Mall',
    'dock.options': 'Opciones',
    'dock.socialHint': 'P=Grupo  R=Montura  Tab=Target',
    'dock.systemBtn': 'Sistema',
    'dock.systemMenuTitle': 'Menú del Sistema',
    'dock.blacksmithItem': 'Herrero (Reparar/Lapis)',
    'dock.warehouseItem': 'Almacén (120 ranuras)',
    'dock.itemmailItem': 'Itemmail (Buzón)',
    'dock.worldMapItem': 'Mapa del Mundo [M]',
    'dock.itemMallItem': 'Item Mall',
    'dock.optionsItem': 'Opciones (Audio/Resolución)',
    'dock.closeMenu': 'Cerrar menú',
    'dock.actionsTitle': 'Acciones Básicas [B]',
    'dock.action.sit': 'Sentar / Parar',
    'dock.action.walk': 'Caminar / Correr',
    'dock.action.autorun': 'Autocorrer',
    'dock.action.pickup': 'Recoger',
    'dock.action.attack': 'Atacar',
    'dock.action.victory': 'Victoria',
    'dock.action.beg': 'Suplicar',
    'dock.action.love': 'Amor',
    'dock.action.laugh': 'Reír',
    'dock.action.clap': 'Aplaudir',
    'dock.action.greet': 'Saludar',
    'dock.action.start': '¡Vamos!',
    'dock.action.defeat': 'Derrota',
    'dock.action.provoke': 'Provocar',
    'dock.action.insult': 'Insultar',
    'dock.action.market': 'Abrir Tienda',
    'dock.emote.saludo': 'Saludar / Acciones [B]',
    'dock.emote.suplicar': 'Reverencia',
    'dock.emote.triunfo': 'Celebrar',
    'dock.emote.provocar': 'Provocar',
    'dock.emote.sentar': 'Sentarse / Pararse',

    'chat.walkBtn': 'Walk',
    'chat.walkTitleActive': 'Detener caminata automática',
    'chat.walkTitleIdle': 'Caminar solo (arrastra la pantalla para ver 360°)',
    'chat.runBtn': 'Run',
    'chat.runTitleActive': 'Detener carrera automática',
    'chat.runTitleIdle': 'Correr solo (arrastra la pantalla para ver 360°)',
    'chat.dragHeaderTitle': 'Arrastra para mover la ventana del chat',
    'chat.lockTitle': 'Bloquear posición del chat',
    'chat.unlockTitle': 'Desbloquear para mover el chat',
    'chat.shrinkTitle': 'Reducir altura del chat',
    'chat.expandTitle': 'Expandir altura del chat',
    'chat.hideTitle': 'Ocultar chat',
    'chat.resizeTitle': 'Arrastra para ajustar ancho y alto del chat',
    'chat.openChat': 'Chat',
    'chat.channel.todo': 'Todo',
    'chat.channel.normal': 'Normal',
    'chat.channel.zona': 'Zona',
    'chat.channel.intercambio': 'Intercambio',
    'chat.channel.grupo': 'Grupo',
    'chat.channel.gremio': 'Gremio',
    'chat.channel.susurro': 'Susurro',
    'chat.placeholder.todo': 'Mensaje, /z Zona, /1 Intercambio, /w Nombre...',
    'chat.placeholder.susurro': 'Susurro: @Nombre msg o /w Nombre msg...',
    'chat.placeholder.susurroTarget': 'Susurrar a {name}...',
    'chat.placeholder.other': 'Mensaje en {channel}...',
    'chat.sendBtn': 'Enviar',

    'touch.jump': 'Saltar',
    'touch.jumpTitle': 'Saltar (Espacio)',
    'touch.attack': 'Atacar',
    'touch.attackTitle': 'Atacar / Combo',
    'touch.interact': 'Obj.',
    'touch.interactTitle': 'Seleccionar objetivo / Hablar con NPC',
    'touch.sit': 'Sentar',
    'touch.sitTitle': 'Sentarse / Levantarse',
    'touch.mountBtn': 'Montura',
    'touch.mountOnTitle': 'Bajar de la montura (R)',
    'touch.mountOffTitle': 'Subir a la montura (R)',
    'touch.autoBtn': 'Auto',
    'touch.autoOnTitle': 'Detener Auto-Ataque (F)',
    'touch.autoOffTitle': 'Activar Auto-Ataque (F)',
    'touch.autoConfigTitle': 'Configurar secuencia de habilidades y curación',

    'minimap.title': 'Minimapa',
    'minimap.worldMapTitle': 'Mapa del Mundo y Portales [M]',
    'minimap.nearbyPlayersTitle': 'Jugadores cercanos (Grupo / Combate)',
    'hud.blessingTitle': 'Bendición de la Diosa: Luz {luz}% · Furia {furia}%',
    'hud.blessingLabel': 'Bendición',
    'hud.expLabel': 'EXP',
    'hud.hpPotTitle': 'Poción de Salud [Z]',
    'hud.mpPotTitle': 'Poción de Maná [X]',
    'hud.barCollapseTitle': 'Colapsar barra de habilidades',
    'hud.barExpandTitle': 'Expandir barra de habilidades',
    'hud.barDragTitle': 'Arrastrar barra de habilidades (doble clic para centrar)',
    'hud.barRotateVertTitle': 'Cambiar barra a modo vertical',
    'hud.barRotateHorizTitle': 'Cambiar barra a modo horizontal',
    'hud.barAllSlotsTitle': 'Mostrar 20 espacios (2 filas)',
    'hud.barSingleRowTitle': 'Mostrar 10 espacios (1 fila)',
    'hud.barLockTitle': 'Bloquear posición de la barra',
    'hud.barUnlockTitle': 'Desbloquear movimiento de la barra',
    'hud.barResetPosTitle': 'Restablecer barra arriba al centro',
    'hud.barClearSlotHint': 'Clic derecho para quitar',
    'hud.playerFrameTitle': '{name} · Nv.{level} · {className} ({raceLabel})',
    'hud.pwaInstall': 'Instalar',
    'hud.pwaInstallTitle': 'Instalar como app en el teléfono',
    'hud.pwaModalTitle': 'Instalar Shaiya en iPhone / iPad',
    'hud.pwaStep1': 'Toca el botón Compartir (cuadro con flecha arriba) en Safari.',
    'hud.pwaStep2': 'Desliza y selecciona "Añadir a pantalla de inicio".',
    'hud.pwaStep3': 'Pulsa Añadir para abrirla a pantalla completa como juego nativo.',
    'hud.pwaGotIt': 'Entendido',
    'hud.offlineTitle': 'Modo sin conexión activo (usando datos en caché)',

    'opt.resolutionTitle': 'Resolución Gráfica (3D)',
    'opt.resolution.baja': 'Baja',
    'opt.resolution.bajaSub': '60% · Más FPS',
    'opt.resolution.media': 'Media',
    'opt.resolution.mediaSub': '80% · Fluido',
    'opt.resolution.alta': 'Alta',
    'opt.resolution.altaSub': '100% · Nativo',
    'opt.resolution.ultra': 'Ultra',
    'opt.resolution.ultraSub': '125% · Máximo detalle',
    'opt.audioTitle': 'Audio del Juego',
    'opt.musicLabel': 'Música de fondo',
    'opt.ambientLabel': 'Sonido ambiental',
    'opt.sfxLabel': 'Efectos y combate',
    'opt.muteAll': 'Silenciar todo',
    'opt.unmuteAll': 'Activar sonido',
    'opt.quickAccessTitle': 'Accesos Rápidos',
    'opt.btnBlacksmith': 'Herrero',
    'opt.btnWarehouse': 'Almacén',
    'opt.btnItemmail': 'Itemmail',
    'opt.btnGuild': 'Gremio',
    'opt.btnSkills': 'Habilidades',
    'opt.btnQuests': 'Misiones',
    'opt.controlsTitle': 'Controles Móvil / Cámara',
    'opt.touchButtons': 'Botones táctiles',
    'opt.cameraSensitivity': 'Sensibilidad de cámara',
    'opt.screenOrientation': 'Orientación de Pantalla',
    'opt.orientation.landscape': 'Horizontal (Paisaje)',
    'opt.orientation.portrait': 'Vertical (Retrato)',
    'opt.orientation.toggle': 'Girar Pantalla',
    'opt.returnCharSelect': 'Cambiar personaje',
    'opt.logoutAccount': 'Cerrar sesión',

    'status.classLabel': 'Clase',
    'status.modeLabel': 'Modo',
    'status.factionLabel': 'Facción',
    'status.attackSection': 'Combate',
    'status.atkMelee': 'Ataque Físico',
    'status.atkMagic': 'Ataque Mágico',
    'status.defPhys': 'Defensa',
    'status.resistMagic': 'Resistencia',
    'status.baseStatsSection': 'Estadísticas Base',
    'status.pointsAvail': 'Puntos disp.',
    'status.kills': 'Asesinatos',
    'status.deaths': 'Muertes',
    'status.stat.str': 'FUE (STR)',
    'status.stat.rec': 'RES (REC)',
    'status.stat.int': 'INT',
    'status.stat.wis': 'SAB (WIS)',
    'status.stat.dex': 'DES (DEX)',
    'status.stat.luc': 'SUE (LUC)',

    'inv.paperdollTitle': 'Equipo Equipado',
    'inv.slot.casco': 'Casco',
    'inv.slot.armadura': 'Armadura',
    'inv.slot.pantalon': 'Pantalón',
    'inv.slot.guantes': 'Guantes',
    'inv.slot.botas': 'Botas',
    'inv.slot.arma': 'Arma',
    'inv.slot.escudo': 'Escudo',
    'inv.slot.capa': 'Capa',
    'inv.slot.collar': 'Collar',
    'inv.slot.anillo1': 'Anillo 1',
    'inv.slot.anillo2': 'Anillo 2',
    'inv.slot.brazal1': 'Brazal 1',
    'inv.slot.brazal2': 'Brazal 2',
    'inv.slot.montura': 'Montura',
    'inv.slot.mascota': 'Mascota',
    'inv.slot.traje': 'Traje',
    'inv.slot.alas': 'Alas',
    'inv.backpackTitle': 'Bolsas y Mochila',
    'inv.filter.all': 'Todo',
    'inv.filter.wings': 'Alas',
    'inv.filter.costumes': 'Trajes',
    'inv.filter.pets': 'Pets',
    'inv.filter.mounts': 'Monturas',
    'inv.filter.gear': 'Equipo',
    'inv.bagHint': 'Toca un objeto para equiparlo o usarlo',
    'inv.activeInWorld': 'Activo',
    'inv.saved': 'Guardado',
    'inv.emptyHint': 'No hay objetos en esta categoría.',
    'inv.itemHint': 'Haz clic en un objeto para equiparlo o activarlo.',
    'inv.bagSummary': '{count} objeto(s)',

    'skill.tab.Passive': 'Pasivas',
    'skill.tab.Basic': 'Básicas',
    'skill.tab.Combat': 'Combate',
    'skill.tab.Special': 'Especiales',
    'skill.pointsLabel': 'Puntos de Habilidad',
    'skill.upgradeBtn': 'Subir',
    'skill.assignBtn': 'Barra',
    'skill.passiveBadge': 'Pasiva',
    'skill.emptyCategory': 'Sin habilidades en esta pestaña.',
    'skill.requires': 'Req. Nv.{level}',

    'quest.available': 'Disponible',
    'quest.inProgress': 'En progreso',
    'quest.completed': 'Completada',
    'quest.reward': 'Recompensa',
    'quest.expLabel': 'EXP',
    'quest.goldLabel': 'Oro',
    'quest.empty': 'No hay misiones activas.',

    'guild.noGuildTitle': 'Sin Gremio',
    'guild.noGuildDesc': 'Funda un gremio por 5,000 Oro para reunir aliados y acceder a la Arena Gremial.',
    'guild.namePlaceholder': 'Nombre del gremio...',
    'guild.createBtn': 'Fundar Gremio (5,000 Oro)',
    'guild.rankLabel': 'Rango',
    'guild.membersLabel': 'Miembros',
    'guild.noticeLabel': 'Anuncio del Gremio',
    'guild.saveNoticeBtn': 'Guardar Aviso',
    'guild.disbandBtn': 'Disolver Gremio',

    'bs.tab.reparar': 'Reparar',
    'bs.tab.enlazar': 'Enlazar',
    'bs.tab.extraer': 'Extraer',
    'bs.tab.encantar': 'Encantar',
    'bs.tab.vender': 'Vender',
    'bs.tab.recrear': 'Recrear',
    'bs.repairAllBtn': 'Reparar Todo ({cost} Oro)',
    'bs.repairOneBtn': 'Reparar',
    'bs.repairEmpty': 'No hay equipo dañado que reparar.',
    'bs.selectGearLabel': '1. Elige pieza de equipo',
    'bs.selectLapisLabel': '2. Elige Lapis a insertar',
    'bs.linkBtn': 'Enlazar Lapis',
    'bs.extractTitle': 'Extraer Lapis incrustados',
    'bs.extractBtn': 'Extraer Todo',
    'bs.extractEmpty': 'Esta pieza no tiene Lapis enlazados.',
    'bs.enchantTitle': 'Encantar (+Lapisia)',
    'bs.enchantChance': 'Probabilidad: {chance}% · Costo: {cost} Oro',
    'bs.enchantBtn': 'Encantar a +{next}',
    'bs.enchantMax': 'Nivel máximo (+20)',
    'bs.sellTitle': 'Vender objetos de la mochila',
    'bs.sellBtn': 'Vender (+{price} Oro)',
    'bs.recreateTitle': 'Recrear estadísticas (2,000 Oro)',
    'bs.recreateBtn': 'Recrear Stats',
    'bs.noGear': 'No tienes equipo compatible en el inventario.',
    'bs.noLapis': 'No tienes piedras Lapis disponibles.',

    'wh.vaultTitle': 'Bóveda del Almacén',
    'wh.vaultSub': 'Hasta 120 ranuras seguras',
    'wh.withdrawBtn': 'Retirar',
    'wh.invTitle': 'Inventario (Depositar)',
    'wh.depositBtn': 'Guardar',
    'wh.vaultEmpty': 'El almacén está vacío.',
    'wh.invEmpty': 'No hay objetos depositables.',

    'im.title': 'Buzón de Regalos (Itemmail)',
    'im.refreshBtn': 'Actualizar',
    'im.empty': 'No tienes objetos pendientes en Itemmail.',
    'im.slotLabel': 'Ranura #{slot}',
    'im.takeBtn': 'Reclamar',

    'mall.balance': 'Saldo AP',
    'mall.syncServer': 'Servidor',
    'mall.liveBadge': 'En vivo',
    'mall.glbTitle': 'Traje 3D Personalizado (.GLB / .GLTF)',
    'mall.glbUploadBtn': 'Subir .GLB',
    'mall.glbRemoveBtn': 'Quitar .GLB',
    'mall.glbSub': 'Reemplaza la malla del personaje y ajusta armas, escudo, alas y luz facial.',
    'mall.glbShowEquip': 'Ver equipo',
    'mall.glbHideEquip': 'Ocultar equipo',
    'mall.glbSavedList': 'Modelos .GLB guardados',
    'mall.glbSaved': '{count} guardado(s)',
    'mall.glbNoSaved': 'Sube un archivo .GLB para estrenar tu avatar personalizado.',
    'mall.glbAdjustBtn': 'Ajustar Armas/Alas/Luz',
    'mall.glbHideAdjustBtn': 'Ocultar Ajustes',
    'mall.glbFitTitle': 'Ajustes de encaje y luz del .GLB',
    'mall.glbTab.weapon': 'Arma',
    'mall.glbTab.shield': 'Escudo',
    'mall.glbTab.wings': 'Alas',
    'mall.glbTab.light': 'Luz / Cara',
    'mall.glbNoSlotPrefix': 'No llevas ',
    'mall.glbHideOriginal': 'Ocultar malla original del .GLB',
    'mall.glbHideOriginalTitle': 'Oculta los meshes de arma/escudo/alas incluidos dentro del archivo .GLB',
    'mall.glbAxisNote': 'L = izq/der · H = altura · F = frente/atrás · Rot = grados.',
    'mall.glbPresetTitle': 'Colocar en:',
    'mall.glbPresetRight': 'Mano Der.',
    'mall.glbPresetBack': 'Espalda',
    'mall.glbPresetLeft': 'Mano Izq.',
    'mall.glbPresetReset': 'Centrar',
    'mall.glbScale': 'Escala',
    'mall.glbSide': 'Lado (L)',
    'mall.glbHeight': 'Altura (H)',
    'mall.glbDepth': 'Frente (F)',
    'mall.glbRotX': 'Rot X°',
    'mall.glbRotY': 'Rot Y°',
    'mall.glbRotZ': 'Rot Z°',
    'mall.glbWingsHint': 'Ajusta las alas en la espalda del .GLB en tiempo real:',
    'mall.glbWingsBack': 'Espalda',
    'mall.glbWingsHigh': 'Más altas',
    'mall.glbWingsLow': 'Más bajas',
    'mall.glbWingsReset': 'Centrar',
    'mall.glbShieldHint': 'Ajusta el escudo en brazo izquierdo / mano / espalda del .GLB:',
    'mall.glbShieldForearm': 'Antebrazo',
    'mall.glbShieldHand': 'Mano Izq.',
    'mall.glbShieldBack': 'Espalda',
    'mall.glbShieldReset': 'Centrar',
    'mall.glbLightHint': 'Ajusta iluminación de cara/cuerpo, brillo, contraste y color del modelo .GLB:',
    'mall.glbLightNormal': 'Normal',
    'mall.glbLightFront': 'Luz Cara',
    'mall.glbLightVivid': 'Vívido',
    'mall.glbLightReset': 'Resetear',
    'mall.glbFaceLight': 'Luz Cara',
    'mall.glbBrightness': 'Brillo',
    'mall.glbContrast': 'Contraste',
    'mall.glbSaturation': 'Saturación',
    'mall.glbTintColor': 'Tinte de color:',
    'mall.glbColor.white': 'Blanco',
    'mall.glbColor.warm': 'Piel cálida',
    'mall.glbColor.gold': 'Dorado',
    'mall.glbColor.cool': 'Frío',
    'mall.glbColor.rose': 'Rosa',
    'mall.glbColor.violet': 'Violeta',
    'mall.glbColor.emerald': 'Esmeralda',
    'mall.glbMountHeight': 'Altura silla',
    'mall.glbSpeed': 'Velocidad',
    'mall.glbRotMesh': 'Rotar malla',
    'mall.glbPose': 'Postura',
    'mall.glbStand': 'De pie',
    'mall.glbAuto': 'Auto',
    'mall.glbSit': 'Sentado',
    'mall.glbWalkSpeed': 'Paso',
    'mall.glbResetPos': 'Reset Pos',
    'mall.searchPlaceholder': 'Buscar en Item Mall...',
    'mall.giftToPlaceholder': 'Nombre del jugador...',
    'mall.giftBtn': 'Regalar',
    'mall.serverTag': 'Servidor',

    'npc.dialogGreeting': 'Saludos, aventurero.',
    'npc.tab.quests': 'Misiones',
    'npc.tab.gatekeeper': 'GateKeeper',
    'npc.tab.shop': 'Tienda',
    'npc.tab.blacksmith': 'Herrero',
    'npc.tab.warehouse': 'Almacén',
    'npc.questsEmpty': 'Este NPC no tiene misiones disponibles por ahora.',
    'npc.questAccept': 'Aceptar Misión',
    'npc.questComplete': 'Entregar Misión',
    'npc.questInProgress': 'En progreso',
    'npc.questDoneBadge': 'Completada',
    'npc.shopBuy': 'Comprar',
    'npc.shopBuyEquip': 'Comprar y Equipar',
    'npc.gkOpenAtlas': 'Abrir Atlas Mundial',
    'npc.gkSelectDest': 'Elige un destino en el desplegable o haz clic directo en cualquier destino:',
    'npc.gkMapId': 'Mapa {id}',
    'npc.gkGoBtn': 'Viajar',
    'npc.gkClickHint': 'Clic directo para teletransportarte al instante',
    'npc.bsTitle': 'Servicios de Herrería',
    'npc.bsDesc': 'Repara armadura y armas, enlaza o extrae Lapis y encanta hasta +20.',
    'npc.bsOpenBtn': 'Abrir Forja del Herrero',
    'npc.whTitle': 'Bóveda de Almacén',
    'npc.whDesc': 'Guarda tus objetos valiosos en el almacén seguro de 120 ranuras.',
    'npc.whOpenBtn': 'Abrir Almacén',

    'map.title': 'Mapa del Mundo y Portales [M]',
    'map.tab.local': 'Mapa Actual',
    'map.tab.world': 'Atlas de Teos',
    'map.tab.dungeons': 'Mazmorras & PvP',
    'map.youAreHere': 'Estás aquí',
    'map.currentMap': 'Mapa actual',
    'map.activePortals': 'Portales activos en esta zona',
    'map.noPortals': 'No hay portales cercanos registrados.',
    'map.travelBtn': 'Viajar',
    'map.travelDirectBtn': 'Teletransporte directo',
    'map.atlasHeading': 'Todos los territorios de Teos ({count} mapas)',
    'map.atlasSub': 'Haz clic en cualquier región para viajar directamente.',
    'map.hereBadge': 'Actual',
    'map.npcsCount': '{count} NPCs',
    'map.portalsCount': '{count} portales',
    'map.dungeonsHeading': 'Mazmorras y Zonas PvP',
    'map.dungeonsSub': 'Acceso rápido a calabozos de jefes y frentes de batalla entre facciones.',
    'map.enterBtn': 'Entrar',
    'map.faction.luz': 'Alianza de la Luz',
    'map.faction.furia': 'Unión de la Furia',
    'map.faction.neutral': 'Neutral',
    'map.faction.pvp': 'Zona PvP',

    'start.serverName': 'SHAIYA JECLAN · REINO DE TEOS',
    'start.subtitle': 'MMORPG 3D · Español / English / Română',
    'start.localTab': 'Modo Local (Offline)',
    'start.onlineTab': 'Servidor Online',
    'start.userLabel': 'Usuario / Cuenta',
    'start.userPlaceholder': 'Tu nombre de cuenta...',
    'start.passLabel': 'Contraseña',
    'start.passPlaceholder': '••••••••',
    'start.authServerLabel': 'Servidor Auth (Login)',
    'start.gameServerLabel': 'Servidor de Juego',
    'start.loginBtn': 'Iniciar Sesión',
    'start.connecting': 'Conectando...',
    'start.loginLocalNote': 'En modo local tu progreso y personajes se guardan en el dispositivo.',
    'start.loginOnlineNote': 'Conecta al servidor Shaiya Ep4.5/Ep5 configurado en red.',
    'start.errNoUser': 'Ingresa tu nombre de usuario.',
    'start.errOnline': 'No se pudo conectar al servidor online.',
    'start.factionTitle': 'Elige tu Facción',
    'start.factionSubtitle': 'Una vez elegida, defenderás el honor de tu bando en las tierras de Teos.',
    'start.luzTitle': 'Alianza de la Luz',
    'start.luzDesc': 'Defensores nobles de los bosques de Erina y la capital celestial Apulune.',
    'start.luzRaces': 'Razas: Humano y Elfo',
    'start.furiaTitle': 'Unión de la Furia',
    'start.furiaDesc': 'Guerreros implacables de las tierras volcánicas de Keolloseu e Iris.',
    'start.furiaRaces': 'Razas: Deatheater y Vail',
    'start.chooseFactionBtn': 'Unirse a esta Facción',
    'start.charTitle': 'Selección de Personaje',
    'start.charSubtitle': 'Elige tu héroe o crea uno nuevo antes de entrar a Teos.',
    'start.backAccount': 'Cuenta',
    'start.changeFaction': 'Cambiar Facción',
    'start.createNewChar': '+ Nuevo Personaje',
    'start.charListTitle': 'Tus Personajes ({count})',
    'start.noCharsYet': 'No tienes personajes en esta facción todavía.',
    'start.enterWorldBtn': 'Entrar al Mundo',
    'start.deleteCharBtn': 'Borrar',
    'start.newCharFormTitle': 'Crear Nuevo Personaje',
    'start.charNameLabel': 'Nombre del Personaje',
    'start.charNamePlaceholder': 'Ej. ArthasLuz...',
    'start.raceClassLabel': 'Raza y Clase',
    'start.modeLabel': 'Dificultad (Modo)',
    'start.createBtn': 'Crear Personaje',
    'start.errNoCharName': 'Escribe el nombre de tu personaje.',
    'start.errCharNameShort': 'El nombre debe tener al menos 3 caracteres.',
    'start.errCreate': 'No se pudo crear el personaje.',
    'start.footerHint': 'Compatible con pantalla táctil móvil y teclado/ratón PC.',

    'world.partyTitle': 'Grupo ({count}/7)',
    'world.allianceTitle': 'Alianza ({count}/30)',
    'world.promoteAllianceBtn': 'Alianza (30)',
    'world.demotePartyBtn': 'Grupo (7)',
    'world.partyMembersCount': 'En línea: {count}',
    'world.partyLeaveBtn': 'Salir',
    'world.playersTitle': 'Jugadores ({count})',
    'world.playersServerBadge': 'Servidor: {count}',
    'world.playersSectionHere': 'En este mapa ({count})',
    'world.playersSectionOther': 'En otros mapas ({count})',
    'world.playersJoinBtn': 'Ir junto',
    'world.playersArenaBtn': '⚔ Arena PvP (Mapa 25)',
    'world.wsOnline': 'Online en sala',
    'world.wsReconnecting': 'Reconectando...',
    'world.cancelInviteBtn': 'Cancelar',
    'world.playersCountOnline': '{count} en sala',
    'world.playersEmpty': 'No hay otros jugadores conectados ahora.',
    'world.playersSameMap': 'Mismo mapa',
    'world.playersMapBadge': 'Mapa {id}',
    'world.playersGroupBtn': 'Grupo',
    'world.playersDuelBtn': 'Duelo',
    'world.targetPlayerClose': 'Cerrar objetivo',
    'world.targetInParty': 'En tu grupo',
    'world.targetInDuel': 'En duelo',
    'world.targetSameFaction': 'Aliado',
    'world.targetEnemyFaction': 'Enemigo',
    'world.btnGroupInvite': 'Invitar Grupo',
    'world.btnDuelInvite': 'Invitar Combate',
    'world.btnWhisper': 'Susurrar',
    'world.whisperPlaceholder': 'Susurrar a {name}...',
    'world.whisperSendBtn': 'Enviar',
    'world.duelCountdownTitle': 'DUELO EN {seconds}s',
    'world.duelActiveTitle': 'DUELO ACTIVO',
    'world.duelSurrenderBtn': 'Rendirse',
    'world.duelResultWin': '¡VICTORIA EN DUELO!',
    'world.duelResultLose': 'DERROTA EN DUELO',
    'world.duelInviteTitle': 'Desafío a Duelo',
    'world.duelInviteText': '{name} (Nv.{level} {className}) te reta a un combate 1v1.',
    'world.duelAcceptBtn': 'Aceptar Combate',
    'world.duelDeclineBtn': 'Rechazar',
    'world.partyInviteTitle': 'Invitación a Grupo',
    'world.partyInviteText': '{name} (Nv.{level} {className}) te invita a unirte a su grupo.',
    'world.partyAcceptBtn': 'Unirse al Grupo',
    'world.allianceInviteTitle': 'Invitación a Alianza',
    'world.allianceInviteText': '{name} (Nv.{level} {className}) te invita a unirte a su Alianza.',
    'world.allianceAcceptBtn': 'Unirse a Alianza',
    'world.partyDeclineBtn': 'Rechazar',
    'world.deathTitle': 'Has Caído en Combate',
    'world.deathSubtitle': 'Elige dónde deseas que la Diosa restaure tu espíritu.',
    'world.deathTownBtn': 'Volver al Pueblo (50% HP)',
    'world.deathHereBtn': 'Resucitar Aquí (100% HP)',

    'msg.itemGain': 'Recibiste objeto: {name}{qty}.',
    'msg.diedCombat': 'Has muerto en combate. Elige volver al pueblo.',
    'msg.diedOverlay': 'Has caído en combate. Usa la ventana de resurrección.',
    'msg.revivedGoddess': 'Has resucitado con la bendición de la Diosa.',
    'msg.itemMailTaken': '[Itemmail] Recibiste el objeto de la ranura #{slot}.',
    'msg.netDisconnected': '[Red] {reason} (cambiando a respaldo local)',
    'msg.duelInvited': '[Duelo] ¡{name} (Nv.{level} {className}) te invita a combate!',
    'msg.duelInviteSent': '[Duelo] Invitación de combate enviada a {name}. Esperando respuesta...',
    'msg.duelDeclined': '[Duelo] {name} rechazó tu invitación a combate.',
    'msg.duelExpired': '[Duelo] La invitación de combate expiró sin respuesta.',
    'msg.duelCancelled': '[Duelo] La invitación de combate fue cancelada.',
    'msg.duelCountdownStart': '[Duelo] Combate aceptado ({p1} vs {p2}). ¡Empieza en 5 segundos!',
    'msg.duelStarted': '[Duelo] ¡COMIENZA EL COMBATE entre {p1} y {p2}!',
    'msg.duelWon': '[Duelo] ¡Victoria! Derrotaste a {name}.',
    'msg.duelLost': '[Duelo] {name} ganó el combate.',
    'msg.pvpKilledBy': '[PvP] {attacker} te ha derrotado con {skill} ({damage} daño).',
    'msg.pvpHitBy': '[PvP] {attacker} te golpea con {skill} por {damage} de daño.',
    'msg.pvpHitTarget': '[PvP] Golpeas a {target} con {skill} por {damage} de daño.',
    'msg.pvpKilledTarget': '[PvP] ¡Eliminaste a {target}!',
    'msg.allyHealedYou': '[Grupo] {healer} te curó +{amount} HP.',
    'msg.youHealedAlly': '[Grupo] Curaste a {target} por +{amount} HP.',
    'msg.partyInvited': '[Grupo] {name} (Nv.{level} {className}) te invitó a su grupo.',
    'msg.partyInviteSent': '[Grupo] Invitación de grupo enviada a {name}.',
    'msg.partyDeclined': '[Grupo] {name} rechazó tu invitación de grupo.',
    'msg.partyInviteExpired': '[Grupo] La invitación de grupo/alianza expiró sin respuesta.',
    'msg.partyInviteCancelled': '[Grupo] La invitación de grupo/alianza fue cancelada.',
    'msg.partyJoined': '[Grupo] ¡Te has unido al grupo!',
    'msg.partyDisbanded': '[Grupo] El grupo se ha disuelto o saliste del grupo.',
    'msg.partyKillXp': '[Grupo] {killer} eliminó a {mob} (+{exp} EXP compartida).',
    'msg.alliancePromoted': '[Alianza] El grupo se ha convertido en Alianza (hasta 30 jugadores).',
    'msg.allianceDemoted': '[Grupo] La Alianza volvió a modo Grupo estándar (7 jugadores).',
    'msg.teleportNearPlayer': 'Viajando junto a {name} en {map}...',
    'msg.whisperTo': 'Para {name}',
    'msg.whisperFrom': 'De {name}',
    'msg.townRecallChanneling': 'Canalizando Retorno al Pueblo ({map}, 10s)... no te muevas.',
    'msg.insufficientMp': 'MP insuficiente para lanzar esta habilidad.',
    'msg.insufficientSp': 'SP insuficiente para ejecutar esta habilidad.',
    'msg.skillHealSelf': '{skill}: recuperaste +{amount} HP.',
    'msg.skillBuffActivated': '{skill} activado ({effects}).',
    'msg.duelWaitCountdown': '[Duelo] Espera {seconds}s para poder atacar.',
    'msg.partyFriendlyHint': '[Grupo] {name} está en tu grupo. Pulsa "Invitar Combate" para duelos amistosos.',
    'msg.pvpFriendlyHint': '[PvP] {name} es de tu misma facción. Pulsa "Invitar Combate" para retarlo a duelo.',
    'msg.noPotionsHp': 'Sin pociones de Salud.',
    'msg.noPotionsMp': 'Sin pociones de Maná.',
    'msg.noMountInWater': 'No puedes invocar la montura mientras nadas.',
    'msg.noMountEquipped': 'No tienes montura equipada. Consigue una en Item Mall (pestaña Monturas).',
    'msg.mountActivated': 'Montura activada: {name} (ON).',
    'msg.mountDismounted': 'Montura guardada: {name} (OFF).',
    'msg.needSkillPoints': 'Necesitas {pts} punto(s) de habilidad para mejorar {skill}.',
    'msg.skillUpgraded': 'Mejoraste {skill} a Nv.{level}',
    'msg.insufficientAp': 'AP insuficientes ({price} AP requeridos).',
    'msg.mallPurchaseError': 'No se pudo completar la compra en el servidor.',
    'msg.wingsEquipped': 'Alas equipadas: {name}',
    'msg.wingsStored': 'Alas guardadas: {name}',
    'msg.costumeEquipped': 'Traje equipado: {name}',
    'msg.costumeRemoved': 'Traje quitado: {name}',
    'msg.petSummoned': 'Pet invocado: {name}',
    'msg.petStored': 'Pet guardado: {name}',
    'msg.mallReadyInv': '[Item Mall] {name} listo en Inventario [I].',
    'msg.mallReceived': '[Item Mall] Recibiste: {name}{price}',
    'msg.insufficientApGift': 'AP insuficientes para regalar {name}.',
    'msg.giftError': 'No se pudo enviar el regalo.',
    'msg.giftSent': '[Item Mall] Regalo "{name}" enviado a {target}.',
    'msg.itemMailReceived': '[Itemmail] Recibiste {name} x{qty} en Inventario [I].',
    'msg.warehouseFull': 'El almacén (120 ranuras) está lleno.',
    'msg.warehouseStoreError': 'Error guardando en almacén.',
    'msg.warehouseStored': '[Almacén] Guardaste {name} en ranura 100:{slot}.',
    'msg.warehouseWithdrawn': '[Almacén] Retiraste {name} a Bolsa {bag}.',
    'msg.equippedWeapon': 'Equipaste arma: {name}',
    'msg.equippedShield': 'Equipaste escudo: {name}',
    'msg.equippedArmor': 'Equipaste armadura: {name}',
    'msg.helmShown': 'Casco visible activado.',
    'msg.helmHidden': 'Casco oculto.',
    'msg.glbRemoved': 'Traje .GLB quitado.',
    'msg.glbEquipped': 'Traje .GLB equipado: {name}',
    'msg.glbUploaded': 'Traje .GLB cargado y equipado: {name}',
    'msg.glbDeleted': 'Traje .GLB eliminado: {name}',
    'msg.questAccepted': '[Misión Aceptada] {title}',
    'msg.questCompleted': '[Misión Completada] {title} (+{exp} EXP, +{gold} Oro)',
    'msg.noGold': 'No tienes suficiente Oro.',
    'msg.shopBought': 'Compraste {name}.',
    'msg.shopBoughtEquip': 'Compraste y equipaste: {name}.',
    'msg.gatekeeperMoved': '[GateKeeper] Teletransportado a {dest}.',
    'msg.portalTraveled': '[Portal] Viajaste a {name} ({region}).',
    'msg.needGoldGatekeeper': 'Necesitas {cost} Oro para usar este GateKeeper.',
    'msg.bsAllRepaired': '[Herrero] Todo tu equipamiento fue reparado al 100%.',
    'msg.bsOneRepaired': '[Herrero] Reparaste {name} al 100%.',
    'msg.bsSlotsFull': '[Herrero] Todas las 6 ranuras de Lapis ya están ocupadas.',
    'msg.bsLinked': '[Herrero] Enlazaste {lapis} en {equip} (Ranura #{slot}).',
    'msg.bsExtracted': '[Herrero] Extraídos {count} Lapis de {equip}.',
    'msg.bsNoGoldEnchant': 'No tienes suficiente Oro para encantar.',
    'msg.bsEnchantSuccess': '[Herrero] ¡Éxito! {name} encantado a +{level}.',
    'msg.bsEnchantFail': '[Herrero] Falló el encantamiento de {name}.',
    'msg.bsUnequipToSell': 'Desequipa el objeto antes de venderlo al NPC.',
    'msg.bsSold': '[Herrero] Vendiste {name} por +{price} Oro.',
    'msg.bsNeedGoldRecreate': 'Necesitas 2,000 Oro para recrear un objeto.',
    'msg.bsRecreated': '[Herrero] Recreaste {name}: {bonus}.',
    'msg.guildNameShort': 'El nombre del gremio debe tener al menos 3 letras.',
    'msg.guildNeedGold': 'Necesitas 5,000 Oro para fundar un gremio.',
    'msg.guildFounded': '[Gremio] ¡Fundaste el gremio "{name}"!',
    'msg.guildDisbanded': '[Gremio] Has disuelto tu gremio.',
    'msg.guildNoticeUpdated': '[Gremio] Aviso actualizado: {notice}',
    'msg.travelingMap': '[Mapa] Viajando a {name}...',
    'msg.cmdTravelRiver': 'Viajando al río de Bosque Ráfaga...',
    'msg.cmdTravelWaterfall': 'Viajando a la cascada de Bosque Ráfaga...',
    'msg.cmdReturnVillage': 'Regresando a la aldea de Beika.',
    'msg.cmdInvCleared': '[Comando] Inventario limpiado (objetos no equipados eliminados).',
    'msg.cmdEquipCleared': '[Comando] Equipamiento limpiado.',
    'msg.cmdCmoveUsage': 'Uso: /cmove <mapId> [x z]',
    'msg.cmdCmoveDone': '[Comando] Teletransportado a mapa {mapId} ({x}, {z}).',
    'msg.noMobNear': 'No hay ningún monstruo seleccionado cerca.',
    'msg.killedMob': 'Derrotaste a {mob} (+{exp} EXP, +{gold} Oro).',
    'msg.questProgress': '[Misión] {title}: {progress}/{target}',
    'msg.questReady': '[Misión Lista] {title} completada — habla con el NPC para reclamar.',
    'msg.dismountedWater': 'Te bajaste de la montura al entrar al agua.',
    'msg.respawnTown': 'Has regresado al pueblo con la bendición de la Diosa.',
    'msg.respawnHere': '¡Has resucitado en combate con fuerza total!',
    'msg.loadingMap': 'Cargando {name}...',
    'msg.loadingEntities': 'Cargando estructuras, portales y NPCs de {name}...',
    'msg.loadingMobs': 'Cargando criaturas de {name}...',
    'msg.emoteStand': 'Te pones de pie.',
    'msg.emoteSit': 'Te sientas a descansar.',
    'msg.emoteSalute': 'Saludas cordialmente.',
    'msg.emoteBow': 'Suplicas con reverencia.',
    'msg.emoteTriumph': '¡Celebras el triunfo!',
    'msg.emoteTaunt': 'Provocas al enemigo.',
    'msg.emoteLove': 'Envías un gesto de amor y cariño.',
    'msg.emoteLaugh': 'Te ríes a carcajadas.',
    'msg.emoteClap': 'Aplaudes con entusiasmo.',
    'msg.emoteStart': '¡Señalas adelante listo para partir!',
    'msg.emoteDefeat': 'Muestras gesto de derrota.',
    'msg.emoteInsult': 'Lanzas un gesto desafiante.',
    'msg.emoteMissing': 'Este personaje no tiene esa animación.',
    'msg.remoteEmote.saludo': 'te saluda cordialmente.',
    'msg.remoteEmote.suplicar': 'hace una reverencia.',
    'msg.remoteEmote.triunfo': '¡celebra su victoria!',
    'msg.remoteEmote.provocar': '¡provoca a sus rivales!',
    'msg.remoteEmote.sentar': 'se sienta a descansar.',
    'msg.remoteEmote.amor': 'envía un gesto de amor.',
    'msg.remoteEmote.reir': 'se ríe a carcajadas.',
    'msg.remoteEmote.aplaudir': 'aplaude con entusiasmo.',
    'msg.remoteEmote.vamos': '¡anima a su grupo a avanzar!',
    'msg.remoteEmote.derrota': 'muestra un gesto de derrota.',
    'msg.remoteEmote.insultar': 'hace un gesto desafiante.',
    'msg.remoteEmote.default': 'realiza un gesto.',
    'msg.guildDefaultNotice': '¡Bienvenidos al gremio!',
    'msg.welcomeWorld': '¡Bienvenido a {map}, {name}!',
  },

  en: {
    'lang.sectionTitle': 'Game Language',
    'lang.sectionSubtitle': 'Instantly switches menus, quests, maps, and descriptions.',
    'lang.currentNote': 'Active language: English',

    'common.close': 'Close',
    'common.minimize': 'Minimize',
    'common.cancel': 'Cancel',
    'common.accept': 'Accept',
    'common.decline': 'Decline',
    'common.confirm': 'Confirm',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.free': 'Free',
    'common.gold': 'Gold',
    'common.levelShort': 'Lv.',
    'common.pointsShort': 'pts',
    'common.search': 'Search',
    'common.none': 'None',
    'common.default': 'Default',
    'common.equipped': 'Equipped',
    'common.inUse': 'In Use',
    'common.remove': 'Remove',
    'common.equip': 'Equip',
    'common.buy': 'Buy',
    'common.buyAndEquip': 'Buy & Equip',
    'common.gift': 'Gift',
    'common.send': 'Send',
    'common.online': 'Online',
    'common.offline': 'Offline',
    'common.local': 'Local',
    'common.on': 'ON',
    'common.off': 'OFF',

    'win.mall': 'Item Mall',
    'win.status': 'Status [T]',
    'win.inventory': 'Inventory [I]',
    'win.skill': 'Skills [K]',
    'win.quest': 'Quests [U]',
    'win.guild': 'Guild',
    'win.blacksmith': 'Blacksmith',
    'win.warehouse': 'Warehouse',
    'win.itemmail': 'Itemmail',
    'win.options': 'Options',

    'dock.status': 'Status',
    'dock.inventory': 'Inventory',
    'dock.skill': 'Skills',
    'dock.quest': 'Quests',
    'dock.guild': 'Guild',
    'dock.mall': 'Item Mall',
    'dock.options': 'Options',
    'dock.socialHint': 'P=Party  R=Mount  Tab=Target',
    'dock.systemBtn': 'System',
    'dock.systemMenuTitle': 'System Menu',
    'dock.blacksmithItem': 'Blacksmith (Repair/Lapis)',
    'dock.warehouseItem': 'Warehouse (120 slots)',
    'dock.itemmailItem': 'Itemmail (Gift Box)',
    'dock.worldMapItem': 'World Map [M]',
    'dock.itemMallItem': 'Item Mall',
    'dock.optionsItem': 'Options (Audio/Graphics)',
    'dock.closeMenu': 'Close menu',
    'dock.actionsTitle': 'Basic Action [B]',
    'dock.action.sit': 'Sit / Stand',
    'dock.action.walk': 'Walk / Run',
    'dock.action.autorun': 'Auto Run',
    'dock.action.pickup': 'Pick up',
    'dock.action.attack': 'Attack',
    'dock.action.victory': 'Victory',
    'dock.action.beg': 'Beg',
    'dock.action.love': 'Love',
    'dock.action.laugh': 'Laugh',
    'dock.action.clap': 'Clap',
    'dock.action.greet': 'Greet',
    'dock.action.start': 'Start',
    'dock.action.defeat': 'Defeat',
    'dock.action.provoke': 'Provoke',
    'dock.action.insult': 'Insult',
    'dock.action.market': 'Setup Market',
    'dock.emote.saludo': 'Actions / Greet [B]',
    'dock.emote.suplicar': 'Bow',
    'dock.emote.triunfo': 'Celebrate',
    'dock.emote.provocar': 'Taunt',
    'dock.emote.sentar': 'Sit / Stand',

    'chat.walkBtn': 'Walk',
    'chat.walkTitleActive': 'Stop auto-walking',
    'chat.walkTitleIdle': 'Auto-walk (drag screen for 360° camera)',
    'chat.runBtn': 'Run',
    'chat.runTitleActive': 'Stop auto-running',
    'chat.runTitleIdle': 'Auto-run (drag screen for 360° camera)',
    'chat.dragHeaderTitle': 'Drag to move chat window',
    'chat.lockTitle': 'Lock chat position',
    'chat.unlockTitle': 'Unlock chat to move',
    'chat.shrinkTitle': 'Shrink chat height',
    'chat.expandTitle': 'Expand chat height',
    'chat.hideTitle': 'Hide chat',
    'chat.resizeTitle': 'Drag to resize chat width & height',
    'chat.openChat': 'Chat',
    'chat.channel.todo': 'All',
    'chat.channel.normal': 'Normal',
    'chat.channel.zona': 'Zone',
    'chat.channel.intercambio': 'Trade',
    'chat.channel.grupo': 'Party',
    'chat.channel.gremio': 'Guild',
    'chat.channel.susurro': 'Whisper',
    'chat.placeholder.todo': 'Message, /z Zone, /1 Trade, /w Name...',
    'chat.placeholder.susurro': 'Whisper: @Name msg or /w Name msg...',
    'chat.placeholder.susurroTarget': 'Whisper to {name}...',
    'chat.placeholder.other': 'Message in {channel}...',
    'chat.sendBtn': 'Send',

    'touch.jump': 'Jump',
    'touch.jumpTitle': 'Jump (Space)',
    'touch.attack': 'Attack',
    'touch.attackTitle': 'Attack / Combo',
    'touch.interact': 'Act',
    'touch.interactTitle': 'Select target / Talk to NPC',
    'touch.sit': 'Sit',
    'touch.sitTitle': 'Sit / Stand up',
    'touch.mountBtn': 'Mount',
    'touch.mountOnTitle': 'Dismount (R)',
    'touch.mountOffTitle': 'Summon mount (R)',
    'touch.autoBtn': 'Auto',
    'touch.autoOnTitle': 'Stop Auto-Attack (F)',
    'touch.autoOffTitle': 'Start Auto-Attack (F)',
    'touch.autoConfigTitle': 'Configure combat & healing skill sequence',

    'minimap.title': 'Minimap',
    'minimap.worldMapTitle': 'World Map & Portals [M]',
    'minimap.nearbyPlayersTitle': 'Nearby Players (Party / Duel)',
    'hud.blessingTitle': 'Goddess Blessing: Light {luz}% · Fury {furia}%',
    'hud.blessingLabel': 'Blessing',
    'hud.expLabel': 'EXP',
    'hud.hpPotTitle': 'Health Potion [Z]',
    'hud.mpPotTitle': 'Mana Potion [X]',
    'hud.barCollapseTitle': 'Collapse skill bar',
    'hud.barExpandTitle': 'Expand skill bar',
    'hud.barDragTitle': 'Drag skill bar (double-click to center)',
    'hud.barRotateVertTitle': 'Switch bar to vertical mode',
    'hud.barRotateHorizTitle': 'Switch bar to horizontal mode',
    'hud.barAllSlotsTitle': 'Show 20 slots (2 rows)',
    'hud.barSingleRowTitle': 'Show 10 slots (1 row)',
    'hud.barLockTitle': 'Lock bar position',
    'hud.barUnlockTitle': 'Unlock bar dragging',
    'hud.barResetPosTitle': 'Reset bar to top center',
    'hud.barClearSlotHint': 'Right-click to clear',
    'hud.playerFrameTitle': '{name} · Lv.{level} · {className} ({raceLabel})',
    'hud.pwaInstall': 'Install',
    'hud.pwaInstallTitle': 'Install as a mobile app',
    'hud.pwaModalTitle': 'Install Shaiya on iPhone / iPad',
    'hud.pwaStep1': 'Tap the Share button (square with upward arrow) in Safari.',
    'hud.pwaStep2': 'Scroll down and select "Add to Home Screen".',
    'hud.pwaStep3': 'Tap Add to launch full screen like a native game.',
    'hud.pwaGotIt': 'Got it',
    'hud.offlineTitle': 'Offline mode active (using cached data)',

    'opt.resolutionTitle': '3D Graphics Resolution',
    'opt.resolution.baja': 'Low',
    'opt.resolution.bajaSub': '60% · Highest FPS',
    'opt.resolution.media': 'Medium',
    'opt.resolution.mediaSub': '80% · Smooth',
    'opt.resolution.alta': 'High',
    'opt.resolution.altaSub': '100% · Native',
    'opt.resolution.ultra': 'Ultra',
    'opt.resolution.ultraSub': '125% · Max detail',
    'opt.audioTitle': 'Game Audio',
    'opt.musicLabel': 'Background Music',
    'opt.ambientLabel': 'Ambient Sound',
    'opt.sfxLabel': 'Effects & Combat',
    'opt.muteAll': 'Mute all',
    'opt.unmuteAll': 'Unmute audio',
    'opt.quickAccessTitle': 'Quick Access',
    'opt.btnBlacksmith': 'Blacksmith',
    'opt.btnWarehouse': 'Warehouse',
    'opt.btnItemmail': 'Itemmail',
    'opt.btnGuild': 'Guild',
    'opt.btnSkills': 'Skills',
    'opt.btnQuests': 'Quests',
    'opt.controlsTitle': 'Touch & Camera Controls',
    'opt.touchButtons': 'Touch buttons',
    'opt.cameraSensitivity': 'Camera sensitivity',
    'opt.screenOrientation': 'Screen Orientation',
    'opt.orientation.landscape': 'Landscape',
    'opt.orientation.portrait': 'Portrait',
    'opt.orientation.toggle': 'Rotate Screen',
    'opt.returnCharSelect': 'Switch character',
    'opt.logoutAccount': 'Log out',

    'status.classLabel': 'Class',
    'status.modeLabel': 'Mode',
    'status.factionLabel': 'Faction',
    'status.attackSection': 'Combat',
    'status.atkMelee': 'Physical Attack',
    'status.atkMagic': 'Magic Attack',
    'status.defPhys': 'Defense',
    'status.resistMagic': 'Resistance',
    'status.baseStatsSection': 'Base Attributes',
    'status.pointsAvail': 'Avail. pts',
    'status.kills': 'Kills',
    'status.deaths': 'Deaths',
    'status.stat.str': 'STR',
    'status.stat.rec': 'REC',
    'status.stat.int': 'INT',
    'status.stat.wis': 'WIS',
    'status.stat.dex': 'DEX',
    'status.stat.luc': 'LUC',

    'inv.paperdollTitle': 'Equipped Gear',
    'inv.slot.casco': 'Helm',
    'inv.slot.armadura': 'Armor',
    'inv.slot.pantalon': 'Pants',
    'inv.slot.guantes': 'Gauntlets',
    'inv.slot.botas': 'Boots',
    'inv.slot.arma': 'Weapon',
    'inv.slot.escudo': 'Shield',
    'inv.slot.capa': 'Cape',
    'inv.slot.collar': 'Amulet',
    'inv.slot.anillo1': 'Ring 1',
    'inv.slot.anillo2': 'Ring 2',
    'inv.slot.brazal1': 'Loop 1',
    'inv.slot.brazal2': 'Loop 2',
    'inv.slot.montura': 'Mount',
    'inv.slot.mascota': 'Pet',
    'inv.slot.traje': 'Costume',
    'inv.slot.alas': 'Wings',
    'inv.backpackTitle': 'Bags & Backpack',
    'inv.filter.all': 'All',
    'inv.filter.wings': 'Wings',
    'inv.filter.costumes': 'Costumes',
    'inv.filter.pets': 'Pets',
    'inv.filter.mounts': 'Mounts',
    'inv.filter.gear': 'Gear',
    'inv.bagHint': 'Tap an item to equip or use it',
    'inv.activeInWorld': 'Active',
    'inv.saved': 'Stored',
    'inv.emptyHint': 'No items in this category.',
    'inv.itemHint': 'Click an item to equip or activate it.',
    'inv.bagSummary': '{count} item(s)',

    'skill.tab.Passive': 'Passive',
    'skill.tab.Basic': 'Basic',
    'skill.tab.Combat': 'Combat',
    'skill.tab.Special': 'Special',
    'skill.pointsLabel': 'Skill Points',
    'skill.upgradeBtn': 'Level Up',
    'skill.assignBtn': 'Bar',
    'skill.passiveBadge': 'Passive',
    'skill.emptyCategory': 'No skills in this category.',
    'skill.requires': 'Req. Lv.{level}',

    'quest.available': 'Available',
    'quest.inProgress': 'In Progress',
    'quest.completed': 'Completed',
    'quest.reward': 'Reward',
    'quest.expLabel': 'EXP',
    'quest.goldLabel': 'Gold',
    'quest.empty': 'No active quests.',

    'guild.noGuildTitle': 'No Guild',
    'guild.noGuildDesc': 'Found a guild for 5,000 Gold to unite allies and enter the Guild Arena.',
    'guild.namePlaceholder': 'Guild name...',
    'guild.createBtn': 'Found Guild (5,000 Gold)',
    'guild.rankLabel': 'Rank',
    'guild.membersLabel': 'Members',
    'guild.noticeLabel': 'Guild Notice',
    'guild.saveNoticeBtn': 'Save Notice',
    'guild.disbandBtn': 'Disband Guild',

    'bs.tab.reparar': 'Repair',
    'bs.tab.enlazar': 'Link',
    'bs.tab.extraer': 'Extract',
    'bs.tab.encantar': 'Enchant',
    'bs.tab.vender': 'Sell',
    'bs.tab.recrear': 'Recreate',
    'bs.repairAllBtn': 'Repair All ({cost} Gold)',
    'bs.repairOneBtn': 'Repair',
    'bs.repairEmpty': 'No damaged equipment needs repair.',
    'bs.selectGearLabel': '1. Select gear piece',
    'bs.selectLapisLabel': '2. Select Lapis to socket',
    'bs.linkBtn': 'Link Lapis',
    'bs.extractTitle': 'Extract socketed Lapis',
    'bs.extractBtn': 'Extract All',
    'bs.extractEmpty': 'This item has no socketed Lapis.',
    'bs.enchantTitle': 'Enchant (+Lapisia)',
    'bs.enchantChance': 'Success Rate: {chance}% · Cost: {cost} Gold',
    'bs.enchantBtn': 'Enchant to +{next}',
    'bs.enchantMax': 'Max level (+20)',
    'bs.sellTitle': 'Sell backpack items',
    'bs.sellBtn': 'Sell (+{price} Gold)',
    'bs.recreateTitle': 'Recreate stats (2,000 Gold)',
    'bs.recreateBtn': 'Recreate Stats',
    'bs.noGear': 'No compatible gear in inventory.',
    'bs.noLapis': 'No Lapis stones available.',

    'wh.vaultTitle': 'Warehouse Vault',
    'wh.vaultSub': 'Up to 120 safe slots',
    'wh.withdrawBtn': 'Withdraw',
    'wh.invTitle': 'Inventory (Deposit)',
    'wh.depositBtn': 'Deposit',
    'wh.vaultEmpty': 'The warehouse is empty.',
    'wh.invEmpty': 'No depositable items.',

    'im.title': 'Gift Box (Itemmail)',
    'im.refreshBtn': 'Refresh',
    'im.empty': 'No pending items in Itemmail.',
    'im.slotLabel': 'Slot #{slot}',
    'im.takeBtn': 'Claim',

    'mall.balance': 'AP Balance',
    'mall.syncServer': 'Server',
    'mall.liveBadge': 'Live',
    'mall.glbTitle': 'Custom 3D Costume (.GLB / .GLTF)',
    'mall.glbUploadBtn': 'Upload .GLB',
    'mall.glbRemoveBtn': 'Remove .GLB',
    'mall.glbSub': 'Replaces the character mesh and lets you fit weapons, shield, wings & face lighting.',
    'mall.glbShowEquip': 'Show gear',
    'mall.glbHideEquip': 'Hide gear',
    'mall.glbSavedList': 'Saved .GLB Models',
    'mall.glbSaved': '{count} saved',
    'mall.glbNoSaved': 'Upload a .GLB file to customize your 3D avatar.',
    'mall.glbAdjustBtn': 'Adjust Gear/Wings/Light',
    'mall.glbHideAdjustBtn': 'Hide Adjustments',
    'mall.glbFitTitle': 'Live .GLB Fit & Lighting Controls',
    'mall.glbTab.weapon': 'Weapon',
    'mall.glbTab.shield': 'Shield',
    'mall.glbTab.wings': 'Wings',
    'mall.glbTab.light': 'Light / Face',
    'mall.glbNoSlotPrefix': 'No equipped ',
    'mall.glbHideOriginal': 'Hide built-in .GLB mesh',
    'mall.glbHideOriginalTitle': 'Hides weapon/shield/wings meshes baked inside the .GLB file',
    'mall.glbAxisNote': 'L = left/right · H = height · F = front/back · Rot = degrees.',
    'mall.glbPresetTitle': 'Snap to:',
    'mall.glbPresetRight': 'Right Hand',
    'mall.glbPresetBack': 'Back',
    'mall.glbPresetLeft': 'Left Hand',
    'mall.glbPresetReset': 'Center',
    'mall.glbScale': 'Scale',
    'mall.glbSide': 'Side (L)',
    'mall.glbHeight': 'Height (H)',
    'mall.glbDepth': 'Depth (F)',
    'mall.glbRotX': 'Rot X°',
    'mall.glbRotY': 'Rot Y°',
    'mall.glbRotZ': 'Rot Z°',
    'mall.glbWingsHint': 'Adjust wings on the .GLB back in real time:',
    'mall.glbWingsBack': 'Back',
    'mall.glbWingsHigh': 'Higher',
    'mall.glbWingsLow': 'Lower',
    'mall.glbWingsReset': 'Center',
    'mall.glbShieldHint': 'Adjust shield on left arm / hand / back of the .GLB:',
    'mall.glbShieldForearm': 'Forearm',
    'mall.glbShieldHand': 'Left Hand',
    'mall.glbShieldBack': 'Back',
    'mall.glbShieldReset': 'Center',
    'mall.glbLightHint': 'Adjust face/body lighting, brightness, contrast and tint color on the .GLB:',
    'mall.glbLightNormal': 'Normal',
    'mall.glbLightFront': 'Face Light',
    'mall.glbLightVivid': 'Vivid',
    'mall.glbLightReset': 'Reset',
    'mall.glbFaceLight': 'Face Light',
    'mall.glbBrightness': 'Brightness',
    'mall.glbContrast': 'Contrast',
    'mall.glbSaturation': 'Saturation',
    'mall.glbTintColor': 'Color tint:',
    'mall.glbColor.white': 'White',
    'mall.glbColor.warm': 'Warm Skin',
    'mall.glbColor.gold': 'Gold',
    'mall.glbColor.cool': 'Cool',
    'mall.glbColor.rose': 'Rose',
    'mall.glbColor.violet': 'Violet',
    'mall.glbColor.emerald': 'Emerald',
    'mall.glbMountHeight': 'Seat height',
    'mall.glbSpeed': 'Speed',
    'mall.glbRotMesh': 'Rotate mesh',
    'mall.glbPose': 'Pose',
    'mall.glbStand': 'Stand',
    'mall.glbAuto': 'Auto',
    'mall.glbSit': 'Sit',
    'mall.glbWalkSpeed': 'Walk pace',
    'mall.glbResetPos': 'Reset Pos',
    'mall.searchPlaceholder': 'Search Item Mall...',
    'mall.giftToPlaceholder': 'Player name...',
    'mall.giftBtn': 'Gift',
    'mall.serverTag': 'Server',

    'npc.dialogGreeting': 'Greetings, adventurer.',
    'npc.tab.quests': 'Quests',
    'npc.tab.gatekeeper': 'GateKeeper',
    'npc.tab.shop': 'Shop',
    'npc.tab.blacksmith': 'Blacksmith',
    'npc.tab.warehouse': 'Warehouse',
    'npc.questsEmpty': 'This NPC has no available quests right now.',
    'npc.questAccept': 'Accept Quest',
    'npc.questComplete': 'Turn In Quest',
    'npc.questInProgress': 'In Progress',
    'npc.questDoneBadge': 'Completed',
    'npc.shopBuy': 'Buy',
    'npc.shopBuyEquip': 'Buy & Equip',
    'npc.gkOpenAtlas': 'Open World Atlas',
    'npc.gkSelectDest': 'Choose a destination from the dropdown or click directly below:',
    'npc.gkMapId': 'Map {id}',
    'npc.gkGoBtn': 'Travel',
    'npc.gkClickHint': 'Click directly to teleport immediately',
    'npc.bsTitle': 'Blacksmith Services',
    'npc.bsDesc': 'Repair gear, link or extract Lapis stones, and enchant up to +20.',
    'npc.bsOpenBtn': 'Open Blacksmith Forge',
    'npc.whTitle': 'Warehouse Vault',
    'npc.whDesc': 'Store your valuable items in the safe 120-slot warehouse.',
    'npc.whOpenBtn': 'Open Warehouse',

    'map.title': 'World Map & Portals [M]',
    'map.tab.local': 'Current Map',
    'map.tab.world': 'Atlas of Teos',
    'map.tab.dungeons': 'Dungeons & PvP',
    'map.youAreHere': 'You are here',
    'map.currentMap': 'Current map',
    'map.activePortals': 'Active portals in this zone',
    'map.noPortals': 'No nearby portals registered.',
    'map.travelBtn': 'Travel',
    'map.travelDirectBtn': 'Direct Teleport',
    'map.atlasHeading': 'All Territories of Teos ({count} maps)',
    'map.atlasSub': 'Click any region to teleport there directly.',
    'map.hereBadge': 'Current',
    'map.npcsCount': '{count} NPCs',
    'map.portalsCount': '{count} portals',
    'map.dungeonsHeading': 'Dungeons & PvP Zones',
    'map.dungeonsSub': 'Quick access to boss dungeons and faction battlegrounds.',
    'map.enterBtn': 'Enter',
    'map.faction.luz': 'Alliance of Light',
    'map.faction.furia': 'Union of Fury',
    'map.faction.neutral': 'Neutral',
    'map.faction.pvp': 'PvP Zone',

    'start.serverName': 'SHAIYA JECLAN · REALM OF TEOS',
    'start.subtitle': '3D MMORPG · Español / English / Română',
    'start.localTab': 'Local Mode (Offline)',
    'start.onlineTab': 'Online Server',
    'start.userLabel': 'Account Username',
    'start.userPlaceholder': 'Your account name...',
    'start.passLabel': 'Password',
    'start.passPlaceholder': '••••••••',
    'start.authServerLabel': 'Auth Server (Login)',
    'start.gameServerLabel': 'Game Server',
    'start.loginBtn': 'Log In',
    'start.connecting': 'Connecting...',
    'start.loginLocalNote': 'In local mode your progress and characters are saved on this device.',
    'start.loginOnlineNote': 'Connects to the configured Shaiya Ep4.5/Ep5 server.',
    'start.errNoUser': 'Enter your username.',
    'start.errOnline': 'Could not connect to the online server.',
    'start.factionTitle': 'Choose Your Faction',
    'start.factionSubtitle': 'Once chosen, you will fight for your realm across the lands of Teos.',
    'start.luzTitle': 'Alliance of Light',
    'start.luzDesc': 'Noble defenders of the forests of Erina and the gleaming capital Apulune.',
    'start.luzRaces': 'Races: Human & Elf',
    'start.furiaTitle': 'Union of Fury',
    'start.furiaDesc': 'Relentless warriors from the volcanic lands of Keolloseu and Iris.',
    'start.furiaRaces': 'Races: Deatheater & Vail',
    'start.chooseFactionBtn': 'Join This Faction',
    'start.charTitle': 'Character Selection',
    'start.charSubtitle': 'Select your hero or create a new one before entering Teos.',
    'start.backAccount': 'Account',
    'start.changeFaction': 'Switch Faction',
    'start.createNewChar': '+ New Character',
    'start.charListTitle': 'Your Characters ({count})',
    'start.noCharsYet': 'You have no characters in this faction yet.',
    'start.enterWorldBtn': 'Enter World',
    'start.deleteCharBtn': 'Delete',
    'start.newCharFormTitle': 'Create New Character',
    'start.charNameLabel': 'Character Name',
    'start.charNamePlaceholder': 'e.g. ArthasLight...',
    'start.raceClassLabel': 'Race & Class',
    'start.modeLabel': 'Difficulty Mode',
    'start.createBtn': 'Create Character',
    'start.errNoCharName': 'Enter a character name.',
    'start.errCharNameShort': 'Name must be at least 3 characters long.',
    'start.errCreate': 'Could not create character.',
    'start.footerHint': 'Supports mobile touch controls as well as PC keyboard & mouse.',

    'world.partyTitle': 'Party ({count}/7)',
    'world.allianceTitle': 'Alliance ({count}/30)',
    'world.promoteAllianceBtn': 'Alliance (30)',
    'world.demotePartyBtn': 'Party (7)',
    'world.partyMembersCount': 'Online: {count}',
    'world.partyLeaveBtn': 'Leave',
    'world.playersTitle': 'Players ({count})',
    'world.playersServerBadge': 'Server: {count}',
    'world.playersSectionHere': 'On this map ({count})',
    'world.playersSectionOther': 'On other maps ({count})',
    'world.playersJoinBtn': 'Go beside',
    'world.playersArenaBtn': '⚔ PvP Arena (Map 25)',
    'world.wsOnline': 'Room online',
    'world.wsReconnecting': 'Reconnecting...',
    'world.cancelInviteBtn': 'Cancel',
    'world.playersCountOnline': '{count} in room',
    'world.playersEmpty': 'No other players are online right now.',
    'world.playersSameMap': 'Same map',
    'world.playersMapBadge': 'Map {id}',
    'world.playersGroupBtn': 'Party',
    'world.playersDuelBtn': 'Duel',
    'world.targetPlayerClose': 'Clear target',
    'world.targetInParty': 'In party',
    'world.targetInDuel': 'In duel',
    'world.targetSameFaction': 'Ally',
    'world.targetEnemyFaction': 'Enemy',
    'world.btnGroupInvite': 'Party Invite',
    'world.btnDuelInvite': 'Duel Invite',
    'world.btnWhisper': 'Whisper',
    'world.whisperPlaceholder': 'Whisper to {name}...',
    'world.whisperSendBtn': 'Send',
    'world.duelCountdownTitle': 'DUEL IN {seconds}s',
    'world.duelActiveTitle': 'DUEL ACTIVE',
    'world.duelSurrenderBtn': 'Forfeit',
    'world.duelResultWin': 'DUEL VICTORY!',
    'world.duelResultLose': 'DUEL DEFEAT',
    'world.duelInviteTitle': 'Duel Challenge',
    'world.duelInviteText': '{name} (Lv.{level} {className}) challenges you to a 1v1 duel.',
    'world.duelAcceptBtn': 'Accept Duel',
    'world.duelDeclineBtn': 'Decline',
    'world.partyInviteTitle': 'Party Invitation',
    'world.partyInviteText': '{name} (Lv.{level} {className}) invites you to join their party.',
    'world.partyAcceptBtn': 'Join Party',
    'world.allianceInviteTitle': 'Alliance Invitation',
    'world.allianceInviteText': '{name} (Lv.{level} {className}) invites you to join their Alliance.',
    'world.allianceAcceptBtn': 'Join Alliance',
    'world.partyDeclineBtn': 'Decline',
    'world.deathTitle': 'You Have Fallen in Battle',
    'world.deathSubtitle': 'Choose where the Goddess should restore your spirit.',
    'world.deathTownBtn': 'Return to Town (50% HP)',
    'world.deathHereBtn': 'Resurrect Here (100% HP)',

    'msg.itemGain': 'Received item: {name}{qty}.',
    'msg.diedCombat': 'You died in combat. Choose to return to town.',
    'msg.diedOverlay': 'You fell in battle. Use the resurrection window.',
    'msg.revivedGoddess': 'You were resurrected by the blessing of the Goddess.',
    'msg.itemMailTaken': '[Itemmail] Claimed item from slot #{slot}.',
    'msg.netDisconnected': '[Network] {reason} (switching to local fallback)',
    'msg.duelInvited': '[Duel] {name} (Lv.{level} {className}) challenges you to a duel!',
    'msg.duelInviteSent': '[Duel] Duel invitation sent to {name}. Waiting for response...',
    'msg.duelDeclined': '[Duel] {name} declined your duel request.',
    'msg.duelExpired': '[Duel] Duel invitation expired without response.',
    'msg.duelCancelled': '[Duel] Duel invitation was cancelled.',
    'msg.duelCountdownStart': '[Duel] Duel accepted ({p1} vs {p2}). Starting in 5 seconds!',
    'msg.duelStarted': '[Duel] DUEL STARTED between {p1} and {p2}!',
    'msg.duelWon': '[Duel] Victory! You defeated {name}.',
    'msg.duelLost': '[Duel] {name} won the duel.',
    'msg.pvpKilledBy': '[PvP] {attacker} defeated you with {skill} ({damage} dmg).',
    'msg.pvpHitBy': '[PvP] {attacker} hits you with {skill} for {damage} damage.',
    'msg.pvpHitTarget': '[PvP] You hit {target} with {skill} for {damage} damage.',
    'msg.pvpKilledTarget': '[PvP] You eliminated {target}!',
    'msg.allyHealedYou': '[Party] {healer} healed you for +{amount} HP.',
    'msg.youHealedAlly': '[Party] You healed {target} for +{amount} HP.',
    'msg.partyInvited': '[Party] {name} (Lv.{level} {className}) invited you to a party.',
    'msg.partyInviteSent': '[Party] Party invitation sent to {name}.',
    'msg.partyDeclined': '[Party] {name} declined your party invitation.',
    'msg.partyInviteExpired': '[Party] Party/Alliance invitation expired without response.',
    'msg.partyInviteCancelled': '[Party] Party/Alliance invitation was cancelled.',
    'msg.partyJoined': '[Party] You joined the party!',
    'msg.partyDisbanded': '[Party] Party disbanded or you left the party.',
    'msg.partyKillXp': '[Party] {killer} defeated {mob} (+{exp} shared EXP).',
    'msg.alliancePromoted': '[Alliance] Party expanded into an Alliance (up to 30 players).',
    'msg.allianceDemoted': '[Party] Alliance switched back to standard Party mode (7 players).',
    'msg.teleportNearPlayer': 'Traveling beside {name} in {map}...',
    'msg.whisperTo': 'To {name}',
    'msg.whisperFrom': 'From {name}',
    'msg.townRecallChanneling': 'Channeling Town Recall ({map}, 10s)... do not move.',
    'msg.insufficientMp': 'Not enough MP to cast this skill.',
    'msg.insufficientSp': 'Not enough SP to use this skill.',
    'msg.skillHealSelf': '{skill}: restored +{amount} HP.',
    'msg.skillBuffActivated': '{skill} activated ({effects}).',
    'msg.duelWaitCountdown': '[Duel] Wait {seconds}s before attacking.',
    'msg.partyFriendlyHint': '[Party] {name} is in your party. Press "Duel Invite" for friendly duels.',
    'msg.pvpFriendlyHint': '[PvP] {name} belongs to your faction. Press "Duel Invite" to challenge them.',
    'msg.noPotionsHp': 'No Health potions left.',
    'msg.noPotionsMp': 'No Mana potions left.',
    'msg.noMountInWater': 'Cannot summon a mount while swimming.',
    'msg.noMountEquipped': 'No mount equipped. Get one in Item Mall (Mounts tab).',
    'msg.mountActivated': 'Mount summoned: {name} (ON).',
    'msg.mountDismounted': 'Mount stowed: {name} (OFF).',
    'msg.needSkillPoints': 'Need {pts} skill point(s) to upgrade {skill}.',
    'msg.skillUpgraded': 'Upgraded {skill} to Lv.{level}',
    'msg.insufficientAp': 'Insufficient AP ({price} AP required).',
    'msg.mallPurchaseError': 'Could not complete server purchase.',
    'msg.wingsEquipped': 'Wings equipped: {name}',
    'msg.wingsStored': 'Wings unequipped: {name}',
    'msg.costumeEquipped': 'Costume equipped: {name}',
    'msg.costumeRemoved': 'Costume removed: {name}',
    'msg.petSummoned': 'Pet summoned: {name}',
    'msg.petStored': 'Pet dismissed: {name}',
    'msg.mallReadyInv': '[Item Mall] {name} placed in Inventory [I].',
    'msg.mallReceived': '[Item Mall] Received: {name}{price}',
    'msg.insufficientApGift': 'Insufficient AP to gift {name}.',
    'msg.giftError': 'Could not send gift.',
    'msg.giftSent': '[Item Mall] Gift "{name}" sent to {target}.',
    'msg.itemMailReceived': '[Itemmail] Claimed {name} x{qty} into Inventory [I].',
    'msg.warehouseFull': 'Warehouse (120 slots) is full.',
    'msg.warehouseStoreError': 'Error storing item in warehouse.',
    'msg.warehouseStored': '[Warehouse] Stored {name} in slot 100:{slot}.',
    'msg.warehouseWithdrawn': '[Warehouse] Withdrew {name} to Bag {bag}.',
    'msg.equippedWeapon': 'Equipped weapon: {name}',
    'msg.equippedShield': 'Equipped shield: {name}',
    'msg.equippedArmor': 'Equipped armor: {name}',
    'msg.helmShown': 'Helmet display enabled.',
    'msg.helmHidden': 'Helmet hidden.',
    'msg.glbRemoved': 'Custom .GLB costume removed.',
    'msg.glbEquipped': 'Custom .GLB costume equipped: {name}',
    'msg.glbUploaded': 'Custom .GLB uploaded and equipped: {name}',
    'msg.glbDeleted': 'Custom .GLB deleted: {name}',
    'msg.questAccepted': '[Quest Accepted] {title}',
    'msg.questCompleted': '[Quest Completed] {title} (+{exp} EXP, +{gold} Gold)',
    'msg.noGold': 'Not enough Gold.',
    'msg.shopBought': 'Purchased {name}.',
    'msg.shopBoughtEquip': 'Purchased and equipped: {name}.',
    'msg.gatekeeperMoved': '[GateKeeper] Teleported to {dest}.',
    'msg.portalTraveled': '[Portal] Traveled to {name} ({region}).',
    'msg.needGoldGatekeeper': 'You need {cost} Gold to use this GateKeeper.',
    'msg.bsAllRepaired': '[Blacksmith] All gear repaired to 100%.',
    'msg.bsOneRepaired': '[Blacksmith] Repaired {name} to 100%.',
    'msg.bsSlotsFull': '[Blacksmith] All 6 Lapis slots are already occupied.',
    'msg.bsLinked': '[Blacksmith] Linked {lapis} into {equip} (Slot #{slot}).',
    'msg.bsExtracted': '[Blacksmith] Extracted {count} Lapis from {equip}.',
    'msg.bsNoGoldEnchant': 'Not enough Gold to enchant.',
    'msg.bsEnchantSuccess': '[Blacksmith] Success! {name} enchanted to +{level}.',
    'msg.bsEnchantFail': '[Blacksmith] Enchantment failed on {name}.',
    'msg.bsUnequipToSell': 'Unequip the item before selling it to an NPC.',
    'msg.bsSold': '[Blacksmith] Sold {name} for +{price} Gold.',
    'msg.bsNeedGoldRecreate': 'Need 2,000 Gold to recreate an item.',
    'msg.bsRecreated': '[Blacksmith] Recreated {name}: {bonus}.',
    'msg.guildNameShort': 'Guild name must be at least 3 letters.',
    'msg.guildNeedGold': 'You need 5,000 Gold to found a guild.',
    'msg.guildFounded': '[Guild] Founded the guild "{name}"!',
    'msg.guildDisbanded': '[Guild] You disbanded your guild.',
    'msg.guildNoticeUpdated': '[Guild] Notice updated: {notice}',
    'msg.travelingMap': '[Map] Traveling to {name}...',
    'msg.cmdTravelRiver': 'Traveling to Gliter Forest river...',
    'msg.cmdTravelWaterfall': 'Traveling to Gliter Forest waterfall...',
    'msg.cmdReturnVillage': 'Returning to Beika village.',
    'msg.cmdInvCleared': '[Command] Inventory cleared (unequipped items removed).',
    'msg.cmdEquipCleared': '[Command] Equipped gear cleared.',
    'msg.cmdCmoveUsage': 'Usage: /cmove <mapId> [x z]',
    'msg.cmdCmoveDone': '[Command] Teleported to map {mapId} ({x}, {z}).',
    'msg.noMobNear': 'No selected monster nearby.',
    'msg.killedMob': 'Defeated {mob} (+{exp} EXP, +{gold} Gold).',
    'msg.questProgress': '[Quest] {title}: {progress}/{target}',
    'msg.questReady': '[Quest Ready] {title} complete — talk to the NPC to claim.',
    'msg.dismountedWater': 'Dismounted upon entering water.',
    'msg.respawnTown': 'Returned to town with the Goddess blessing.',
    'msg.respawnHere': 'Resurrected in place at full strength!',
    'msg.loadingMap': 'Loading {name}...',
    'msg.loadingEntities': 'Loading structures, portals & NPCs for {name}...',
    'msg.loadingMobs': 'Loading creatures of {name}...',
    'msg.emoteStand': 'You stand up.',
    'msg.emoteSit': 'You sit down to rest.',
    'msg.emoteSalute': 'You greet warmly.',
    'msg.emoteBow': 'You bow respectfully.',
    'msg.emoteTriumph': 'You celebrate victory!',
    'msg.emoteTaunt': 'You taunt the enemy.',
    'msg.emoteLove': 'You send a loving gesture.',
    'msg.emoteLaugh': 'You burst out laughing.',
    'msg.emoteClap': 'You clap enthusiastically.',
    'msg.emoteStart': 'You rally everyone forward!',
    'msg.emoteDefeat': 'You slump in defeat.',
    'msg.emoteInsult': 'You make a defiant gesture.',
    'msg.emoteMissing': 'This character does not have that animation.',
    'msg.remoteEmote.saludo': 'greets you warmly.',
    'msg.remoteEmote.suplicar': 'bows respectfully.',
    'msg.remoteEmote.triunfo': 'celebrates their victory!',
    'msg.remoteEmote.provocar': 'taunts their rivals!',
    'msg.remoteEmote.sentar': 'sits down to rest.',
    'msg.remoteEmote.amor': 'sends a heart gesture.',
    'msg.remoteEmote.reir': 'laughs out loud.',
    'msg.remoteEmote.aplaudir': 'claps enthusiastically.',
    'msg.remoteEmote.vamos': 'signals everyone to advance!',
    'msg.remoteEmote.derrota': 'shows a gesture of defeat.',
    'msg.remoteEmote.insultar': 'makes a defiant gesture.',
    'msg.remoteEmote.default': 'makes a gesture.',
    'msg.guildDefaultNotice': 'Welcome to the guild!',
    'msg.welcomeWorld': 'Welcome to {map}, {name}!',
  },

  ro: {
    'lang.sectionTitle': 'Limba Jocului',
    'lang.sectionSubtitle': 'Schimbă instantaneu meniurile, misiunile, hărțile și descrierile.',
    'lang.currentNote': 'Limbă activă: Română',

    'common.close': 'Închide',
    'common.minimize': 'Minimizează',
    'common.cancel': 'Anulează',
    'common.accept': 'Acceptă',
    'common.decline': 'Refuză',
    'common.confirm': 'Confirmă',
    'common.save': 'Salvează',
    'common.delete': 'Șterge',
    'common.free': 'Gratuit',
    'common.gold': 'Aur',
    'common.levelShort': 'Niv.',
    'common.pointsShort': 'pct',
    'common.search': 'Caută',
    'common.none': 'Niciuna',
    'common.default': 'Implicit',
    'common.equipped': 'Echipat',
    'common.inUse': 'În uz',
    'common.remove': 'Scoate',
    'common.equip': 'Echipează',
    'common.buy': 'Cumpără',
    'common.buyAndEquip': 'Cumpără și Echipează',
    'common.gift': 'Oferă cadou',
    'common.send': 'Trimite',
    'common.online': 'Online',
    'common.offline': 'Offline',
    'common.local': 'Local',
    'common.on': 'ON',
    'common.off': 'OFF',

    'win.mall': 'Item Mall',
    'win.status': 'Status [T]',
    'win.inventory': 'Inventar [I]',
    'win.skill': 'Abilități [K]',
    'win.quest': 'Misiuni [U]',
    'win.guild': 'Breaslă',
    'win.blacksmith': 'Fierar',
    'win.warehouse': 'Depozit',
    'win.itemmail': 'Itemmail',
    'win.options': 'Opțiuni',

    'dock.status': 'Status',
    'dock.inventory': 'Inventar',
    'dock.skill': 'Abilități',
    'dock.quest': 'Misiuni',
    'dock.guild': 'Breaslă',
    'dock.mall': 'Item Mall',
    'dock.options': 'Opțiuni',
    'dock.socialHint': 'P=Grup  R=Mount  Tab=Țintă',
    'dock.systemBtn': 'Sistem',
    'dock.systemMenuTitle': 'Meniu Sistem',
    'dock.blacksmithItem': 'Fierar (Repară/Lapis)',
    'dock.warehouseItem': 'Depozit (120 locuri)',
    'dock.itemmailItem': 'Itemmail (Cadouri)',
    'dock.worldMapItem': 'Harta Lumii [M]',
    'dock.itemMallItem': 'Item Mall',
    'dock.optionsItem': 'Opțiuni (Audio/Rezoluție)',
    'dock.closeMenu': 'Închide meniul',
    'dock.actionsTitle': 'Acțiuni de Bază [B]',
    'dock.action.sit': 'Așază / Ridică',
    'dock.action.walk': 'Mers / Alergare',
    'dock.action.autorun': 'Auto-Alergare',
    'dock.action.pickup': 'Ridică',
    'dock.action.attack': 'Atacă',
    'dock.action.victory': 'Victorie',
    'dock.action.beg': 'Imploră',
    'dock.action.love': 'Dragoste',
    'dock.action.laugh': 'Râde',
    'dock.action.clap': 'Aplaudă',
    'dock.action.greet': 'Salută',
    'dock.action.start': 'Pornește',
    'dock.action.defeat': 'Înfrângere',
    'dock.action.provoke': 'Provoacă',
    'dock.action.insult': 'Insultă',
    'dock.action.market': 'Deschide Magazin',
    'dock.emote.saludo': 'Acțiuni / Salută [B]',
    'dock.emote.suplicar': 'Plecăciune',
    'dock.emote.triunfo': 'Victorie',
    'dock.emote.provocar': 'Provoacă',
    'dock.emote.sentar': 'Așază / Ridică',

    'chat.walkBtn': 'Walk',
    'chat.walkTitleActive': 'Oprește mersul automat',
    'chat.walkTitleIdle': 'Mergi automat (trage ecranul pentru cameră 360°)',
    'chat.runBtn': 'Run',
    'chat.runTitleActive': 'Oprește alergarea automată',
    'chat.runTitleIdle': 'Aleargă automat (trage ecranul pentru cameră 360°)',
    'chat.dragHeaderTitle': 'Trage pentru a muta fereastra de chat',
    'chat.lockTitle': 'Blochează poziția chatului',
    'chat.unlockTitle': 'Deblochează pentru a muta chatul',
    'chat.shrinkTitle': 'Micșorează chatul',
    'chat.expandTitle': 'Mărește chatul',
    'chat.hideTitle': 'Ascunde chatul',
    'chat.resizeTitle': 'Trage pentru a redimensiona chatul',
    'chat.openChat': 'Chat',
    'chat.channel.todo': 'Tot',
    'chat.channel.normal': 'Normal',
    'chat.channel.zona': 'Zonă',
    'chat.channel.intercambio': 'Comerț',
    'chat.channel.grupo': 'Grup',
    'chat.channel.gremio': 'Breaslă',
    'chat.channel.susurro': 'Șoaptă',
    'chat.placeholder.todo': 'Mesaj, /z Zonă, /1 Comerț, /w Nume...',
    'chat.placeholder.susurro': 'Șoaptă: @Nume msg sau /w Nume msg...',
    'chat.placeholder.susurroTarget': 'Șoptește lui {name}...',
    'chat.placeholder.other': 'Mesaj în {channel}...',
    'chat.sendBtn': 'Trimite',

    'touch.jump': 'Sari',
    'touch.jumpTitle': 'Sari (Spațiu)',
    'touch.attack': 'Atacă',
    'touch.attackTitle': 'Atacă / Combo',
    'touch.interact': 'Obiect',
    'touch.interactTitle': 'Selectează ținta / Vorbește cu NPC',
    'touch.sit': 'Șezi',
    'touch.sitTitle': 'Așază-te / Ridică-te',
    'touch.mountBtn': 'Mount',
    'touch.mountOnTitle': 'Coboară de pe mount (R)',
    'touch.mountOffTitle': 'Cheamă mountul (R)',
    'touch.autoBtn': 'Auto',
    'touch.autoOnTitle': 'Oprește Auto-Atac (F)',
    'touch.autoOffTitle': 'Pornește Auto-Atac (F)',
    'touch.autoConfigTitle': 'Configurează secvența de abilități și vindecare',

    'minimap.title': 'Minimap',
    'minimap.worldMapTitle': 'Harta Lumii și Portaluri [M]',
    'minimap.nearbyPlayersTitle': 'Jucători în apropiere (Grup / Duel)',
    'hud.blessingTitle': 'Binecuvântarea Zeiței: Lumină {luz}% · Furie {furia}%',
    'hud.blessingLabel': 'Binecuvântare',
    'hud.expLabel': 'EXP',
    'hud.hpPotTitle': 'Poțiune de Viață [Z]',
    'hud.mpPotTitle': 'Poțiune de Mană [X]',
    'hud.barCollapseTitle': 'Restrânge bara de abilități',
    'hud.barExpandTitle': 'Extinde bara de abilități',
    'hud.barDragTitle': 'Trage bara de abilități (dublu-clic pentru centrare)',
    'hud.barRotateVertTitle': 'Comută bara pe modul vertical',
    'hud.barRotateHorizTitle': 'Comută bara pe modul orizontal',
    'hud.barAllSlotsTitle': 'Arată 20 sloturi (2 rânduri)',
    'hud.barSingleRowTitle': 'Arată 10 sloturi (1 rând)',
    'hud.barLockTitle': 'Blochează poziția barei',
    'hud.barUnlockTitle': 'Deblochează mutarea barei',
    'hud.barResetPosTitle': 'Resetează bara sus în centru',
    'hud.barClearSlotHint': 'Clic dreapta pentru a goli',
    'hud.playerFrameTitle': '{name} · Niv.{level} · {className} ({raceLabel})',
    'hud.pwaInstall': 'Instalează',
    'hud.pwaInstallTitle': 'Instalează ca aplicație pe telefon',
    'hud.pwaModalTitle': 'Instalează Shaiya pe iPhone / iPad',
    'hud.pwaStep1': 'Atinge butonul Partajează (pătrat cu săgeată în sus) în Safari.',
    'hud.pwaStep2': 'Derulează și selectează „Adaugă la ecranul principal”.',
    'hud.pwaStep3': 'Apasă Adaugă pentru a deschide pe tot ecranul ca joc nativ.',
    'hud.pwaGotIt': 'Am înțeles',
    'hud.offlineTitle': 'Mod offline activ (folosind date din cache)',

    'opt.resolutionTitle': 'Rezoluție Grafică (3D)',
    'opt.resolution.baja': 'Scăzută',
    'opt.resolution.bajaSub': '60% · FPS maxim',
    'opt.resolution.media': 'Medie',
    'opt.resolution.mediaSub': '80% · Fluid',
    'opt.resolution.alta': 'Ridicată',
    'opt.resolution.altaSub': '100% · Nativ',
    'opt.resolution.ultra': 'Ultra',
    'opt.resolution.ultraSub': '125% · Detaliu maxim',
    'opt.audioTitle': 'Sunetul Jocului',
    'opt.musicLabel': 'Muzică de fundal',
    'opt.ambientLabel': 'Sunet ambiental',
    'opt.sfxLabel': 'Efecte și luptă',
    'opt.muteAll': 'Mut total',
    'opt.unmuteAll': 'Activează sunetul',
    'opt.quickAccessTitle': 'Acces Rapid',
    'opt.btnBlacksmith': 'Fierar',
    'opt.btnWarehouse': 'Depozit',
    'opt.btnItemmail': 'Itemmail',
    'opt.btnGuild': 'Breaslă',
    'opt.btnSkills': 'Abilități',
    'opt.btnQuests': 'Misiuni',
    'opt.controlsTitle': 'Controale Tactile / Cameră',
    'opt.touchButtons': 'Butoane tactile',
    'opt.cameraSensitivity': 'Sensibilitate cameră',
    'opt.screenOrientation': 'Orientare Ecran',
    'opt.orientation.landscape': 'Orizontal',
    'opt.orientation.portrait': 'Vertical',
    'opt.orientation.toggle': 'Rotește Ecranul',
    'opt.returnCharSelect': 'Schimbă personajul',
    'opt.logoutAccount': 'Deconectare',

    'status.classLabel': 'Clasă',
    'status.modeLabel': 'Mod',
    'status.factionLabel': 'Facțiune',
    'status.attackSection': 'Luptă',
    'status.atkMelee': 'Atac Fizic',
    'status.atkMagic': 'Atac Magic',
    'status.defPhys': 'Apărare',
    'status.resistMagic': 'Rezistență',
    'status.baseStatsSection': 'Atribute de Bază',
    'status.pointsAvail': 'Pct. disp.',
    'status.kills': 'Eliminări',
    'status.deaths': 'Morți',
    'status.stat.str': 'FOR (STR)',
    'status.stat.rec': 'REZ (REC)',
    'status.stat.int': 'INT',
    'status.stat.wis': 'ÎNȚ (WIS)',
    'status.stat.dex': 'DEX',
    'status.stat.luc': 'NOR (LUC)',

    'inv.paperdollTitle': 'Echipament Purtat',
    'inv.slot.casco': 'Coif',
    'inv.slot.armadura': 'Armură',
    'inv.slot.pantalon': 'Pantaloni',
    'inv.slot.guantes': 'Mănuși',
    'inv.slot.botas': 'Cizme',
    'inv.slot.arma': 'Armă',
    'inv.slot.escudo': 'Scut',
    'inv.slot.capa': 'Mantă',
    'inv.slot.collar': 'Colier',
    'inv.slot.anillo1': 'Inel 1',
    'inv.slot.anillo2': 'Inel 2',
    'inv.slot.brazal1': 'Brățară 1',
    'inv.slot.brazal2': 'Brățară 2',
    'inv.slot.montura': 'Mount',
    'inv.slot.mascota': 'Pet',
    'inv.slot.traje': 'Costum',
    'inv.slot.alas': 'Aripi',
    'inv.backpackTitle': 'Genți și Rucsac',
    'inv.filter.all': 'Tot',
    'inv.filter.wings': 'Aripi',
    'inv.filter.costumes': 'Costume',
    'inv.filter.pets': 'Pet-uri',
    'inv.filter.mounts': 'Mount-uri',
    'inv.filter.gear': 'Echipament',
    'inv.bagHint': 'Atinge un obiect pentru a-l echipa sau folosi',
    'inv.activeInWorld': 'Activ',
    'inv.saved': 'Depozitat',
    'inv.emptyHint': 'Niciun obiect în această categorie.',
    'inv.itemHint': 'Apasă pe un obiect pentru a-l echipa sau activa.',
    'inv.bagSummary': '{count} obiect(e)',

    'skill.tab.Passive': 'Pasive',
    'skill.tab.Basic': 'De bază',
    'skill.tab.Combat': 'Luptă',
    'skill.tab.Special': 'Speciale',
    'skill.pointsLabel': 'Puncte de Abilitate',
    'skill.upgradeBtn': 'Îmbunătățește',
    'skill.assignBtn': 'Bară',
    'skill.passiveBadge': 'Pasivă',
    'skill.emptyCategory': 'Nicio abilitate în această filă.',
    'skill.requires': 'Nec. Niv.{level}',

    'quest.available': 'Disponibilă',
    'quest.inProgress': 'În desfășurare',
    'quest.completed': 'Finalizată',
    'quest.reward': 'Recompensă',
    'quest.expLabel': 'EXP',
    'quest.goldLabel': 'Aur',
    'quest.empty': 'Nu ai misiuni active.',

    'guild.noGuildTitle': 'Fără Breaslă',
    'guild.noGuildDesc': 'Înființează o breaslă cu 5.000 Aur pentru a-ți reuni aliații și a intra în Arena Breslei.',
    'guild.namePlaceholder': 'Numele breslei...',
    'guild.createBtn': 'Înființează Breaslă (5.000 Aur)',
    'guild.rankLabel': 'Rang',
    'guild.membersLabel': 'Membri',
    'guild.noticeLabel': 'Anunțul Breslei',
    'guild.saveNoticeBtn': 'Salvează Anunțul',
    'guild.disbandBtn': 'Dizolvă Breasla',

    'bs.tab.reparar': 'Repară',
    'bs.tab.enlazar': 'Montează',
    'bs.tab.extraer': 'Extrage',
    'bs.tab.encantar': 'Încântă',
    'bs.tab.vender': 'Vinde',
    'bs.tab.recrear': 'Recreează',
    'bs.repairAllBtn': 'Repară Tot ({cost} Aur)',
    'bs.repairOneBtn': 'Repară',
    'bs.repairEmpty': 'Nu ai echipament deteriorat.',
    'bs.selectGearLabel': '1. Alege piesa de echipament',
    'bs.selectLapisLabel': '2. Alege Lapis de montat',
    'bs.linkBtn': 'Montează Lapis',
    'bs.extractTitle': 'Extrage pietrele Lapis',
    'bs.extractBtn': 'Extrage Tot',
    'bs.extractEmpty': 'Această piesă nu are Lapis montate.',
    'bs.enchantTitle': 'Încântă (+Lapisia)',
    'bs.enchantChance': 'Șansă: {chance}% · Cost: {cost} Aur',
    'bs.enchantBtn': 'Încântă la +{next}',
    'bs.enchantMax': 'Nivel maxim (+20)',
    'bs.sellTitle': 'Vinde obiecte din rucsac',
    'bs.sellBtn': 'Vinde (+{price} Aur)',
    'bs.recreateTitle': 'Recreează atribute (2.000 Aur)',
    'bs.recreateBtn': 'Recreează Atribute',
    'bs.noGear': 'Nu ai echipament compatibil în inventar.',
    'bs.noLapis': 'Nu ai pietre Lapis disponibile.',

    'wh.vaultTitle': 'Seiful Depozitului',
    'wh.vaultSub': 'Până la 120 de locuri sigure',
    'wh.withdrawBtn': 'Retrage',
    'wh.invTitle': 'Inventar (Depune)',
    'wh.depositBtn': 'Depune',
    'wh.vaultEmpty': 'Depozitul este gol.',
    'wh.invEmpty': 'Nu există obiecte de depozitat.',

    'im.title': 'Cutia cu Cadouri (Itemmail)',
    'im.refreshBtn': 'Actualizează',
    'im.empty': 'Nu ai obiecte în așteptare în Itemmail.',
    'im.slotLabel': 'Loc #{slot}',
    'im.takeBtn': 'Revendică',

    'mall.balance': 'Sold AP',
    'mall.syncServer': 'Server',
    'mall.liveBadge': 'Live',
    'mall.glbTitle': 'Costum 3D Personalizat (.GLB / .GLTF)',
    'mall.glbUploadBtn': 'Încarcă .GLB',
    'mall.glbRemoveBtn': 'Scoate .GLB',
    'mall.glbSub': 'Înlocuiește modelul personajului și ajustează arme, scut, aripi și lumina feței.',
    'mall.glbShowEquip': 'Arată echipament',
    'mall.glbHideEquip': 'Ascunde echipament',
    'mall.glbSavedList': 'Modele .GLB salvate',
    'mall.glbSaved': '{count} salvate',
    'mall.glbNoSaved': 'Încarcă un fișier .GLB pentru a-ți personaliza avatarul 3D.',
    'mall.glbAdjustBtn': 'Ajustează Arme/Aripi/Lumină',
    'mall.glbHideAdjustBtn': 'Ascunde Ajustările',
    'mall.glbFitTitle': 'Ajustări poziție și lumină .GLB',
    'mall.glbTab.weapon': 'Armă',
    'mall.glbTab.shield': 'Scut',
    'mall.glbTab.wings': 'Aripi',
    'mall.glbTab.light': 'Lumină / Față',
    'mall.glbNoSlotPrefix': 'Nu ai echipat ',
    'mall.glbHideOriginal': 'Ascunde modelul original din .GLB',
    'mall.glbHideOriginalTitle': 'Ascunde armele/scutul/aripile incluse în fișierul .GLB',
    'mall.glbAxisNote': 'L = stânga/dreapta · H = înălțime · F = față/spate · Rot = grade.',
    'mall.glbPresetTitle': 'Așază la:',
    'mall.glbPresetRight': 'Mâna Dr.',
    'mall.glbPresetBack': 'Spate',
    'mall.glbPresetLeft': 'Mâna Stg.',
    'mall.glbPresetReset': 'Centrează',
    'mall.glbScale': 'Scală',
    'mall.glbSide': 'Lateral (L)',
    'mall.glbHeight': 'Înălțime (H)',
    'mall.glbDepth': 'Față (F)',
    'mall.glbRotX': 'Rot X°',
    'mall.glbRotY': 'Rot Y°',
    'mall.glbRotZ': 'Rot Z°',
    'mall.glbWingsHint': 'Ajustează aripile pe spatele modelului .GLB în timp real:',
    'mall.glbWingsBack': 'Spate',
    'mall.glbWingsHigh': 'Mai sus',
    'mall.glbWingsLow': 'Mai jos',
    'mall.glbWingsReset': 'Centrează',
    'mall.glbShieldHint': 'Ajustează scutul pe brațul stâng / mână / spate al .GLB:',
    'mall.glbShieldForearm': 'Antebraț',
    'mall.glbShieldHand': 'Mâna Stg.',
    'mall.glbShieldBack': 'Spate',
    'mall.glbShieldReset': 'Centrează',
    'mall.glbLightHint': 'Ajustează lumina feței/corpului, luminozitatea, contrastul și culoarea modelului .GLB:',
    'mall.glbLightNormal': 'Normal',
    'mall.glbLightFront': 'Lumină Față',
    'mall.glbLightVivid': 'Vivid',
    'mall.glbLightReset': 'Resetează',
    'mall.glbFaceLight': 'Lumină Față',
    'mall.glbBrightness': 'Luminozitate',
    'mall.glbContrast': 'Contrast',
    'mall.glbSaturation': 'Saturație',
    'mall.glbTintColor': 'Nuanță culoare:',
    'mall.glbColor.white': 'Alb',
    'mall.glbColor.warm': 'Piele caldă',
    'mall.glbColor.gold': 'Auriu',
    'mall.glbColor.cool': 'Rece',
    'mall.glbColor.rose': 'Roz',
    'mall.glbColor.violet': 'Violet',
    'mall.glbColor.emerald': 'Smarald',
    'mall.glbMountHeight': 'Înălțime șa',
    'mall.glbSpeed': 'Viteză',
    'mall.glbRotMesh': 'Rotește model',
    'mall.glbPose': 'Postură',
    'mall.glbStand': 'În picioare',
    'mall.glbAuto': 'Auto',
    'mall.glbSit': 'Așezat',
    'mall.glbWalkSpeed': 'Ritm pas',
    'mall.glbResetPos': 'Reset Poz.',
    'mall.searchPlaceholder': 'Caută în Item Mall...',
    'mall.giftToPlaceholder': 'Numele jucătorului...',
    'mall.giftBtn': 'Cadou',
    'mall.serverTag': 'Server',

    'npc.dialogGreeting': 'Salutări, aventurierule.',
    'npc.tab.quests': 'Misiuni',
    'npc.tab.gatekeeper': 'GateKeeper',
    'npc.tab.shop': 'Magazin',
    'npc.tab.blacksmith': 'Fierar',
    'npc.tab.warehouse': 'Depozit',
    'npc.questsEmpty': 'Acest NPC nu are misiuni disponibile momentan.',
    'npc.questAccept': 'Acceptă Misiunea',
    'npc.questComplete': 'Predă Misiunea',
    'npc.questInProgress': 'În desfășurare',
    'npc.questDoneBadge': 'Finalizată',
    'npc.shopBuy': 'Cumpără',
    'npc.shopBuyEquip': 'Cumpără și Echipează',
    'npc.gkOpenAtlas': 'Deschide Atlasul Lumii',
    'npc.gkSelectDest': 'Alege o destinație din listă sau apasă direct mai jos:',
    'npc.gkMapId': 'Harta {id}',
    'npc.gkGoBtn': 'Călătorește',
    'npc.gkClickHint': 'Clic direct pentru teleportare instantanee',
    'npc.bsTitle': 'Servicii de Fierărie',
    'npc.bsDesc': 'Repară armura și armele, montează sau extrage Lapis și încântă până la +20.',
    'npc.bsOpenBtn': 'Deschide Forja Fierarului',
    'npc.whTitle': 'Seiful Depozitului',
    'npc.whDesc': 'Păstrează obiectele valoroase în depozitul sigur de 120 de locuri.',
    'npc.whOpenBtn': 'Deschide Depozitul',

    'map.title': 'Harta Lumii și Portaluri [M]',
    'map.tab.local': 'Harta Curentă',
    'map.tab.world': 'Atlasul Teos',
    'map.tab.dungeons': 'Temnițe & PvP',
    'map.youAreHere': 'Ești aici',
    'map.currentMap': 'Harta curentă',
    'map.activePortals': 'Portaluri active în această zonă',
    'map.noPortals': 'Nu există portaluri în apropiere.',
    'map.travelBtn': 'Călătorește',
    'map.travelDirectBtn': 'Teleportare directă',
    'map.atlasHeading': 'Toate teritoriile din Teos ({count} hărți)',
    'map.atlasSub': 'Apasă pe orice regiune pentru a călători direct acolo.',
    'map.hereBadge': 'Curentă',
    'map.npcsCount': '{count} NPC-uri',
    'map.portalsCount': '{count} portaluri',
    'map.dungeonsHeading': 'Temnițe și Zone PvP',
    'map.dungeonsSub': 'Acces rapid la temnițe cu boși și câmpuri de luptă între facțiuni.',
    'map.enterBtn': 'Intră',
    'map.faction.luz': 'Alianța Luminii',
    'map.faction.furia': 'Uniunea Furiei',
    'map.faction.neutral': 'Neutru',
    'map.faction.pvp': 'Zonă PvP',

    'start.serverName': 'SHAIYA JECLAN · TĂRÂMUL TEOS',
    'start.subtitle': 'MMORPG 3D · Español / English / Română',
    'start.localTab': 'Mod Local (Offline)',
    'start.onlineTab': 'Server Online',
    'start.userLabel': 'Utilizator / Cont',
    'start.userPlaceholder': 'Numele contului...',
    'start.passLabel': 'Parolă',
    'start.passPlaceholder': '••••••••',
    'start.authServerLabel': 'Server Auth (Login)',
    'start.gameServerLabel': 'Server de Joc',
    'start.loginBtn': 'Autentificare',
    'start.connecting': 'Se conectează...',
    'start.loginLocalNote': 'În modul local progresul și personajele sunt salvate pe dispozitiv.',
    'start.loginOnlineNote': 'Conectează la serverul Shaiya Ep4.5/Ep5 configurat în rețea.',
    'start.errNoUser': 'Introdu numele de utilizator.',
    'start.errOnline': 'Nu s-a putut conecta la serverul online.',
    'start.factionTitle': 'Alege-ți Facțiunea',
    'start.factionSubtitle': 'Odată aleasă, vei apăra onoarea tărâmului tău în lumea Teos.',
    'start.luzTitle': 'Alianța Luminii',
    'start.luzDesc': 'Apărători nobili ai pădurilor din Erina și ai capitalei cerești Apulune.',
    'start.luzRaces': 'Rase: Om și Elf',
    'start.furiaTitle': 'Uniunea Furiei',
    'start.furiaDesc': 'Războinici neînfricați din ținuturile vulcanice Keolloseu și Iris.',
    'start.furiaRaces': 'Rase: Deatheater și Vail',
    'start.chooseFactionBtn': 'Alătură-te Facțiunii',
    'start.charTitle': 'Selecție Personaj',
    'start.charSubtitle': 'Alege-ți eroul sau creează unul nou înainte de a intra în Teos.',
    'start.backAccount': 'Cont',
    'start.changeFaction': 'Schimbă Facțiunea',
    'start.createNewChar': '+ Personaj Nou',
    'start.charListTitle': 'Personajele Tale ({count})',
    'start.noCharsYet': 'Nu ai încă personaje în această facțiune.',
    'start.enterWorldBtn': 'Intră în Lume',
    'start.deleteCharBtn': 'Șterge',
    'start.newCharFormTitle': 'Creează Personaj Nou',
    'start.charNameLabel': 'Numele Personajului',
    'start.charNamePlaceholder': 'Ex. ArthasLumina...',
    'start.raceClassLabel': 'Rasă și Clasă',
    'start.modeLabel': 'Dificultate (Mod)',
    'start.createBtn': 'Creează Personaj',
    'start.errNoCharName': 'Scrie numele personajului.',
    'start.errCharNameShort': 'Numele trebuie să aibă cel puțin 3 caractere.',
    'start.errCreate': 'Nu s-a putut crea personajul.',
    'start.footerHint': 'Compatibil cu ecran tactil mobil și tastatură/mouse PC.',

    'world.partyTitle': 'Grup ({count}/7)',
    'world.allianceTitle': 'Alianță ({count}/30)',
    'world.promoteAllianceBtn': 'Alianță (30)',
    'world.demotePartyBtn': 'Grup (7)',
    'world.partyMembersCount': 'Online: {count}',
    'world.partyLeaveBtn': 'Ieși',
    'world.playersTitle': 'Jucători ({count})',
    'world.playersServerBadge': 'Server: {count}',
    'world.playersSectionHere': 'Pe această hartă ({count})',
    'world.playersSectionOther': 'Pe alte hărți ({count})',
    'world.playersJoinBtn': 'Mergi lângă',
    'world.playersArenaBtn': '⚔ Arena PvP (Harta 25)',
    'world.wsOnline': 'Online în cameră',
    'world.wsReconnecting': 'Se reconectează...',
    'world.cancelInviteBtn': 'Anulează',
    'world.playersCountOnline': '{count} în cameră',
    'world.playersEmpty': 'Nu sunt alți jucători conectați acum.',
    'world.playersSameMap': 'Aceeași hartă',
    'world.playersMapBadge': 'Harta {id}',
    'world.playersGroupBtn': 'Grup',
    'world.playersDuelBtn': 'Duel',
    'world.targetPlayerClose': 'Închide ținta',
    'world.targetInParty': 'În grupul tău',
    'world.targetInDuel': 'În duel',
    'world.targetSameFaction': 'Aliat',
    'world.targetEnemyFaction': 'Inamic',
    'world.btnGroupInvite': 'Invită în Grup',
    'world.btnDuelInvite': 'Invită la Duel',
    'world.btnWhisper': 'Șoptește',
    'world.whisperPlaceholder': 'Șoptește lui {name}...',
    'world.whisperSendBtn': 'Trimite',
    'world.duelCountdownTitle': 'DUEL ÎN {seconds}s',
    'world.duelActiveTitle': 'DUEL ACTIV',
    'world.duelSurrenderBtn': 'Cedează',
    'world.duelResultWin': 'VICTORIE ÎN DUEL!',
    'world.duelResultLose': 'ÎNFRÂNGERE ÎN DUEL',
    'world.duelInviteTitle': 'Provocare la Duel',
    'world.duelInviteText': '{name} (Niv.{level} {className}) te provoacă la o luptă 1v1.',
    'world.duelAcceptBtn': 'Acceptă Duelul',
    'world.duelDeclineBtn': 'Refuză',
    'world.partyInviteTitle': 'Invitație în Grup',
    'world.partyInviteText': '{name} (Niv.{level} {className}) te invită să te alături grupului său.',
    'world.partyAcceptBtn': 'Intră în Grup',
    'world.allianceInviteTitle': 'Invitație în Alianță',
    'world.allianceInviteText': '{name} (Niv.{level} {className}) te invită să te alături Alianței sale.',
    'world.allianceAcceptBtn': 'Intră în Alianță',
    'world.partyDeclineBtn': 'Refuză',
    'world.deathTitle': 'Ai Căzut în Luptă',
    'world.deathSubtitle': 'Alege unde dorești ca Zeița să îți readucă spiritul.',
    'world.deathTownBtn': 'Întoarce-te în Oraș (50% HP)',
    'world.deathHereBtn': 'Învie Aici (100% HP)',

    'msg.itemGain': 'Ai primit obiectul: {name}{qty}.',
    'msg.diedCombat': 'Ai murit în luptă. Alege să te întorci în oraș.',
    'msg.diedOverlay': 'Ai căzut în luptă. Folosește fereastra de reînviere.',
    'msg.revivedGoddess': 'Ai reînviat prin binecuvântarea Zeiței.',
    'msg.itemMailTaken': '[Itemmail] Ai revendicat obiectul din locul #{slot}.',
    'msg.netDisconnected': '[Rețea] {reason} (trecere la modul local)',
    'msg.duelInvited': '[Duel] {name} (Niv.{level} {className}) te provoacă la duel!',
    'msg.duelInviteSent': '[Duel] Invitație la duel trimisă lui {name}. Se așteaptă răspuns...',
    'msg.duelDeclined': '[Duel] {name} a refuzat invitația la duel.',
    'msg.duelExpired': '[Duel] Invitația de duel a expirat fără răspuns.',
    'msg.duelCancelled': '[Duel] Invitația de duel a fost anulată.',
    'msg.duelCountdownStart': '[Duel] Duel acceptat ({p1} vs {p2}). Începe în 5 secunde!',
    'msg.duelStarted': '[Duel] LUPTA A ÎNCEPUT între {p1} și {p2}!',
    'msg.duelWon': '[Duel] Victorie! L-ai învins pe {name}.',
    'msg.duelLost': '[Duel] {name} a câștigat duelul.',
    'msg.pvpKilledBy': '[PvP] {attacker} te-a învins cu {skill} ({damage} daune).',
    'msg.pvpHitBy': '[PvP] {attacker} te lovește cu {skill} pentru {damage} daune.',
    'msg.pvpHitTarget': '[PvP] Lovești pe {target} cu {skill} pentru {damage} daune.',
    'msg.pvpKilledTarget': '[PvP] L-ai eliminat pe {target}!',
    'msg.allyHealedYou': '[Grup] {healer} te-a vindecat cu +{amount} HP.',
    'msg.youHealedAlly': '[Grup] Ai vindecat pe {target} cu +{amount} HP.',
    'msg.partyInvited': '[Grup] {name} (Niv.{level} {className}) te-a invitat în grupul său.',
    'msg.partyInviteSent': '[Grup] Invitație de grup trimisă lui {name}.',
    'msg.partyDeclined': '[Grup] {name} a refuzat invitația ta în grup.',
    'msg.partyInviteExpired': '[Grup] Invitația de grup/alianță a expirat fără răspuns.',
    'msg.partyInviteCancelled': '[Grup] Invitația de grup/alianță a fost anulată.',
    'msg.partyJoined': '[Grup] Te-ai alăturat grupului!',
    'msg.partyDisbanded': '[Grup] Grupul s-a dizolvat sau ai părăsit grupul.',
    'msg.partyKillXp': '[Grup] {killer} a învins {mob} (+{exp} EXP împărțită).',
    'msg.alliancePromoted': '[Alianță] Grupul a fost extins la Alianță (până la 30 jucători).',
    'msg.allianceDemoted': '[Grup] Alianța a revenit la modul Grup standard (7 jucători).',
    'msg.teleportNearPlayer': 'Călătorești lângă {name} în {map}...',
    'msg.whisperTo': 'Către {name}',
    'msg.whisperFrom': 'De la {name}',
    'msg.townRecallChanneling': 'Se canalizează Întoarcerea în Oraș ({map}, 10s)... nu te mișca.',
    'msg.insufficientMp': 'MP insuficient pentru a lansa această abilitate.',
    'msg.insufficientSp': 'SP insuficient pentru a folosi această abilitate.',
    'msg.skillHealSelf': '{skill}: ai recuperat +{amount} HP.',
    'msg.skillBuffActivated': '{skill} activat ({effects}).',
    'msg.duelWaitCountdown': '[Duel] Așteaptă {seconds}s înainte de a ataca.',
    'msg.partyFriendlyHint': '[Grup] {name} este în grupul tău. Apasă „Invită la Duel” pentru un duel amical.',
    'msg.pvpFriendlyHint': '[PvP] {name} este din aceeași facțiune. Apasă „Invită la Duel” pentru a-l provoca.',
    'msg.noPotionsHp': 'Nu mai ai poțiuni de Viață.',
    'msg.noPotionsMp': 'Nu mai ai poțiuni de Mană.',
    'msg.noMountInWater': 'Nu poți chema mount-ul în timp ce înoți.',
    'msg.noMountEquipped': 'Nu ai niciun mount echipat. Ia unul din Item Mall (fila Mount-uri).',
    'msg.mountActivated': 'Mount activat: {name} (ON).',
    'msg.mountDismounted': 'Mount retras: {name} (OFF).',
    'msg.needSkillPoints': 'Ai nevoie de {pts} punct(e) de abilitate pentru a îmbunătăți {skill}.',
    'msg.skillUpgraded': 'Ai îmbunătățit {skill} la Niv.{level}',
    'msg.insufficientAp': 'AP insuficienți ({price} AP necesari).',
    'msg.mallPurchaseError': 'Nu s-a putut finaliza achiziția pe server.',
    'msg.wingsEquipped': 'Aripi echipate: {name}',
    'msg.wingsStored': 'Aripi scoase: {name}',
    'msg.costumeEquipped': 'Costum echipat: {name}',
    'msg.costumeRemoved': 'Costum scos: {name}',
    'msg.petSummoned': 'Pet chemat: {name}',
    'msg.petStored': 'Pet retras: {name}',
    'msg.mallReadyInv': '[Item Mall] {name} a fost pus în Inventar [I].',
    'msg.mallReceived': '[Item Mall] Ai primit: {name}{price}',
    'msg.insufficientApGift': 'AP insuficienți pentru a oferi cadou {name}.',
    'msg.giftError': 'Nu s-a putut trimite cadoul.',
    'msg.giftSent': '[Item Mall] Cadoul „{name}” a fost trimis lui {target}.',
    'msg.itemMailReceived': '[Itemmail] Ai primit {name} x{qty} în Inventar [I].',
    'msg.warehouseFull': 'Depozitul (120 locuri) este plin.',
    'msg.warehouseStoreError': 'Eroare la salvarea în depozit.',
    'msg.warehouseStored': '[Depozit] Ai păstrat {name} în locul 100:{slot}.',
    'msg.warehouseWithdrawn': '[Depozit] Ai retras {name} în Geanta {bag}.',
    'msg.equippedWeapon': 'Armă echipată: {name}',
    'msg.equippedShield': 'Scut echipat: {name}',
    'msg.equippedArmor': 'Armură echipată: {name}',
    'msg.helmShown': 'Afișare coif activată.',
    'msg.helmHidden': 'Coif ascuns.',
    'msg.glbRemoved': 'Costum .GLB scos.',
    'msg.glbEquipped': 'Costum .GLB echipat: {name}',
    'msg.glbUploaded': 'Costum .GLB încărcat și echipat: {name}',
    'msg.glbDeleted': 'Costum .GLB șters: {name}',
    'msg.questAccepted': '[Misiune Acceptată] {title}',
    'msg.questCompleted': '[Misiune Finalizată] {title} (+{exp} EXP, +{gold} Aur)',
    'msg.noGold': 'Nu ai suficient Aur.',
    'msg.shopBought': 'Ai cumpărat {name}.',
    'msg.shopBoughtEquip': 'Ai cumpărat și echipat: {name}.',
    'msg.gatekeeperMoved': '[GateKeeper] Teleportat la {dest}.',
    'msg.portalTraveled': '[Portal] Ai călătorit la {name} ({region}).',
    'msg.needGoldGatekeeper': 'Ai nevoie de {cost} Aur pentru acest GateKeeper.',
    'msg.bsAllRepaired': '[Fierar] Tot echipamentul a fost reparat 100%.',
    'msg.bsOneRepaired': '[Fierar] Ai reparat {name} la 100%.',
    'msg.bsSlotsFull': '[Fierar] Toate cele 6 sloturi Lapis sunt deja ocupate.',
    'msg.bsLinked': '[Fierar] Ai montat {lapis} în {equip} (Loc #{slot}).',
    'msg.bsExtracted': '[Fierar] Au fost extrase {count} Lapis din {equip}.',
    'msg.bsNoGoldEnchant': 'Nu ai suficient Aur pentru încântare.',
    'msg.bsEnchantSuccess': '[Fierar] Succes! {name} încântat la +{level}.',
    'msg.bsEnchantFail': '[Fierar] Încântarea pentru {name} a eșuat.',
    'msg.bsUnequipToSell': 'Dezechipează obiectul înainte de a-l vinde la NPC.',
    'msg.bsSold': '[Fierar] Ai vândut {name} pentru +{price} Aur.',
    'msg.bsNeedGoldRecreate': 'Ai nevoie de 2.000 Aur pentru a recrea un obiect.',
    'msg.bsRecreated': '[Fierar] Ai recreat {name}: {bonus}.',
    'msg.guildNameShort': 'Numele breslei trebuie să aibă cel puțin 3 litere.',
    'msg.guildNeedGold': 'Ai nevoie de 5.000 Aur pentru a înființa o breaslă.',
    'msg.guildFounded': '[Breaslă] Ai înființat breasla „{name}”!',
    'msg.guildDisbanded': '[Breaslă] Ți-ai dizolvat breasla.',
    'msg.guildNoticeUpdated': '[Breaslă] Anunț actualizat: {notice}',
    'msg.travelingMap': '[Hartă] Călătorie spre {name}...',
    'msg.cmdTravelRiver': 'Călătorie spre râul din Pădurea Rafală...',
    'msg.cmdTravelWaterfall': 'Călătorie spre cascada din Pădurea Rafală...',
    'msg.cmdReturnVillage': 'Întoarcere în satul Beika.',
    'msg.cmdInvCleared': '[Comandă] Inventar curățat (obiectele neechipate au fost șterse).',
    'msg.cmdEquipCleared': '[Comandă] Echipamentul a fost curățat.',
    'msg.cmdCmoveUsage': 'Utilizare: /cmove <mapId> [x z]',
    'msg.cmdCmoveDone': '[Comandă] Teleportat pe harta {mapId} ({x}, {z}).',
    'msg.noMobNear': 'Niciun monstru selectat în apropiere.',
    'msg.killedMob': 'Ai învins {mob} (+{exp} EXP, +{gold} Aur).',
    'msg.questProgress': '[Misiune] {title}: {progress}/{target}',
    'msg.questReady': '[Misiune Gata] {title} completă — vorbește cu NPC-ul pentru recompensă.',
    'msg.dismountedWater': 'Ai coborât de pe mount la intrarea în apă.',
    'msg.respawnTown': 'Te-ai întors în oraș cu binecuvântarea Zeiței.',
    'msg.respawnHere': 'Ai reînviat în luptă cu putere maximă!',
    'msg.loadingMap': 'Se încarcă {name}...',
    'msg.loadingEntities': 'Se încarcă structurile, portalurile și NPC-urile din {name}...',
    'msg.loadingMobs': 'Se încarcă creaturile din {name}...',
    'msg.emoteStand': 'Te ridici în picioare.',
    'msg.emoteSit': 'Te așezi să te odihnești.',
    'msg.emoteSalute': 'Saluți călduros.',
    'msg.emoteBow': 'Te înclini cu respect.',
    'msg.emoteTriumph': 'Sărbătorești victoria!',
    'msg.emoteTaunt': 'Provoci inamicul.',
    'msg.emoteLove': 'Trimiți un gest de iubire.',
    'msg.emoteLaugh': 'Râzi în hohote.',
    'msg.emoteClap': 'Aplauzi cu entuziasm.',
    'msg.emoteStart': 'Îi îndemni pe toți înainte!',
    'msg.emoteDefeat': 'Arăți un gest de înfrângere.',
    'msg.emoteInsult': 'Faci un gest sfidător.',
    'msg.emoteMissing': 'Acest personaj nu are această animație.',
    'msg.remoteEmote.saludo': 'te salută călduros.',
    'msg.remoteEmote.suplicar': 'face o plecăciune.',
    'msg.remoteEmote.triunfo': 'își sărbătorește victoria!',
    'msg.remoteEmote.provocar': 'își provoacă rivalii!',
    'msg.remoteEmote.sentar': 'se așază să se odihnească.',
    'msg.remoteEmote.amor': 'trimite un gest de dragoste.',
    'msg.remoteEmote.reir': 'râde în hohote.',
    'msg.remoteEmote.aplaudir': 'aplaudă cu entuziasm.',
    'msg.remoteEmote.vamos': 'îndeamnă grupul să avanseze!',
    'msg.remoteEmote.derrota': 'arată un gest de înfrângere.',
    'msg.remoteEmote.insultar': 'face un gest sfidător.',
    'msg.remoteEmote.default': 'face un gest.',
    'msg.guildDefaultNotice': 'Bun venit în breaslă!',
    'msg.welcomeWorld': 'Bun venit în {map}, {name}!',
  },
};

export function formatUiText(
  lang: AppLanguage,
  key: UiKey,
  params?: Record<string, string | number>
): string {
  let str = UI_STRINGS[lang]?.[key] ?? UI_STRINGS.es[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}
