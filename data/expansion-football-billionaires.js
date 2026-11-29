/* ==========================================================================
   GuessASAP Expansion Dataset — Footballers & Billionaires (65 entries)
   ========================================================================== */

(function () {
  window.GUESSASAP_PEOPLE = window.GUESSASAP_PEOPLE || [];
  const add = (name, categories, aliases, summary, clues, difficulty) => {
    window.GUESSASAP_PEOPLE.push({ name, category: categories[0], categories, aliases, summary, clues, difficulty });
  };

  // ==================== EASY FOOTBALLERS (13) ====================

  add('José Mourinho', ['Footballers'], ['jose mourinho', 'mourinho', 'the special one'],
    'Charismatic Portuguese football manager who won Champions League titles with Porto and Inter Milan.', [
      'Male', '63 years old', '1.74 m (5\'8.5")', 'Football Manager', 'Portuguese (Setúbal, Portugal)',
      '1987 – Present', 'First manager to win all three UEFA club competitions (UCL, Europa League, Conference League)',
      'Led FC Porto (2004) and Inter Milan (2010) to UEFA Champions League glory; managed Chelsea and Real Madrid',
      'Began his top-level journey as a translator for Bobby Robson at Sporting CP and FC Barcelona',
      'Fierce touchline tactician who famously declared himself "The Special One" (Initials: J. M.)'
    ], 'easy');

  add('Jürgen Klopp', ['Footballers'], ['jurgen klopp', 'klopp', 'kloppo'],
    'High-energy German football manager who led Borussia Dortmund and Liverpool to major titles.', [
      'Male', '59 years old', '1.91 m (6\'3")', 'Football Manager & Former Footballer', 'German (Stuttgart, Germany)',
      '1990 – 2001 (Player), 2001 – Present (Manager)', 'Ended Liverpool\'s 30-year English top-flight title drought in 2020 and won the 2019 Champions League',
      'Transformed Borussia Dortmund and Liverpool with his intense "gegenpressing" style',
      'Worked as Red Bull\'s Head of Global Soccer before taking over the Germany national team in 2026',
      'Bearded, fist-pumping boss famous for "heavy metal football" and "The Normal One" (Initials: J. K.)'
    ], 'easy');

  add('Carlo Ancelotti', ['Footballers'], ['ancelotti', 'don carlo', 'carletto'],
    'Record-setting Italian football manager with five UEFA Champions League titles and league crowns in all five top European leagues.', [
      'Male', '67 years old', '1.79 m (5\'10.5")', 'Football Manager & Former Footballer', 'Italian (Reggiolo, Italy)',
      '1976 – 1992 (Player), 1995 – Present (Manager)', 'Only manager to win league titles in all five major European leagues and a record 5 Champions Leagues',
      'Managed AC Milan, Chelsea, PSG, Bayern Munich, Real Madrid, and the Brazil national team',
      'Also won two European Cups as a midfielder for Arrigo Sacchi\'s legendary AC Milan side',
      'Calm, gum-chewing Italian tactician famous for raising one eyebrow, nicknamed "Don Carlo" (Initials: C. A.)'
    ], 'easy');

  add('Kaká', ['Footballers'], ['kaka', 'ricardo kaka', 'ricardo izecson dos santos leite'],
    'Graceful Brazilian attacking midfielder who won the 2002 World Cup and the 2007 Ballon d\'Or.', [
      'Male', '44 years old', '1.86 m (6\'1")', 'Former Professional Footballer', 'Brazilian (Gama, Federal District, Brazil)',
      '2001 – 2017', 'Won the 2007 Ballon d\'Or, 2002 FIFA World Cup, and 2007 UEFA Champions League',
      'Starred for AC Milan, Real Madrid, São Paulo, and Orlando City',
      'Was the last player to win the Ballon d\'Or before the decade-long Messi-Ronaldo duopoly began',
      'Gliding Brazilian playmaker known by his childhood nickname and skyward finger-pointing celebration (Initial: K.)'
    ], 'easy');

  add('Xavi Hernández', ['Footballers'], ['xavi', 'xavi hernandez', 'hernandez'],
    'Masterful Spanish midfield conductor who anchored Barcelona\'s tiki-taka dynasty and Spain\'s golden era.', [
      'Male', '46 years old', '1.70 m (5\'7")', 'Football Manager & Former Footballer', 'Spanish (Terrassa, Catalonia)',
      '1998 – 2019 (Player), 2019 – Present (Manager)', 'Won the 2010 World Cup, two European Championships, and four UEFA Champions Leagues',
      'Made 767 appearances for FC Barcelona and later returned to manage the club to the 2022–23 La Liga title',
      'Named Player of the Tournament at UEFA Euro 2008 for orchestrating Spain\'s passing revolution',
      'Legendary Barcelona No. 6 and midfield partner of Andrés Iniesta (Initials: X. H.)'
    ], 'easy');

  add('Luis Suárez', ['Footballers'], ['luis suarez', 'suarez', 'el pistolero'],
    'Fiercely clinical Uruguayan striker and Uruguay\'s all-time leading goalscorer.', [
      'Male', '39 years old', '1.82 m (5\'11.5")', 'Professional Footballer', 'Uruguayan (Salto, Uruguay)',
      '2005 – Present', 'Won two European Golden Shoes, the 2011 Copa América, and the 2015 Champions League',
      'Starred for Ajax, Liverpool, FC Barcelona (forming the "MSN" trio), Atlético Madrid, and Inter Miami',
      'Notorious for a 2010 World Cup goal-line handball against Ghana and three on-pitch biting bans',
      'Relentless Uruguayan No. 9 nicknamed "El Pistolero" (Initials: L. S.)'
    ], 'easy');

  add('Gareth Bale', ['Footballers'], ['bale'],
    'Explosive Welsh winger who won five UEFA Champions League titles with Real Madrid.', [
      'Male', '37 years old', '1.85 m (6\'1")', 'Former Professional Footballer', 'Welsh (Cardiff, Wales)',
      '2006 – 2023', 'Wales\'s all-time top scorer who led his nation to Euro 2016 semifinals and its first World Cup since 1958',
      'Transitioned from left-back to superstar forward at Tottenham Hotspur before joining Real Madrid for a then-world-record fee',
      'Scored an unforgettable overhead bicycle kick in the 2018 Champions League Final against Liverpool',
      'Avid golfer famous for his heart-hand celebration and "Wales. Golf. Madrid." banner (Initials: G. B.)'
    ], 'easy');

  add('Manuel Neuer', ['Footballers'], ['neuer'],
    'Revolutionary German goalkeeper who redefined the modern "sweeper-keeper" role.', [
      'Male', '40 years old', '1.93 m (6\'4")', 'Professional Footballer', 'German (Gelsenkirchen, Germany)',
      '2005 – Present', 'Won the 2014 FIFA World Cup Golden Glove, two UEFA Champions Leagues, and 11+ Bundesliga titles',
      'Captained both FC Bayern Munich and the Germany national team after emerging at Schalke 04',
      'Finished third in the 2014 Ballon d\'Or voting, rare for a goalkeeper',
      'Towering German No. 1 famous for rushing far outside his penalty box to sweep up danger (Initials: M. N.)'
    ], 'easy');

  add('Toni Kroos', ['Footballers'], ['kroos'],
    'Metronomic German midfielder who won a record-tying six UEFA Champions League titles.', [
      'Male', '36 years old', '1.83 m (6\'0")', 'Former Professional Footballer', 'German (Greifswald, Germany)',
      '2007 – 2024', 'Won the 2014 FIFA World Cup and six UEFA Champions League trophies with Bayern Munich and Real Madrid',
      'Formed Real Madrid\'s iconic midfield trio alongside Luka Modrić and Casemiro',
      'Famously wore the exact same discontinued model of white Adidas Adipure 11Pro boots for over a decade',
      'Ice-cool German passing sniper who retired at the top in 2024 (Initials: T. K.)'
    ], 'easy');

  add('Bukayo Saka', ['Footballers'], ['saka', 'starboy'],
    'Dynamic English right winger and talismanic academy graduate of Arsenal FC.', [
      'Male', '25 years old', '1.78 m (5\'10")', 'Professional Footballer', 'English (Ealing, London)',
      '2018 – Present', 'Twice voted England Men\'s Player of the Year and named PFA Young Player of the Year in 2023',
      'Graduated from Arsenal\'s Hale End academy to become the club\'s signature No. 7',
      'Bounced back from a Euro 2020 final shootout miss to score a crucial penalty at Euro 2024',
      'Left-footed Arsenal winger affectionately nicknamed "Starboy" by fans (Initials: B. S.)'
    ], 'easy');

  add('Cole Palmer', ['Footballers'], ['palmer', 'cold palmer'],
    'Ice-cool English attacking midfielder who surged to stardom after joining Chelsea FC.', [
      'Male', '24 years old', '1.85 m (6\'1")', 'Professional Footballer', 'English (Wythenshawe, Manchester)',
      '2020 – Present', 'Named Premier League Young Player of the Season in 2023–24 after a 22-goal debut Chelsea campaign',
      'Won a treble at Manchester City before moving to Chelsea in 2023 and becoming their focal point',
      'Scored England\'s equalizer in the UEFA Euro 2024 Final against Spain',
      'Known as "Cold Palmer" for his signature arms-rubbing shivering goal celebration (Initials: C. P.)'
    ], 'easy');

  add('Rodri', ['Footballers'], ['rodrigo hernandez', 'rodrigo hernandez cascante', 'rodrigo'],
    'Commanding Spanish defensive midfielder who won the 2024 Ballon d\'Or and Euro 2024.', [
      'Male', '30 years old', '1.91 m (6\'3")', 'Professional Footballer', 'Spanish (Madrid, Spain)',
      '2015 – Present', 'Won the 2024 Ballon d\'Or and Player of the Tournament at UEFA Euro 2024',
      'Scored the winning goal in Manchester City\'s 2023 Champions League Final to seal a historic treble',
      'Famously avoids social media, tucks in his shirt, and lived in student halls while earning a business degree',
      'Manchester City\'s Spanish midfield anchor who went 74 club matches unbeaten (Initial: R.)'
    ], 'easy');

  add('Phil Foden', ['Footballers'], ['foden', 'stockport iniesta'],
    'Silky English attacking midfielder who won six Premier League titles with boyhood club Manchester City.', [
      'Male', '26 years old', '1.71 m (5\'7")', 'Professional Footballer', 'English (Stockport, England)',
      '2017 – Present', 'Swept the 2023–24 Premier League Player of the Season, FWA, and PFA Players\' Player of the Year awards',
      'Joined Manchester City at age four and won the Golden Ball at the 2017 FIFA U-17 World Cup',
      'Wears the No. 47 shirt as a permanent tribute to his late grandfather Ronnie, who died at age 47',
      'Velvet-touched Manchester City homegrown star nicknamed the "Stockport Iniesta" (Initials: P. F.)'
    ], 'easy');

  // ==================== HARD FOOTBALLERS (25) ====================

  add('Andrea Pirlo', ['Footballers'], ['pirlo', 'il maestro', 'larchitetto'],
    'Bearded Italian deep-lying playmaker renowned for effortless vision and dipping free kicks.', [
      'Male', '47 years old', '1.77 m (5\'9.5")', 'Football Manager & Former Footballer', 'Italian (Flero, Lombardy, Italy)',
      '1995 – 2017 (Player), 2020 – Present (Manager)', 'Won the 2006 FIFA World Cup, two UEFA Champions Leagues, and six Serie A titles',
      'Played for all three Italian giants — Inter Milan, AC Milan, and Juventus — before finishing at NYCFC',
      'Executed a cheeky Panenka penalty against England at Euro 2012 and owns a family vineyard in Italy',
      'Cool-headed Italian regista nicknamed "Il Maestro" and "The Architect" (Initials: A. P.)'
    ], 'hard');

  add('Roberto Baggio', ['Footballers'], ['baggio', 'il divin codino', 'divine ponytail'],
    'Artistic Italian forward who won the 1993 Ballon d\'Or and carried Italy to the 1994 World Cup Final.', [
      'Male', '59 years old', '1.74 m (5\'8.5")', 'Former Professional Footballer', 'Italian (Caldogno, Veneto, Italy)',
      '1982 – 2004', 'Won the 1993 Ballon d\'Or and FIFA World Player of the Year; first Italian to score in three World Cups',
      'Starred for Fiorentina, Juventus, AC Milan, Inter Milan, and Brescia, where his No. 10 shirt was retired',
      'Haunted by skying the decisive penalty in the 1994 World Cup Final shootout against Brazil in Pasadena',
      'Practicing Buddhist and iconic Italian No. 10 nicknamed "Il Divin Codino" (The Divine Ponytail) (Initials: R. B.)'
    ], 'hard');

  add('Marco van Basten', ['Footballers'], ['van basten', 'san marco'],
    'Lethal Dutch striker and three-time Ballon d\'Or winner whose career was cut short by ankle injuries.', [
      'Male', '62 years old', '1.88 m (6\'2")', 'Former Footballer & Manager', 'Dutch (Utrecht, Netherlands)',
      '1981 – 1995', 'Won three Ballons d\'Or (1988, 1989, 1992) and led the Netherlands to UEFA Euro 1988 glory',
      'Formed AC Milan\'s legendary Dutch trio with Ruud Gullit and Frank Rijkaard, winning two European Cups',
      'Scored an iconic acute-angle volley in the Euro 1988 Final against the Soviet Union',
      'Retired effectively at age 28 after chronic ankle injuries; nicknamed "The Swan of Utrecht" (Initials: M. v. B.)'
    ], 'hard');

  add('Michel Platini', ['Footballers'], ['platini', 'le roi'],
    'Prolific French playmaker who won three consecutive Ballons d\'Or and later served as UEFA President.', [
      'Male', '71 years old', '1.78 m (5\'10")', 'Former Footballer & Football Executive', 'French (Jœuf, Lorraine, France)',
      '1972 – 1987', 'First player to win three consecutive Ballons d\'Or (1983, 1984, 1985)',
      'Scored a record 9 goals in a single tournament to lead France to the Euro 1984 title; starred for Juventus',
      'Served as President of UEFA from 2007 to 2015 before being banned amid a FIFA ethics investigation',
      'Dead-ball specialist and French No. 10 nicknamed "Le Roi" (The King) (Initials: M. P.)'
    ], 'hard');

  add('Eusébio', ['Footballers', 'History'], ['eusebio', 'eusebio da silva ferreira', 'black panther'],
    'Mozambique-born Portuguese goalscoring phenomenon who won the 1965 Ballon d\'Or and 1966 World Cup Golden Boot.', [
      'Male', 'Lived 71 years (1942 – 2014)', '1.75 m (5\'9")', 'Former Professional Footballer', 'Portuguese (Born in Lourenço Marques, Mozambique)',
      '1957 – 1979', 'Won the 1965 Ballon d\'Or and scored 9 goals to top the 1966 FIFA World Cup',
      'Netted 473 goals in 440 official matches for Benfica, winning the 1962 European Cup',
      'Scored four goals in a single 1966 World Cup quarterfinal comeback victory over North Korea',
      'Thunderous-shooting Portuguese icon nicknamed "The Black Panther" (Initial: E.)'
    ], 'hard');

  add('Lev Yashin', ['Footballers', 'History'], ['yashin', 'black spider'],
    'Soviet goalkeeping pioneer and the only goalkeeper in football history to win the Ballon d\'Or.', [
      'Male', 'Lived 60 years (1929 – 1990)', '1.89 m (6\'2.5")', 'Former Professional Footballer', 'Soviet / Russian (Moscow, Soviet Union)',
      '1950 – 1970', 'Only goalkeeper ever to win the Ballon d\'Or (1963); won 1956 Olympic gold and Euro 1960',
      'Spent his entire 20-year club career at Dynamo Moscow and saved over 150 career penalties',
      'Inspired FIFA and France Football\'s annual Yashin Trophy awarded to the world\'s best goalkeeper',
      'Always wore an all-black kit, earning the legendary nickname "The Black Spider" (Initials: L. Y.)'
    ], 'hard');

  add('Ferenc Puskás', ['Footballers', 'History'], ['ferenc puskas', 'puskas', 'galloping major'],
    'Hungarian goal machine who captained the "Mighty Magyars" and won three European Cups with Real Madrid.', [
      'Male', 'Lived 79 years (1927 – 2006)', '1.72 m (5\'7.5")', 'Former Footballer & Manager', 'Hungarian (Budapest, Hungary)',
      '1943 – 1966', 'Scored 84 goals in 85 caps for Hungary and four goals in Real Madrid\'s 7–3 1960 European Cup Final',
      'Led Hungary to 1952 Olympic gold and the iconic 6–3 demolition of England at Wembley in 1953',
      'FIFA named its annual Goal of the Year award in his honor in 2009',
      'Left-footed Hungarian legend nicknamed "The Galloping Major" (Initials: F. P.)'
    ], 'hard');

  add('Garrincha', ['Footballers', 'History'], ['manuel francisco dos santos', 'mane garrincha'],
    'Electrifying Brazilian right winger widely hailed as the greatest dribbler in football history.', [
      'Male', 'Lived 49 years (1933 – 1983)', '1.69 m (5\'6.5")', 'Former Professional Footballer', 'Brazilian (Pau Grande, Rio de Janeiro)',
      '1953 – 1972', 'Won two FIFA World Cups (1958, 1962) and was Golden Ball and Golden Boot winner in 1962',
      'Spent 12 celebrated seasons at Botafogo; Brazil never lost a single match when he and Pelé played together',
      'Born with a deformed spine and his left leg six centimeters shorter than his right, aiding his baffling feints',
      'Nickname means "Little Bird"; revered in Brazil as "The Joy of the People" (Initial: G.)'
    ], 'hard');

  add('George Best', ['Footballers', 'History'], ['best', 'el beatle'],
    'Dazzling Northern Irish winger and football\'s first pop-culture superstar who shone for Manchester United.', [
      'Male', 'Lived 59 years (1946 – 2005)', '1.75 m (5\'9")', 'Former Professional Footballer', 'Northern Irish (Belfast, Northern Ireland)',
      '1963 – 1984', 'Won the 1968 Ballon d\'Or and scored in Manchester United\'s 1968 European Cup Final triumph',
      'Formed United\'s "Holy Trinity" alongside Bobby Charlton and Denis Law',
      'Never played in a FIFA World Cup; Belfast\'s city airport was renamed in his honor in 2006',
      'Long-haired wing wizard dubbed "El Beatle" and "The Fifth Beatle" (Initials: G. B.)'
    ], 'hard');

  add('Bobby Charlton', ['Footballers', 'History'], ['sir bobby charlton', 'charlton'],
    'Revered English midfielder who survived the Munich air disaster to win the 1966 World Cup and Ballon d\'Or.', [
      'Male', 'Lived 86 years (1937 – 2023)', '1.73 m (5\'8")', 'Former Professional Footballer', 'English (Ashington, Northumberland)',
      '1956 – 1976', 'Won the 1966 FIFA World Cup, 1966 Ballon d\'Or, and captained Manchester United to the 1968 European Cup',
      'Held both Manchester United\'s and England\'s all-time goalscoring records for more than four decades',
      'Survived the 1958 Munich air disaster at age 20 and later served as a longtime United director',
      'Knighted English gentleman famed for thunderbolt long-range shots and his brother Jack (Initials: B. C.)'
    ], 'hard');

  add('Gerd Müller', ['Footballers', 'History'], ['gerd muller', 'der bomber', 'muller'],
    'Predatory West German striker who scored the winning goal in the 1974 FIFA World Cup Final.', [
      'Male', 'Lived 75 years (1945 – 2021)', '1.76 m (5\'9")', 'Former Professional Footballer', 'German (Nördlingen, Bavaria)',
      '1963 – 1981', 'Won the 1970 Ballon d\'Or, Euro 1972, 1974 World Cup, and three consecutive European Cups with Bayern',
      'Netted an astonishing 365 goals in 427 Bundesliga matches and 68 goals in just 62 caps for West Germany',
      'His 1972 calendar-year record of 85 goals stood for 40 years until Lionel Messi broke it in 2012',
      'Stocky penalty-box poacher nicknamed "Der Bomber der Nation" (Initials: G. M.)'
    ], 'hard');

  add('Lothar Matthäus', ['Footballers'], ['lothar matthaus', 'matthaus'],
    'Relentless German box-to-box midfielder who captained West Germany to the 1990 World Cup title.', [
      'Male', '65 years old', '1.74 m (5\'8.5")', 'Former Footballer & Manager', 'German (Erlangen, Bavaria)',
      '1979 – 2000', 'Won the 1990 Ballon d\'Or, 1990 FIFA World Cup, and the inaugural FIFA World Player of the Year (1991)',
      'Starred for Borussia Mönchengladbach, Bayern Munich, and Inter Milan across 150 Germany caps',
      'First outfield player to appear in five FIFA World Cups and Diego Maradona\'s fiercest on-pitch rival',
      'Germany\'s all-time most-capped men\'s player who later transitioned from midfield to sweeper (Initials: L. M.)'
    ], 'hard');

  add('Dennis Bergkamp', ['Footballers'], ['bergkamp', 'non-flying dutchman', 'iceman'],
    'Sublime Dutch forward renowned for velvet first touches and unforgettable Arsenal goals.', [
      'Male', '57 years old', '1.83 m (6\'0")', 'Former Footballer & Coach', 'Dutch (Amsterdam, Netherlands)',
      '1986 – 2006', 'Key architect of Arsenal\'s unbeaten 2003–04 "Invincibles" season and three Premier League titles',
      'Rose through Ajax\'s academy before starring at Inter Milan and for 11 iconic seasons at Arsenal',
      'Scored a jaw-dropping spin-and-flick goal against Newcastle and a last-minute World Cup winner vs. Argentina in 1998',
      'Developed an intense fear of flying, earning the nickname "The Non-Flying Dutchman" (Initials: D. B.)'
    ], 'hard');

  add('Eric Cantona', ['Footballers', 'Actors'], ['cantona', 'king eric'],
    'Enigmatic French forward who catalyzed Manchester United\'s 1990s Premier League dominance before turning to acting.', [
      'Male', '60 years old', '1.88 m (6\'2")', 'Former Footballer & Actor', 'French (Marseille, France)',
      '1983 – 1997 (Football), 1995 – Present (Acting)', 'Won four Premier League titles in five seasons at Manchester United after winning the title with Leeds',
      'Starred in films including Elizabeth and Ken Loach\'s Looking for Eric after retiring from football at age 30',
      'Served an eight-month ban in 1995 after infamously aiming a kung-fu kick at an abusive Crystal Palace spectator',
      'Popped-collar Manchester United No. 7 who quipped about "seagulls following the trawler" (Initials: E. C.)'
    ], 'hard');

  add('Steven Gerrard', ['Footballers'], ['gerrard', 'stevie g'],
    'Driving English midfielder who captained Liverpool to the legendary 2005 Champions League comeback in Istanbul.', [
      'Male', '46 years old', '1.83 m (6\'0")', 'Football Manager & Former Footballer', 'English (Whiston, Merseyside)',
      '1998 – 2016 (Player), 2018 – Present (Manager)', 'Inspired Liverpool\'s comeback from 3–0 down vs. AC Milan in the 2005 UEFA Champions League Final',
      'Spent 17 senior seasons as Liverpool\'s heartbeat before managing Rangers to an unbeaten Scottish Premiership title',
      'Famously never won the Premier League title, haunted by a costly 2014 slip against Chelsea',
      'Thunderous-shooting Liverpool No. 8 nicknamed "Stevie G" (Initials: S. G.)'
    ], 'hard');

  add('Iker Casillas', ['Footballers'], ['casillas', 'san iker'],
    'Agile Spanish goalkeeper who captained Spain to the 2010 World Cup and back-to-back European Championships.', [
      'Male', '45 years old', '1.82 m (5\'11.5")', 'Former Professional Footballer', 'Spanish (Móstoles, Madrid)',
      '1999 – 2020', 'Captained Spain to Euro 2008, the 2010 World Cup, and Euro 2012; won three Champions Leagues with Real Madrid',
      'Made 725 appearances for Real Madrid before finishing his career at FC Porto',
      'Produced an iconic outstretched toe save to deny Arjen Robben in the 2010 World Cup Final',
      'Won five consecutive IFFHS World\'s Best Goalkeeper awards; hailed by fans as "San Iker" (Initials: I. C.)'
    ], 'hard');

  add('Virgil van Dijk', ['Footballers'], ['van dijk', 'vvd'],
    'Towering Dutch center-back who anchored Liverpool\'s Champions League and Premier League triumphs.', [
      'Male', '35 years old', '1.95 m (6\'5")', 'Professional Footballer', 'Dutch (Breda, Netherlands)',
      '2011 – Present', 'Only defender to win UEFA Men\'s Player of the Year (2019); runner-up for the 2019 Ballon d\'Or by 7 points',
      'Rose via Groningen, Celtic, and Southampton before joining Liverpool in 2018 and becoming club captain',
      'Captains the Netherlands national team and went an entire 2018–19 club season without being dribbled past',
      'Calm, commanding Liverpool No. 4 who wears his first name on the back of his jersey (Initials: V. v. D.)'
    ], 'hard');

  add('N\'Golo Kanté', ['Footballers'], ['ngolo kante', 'kante'],
    'Tireless, famously humble French midfielder who won back-to-back Premier League titles with Leicester and Chelsea.', [
      'Male', '35 years old', '1.68 m (5\'6")', 'Professional Footballer', 'French (Paris, France)',
      '2012 – Present', 'Key engine of Leicester City\'s 5000–1 title miracle, Chelsea\'s 2021 UCL, and France\'s 2018 World Cup',
      'First outfield player to win consecutive English top-flight titles with two different clubs in the Premier League era',
      'Famously drove a second-hand white Mini Cooper to Chelsea training and blushed when holding the World Cup trophy',
      'Inspires the joke "71% of Earth is covered by water; the rest is covered by..." (Initials: N. K.)'
    ], 'hard');

  add('Antoine Griezmann', ['Footballers'], ['griezmann', 'grizou'],
    'Versatile French forward, 2018 World Cup winner, and Atlético Madrid\'s all-time leading goalscorer.', [
      'Male', '35 years old', '1.76 m (5\'9")', 'Professional Footballer', 'French (Mâcon, France)',
      '2009 – Present', 'Won Euro 2016 Golden Boot and Player of the Tournament before winning the 2018 FIFA World Cup',
      'Became Atlético Madrid\'s all-time top scorer after starring for Real Sociedad and FC Barcelona; later joined Orlando City',
      'Played a remarkable 84 consecutive international matches for France without missing a single game',
      'Known for his pink-hair phases, Fortnite "Take the L" celebration, and nickname "Grizou" (Initials: A. G.)'
    ], 'hard');

  add('Arjen Robben', ['Footballers'], ['robben'],
    'Blistering Dutch right winger infamous for his unstoppable left-footed cut-inside curler.', [
      'Male', '42 years old', '1.80 m (5\'11")', 'Former Professional Footballer', 'Dutch (Bedum, Groningen)',
      '2000 – 2021', 'Scored the 89th-minute winner in the 2013 Champions League Final for Bayern Munich\'s historic treble',
      'Won domestic league titles in the Netherlands, England, Spain, and Germany with PSV, Chelsea, Real Madrid, and Bayern',
      'Formed Bayern Munich\'s feared "Robbery" wing partnership with Franck Ribéry for a decade',
      'Every defender knew he would cut inside onto his left foot — yet nobody could stop him (Initials: A. R.)'
    ], 'hard');

  add('Sadio Mané', ['Footballers'], ['sadio mane', 'mane'],
    'Electric Senegalese forward who led Senegal to its first Africa Cup of Nations title and starred for Liverpool.', [
      'Male', '34 years old', '1.74 m (5\'8.5")', 'Professional Footballer', 'Senegalese (Bambali, Sédhiou, Senegal)',
      '2011 – Present', 'Two-time African Footballer of the Year; scored the winning penalty in the 2021 AFCON Final',
      'Scored the fastest hat-trick in Premier League history (2 min 56 sec) at Southampton before winning the UCL with Liverpool',
      'Won the inaugural Sócrates Award (2022) for funding a hospital, school, and stadium in his home village',
      'Senegal\'s all-time top scorer who later played for Bayern Munich and Al-Nassr (Initials: S. M.)'
    ], 'hard');

  add('Alexia Putellas', ['Footballers'], ['putellas', 'la reina'],
    'Sublime Spanish midfielder who became the first woman to win back-to-back Ballon d\'Or Féminin trophies.', [
      'Female', '32 years old', '1.73 m (5\'8")', 'Professional Footballer', 'Spanish (Mollet del Vallès, Catalonia)',
      '2010 – Present', 'First woman to win two Ballon d\'Or awards (2021, 2022) and a 2023 FIFA Women\'s World Cup champion',
      'Captains FC Barcelona Femení, leading them to multiple UEFA Women\'s Champions League crowns',
      'Overcame a devastating ACL tear on the eve of Euro 2022 to lift the World Cup a year later',
      'Barcelona\'s all-time women\'s leading scorer nicknamed "La Reina" (The Queen) (Initials: A. P.)'
    ], 'hard');

  add('Sam Kerr', ['Footballers'], ['samantha kerr', 'kerr'],
    'Prolific Australian striker, Matildas captain, and Chelsea Women goalscoring superstar.', [
      'Female', '33 years old', '1.68 m (5\'6")', 'Professional Footballer', 'Australian (East Fremantle, Western Australia)',
      '2008 – Present', 'Australia\'s all-time leading international scorer and only woman to win Golden Boots on three continents',
      'Starred in the W-League, NWSL, and for Chelsea Women, winning consecutive Women\'s Super League titles',
      'Became the first female footballer featured on the global cover of EA Sports\' FIFA video game (FIFA 23)',
      'Famous for her signature acrobatic backflip goal celebration (Initials: S. K.)'
    ], 'hard');

  add('Megan Rapinoe', ['Footballers'], ['rapinoe'],
    'Two-time World Cup-winning American winger, 2019 Ballon d\'Or winner, and equal-pay advocate.', [
      'Female', '41 years old', '1.68 m (5\'6")', 'Former Professional Footballer & Activist', 'American (Redding, California)',
      '2009 – 2023', 'Swept the Golden Boot, Golden Ball, and Ballon d\'Or Féminin while winning the 2019 Women\'s World Cup',
      'Won two World Cups and 2012 Olympic gold with the USWNT; spent a decade with OL Reign',
      'Received the Presidential Medal of Freedom in 2022 after spearheading the USWNT\'s historic equal-pay settlement',
      'Iconic pink- or lavender-haired winger famous for her outstretched-arms victory pose (Initials: M. R.)'
    ], 'hard');

  add('George Weah', ['Footballers', 'World Leaders'], ['weah', 'king george'],
    'Only African footballer to win the Ballon d\'Or and later the 25th President of Liberia.', [
      'Male', '60 years old', '1.84 m (6\'0.5")', 'Former Footballer & Politician', 'Liberian (Monrovia, Liberia)',
      '1985 – 2003 (Football), 2005 – Present (Politics)', 'First and only African player to win the Ballon d\'Or and FIFA World Player of the Year (1995)',
      'Starred for Monaco, Paris Saint-Germain, and AC Milan before serving as President of Liberia (2018–2024)',
      'Scored a famous 1996 coast-to-coast solo goal for AC Milan against Verona running the entire length of the pitch',
      'Football legend turned head of state nicknamed "King George"; father of USMNT winger Tim Weah (Initials: G. W.)'
    ], 'hard');

  // ==================== EASY BILLIONAIRES (2) ====================

  add('Carlos Slim', ['Billionaires'], ['carlos slim helu', 'slim'],
    'Mexican telecom magnate who ranked as the world\'s richest person from 2010 to 2013.', [
      'Male', '86 years old', '1.73 m (5\'8")', 'Telecom Magnate & Investor', 'Mexican (Mexico City, Mexico)',
      '1965 – Present', 'Ranked the richest person on Earth by Forbes for four straight years (2010–2013)',
      'Controls Latin American telecom giant América Móvil, Telmex, and conglomerate Grupo Carso',
      'Son of a Lebanese immigrant who bought Mexican businesses at steep discounts during the 1982 debt crisis',
      'Built Mexico City\'s gleaming Museo Soumaya, named after his late wife (Initials: C. S.)'
    ], 'easy');

  add('Ray Dalio', ['Billionaires'], ['dalio', 'raymond dalio'],
    'American hedge fund titan who founded Bridgewater Associates and authored the bestseller Principles.', [
      'Male', '77 years old', '1.80 m (5\'11")', 'Hedge Fund Founder & Author', 'American (Queens, New York)',
      '1975 – Present', 'Built Bridgewater Associates from a two-bedroom apartment into the world\'s largest hedge fund',
      'Wrote the bestselling books Principles and Principles for Dealing with the Changing World Order',
      'Championed "radical transparency," "idea meritocracy," and daily Transcendental Meditation',
      'Macro investing guru who also created the viral animated video "How the Economic Machine Works" (Initials: R. D.)'
    ], 'easy');

  // ==================== HARD BILLIONAIRES (25) ====================

  add('Peter Thiel', ['Billionaires'], ['thiel'],
    'Contrarian venture capitalist who co-founded PayPal and Palantir and was Facebook\'s first outside investor.', [
      'Male', '59 years old', '1.68 m (5\'6")', 'Venture Capitalist & Entrepreneur', 'German-American (Frankfurt, West Germany)',
      '1996 – Present', 'Turned a $500,000 angel check into Facebook\'s first outside investment and led the "PayPal Mafia"',
      'Co-founded PayPal, Palantir Technologies, and Founders Fund; authored startup classic Zero to One',
      'Created the Thiel Fellowship, paying young founders $100,000+ to drop out of college and build companies',
      'Chess master and Silicon Valley libertarian who secretly funded Hulk Hogan\'s lawsuit against Gawker (Initials: P. T.)'
    ], 'hard');

  add('Reid Hoffman', ['Billionaires'], ['hoffman'],
    'Silicon Valley investor and co-founder of professional networking platform LinkedIn.', [
      'Male', '59 years old', '1.78 m (5\'10")', 'Internet Entrepreneur & Venture Capitalist', 'American (Stanford, California)',
      '1994 – Present', 'Co-founded LinkedIn in 2002 and led it to a $26.2 billion acquisition by Microsoft in 2016',
      'Early PayPal executive, Greylock Partners investor, and co-founder of AI startup Inflection AI',
      'Backed Airbnb, Facebook, and OpenAI early; hosts the popular entrepreneurship podcast Masters of Scale',
      'Co-authored Blitzscaling and serves on Microsoft\'s board of directors (Initials: R. H.)'
    ], 'hard');

  add('Brian Chesky', ['Billionaires'], ['chesky'],
    'Industrial designer turned tech billionaire who co-founded hospitality marketplace Airbnb.', [
      'Male', '45 years old', '1.73 m (5\'8")', 'Tech CEO & Industrial Designer', 'American (Niskayuna, New York)',
      '2007 – Present', 'Transformed three air mattresses on a San Francisco living-room floor into a global travel giant',
      'Co-founder and CEO of Airbnb alongside Joe Gebbia and Nathan Blecharczyk',
      'Funded the struggling startup in 2008 by selling novelty "Obama O\'s" and "Cap\'n McCain\'s" cereal boxes',
      'RISD graduate and former competitive bodybuilder who once lived out of Airbnbs for months (Initials: B. C.)'
    ], 'hard');

  add('Daniel Ek', ['Billionaires'], ['ek'],
    'Swedish entrepreneur who co-founded Spotify and transformed the global music industry.', [
      'Male', '43 years old', '1.77 m (5\'9.5")', 'Tech Entrepreneur & Investor', 'Swedish (Stockholm, Sweden)',
      '1997 – Present', 'Built the world\'s largest audio streaming service, helping reverse years of music piracy',
      'Co-founded Spotify in 2006 with Martin Lorentzon; also co-founded body-scanning startup Neko Health',
      'Started building websites for clients at age 14 and briefly served as CEO of uTorrent',
      'Lifelong Arsenal FC fan who publicly attempted to buy the club in 2021 (Initials: D. E.)'
    ], 'hard');

  add('Patrick Collison', ['Billionaires'], ['collison'],
    'Irish programmer and entrepreneur who co-founded online payments powerhouse Stripe with his brother John.', [
      'Male', '38 years old', '1.83 m (6\'0")', 'Tech CEO & Programmer', 'Irish (Dromineer, County Tipperary, Ireland)',
      '2007 – Present', 'Built Stripe into the default payment infrastructure of the internet economy',
      'Co-founded Stripe with younger brother John Collison after selling their first startup Auctomatic as teens',
      'Won the Irish Young Scientist of the Year at age 16 and co-founded publishing press Stripe Press',
      'MIT dropout known for his curated online bookshelf and championing "Progress Studies" (Initials: P. C.)'
    ], 'hard');

  add('Tobi Lütke', ['Billionaires'], ['tobi lutke', 'tobias lutke', 'tobias lütke', 'lutke'],
    'German-Canadian programmer who turned an online snowboard shop into e-commerce giant Shopify.', [
      'Male', '46 years old', '1.80 m (5\'11")', 'Software Engineer & Tech CEO', 'German-Canadian (Koblenz, West Germany)',
      '2004 – Present', 'Built Shopify into one of Canada\'s most valuable companies, powering millions of online merchants',
      'Originally coded the platform in Ruby on Rails just to sell snowboards via his store Snowdevil',
      'Left traditional school in 10th grade for a Siemens programming apprenticeship and loves StarCraft II',
      'Ottawa-based CEO who famously tells startups he is "arming the rebels" against Amazon (Initials: T. L.)'
    ], 'hard');

  add('Melanie Perkins', ['Billionaires'], ['perkins'],
    'Australian tech CEO who co-founded online graphic design platform Canva after over 100 investor rejections.', [
      'Female', '39 years old', '1.68 m (5\'6")', 'Tech Entrepreneur & CEO', 'Australian (Perth, Western Australia)',
      '2007 – Present', 'Built Canva into one of the world\'s highest-valued female-led tech companies with 190M+ monthly users',
      'Started with school yearbook tool Fusion Books before co-founding Canva in Sydney with Cliff Obrecht and Cameron Adams',
      'Learned kitesurfing specifically to pitch Silicon Valley investor Bill Tai at his kite-surfing retreats',
      'Pledged over 30% of Canva\'s equity to philanthropy through the Canva Foundation (Initials: M. P.)'
    ], 'hard');

  add('Whitney Wolfe Herd', ['Billionaires'], ['wolfe herd', 'whitney wolfe'],
    'American entrepreneur who founded dating app Bumble and became the youngest woman to take a company public in the U.S.', [
      'Female', '37 years old', '1.65 m (5\'5")', 'Tech Entrepreneur & Executive', 'American (Salt Lake City, Utah)',
      '2012 – Present', 'Became the world\'s youngest female self-made billionaire at age 31 when Bumble IPO\'d on Nasdaq in 2021',
      'Co-founded Tinder before launching Bumble, where women were originally required to make the first move',
      'Famously rang the Nasdaq opening bell with her toddler son on her hip',
      'Creator of the yellow beehive-branded dating and networking app (Initials: W. W. H.)'
    ], 'hard');

  add('Sara Blakely', ['Billionaires'], ['blakely'],
    'Self-made American inventor who turned $5,000 in savings into shapewear empire Spanx.', [
      'Female', '55 years old', '1.68 m (5\'6")', 'Entrepreneur & Inventor', 'American (Clearwater, Florida)',
      '2000 – Present', 'Became the world\'s youngest self-made female billionaire in 2012 without taking outside VC funding',
      'Founded Spanx after cutting the feet off control-top pantyhose to wear under white pants; sold a majority stake to Blackstone in 2021',
      'Previously sold fax machines door-to-door and worked at Walt Disney World before writing her own patent',
      'Gifted every employee $10,000 and two first-class plane tickets to celebrate Spanx\'s $1.2B valuation (Initials: S. B.)'
    ], 'hard');

  add('Palmer Luckey', ['Billionaires'], ['luckey'],
    'Teenage VR prodigy who founded Oculus VR before co-founding defense-tech unicorn Anduril Industries.', [
      'Male', '34 years old', '1.83 m (6\'0")', 'Tech Entrepreneur & Hardware Inventor', 'American (Long Beach, California)',
      '2012 – Present', 'Ignited the modern virtual reality boom with the Oculus Rift before building AI defense giant Anduril',
      'Sold Oculus VR to Facebook for $2 billion in 2014 at age 21',
      'Named his defense startup Anduril after Aragorn\'s sword in The Lord of the Rings',
      'Instantly recognizable for wearing Hawaiian shirts, flip-flops, and a mullet to Pentagon briefings (Initials: P. L.)'
    ], 'hard');

  add('Vitalik Buterin', ['Billionaires'], ['buterin'],
    'Russian-Canadian programmer who co-founded Ethereum at age 19, enabling smart contracts and DeFi.', [
      'Male', '32 years old', '1.86 m (6\'1")', 'Programmer & Crypto Co-Founder', 'Russian-Canadian (Kolomna, Russia)',
      '2011 – Present', 'Published the Ethereum white paper in 2013 and co-founded the world\'s second-largest blockchain network',
      'Co-founded Bitcoin Magazine as a teenager before receiving a $100,000 Thiel Fellowship to build Ethereum',
      'Donated over $1 billion worth of Shiba Inu tokens to India\'s COVID-19 relief fund in 2021',
      'Lanky, eccentric coder who sometimes wears doge or cat shirts while explaining zero-knowledge proofs (Initials: V. B.)'
    ], 'hard');

  add('Changpeng Zhao', ['Billionaires'], ['cz', 'zhao', 'changpeng'],
    'Chinese-Canadian crypto billionaire who founded Binance, the world\'s largest cryptocurrency exchange.', [
      'Male', '49 years old', '1.75 m (5\'9")', 'Crypto Entrepreneur & Executive', 'Chinese-Canadian (Lianyungang, Jiangsu, China)',
      '2005 – Present', 'Built Binance in 2017 into the highest-volume cryptocurrency exchange on Earth within six months',
      'Worked as a McDonald\'s teenager in Vancouver and built trading engines for Bloomberg before entering crypto',
      'Stepped down as Binance CEO in 2023 and served four months in U.S. prison over anti-money-laundering violations',
      'Universally known across crypto social media simply by his two-letter initials "CZ" (Initials: C. Z.)'
    ], 'hard');

  add('Pavel Durov', ['Billionaires'], ['durov'],
    'Russian-born tech founder behind social network VK and encrypted messaging app Telegram.', [
      'Male', '42 years old', '1.76 m (5\'9")', 'Tech Entrepreneur & Programmer', 'Russian-born (Saint Petersburg; French & UAE citizen)',
      '2006 – Present', 'Created both Russia\'s largest social network (VKontakte) and global messaging powerhouse Telegram',
      'Left Russia in 2014 after refusing Kremlin demands for user data, later basing Telegram in Dubai',
      'Detained in France in August 2024 over content moderation on Telegram and claims to have fathered 100+ children via sperm donation',
      'All-black-wearing privacy libertarian often dubbed "Russia\'s Mark Zuckerberg" (Initials: P. D.)'
    ], 'hard');

  add('Zhang Yiming', ['Billionaires'], ['yiming', 'zhang'],
    'Low-profile Chinese software engineer who founded ByteDance, the parent company of TikTok and Douyin.', [
      'Male', '43 years old', '1.78 m (5\'10")', 'Internet Entrepreneur & Software Engineer', 'Chinese (Longyan, Fujian, China)',
      '2006 – Present', 'Built ByteDance into the world\'s most valuable private tech giant through AI recommendation feeds',
      'Created Chinese news aggregator Toutiao, short-video hit Douyin, and global sensation TikTok',
      'Stepped down as ByteDance CEO and chairman in 2021 to focus on long-term strategy and reading',
      'Reclusive Nankai University graduate who topped China\'s richest rankings in 2024 (Initials: Z. Y.)'
    ], 'hard');

  add('Pony Ma', ['Billionaires'], ['ma huateng', 'huateng ma', 'ma'],
    'Chinese internet pioneer who co-founded Tencent, creator of WeChat and the world\'s biggest gaming publisher.', [
      'Male', '55 years old', '1.80 m (5\'11")', 'Internet Entrepreneur & CEO', 'Chinese (Chaoyang, Guangdong, China)',
      '1998 – Present', 'Built Tencent into an Asian tech titan spanning social media, payments, cloud, and global video games',
      'Launched messaging pioneer QQ and super-app WeChat; Tencent owns Riot Games and stakes in Epic Games and Supercell',
      'Born Ma Huateng; his English first name is a literal translation of his surname "Ma" (horse)',
      'Soft-spoken, bespectacled Shenzhen tech billionaire often contrasted with flashier rival Jack Ma (Initials: P. M.)'
    ], 'hard');

  add('Lei Jun', ['Billionaires'], ['lei'],
    'Chinese tech entrepreneur who founded Xiaomi, expanding from budget smartphones into sleek electric vehicles.', [
      'Male', '56 years old', '1.75 m (5\'9")', 'Tech Entrepreneur & CEO', 'Chinese (Xiantao, Hubei, China)',
      '1992 – Present', 'Built Xiaomi into a top-three global smartphone maker and launched the hit SU7 electric sports sedan',
      'Previously served as CEO of Chinese software firm Kingsoft before co-founding Xiaomi in 2010',
      'Inspired to build a world-class company after reading the Silicon Valley book Fire in the Valley in college',
      'Frequently dubbed "China\'s Steve Jobs" for his jeans-and-black-shirt product keynotes (Initials: L. J.)'
    ], 'hard');

  add('Masayoshi Son', ['Billionaires'], ['masa son', 'son'],
    'Audacious Japanese billionaire who founded SoftBank and the $100 billion Vision Fund.', [
      'Male', '69 years old', '1.60 m (5\'3")', 'Tech Investor & Business Magnate', 'Japanese (Tosu, Saga, Japan)',
      '1981 – Present', 'Turned a $20 million bet on Alibaba in 2000 into one of the greatest venture windfalls in history',
      'Founder and CEO of SoftBank Group, owner of chip designer Arm, and architect of the $100B Vision Fund',
      'Famously lost roughly $70 billion in the 2000 dot-com crash and backed both massive hits and WeWork\'s collapse',
      'Studied at UC Berkeley where he invented a pocket translator sold to Sharp for $1 million (Initials: M. S.)'
    ], 'hard');

  add('Tadashi Yanai', ['Billionaires'], ['yanai'],
    'Japanese retail billionaire who grew his father\'s roadside tailor shop into Uniqlo parent Fast Retailing.', [
      'Male', '77 years old', '1.73 m (5\'8")', 'Retail Magnate & CEO', 'Japanese (Ube, Yamaguchi, Japan)',
      '1972 – Present', 'Repeatedly ranked Japan\'s richest person by building Asia\'s largest apparel retailer',
      'Founder and CEO of Fast Retailing, parent of Uniqlo, GU, Theory, and J Brand',
      'Opened the first "Unique Clothing Warehouse" in Hiroshima in 1984 — later shortened by a registration typo',
      'Wrote the candid business memoir One Win, Nine Losses about his retail philosophy (Initials: T. Y.)'
    ], 'hard');

  add('Françoise Bettencourt Meyers', ['Billionaires'], ['francoise bettencourt meyers', 'bettencourt meyers', 'bettencourt'],
    'French heiress and L\'Oréal vice chair who became the first woman to reach a $100 billion net worth.', [
      'Female', '73 years old', '1.68 m (5\'6")', 'Heiress, Executive & Author', 'French (Neuilly-sur-Seine, France)',
      '1987 – Present', 'First woman in history to surpass a $100 billion fortune (December 2023)',
      'Granddaughter of L\'Oréal founder Eugène Schueller and longtime head of the family\'s ~35% stake in the cosmetics giant',
      'Private classical pianist who authored books on Greek mythology and Jewish-Christian relations',
      'Became the world\'s richest woman after inheriting the fortune of her mother Liliane Bettencourt (Initials: F. B. M.)'
    ], 'hard');

  add('Dieter Schwarz', ['Billionaires'], ['schwarz'],
    'Ultra-reclusive German retail billionaire who built discount supermarket giant Lidl and Kaufland.', [
      'Male', '87 years old', '1.75 m (5\'9")', 'Retail Magnate & Billionaire', 'German (Heilbronn, Germany)',
      '1963 – Present', 'Built Schwarz Group into Europe\'s largest retailer by revenue and became Germany\'s wealthiest individual',
      'Opened the first Lidl discount grocery store in 1973 and expanded it to over 12,000 stores across 30+ countries',
      'Paid a retired schoolteacher 1,000 Deutsche Marks for the rights to use the name "Lidl" so it wouldn\'t read "Schwarzmarkt" (black market)',
      'So fiercely private that only a handful of public photographs of him exist (Initials: D. S.)'
    ], 'hard');

  add('Jim Simons', ['Billionaires', 'History'], ['james simons', 'simons', 'quant king'],
    'Code-breaking mathematician who founded Renaissance Technologies and pioneered quantitative hedge fund trading.', [
      'Male', 'Lived 86 years (1938 – 2024)', '1.80 m (5\'11")', 'Mathematician, Hedge Fund Founder & Philanthropist', 'American (Newton, Massachusetts)',
      '1961 – 2024', 'His Medallion Fund averaged ~66% annual returns before fees over three decades — unmatched on Wall Street',
      'Co-developed Chern-Simons theory in geometry before founding Renaissance Technologies in 1982',
      'Worked as a Cold War codebreaker for the NSA and hired physicists and mathematicians rather than MBAs',
      'Donated billions to math and autism research; dubbed the "Quant King" (Initials: J. S.)'
    ], 'hard');

  add('Ken Griffin', ['Billionaires'], ['kenneth griffin', 'griffin'],
    'American hedge fund billionaire who started trading convertible bonds from his Harvard dorm room to build Citadel.', [
      'Male', '58 years old', '1.80 m (5\'11")', 'Hedge Fund Manager & Market Maker', 'American (Daytona Beach, Florida)',
      '1987 – Present', 'Founded Citadel, which set a hedge fund industry record with $16 billion in profit in 2022 alone',
      'Also founded electronic market maker Citadel Securities, handling a massive share of U.S. retail stock trades',
      'Paid a record $44.6 million in 2024 for "Apex," the most complete Stegosaurus fossil ever auctioned',
      'Relocated his firm\'s headquarters from Chicago to Miami and bought a $238M Manhattan penthouse (Initials: K. G.)'
    ], 'hard');

  add('Charlie Munger', ['Billionaires', 'History'], ['charles munger', 'munger'],
    'Sharp-tongued American investor and Warren Buffett\'s right-hand partner at Berkshire Hathaway for 45 years.', [
      'Male', 'Lived 99 years (1924 – 2023)', '1.85 m (6\'1")', 'Investor, Lawyer & Philanthropist', 'American (Omaha, Nebraska)',
      '1948 – 2023', 'Helped steer Berkshire Hathaway from a struggling textile mill into a nearly trillion-dollar conglomerate',
      'Served as Vice Chairman of Berkshire Hathaway and Chairman of Daily Journal Corporation; inspired Poor Charlie\'s Almanack',
      'Persuaded Warren Buffett to shift from buying cheap "cigar butt" stocks to owning wonderful businesses at fair prices',
      'Thick-glasses-wearing sage famed for his latticework of mental models and dry wit (Initials: C. M.)'
    ], 'hard');

  add('Phil Knight', ['Billionaires'], ['philip knight', 'knight', 'buck knight'],
    'Former Oregon track runner who co-founded Nike out of the trunk of his car.', [
      'Male', '88 years old', '1.78 m (5\'10")', 'Business Magnate & Author', 'American (Portland, Oregon)',
      '1964 – Present', 'Built Blue Ribbon Sports into Nike, the world\'s largest athletic footwear and apparel brand',
      'Co-founded the company with his college track coach Bill Bowerman and penned the bestselling memoir Shoe Dog',
      'Paid Portland State graphic design student Carolyn Davidson just $35 in 1971 to create the Swoosh logo',
      'Longtime Oregon Ducks mega-donor known by his college nickname "Buck" (Initials: P. K.)'
    ], 'hard');

  add('Rupert Murdoch', ['Billionaires'], ['murdoch', 'keith rupert murdoch'],
    'Australian-born media titan who built News Corp and Fox into one of the most influential press empires in history.', [
      'Male', '95 years old', '1.75 m (5\'9")', 'Media Mogul & Business Magnate', 'Australian-American (Melbourne, Australia)',
      '1952 – Present', 'Turned a single inherited Adelaide newspaper into a transatlantic TV, film, and publishing colossus',
      'Founded Fox Broadcasting and Fox News; owned The Wall Street Journal, The Times, The Sun, and 20th Century Fox',
      'Stepped down as chairman of Fox Corp and News Corp in 2023, handing leadership to his son Lachlan',
      'Nonagenarian press baron whose family dynasty inspired HBO\'s drama Succession (Initials: R. M.)'
    ], 'hard');

})();
