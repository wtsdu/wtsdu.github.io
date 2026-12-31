// Structured data for every Gup grading page, sourced from
// "WTSDU Syllabus - progression pathway.docx".

const ex = (name, value) => ({ name, value });

const fitness = (timeLimit, items) => ({
  type: 'fitness',
  title: 'Fitness Test',
  timeLimit,
  note: `All the exercises below need to be completed; each exercise has a minimal requirement with a time limit of ${timeLimit}.`,
  items,
});

const list = (type, title, items) => ({ type, title, items });

const knowledge = (items) => ({ type: 'knowledge', title: 'General Knowledge', items });

const qa = (q, a) => ({ q, a });

const tertiary = (groups) => ({ type: 'tertiary', title: 'Tertiary Syllabus', groups });

const grappling = (title, items) => ({ type: 'grappling', title, items });

const oneSteps = (items) => ({ type: 'steps', title: 'Union One Step Sparring', items });

const selfDefence = (items) => ({ type: 'selfDefence', title: 'Passive Self Defence', items });

const breaking = (items) => ({ type: 'breaking', title: 'Breaking Techniques (Kyok Pa)', items });

const selection = (title, text) => ({ type: 'selection', title, text });

const sparring = {
  type: 'sparring',
  title: 'Free Sparring',
  note: 'With a student of the same weight and grade, or an appropriate senior member.',
};

const belt = (name, base, stripe = null) => ({ name, base, stripe });

// ---------------------------------------------------------------------------
// Shared fitness tests
// ---------------------------------------------------------------------------
const F10 = fitness('90 seconds', [
  ex('Push ups', '20'),
  ex('Squats', '20 (below 90°)'),
  ex('Star Jumps', '20'),
  ex('Wall Sits', '15–30 secs (90°)'),
  ex('Sit Ups', '20'),
  ex('Burpees', '20'),
]);

const F9 = fitness('90 seconds', [
  ex('Push ups', '25'),
  ex('Squats', '30 (below 90°)'),
  ex('Star Jumps', '30'),
  ex('Wall Sits', '30 secs (90°)'),
  ex('Sit Ups', '30'),
  ex('Burpees', '25'),
  ex('Triceps dips', '25'),
]);

const F8 = fitness('2 minutes', [
  ex('Push ups', '30'),
  ex('Squats', '35 (below 90°)'),
  ex('Star Jumps', '35'),
  ex('Wall Sits', '30 secs (90°)'),
  ex('Sit Ups', '35'),
  ex('Burpees', '25'),
  ex('Triceps dips', '30'),
]);

const F7 = fitness('2 and a half minutes', [
  ex('Push ups', '30'),
  ex('Squats', '40 (below 90°)'),
  ex('Star Jumps', '35'),
  ex('Middle punches', '30 (half/rabbit punches do not count)'),
  ex('High punches', '30'),
  ex('Wall Sits', '30 secs (90°)'),
  ex('Sit Ups', '40'),
  ex('Burpees', '25'),
  ex('Triceps dips', '30'),
]);

const F6 = fitness('3 minutes', [
  ex('Push ups', '30'),
  ex('Squats', '35 (below 90°)'),
  ex('Star Jumps', '35'),
  ex('Wall Sits', '30 secs (90°)'),
  ex('Sit Ups', '35'),
  ex('Burpees', '25'),
  ex('Triceps dips', '30'),
]);

const F5 = fitness('3 minutes', [
  ex('Push ups', '30'),
  ex('Squats', '35 (below 90°)'),
  ex('Star Jumps', '35'),
  ex('Wall Sits', '30 secs (90°)'),
  ex('Sit Ups', '35'),
  ex('Burpees', '30'),
  ex('Triceps dips', '30'),
]);

const F4 = fitness('3 minutes', [
  ex('Push ups', '30'),
  ex('Squats', '35 (below 90°)'),
  ex('Star Jumps', '35'),
  ex('Wall Sits', '30 secs (90°)'),
  ex('Sit Ups', '35'),
  ex('Burpees', '25'),
  ex('Triceps dips', '30'),
]);

// ---------------------------------------------------------------------------
// Shared movement, technique and syllabus blocks
// ---------------------------------------------------------------------------
const M10 = list('movement', 'Demonstration of Movement', [
  'Low block in front stance',
  'High block in front stance',
  'Middle punch in front stance',
  'High punch in front stance',
]);

const T10 = list('technique', 'Demonstration of Technique', [
  'Front leg raises',
  'Front snap kick',
  'Jumping front snap kick (age and ability dependent)',
]);

const M9 = list('movement', 'Demonstration of Movement', [
  'Low block in front stance',
  'High block in front stance',
  'Inside to outside middle block in back stance',
  'Side punch in side stance',
  'Middle punch in front stance',
  'High punch in front stance',
]);

const T9 = list('technique', 'Demonstration of Technique', [
  'Side leg raises',
  'Side snap kick',
]);

const M8 = list('movement', 'Demonstration of Movement & Technique', [
  'Low block in front stance',
  'High block in front stance',
  'Inside to outside middle block in back stance',
  'Side punch in side stance',
  'Middle punch in front stance',
  'High punch in front stance',
  'Front leg raises',
  'Front snap kick',
  'Low knife hand block',
  'Middle knife hand block',
  'Side stretch kick',
  'Side snap kick',
]);

const M16 = [
  'Low block in front stance',
  'High block in front stance',
  'Inside to outside middle block in back stance',
  'Two fist middle block in front stance',
  'Outside to inside middle block in front stance',
  'Spear hand attack in front stance',
  'Side punch in side stance',
  'Middle punch in front stance',
  'High punch in front stance',
  'Middle punch in horse stance',
  'Front leg raises',
  'Low knife hand block',
  'Middle knife hand block',
  'Side stretch kick',
  'Side snap kick',
  'Roundhouse kick',
];

const M20 = [
  ...M16,
  'Spinning back kick',
  'Jump side kick',
  'Reverse punch',
  'Two hand cross middle and high block',
];

const M7 = list('movement', 'Demonstration of Movement', M16);
const M5 = list('movement', 'Demonstration of Movement', M16);
const M4 = list('movement', 'Demonstration of Movement', M16);
const M32 = list('movement', 'Demonstration of Movement', M20);
const M21 = list('movement', 'Demonstration of Movement', M20);

const SP = sparring;

const B10 = breaking([
  'Knife hand (Soo Do) chop or hammer fist (Kwon Do) through a board.',
]);

const B9 = breaking([
  'Ahp Podo Cha Gi (front snap kick).',
  'Soo Do chop.',
]);

const B8 = breaking(['Side snap kick from side stance.']);
const B7 = breaking(['Roundhouse kick (Dull Ryo Cha Gi).']);
const B6 = breaking(['Inside to outside / outside to inside chop kick.']);
const B2 = breaking([
  'Soo Do chop (knife hand) through a house brick, tile or breaking board.',
]);

// Tertiary blocks
const TER10 = tertiary([
  { title: 'Breakfalls', items: ['Back breakfall'] },
  { title: 'Rolls', items: ['Forward roll'] },
  { title: 'Pad Drills', items: ['1. Jab from fighting guard', '2. Jab, cross from fighting guard', '3. Knee kick and clinch'] },
  {
    title: 'Break Away Techniques',
    items: [
      'Single hand break away (Spear)',
      'Two handed break away',
      'Dead weight drop (floppy)',
      'Shoulder slip (arms up break away)',
    ],
  },
]);

const TER9 = tertiary([
  { title: 'Breakfalls', items: ['Front breakfall', 'Back breakfall', 'Side breakfall'] },
  { title: 'Rolls', items: ['Forward roll', 'Backward roll'] },
  {
    title: 'Pad Drills',
    items: [
      '1. Jab from fighting guard',
      '2. Jab, cross from fighting guard',
      '3. Knee kick and clinch',
      '4. Jab, cross, hook',
    ],
  },
  {
    title: 'Break Away Techniques',
    items: [
      'Single hand break away (Spear)',
      'Two handed break away',
      'Dead weight drop (floppy)',
      'Drop, hold and shout (Fire)',
    ],
  },
]);

const TER8 = tertiary([
  { title: 'Breakfalls', items: ['Front breakfall', 'Back breakfall', 'Side breakfall'] },
  { title: 'Rolls', items: ['Forward roll', 'Backward roll'] },
  {
    title: 'Pad Drills',
    items: [
      '1. Jab from fighting guard',
      '2. Jab, cross from fighting guard',
      '3. Knee kick and clinch',
      '4. Jab, cross, hook',
      '5. Jab, cross, hook, uppercut',
    ],
  },
  {
    title: 'Break Away Techniques',
    items: [
      'Single hand break away (Spear)',
      'Two handed break away',
      'Dead weight drop (floppy)',
      'Drop, hold and shout (Fire)',
    ],
  },
]);

const TER7 = tertiary([
  { title: 'Breakfalls', items: ['Front breakfall', 'Back breakfall', 'Side breakfall'] },
  { title: 'Rolls', items: ['Forward roll', 'Backward roll'] },
  {
    title: 'Pad Drills',
    items: [
      '1. Jab from fighting guard',
      '2. Jab, cross from fighting guard',
      '3. Knee kick and clinch',
      '4. Jab, cross, hook',
      '5. Jab, cross, hook, uppercut',
      '6. Overhand straight punch (#5)',
    ],
  },
  {
    title: 'Break Away Techniques',
    items: [
      'Single hand break away (Spear)',
      'Two handed break away',
      'Dead weight drop (floppy)',
      'Drop, hold and shout (Fire)',
    ],
  },
]);

// Passive self defence building blocks
const PSD_GRAB = 'Cross hand wrist grab';
const PSD_HEAD = 'Head lock';
const PSD_DOUBLE = 'Double wrist grab';
const PSD_FOREARM = 'Forearm neck choke';
const PSD_FRONT = 'Front neck choke';

const psdItem = (title, text) => ({ title, text });

const PSD = {
  [PSD_GRAB]: psdItem(
    PSD_GRAB,
    "Defender holds the attacker's right hand, executes an inside-to-outside cutting motion pointing the right forefinger towards the attacker, then pushes forward and down suddenly to hyperextend the wrist."
  ),
  [PSD_HEAD]: psdItem(
    PSD_HEAD,
    "Defender brings the left arm up to grab the attacker's hair/eyes, pulls back and strikes to the attacker's groin with the right hand."
  ),
  [PSD_DOUBLE]: psdItem(
    PSD_DOUBLE,
    'Defender pushes the right hand upward, grabs the left wrist and pulls the left hand downward, simultaneously applying an anticlockwise turn and securing the left arm under the armpit while levering the left wrist.'
  ),
  [PSD_FOREARM]: psdItem(
    PSD_FOREARM,
    "Defender tucks the chin and drops the body, simultaneously executing a left elbow attack, holding the right fist and lifting the attacker's right elbow over the head, then twisting/trapping the attacker's arm behind them."
  ),
  [PSD_FRONT]: psdItem(
    PSD_FRONT,
    'Defender executes an open palm wedge block while stepping the right leg backwards, strikes the chin with the right palm, executes a right hip throw and finishes with a right punch to the face.'
  ),
};

const sd = (...titles) => selfDefence(titles.map((t) => PSD[t]));

// Reusable knowledge answers
const BELT_WHITE =
  'The White Belt is symbolic of purity, novice and hidden potential; it represents the Tang Soo Do student as a seed freshly planted in the ground. It represents WINTER.';
const BELT_YELLOW =
  'The Yellow Belt represents the initial stage of learning, symbolising the first light of the sun drawing the knowledge and the growth of the student’s understanding.';
const BELT_ORANGE =
  'The Orange Belt represents the initial growth of the seed. It represents WINTER into SPRING.';
const BELT_GREEN =
  'Green is the colour of life and vigour. It is symbolic of the flourishing plant and represents the level of rapid development of a Tang Soo Do student. It represents SPRING.';
