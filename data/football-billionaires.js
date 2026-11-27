/* ==========================================================================
   GuessASAP Dataset — Global Footballers & Billionaires
   ========================================================================== */

(function () {
  window.GUESSASAP_PEOPLE = window.GUESSASAP_PEOPLE || [];

  const add = (name, categories, aliases, summary, clues) => {
    window.GUESSASAP_PEOPLE.push({ name, category: categories[0], categories, aliases, summary, clues });
  };

  // ==================== FOOTBALLERS ====================
  add('Lionel Messi', ['Footballers'], ['messi', 'leo messi', 'lionel andres messi'],
    'Argentine football icon, 2022 World Cup champion, and record 8-time Ballon d\'Or winner.', [
      'Male', '39 years old', '1.70 m (5\'7")', 'Professional Footballer', 'Argentine (Rosario, Argentina)',
      '2004 – Present', 'Record 8-time Ballon d\'Or winner and 2022 FIFA World Cup champion',
      'Spent 21 years at FC Barcelona before playing for PSG and Inter Miami',
      'All-time top scorer in La Liga history, famed for left-footed dribbling',
      'Iconic No. 10 nicknamed "La Pulga" (The Flea) (Initials: L. M.)'
    ]);

  add('Cristiano Ronaldo', ['Footballers'], ['ronaldo', 'cr7', 'cristiano'],
    'Portuguese superstar, 5-time Ballon d\'Or winner, and men\'s football\'s all-time top scorer.', [
      'Male', '41 years old', '1.87 m (6\'1.5")', 'Professional Footballer', 'Portuguese (Funchal, Madeira)',
      '2002 – Present', '5-time Ballon d\'Or winner and all-time men\'s top goalscorer in football',
      'Starred for Manchester United, Real Madrid, Juventus, and Al-Nassr',
      'Most-followed individual on Instagram and 5-time Champions League winner',
      'Iconic No. 7 known as "CR7" and for his "Siuuu" celebration (Initials: C. R.)'
    ]);

  add('Pelé', ['Footballers', 'History'], ['pele', 'edson arantes do nascimento'],
    'Brazilian legend and the only footballer in history to win three FIFA World Cups.', [
      'Male', 'Lived 82 years (1940 – 2022)', '1.73 m (5\'8")', 'Professional Footballer', 'Brazilian (Minas Gerais, Brazil)',
      '1956 – 1977', 'The only player in history to win three FIFA World Cups (1958, 1962, 1970)',
      'Spent most of his career at Santos FC before joining the New York Cosmos',
      'Born Edson Arantes do Nascimento; popularized "The Beautiful Game"',
      'Known globally by one name and titled "O Rei" (The King) (Initial: P.)'
    ]);

  add('Diego Maradona', ['Footballers', 'History'], ['maradona', 'diego armando maradona'],
    'Argentine midfield genius who led Argentina to glory at the 1986 World Cup.', [
      'Male', 'Lived 60 years (1960 – 2020)', '1.65 m (5\'5")', 'Footballer & Manager', 'Argentine (Buenos Aires, Argentina)',
      '1976 – 1997', 'Captained Argentina to victory at the 1986 FIFA World Cup',
      'Became a club deity at Napoli, winning their first two Serie A titles',
      'Scored both the "Hand of God" and "Goal of the Century" in one match',
      'Legendary Argentine No. 10 nicknamed "El Pibe de Oro" (Initials: D. M.)'
    ]);

  add('Kylian Mbappé', ['Footballers'], ['kylian mbappe', 'mbappe', 'kylian'],
    'Blistering French forward, 2018 World Cup winner, and Real Madrid star.', [
      'Male', '27 years old', '1.78 m (5\'10")', 'Professional Footballer', 'French (Paris / Bondy, France)',
      '2015 – Present', 'Won the 2018 World Cup at age 19 and scored a hat-trick in the 2022 Final',
      'Rose to stardom at Monaco and PSG before signing with Real Madrid',
      'All-time top scorer for Paris Saint-Germain with electric sprinting speed',
      'France captain famed for his folded-arms celebration (Initials: K. M.)'
    ]);

  add('Zinedine Zidane', ['Footballers'], ['zidane', 'zizou'],
    'French midfield maestro and three-time consecutive Champions League-winning manager.', [
      'Male', '54 years old', '1.85 m (6\'1")', 'Footballer & Football Manager', 'French (Marseille, France)',
      '1989 – 2006 (Player), 2014 – 2021 (Manager)', 'Won 1998 World Cup, 1998 Ballon d\'Or, and 3 straight UCLs as coach',
      'Played for Juventus and Real Madrid, scoring a legendary 2002 UCL Final volley',
      'Ended his playing career with a dramatic red card in the 2006 World Cup Final',
      'Elegant French playmaker nicknamed "Zizou" (Initials: Z. Z.)'
    ]);

  add('David Beckham', ['Footballers', 'Celebrities'], ['beckham'],
    'English free-kick specialist, cultural icon, and Inter Miami CF co-owner.', [
      'Male', '51 years old', '1.83 m (6\'0")', 'Footballer & Club Co-Owner', 'English (London, England)',
      '1992 – 2013', 'First English player to win league titles in four different countries',
      'Starred for Manchester United\'s "Class of \'92", Real Madrid, and LA Galaxy',
      'Co-owner of Inter Miami CF and married to former Spice Girl Victoria Adams',
      'Famed for curving free kicks — inspired "Bend It Like..." (Initials: D. B.)'
    ]);

  add('Erling Haaland', ['Footballers'], ['haaland', 'erling braut haaland'],
    'Prolific Norwegian striker who shattered the Premier League single-season scoring record.', [
      'Male', '26 years old', '1.95 m (6\'5")', 'Professional Footballer', 'Norwegian (Born in Leeds, England)',
      '2016 – Present', 'Set the single-season Premier League record with 36 goals in 2022–23',
      'Played for Red Bull Salzburg and Borussia Dortmund before Manchester City',
      'Son of former footballer Alf-Inge and renowned for clinical finishing',
      'Towering blond goal-machine nicknamed the "Cyborg" (Initials: E. H.)'
    ]);

  add('Neymar Jr.', ['Footballers'], ['neymar', 'neymar jr', 'neymar junior'],
    'Brazilian attacking star and Brazil\'s all-time leading men\'s international goalscorer.', [
      'Male', '34 years old', '1.75 m (5\'9")', 'Professional Footballer', 'Brazilian (São Paulo, Brazil)',
      '2009 – Present', 'Brazil\'s all-time top men\'s scorer and 2016 Olympic gold medalist',
      'Formed the "MSN" trio at FC Barcelona before a world-record €222M move to PSG',
      'Celebrated for dazzling street-style skills, rainbow flicks, and flair',
      'Brazilian forward known globally by his first name (Initials: N. J.)'
    ]);

  add('Ronaldinho', ['Footballers'], ['ronaldinho gaucho'],
    'Joyful Brazilian magician who won the 2002 World Cup and 2005 Ballon d\'Or.', [
      'Male', '46 years old', '1.82 m (5\'11.5")', 'Former Professional Footballer', 'Brazilian (Porto Alegre, Brazil)',
      '1998 – 2015', 'Won the 2002 FIFA World Cup, 2005 Ballon d\'Or, and 2006 Champions League',
      'Dazzled fans at Paris Saint-Germain, FC Barcelona, and AC Milan',
      'Earned a standing ovation from rival Real Madrid fans at the Bernabéu in 2005',
      'Always-smiling magician famous for no-look passes and the elastico (Initial: R.)'
    ]);

  add('Ronaldo Nazário', ['Footballers'], ['ronaldo nazario', 'r9', 'fenomeno', 'o fenomeno'],
    'Two-time World Cup winner and two-time Ballon d\'Or legend known as "O Fenômeno."', [
      'Male', '50 years old', '1.83 m (6\'0")', 'Former Professional Footballer', 'Brazilian (Rio de Janeiro, Brazil)',
      '1993 – 2011', 'Youngest Ballon d\'Or winner in history (at age 21) and 2-time World Cup champion',
      'Starred for PSV, Barcelona, Inter Milan, Real Madrid, and AC Milan',
      'Scored 8 goals to win the Golden Boot at the 2002 World Cup with a memorable triangle haircut',
      'Brazilian striker revered as "R9" and "El Fenómeno" (Initials: R. N.)'
    ]);

  add('Luka Modrić', ['Footballers'], ['luka modric', 'modric'],
    'Croatian midfield maestro who broke the Messi-Ronaldo Ballon d\'Or streak in 2018.', [
      'Male', '41 years old', '1.72 m (5\'7.5")', 'Professional Footballer', 'Croatian (Zadar, Croatia)',
      '2003 – Present', 'Won the 2018 Ballon d\'Or and led Croatia to the 2018 World Cup Final',
      'Won a record-tying 6 UEFA Champions League titles with Real Madrid',
      'Famous for his surgical outside-of-the-boot trivela passes',
      'Croatian captain and iconic Real Madrid No. 10 (Initials: L. M.)'
    ]);

  add('Mohamed Salah', ['Footballers'], ['mo salah', 'salah'],
    'Egyptian forward and Liverpool legend nicknamed the "Egyptian King."', [
      'Male', '34 years old', '1.75 m (5\'9")', 'Professional Footballer', 'Egyptian (Nagrig, Egypt)',
      '2010 – Present', 'Multiple Premier League Golden Boot winner and Liverpool\'s all-time Premier League top scorer',
      'Won the Champions League and Premier League with Liverpool after Roma and Chelsea',
      'Two-time African Footballer of the Year and national hero in Egypt',
      'Beloved at Anfield as "The Egyptian King" (Initials: M. S.)'
    ]);

  add('Kevin De Bruyne', ['Footballers'], ['de bruyne', 'kdb'],
    'Belgian midfield playmaker widely regarded as one of the Premier League\'s greatest passers.', [
      'Male', '35 years old', '1.81 m (5\'11")', 'Professional Footballer', 'Belgian (Drongen, Ghent)',
      '2008 – Present', 'Won six Premier League titles and a treble with Manchester City',
      'Holds the joint Premier League single-season assists record (20)',
      'Two-time PFA Players\' Player of the Year known for pinpoint long-range passing',
      'Belgian captain known by his three initials "KDB" (Initials: K. D. B.)'
    ]);

  add('Jude Bellingham', ['Footballers'], ['bellingham'],
    'English box-to-box sensation who starred at Borussia Dortmund and Real Madrid.', [
      'Male', '23 years old', '1.86 m (6\'1")', 'Professional Footballer', 'English (Stourbridge, England)',
      '2019 – Present', 'Won La Liga, Champions League, and La Liga Player of the Season in his debut Madrid year',
      'Had his No. 22 jersey retired by Birmingham City at age 17 before Dortmund and Madrid',
      'Scored an iconic last-minute overhead kick for England at Euro 2024',
      'Celebrates goals with outstretched arms wearing No. 5 at Madrid (Initials: J. B.)'
    ]);

  add('Vinícius Júnior', ['Footballers'], ['vinicius junior', 'vinicius jr', 'vini jr', 'vini'],
    'Electric Brazilian winger who scored in two UEFA Champions League finals for Real Madrid.', [
      'Male', '26 years old', '1.76 m (5\'9")', 'Professional Footballer', 'Brazilian (São Gonçalo, Rio de Janeiro)',
      '2017 – Present', 'Named FIFA Best Men\'s Player (2024) and scored in both the 2022 and 2024 UCL Finals',
      'Signed from Flamengo as a teenager and inherited the No. 7 shirt at Real Madrid',
      'Outspoken global advocate against racism in football',
      'Known to fans everywhere as "Vini Jr." (Initials: V. J.)'
    ]);

  add('Lamine Yamal', ['Footballers'], ['yamal'],
    'Spanish teenage prodigy who starred in Spain\'s UEFA Euro 2024 triumph.', [
      'Male', '19 years old', '1.80 m (5\'11")', 'Professional Footballer', 'Spanish (Esplugues de Llobregat, Catalonia)',
      '2023 – Present', 'Youngest player to appear, assist, score, and win a UEFA European Championship',
      'La Masia graduate who debuted for FC Barcelona\'s first team at age 15',
      'Won the Kopa Trophy and Golden Boy award as a 17-year-old',
      'Left-footed Barcelona wunderkind celebrating with "304" hand signs (Initials: L. Y.)'
    ]);

  add('Thierry Henry', ['Footballers'], ['henry'],
    'Arsenal\'s all-time top scorer, 1998 World Cup winner, and Invincibles icon.', [
      'Male', '49 years old', '1.88 m (6\'2")', 'Former Footballer & Pundit', 'French (Les Ulis, France)',
      '1994 – 2014', '4-time Premier League Golden Boot winner and unbeaten "Invincibles" star',
      'Starred for Arsenal, FC Barcelona (2009 treble), Monaco, and New York Red Bulls',
      'Has a bronze statue outside Emirates Stadium and is a witty CBS Sports pundit',
      'Famed for his trademark curved side-foot finish into the far corner (Initials: T. H.)'
    ]);

  add('Zlatan Ibrahimović', ['Footballers'], ['zlatan ibrahimovic', 'zlatan', 'ibrahimovic'],
    'Acrobatic Swedish striker known for bicycle kicks and larger-than-life confidence.', [
      'Male', '45 years old', '1.95 m (6\'5")', 'Former Professional Footballer', 'Swedish (Malmö, Sweden)',
      '1999 – 2023', 'Scored over 570 career goals and won league titles across four top European countries',
      'Played for Ajax, Juventus, Inter, Barcelona, AC Milan, PSG, and Manchester United',
      'Won the FIFA Puskás Award for an astonishing 30-yard overhead kick against England',
      'Black belt in taekwondo who famously speaks about himself in the third person (Initials: Z. I.)'
    ]);

  add('Andrés Iniesta', ['Footballers'], ['andres iniesta', 'iniesta'],
    'Silky Spanish midfielder who scored the winning goal in the 2010 FIFA World Cup Final.', [
      'Male', '42 years old', '1.71 m (5\'7")', 'Former Professional Footballer', 'Spanish (Fuentealbilla, Spain)',
      '2002 – 2024', 'Scored the 116th-minute extra-time winner in the 2010 World Cup Final',
      'Won 9 La Liga titles, 4 Champions Leagues, and 2 European Championships',
      'Formed football\'s legendary tiki-taka trio with Xavi and Sergio Busquets',
      'Nicknamed "El Ilusionista" (The Illusionist) (Initials: A. I.)'
    ]);

  add('Johan Cruyff', ['Footballers', 'History'], ['cruyff'],
    'Three-time Ballon d\'Or winner and pioneer of "Total Football."', [
      'Male', 'Lived 68 years (1947 – 2016)', '1.80 m (5\'11")', 'Footballer & Manager', 'Dutch (Amsterdam, Netherlands)',
      '1964 – 1984 (Player), 1985 – 1996 (Manager)', '3-time Ballon d\'Or winner who reshaped modern tactical football',
      'Starred for Ajax and FC Barcelona, later building Barça\'s "Dream Team" as manager',
      'Invented an iconic 180-degree feint turn showcased at the 1974 World Cup',
      'Iconic Dutch No. 14 whose name lives on in his famous "Turn" (Initials: J. C.)'
    ]);

  add('Franz Beckenbauer', ['Footballers', 'History'], ['beckenbauer', 'der kaiser'],
    'German sweeper legend who won the World Cup as both player and manager.', [
      'Male', 'Lived 78 years (1945 – 2024)', '1.81 m (5\'11")', 'Footballer & Manager', 'German (Munich, Germany)',
      '1964 – 1983 (Player), 1984 – 1996 (Manager)', 'Won the FIFA World Cup as captain (1974) and head coach (1990), plus 2 Ballon d\'Ors',
      'Invented the modern attacking sweeper (libero) role at Bayern Munich',
      'Won three straight European Cups with Bayern Munich from 1974 to 1976',
      'Revered across Germany as "Der Kaiser" (The Emperor) (Initials: F. B.)'
    ]);

  add('Paolo Maldini', ['Footballers'], ['maldini'],
    'One-club AC Milan defensive icon who won five European Cups / Champions Leagues.', [
      'Male', '58 years old', '1.86 m (6\'1")', 'Former Footballer & Sporting Director', 'Italian (Milan, Italy)',
      '1985 – 2009', 'Made 902 appearances for AC Milan and won 5 European Cups / Champions Leagues',
      'Spent all 25 professional seasons with AC Milan, which retired his No. 3 shirt',
      'Captained both AC Milan and Italy across four FIFA World Cups',
      'Widely regarded as the greatest defender in football history (Initials: P. M.)'
    ]);

  add('Gianluigi Buffon', ['Footballers'], ['buffon', 'gigi buffon'],
    'Legendary Italian goalkeeper who won the 2006 World Cup and played until age 45.', [
      'Male', '48 years old', '1.92 m (6\'3.5")', 'Former Football Goalkeeper', 'Italian (Carrara, Italy)',
      '1995 – 2023', '2006 FIFA World Cup winner and most-capped player in Italy\'s history (176)',
      'Starred for Parma, Juventus (10 Serie A titles), and Paris Saint-Germain',
      'Set the Serie A record of 974 consecutive minutes without conceding a goal',
      'Affectionately called "Gigi" and "Superman" in goal (Initials: G. B.)'
    ]);

  add('Karim Benzema', ['Footballers'], ['benzema', 'kb9'],
    'French striker who won the 2022 Ballon d\'Or and five Champions Leagues with Real Madrid.', [
      'Male', '38 years old', '1.85 m (6\'1")', 'Professional Footballer', 'French (Lyon, France)',
      '2004 – Present', 'Won the 2022 Ballon d\'Or and 5 UEFA Champions League titles',
      'Real Madrid\'s second all-time leading scorer after 14 seasons before Al-Ittihad',
      'Rose through Olympique Lyonnais and known for his bandaged right hand',
      'French No. 9 nicknamed "KB9" (Initials: K. B.)'
    ]);

  add('Robert Lewandowski', ['Footballers'], ['lewandowski', 'lewy'],
    'Polish goal-scoring machine who netted five goals in nine minutes.', [
      'Male', '38 years old', '1.85 m (6\'1")', 'Professional Footballer', 'Polish (Warsaw, Poland)',
      '2006 – Present', 'Two-time FIFA Best Men\'s Player and broke Gerd Müller\'s 41-goal Bundesliga record',
      'Starred for Borussia Dortmund, Bayern Munich, and FC Barcelona',
      'Famously scored 5 goals in just 8 minutes 59 seconds off the bench in 2015',
      'Poland\'s all-time top scorer nicknamed "Lewy" (Initials: R. L.)'
    ]);

  add('Harry Kane', ['Footballers'], ['kane'],
    'England\'s all-time leading goalscorer and prolific center-forward for Bayern Munich.', [
      'Male', '33 years old', '1.88 m (6\'2")', 'Professional Footballer', 'English (Walthamstow, London)',
      '2009 – Present', 'All-time top scorer for both England and Tottenham Hotspur; 2018 World Cup Golden Boot',
      'Won 3 Premier League Golden Boots and the 2024 European Golden Shoe at Bayern Munich',
      'Combines lethal finishing with deep-lying playmaking assists',
      'England national team captain wearing No. 9 (Initials: H. K.)'
    ]);

  add('Wayne Rooney', ['Footballers'], ['rooney'],
    'Manchester United\'s all-time top goalscorer and five-time Premier League champion.', [
      'Male', '41 years old', '1.76 m (5\'9")', 'Former Footballer & Manager', 'English (Liverpool, England)',
      '2002 – 2021', 'Scored 253 goals for Manchester United — the club\'s all-time record',
      'Burst onto the scene at Everton at age 16 before 13 trophy-laden years at Old Trafford',
      'Scored an unforgettable Manchester derby bicycle kick in 2011',
      'Tenacious English striker who wore No. 10 for United and England (Initials: W. R.)'
    ]);

  add('Pep Guardiola', ['Footballers'], ['guardiola', 'pep'],
    'Mastermind Spanish manager who won trebles with both Barcelona and Manchester City.', [
      'Male', '55 years old', '1.80 m (5\'11")', 'Football Manager & Former Player', 'Spanish (Santpedor, Catalonia)',
      '1990 – 2006 (Player), 2007 – Present (Manager)', 'Only manager to win two European continental trebles and 4 straight Premier Leagues',
      'Managed FC Barcelona, Bayern Munich, and Manchester City to 35+ major trophies',
      'Disciple of Johan Cruyff who perfected modern positional play',
      'Intense touchline tactician known simply as "Pep" (Initials: P. G.)'
    ]);

  add('Alex Ferguson', ['Footballers'], ['sir alex ferguson', 'ferguson', 'fergie'],
    'Most decorated manager in football history during 26 years at Manchester United.', [
      'Male', '84 years old', '1.80 m (5\'11")', 'Former Football Manager', 'Scottish (Glasgow, Scotland)',
      '1974 – 2013', 'Won 49 career trophies including 13 Premier League titles and 2 Champions Leagues',
      'Led Aberdeen to European glory before transforming Manchester United (1986–2013)',
      'Orchestrated the 1999 treble with two injury-time goals in Barcelona',
      'Famous for his watch-tapping "Fergie Time" and chewing gum on the touchline (Initials: A. F.)'
    ]);

  add('Marta', ['Footballers'], ['marta vieira da silva'],
    'Six-time FIFA World Player of the Year and all-time top World Cup goalscorer.', [
      'Female', '40 years old', '1.63 m (5\'4")', 'Professional Footballer', 'Brazilian (Dois Riachos, Alagoas)',
      '2000 – Present', '6-time FIFA World Player of the Year and record 17 FIFA World Cup goals',
      'Captained Brazil across six World Cups and won three Olympic silver medals',
      'FIFA created the annual "Marta Award" in 2024 for the best goal in women\'s football',
      'Brazilian icon affectionately called "Pelé with Skirts" (Initial: M.)'
    ]);

  add('Aitana Bonmatí', ['Footballers'], ['aitana bonmati', 'bonmati'],
    'Multiple Ballon d\'Or Féminin winner and midfield engine for Barcelona and Spain.', [
      'Female', '28 years old', '1.62 m (5\'4")', 'Professional Footballer', 'Spanish (Sant Pere de Ribes, Catalonia)',
      '2016 – Present', 'Won back-to-back Ballon d\'Or Féminin awards and the 2023 Women\'s World Cup Golden Ball',
      'La Masia product who led FC Barcelona Femení to multiple UEFA Champions League titles',
      'Named Laureus World Sportswoman of the Year in 2024',
      'Spanish No. 14 playmaker often compared to Xavi and Iniesta (Initials: A. B.)'
    ]);

  add('Didier Drogba', ['Footballers'], ['drogba'],
    'Ivorian Chelsea legend famous for clutch goals in cup finals and peace activism.', [
      'Male', '48 years old', '1.89 m (6\'2.5")', 'Former Footballer & Humanitarian', 'Ivorian (Abidjan, Ivory Coast)',
      '1998 – 2018', 'Scored 10 goals in 10 cup finals for Chelsea, including the 2012 UCL equalizer & winning penalty',
      'Won 4 Premier League titles and 2 African Footballer of the Year awards',
      'Credited with helping broker a ceasefire in Ivory Coast\'s civil war in 2005',
      'Towering Chelsea No. 11 revered as "King Didier" (Initials: D. D.)'
    ]);

  add('Son Heung-min', ['Footballers'], ['heung min son', 'sonny', 'son'],
    'South Korean forward, Puskás Award winner, and first Asian Premier League Golden Boot winner.', [
      'Male', '34 years old', '1.83 m (6\'0")', 'Professional Footballer', 'South Korean (Chuncheon, South Korea)',
      '2010 – Present', 'First Asian player to win the Premier League Golden Boot (2021–22)',
      'Starred for Hamburger SV, Bayer Leverkusen, and captained Tottenham Hotspur',
      'Won the 2020 FIFA Puskás Award for a breathtaking solo goal from his own penalty area',
      'Two-footed South Korean icon famous for his camera-shutter celebration (Initials: S. H.)'
    ]);

  add('Sergio Ramos', ['Footballers'], ['ramos'],
    'Goal-scoring Spanish center-back who won the World Cup, two Euros, and four Champions Leagues.', [
      'Male', '40 years old', '1.84 m (6\'0.5")', 'Professional Footballer', 'Spanish (Camas, Seville)',
      '2004 – Present', 'Won 1 World Cup, 2 Euros, and 4 Champions Leagues; scored 100+ career club goals as a defender',
      'Captained Real Madrid and Spain, famously heading a 92:48 equalizer in the 2014 UCL Final',
      'Played for Sevilla, Real Madrid, and Paris Saint-Germain',
      'Fierce tattooed Spanish No. 4 defender (Initials: S. R.)'
    ]);

  // ==================== BILLIONAIRES ====================
  add('Elon Musk', ['Billionaires'], ['musk', 'elon'],
    'Tech billionaire leading Tesla, SpaceX, xAI, and X.', [
      'Male', '55 years old', '1.88 m (6\'2")', 'Tech Entrepreneur & Business Magnate', 'South African-born (Pretoria; US & Canadian citizen)',
      '1995 – Present', 'Pioneered private reusable orbital rockets and mass-market electric cars',
      'CEO of Tesla and SpaceX; owner of X (formerly Twitter) and founder of xAI',
      'Early co-founder of Zip2 and X.com, which merged into PayPal',
      'Champions colonizing Mars with Starship rockets (Initials: E. M.)'
    ]);

  add('Jeff Bezos', ['Billionaires'], ['bezos', 'jeffrey bezos'],
    'Founder of Amazon and aerospace company Blue Origin.', [
      'Male', '62 years old', '1.71 m (5\'7")', 'Business Magnate & Aerospace Founder', 'American (Albuquerque, New Mexico)',
      '1994 – Present', 'Grew a 1994 garage online bookstore into a global retail and cloud empire',
      'Founder and executive chairman of Amazon; founder of Blue Origin',
      'Bought The Washington Post in 2013 and flew to space aboard New Shepard in 2021',
      'Built the e-commerce giant named after a South American river (Initials: J. B.)'
    ]);

  add('Bill Gates', ['Billionaires'], ['gates', 'william gates'],
    'Co-founder of Microsoft and global health philanthropist.', [
      'Male', '71 years old', '1.77 m (5\'9.5")', 'Software Pioneer, Billionaire & Philanthropist', 'American (Seattle, Washington)',
      '1975 – Present', 'Helped spark the PC revolution and topped Forbes\' richest list for 18 years',
      'Co-founded Microsoft with Paul Allen and built the Windows ecosystem',
      'Left Harvard early and went on to create one of the world\'s largest charities',
      'Microsoft co-founder behind the Gates Foundation (Initials: B. G.)'
    ]);

  add('Warren Buffett', ['Billionaires'], ['warren buffet', 'buffett', 'buffet'],
    'Legendary value investor and longtime leader of Berkshire Hathaway.', [
      'Male', '96 years old', '1.78 m (5\'10")', 'Investor & Business Magnate', 'American (Omaha, Nebraska)',
      '1951 – Present', 'Widely regarded as the most successful value investor in modern history',
      'Longtime Chairman and leader of conglomerate Berkshire Hathaway',
      'Still lives in the house he bought in 1958 and pledged 99% of his wealth to charity',
      'Famous for Cherry Coke and called the "Oracle of Omaha" (Initials: W. B.)'
    ]);

  add('Mark Zuckerberg', ['Billionaires'], ['zuckerberg', 'zuck'],
    'Co-founder of Facebook and CEO of Meta Platforms.', [
      'Male', '42 years old', '1.71 m (5\'7")', 'Tech Entrepreneur & CEO', 'American (White Plains, New York)',
      '2004 – Present', 'Became the world\'s youngest self-made billionaire at age 23 in 2008',
      'Co-founded Facebook in a Harvard dorm room; CEO of Meta Platforms',
      'Acquired Instagram and WhatsApp, and trains in Brazilian jiu-jitsu',
      'His startup story inspired The Social Network (Initials: M. Z.)'
    ]);

  add('Oprah Winfrey', ['Billionaires', 'Celebrities'], ['oprah', 'winfrey'],
    'Groundbreaking talk show host, philanthropist, and billionaire media mogul.', [
      'Female', '72 years old', '1.69 m (5\'6.5")', 'Talk Show Host, Media Mogul & Billionaire', 'American (Kosciusko, Mississippi)',
      '1973 – Present', 'North America\'s first Black multi-billionaire and Medal of Freedom honoree',
      'Hosted the highest-rated daytime talk show in U.S. history for 25 seasons',
      'Founded Harpo Productions, OWN network, and an influential Book Club',
      'Iconic for "You get a car! Everybody gets a car!" (Initials: O. W.)'
    ]);

  add('Steve Jobs', ['Billionaires', 'History'], ['steven jobs', 'jobs'],
    'Co-founder of Apple who reshaped personal computers, music, film, and smartphones.', [
      'Male', 'Lived 56 years (1955 – 2011)', '1.88 m (6\'2")', 'Tech Visionary, Co-Founder & CEO', 'American (San Francisco, California)',
      '1976 – 2011', 'Transformed personal computing, digital music, animation, and mobile phones',
      'Co-founded Apple and NeXT; became majority shareholder of Pixar',
      'Famed for black mock turtlenecks, jeans, and minimalist keynotes',
      'Unveiled the iPhone in 2007 with "One more thing..." (Initials: S. J.)'
    ]);

  add('Jensen Huang', ['Billionaires'], ['huang', 'jen hsun huang'],
    'Co-founder and CEO of NVIDIA, powering the global artificial intelligence era.', [
      'Male', '63 years old', '1.70 m (5\'7")', 'Electrical Engineer, Tech CEO & Billionaire', 'Taiwanese-American (Tainan, Taiwan)',
      '1984 – Present', 'Led his chipmaker to become a multi-trillion-dollar backbone of modern AI',
      'Co-founder and CEO of NVIDIA since 1993',
      'Co-founded the company at a Denny\'s diner and has its logo tattooed on his arm',
      'Instantly recognizable on stage in his signature black leather jacket (Initials: J. H.)'
    ]);

  add('Bernard Arnault', ['Billionaires'], ['arnault'],
    'French luxury titan and Chairman & CEO of LVMH.', [
      'Male', '77 years old', '1.85 m (6\'1")', 'Luxury Goods Magnate & Art Collector', 'French (Roubaix, France)',
      '1971 – Present', 'Repeatedly ranked Europe\'s wealthiest person and world\'s richest billionaire',
      'Chairman and CEO of LVMH, overseeing more than 75 luxury houses',
      'His empire includes Louis Vuitton, Dior, Tiffany & Co., and Moët & Chandon',
      'Known in business circles as the "Wolf in Cashmere" (Initials: B. A.)'
    ]);

  add('Larry Ellison', ['Billionaires'], ['ellison'],
    'Co-founder of Oracle Corporation and one of the world\'s wealthiest tech pioneers.', [
      'Male', '82 years old', '1.91 m (6\'3")', 'Tech Executive & Billionaire', 'American (New York City / Chicago)',
      '1977 – Present', 'Built one of the world\'s largest enterprise database and cloud companies',
      'Co-founded Oracle Corporation; owns 98% of the Hawaiian island of Lana\'i',
      'Passionate sailor whose team won the America\'s Cup twice',
      'Longtime Oracle CTO and Chairman (Initials: L. E.)'
    ]);

  add('Larry Page', ['Billionaires'], ['page'],
    'Co-founder of Google and inventor of the PageRank search algorithm.', [
      'Male', '53 years old', '1.80 m (5\'11")', 'Computer Scientist & Tech Co-Founder', 'American (Lansing, Michigan)',
      '1998 – Present', 'Co-created the search engine that organized the world\'s information',
      'Co-founded Google with Sergey Brin at Stanford University; former CEO of Alphabet',
      'His surname inspired the famous "PageRank" link-analysis algorithm',
      'Co-creator of Google alongside Sergey Brin (Initials: L. P.)'
    ]);

  add('Sergey Brin', ['Billionaires'], ['brin'],
    'Russian-born American computer scientist who co-founded Google.', [
      'Male', '53 years old', '1.73 m (5\'8")', 'Computer Scientist & Tech Co-Founder', 'American (Born in Moscow, Soviet Union)',
      '1998 – Present', 'Co-founded Google in 1998, transforming global internet search and AI',
      'Former President of Alphabet Inc. and champion of Google X moonshots',
      'Emigrated from the Soviet Union to Maryland at age six',
      'Co-founder of Google alongside Larry Page (Initials: S. B.)'
    ]);

  add('Tim Cook', ['Billionaires'], ['cook'],
    'Operations mastermind and CEO who led Apple past a $3 trillion valuation.', [
      'Male', '66 years old', '1.91 m (6\'3")', 'Business Executive & Tech CEO', 'American (Mobile, Alabama)',
      '1982 – Present', 'Grew Apple\'s market capitalization from ~$350B to over $3 trillion as CEO',
      'Succeeded Steve Jobs in 2011; launched Apple Watch, AirPods, and Apple Silicon',
      'First openly gay CEO of a Fortune 500 company',
      'Longtime CEO of Apple Inc. (Initials: T. C.)'
    ]);

  add('Satya Nadella', ['Billionaires', 'Indian'], ['nadella'],
    'Indian-American Chairman and CEO who led Microsoft\'s cloud and AI resurgence.', [
      'Male', '59 years old', '1.75 m (5\'9")', 'Business Executive & Tech CEO', 'Indian-American (Hyderabad, India)',
      '1992 – Present', 'Revitalized Microsoft into a multi-trillion-dollar cloud and AI powerhouse',
      'Became CEO of Microsoft in 2014; championed Azure, GitHub, and OpenAI partnerships',
      'Studied electrical engineering at Manipal Institute of Technology in Karnataka',
      'Author of Hit Refresh and CEO of Microsoft (Initials: S. N.)'
    ]);

  add('Sundar Pichai', ['Billionaires', 'Indian'], ['pichai', 'pichai sundararajan'],
    'Indian-American CEO of Google and its parent company Alphabet.', [
      'Male', '54 years old', '1.80 m (5\'11")', 'Business Executive & Tech CEO', 'Indian-American (Madurai, Tamil Nadu)',
      '2004 – Present', 'Spearheaded Google Chrome and Android before becoming CEO of Google and Alphabet',
      'Graduated from IIT Kharagpur, Stanford University, and Wharton',
      'Guided Google into the Gemini AI era as CEO of Alphabet since 2019',
      'Mild-mannered Madurai-born chief executive of Google (Initials: S. P.)'
    ]);

  add('Jack Ma', ['Billionaires'], ['ma yun'],
    'Former English teacher who founded Chinese e-commerce giant Alibaba Group.', [
      'Male', '62 years old', '1.55 m (5\'1")', 'Business Magnate & Philanthropist', 'Chinese (Hangzhou, Zhejiang)',
      '1995 – Present', 'Built Alibaba into one of the world\'s largest e-commerce ecosystems',
      'Co-founded Alibaba Group, Taobao, Tmall, and Ant Group / Alipay',
      'Famously rejected from dozens of jobs, including KFC, before founding Alibaba',
      'Charismatic Chinese internet pioneer born Ma Yun (Initials: J. M.)'
    ]);

  add('Sam Altman', ['Billionaires'], ['altman'],
    'Entrepreneur and CEO of OpenAI who sparked the generative AI wave with ChatGPT.', [
      'Male', '41 years old', '1.73 m (5\'8")', 'Tech Entrepreneur & AI Executive', 'American (Chicago / St. Louis)',
      '2005 – Present', 'Led the launch of ChatGPT, the fastest-growing consumer app in history',
      'CEO of OpenAI and former president of startup accelerator Y Combinator',
      'Co-founded Loopt at age 19 and invests in nuclear fusion company Helion',
      'Prominent Silicon Valley face of OpenAI (Initials: S. A.)'
    ]);

  add('Richard Branson', ['Billionaires', 'Celebrities'], ['branson', 'sir richard branson'],
    'Adventurous British billionaire founder of the Virgin Group empire.', [
      'Male', '76 years old', '1.80 m (5\'11")', 'Entrepreneur & Adventurer', 'British (London, England)',
      '1966 – Present', 'Built over 400 companies under the Virgin brand across music, airlines, and space',
      'Founded Virgin Records, Virgin Atlantic, and spaceflight company Virgin Galactic',
      'Flew to the edge of space in 2021 and attempted hot-air balloon world records',
      'Knighted British mogul who owns Necker Island (Initials: R. B.)'
    ]);

  add('Walt Disney', ['Billionaires', 'History'], ['disney', 'walter disney'],
    'Animation pioneer who created Mickey Mouse and won a record 26 Academy Awards.', [
      'Male', 'Lived 65 years (1901 – 1966)', '1.78 m (5\'10")', 'Animator, Film Producer & Entrepreneur', 'American (Chicago, Illinois)',
      '1919 – 1966', 'Holds the all-time record of 26 Academy Awards from 59 nominations',
      'Created Mickey Mouse, Snow White, Pinocchio, and opened Disneyland in 1955',
      'Originally voiced Mickey Mouse himself in Steamboat Willie (1928)',
      'Visionary whose signature script logo tops a global entertainment empire (Initials: W. D.)'
    ]);

  add('Henry Ford', ['Billionaires', 'History'], ['ford'],
    'American industrialist who popularized the assembly line and the Model T automobile.', [
      'Male', 'Lived 83 years (1863 – 1947)', '1.78 m (5\'10")', 'Industrialist & Business Magnate', 'American (Greenfield Township, Michigan)',
      '1896 – 1945', 'Revolutionized manufacturing with moving assembly lines and the $5 workday',
      'Founded Ford Motor Company and produced over 15 million Model T cars',
      'Made automobile ownership affordable for the American middle class',
      'Quipped buyers could have any color "so long as it is black" (Initials: H. F.)'
    ]);

  add('John D. Rockefeller', ['Billionaires', 'History'], ['rockefeller', 'john rockefeller'],
    'Standard Oil founder widely considered the wealthiest American in modern history.', [
      'Male', 'Lived 97 years (1839 – 1937)', '1.80 m (5\'11")', 'Oil Magnate & Philanthropist', 'American (Richford, New York)',
      '1863 – 1937', 'Became the first American billionaire, controlling 90% of U.S. oil refining',
      'Co-founded Standard Oil and funded the University of Chicago and Rockefeller Foundation',
      'Standard Oil\'s 1911 breakup birthed ExxonMobil, Chevron, and Amoco',
      'Gilded Age titan whose surname is synonymous with immense wealth (Initials: J. D. R.)'
    ]);

  add('Michael Bloomberg', ['Billionaires', 'World Leaders'], ['bloomberg'],
    'Financial data billionaire and three-term Mayor of New York City.', [
      'Male', '84 years old', '1.73 m (5\'8")', 'Business Magnate, Politician & Philanthropist', 'American (Boston, Massachusetts)',
      '1966 – Present', 'Built Bloomberg L.P. terminals and served 12 years as Mayor of New York City',
      'Donated over $18 billion to public health, climate, and Johns Hopkins University',
      'Ran for the 2020 Democratic presidential nomination',
      'Founder of the ubiquitous Wall Street financial terminal bearing his name (Initials: M. B.)'
    ]);

  add('MacKenzie Scott', ['Billionaires'], ['mackenzie bezos', 'scott'],
    'American novelist and one of the most prolific philanthropists in history.', [
      'Female', '56 years old', '1.73 m (5\'8")', 'Novelist & Philanthropist', 'American (San Francisco, California)',
      '1994 – Present', 'Donated over $19 billion in unrestricted grants to more than 2,400 nonprofits',
      'Early employee at Amazon and American Book Award-winning author of The Testing of Luther Albright',
      'Signed the Giving Pledge to give away at least half of her fortune',
      'Founded Yield Giving to distribute billions with no strings attached (Initials: M. S.)'
    ]);

  add('Jay-Z', ['Billionaires', 'Celebrities'], ['jay z', 'shawn carter', 'hov'],
    'Hip-hop\'s first billionaire, 24-time Grammy winner, and Roc Nation founder.', [
      'Male', '56 years old', '1.88 m (6\'2")', 'Rapper, Record Executive & Billionaire', 'American (Brooklyn, New York)',
      '1986 – Present', 'First hip-hop artist named a billionaire by Forbes; 24 Grammy Awards',
      'Released Reasonable Doubt, The Blueprint, and The Black Album',
      'Founded Roc-A-Fella Records, Roc Nation, and married Beyoncé',
      'Brooklyn mogul born Shawn Carter, nicknamed "Hov" (Initials: J. Z.)'
    ]);

  add('George Lucas', ['Billionaires', 'Actors'], ['lucas'],
    'Creator of Star Wars and Indiana Jones who pioneered modern visual effects.', [
      'Male', '82 years old', '1.68 m (5\'6")', 'Filmmaker & Entrepreneur', 'American (Modesto, California)',
      '1967 – Present', 'Created Star Wars and sold Lucasfilm to Disney for $4.05 billion in 2012',
      'Founded Industrial Light & Magic (ILM), Skywalker Sound, and THX',
      'His computer division spun off to become Pixar Animation Studios',
      'Bearded filmmaker who introduced the world to Jedi and lightsabers (Initials: G. L.)'
    ]);

  add('Steve Ballmer', ['Billionaires'], ['ballmer'],
    'High-energy former Microsoft CEO and owner of the Los Angeles Clippers.', [
      'Male', '70 years old', '1.96 m (6\'5")', 'Business Executive & Sports Team Owner', 'American (Detroit, Michigan)',
      '1980 – Present', 'Microsoft\'s 30th employee who served as CEO from 2000 to 2014',
      'Bought the NBA\'s Los Angeles Clippers for $2B and built the high-tech Intuit Dome',
      'Harvard classmate of Bill Gates who grew Microsoft\'s annual revenue over 300%',
      'Famous for his viral sweaty "Developers! Developers!" stage chant (Initials: S. B.)'
    ]);

  add('Andrew Carnegie', ['Billionaires', 'History'], ['carnegie'],
    'Scottish-American steel magnate who gave away 90% of his fortune to build libraries.', [
      'Male', 'Lived 83 years (1835 – 1919)', '1.60 m (5\'3")', 'Industrialist & Philanthropist', 'Scottish-American (Dunfermline, Scotland)',
      '1853 – 1919', 'Built Carnegie Steel before selling it to J.P. Morgan for $480M in 1901',
      'Funded over 2,500 free public libraries worldwide plus Carnegie Hall and CMU',
      'Wrote the famous 1889 essay "The Gospel of Wealth"',
      'Gilded Age titan who declared "The man who dies rich dies disgraced" (Initials: A. C.)'
    ]);

  add('Amancio Ortega', ['Billionaires'], ['ortega'],
    'Reclusive Spanish billionaire who founded Zara and fashion group Inditex.', [
      'Male', '90 years old', '1.75 m (5\'9")', 'Fashion Magnate & Billionaire', 'Spanish (Busdongo de Arbas, León)',
      '1963 – Present', 'Pioneered fast fashion and briefly ranked as the wealthiest person on Earth',
      'Co-founded Zara and Inditex (Pull&Bear, Massimo Dutti, Bershka)',
      'Started as a teenage shirt-store delivery boy in A Coruña, Spain',
      'Low-profile Spanish billionaire behind the global brand Zara (Initials: A. O.)'
    ]);
})();
