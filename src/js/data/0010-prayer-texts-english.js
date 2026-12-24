/* Prayers for the dead in English, with {him}/{her} blanks for the person */
/* =====================================================================
   ✎  EDIT PRAYERS HERE
   {him} {he} {his} {servant} {name} are filled in for the person you are praying for
   (him / her / them …). Latin: {ei} {famuli} {rq}.
   ===================================================================== */
const PRAYERS = {
  signOfCross: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.',
  eternalRest: [
    'V. Eternal rest grant unto {him}, O Lord. R. And let perpetual light shine upon {him}.',
    'V. May {he} rest in peace. R. Amen.',
  ],
  // Roman Missal, Mass for a deceased man or woman ("Inclina, Domine")
  collectOne:
    'Incline Thine ear, O Lord, unto our prayers, wherein we humbly pray Thee to show Thy mercy upon the soul of Thy {servant} {name}, whom Thou hast commanded to pass out of this world; that Thou wouldst place {him} in the region of peace and light, and bid {him} be a partaker with Thy Saints. Through Christ our Lord. Amen.',
  // Roman Missal ("Absolve, quaesumus, Domine")
  collectAll:
    'Absolve, we beseech Thee, O Lord, the souls of all Thy faithful departed from every bond of sin; that, being raised up in the glory of the resurrection, they may live among Thy Saints and elect. Through Christ our Lord. Amen.',
  ourFather:
    'Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.',
  hailMary:
    'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.',
  stGertrude:
    'Eternal Father, I offer Thee the Most Precious Blood of Thy Divine Son, Jesus, in union with the Masses said throughout the world today, for all the holy souls in purgatory, for sinners everywhere, for sinners in the universal Church, those in my own home and within my family. Amen.',
  // Roman Missal, for deceased parents ("Deus, qui nos patrem et matrem")
  parent: {
    Father:
      'O God, who hast commanded us to honor our father and our mother, in Thy mercy have pity on the soul of my father, and forgive him his sins; and make me to see him again in the joy of everlasting brightness. Through Christ our Lord. Amen.',
    Mother:
      'O God, who hast commanded us to honor our father and our mother, in Thy mercy have pity on the soul of my mother, and forgive her her sins; and make me to see her again in the joy of everlasting brightness. Through Christ our Lord. Amen.',
  },
  // Roman Missal ("Fidelium, Deus, omnium Conditor")
  fidelium:
    'O God, the Creator and Redeemer of all the faithful, grant to the souls of Thy servants departed the remission of all their sins; that through our devout prayers they may obtain the pardon which they have always desired. Who livest and reignest, world without end. Amen.',
  hailHolyQueen: [
    'Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.',
    'V. Pray for us, O holy Mother of God.',
    'R. That we may be made worthy of the promises of Christ.',
  ],
  restOne: 'May {his} soul and the souls of all the faithful departed, through the mercy of God, rest in peace. Amen.',
  restAll: 'May the souls of all the faithful departed, through the mercy of God, rest in peace. Amen.',
  jmj: 'Jesus, Mary, and Joseph, we love you; save souls.',
};