const BELT_RED =
  'Red is the colour of energy and vitality. It represents the flowering of a strong plant and a Tang Soo Do student’s improvement, active participation and advancement. It represents SUMMER.';
const BELT_BLUE =
  'Green/Blue is the colour of life and vigour. It is symbolic of the flourishing plant and represents the level of rapid development of a Tang Soo Do student. It represents SPRING.';

const STRETCHING = [
  'Low block – Ha Dan Mahk Kee',
  'High block – Sang Dan Mahk Kee',
];

const STANCES = [
  'Ready stance – Joon Bee Ja Seh',
  'Front stance – Joon Gul Ja Seh',
  'Back stance – Hu Gul Ja Seh',
  'Horse stance – Kee Mah Ja Seh',
  'Side stance – Sa Ko Rip Ja Seh',
];

const FIVE_PRINCIPLES = [
  'Be loyal to your country',
  'Obey your parents and elders',
  'Respect your instructor, seniors and juniors',
  'Self-control',
  'Never misuse your art',
];

const MAIN_AIMS = [
  'To foster goodwill and friendship among members inside and outside the club',
  'To supervise and maintain the rules and regulations of WTSDU',
  'To organise proper guidance on training programmes',
  'To assist in the development of professional clubs within Wales and the United Kingdom',
  'To assist in the development of all club members regardless of neurodiversity or disability',
];

const VIRTUES = ['In – humanity', 'Ui – righteousness', 'Yie – etiquette', 'Ji – wisdom', 'Shin – trust'];

const SEVEN_VALUES = [
  'Integrity',
  'Concentration',
  'Perseverance',
  'Respect',
  'Obedience',
  'Self-control',
  'Humility',
  'Indomitable spirit',
];

const MOO_DO_VALUES = [
  'History (Yeok Sa)',
  'Tradition (Jon Tong)',
  'Philosophy (Chul Hak)',
  'Discipline and respect (Neh Khang Weh Yu)',
  'Technique (Ki Sool)',
];

const EIGHT_CONCEPTS = [
  'Courage',
  'Concentration',
  'Endurance',
  'Honesty',
  'Humility',
  'Control of power',
  'Tension relaxation',
  'Speed control',
];

const SAFETY_ANSWER = [
  'Follow a suitable risk assessment and make sure the training space and equipment are safe.',
  'Provide appropriate supervision, safe warm-up and progression, and protective equipment for sparring.',
  'Match partners and activities appropriately; make reasonable adjustments so students with different abilities and needs can train safely.',
  '(Drawn from the risk-assessment and safety guidance in the 1st Dan syllabus; no fixed answer is given alongside this question in the Gup section.)',
];

const BELT_RED_BLUE = [
  BELT_BLUE,
  BELT_RED,
];

const MUK_NYUM =
  'Muk Nyum helps to focus the mind and prepare you for what is to come. It can also relax the mind and body after a hard training session.';

const BREATHING_32 = [
  {
    title: 'Il Bon — “Push Up the Heavens”',
    text: 'Stand with feet shoulder-width apart, relax the hands at shoulder height, held out in front of the body. The left hand holds the right. Breathe in while lifting the hands above the head, palms facing towards the ceiling. Hold the breath, drop the air down into the abdomen, hold for the count, then exhale through the mouth while straightening the body. Arms move in a big circle: breathe in, then breathe out. Repeat, changing hands.',
  },
  {
    title: 'Ee Bon — “Draw the Bow to Shoot the Vulture / The Archer”',
    text: 'Feet together, arms at shoulder height, fists touching in front of the chest. Look left, push the left arm outward away from the body with the palm facing away, while simultaneously pulling the right (fist) arm back at shoulder height and breathing in through the nose, as if pulling a bow. Hold the breath, slowly bring both hands back to the middle with fists together, hold for the count, then exhale through the mouth. Hands move in a small circle: as you breathe in, the hands come up in a scooping motion, then breathe out pushing the hands down. Repeat, changing sides.',
  },
];

// One step sparring sets
const OS10 = [
  'From sitting position: the attacker steps forward with the right foot, kneeling on the left knee and punching with the right hand. The defender immediately moves the left foot forward, kneeling on the right knee, and simultaneously applies a left inside-to-outside knife hand block and executes a right punch to the face.',
  'Attacker punches with left or right hand: defender steps back with the left foot, applies an inside-to-outside right knife hand block, immediately grabs the attacking fist, twists clockwise and executes a right side snap kick.',
  'Attacker punches with left or right hand: defender shifts the right foot 45° N.E., punches with the right arm followed by the left arm, pulls the left arm to the right waist and executes a right punch to the face with a left knife hand blocking the attacker’s right arm.',
  'While in normal sitting position: attacker punches with the right hand; the defender immediately rolls to the left and executes a side snap kick to the face or chest.',
];

const OS9 = [
  'While in normal sitting position: attacker punches with the right hand; the defender immediately rolls to the left and executes a side snap kick to the face or chest.',
  'Attacker punches with left or right hand: defender steps the right foot forward into back stance, outside-to-inside right arm and left knife hand block, immediately grabs the attacking arm with the left hand, pulls the right foot to the left foot and executes a right back fist strike to the attacker’s right temple.',
  'Attacker punches with left or right hand: defender steps back with the right leg into back stance, outside-to-inside crescent block kick with the right foot to the attacking arm, then immediately executes a side snap kick with the right foot.',
  'Attacker punches with left or right hand: defender steps the right foot forward into back stance, outside-to-inside right arm and left knife hand block, immediately grabs the attacking arm with the left hand, steps the right foot forward into horse stance, executes a right elbow attack to the solar plexus, followed by a right back fist to the face and then the groin.',
];

const OS8 = [
  'Attacker punches with left or right hand: defender steps the right foot forward into back stance, outside-to-inside right arm and left knife hand block, immediately grabs the attacking arm with the left hand, steps the right foot forward into horse stance, executes a right elbow attack to the solar plexus, followed by a right back fist to the face and then the groin.',
  'Attacker executes a right leg front kick: defender from ready stance sidesteps to the left into back stance, right arm reverse knife hand upward blocking motion to the attacking leg, then executes a left arm knife hand attack to the face area followed by a takedown.',
  'Attacker punches with left or right hand: defender from ready position sidesteps right or left and executes a side snap kick with the other leg to the attacker’s side.',
  'Attacker punches with left or right hand: defender steps the left foot forward outside-to-inside left arm block, rolls the left arm over the attacking arm, shifts the right foot clockwise and executes a right elbow attack to the back of the attacker’s head or lower back.',
];

const OS7 = [
  'Attacker punches with left or right hand: defender steps the left foot forward outside-to-inside left arm block, rolls the left arm over the attacking arm, shifts the right foot clockwise and executes a right elbow attack to the back of the attacker’s head or lower back.',
  'From sitting position: the attacker steps forward with the right foot, kneels on the left knee and comes down with a knife in the right hand. The defender immediately moves the left foot forward, kneels on the right knee and executes a high double knife hand cross block slightly to the right side of the defender. Immediately slide/stretch the right arm forward, grab the attacker’s hair or back of the head and pull downwards, forcing the attacker’s head to smash into the ground.',
  'Attacker punches with left or right hand: defender steps the left foot forward into back stance, inside-to-outside left knife hand block, executes a right knife hand attack to the attacker’s left neck in right front stance, shifts both hands to hold the back of the head, pulls forward and down and executes a knee attack.',
  'Attacker executes a right leg front kick: defender from ready stance sidesteps to the left into back stance with a simultaneous right arm low block, then executes a left arm high-section punch to the face and a right arm middle punch to the rib area.',
  'Attacker punches with left or right hand: defender steps the left foot forward into back stance, inside-to-outside left knife hand middle block, right knife hand attack to the attacker’s left neck, grabs the attacker’s left shoulder pushing with the right arm while pulling with the left arm, brings the right foot forward and sweeps the attacker’s right foot, locks the attacker’s right elbow over the left knee and pushes the right knee onto the attacker’s right hip to prevent them kicking, then punches to the face with the right fist.',
];

const OS6 = [
  'Attacker punches with left or right hand: defender steps the left foot forward into back stance, inside-to-outside left knife hand middle block, right knife hand attack to the attacker’s left neck, grabs the attacker’s left shoulder pushing with the right arm while pulling with the left arm, brings the right foot forward and sweeps the attacker’s right foot, locks the right elbow over the left knee and pushes the right knee onto the attacker’s right hip, then punches to the face with the right fist.',
  'Attacker punches with left or right hand: defender moves the right or left foot back into back stance, jumps forward and executes an inside-to-outside chop kick.',
  'Attacker punches with left or right hand: defender steps one step backward onto right back stance, outside-to-inside crescent block kick with the right foot, turns 360° and executes a middle or high left back kick. This technique can also be performed as a jumping kick.',
  'Attacker executes a right leg front kick: defender from right leg back stance applies an outside-to-inside right foot blocking kick to the ankle of the attacker and immediately executes a right leg side kick to the attacker’s left knee.',
  'Attacker executes a right leg front kick: defender from ready stance sidesteps to the left with a right arm low block and the body leaning left, then executes a right leg inside-to-outside chop kick.',
];

const OS5 = [
  'Attacker executes a right leg front kick: defender from ready stance sidesteps to the left with a right arm low block and the body leaning to the left, then executes a right leg inside-to-outside chop kick.',
  'From sitting position: the attacker steps forward with the right foot, kneels on the left knee and punches with the right hand. The defender steps forward with the left foot, kneels on the right knee and simultaneously executes an inside-to-outside left knife hand block. The defender then grabs the attacker’s arm with the blocking hand and pulls it towards the left with a downward motion, simultaneously grabbing the right trouser leg and pulling it towards the right, forcing the attacker to fall backwards, followed by a left back fist strike.',
  'Attacker punches with left or right hand: defender steps one step back into right back stance, left foot inside-to-outside block kick and immediately executes a right foot roundhouse kick to the left side of the attacker’s head.',
  'Attacker executes a right leg front kick: defender from ready stance sidesteps to the left, finishes in back stance with the right arm upwards blocking the attacker’s leg and simultaneously executes a left arm downward elbow to the attacker’s right knee.',
  'Attacker punches with left or right hand: defender steps the right foot forward into back stance, inside-to-outside ridge hand block on a downward motion, executes a right palm attack to the face and punches with the left arm to the rib area, then left arm inside-to-outside block to the attacking arm while simultaneously executing a right ridge hand attack to the left temple.',
];

const OS4 = [
  'Attacker executes a right leg front kick: defender from ready stance sidesteps to the left, finishes in back stance with the right arm upwards blocking the attacker’s leg and simultaneously executes a left arm downward elbow to the attacker’s right knee.',
  'Attacker punches with left or right hand: defender steps the right foot forward into back stance, inside-to-outside ridge hand block on a downward motion, executes a right palm attack to the face and punches with the left arm to the rib area, then left arm inside-to-outside block to the attacking arm while simultaneously executing a right ridge hand attack to the left temple.',
  'From sitting position: the attacker steps forward with the right foot, kneels on the left knee and punches with the right hand. The defender immediately moves the foot forward kneeling on an outside knife hand block with the right hand, grabs the offending arm and applies pressure to the attacker’s elbow with the left hand, forcing the attacker to fall forward onto the ground, followed by a strike to the back of the attacker’s head.',
  'Attacker punches with left or right hand: defender steps the right foot forward into back stance with a right knife hand inside-to-outside block, left and right hand palm heel block and grabs the attacking wrist, shifts the body under the arm and moves to the back of the attacker, locks the attacker’s arm, kicks the back of the attacker’s left knee with the left foot and executes a right chop kick to the back of the attacker’s head, then punches the back of the head.',
  'From sitting position: the attacker steps forward with the right foot, kneels on the left knee and executes a right-hand punch. The defender immediately drops the body to the left, supporting it with both hands, applies a right foot kick to the chest, then rolls the body anticlockwise while at the same time pushing the attacker with the striking leg, forcing the attacker to fall back, followed by a left heel kick.',
  'Attacker punches with left or right hand: defender steps the left foot back into back stance, jumps and executes a roundhouse kick to the attacker’s left side of the head.',
];

