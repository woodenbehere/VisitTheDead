/* Readings and the De Profundis from public-domain Bibles (DR, WEB, Vulgate) */
/* Scripture from public-domain Bibles (seven1m/open-bibles): Douay-Rheims, World English Bible, Clementine Vulgate */
const READINGS = [
  {
    'dr': [
      'John 11:25-26',
      'Jesus said to her: I am the resurrection and the life: he that believeth in me, although he be dead, shall live: And every one that liveth, and believeth in me, shall not die for ever. Believest thou this?',
    ],
    'web': [
      'John 11:25-26',
      'Jesus said to her, “I am the resurrection and the life. He who believes in me will still live, even if he dies. Whoever lives and believes in me will never die. Do you believe this?”',
    ],
    'la': [
      'Io 11:25-26',
      'Dixit ei Iesus: Ego sum resurrectio et vita: qui credit in me, etiam si mortuus fuerit, vivet: et omnis qui vivit et credit in me, non morietur in aeternum. Credis hoc?',
    ],
  },
  {
    'dr': [
      'Wisdom 3:1-3',
      'But the souls of the just are in the hand of God, and the torment of death shall not touch them. In the sight of the unwise they seemed to die: and their departure was taken for misery: And their going away from us, for utter destruction: but they are in peace.',
    ],
    'web': [
      'Wisdom 3:1-3',
      'But the souls of the righteous are in the hand of God, And no torment will touch them. In the eyes of the foolish they seemed to have died; And their departure was accounted to be their hurt, And their journeying away from us to be their ruin: But they are in peace.',
    ],
    'la': [
      'Sap 3:1-3',
      'Iustorum autem animae in manu Dei sunt, et non tanget illos tormentum mortis. Visi sunt oculis insipientium mori, et aestimata est afflictio exitus illorum, et quod a nobis est iter exterminium; illi autem sunt in pace.',
    ],
  },
  {
    'dr': [
      '2 Machabees 12:46',
      'It is therefore a holy and wholesome thought to pray for the dead, that they may be loosed from sins.',
    ],
    'web': [
      '2 Maccabees 12:45',
      '(And if he did it looking to an honorable memorial of gratitude laid up for those who die in godliness, holy and godly was the thought.) Wherefore he made the atoning sacrifice for those who had died, that they might be released from their sin.',
    ],
    'la': ['2 Mach 12:46', 'Sancta ergo et salubris est cogitatio pro defunctis exorare, ut a peccatis solvantur.'],
  },
  {
    'dr': [
      '1 Thessalonians 4:12-13',
      'And we will not have you ignorant, brethren, concerning them that are asleep, that you be not sorrowful, even as others who have no hope. For if we believe that Jesus died, and rose again; even so them who have slept through Jesus, will God bring with him.',
    ],
    'web': [
      '1 Thessalonians 4:13-14',
      'But we don’t want you to be ignorant, brothers, concerning those who have fallen asleep, so that you don’t grieve like the rest, who have no hope. For if we believe that Jesus died and rose again, even so God will bring with him those who have fallen asleep in Jesus.',
    ],
    'la': [
      '1 Thess 4:13-14',
      'Nolumus autem vos ignorare fratres de dormientibus, ut non contristemini sicut et ceteri, qui spem non habent. Si enim credimus quod Iesus mortuus est, et resurrexit: ita et Deus eos qui dormierunt per Iesum, adducet cum eo.',
    ],
  },
  {
    'dr': [
      'Job 19:25-27',
      'For I know that my Redeemer liveth, and in the last day I shall rise out of the earth. And I shall be clothed again with my skin, and in my flesh I will see my God. Whom I myself shall see, and my eyes shall behold, and not another: this my hope is laid up in my bosom.',
    ],
    'web': [
      'Job 19:25-27',
      'But as for me, I know that my Redeemer lives. In the end, he will stand upon the earth. After my skin is destroyed, then in my flesh shall I see God, Whom I, even I, shall see on my side. My eyes shall see, and not as a stranger.',
    ],
    'la': [
      'Iob 19:25-27',
      'Scio enim quod redemptor meus vivit, et in novissimo die de terra surrecturus sum: et rursum circumdabor pelle mea, et in carne mea videbo Deum meum: quem visurus sum ego ipse, et oculi mei conspecturi sunt, et non alius: reposita est haec spes mea in sinu meo.',
    ],
  },
  {
    'dr': [
      'Apocalypse 21:4',
      'And God shall wipe away all tears from their eyes: and death shall be no more, nor mourning, nor crying, nor sorrow shall be any more, for the former things are passed away.',
    ],
    'web': [
      'Revelation 21:4',
      'He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more. The first things have passed away.',
    ],
    'la': [
      'Apoc 21:4',
      'et absterget Deus omnem lacrimam ab oculis eorum: et mors ultra non erit, neque luctus, neque clamor, neque dolor erit ultra, quia prima abierunt.',
    ],
  },
  {
    'dr': [
      'Romans 14:8',
      'For whether we live, we live unto the Lord; or whether we die, we die unto the Lord. Therefore, whether we live, or whether we die, we are the Lord’s.',
    ],
    'web': [
      'Romans 14:8',
      'For if we live, we live to the Lord. Or if we die, we die to the Lord. If therefore we live or die, we are the Lord’s.',
    ],
    'la': [
      'Rom 14:8',
      'Sive enim vivemus, Domino vivimus: sive morimur, Domino morimur. Sive ergo vivimus, sive morimur, Domini sumus.',
    ],
  },
];
const DE_PROFUNDIS = {
  'dr': [
    'Psalm 129',
    [
      'Out of the depths I have cried to thee, O Lord:',
      'Lord, hear my voice. Let thy ears be attentive to the voice of my supplication.',
      'If thou, O Lord, wilt mark iniquities: Lord, who shall stand it.',
      'For with thee there is merciful forgiveness: and by reason of thy law, I have waited for thee, O Lord. My soul hath relied on his word:',
      'My soul hath hoped in the Lord.',
      'From the morning watch even until night, let Israel hope in the Lord.',
      'Because with the Lord there is mercy: and with him plentiful redemption.',
      'And he shall redeem Israel from all his iniquities.',
    ],
  ],
  'web': [
    'Psalm 130',
    [
      'Out of the depths I have cried to you, Yahweh.',
      'Lord, hear my voice. Let your ears be attentive to the voice of my petitions.',
      'If you, Yah, kept a record of sins, Lord, who could stand?',
      'But there is forgiveness with you, therefore you are feared.',
      'I wait for Yahweh. My soul waits. I hope in his word.',
      'My soul longs for the Lord more than watchmen long for the morning; more than watchmen for the morning.',
      'Israel, hope in Yahweh, for with Yahweh there is loving kindness. With him is abundant redemption.',
      'He will redeem Israel from all their sins.',
    ],
  ],
  'la': [
    'Ps 129',
    [
      'De profundis clamavi ad te, Domine;',
      'Domine, exaudi vocem meam. Fiant aures tuae intendentes in vocem deprecationis meae.',
      'Si iniquitates observaveris, Domine, Domine, quis sustinebit?',
      'Quia apud te propitiatio est; et propter legem tuam sustinui te, Domine. Sustinuit anima mea in verbo eius:',
      'speravit anima mea in Domino.',
      'A custodia matutina usque ad noctem, speret Israël in Domino.',
      'Quia apud Dominum misericordia, et copiosa apud eum redemptio.',
      'Et ipse redimet Israël ex omnibus iniquitatibus eius.',
    ],
  ],
};
