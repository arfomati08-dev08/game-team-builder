export interface CharacterMove {
  name: string;
  gif: string;
}

export interface SparkingCharacter {
  id: string;
  name: string;
  dpCost: number;
  image: string;
  isBaseForm: boolean;       // true = sale siempre en el roster; false = solo sale si activas el toggle o en hover/ficha
  repeatable: boolean;       // true = se puede repetir en el equipo (ej. Metal Cooler, Saibaman); false = único por línea de transformación
  transformations: string[]; // IDs de sus transformaciones (o forma base si ya está transformado)
  fusions: string[];         // IDs de sus fusiones disponibles
  moveset?: CharacterMove[];
}


export const SPARKING_ROSTER: SparkingCharacter[] = [
  // ================= GOKU (SUPER) =================
  {
    id: 'goku-super-base',
    name: 'Goku (Super)',
    dpCost: 5,
    image: 'assets/chars/goku-super.png',
    isBaseForm: true,
    repeatable: false,
    transformations: ['goku-super-ssj', 'goku-super-god', 'goku-super-blue'],
    fusions: [
      'gogeta-super-base',
      'gogeta-super-ssj',
      'gogeta-super-blue',
      'vegetto-base',
      'vegetto-ssj',
      'vegetto-blue'
    ],
    moveset: [
      {
        name: 'Dragon Burst',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/23/DragonBurst_GokuSuper.gif/revision/latest?cb=20241209053252'
      },
      {
        name: 'All Fired Up',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/51/AllFiredUp_GokuSuper.gif/revision/latest?cb=20241209035808'
      },
      {
        name: 'Super Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/76/SuperKamehameha_GokuSuper.gif/revision/latest?cb=20241209051753'
      },
      {
        name: 'Instant Transmission',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/ae/InstantTransmission_GokuSuper.gif/revision/latest?cb=20241209034421'
      },
      {
        name: 'Power Pole Dance',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/94/PowerPoleDance_GokuSuper.gif/revision/latest?cb=20241209060906'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/93/Throw_GokuSuper.gif/revision/latest?cb=20261117005532'
      },
      {
        name: 'Super Spirit Bomb',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/96/SuperSpiritBomb_GokuSuper.gif/revision/latest?cb=20241209075543'
      },
      {
        name: 'Coop Rising',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/36/CoopRising_GokuSuper.gif/revision/latest?cb=20261021080730'
      }
    ]
  },
  {
    id: 'goku-super-ssj',
    name: 'Goku (Super) Super Saiyan',
    dpCost: 6,
    image: 'assets/chars/goku-super-ssj.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['goku-super-base', 'goku-super-god', 'goku-super-blue'],
    fusions: [],
    moveset: [
      {
        name: 'Dragon Blast',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d3/DragonBlast_GokuSuperSSJ.gif/revision/latest?cb=20241209160822'
      },
      {
        name: 'All Encompassing Power',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/0/0e/AllEncompassingPower_GokuSuperSSJ.gif/revision/latest?cb=20241209100001'
      },
      {
        name: 'Super Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/34/SuperKamehameha_GokuSuperSSJ.gif/revision/latest?cb=20241209101558'
      },
      {
        name: 'Wild Sense',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/b0/WildSense_GokuSuperSSJ.gif/revision/latest?cb=20241209094057'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/60/Throw_GokuSuperSSJ.gif/revision/latest?cb=20261117005925'
      },
      {
        name: 'Sonic Blast',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/a6/SonicBlast_GokuSuperSSJ.gif/revision/latest?cb=20241209163744'
      }
    ]
  },
  {
    id: 'goku-super-god',
    name: 'Goku (Super) Super Saiyan God',
    dpCost: 7,
    image: 'assets/chars/goku-super-god.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['goku-super-base', 'goku-super-ssj', 'goku-super-blue'],
    fusions: [],
    moveset: [
      {
        name: 'God Impact',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/af/GodImpact_GokuSuperSSG.gif/revision/latest?cb=20241209184636'
      },
      {
        name: 'Shenron Aura',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/f7/ShenronAura_GokuSuperSSG.gif/revision/latest?cb=20241209165614'
      },
      {
        name: 'God Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/e8/GodKamehameha_GokuSuperSSG.gif/revision/latest?cb=20241209172619'
      },
      {
        name: 'God Bind',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/53/GodBind_GokuSuperSSG.gif/revision/latest?cb=20241209164748'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/fa/Throw_GokuSuperSSG.gif/revision/latest?cb=20261117010243'
      },
      {
        name: 'God Burst Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/6d/GodBurstKamehameha_GokuSuperSSG.gif/revision/latest?cb=20241209185722'
      }
    ]
  },
  {
    id: 'goku-super-blue',
    name: 'Goku (Super) Super Saiyan Blue',
    dpCost: 8,
    image: 'assets/chars/goku-super-blue.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['goku-super-base', 'goku-super-ssj', 'goku-super-god'],
    fusions: [],
    moveset: [
      {
        name: 'No Hard Feelings Hit',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/a6/NoHardFeelingsHit_GokuSuperSSGSS.gif/revision/latest?cb=20241210022010'
      },
      {
        name: 'Kaioken',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/5c/Kaioken_GokuSuperSSGSS.gif/revision/latest?cb=20241209200159'
      },
      {
        name: 'God Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/fa/GodKamehameha_GokuSuperSSGSS.gif/revision/latest?cb=20241210002043'
      },
      {
        name: 'Instant Transmission',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/33/InstantTransmission_GokuSuperSSGSS.gif/revision/latest?cb=20241209194709'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/21/Throw_GokuSuperSSGSS.gif/revision/latest?cb=20261117010528'
      },
      {
        name: 'Limit Breaker God Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c4/LimitBreakerGodKamehameha_GokuSuperSSGSS.gif/revision/latest?cb=20241211054025'
      },
      {
        name: 'Joint Strike',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/bb/JointStrike_GokuSuperSSGSS.gif/revision/latest?cb=20261021083558'
      }
    ]
  },

  // ================= VEGETA (SUPER) =================
  {
    id: 'vegeta-super-base',
    name: 'Vegeta (Super)',
    dpCost: 5,
    image: 'assets/chars/vegeta-super.png',
    isBaseForm: true,
    repeatable: false,
    transformations: ['vegeta-super-ssj', 'vegeta-super-god', 'vegeta-super-blue'],
    fusions: [
      'gogeta-super-base',
      'gogeta-super-ssj',
      'gogeta-super-blue',
      'vegetto-base',
      'vegetto-ssj',
      'vegetto-blue'
    ],
    moveset: [
      {
        name: 'Galick Gun',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/6a/GalickGun_VegetaSuper.gif/revision/latest?cb=20241227015051'
      },
      {
        name: 'Explosive Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/82/ExplosiveWave_VegetaSuper.gif/revision/latest?cb=20241227002605'
      },
      {
        name: 'Absolute Rush',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/14/AbsoluteRush_VegetaSuper.gif/revision/latest?cb=20241227071806'
      },
      {
        name: 'All Warmed Up',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/69/AllWarmedUp_VegetaSuper.gif/revision/latest?cb=20241227010414'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/9d/Throw_VegetaSuper.gif/revision/latest?cb=20261117043755'
      },
      {
        name: 'Final Flash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/94/FinalFlash_VegetaSuper.gif/revision/latest?cb=20241227225713'
      }
    ]
  },
  {
    id: 'vegeta-super-ssj',
    name: 'Vegeta (Super) Super Saiyan',
    dpCost: 6,
    image: 'assets/chars/vegeta-super-ssj.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['vegeta-super-base', 'vegeta-super-god', 'vegeta-super-blue'],
    fusions: [],
    moveset: [
      {
        name: 'Galick Uppercut',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/ba/GalickUppercut_VegetaSuperSSJ.gif/revision/latest?cb=20250807192008'
      },
      {
        name: 'Saiyan Spirit',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/94/SaiyanSpirit_VegetaSuperSSJ.gif/revision/latest?cb=20241227235135'
      },
      {
        name: 'Galick Rush',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c8/GalickRush_VegetaSuperSSJ.gif/revision/latest?cb=20241228012834'
      },
      {
        name: 'Ill Get You For This',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/9c/IllGetYouForThis_VegetaSuperSSJ.gif/revision/latest?cb=20241228001334'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/37/Throw_VegetaSuperSSJ.gif/revision/latest?cb=20261117044037'
      },
      {
        name: 'Final Galick Blast',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d4/FinalGalickBlast_VegetaSuperSSJ.gif/revision/latest?cb=20241229023953'
      }
    ]
  },
  {
    id: 'vegeta-super-god',
    name: 'Vegeta (Super) Super Saiyan God',
    dpCost: 7,
    image: 'assets/chars/vegeta-super-god.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['vegeta-super-base', 'vegeta-super-ssj', 'vegeta-super-blue'],
    fusions: [],
    moveset: [
      {
        name: 'Gamma Fist',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/ef/GammaFist_VegetaSuperSSG.gif/revision/latest?cb=20241229060854'
      },
      {
        name: 'Saiyan Spirit',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/75/SaiyanSpirit_VegetaSuperSSG.gif/revision/latest?cb=20241229034501'
      },
      {
        name: 'God Shine Attack',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/cb/GodShineAttack_VegetaSuperSSG.gif/revision/latest?cb=20241229041342'
      },
      {
        name: 'Explosive Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/76/ExplosiveWave_VegetaSuperSSG.gif/revision/latest?cb=20241229032235'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/21/Throw_VegetaSuperSSG.gif/revision/latest?cb=20261117044355'
      },
      {
        name: 'Prominence Flash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/dc/ProminenceFlash_VegetaSuperSSG.gif/revision/latest?cb=20241229063940'
      }
    ]
  },
  {
    id: 'vegeta-super-blue',
    name: 'Vegeta (Super) Super Saiyan Blue',
    dpCost: 8,
    image: 'assets/chars/vegeta-super-blue.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['vegeta-super-base', 'vegeta-super-ssj', 'vegeta-super-god'],
    fusions: [],
    moveset: [
      {
        name: 'God Final Flash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/3a/GodFinalFlash_VegetaSuperSSGSS.gif/revision/latest?cb=20241230011838'
      },
      {
        name: 'Limits? I Break Them',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/4/4b/LimitsIBreakThem_VegetaSuperSSGSS.gif/revision/latest?cb=20241229223149'
      },
      {
        name: 'Gamma Burst Flash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/fd/GammaBurstFlash_VegetaSuperSSGSS.gif/revision/latest?cb=20241231165830'
      },
      {
        name: 'Im No Pushover',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/1c/ImNoPushover_VegetaSuperSSGSS.gif/revision/latest?cb=20241229073651'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/26/Throw_VegetaSuperSSGSS.gif/revision/latest?cb=20261117044725'
      },
      {
        name: 'Special Throw for Goku Black (Super Saiyan Rosé)',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/4/4b/Throw_VegetaSuperSSGSS_SP-GokuBlackSSR.gif/revision/latest?cb=20261117044804'
      },
      {
        name: 'Final God Explosion',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c2/FinalGodExplosion_VegetaSuperSSGSS.gif/revision/latest?cb=20250101024929'
      },
      {
        name: 'Joint Strike',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/33/JointStrike_VegetaSuperSSGSS.gif/revision/latest?cb=20261021185402'
      }
    ]
  },



 // ================= GOHAN (SUPER HERO) =================
  {
    id: 'gohan-super-hero-base',
    name: 'Gohan (Super Hero)',
    dpCost: 4,
    image: 'assets/chars/gohan-super-hero.png',
    isBaseForm: true,
    repeatable: false,
    transformations: [
      'gohan-super-hero-ssj',
      'gohan-super-hero-ultimate',
      'gohan-super-hero-beast'
    ],
    fusions: [],
    moveset: [
      {
        name: 'High Speed Rush',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/18/HighSpeedRush_GohanSH.gif/revision/latest?cb=20250126085613'
      },
      {
        name: 'Full Power Charge',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/ff/FullPowerCharge_GohanSH.gif/revision/latest?cb=20250126055325'
      },
      {
        name: 'Masenko',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/ee/Masenko_GohanSH.gif/revision/latest?cb=20250126061942'
      },
      {
        name: 'Afterimage',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/56/Afterimage_GohanSH.gif/revision/latest?cb=20250126045136'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/eb/Throw_GohanSH.gif/revision/latest?cb=20261127183112'
      },
      {
        name: 'Super Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/ae/SuperKamehameha_GohanSH.gif/revision/latest?cb=20250126092158'
      },
    ]
  },
  {
    id: 'gohan-super-hero-ssj',
    name: 'Gohan (Super Hero) Super Saiyan',
    dpCost: 5,
    image: 'assets/chars/gohan-super-hero-ssj.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'gohan-super-hero-base',
      'gohan-super-hero-ultimate',
      'gohan-super-hero-beast'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Explosive Kick',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/9b/ExplosiveKick_GohanSHSSJ.gif/revision/latest?cb=20250126200404'
      },
      {
        name: 'Full Power Charge',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d4/FullPowerCharge_GohanSHSSJ.gif/revision/latest?cb=20250126191027'
      },
      {
        name: 'Explosive Ray',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/f9/ExplosiveRay_GohanSHSSJ.gif/revision/latest?cb=20250126194445'
      },
      {
        name: 'Explosive Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/52/ExplosiveWave_GohanSHSSJ.gif/revision/latest?cb=20250126184241'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/12/Throw_GohanSHSSJ.gif/revision/latest?cb=20261127203100'
      },
      {
        name: 'Super Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d6/SuperKamehameha_GohanSHSSJ.gif/revision/latest?cb=20250126203457'
      },
    ]
  },
  {
    id: 'gohan-super-hero-ultimate',
    name: 'Gohan (Super Hero) Ultimate Gohan',
    dpCost: 7,
    image: 'assets/chars/gohan-super-hero-ultimate.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'gohan-super-hero-base',
      'gohan-super-hero-ssj',
      'gohan-super-hero-beast'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Super Explosive Rush',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/88/SuperExplosiveRush_UGohanSH.gif/revision/latest?cb=20250126235308'
      },
      {
        name: 'The Power To Rise Again',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/8e/ThePowerToRiseAgain_UGohanSH.gif/revision/latest?cb=20250126223542'
      },
      {
        name: 'Explosive Bullet',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/5d/ExplosiveBullet_UGohanSH.gif/revision/latest?cb=20250126230659'
      },
      {
        name: 'Wild Sense',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/0/0d/WildSense_UGohanSH.gif/revision/latest?cb=20250126213734'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/87/Throw_UGohanSH.gif/revision/latest?cb=20261127210604'
      },
      {
        name: 'Special Throw for Gamma 1',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/f6/Throw_UGohanSH_SP-Gamma1.gif/revision/latest?cb=20261127210731'
      },
      {
        name: 'Explosive Onslaught',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/0/0d/ExplosiveOnslaught_UGohanSH.gif/revision/latest?cb=20250127000708'
      },
    ]
  },
  {
    id: 'gohan-super-hero-beast',
    name: 'Gohan Beast',
    dpCost: 9,
    image: 'assets/chars/gohan-super-hero-beast.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'gohan-super-hero-base',
      'gohan-super-hero-ssj',
      'gohan-super-hero-ultimate'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Explosive Flash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/a6/ExplosiveFlash_GohanB.gif/revision/latest?cb=20250127085820'
      },
      {
        name: 'Guess Its my turn',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/0/04/GuessItsMyTurn_GohanB.gif/revision/latest?cb=20250127043816'
      },
      {
        name: 'Super Explosive Ray',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/aa/SuperExplosiveRay_GohanB.gif/revision/latest?cb=20250127084742'
      },
      {
        name: 'Beast Sense',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c8/BeastSense_GohanB.gif/revision/latest?cb=20250127041611'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/7d/Throw_GohanB.gif/revision/latest?cb=20261127213249'
      },
      {
        name: 'Special Beam Cannon',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/f6/SpecialBeamCannon_GohanB.gif/revision/latest?cb=20250127090858'
      },
    ]
  },

  // ================= PICCOLO (SUPER HERO) =================
  {
    id: 'piccolo-super-hero-base',
    name: 'Piccolo (Super Hero)',
    dpCost: 4,
    image: 'assets/chars/piccolo-super-hero.png',
    isBaseForm: true,
    repeatable: false,
    transformations: [
      'piccolo-super-hero-power-awakening',
      'piccolo-super-hero-orange',
      'piccolo-super-hero-orange-giant'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Full Power Rush',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/e5/FullPowerRush_PiccoloSH.gif/revision/latest?cb=20250128224312'
      },
      {
        name: 'False Courage',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/be/FalseCourage_PiccoloSH.gif/revision/latest?cb=20250128211443'
      },
      {
        name: 'Full Power Eenergy Blast Volley',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/69/FullPowerEnergyBlastVolley_PiccoloSH.gif/revision/latest?cb=20250128222557'
      },
      {
        name: 'Wild Sense',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/34/WildSense_PiccoloSH.gif/revision/latest?cb=20250128203550'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/2a/Throw_PiccoloSH.gif/revision/latest?cb=20261128050622'
      },
      {
        name: 'Light Grenade',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/8e/LightGrenade_PiccoloSH.gif/revision/latest?cb=20250128232607'
      },
    ]
  },
  {
    id: 'piccolo-super-hero-power-awakening',
    name: 'Piccolo (Super Hero) Power Awakening',
    dpCost: 6,
    image: 'assets/chars/piccolo-super-hero-power-awakening.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'piccolo-super-hero-base',
      'piccolo-super-hero-orange',
      'piccolo-super-hero-orange-giant'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Chou Magougeki',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/86/ChouMagougeki_PiccoloSHPA.gif/revision/latest?cb=20250304221016'
      },
      {
        name: 'This Wont End The Same Way',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/0/0c/ThisWontEndTheSameWay_PiccoloSHPA.gif/revision/latest?cb=20250129013751'
      },
      {
        name: 'Explosive Ruin',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/e3/ExplosiveRuin_PiccoloSHPA.gif/revision/latest?cb=20250129183256'
      },
      {
        name: 'Wild Sense',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/4/45/WildSense_PiccoloSHPA.gif/revision/latest?cb=20250129000029'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/81/Throw_PiccoloSHPA.gif/revision/latest?cb=20261128064653'
      },
      {
        name: 'Special Beam Cannon',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/2a/SpecialBeamCannon_PiccoloSHPA.gif/revision/latest?cb=20250129220227'
      }
    ]
  },
  {
    id: 'piccolo-super-hero-orange',
    name: 'Orange Piccolo',
    dpCost: 8,
    image: 'assets/chars/piccolo-super-hero-orange.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'piccolo-super-hero-base',
      'piccolo-super-hero-power-awakening',
      'piccolo-super-hero-orange-giant'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Fierce Fist',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/6d/FierceFist_OPiccolo.gif/revision/latest?cb=20250130222734'
      },
      {
        name: 'Pump Up',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/2c/PumpUp_OPiccolo.gif/revision/latest?cb=20250130210943'
      },
      {
        name: 'Explosive Demon Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/82/ExplosiveDemonWave_OPiccolo.gif/revision/latest?cb=20250130221040'
      },
      {
        name: 'That Shenron',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/f2/ThatShenron_OPiccolo.gif/revision/latest?cb=20250130213906'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/71/Throw_OPiccolo.gif/revision/latest?cb=20261128190729'
      },
      {
        name: 'Special Beam Cannon',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/29/SpecialBeamCannon_OPiccolo.gif/revision/latest?cb=20250130225229'
      },
    ]
  },
  {
    id: 'piccolo-super-hero-orange-giant',
    name: 'Orange Piccolo (Giant Form)',
    dpCost: 9,
    image: 'assets/chars/piccolo-super-hero-orange-giant.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'piccolo-super-hero-base',
      'piccolo-super-hero-power-awakening',
      'piccolo-super-hero-orange'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Chou Makouhou',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/5b/ChouMakouhou_OPiccoloGF.gif/revision/latest?cb=20250131053818'
      },
      {
        name: 'Behave Yourself',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/ce/BehaveYourself_OPiccoloGF.gif/revision/latest?cb=20250131032455'
      },
      {
        name: 'Mighty Fist',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c5/MightyFist_OPiccoloGF.gif/revision/latest?cb=20250131061613'
      },
      {
        name: 'Explosive Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/57/ExplosiveWave_OPiccoloGF.gif/revision/latest?cb=20250130234422'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/a7/Throw_OPiccoloGF.gif/revision/latest?cb=20261128200053'
      },
      {
        name: 'Apocalyptic Burst',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/70/ApocalypticBurst_OPiccoloGF.gif/revision/latest?cb=20250131073142'
      },
    ]
  },

  // ================= TRUNKS (SUPER) =================
  {
    id: 'trunks-super-base',
    name: 'Trunks (Super)',
    dpCost: 5,
    image: 'assets/chars/trunks-super.png',
    isBaseForm: true,
    repeatable: false,
    transformations: ['trunks-super-ssj'],
    fusions: [],
    moveset: [
      {
        name: 'Lightning Sword Slash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/eb/LightningSwordSlash_FTrunks.gif/revision/latest?cb=20250208015330'
      },
      {
        name: 'Solar Flare',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/4/45/SolarFlare_FTrunks.gif/revision/latest?cb=20250208002559'
      },
      {
        name: 'Masenko',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/14/Masenko_FTrunks.gif/revision/latest?cb=20250208003356'
      },
      {
        name: 'Wild Sense',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d8/WildSense_FTrunks.gif/revision/latest?cb=20250208002653'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/ba/Throw_FTrunks.gif/revision/latest?cb=20261117064205'
      },
      {
        name: 'Shining Slash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/29/ShiningSlash_FTrunks.gif/revision/latest?cb=20250208015605'
      },
    ]
  },
  {
    id: 'trunks-super-ssj',
    name: 'Trunks (Super) Super Saiyan',
    dpCost: 6,
    image: 'assets/chars/trunks-super-ssj.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['trunks-super-base'],
    fusions: [],
    moveset: [
      {
        name: 'Final Flash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/af/FinalFlash_FTrunksSSJ.gif/revision/latest?cb=20250208021638'
      },
      {
        name: 'Power Up To The Very Limit',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/1b/PowerUpToTheVeryLimit_FTrunksSSJ.gif/revision/latest?cb=20250208020346'
      },
      {
        name: 'Galick Gun',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c6/GalickGun_FTrunksSSJ.gif/revision/latest?cb=20250208021258'
      },
      {
        name: 'Explosive Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/17/ExplosiveWave_FTrunksSSJ.gif/revision/latest?cb=20250208015719'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/72/Throw_FTrunksSSJ.gif/revision/latest?cb=20261117064337'
      },
      {
        name: 'Final Hope Slash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/4/45/FinalHopeSlash_FTrunksSSJ.gif/revision/latest?cb=20250208022151'
      },
    ]
  },

  // ================= BROLY (SUPER) =================
  {
    id: 'broly-super-base',
    name: 'Broly (Super)',
    dpCost: 5,
    image: 'assets/chars/broly-super.png',
    isBaseForm: true,
    repeatable: false,
    transformations: [
      'broly-super-ssj',
      'broly-super-ssj-full-power'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Gigantic Crash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/55/GiganticCrash_BrolySuper.gif/revision/latest?cb=20250323205714'
      },{
        name: 'Full Power Charge',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/31/FullPowerCharge_BrolySuper.gif/revision/latest?cb=20250323204707'
      },{
        name: 'Full Power Energy Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/35/FullPowerEnergyWave_BrolySuper.gif/revision/latest?cb=20250323205128'
      },{
        name: 'Going Berserk',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/e9/GoingBerserk_BrolySuper.gif/revision/latest?cb=20250323204816'
      },{
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/7d/Throw_BrolySuper.gif/revision/latest?cb=20261119165053'
      },{
        name: 'Gigantic Impact',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/7b/GiganticImpact_BrolySuper.gif/revision/latest?cb=20250323205859'
      },{
        name: 'Gigantic Impact (near a wall)',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c3/GiganticImpactSP_BrolySuper.gif/revision/latest?cb=20250323210336'
      },
    ]
  },
  {
    id: 'broly-super-ssj',
    name: 'Broly (Super) Super Saiyan',
    dpCost: 7,
    image: 'assets/chars/broly-super-ssj.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'broly-super-base',
      'broly-super-ssj-full-power'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Gigantic Rage',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/15/GiganticRage_BrolySuperSSJ.gif/revision/latest?cb=20250324000056'
      },{
        name: 'Saiyan Spirit',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/b5/SaiyanSpirit_BrolySuperSSJ.gif/revision/latest?cb=20250323235353'
      },{
        name: 'Gigantic Cannon',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/e7/GiganticCannon_BrolySuperSSJ.gif/revision/latest?cb=20250323235843'
      },{
        name: 'Howl',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/fa/Howl_BrolySuperSSJ.gif/revision/latest?cb=20250323235645'
      },{
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/58/Throw_BrolySuperSSJ.gif/revision/latest?cb=20261119170124'
      },{
        name: 'Special Throw for Frieza (Super)',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/cf/Throw_BrolySuperSSJ_SP-FriezaSuper.gif/revision/latest?cb=20261119170155'
      },{
        name: 'Gigantic Ball',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/e/ec/GiganticBall_BrolySuperSSJ.gif/revision/latest?cb=20250324000347'
      },
    ]
  },
  {
    id: 'broly-super-ssj-full-power',
    name: 'Broly (Super) Super Saiyan (Full Power)',
    dpCost: 9,
    image: 'assets/chars/broly-super-ssj-full-power.png',
    isBaseForm: false,
    repeatable: false,
    transformations: [
      'broly-super-base',
      'broly-super-ssj'
    ],
    fusions: [],
    moveset: [
      {
        name: 'Blaster Meteor',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/1b/BlasterMeteor_BrolySuperSSJFP.gif/revision/latest?cb=20250324061956'
      },{
        name: 'Untamed Instinct',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/82/UntamedInstinct_BrolySuperSSJFP.gif/revision/latest?cb=20250324061519'
      },{
        name: 'Gigantic Cannon',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/6f/GiganticCannon_BrolySuperSSJFP.gif/revision/latest?cb=20250324061724'
      },{
        name: 'Wild Move',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/3c/WildMove_BrolySuperSSJFP.gif/revision/latest?cb=20250324061346'
      },{
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/be/Throw_BrolySuperSSJFP.gif/revision/latest?cb=20261119170831'
      },{
        name: 'Gigantic Catastrophe',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c3/GiganticCatastrophe_BrolySuperSSJFP.gif/revision/latest?cb=20250324062248'
      },
    ]
  },

    // ================= GOGETA (SUPER) =================
  {
    id: 'gogeta-super-base',
    name: 'Gogeta (Super)',
    dpCost: 7,
    image: 'assets/chars/gogeta-super.png',
    isBaseForm: true,
    repeatable: false,
    transformations: ['gogeta-super-ssj', 'gogeta-super-blue'],
    fusions: [],
    moveset: [
      {
        name: 'Super Explosive Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/f2/SuperExplosiveWave_GogetaSuper.gif/revision/latest?cb=20250217131658'
      },
      {
        name: 'Here We Go',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d2/HereWeGo_GogetaSuper.gif/revision/latest?cb=20250217131450'
      },
      {
        name: 'Super Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/b/b8/SuperKamehameha_GogetaSuper.gif/revision/latest?cb=20250217131548'
      },
      {
        name: 'Wild Sense',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/12/WildSense_GogetaSuper.gif/revision/latest?cb=20250217131130'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/da/Throw_GogetaSuper.gif/revision/latest?cb=20261117080034'
      },
      {
        name: 'Big Bang Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/27/BigBangKamehameha_GogetaSuper.gif/revision/latest?cb=20250217131753'
      }
    ]
  },
  {
    id: 'gogeta-super-ssj',
    name: 'Gogeta (Super) Super Saiyan',
    dpCost: 8,
    image: 'assets/chars/gogeta-super-ssj.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['gogeta-super-base', 'gogeta-super-blue'],
    fusions: [],
    moveset: [
      {
        name: 'Rising Vortex',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/61/RisingVortex_GogetaSuperSSJ.gif/revision/latest?cb=20250218172057'
      },
      {
        name: 'Finish Sign',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/0/0a/FinishSign_GogetaSuperSSJ.gif/revision/latest?cb=20250218171759'
      },
      {
        name: 'Super Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/7/7f/SuperKamehameha_GogetaSuperSSJ.gif/revision/latest?cb=20250218171930'
      },
      {
        name: 'Instant Transmission',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/38/InstantTransmission_GogetaSuperSSJ.gif/revision/latest?cb=20250218164241'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/9/91/Throw_GogetaSuperSSJ.gif/revision/latest?cb=20261117080300'
      },
      {
        name: 'Stardust Fall',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/88/StardustFall_GogetaSuperSSJ.gif/revision/latest?cb=20250218172237'
      }
    ]
  },
  {
    id: 'gogeta-super-blue',
    name: 'Gogeta (Super) Super Saiyan Blue',
    dpCost: 10,
    image: 'assets/chars/gogeta-super-blue.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['gogeta-super-base', 'gogeta-super-ssj'],
    fusions: [],
    moveset: [
      {
        name: 'Meteor Explosion',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d4/MeteorExplosion_GogetaSuperSSGSS.gif/revision/latest?cb=20250219130335'
      },
      {
        name: 'Stardust Barrier',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/2a/StardustBarrier_GogetaSuperSSGSS.gif/revision/latest?cb=20250219130059'
      },
      {
        name: 'Stardust Blaster',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/13/StardustBlaster_GogetaSuperSSGSS.gif/revision/latest?cb=20250219130222'
      },
      {
        name: 'Instant Transmission',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d4/InstantTransmission_GogetaSuperSSGSS.gif/revision/latest?cb=20250219125239'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/4/41/Throw_GogetaSuperSSGSS.gif/revision/latest?cb=20261117080627'
      },
      {
        name: 'Ultimate Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/0/0c/UltimateKamehameha_GogetaSuperSSGSS.gif/revision/latest?cb=20250219130450'
      }
    ]
  },

  // ================= VEGETTO =================
  {
    id: 'vegetto-base',
    name: 'Vegetto',
    dpCost: 7,
    image: 'assets/chars/vegetto.png',
    isBaseForm: true,
    repeatable: false,
    transformations: ['vegetto-ssj', 'vegetto-blue'],
    fusions: [],
    moveset: [
      {
        name: 'Rampaging Rush',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/d/d6/RampagingRush_Vegito.gif/revision/latest?cb=20250212202513'
      },
      {
        name: 'High Tension',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/4/4b/HighTension_Vegito.gif/revision/latest?cb=20250212202141'
      },
      {
        name: 'Big Bang Cannon',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/3/36/BigBangCannon_Vegito.gif/revision/latest?cb=20250212202411'
      },
      {
        name: 'Explosive Wave',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/2d/ExplosiveWave_Vegito.gif/revision/latest?cb=20250212202044'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/8b/Throw_Vegito.gif/revision/latest?cb=20261117074744'
      },
      {
        name: 'Super Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/6c/SuperKamehameha_Vegito.gif/revision/latest?cb=20250212202551'
      }
    ]
  },
  {
    id: 'vegetto-ssj',
    name: 'Super Vegetto',
    dpCost: 8,
    image: 'assets/chars/vegetto-ssj.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['vegetto-base', 'vegetto-blue'],
    fusions: [],
    moveset: [
      {
        name: 'Final Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/2/2b/FinalKamehameha_SVegito.gif/revision/latest?cb=20250214080454'
      },
      {
        name: 'Finish Sign',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/5f/FinishSign_SVegito.gif/revision/latest?cb=20250214075942'
      },
      {
        name: 'Big Bang Attack',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/53/BigBangAttack_SVegito.gif/revision/latest?cb=20250214080316'
      },
      {
        name: 'After-Image Strike',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/af/AfterimageStrike_SVegito.gif/revision/latest?cb=20250214075819'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/a/ad/Throw_SVegito.gif/revision/latest?cb=20261117075049'
      },
      {
        name: 'Beam Sword Slash',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/c/c9/BeamSwordSlash_SVegito.gif/revision/latest?cb=20250214080843'
      }
    ]
  },
  {
    id: 'vegetto-blue',
    name: 'Vegetto Super Saiyan Blue',
    dpCost: 10,
    image: 'assets/chars/vegetto-blue.png',
    isBaseForm: false,
    repeatable: false,
    transformations: ['vegetto-base', 'vegetto-ssj'],
    fusions: [],
    moveset: [
      {
        name: 'Omega Finishing Blow',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/5/59/OmegaFinishingBlow_VegitoSSGSS.gif/revision/latest?cb=20250214122718'
      },
      {
        name: 'Settling The Score',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/18/SettlingTheScore_VegitoSSGSS.gif/revision/latest?cb=20250214121837'
      },
      {
        name: 'God Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/1/14/GodKamehameha_VegitoSSGSS.gif/revision/latest?cb=20250214122508'
      },
      {
        name: 'Full Power Charge',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/6/60/FullPowerCharge_VegitoSSGSS.gif/revision/latest?cb=20250214122038'
      },
      {
        name: 'Throw',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/8/87/Throw_VegitoSSGSS.gif/revision/latest?cb=20261117075357'
      },
      {
        name: 'God Final Kamehameha',
        gif: 'https://static.wikia.nocookie.net/dbzsparkingzero/images/f/f8/GodFinalKamehameha_VegitoSSGSS.gif/revision/latest?cb=20250214122843'
      }
    ]
  },
];