const OS3 = [
  'Attacker punches with left or right hand: defender steps the right foot back into back stance, right foot outside-to-inside crescent block kick to the attacker’s arm, then turns 360° and executes a jumping outside-to-inside right chop kick.',
  'Attacker punches with left or right hand: defender steps the right foot back into back stance, inside-to-outside left knife hand middle block, moves the right foot back to left front stance and simultaneously executes a right ridge hand attack to the groin area, then a right ridge hand to the left temple of the attacker.',
  'Attacker executes a right leg front kick: defender from ready stance applies a double X block, simultaneously spins the attacker’s leg anticlockwise and executes a right high punch to the attacker’s side or back of the head.',
  'From sitting position: the attacker steps forward with the right foot, kneels on the left knee and punches with the right hand. The defender immediately drops the body to the left, supporting it with both hands, applies a right foot kick to the chest, then rolls anticlockwise while simultaneously striking the chest area of the attacker with the left leg, forcing the attacker to fall backwards, followed by a right kick.',
  'Attacker punches with left or right hand: defender steps the right foot back into back stance, inside-to-outside left knife hand middle block, looks to the left, turns 270° and executes a left elbow attack to the solar plexus in horse stance, then a left back fist to the face area, leans forward grabbing the attacker’s right leg and lifts upwards, forcing the attacker to fall backwards, and executes a left kick to the groin area.',
];

const SB_ONE_THREE = [
  {
    title: 'Soo Bahk Do One Step Sparring — Technique 1',
    text: 'Attacker steps forward and punches. Step back with the right leg, right arm over left across the front of the body. Open out both arms simultaneously into Yang Soo Sang Dan Mahk Kee (double arm high block / Sip Soo), blocking the attacker’s punch with the left arm. Step back with the left leg, left arm over right across the front of the body. Open out both arms simultaneously into double arm high block (Yang Soo Sang Dan Mahk Kee), blocking the attacker’s second punch with the right arm. Step back with the right leg, arms open out to the sides — Chil Sung 4 (wings of the crane) — then straight back to block the third punch with an open-handed parry/push with the right hand, open left arm coming across the body underneath at the same time. Step forward with the right leg, open out with a yoke attack, left arm in front, strike to the face. Bring the left leg through and execute Peet Chi Gi (reverse roundhouse kick) to the face of the attacker. Land back in back stance, left leg forward, right hand in ready position (lock and load), left arm middle block; stay in the same stance and reverse high/middle punch to the attacker.',
  },
  {
    title: 'Soo Bahk Do One Step Sparring — Technique 2',
    text: 'Attacker steps forward and punches with the right hand. From a seated position, the defender leans to the left side, places the left hand on the floor and simultaneously executes a right arm knife hand block to the attacking arm and grabs it. Moving the bodyweight up onto the left knee, execute a roundhouse kick to the chest, then pull the attacker’s arm down towards you and roundhouse kick to the face with the same leg. Let go of the attacker’s hand, sweep the attacker’s right leg and, as they fall, roundhouse kick to the face. Stand up into a fighting stance.',
  },
];

const oneStepsSB = () => ({
  type: 'steps',
  title: 'Soo Bahk Do One and Three Step Sparring',
  items: SB_ONE_THREE,
});

const orderOfGrading = [
  'When called up answer “Yes Sir” or “Na Kwan Jang Nim”. Line up with the most senior to the right side.',
  'Bow to the top table.',
  'Bow to the prefect.',
  'Fitness test.',
  'Demonstration of movement.',
  'Demonstration of techniques.',
  'Hyungs.',
  'Prearranged sparring.',
  'Tertiary syllabus.',
  'Free sparring.',
  'General knowledge.',
  'Breaking.',
  'Bow to the prefect.',
  'Bow to the top table.',
];

// ---------------------------------------------------------------------------
// Grade definitions
// ---------------------------------------------------------------------------
export const grades = {
  '10to9': {
    id: '10to9',
    fromGup: 10,
    toGup: 9,
    sessions: 21,
    beltFrom: belt('White Belt', '#f8fafc'),
    beltTo: belt('White Belt — Yellow Stripe', '#f8fafc', '#facc15'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '3 Stages',
        summary: 'Split the grading into three progressive assessments.',
        stages: [
          {
            label: 'Stage 1',
            subtitle: 'of 3',
            sections: [
              F10,
              M10,
              T10,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Il Bon / Dan Bon One',
                'Dan Bon Hyung Ee Bon / Dan Bon Two',
              ]),
              oneSteps(OS10),
              TER10,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Defensive Stance & Verbal Resolution',
                  text: 'The practitioner must demonstrate a correct defensive stance with verbal resolution. Examples include: “Get back!”, “Go away!”, “Please calm down”, “I agree”, “I don’t want to fight”.',
                },
                {
                  title: 'Defensive Stance Footwork & Movement Toward Situation Exit',
                  text: 'The practitioner must demonstrate correct footwork moving forward, backward and sidewards, then keep a safe distance from an aggressor using the demonstrated footwork and further verbal resolution to reach a safe location.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt?', BELT_WHITE),
                qa('What is the name of the martial art we study?', 'Tang Soo Do.'),
                qa('Count from one to five in Korean.', 'Ha-Na, Tul, Set, Net, Da-sot.'),
                qa('What are low block and high block in Korean?', STRETCHING),
                qa('What are middle punch and high punch in Korean?', [
                  'Middle punch – Chung Dan Kong Kyuk',
                  'High punch – Sang Dan Kong Kyuk',
                ]),
                qa('How many movements are in Dan Bon Hyung One and Two?', [
                  'Dan Bon Hyung Two – 10 movements',
                  'Dan Bon Hyung One – to be confirmed by the instructor (not specified in the full syllabus)',
                ]),
              ]),
              B10,
            ],
          },
          {
            label: 'Stage 2',
            subtitle: 'of 3',
            sections: [
              F10,
              M10,
              T10,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Ee Bon / Dan Bon Two (revision)',
                'Gi Cho Hyung Il Bu / Basic Form One',
                'Gi Cho Hyung Ee Bu / Basic Form Two',
              ]),
              oneSteps(OS10),
              TER10,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Defensive Stance & Verbal Resolution',
                  text: 'The practitioner must demonstrate a correct defensive stance with verbal resolution. Examples include: “Get back!”, “Go away!”, “Please calm down”, “I agree”, “I don’t want to fight”.',
                },
                {
                  title: 'Defensive Stance Footwork & Movement Toward Situation Exit',
                  text: 'The practitioner must demonstrate correct footwork moving forward, backward and sidewards, then keep a safe distance from an aggressor using the demonstrated footwork and further verbal resolution to reach a safe location.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt?', BELT_WHITE),
                qa('What is the name of our style?', 'Moo Duk Kwan.'),
                qa('Who was the original Grandmaster in our UK lineage?', 'Grandmaster Kang Uk Lee (UK lineage). The original founder of Tang Soo Do was Grandmaster Hwang Kee.'),
                qa('Count from five to ten in Korean.', 'Da-sot, Yo-sot, Il-Gop, Yo-dol, A-hop, Yol.'),
                qa('What are back, front, side and ready stances in Korean?', [
                  'Back stance – Hu Gul Ja Seh',
                  'Front stance – Joon Gul Ja Seh',
                  'Side stance – Sa Ko Rip Ja Seh',
                  'Ready stance – Joon Bee Ja Seh',
                ]),
                qa('How many movements are in Dan Bon Hyung Two, Basic Form One and Basic Form Two?', [
                  'Dan Bon Hyung Two – 10 movements',
                  'Basic Form One – 20 movements',
                  'Basic Form Two – 20 movements',
                ]),
              ]),
              B10,
            ],
          },
          {
            label: 'Stage 3',
            subtitle: 'of 3',
            sections: [
              F10,
              M10,
              T10,
              list('hyungs', 'Hyungs (Forms)', [
                'Gi Cho Hyung Ee Bu / Basic Form Two (revision)',
                'Sae Kyu Hyung Cho Dan / Sae Kyu One',
                'Sae Kyu Hyung Ee Dan / Sae Kyu Two',
              ]),
              oneSteps(OS10),
              TER10,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Defensive Stance & Verbal Resolution',
                  text: 'The practitioner must demonstrate a correct defensive stance with verbal resolution. Examples include: “Get back!”, “Go away!”, “Please calm down”, “I agree”, “I don’t want to fight”.',
                },
                {
                  title: 'Defensive Stance Footwork & Movement Toward Situation Exit',
                  text: 'The practitioner must demonstrate correct footwork moving forward, backward and sidewards, then keep a safe distance from an aggressor using the demonstrated footwork and further verbal resolution to reach a safe location.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt?', BELT_WHITE),
                qa('What is your instructor’s name?', 'Give the name of your own WTSDU instructor. This answer will vary between clubs and countries.'),
                qa('Count from one to ten in Korean.', 'Ha-Na, Tul, Set, Net, Da-sot, Yo-sot, Il-Gop, Yo-dol, A-hop, Yol.'),
                qa('How many movements are in the hyungs being assessed?', 'The original grading syllabus does not state the movement counts for Sae Kyu Hyung One and Two. Instructor confirmation is required.'),
                qa('What are roundhouse kick, side snap kick, side punch and high punch in Korean?', [
                  'Roundhouse kick – Dull Ryo Cha Gi',
                  'Side snap kick – Yup Podo Cha Gi',
                  'Side punch – Hang Jin Kong Kyuk',
                  'High punch – Sang Dan Kong Kyuk',
                ]),
              ]),
              B10,
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Option B',
        title: '2 Halves',
        summary: 'Complete the same requirements in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F10,
              M10,
              T10,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Il Bon / Dan Bon One',
                'Dan Bon Hyung Ee Bon / Dan Bon Two',
                'Gi Cho Hyung Il Bu / Basic Form One',
              ]),
              oneSteps(OS10),
              TER10,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Defensive Stance & Verbal Resolution',
                  text: 'The practitioner must demonstrate a correct defensive stance with verbal resolution. Examples include: “Get back!”, “Go away!”, “Please calm down”, “I agree”, “I don’t want to fight”.',
                },
                {
                  title: 'Defensive Stance Footwork & Movement Toward Situation Exit',
                  text: 'The practitioner must demonstrate correct footwork moving forward, backward and sidewards, then keep a safe distance from an aggressor using the demonstrated footwork and further verbal resolution to reach a safe location.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt?', BELT_WHITE),
                qa('What is the name of the martial art and style we study?', ['Martial art – Tang Soo Do', 'Style – Moo Duk Kwan']),
                qa('Count from one to ten in Korean.', 'Ha-Na, Tul, Set, Net, Da-sot, Yo-sot, Il-Gop, Yo-dol, A-hop, Yol.'),
                qa('What are front, back, horse and ready stances in Korean?', [
                  'Front stance – Joon Gul Ja Seh',
                  'Back stance – Hu Gul Ja Seh',
                  'Horse stance – Kee Mah Ja Seh',
                  'Ready stance – Joon Bee Ja Seh',
                ]),
                qa('How many movements are in Dan Bon Two, Basic Form One and Basic Form Two?', [
                  'Dan Bon Hyung Two – 10 movements',
                  'Basic Form One – 20 movements',
                  'Basic Form Two – 20 movements',
                ]),
              ]),
              B10,
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F10,
              M10,
              T10,
              list('hyungs', 'Hyungs (Forms)', [
                'Gi Cho Hyung Ee Bu / Basic Form Two',
                'Sae Kyu Hyung Cho Dan / Sae Kyu One',
                'Sae Kyu Hyung Ee Dan / Sae Kyu Two',
              ]),
              oneSteps(OS10),
              TER10,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Defensive Stance & Verbal Resolution',
                  text: 'The practitioner must demonstrate a correct defensive stance with verbal resolution. Examples include: “Get back!”, “Go away!”, “Please calm down”, “I agree”, “I don’t want to fight”.',
                },
                {
                  title: 'Defensive Stance Footwork & Movement Toward Situation Exit',
                  text: 'The practitioner must demonstrate correct footwork moving forward, backward and sidewards, then keep a safe distance from an aggressor using the demonstrated footwork and further verbal resolution to reach a safe location.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt?', BELT_WHITE),
                qa('What is your instructor’s name?', 'Give the name of your own WTSDU instructor. This answer will vary between clubs and countries.'),
                qa('Count from one to ten in Korean.', 'Ha-Na, Tul, Set, Net, Da-sot, Yo-sot, Il-Gop, Yo-dol, A-hop, Yol.'),
                qa('How many movements are in the forms being assessed?', 'The original grading syllabus does not state the movement counts for Sae Kyu Hyung One and Two. Instructor confirmation is required.'),
                qa('What are roundhouse kick and side snap kick in Korean?', [
                  'Roundhouse kick – Dull Ryo Cha Gi',
                  'Side snap kick – Yup Podo Cha Gi',
                ]),
              ]),
              B10,
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '9to8': {
    id: '9to8',
    fromGup: 9,
    toGup: 8,
    sessions: 21,
    beltFrom: belt('White Belt — Yellow Stripe', '#f8fafc', '#facc15'),
    beltTo: belt('Yellow Belt', '#fde047'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '3 Stages',
        summary: 'Split the grading into three progressive assessments.',
        stages: [
          {
            label: 'Stage 1',
            subtitle: 'of 3',
            sections: [
              F9,
              M9,
              T9,
              list('hyungs', 'Hyungs (Forms)', [
                'Gi Cho Hyung Ee Bu / Basic Form Two',
                'Dan Bon Hyung Ee Bon / Dan Bon Two',
              ]),
              oneSteps(OS9),
              TER9,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Parry and Push Defence Against a Grab or Throttle Attempt',
                  text: 'From a defensive stance, demonstrate an effective parry and push defence against an aggressor attempting to grab or throttle. Proper footwork stepping back during the parry and the use of bodyweight during the push is expected, along with further verbal resolution.',
                },
                {
                  title: 'Two-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with two hands, demonstrate defending against a two-handed grab/throttle. Drop in base and push up and out with both arms, making use of the strength of the lower body. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt and yellow belt?', [BELT_WHITE, BELT_YELLOW]),
                qa('What is your Union number?', 'This is found in the front of your black membership book.'),
                qa('How many low blocks are in Basic Forms One, Two and Three?', [
                  'Basic Form One – 8 low blocks',
                  'Basic Form Two – 8 low blocks',
                  'Basic Form Three – 2 low blocks',
                ]),
                qa('What is middle block in Korean?', 'Chung Dan Mahk Kee.'),
              ]),
              B9,
            ],
          },
          {
            label: 'Stage 2',
            subtitle: 'of 3',
            sections: [
              F9,
              M9,
              T9,
              list('hyungs', 'Hyungs (Forms)', [
                'Sae Kye Hyung Ee Dan / World Form Two',
                'Sae Kye Hyung Sam Dan / World Form Three',
              ]),
              oneSteps(OS9),
              TER9,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Parry and Push Defence Against a Grab or Throttle Attempt',
                  text: 'From a defensive stance, demonstrate an effective parry and push defence against an aggressor attempting to grab or throttle. Proper footwork stepping back during the parry and the use of bodyweight during the push is expected, along with further verbal resolution.',
                },
                {
                  title: 'Two-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with two hands, demonstrate defending against a two-handed grab/throttle. Drop in base and push up and out with both arms, making use of the strength of the lower body. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt and yellow belt?', [BELT_WHITE, BELT_YELLOW]),
                qa('What is side punch in horse stance in Korean?', 'Hang Jin Kong Kyuk.'),
                qa('What is the ancient name of the martial art you are studying?', 'Soo Bhak Do.'),
                qa('What is the name of the style?', 'Moo Duk Kwan.'),
              ]),
              B9,
            ],
          },
          {
            label: 'Stage 3',
            subtitle: 'of 3',
            sections: [
              F9,
              M9,
              T9,
              list('hyungs', 'Hyungs (Forms)', [
                'Gi Cho Hyung Sam Bu / Basic Form Three',
                'Dan Bon Hyung Sam Bon / Dan Bon Three',
              ]),
              oneSteps(OS9),
              TER9,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Parry and Push Defence Against a Grab or Throttle Attempt',
                  text: 'From a defensive stance, demonstrate an effective parry and push defence against an aggressor attempting to grab or throttle. Proper footwork stepping back during the parry and the use of bodyweight during the push is expected, along with further verbal resolution.',
                },
                {
                  title: 'Two-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with two hands, demonstrate defending against a two-handed grab/throttle. Drop in base and push up and out with both arms, making use of the strength of the lower body. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt and yellow belt?', [BELT_WHITE, BELT_YELLOW]),
                qa('What is low block in Korean?', 'Ha Dan Mahk Kee.'),
                qa('What is high block in Korean?', 'Sang Dan Mahk Kee.'),
                qa('Count from one to twelve in Korean.', 'Ha-Na, Tul, Set, Net, Da-sot, Yo-sot, Il-Gop, Yo-dol, A-hop, Yol, Yol Ha-Na, Yol Tul.'),
              ]),
              B9,
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Option B',
        title: '2 Halves',
        summary: 'Complete the same requirements in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F9,
              M9,
              T9,
              list('hyungs', 'Hyungs (Forms)', [
                'Gi Cho Hyung Ee Bu / Basic Form Two',
                'Dan Bon Hyung Ee Bon / Dan Bon Two',
                'Sae Kye Hyung Ee Dan / World Form Two',
              ]),
              oneSteps(OS9),
              TER9,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Parry and Push Defence Against a Grab or Throttle Attempt',
                  text: 'From a defensive stance, demonstrate an effective parry and push defence against an aggressor attempting to grab or throttle. Proper footwork stepping back during the parry and the use of bodyweight during the push is expected, along with further verbal resolution.',
                },
                {
                  title: 'Two-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with two hands, demonstrate defending against a two-handed grab/throttle. Drop in base and push up and out with both arms, making use of the strength of the lower body. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt and yellow belt?', [BELT_WHITE, BELT_YELLOW]),
                qa('What is your Union number?', 'This is found in the front of your black membership book.'),
                qa('How many low blocks are in Basic Forms One, Two and Three?', [
                  'Basic Form One – 8 low blocks',
                  'Basic Form Two – 8 low blocks',
                  'Basic Form Three – 2 low blocks',
                ]),
                qa('What is middle block in Korean?', 'Chung Dan Mahk Kee.'),
                qa('What are middle punch and high punch in Korean?', [
                  'Middle punch – Chung Dan Kong Kyuk',
                  'High punch – Sang Dan Kong Kyuk',
                ]),
              ]),
              B9,
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F9,
              M9,
              T9,
              list('hyungs', 'Hyungs (Forms)', [
                'Sae Kye Hyung Sam Dan / World Form Three',
                'Gi Cho Hyung Sam Bu / Basic Form Three',
                'Dan Bon Hyung Sam Bon / Dan Bon Three',
              ]),
              oneSteps(OS9),
              TER9,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Parry and Push Defence Against a Grab or Throttle Attempt',
                  text: 'From a defensive stance, demonstrate an effective parry and push defence against an aggressor attempting to grab or throttle. Proper footwork stepping back during the parry and the use of bodyweight during the push is expected, along with further verbal resolution.',
                },
                {
                  title: 'Two-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with two hands, demonstrate defending against a two-handed grab/throttle. Drop in base and push up and out with both arms, making use of the strength of the lower body. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white belt and yellow belt?', [BELT_WHITE, BELT_YELLOW]),
                qa('What is the name of the Grandmaster of Tang Soo Do?', 'Grandmaster Houghton.'),
                qa('What do you call your instructor in Korean?', 'Sa Bom Nim.'),
                qa('What do you call front leg raise in Korean?', 'Ahp Cha Gi.'),
                qa('What is low block in Korean?', 'Ha Dan Mahk Kee.'),
              ]),
              B9,
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '8to7': {
    id: '8to7',
    fromGup: 8,
    toGup: 7,
    sessions: 25,
    beltFrom: belt('Yellow Belt', '#fde047'),
    beltTo: belt('Yellow Belt — Orange Stripe', '#fde047', '#fb923c'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '3 Stages',
        summary: 'Split the grading into three progressive assessments.',
        stages: [
          {
            label: 'Stage 1',
            subtitle: 'of 3',
            sections: [
              F8,
              M8,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Ee Bon / Dan Bon Two',
                'Gi Cho Hyung Sam Bu / Basic Form Three',
              ]),
              oneSteps(OS8),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab'),
              TER8,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'One-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with one hand, demonstrate defending against a one-handed grab/throttle. Reach over with the far hand, grab the aggressor’s palm, and use the movement of the upper body in conjunction with pulling the grip. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
                {
                  title: 'Wrist Releases with Effective Base',
                  text: 'Demonstrate a standard same-side wrist release with effective base on both arms, then a two-handed wrist release on both arms with effective base. Using the same technique, demonstrate an opposite-hand wrist release with effective base, then underside forearm grab releases with effective base. Return to a defensive stance and verbal resolution after each technique.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white, yellow and orange belts?', [BELT_WHITE, BELT_YELLOW, BELT_ORANGE]),
                qa('How many movements are in Pyung Ahn One?', '22 in total.'),
                qa('How many knife hand blocks are in Pyung Ahn One?', '4 in total.'),
                qa('How many low blocks are in Pyung Ahn One?', '6 single hand and 4 double knife hand blocks — 10 in total.'),
              ]),
              B8,
            ],
          },
          {
            label: 'Stage 2',
            subtitle: 'of 3',
            sections: [
              F8,
              M8,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Sam Bon / Dan Bon Three',
                'Sae Kyu Hyung Ee Dan / World Form Two',
              ]),
              oneSteps(OS8),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab'),
              TER8,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'One-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with one hand, demonstrate defending against a one-handed grab/throttle. Reach over with the far hand, grab the aggressor’s palm, and use the movement of the upper body in conjunction with pulling the grip. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
                {
                  title: 'Wrist Releases with Effective Base',
                  text: 'Demonstrate a standard same-side wrist release with effective base on both arms, then a two-handed wrist release on both arms with effective base. Using the same technique, demonstrate an opposite-hand wrist release with effective base, then underside forearm grab releases with effective base. Return to a defensive stance and verbal resolution after each technique.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white, yellow and orange belts?', [BELT_WHITE, BELT_YELLOW, BELT_ORANGE]),
                qa('What is the Korean word for belt, flag and present rank?', ['Belt = Dee', 'Flag = Kuk Gi', 'Grade = Gup']),
                qa('How many side punches are in Basic Form Three?', '6 in total.'),
                qa('What is the name of the President of WTSDU?', 'Grand Master Houghton.'),
              ]),
              B8,
            ],
          },
          {
            label: 'Stage 3',
            subtitle: 'of 3',
            sections: [
              F8,
              M8,
              list('hyungs', 'Hyungs (Forms)', [
                'Sae Kyu Hyung Sam Dan / World Form Three',
                'Pyung Ahn Cho Dan / Pyung One',
                'Dham Toi Il Ro / Springing Leg Form One',
              ]),
              oneSteps(OS8),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab'),
              TER8,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'One-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with one hand, demonstrate defending against a one-handed grab/throttle. Reach over with the far hand, grab the aggressor’s palm, and use the movement of the upper body in conjunction with pulling the grip. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
                {
                  title: 'Wrist Releases with Effective Base',
                  text: 'Demonstrate a standard same-side wrist release with effective base on both arms, then a two-handed wrist release on both arms with effective base. Using the same technique, demonstrate an opposite-hand wrist release with effective base, then underside forearm grab releases with effective base. Return to a defensive stance and verbal resolution after each technique.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white, yellow and orange belts?', [BELT_WHITE, BELT_YELLOW, BELT_ORANGE]),
                qa('What is double knife hand low and middle block in Korean?', 'Soo Do Ha Dan Mahk Kee / Soo Do Chung Dan Mahk Kee.'),
                qa('What is side punch in Korean?', 'Hang Jin Kong Kyuk.'),
                qa('What is duck foot stance?', 'Bal bul ri go mao sogi jase.'),
              ]),
              B8,
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Option B',
        title: '2 Halves',
        summary: 'Complete the same requirements in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F8,
              M8,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Ee Bon / Dan Bon Two',
                'Gi Cho Hyung Sam Bu / Basic Form Three',
                'Dan Bon Hyung Sam Bon / Dan Bon Three',
              ]),
              oneSteps(OS8),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab'),
              TER8,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'One-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with one hand, demonstrate defending against a one-handed grab/throttle. Reach over with the far hand, grab the aggressor’s palm, and use the movement of the upper body in conjunction with pulling the grip. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
                {
                  title: 'Wrist Releases with Effective Base',
                  text: 'Demonstrate a standard same-side wrist release with effective base on both arms, then a two-handed wrist release on both arms with effective base. Using the same technique, demonstrate an opposite-hand wrist release with effective base, then underside forearm grab releases with effective base. Return to a defensive stance and verbal resolution after each technique.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white, yellow and orange belts?', [BELT_WHITE, BELT_YELLOW, BELT_ORANGE]),
                qa('How many movements are in Pyung Ahn One?', '22 in total.'),
                qa('How many knife hand blocks are in Pyung Ahn One?', '4 in total.'),
                qa('How many low blocks are in Pyung Ahn One?', '6 single hand and 4 double knife hand blocks — 10 in total.'),
                qa('What is the Korean word for belt, flag and present rank?', ['Belt = Dee', 'Flag = Kuk Gi', 'Grade = Gup']),
              ]),
              B8,
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F8,
              M8,
              list('hyungs', 'Hyungs (Forms)', [
                'Sae Kyu Hyung Ee Dan / World Form Two',
                'Sae Kyu Hyung Sam Dan / World Form Three',
                'Pyung Ahn Cho Dan / Pyung One',
                'Dham Toi Il Ro / Springing Leg Form One',
              ]),
              oneSteps(OS8),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab'),
              TER8,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'One-Handed Grab / Throttle Defence',
                  text: 'Upon being grabbed with one hand, demonstrate defending against a one-handed grab/throttle. Reach over with the far hand, grab the aggressor’s palm, and use the movement of the upper body in conjunction with pulling the grip. Then push the aggressor away and return to a defensive stance with verbal resolution.',
                },
                {
                  title: 'Wrist Releases with Effective Base',
                  text: 'Demonstrate a standard same-side wrist release with effective base on both arms, then a two-handed wrist release on both arms with effective base. Using the same technique, demonstrate an opposite-hand wrist release with effective base, then underside forearm grab releases with effective base. Return to a defensive stance and verbal resolution after each technique.',
                },
              ]),
              knowledge([
                qa('What is the meaning of the white, yellow and orange belts?', [BELT_WHITE, BELT_YELLOW, BELT_ORANGE]),
                qa('What is the name of the President of WTSDU?', 'Grand Master Houghton.'),
                qa('What are side stretch kick and side snap kick in Korean?', ['Side stretch kick – Yup Cha Gi', 'Side snap kick – Yup Podo Cha Gi']),
                qa('What is double knife hand low and middle block in Korean?', 'Soo Do Ha Dan Mahk Kee / Soo Do Chung Dan Mahk Kee.'),
                qa('What is side punch in Korean?', 'Hang Jin Kong Kyuk.'),
              ]),
              B8,
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '7to6': {
    id: '7to6',
    fromGup: 7,
    toGup: 6,
    sessions: 25,
    beltFrom: belt('Yellow Belt — Orange Stripe', '#fde047', '#fb923c'),
    beltTo: belt('Orange Belt', '#fb923c'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '2 Stages',
        summary: 'Complete the grading in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F7,
              M7,
              list('hyungs', 'Hyungs (Forms)', [
                'Gi Cho Hyung Sam Bu / Basic Form Three',
                'Dan Bon Hyung Sam Bon / Dan Bon Three',
                'Dan Bon Hyung Sah Bon / Dan Bon Four',
                'Dham Toi Il Ro / Springing Leg Form One',
              ]),
              oneSteps(OS7),
              sd('Head lock', 'Double wrist grab', 'Forearm neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Frame and Push Defence Against a Bear Hug',
                  text: 'When an aggressor attempts a frontal overwrap bear hug, demonstrate a frame and push defence. Use bodyweight during the push, return to a defensive stance and apply further verbal resolution.',
                },
                {
                  title: 'Defensive Frames Against Incoming Attack',
                  text: 'Demonstrate effective defensive frames against incoming strikes. The use of hand/focus pads by the attacker is recommended.',
                },
              ]),
              SP,
              knowledge([
                qa('What is the meaning of the white, yellow and orange belts?', [BELT_WHITE, BELT_YELLOW, BELT_ORANGE]),
                qa('How many movements are in Pyung Ahn One and Two?', ['22 in Pyung Ahn One', '29 in Pyung Ahn Two']),
                qa('What is the Korean word for senior member?', 'Sun beh.'),
                qa('Count in Korean from first to tenth.', 'IL, Ee, Sam, Sah, Oh, Yuk, Chil, Phal, Ku, Ship.'),
                qa('What does roundhouse kick mean in Korean?', 'Dull Ryo Cha Gi.'),
              ]),
              B7,
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F7,
              M7,
              list('hyungs', 'Hyungs (Forms)', [
                'Sae Kye Hyung Ee Dan / World Form Two',
                'Sae Kye Hyung Sam Dan / World Form Three',
                'Pyung Ahn Cho Dan / Pyung One',
                'Pyung Ahn Yi Dan / Pyung Two',
              ]),
              oneSteps(OS7),
              sd('Head lock', 'Double wrist grab', 'Forearm neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Frame and Push Defence Against a Bear Hug',
                  text: 'When an aggressor attempts a frontal overwrap bear hug, demonstrate a frame and push defence. Use bodyweight during the push, return to a defensive stance and apply further verbal resolution.',
                },
                {
                  title: 'Defensive Frames Against Incoming Attack',
                  text: 'Demonstrate effective defensive frames against incoming strikes. The use of hand/focus pads by the attacker is recommended.',
                },
              ]),
              SP,
              knowledge([
                qa('What is the meaning of the white, yellow and orange belts?', [BELT_WHITE, BELT_YELLOW, BELT_ORANGE]),
                qa('What is spear hand attack in front stance in Korean?', 'Kwan Soo Kong Yuk.'),
                qa('What is side punch in side stance in Korean?', 'Hang Jin Kong Kyuk.'),
                qa('What are the five basic stances in Tang Soo Do?', STANCES),
                qa('What are the elements of the WTSDU (UK) emblem/flag?', [
                  'Yellow dragon – power, wealth, good fortune and wisdom; also associated with earth and the changing seasons',
                  'Um/Yang – the red and blue Taegeuk represents balance',
                  'White background – brightness, purity and peace',
                  'Yellow Korean writing – Moo Duk Kwan (“School of Martial Virtue”)',
                  'Midnight blue – the continuing potential to learn, develop and mature; the Dan belt symbolises achievement without an end to learning',
                ]),
              ]),
              B7,
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '6to5': {
    id: '6to5',
    fromGup: 6,
    toGup: 5,
    sessions: 31,
    beltFrom: belt('Orange Belt', '#fb923c'),
    beltTo: belt('Orange Belt — Green Stripe', '#fb923c', '#22c55e'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '2 Stages',
        summary: 'Complete the grading in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F6,
              M5,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Sah Bon / Dan Bon Four',
                'Dan Bon Hyung Oh Bon / Dan Bon Five',
                'Dham Toi Hyung Il Ro / Springing Leg Form One',
                'Pyung Ahn Cho Dan / Pyung One',
              ]),
              oneSteps(OS6),
              sd('Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Palm Strikes Against an Aggressive Opponent',
                  text: 'Demonstrate effective palm strikes against an opponent, including both linear and circular strikes. Finish in the attacking stance, then return to a defensive stance. Hand/focus pads as targets are recommended.',
                },
                {
                  title: 'Basic Boxing Against an Aggressive Opponent',
                  text: 'Demonstrate effective jabs and crosses against an opponent. Finish in the attacking stance, then return to a defensive stance. Hand/focus pads as targets are recommended.',
                },
                {
                  title: 'Push Kicks Against an Aggressive Opponent',
                  text: 'Demonstrate push kicks off both the front and back legs. Finish in the attacking stance, then return to a defensive stance. A kick pad is recommended.',
                },
              ]),
              SP,
              knowledge([
                qa('What do the orange and green belts represent?', [
                  'Yellow and Orange represent the initial growth of the seed. It represents WINTER into SPRING.',
                  BELT_GREEN,
                ]),
                qa('What is the purpose of meditation (Muk Nyum)?', MUK_NYUM),
                qa('Why do we bow to the flag at the beginning of class?', 'Salutation portrays humility and respect to the instructor as well as senior members and opponents.'),
                qa('Count from 10 to 1 in Korean.', 'Yol, A-hop, Yo-dol, Il-gop, Yo-sot, Da-sot, Net, Set, Tul, Ha-na.'),
                qa('What are the basic principles of Tang Soo Do?', FIVE_PRINCIPLES),
              ]),
              B6,
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F6,
              M5,
              list('hyungs', 'Hyungs (Forms)', [
                'Pyung Ahn Yi Dan / Pyung Two',
                'Pyung Ahn Sam Dan / Pyung Three',
                'Dham Toi Hyung Ee Ro / Springing Leg Form Two',
              ]),
              oneSteps(OS6),
              sd('Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Palm Strikes Against an Aggressive Opponent',
                  text: 'Demonstrate effective palm strikes against an opponent, including both linear and circular strikes. Finish in the attacking stance, then return to a defensive stance. Hand/focus pads as targets are recommended.',
                },
                {
                  title: 'Basic Boxing Against an Aggressive Opponent',
                  text: 'Demonstrate effective jabs and crosses against an opponent. Finish in the attacking stance, then return to a defensive stance. Hand/focus pads as targets are recommended.',
                },
                {
                  title: 'Push Kicks Against an Aggressive Opponent',
                  text: 'Demonstrate push kicks off both the front and back legs. Finish in the attacking stance, then return to a defensive stance. A kick pad is recommended.',
                },
              ]),
              SP,
              knowledge([
                qa('What do the orange and green belts represent?', [
                  'Yellow and Orange represent the initial growth of the seed. It represents WINTER into SPRING.',
                  BELT_GREEN,
                ]),
                qa('What is the meaning of “DUK” in Moo Duk Kwan?', 'A feeling of affection tempered with respect (virtue).'),
                qa('Hand in hand and exhale scoop?', 'Ho hoop dong jak.'),
                qa('Pull and push with exhale?', 'Han pal Ahnuro Ahn ko han pal son bah dak euro noo roo kee.'),
                qa('Side stamping kick?', 'Bahl yup chit pal gi.'),
              ]),
              B6,
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '5to4': {
    id: '5to4',
    fromGup: 5,
    toGup: 4,
    sessions: 31,
    beltFrom: belt('Orange Belt — Green Stripe', '#fb923c', '#22c55e'),
    beltTo: belt('Green Belt', '#22c55e'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '3 Stages',
        summary: 'Split the grading into three progressive assessments.',
        stages: [
          {
            label: 'Stage 1',
            subtitle: 'of 3',
            sections: [
              F5,
              M5,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Hyung Sam Ro / Springing Leg Form Three',
                'Dham Toi Hyung Sah Ro / Springing Leg Form Four',
                'Dan Bon Hyung Oh Bon / Dan Bon Five',
                'Dan Bon Hyung Yuk Bon / Dan Bon Six',
              ]),
              oneSteps(OS5),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Frame at Face — Body Clinch Defence',
                  text: 'Demonstrate escaping a body clinch by framing at the face, dropping in base and walking the hips back, then returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Side Headlock Defence',
                  text: 'First demonstrate side headlock defensive grips, alleviating pressure and mitigating strikes. Then frame at the face and walk the hips back, returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Rear Headlock Defence',
                  text: 'First demonstrate rear headlock defensive grips, alleviating pressure. Then turn inward to face your partner and frame at the face, walking the hips back exactly as in the prior technique.',
                },
                {
                  title: 'Breakfalling',
                  text: 'Demonstrate breakfall techniques falling backward and sideward. Change level first, tuck the chin, and break the fall without posting the arm to the ground.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the orange belt represent?', 'Yellow and orange represent the initial growth of the seed. It represents WINTER into SPRING.'),
                qa('How many moves are in Chil Sung Il Ro?', '35.'),
                qa('How many moves are in Pyung Ahn Sam Dan?', '27.'),
                qa('What are the five basic principles of Tang Soo Do?', [
                  'Be loyal to king and country',
                  'Obey parents and elders',
                  'Respect your instructors, seniors and juniors',
                  'Self-control',
                  'Never misuse your art',
                ]),
              ]),
            ],
          },
          {
            label: 'Stage 2',
            subtitle: 'of 3',
            sections: [
              F5,
              M5,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Chil Bon / Dan Bon Seven',
                'Pyung Ahn Sam Dan / Pyung Three',
              ]),
              oneSteps(OS5),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Frame at Face — Body Clinch Defence',
                  text: 'Demonstrate escaping a body clinch by framing at the face, dropping in base and walking the hips back, then returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Side Headlock Defence',
                  text: 'First demonstrate side headlock defensive grips, alleviating pressure and mitigating strikes. Then frame at the face and walk the hips back, returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Rear Headlock Defence',
                  text: 'First demonstrate rear headlock defensive grips, alleviating pressure. Then turn inward to face your partner and frame at the face, walking the hips back exactly as in the prior technique.',
                },
                {
                  title: 'Breakfalling',
                  text: 'Demonstrate breakfall techniques falling backward and sideward. Change level first, tuck the chin, and break the fall without posting the arm to the ground.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the orange belt represent?', 'Yellow and orange represent the initial growth of the seed. It represents WINTER into SPRING.'),
                qa('What is the Korean for pushing hands, palms and exhale?', 'Yang pal kyo cha soo do mah kee.'),
                qa('What is the meaning of the green belt?', BELT_GREEN),
                qa('What is thank you in Korean?', 'Kam sa hap ni da.'),
              ]),
            ],
          },
          {
            label: 'Stage 3',
            subtitle: 'of 3',
            sections: [
              F5,
              M5,
              list('hyungs', 'Hyungs (Forms)', [
                'Chil Sung Il Ro Hyung',
                'Jang Bong Hyung Il Bu / Staff Form One',
              ]),
              oneSteps(OS5),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Frame at Face — Body Clinch Defence',
                  text: 'Demonstrate escaping a body clinch by framing at the face, dropping in base and walking the hips back, then returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Side Headlock Defence',
                  text: 'First demonstrate side headlock defensive grips, alleviating pressure and mitigating strikes. Then frame at the face and walk the hips back, returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Rear Headlock Defence',
                  text: 'First demonstrate rear headlock defensive grips, alleviating pressure. Then turn inward to face your partner and frame at the face, walking the hips back exactly as in the prior technique.',
                },
                {
                  title: 'Breakfalling',
                  text: 'Demonstrate breakfall techniques falling backward and sideward. Change level first, tuck the chin, and break the fall without posting the arm to the ground.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the orange belt represent?', 'Yellow and orange represent the initial growth of the seed. It represents WINTER into SPRING.'),
                qa('What is internal, external and spiritual power during exercise?', ['Neh kung', 'Weh kung', 'Shim kung']),
                qa('What is basic in Korean?', 'Gi cho.'),
                qa('What is stamping kick in Korean?', 'Chit bal kee.'),
              ]),
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Option B',
        title: '2 Halves',
        summary: 'Complete the same requirements in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F5,
              M5,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Hyung Sam Ro / Springing Leg Form Three',
                'Dham Toi Hyung Sah Ro / Springing Leg Form Four',
                'Dan Bon Hyung Oh Bon / Dan Bon Five',
                'Dan Bon Hyung Yuk Bon / Dan Bon Six',
              ]),
              oneSteps(OS5),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Frame at Face — Body Clinch Defence',
                  text: 'Demonstrate escaping a body clinch by framing at the face, dropping in base and walking the hips back, then returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Side Headlock Defence',
                  text: 'First demonstrate side headlock defensive grips, alleviating pressure and mitigating strikes. Then frame at the face and walk the hips back, returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Rear Headlock Defence',
                  text: 'First demonstrate rear headlock defensive grips, alleviating pressure. Then turn inward to face your partner and frame at the face, walking the hips back exactly as in the prior technique.',
                },
                {
                  title: 'Breakfalling',
                  text: 'Demonstrate breakfall techniques falling backward and sideward. Change level first, tuck the chin, and break the fall without posting the arm to the ground.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the orange belt represent?', 'Yellow and orange represent the initial growth of the seed. It represents WINTER into SPRING.'),
                qa('How many moves are in Chil Sung Il Ro?', '35.'),
                qa('How many moves are in Pyung Ahn Sam Dan?', '27.'),
                qa('What are the five basic principles of Tang Soo Do?', [
                  'Be loyal to king and country',
                  'Obey parents and elders',
                  'Respect your instructors, seniors and juniors',
                  'Self-control',
                  'Never misuse your art',
                ]),
                qa('What is the purpose of meditation (Muk Nyum)?', 'Muk Nyum helps to focus the mind and prepare you for what is to come.'),
              ]),
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F5,
              M5,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Hyung Chil Bon / Dan Bon Seven',
                'Pyung Ahn Sam Dan / Pyung Three',
                'Chil Sung Il Ro Hyung',
                'Jang Bong Hyung Il Bu / Staff Form One',
              ]),
              oneSteps(OS5),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Frame at Face — Body Clinch Defence',
                  text: 'Demonstrate escaping a body clinch by framing at the face, dropping in base and walking the hips back, then returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Side Headlock Defence',
                  text: 'First demonstrate side headlock defensive grips, alleviating pressure and mitigating strikes. Then frame at the face and walk the hips back, returning to a defensive stance.',
                },
                {
                  title: 'Frame at Face — Rear Headlock Defence',
                  text: 'First demonstrate rear headlock defensive grips, alleviating pressure. Then turn inward to face your partner and frame at the face, walking the hips back exactly as in the prior technique.',
                },
                {
                  title: 'Breakfalling',
                  text: 'Demonstrate breakfall techniques falling backward and sideward. Change level first, tuck the chin, and break the fall without posting the arm to the ground.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the orange belt represent?', 'Yellow and orange represent the initial growth of the seed. It represents WINTER into SPRING.'),
                qa('What are the main aims as laid down by the Constitution of WTSDU?', MAIN_AIMS),
                qa('What is breaking technique in Korean?', 'Kyok pa.'),
                qa('What is internal, external and spiritual power during exercise?', ['Neh kung', 'Weh kung', 'Shim kung']),
                qa('What is basic in Korean?', 'Gi cho.'),
              ]),
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '4to3': {
    id: '4to3',
    fromGup: 4,
    toGup: 3,
    sessions: 41,
    beltFrom: belt('Green Belt', '#22c55e'),
    beltTo: belt('Green Belt — Blue Stripe', '#22c55e', '#3b82f6'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '4 Stages',
        summary: 'Split the grading into four progressive assessments.',
        stages: [
          {
            label: 'Stage 1',
            subtitle: 'of 4',
            sections: [
              F4,
              M4,
              list('hyungs', 'Hyungs (Forms)', [
                'Chil Sung Il Ro',
                'Dan Bon Yuk Bon / Dan Bon Six',
              ]),
              oneSteps(OS4),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Defensive Frame to Body Clinch — Body Lock Takedown',
                  text: 'Use framing to close the distance to your opponent, then establish an effective body clinch, keeping the head close to the opponent’s chest to reduce the risk of strikes. Demonstrate a controlled body lock takedown followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Defensive Frame to Head Clinch — Snap Down',
                  text: 'Use framing to close the distance, establish an effective head clinch, and maintain the position by swimming the arms and controlling your partner. Demonstrate a controlled snap down followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Over-Under Clinch — Outside Trip',
                  text: 'With a partner, demonstrate the over-under position, effectively controlling the arm nearest the head to prevent strikes, pummelling when necessary to maintain an over-under position. Demonstrate a controlled outside trip followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Underhook / Overhook Position — Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the blue belt represent?', BELT_BLUE),
                qa('What is the high punch target area called in Korean?', 'In Joong — between the nose and mouth.'),
                qa('What is the middle punch target area called in Korean?', 'Dan Jun.'),
                qa('What is spear hand in Korean?', 'Kwan Soo.'),
              ]),
            ],
          },
          {
            label: 'Stage 2',
            subtitle: 'of 4',
            sections: [
              F4,
              M4,
              list('hyungs', 'Hyungs (Forms)', [
                'Pyung Ahn Sah Dan / Pyung Four',
                'Dham Toi Sam Ro / Springing Leg Form Three',
              ]),
              oneSteps(OS4),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Defensive Frame to Body Clinch — Body Lock Takedown',
                  text: 'Use framing to close the distance to your opponent, then establish an effective body clinch, keeping the head close to the opponent’s chest to reduce the risk of strikes. Demonstrate a controlled body lock takedown followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Defensive Frame to Head Clinch — Snap Down',
                  text: 'Use framing to close the distance, establish an effective head clinch, and maintain the position by swimming the arms and controlling your partner. Demonstrate a controlled snap down followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Over-Under Clinch — Outside Trip',
                  text: 'With a partner, demonstrate the over-under position, effectively controlling the arm nearest the head to prevent strikes, pummelling when necessary to maintain an over-under position. Demonstrate a controlled outside trip followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Underhook / Overhook Position — Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the blue belt represent?', BELT_BLUE),
                qa('What are the basic principles of Tang Soo Do?', FIVE_PRINCIPLES),
                qa('What are the main aims as laid down by the Constitution of WTSDU?', MAIN_AIMS),
                qa('What is “by the count” in Korean?', 'Ku Ryung Ae Mat Cho So.'),
              ]),
            ],
          },
          {
            label: 'Stage 3',
            subtitle: 'of 4',
            sections: [
              F4,
              M4,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Chil Bon / Dan Bon Seven',
                'Dham Toi Sah Ro / Springing Leg Form Four',
              ]),
              oneSteps(OS4),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Defensive Frame to Body Clinch — Body Lock Takedown',
                  text: 'Use framing to close the distance to your opponent, then establish an effective body clinch, keeping the head close to the opponent’s chest to reduce the risk of strikes. Demonstrate a controlled body lock takedown followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Defensive Frame to Head Clinch — Snap Down',
                  text: 'Use framing to close the distance, establish an effective head clinch, and maintain the position by swimming the arms and controlling your partner. Demonstrate a controlled snap down followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Over-Under Clinch — Outside Trip',
                  text: 'With a partner, demonstrate the over-under position, effectively controlling the arm nearest the head to prevent strikes, pummelling when necessary to maintain an over-under position. Demonstrate a controlled outside trip followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Underhook / Overhook Position — Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the blue belt represent?', BELT_BLUE),
                qa('What is knee kick in Korean?', 'Moo Roop.'),
                qa('What is reverse roundhouse kick in Korean?', 'Peet Chi Kee.'),
                qa('What is hook kick in Korean?', 'Yup hu ri gi.'),
              ]),
            ],
          },
          {
            label: 'Stage 4',
            subtitle: 'of 4',
            sections: [
              F4,
              M4,
              list('hyungs', 'Hyungs (Forms)', [
                'Pyung Ahn Oh Dan / Pyung Five',
                'Jang Bong Hyung Il Ro / Staff Form One',
              ]),
              oneSteps(OS4),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Defensive Frame to Body Clinch — Body Lock Takedown',
                  text: 'Use framing to close the distance to your opponent, then establish an effective body clinch, keeping the head close to the opponent’s chest to reduce the risk of strikes. Demonstrate a controlled body lock takedown followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Defensive Frame to Head Clinch — Snap Down',
                  text: 'Use framing to close the distance, establish an effective head clinch, and maintain the position by swimming the arms and controlling your partner. Demonstrate a controlled snap down followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Over-Under Clinch — Outside Trip',
                  text: 'With a partner, demonstrate the over-under position, effectively controlling the arm nearest the head to prevent strikes, pummelling when necessary to maintain an over-under position. Demonstrate a controlled outside trip followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Underhook / Overhook Position — Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the blue belt represent?', BELT_BLUE),
                qa('What is jumping in Korean?', 'E Dan.'),
                qa('What are the five basic stances in Korean?', STANCES),
                qa('What is the purpose of meditation (Muk Nyum)?', MUK_NYUM),
              ]),
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Option B',
        title: '2 Halves',
        summary: 'Complete the same requirements in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F4,
              M4,
              list('hyungs', 'Hyungs (Forms)', [
                'Chil Sung Il Ro',
                'Dan Bon Yuk Bon / Dan Bon Six',
                'Pyung Ahn Sah Dan / Pyung Four',
                'Dham Toi Sam Ro / Springing Leg Form Three',
              ]),
              oneSteps(OS4),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Defensive Frame to Body Clinch — Body Lock Takedown',
                  text: 'Use framing to close the distance to your opponent, then establish an effective body clinch, keeping the head close to the opponent’s chest to reduce the risk of strikes. Demonstrate a controlled body lock takedown followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Defensive Frame to Head Clinch — Snap Down',
                  text: 'Use framing to close the distance, establish an effective head clinch, and maintain the position by swimming the arms and controlling your partner. Demonstrate a controlled snap down followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Over-Under Clinch — Outside Trip',
                  text: 'With a partner, demonstrate the over-under position, effectively controlling the arm nearest the head to prevent strikes, pummelling when necessary to maintain an over-under position. Demonstrate a controlled outside trip followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Underhook / Overhook Position — Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the blue belt represent?', BELT_BLUE),
                qa('What is the high punch target area called in Korean?', 'In Joong — between the nose and mouth.'),
                qa('What is the middle punch target area called in Korean?', 'Dan Jun.'),
                qa('What is spear hand in Korean?', 'Kwan Soo.'),
                qa('What are the basic principles of Tang Soo Do?', FIVE_PRINCIPLES),
              ]),
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F4,
              M4,
              list('hyungs', 'Hyungs (Forms)', [
                'Dan Bon Chil Bon / Dan Bon Seven',
                'Dham Toi Sah Ro / Springing Leg Form Four',
                'Pyung Ahn Oh Dan / Pyung Five',
                'Jang Bong Hyung Il Ro / Staff Form One',
              ]),
              oneSteps(OS4),
              sd('Cross hand wrist grab', 'Head lock', 'Double wrist grab', 'Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              TER7,
              grappling('Yu Sul & Grappling Techniques — Clinch and Takedowns', [
                {
                  title: 'Defensive Frame to Body Clinch — Body Lock Takedown',
                  text: 'Use framing to close the distance to your opponent, then establish an effective body clinch, keeping the head close to the opponent’s chest to reduce the risk of strikes. Demonstrate a controlled body lock takedown followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Defensive Frame to Head Clinch — Snap Down',
                  text: 'Use framing to close the distance, establish an effective head clinch, and maintain the position by swimming the arms and controlling your partner. Demonstrate a controlled snap down followed by strikes to the grounded opponent.',
                },
                {
                  title: 'Over-Under Clinch — Outside Trip',
                  text: 'With a partner, demonstrate the over-under position, effectively controlling the arm nearest the head to prevent strikes, pummelling when necessary to maintain an over-under position. Demonstrate a controlled outside trip followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Underhook / Overhook Position — Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
              ]),
              SP,
              knowledge([
                qa('What does the blue belt represent?', BELT_BLUE),
                qa('What is the national flag of Korea called?', 'Kuk Gi.'),
                qa('What is knee kick in Korean?', 'Moo Roop.'),
                qa('What is reverse roundhouse kick in Korean?', 'Peet Chi Kee.'),
                qa('What is hook kick in Korean?', 'Yup hu ri gi.'),
              ]),
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '3to2': {
    id: '3to2',
    fromGup: 3,
    toGup: 2,
    sessions: 41,
    beltFrom: belt('Green Belt — Blue Stripe', '#22c55e', '#3b82f6'),
    beltTo: belt('Blue Belt', '#3b82f6'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '3 Stages',
        summary: 'Split the grading into three progressive assessments.',
        stages: [
          {
            label: 'Stage 1',
            subtitle: 'of 3',
            sections: [
              F4,
              M32,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Sam Ro / Springing Leg Form Three',
                'Dan Bon Yuk Bon / Dan Bon Six',
                'Dan Bon Chil Bon / Dan Bon Seven',
                'Chil Sung Il Ro',
              ]),
              oneSteps(OS3),
              sd('Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              { type: 'breathing', title: 'Breathing Exercises', items: BREATHING_32 },
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Clinch and Takedowns — Underhook / Overhook Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Ground Fighting — Trap and Roll Escape',
                  text: 'From bottom mount, first break the attacker’s posture, then trap an arm and bridge and roll to top position, followed by strikes and standing up to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Side Pin Escape',
                  text: 'From a side pin (bottom of a side headlock), frame at the face, then walk and swing your own legs around, spinning to a top position. Escape the headlock using your frame and stand to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Technical Standup',
                  text: 'Demonstrate a technical standup on both sides, ideally using the free arm to create distance from your attacker.',
                },
              ]),
              SP,
              knowledge([
                qa('What are the 8 directions of attack?', 'If you look at the directions of a compass — North, South, East and West — then look at the points in between those points, e.g. North-East.'),
                qa('What is the purpose of muscle contraction and relaxation?', 'To generate movement by allowing muscles to shorten and lengthen, thereby pulling on bones and producing bodily motion. Muscles contract to create force and relax to return to their original position, enabling coordinated movement throughout the body.'),
                qa('What is upper wrist technique in Korean?', 'Son Mok Deung.'),
                qa('What is plier hand in Korean?', 'Jip Kye Shon.'),
              ]),
            ],
          },
          {
            label: 'Stage 2',
            subtitle: 'of 3',
            sections: [
              F4,
              M32,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Sah Ro / Springing Leg Form Four',
                'Pyung Ahn Sa Dan / Pyung Four',
                'Pyung Ahn Oh Dan / Pyung Five',
                'Jang Bong Hyung Il Bu / Staff Form One',
              ]),
              oneSteps(OS3),
              sd('Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              { type: 'breathing', title: 'Breathing Exercises', items: BREATHING_32 },
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Clinch and Takedowns — Underhook / Overhook Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Ground Fighting — Trap and Roll Escape',
                  text: 'From bottom mount, first break the attacker’s posture, then trap an arm and bridge and roll to top position, followed by strikes and standing up to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Side Pin Escape',
                  text: 'From a side pin (bottom of a side headlock), frame at the face, then walk and swing your own legs around, spinning to a top position. Escape the headlock using your frame and stand to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Technical Standup',
                  text: 'Demonstrate a technical standup on both sides, ideally using the free arm to create distance from your attacker.',
                },
              ]),
              SP,
              knowledge([
                qa('What is soft fist in Korean?', 'Yoo Kwon.'),
                qa('What is sparring with two or more opponents in Korean?', 'Da Soo Dae Ryun.'),
                qa('What is solar plexus in Korean?', 'Myung Chi.'),
                qa('What is left and right side in Korean?', 'Wen Jok and O Rin Jok.'),
              ]),
            ],
          },
          {
            label: 'Stage 3',
            subtitle: 'of 3',
            sections: [
              F4,
              M32,
              list('hyungs', 'Hyungs (Forms)', [
                'Jang Bong Hyung Ee Bu / Staff Form Two',
                'Bassai Dai',
                'Bassai Cho',
                'Knife Hyung #1 (16+ with parental consent)',
              ]),
              oneSteps(OS3),
              sd('Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              { type: 'breathing', title: 'Breathing Exercises', items: BREATHING_32 },
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Clinch and Takedowns — Underhook / Overhook Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Ground Fighting — Trap and Roll Escape',
                  text: 'From bottom mount, first break the attacker’s posture, then trap an arm and bridge and roll to top position, followed by strikes and standing up to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Side Pin Escape',
                  text: 'From a side pin (bottom of a side headlock), frame at the face, then walk and swing your own legs around, spinning to a top position. Escape the headlock using your frame and stand to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Technical Standup',
                  text: 'Demonstrate a technical standup on both sides, ideally using the free arm to create distance from your attacker.',
                },
              ]),
              SP,
              knowledge([
                qa('What is “without count” in Korean?', 'Ku Ryung Op Shi.'),
                qa('What is jumping side kick in Korean?', 'E dan.'),
                qa('What is spinning back kick in Korean?', 'Dwee Dull Ryo Chit Go Cha Gi.'),
                qa('How many moves are in Chil Sung Il Ro and Bassai?', '35 and 52.'),
              ]),
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Option B',
        title: '2 Halves',
        summary: 'Complete the same requirements in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F4,
              M32,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Sam Ro / Springing Leg Form Three',
                'Dham Toi Sah Ro / Springing Leg Form Four',
                'Dan Bon Yuk Bon / Dan Bon Six',
                'Dan Bon Chil Bon / Dan Bon Seven',
                'Chil Sung Il Ro',
                'Pyung Ahn Sa Dan / Pyung Four',
              ]),
              oneSteps(OS3),
              sd('Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              { type: 'breathing', title: 'Breathing Exercises', items: BREATHING_32 },
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Clinch and Takedowns — Underhook / Overhook Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Ground Fighting — Trap and Roll Escape',
                  text: 'From bottom mount, first break the attacker’s posture, then trap an arm and bridge and roll to top position, followed by strikes and standing up to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Side Pin Escape',
                  text: 'From a side pin (bottom of a side headlock), frame at the face, then walk and swing your own legs around, spinning to a top position. Escape the headlock using your frame and stand to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Technical Standup',
                  text: 'Demonstrate a technical standup on both sides, ideally using the free arm to create distance from your attacker.',
                },
              ]),
              SP,
              knowledge([
                qa('What are the 8 directions of attack?', 'If you look at the directions of a compass — North, South, East and West — then look at the points in between those points, e.g. North-East.'),
                qa('What is the purpose of muscle contraction and relaxation?', 'To generate movement by allowing muscles to shorten and lengthen, thereby pulling on bones and producing bodily motion. Muscles contract to create force and relax to return to their original position, enabling coordinated movement throughout the body.'),
                qa('What is upper wrist technique in Korean?', 'Son Mok Deung.'),
                qa('What is plier hand in Korean?', 'Jip Kye Shon.'),
                qa('What is one finger fist in Korean?', 'IL Ji Kwon.'),
              ]),
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F4,
              M32,
              list('hyungs', 'Hyungs (Forms)', [
                'Pyung Ahn Oh Dan / Pyung Five',
                'Jang Bong Hyung Il Bu / Staff Form One',
                'Jang Bong Hyung Ee Bu / Staff Form Two',
                'Bassai Dai',
                'Bassai Cho',
                'Knife Hyung #1 (16+ with parental consent)',
              ]),
              oneSteps(OS3),
              sd('Forearm neck choke', 'Front neck choke'),
              oneStepsSB(),
              { type: 'breathing', title: 'Breathing Exercises', items: BREATHING_32 },
              TER7,
              grappling('Yu Sul & Grappling Techniques', [
                {
                  title: 'Clinch and Takedowns — Underhook / Overhook Hip Throw',
                  text: 'With a partner, demonstrate a controlled standard hip throw from an underhook/overhook position, followed by strikes using knee-on-belly control.',
                },
                {
                  title: 'Ground Fighting — Trap and Roll Escape',
                  text: 'From bottom mount, first break the attacker’s posture, then trap an arm and bridge and roll to top position, followed by strikes and standing up to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Side Pin Escape',
                  text: 'From a side pin (bottom of a side headlock), frame at the face, then walk and swing your own legs around, spinning to a top position. Escape the headlock using your frame and stand to a defensive stance.',
                },
                {
                  title: 'Ground Fighting — Technical Standup',
                  text: 'Demonstrate a technical standup on both sides, ideally using the free arm to create distance from your attacker.',
                },
              ]),
              SP,
              knowledge([
                qa('What is solar plexus in Korean?', 'Myung Chi.'),
                qa('What is left and right side in Korean?', 'Wen Jok and O Rin Jok.'),
                qa('What is ready for kicking technique in Korean?', 'Bal Cha Ki Joon Bee.'),
                qa('What is “without count” in Korean?', 'Ku Ryung Op Shi.'),
                qa('What is jumping side kick in Korean?', 'E dan.'),
              ]),
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },

  '2to1': {
    id: '2to1',
    fromGup: 2,
    toGup: 1,
    sessions: 61,
    beltFrom: belt('Blue Belt', '#3b82f6'),
    beltTo: belt('Red Belt', '#dc2626'),
    uniformNote:
      'Students must be properly turned out in a clean, tidy uniform approved by the Union and have all membership requirements up to date.',
    pathwayNote:
      'Each assessment retains the Union’s practical grading requirements and the original grading order; the hyungs and general knowledge are divided into manageable sections. Students may also take the complete grading in one assessment.',
    options: [
      {
        id: 'a',
        label: 'Option A',
        title: '4 Stages',
        summary: 'Split the grading into four progressive assessments.',
        stages: [
          {
            label: 'Stage 1',
            subtitle: 'of 4',
            sections: [
              F4,
              M21,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Il Ro / Springing Leg Form One',
                'Dham Toi Ee Ro / Springing Leg Form Two',
                'Chil Sung Il Ro',
                'Dan Bon Yuk Bon / Dan Bon Six',
              ]),
              selection('Union One Steps', 'Candidate nominates their top 12 preferred techniques.'),
              selection('Soo Bahk Do One and Three Steps', 'Candidate performs all six techniques.'),
              selection('Passive Self Defence', 'Candidate nominates their top 6 preferred techniques.'),
              selection('Breathing Exercises', 'Candidate demonstrates the first three exercises.'),
              { type: 'grapplingSelections', title: 'Yusul and Grappling Techniques', items: ['Stand Up: top five preferred techniques', 'Clinch and Take Down: top five preferred techniques', 'Ground Fighting: top five preferred techniques'] },
              SP,
              knowledge([
                qa('How do you ensure the safety of students and others in the Do Jang?', SAFETY_ANSWER),
                qa('What do the blue and red belts represent?', BELT_RED_BLUE),
                qa('What is the purpose of meditation (Muk Nyum)?', MUK_NYUM),
              ]),
              B2,
            ],
          },
          {
            label: 'Stage 2',
            subtitle: 'of 4',
            sections: [
              F4,
              M21,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Sam Ro / Springing Leg Form Three',
                'Dan Bon Chil Bon / Dan Bon Seven',
                'Bassai Cho',
                'Jang Bong Hyung Il Bu / Staff Form One',
              ]),
              selection('Union One Steps', 'Candidate nominates their top 12 preferred techniques.'),
              selection('Soo Bahk Do One and Three Steps', 'Candidate performs all six techniques.'),
              selection('Passive Self Defence', 'Candidate nominates their top 6 preferred techniques.'),
              selection('Breathing Exercises', 'Candidate demonstrates the first three exercises.'),
              { type: 'grapplingSelections', title: 'Yusul and Grappling Techniques', items: ['Stand Up: top five preferred techniques', 'Clinch and Take Down: top five preferred techniques', 'Ground Fighting: top five preferred techniques'] },
              SP,
              knowledge([
                qa('What do the blue and red belts represent?', BELT_RED_BLUE),
                qa('What are the basic principles of Tang Soo Do?', FIVE_PRINCIPLES),
                qa('What are the main aims as laid down by the Constitution of WTSDU?', MAIN_AIMS),
              ]),
              B2,
            ],
          },
          {
            label: 'Stage 3',
            subtitle: 'of 4',
            sections: [
              F4,
              M21,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Sah Ro / Springing Leg Form Four',
                'Pyung Ahn Sa Dan / Pyung Four',
                'Bassai Dai',
                'Pyung Ahn Oh Dan / Pyung Five',
              ]),
              selection('Union One Steps', 'Candidate nominates their top 12 preferred techniques.'),
              selection('Soo Bahk Do One and Three Steps', 'Candidate performs all six techniques.'),
              selection('Passive Self Defence', 'Candidate nominates their top 6 preferred techniques.'),
              selection('Breathing Exercises', 'Candidate demonstrates the first three exercises.'),
              { type: 'grapplingSelections', title: 'Yusul and Grappling Techniques', items: ['Stand Up: top five preferred techniques', 'Clinch and Take Down: top five preferred techniques', 'Ground Fighting: top five preferred techniques'] },
              SP,
              knowledge([
                qa('What do the blue and red belts represent?', BELT_RED_BLUE),
                qa('What are the 5 virtues of Tang Soo Do?', VIRTUES),
                qa('What are the 7 values (plus indomitable spirit) of Tang Soo Do?', SEVEN_VALUES),
              ]),
              B2,
            ],
          },
          {
            label: 'Stage 4',
            subtitle: 'of 4',
            sections: [
              F4,
              M21,
              list('hyungs', 'Hyungs (Forms)', [
                'Jang Bong Hyung Ee Bu / Staff Form Two',
                'Lo Hai',
                'Naihanji Cho Dan',
                'Yuk Ro Cho Dan',
                'Knife Hyung #1 (16+ with parental consent)',
              ]),
              selection('Union One Steps', 'Candidate nominates their top 12 preferred techniques.'),
              selection('Soo Bahk Do One and Three Steps', 'Candidate performs all six techniques.'),
              selection('Passive Self Defence', 'Candidate nominates their top 6 preferred techniques.'),
              selection('Breathing Exercises', 'Candidate demonstrates the first three exercises.'),
              { type: 'grapplingSelections', title: 'Yusul and Grappling Techniques', items: ['Stand Up: top five preferred techniques', 'Clinch and Take Down: top five preferred techniques', 'Ground Fighting: top five preferred techniques'] },
              SP,
              knowledge([
                qa('What do the blue and red belts represent?', BELT_RED_BLUE),
                qa('What are the 5 Moo Do values?', MOO_DO_VALUES),
                qa('What are the 8 key concepts?', EIGHT_CONCEPTS),
              ]),
              B2,
            ],
          },
        ],
      },
      {
        id: 'b',
        label: 'Option B',
        title: '2 Halves',
        summary: 'Complete the same requirements in two halves.',
        stages: [
          {
            label: 'First Half',
            subtitle: '1 of 2',
            sections: [
              F4,
              M21,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Il Ro / Springing Leg Form One',
                'Dham Toi Ee Ro / Springing Leg Form Two',
                'Chil Sung Il Ro',
                'Dan Bon Yuk Bon / Dan Bon Six',
                'Dham Toi Sam Ro / Springing Leg Form Three',
                'Dan Bon Chil Bon / Dan Bon Seven',
                'Bassai Cho',
                'Jang Bong Hyung Il Bu / Staff Form One',
              ]),
              selection('Union One Steps', 'Candidate nominates their top 12 preferred techniques.'),
              selection('Soo Bahk Do One and Three Steps', 'Candidate performs all six techniques.'),
              selection('Passive Self Defence', 'Candidate nominates their top 6 preferred techniques.'),
              selection('Breathing Exercises', 'Candidate demonstrates the first three exercises.'),
              { type: 'grapplingSelections', title: 'Yusul and Grappling Techniques', items: ['Stand Up: top five preferred techniques', 'Clinch and Take Down: top five preferred techniques', 'Ground Fighting: top five preferred techniques'] },
              SP,
              knowledge([
                qa('How do you ensure the safety of students and others in the Do Jang?', SAFETY_ANSWER),
                qa('What do the blue and red belts represent?', BELT_RED_BLUE),
                qa('What is the purpose of meditation (Muk Nyum)?', MUK_NYUM),
                qa('What are the basic principles of Tang Soo Do?', FIVE_PRINCIPLES),
                qa('What are the main aims as laid down by the Constitution of WTSDU?', MAIN_AIMS),
              ]),
              B2,
            ],
          },
          {
            label: 'Second Half',
            subtitle: '2 of 2',
            sections: [
              F4,
              M21,
              list('hyungs', 'Hyungs (Forms)', [
                'Dham Toi Sah Ro / Springing Leg Form Four',
                'Pyung Ahn Sa Dan / Pyung Four',
                'Bassai Dai',
                'Pyung Ahn Oh Dan / Pyung Five',
                'Jang Bong Hyung Ee Bu / Staff Form Two',
                'Lo Hai',
                'Naihanji Cho Dan',
                'Yuk Ro Cho Dan',
                'Knife Hyung #1 (16+ with parental consent)',
              ]),
              selection('Union One Steps', 'Candidate nominates their top 12 preferred techniques.'),
              selection('Soo Bahk Do One and Three Steps', 'Candidate performs all six techniques.'),
              selection('Passive Self Defence', 'Candidate nominates their top 6 preferred techniques.'),
              selection('Breathing Exercises', 'Candidate demonstrates the first three exercises.'),
              { type: 'grapplingSelections', title: 'Yusul and Grappling Techniques', items: ['Stand Up: top five preferred techniques', 'Clinch and Take Down: top five preferred techniques', 'Ground Fighting: top five preferred techniques'] },
              SP,
              knowledge([
                qa('What do the blue and red belts represent?', BELT_RED_BLUE),
                qa('What are the 5 virtues of Tang Soo Do?', VIRTUES),
                qa('What are the 7 values (plus indomitable spirit) of Tang Soo Do?', SEVEN_VALUES),
                qa('What are the 5 Moo Do values?', MOO_DO_VALUES),
                qa('What are the 8 key concepts?', EIGHT_CONCEPTS),
              ]),
              B2,
            ],
          },
        ],
      },
    ],
    orderOfGrading,
  },
};

export const gradeOrder = [
  '10to9',
  '9to8',
  '8to7',
  '7to6',
  '6to5',
  '5to4',
  '4to3',
  '3to2',
  '2to1',
];
