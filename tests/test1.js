/* A2 Key practice simulator – content of one test. Original practice material.
   To make a new test: copy this file as test2.js, change "test1" to "test2" on the
   next two lines, change the title, edit the content, and add one line to tests/list.js.
   Optional audio: audio/test2/listening-part2.mp3, -part3.mp3, -part5.mp3 */
window.A2KEY_TESTS=window.A2KEY_TESTS||{};
window.A2KEY_TESTS.test1={title:'Practice Test 1',

rw:{title:'Reading and Writing',minutes:60,parts:[
 {name:'Part 1',range:'Questions 1–6',instr:'For each question, choose the correct answer.',layout:'single',items:[
  {n:1,stim:'<div class="stim sign"><b>SWIMMING POOL</b>\n\nMembers £3 · Visitors £5\nChildren under 5 must be with an adult.</div>',opts:['Very young children cannot use the pool alone.','Adults pay more than children to swim here.','You have to be a member to use this pool.'],ans:0},
  {n:2,stim:'<div class="stim phone"><div class="scr"><div class="who">Lucy</div><div class="bub">Hi Sam,\nI’ve missed the 6.15 bus and the next one is in half an hour. Start dinner without me!\nLucy</div></div></div>',opts:['Lucy wants Sam to wait for her before he eats.','Lucy will get home later than she planned.','Lucy is asking Sam to meet her at the bus stop.'],ans:1},
  {n:3,stim:'<div class="stim nboard"><div class="paper"><b>CITY LIBRARY</b>\n\nPlease return books to the desk, not to the shelves.</div></div>',opts:['Put your books back in the correct place on the shelves.','Ask at the desk if you cannot find a book.','Give your books to the staff when you bring them back.'],ans:2},
  {n:4,stim:'<div class="stim email"><div class="bar"><i></i><i></i><i></i> New message</div><div class="hd"><b>To:</b> All students\n<b>From:</b> Mr Hall</div><div class="bd">Tomorrow’s English class will be in Room 12, not Room 4, because the heating in Room 4 is broken. Same time as usual.</div></div>',opts:['Tomorrow’s class will start at a different time.','Tomorrow’s class will be in a different place.','There will be no English class tomorrow.'],ans:1},
  {n:5,stim:'<div class="stim sign"><b>CAFÉ LUNA</b>\n\nBreakfast is served until 11.30.\nAfter that, please ask for our lunch menu.</div>',opts:['You cannot order breakfast here in the afternoon.','Lunch is ready earlier than 11.30.','Ask the staff if you want breakfast after 11.30.'],ans:0},
  {n:6,stim:'<div class="stim note">Dan,\nYour mum phoned. She can’t pick you up after football today. Take the bus and call her when you get home.\nKarim</div>',opts:['Dan should phone his mum from the football club.','Dan’s mum will meet him at the bus stop.','Dan has to travel home without his mum today.'],ans:2}
 ]},
 {name:'Part 2',range:'Questions 7–13',instr:'For each question, choose the correct answer.',layout:'split',
  left:`<h3>A new hobby</h3>
  <p><b>Marta</b><br>I started painting classes last year because a friend at work told me about them. The classes are every Thursday evening at the art centre near my office, so I go there straight after work. They aren’t cheap, but the teacher is excellent and I have learned a lot. At first, my pictures were terrible and I didn’t show them to anyone! Now I also paint in the park at weekends when the weather is good. My husband says our flat is full of pictures. Last month a neighbour saw one of them and paid me for it, which was a lovely surprise.</p>
  <p><b>Joel</b><br>I began running two years ago when my doctor said I needed more exercise. I didn’t join a club or buy special clothes. I just put on some old trainers and went to the park near my flat before work. It costs nothing, which is great. I found it very hard at the start and I wanted to stop after a week. Then my sister started coming with me, and now we run together three times a week. A friend gave me a running watch for my birthday last year, but I never use it. Next spring we want to run in a race in another city.</p>
  <p><b>Priya</b><br>My parents gave me a guitar when I finished university, and that is how it all began. I am learning to play with video lessons on the internet, and I pay a little for them every month. I practise in my bedroom after dinner, so I don’t need to go anywhere. My brother plays the drums and he sometimes helps me at weekends, when he visits. I’m still not very good, but I enjoy it a lot. I would like to join a band one day, but first I need to learn some more songs.</p>`,
  items:[
  {n:7,q:'Who does their hobby with someone in their family several times a week?',opts:['Marta','Joel','Priya'],ans:1},
  {n:8,q:'Who has made some money from their hobby?',opts:['Marta','Joel','Priya'],ans:0},
  {n:9,q:'Who started their hobby after getting a present?',opts:['Marta','Joel','Priya'],ans:2},
  {n:10,q:'Who pays nothing to do their hobby?',opts:['Marta','Joel','Priya'],ans:1},
  {n:11,q:'Who heard about their hobby from a colleague?',opts:['Marta','Joel','Priya'],ans:0},
  {n:12,q:'Who never has to leave home to do their hobby?',opts:['Marta','Joel','Priya'],ans:2},
  {n:13,q:'Who is planning to travel to do their hobby?',opts:['Marta','Joel','Priya'],ans:1}
 ]},
 {name:'Part 3',range:'Questions 14–18',instr:'For each question, choose the correct answer.',layout:'split',
  left:`<h3>Leaving the city</h3>
  <p><i>Anna Novak tells us why she left her office job to open a small café in a village.</i></p>
  <p>Three years ago, Anna Novak was working for a bank in a big city. ‘The money was good and I liked my colleagues,’ she says, ‘but I sat at a computer for ten hours a day and I was always tired.’ One weekend she visited her aunt in a small village in the mountains and noticed that there was nowhere to have a coffee. That gave her an idea.</p>
  <p>Anna didn’t know anything about cafés, so she did a short course in the evenings while she was still at the bank. Then she found an old shop in the village. It was cheap, but it needed a lot of work. Her father painted the walls and her brother built the tables. For Anna, the most difficult thing was learning to make good bread – it took her months.</p>
  <p>The café opened in May. At first, only tourists came in, and Anna was worried. Then she started a book club on Wednesday afternoons, and people from the village began to come too. Now it is busy every day.</p>
  <p>Anna works more hours than she did at the bank and she earns less, but she is happy. ‘I know all my customers’ names,’ she says. ‘That never happened in the city.’ Next year she is going to give cooking lessons for children in the café.</p>`,
  items:[
  {n:14,q:'Why did Anna want to leave her job at the bank?',opts:['She didn’t earn enough money.','She didn’t like the people there.','The work made her feel tired.'],ans:2},
  {n:15,q:'Anna got the idea for the café when she',opts:['did an evening course.','went to see a relative.','found an old shop.'],ans:1},
  {n:16,q:'What was the hardest thing for Anna before the café opened?',opts:['learning to bake','painting the shop','making the furniture'],ans:0},
  {n:17,q:'Why did people from the village start coming to the café?',opts:['Tourists told them about it.','Anna made the prices lower.','Anna organised an activity there.'],ans:2},
  {n:18,q:'What is Anna going to do next year?',opts:['teach young people to cook','go back to work in the city','open another café'],ans:0}
 ]},
 {name:'Part 4',range:'Questions 19–24',instr:'For each question, choose the correct answer.',layout:'split',
  left:`<h3>Bees</h3>
  <p>Bees are very important insects. They [[19]] honey, which people have eaten for thousands of years. A bee visits many flowers every day to [[20]] food. Bees live together in large groups, and each bee has a different [[21]] to do. Some bees clean the home, and others look after the young.</p>
  <p>Bees cannot see the colour red, but they have a very good [[22]] of smell. When a bee finds some flowers, it [[23]] the other bees where they are by doing a special dance. Today there are fewer bees than in the past, so many people are [[24]] flowers in their gardens to help them.</p>`,
  items:[
  {n:19,opts:['make','do','build'],ans:0},
  {n:20,opts:['earn','collect','spend'],ans:1},
  {n:21,opts:['work','employment','job'],ans:2},
  {n:22,opts:['sense','feeling','idea'],ans:0},
  {n:23,opts:['says','speaks','tells'],ans:2},
  {n:24,opts:['rising','growing','adding'],ans:1}
 ]},
 {name:'Part 5',range:'Questions 25–30',instr:'For each question, write the correct answer. Write <b>one</b> word for each gap.',layout:'full',
  body:`<div class="notice" style="max-width:640px;font-size:1rem;line-height:2">Hi Carla,

How are you? I’m writing to tell you about my new flat. I moved here two weeks [[25]] and I love it. It’s [[26]] the third floor and it has two bedrooms, so there is a lot of space for my things. The kitchen is small, [[27]] there is a big living room with a balcony. In the evening I like sitting there with a cup of tea.

Would you like to come and visit me next weekend? There [[28]] a train from your town every hour, and I can meet you [[29]] the station. Let me know [[30]] time you want to arrive.

See you soon,
Ben</div>`,
  items:[
  {n:25,type:'text',ans:['ago']},{n:26,type:'text',ans:['on']},{n:27,type:'text',ans:['but','although','though']},
  {n:28,type:'text',ans:['is']},{n:29,type:'text',ans:['at','in','outside']},{n:30,type:'text',ans:['what','which']}
 ]},
 {name:'Part 6',range:'Question 31',instr:'Write your answer in the box. Write <b>25 words</b> or more.',layout:'split',
  left:`<p>You want to go to the cinema with your English friend Alex on Saturday.</p><p>Write a message to Alex.</p><p>In your message:</p><ul style="line-height:1.8"><li>ask Alex to come with you</li><li>say which film you want to see</li><li>say where you can meet.</li></ul>`,
  items:[{n:31,type:'writing',min:25,check:['Did you ask Alex to come?','Did you say which film?','Did you say where to meet?','Did you start and finish like a message (Hi Alex, … / See you, …)?'],
   model:'Hi Alex,\nWould you like to come to the cinema with me on Saturday? I want to see the new action film, “Night Train”. We can meet outside the cinema at seven o’clock.\nSee you,\nSam'}]},
 {name:'Part 7',range:'Question 32',instr:'Look at the three pictures. Write the story shown in the pictures. Write <b>35 words</b> or more.',layout:'split',
  left:`<div class="story"><div><i>1</i>🧑🐕🌳</div><div><i>2</i>🐕💨🦆💦</div><div><i>3</i>🧑🛁🐕</div></div><p class="note">Picture 1: a person and a dog in the park. Picture 2: the dog runs after a duck and jumps into the lake. Picture 3: at home, the person is washing the dog.</p>`,
  items:[{n:32,type:'writing',min:35,check:['Is there something about each of the three pictures?','Did you use the past (went, saw, jumped, was…)?','Did you join ideas with and, but, because, then?'],
   model:'Last Sunday, Leo went to the park with his dog, Max. Suddenly, Max saw a duck and ran after it. He jumped into the lake and got very dirty. Then Leo took Max home and washed him in the bath.'}]}
]},
listening:{title:'Listening',minutes:35,parts:[
 {name:'Part 1',range:'Questions 1–5',instr:'For each question, choose the correct answer. Press Play to hear the recording. You will hear it twice.',layout:'single',items:[
  {n:1,q:'What time will they leave home?',pics:1,opts:['6.30','6.45','7.15'],ans:1,audio:[['W','The concert starts at quarter past seven, doesn’t it?'],['M','Yes, but I’d like to be there early to find our seats.'],['W','OK. It takes about half an hour by car. Shall we leave at half past six?'],['M','Mm, I don’t finish work until six, and I need time to change my clothes. Quarter to seven?'],['W','All right, but no later than that.']]},
  {n:2,q:'What will the man order?',pics:1,opts:['fish','soup','pizza'],ans:2,audio:[['W','Are you ready to order? The fish here is very good.'],['M','I had fish for lunch, actually. What’s the soup today?'],['W','Tomato, I think. But you always have soup.'],['M','That’s true. OK, I’ll try something different. I’m going to have a pizza. And you?'],['W','The fish for me.']]},
  {n:3,q:'Which bag does the woman decide to buy?',pics:1,opts:['backpack','suitcase','handbag'],ans:0,audio:[['M','Can I help you?'],['W','Yes, I’m going away for the weekend and I need a new bag. How much is that suitcase?'],['M','It’s eighty pounds.'],['W','Oh, that’s a lot. And it’s too big for two days. What about the handbag?'],['M','That’s very small. You can’t put clothes in it.'],['W','You’re right. I’ll take the backpack, then. It’s cheaper, too.']]},
  {n:4,q:'Where will they meet?',pics:1,opts:['station','cafe','cinema'],ans:1,audio:[['M','Shall I wait for you at the station tomorrow?'],['W','My train doesn’t stop there now. I’m coming by bus.'],['M','Oh. Outside the cinema, then? The film starts at eight.'],['W','It’s going to rain, and I don’t want to stand in the street. There’s a café next door. Let’s meet inside at half past seven.'],['M','Good idea. See you there.']]},
  {n:5,q:'What does the man need to buy?',pics:1,opts:['milk','bread','eggs'],ans:2,audio:[['M','I’m going to the shop. Do we need any milk?'],['W','No, there are two bottles in the fridge. But we haven’t got any bread.'],['M','I bought some this morning. It’s in the cupboard.'],['W','Oh, sorry. Then just get some eggs. I want to make a cake and we’ve only got one.'],['M','OK. Eggs. Back in ten minutes.']]}
 ]},
 {name:'Part 2',range:'Questions 6–10',instr:'For each question, write the correct answer in the gap. Write <b>one word</b> or <b>a number</b> or <b>a date</b> or <b>a time</b>. You will hear a woman telling people about a cooking course.',layout:'full',
  intro:'You will hear a woman telling people about a cooking course.',
  audio:[['W','Hello, and thank you for coming this evening. I’d like to tell you about our new cooking course for beginners. We wanted to start in February, but the kitchen wasn’t ready, so the course now begins on the fourteenth of March, and it finishes at the end of May. There is one class a week. Last year the classes were on Mondays, but this year they are every Wednesday, because the college is closed on Monday evenings. Please arrive at about quarter past six to wash your hands and get ready. The class starts at half past six and finishes at nine o’clock. Now, the price. The course costs ninety-five pounds. That is fifteen pounds more than last year, but this time the food is included, so you don’t have to bring anything with you. Your teacher is Mr Dalby. I’ll spell that for you. It’s D, A, L, B, Y. He worked in a hotel restaurant for twenty years, and he’s an excellent teacher. If you’d like to join, please write your name on the list by the door before you leave. Has anyone got any questions?']],
  body:`<div class="notice" style="max-width:520px;font-size:1rem;line-height:2.2"><b>Cooking course for beginners</b>

Course begins on: 14th [[6]]
Classes are every: [[7]]
Class starts at: [[8]] p.m.
Price of course: £ [[9]]
Teacher’s name: Mr [[10]]</div>`,
  items:[{n:6,type:'text',ans:['March']},{n:7,type:'text',ans:['Wednesday','Wednesdays']},{n:8,type:'text',ans:['6.30','half past six','six thirty']},{n:9,type:'text',ans:['95','ninety-five','ninety five']},{n:10,type:'text',ans:['Dalby']}]},
 {name:'Part 3',range:'Questions 11–15',instr:'For each question, choose the correct answer. You will hear Dan talking to his friend Emma about his new flat.',layout:'full',
  intro:'You will hear Dan talking to his friend Emma about his new flat.',
  audio:[['M','Hi Emma! Sorry I didn’t call. I moved into my new flat last week.'],['W','Oh, great! Where is it? Near the university?'],['M','No, that area is too expensive. It’s in the old town, near the river. It’s a long way from the station, but that’s OK.'],['W','Nice. Which floor is it on?'],['M','The fourth. There’s no lift, so I’m getting fit!'],['W','Is it big?'],['M','Not really. One bedroom. But the living room is lovely. It’s got big windows and you can see the park.'],['W','So that’s your favourite room?'],['M','Well, I thought so at first. But I spend all my time in the kitchen. It’s small, but it’s new, and I love cooking there.'],['W','How much is it?'],['M','The man wanted six hundred and fifty pounds a month. I said that was too much, and now I pay six hundred. My old flat was five hundred and fifty.'],['W','That’s not bad. Do you live alone?'],['M','Yes. My brother wanted to move in with me, but he found a job in London.'],['W','Are the neighbours nice?'],['M','I’ve only met one. An old lady downstairs. She gave me a cake on my first day.'],['W','How kind!'],['W','How do you get to work now? By bus?'],['M','There is a bus, but it’s slow. I bought a second-hand bike. It only takes fifteen minutes. I don’t need my car any more, so I sold it.'],['W','Fifteen minutes! It took you an hour before.'],['M','I know. I can sleep longer in the morning now.'],['W','Good for you. Have you got everything you need?'],['M','Nearly. My parents gave me a sofa and my aunt gave me a table. But I still have to buy a bed. I’m sleeping on the sofa!'],['W','Oh no! I can help you look for one. Are you free on Saturday?'],['M','I’m working on Saturday morning, and on Sunday the shops are closed. What about Friday evening?'],['W','Yes, that’s fine. Then you can show me the flat.'],['M','Great. I’ll cook dinner for you.'],['W','Lovely. What time?'],['M','Come at seven. It’s number twelve, River Street.'],['W','OK. See you on Friday.']],
  items:[
  {n:11,q:'Where is Dan’s new flat?',opts:['near the university','near the river','near the station'],ans:1},
  {n:12,q:'Which room does Dan like best now?',opts:['the kitchen','the living room','the bedroom'],ans:0},
  {n:13,q:'How much does Dan pay each month?',opts:['£550','£600','£650'],ans:1},
  {n:14,q:'How does Dan travel to work?',opts:['by bus','by car','by bike'],ans:2},
  {n:15,q:'What does Dan still need to buy?',opts:['a bed','a sofa','a table'],ans:0}
 ]},
 {name:'Part 4',range:'Questions 16–20',instr:'For each question, choose the correct answer. Press Play to hear the recording. You will hear it twice.',layout:'single',items:[
  {n:16,q:'You will hear a man talking to a friend about his holiday. What did he like best?',opts:['the beaches','the food','the hotel'],ans:1,audio:[['W','How was Portugal?'],['M','Really good. The hotel was a bit noisy, and it was too hot to do much walking. Everyone told me the beaches were the best thing, and they were nice, but very busy. What I really loved was the food. We had fresh fish every night, and it was so cheap. I want to go back just for that.']]},
  {n:17,q:'You will hear a woman leaving a message for a friend. Why can’t she come tonight?',opts:['She has to work.','She is ill.','Her car is broken.'],ans:0,audio:[['W','Hi Paula, it’s Jenny. I’m really sorry, but I can’t come to your dinner tonight. No, I’m not ill again, don’t worry! And my car is fine now. It’s my boss. She’s asked me to stay late and finish a report for tomorrow morning. I’m so sorry. Can we have lunch at the weekend? Call me.']]},
  {n:18,q:'You will hear two friends talking about a film. What did the woman think of it?',opts:['It wasn’t funny.','The actors were bad.','It was too long.'],ans:2,audio:[['M','Did you enjoy the film last night?'],['W','Well, the actors were very good, and some parts were funny. But it was nearly three hours! I looked at my watch a lot. I think an hour and a half is enough for a story like that.'],['M','Oh. I wanted to see it at the weekend.'],['W','Take a cushion!']]},
  {n:19,q:'You will hear a man talking to a shop assistant. What is the problem with the jacket?',opts:['It is damaged.','It is too small.','It is the wrong colour.'],ans:0,audio:[['M','Hello. I bought this jacket here yesterday, and I’d like to change it.'],['W','Of course. Is it the wrong size?'],['M','No, the size is perfect, and I like the colour. But look. When I got home, I found this. There’s a hole in the pocket.'],['W','Oh, I’m sorry. I’ll get you another one.']]},
  {n:20,q:'You will hear a woman talking to a colleague. What is she going to do at the weekend?',opts:['go shopping','paint a room','visit the mountains'],ans:1,audio:[['M','Any plans for the weekend?'],['W','Well, I wanted to go to the mountains, but the weather’s going to be bad. My sister asked me to go shopping with her, but I hate shopping on Saturdays. So I’m going to stay at home and paint my bedroom. I bought the paint a month ago!'],['M','Good luck!']]}
 ]},
 {name:'Part 5',range:'Questions 21–25',instr:'For each question, choose the correct answer. You will hear Nick talking to a friend about a Sunday market. What did each person in his family buy?',layout:'full',
  intro:'You will hear Nick talking to a friend about a Sunday market. What did each person in his family buy?',
  options:['bag','book','clock','hat','lamp','picture','plant','shoes'],
  audio:[['W','Hi Nick. Did you go to the Sunday market with your family?'],['M','Yes, it was great. We were there all morning, and everyone bought something.'],['W','What did your mother get? She loves plants, doesn’t she?'],['M','She does, but she says the garden is full now. She found an old clock for the kitchen. It’s really beautiful.'],['W','And your father? Did he buy more books?'],['M','Not this time. He looked at some shoes for a long time, but they were too small. In the end he bought a hat for the summer.'],['W','What about your sister?'],['M','She wanted a picture for her bedroom, but it was very expensive. So she bought a book about art. It was only two pounds.'],['W','That’s cheap! Did your brother buy anything? He never spends money!'],['M','I know! He needs a new bag for college, but he didn’t like any of them. He got a lamp for his desk. He says he needs it to study at night.'],['W','And your grandmother?'],['M','She already has hundreds of books, so she didn’t want any more. She bought a plant for her balcony. A big one! I had to carry it home.'],['W','Poor you! And what about you?'],['M','Me? I only bought a coffee. I was too tired to shop!']],
  items:[{n:21,type:'select',label:'His mother',ans:2},{n:22,type:'select',label:'His father',ans:3},{n:23,type:'select',label:'His sister',ans:1},{n:24,type:'select',label:'His brother',ans:4},{n:25,type:'select',label:'His grandmother',ans:6}]}
]},
speaking:{
 notice:`<b>Nivel A1.</b> Estas respuestas de ejemplo son de un nivel A1. En un A1 no se espera más de ti. Siempre las puedes mejorar para niveles más altos.<br><span lang="en"><b>A1 level.</b> These model answers are A1 level. This is all you need at A1. You can always make them better for higher levels.</span>`,
 intro:`<p>The Speaking test is face to face, with two candidates and two examiners. It takes 8–10 minutes. Read the question, think about your answer, and then listen to the model answer. Then say <b>your</b> answer aloud.</p>`,
 tips:{
  basic:'<b>Datos personales</b>: present simple. Respuesta corta y clara.',
  habit:'<b>Hábitos</b>: present simple + adverbio de frecuencia (<i>always, usually, often, sometimes, never</i>).',
  belief:'<b>Opiniones y gustos</b>: present simple (<i>I think…, I like…, I prefer…</i>).',
  past:'<b>Pasado</b>: past simple (<i>went, saw, was, liked</i>). No arriesgues con el present perfect.',
  hyp:'<b>Preguntas hipotéticas</b>: <i>would</i> (<i>I would like…, I would go…, I would visit…</i>).',
  maybe:'<b>Futuro no seguro</b>: <i>will</i> + <i>maybe / perhaps</i>.',
  plan:'<b>Futuro con plan o intención</b>: <i>be going to</i>.',
  arranged:'<b>Futuro ya organizado</b> (con hora, sitio o personas): present continuous.',
  comp:'<b>Comparar</b>: adjetivo corto + <i>-er / -est</i> (<i>cheaper, the fastest</i>); adjetivo largo con <i>more / the most</i> (<i>more comfortable, the most expensive</i>).',
  adv:'<b>Ventajas y desventajas</b>: <i>An advantage is… / A disadvantage is…</i> + comparativos.'
 },
 sections:[
  {title:'Part 1 – Questions about you',note:'The examiner asks each candidate some questions. (3–4 minutes)',items:[
   {q:'What’s your name?',tip:'basic',a:'My name is Ana García.'},
   {q:'Where are you from?',tip:'basic',a:'I’m from Madrid, in Spain.'},
   {q:'Do you work or are you a student?',tip:'basic',a:'I’m a student. I study English at a school in my city.'},
   {q:'Where do you live?',tip:'basic',a:'I live in a small flat near the city centre. I live with my family.'}
  ]},
  {title:'Part 1 – Topic: free time',items:[
   {q:'What do you like doing at the weekend?',tip:'habit',a:'I usually go to the park with my friends. I sometimes watch a film at home.'},
   {q:'Who do you spend your free time with?',tip:'habit',a:'I often spend my free time with my family. On Sundays we always have lunch together.'},
   {q:'How often do you do sport?',tip:'habit',a:'I play football twice a week. I never go to the gym.'},
   {q:'What did you do last weekend?',tip:'past',a:'Last Saturday I went to the cinema with my sister. We saw a funny film. I liked it a lot.'},
   {q:'Now, please tell me something about a hobby you would like to try.',tip:'hyp',a:'I would like to try painting. I think it is relaxing. I would go to a class with my friend.'}
  ]},
  {title:'Part 1 – Topic: food and plans',items:[
   {q:'What is your favourite meal of the day?',tip:'belief',a:'My favourite meal is breakfast. I think it is the most important meal of the day.'},
   {q:'Who cooks in your home?',tip:'habit',a:'My mother usually cooks. I sometimes help her at the weekend.'},
   {q:'What are you going to eat this evening?',tip:'plan',a:'I’m going to have fish and salad. I bought the fish this morning.'},
   {q:'What are you doing next Saturday?',tip:'arranged',a:'I’m having dinner with my friends at eight o’clock. We have a table at an Italian restaurant.'},
   {q:'Where will you go on your next holiday?',tip:'maybe',a:'I don’t know. Maybe I will go to Portugal. Perhaps I will visit my cousin in Lisbon.'},
   {q:'Now, please tell me something about a restaurant you like.',tip:'comp',a:'I like a small Italian restaurant near my house. The pizza is very good, and it is cheaper than other restaurants. I go there once a month.'}
  ]},
  {title:'Part 2 – Talk together',note:'Here are some pictures that show different ways of travelling. <b>Do you like these different ways of travelling? Say why or why not.</b> The two candidates talk together. (5–6 minutes)',
   board:'<div class="board"><div>🚆<small>train</small></div><div>🚗<small>car</small></div><div>✈️<small>plane</small></div><div>🚲<small>bike</small></div><div>🚌<small>bus</small></div></div>',items:[
   {q:'Model conversation between candidate A and candidate B',tip:'comp',a:[['W','Do you like travelling by train?'],['M','Yes, I do. The train is faster than the bus, and it is more comfortable. And you?'],['W','I like the train too, but it is more expensive than the bus. I prefer the bike. It is cheaper.'],['M','Yes, but the bike is slower. And it is not good when it rains.'],['W','That’s true. What do you think about the plane?'],['M','I think the plane is the fastest, but it is the most expensive.'],['W','I agree. And the car?'],['M','I like the car, because I can go with my family.']]},
   {q:'Do you think travelling by plane is exciting?',tip:'belief',a:'Yes, I think it is exciting, because you can see the clouds. But I think airports are boring.'},
   {q:'Which of these ways of travelling do you like best?',tip:'comp',a:'I like the train best. It is the most comfortable.'},
   {q:'Do you prefer travelling alone or with friends? Why?',tip:'adv',a:'I prefer travelling with friends, because it is more fun. An advantage is that it is cheaper. A disadvantage is that it is noisier.'},
   {q:'Would you like to travel to another country next year? Where?',tip:'hyp',a:'Yes, I would like to go to Italy. I would visit Rome and I would eat a lot of pasta.'}
  ]}
 ],
 closing:`<p class="note"><b>Tips.</b> Give more than one word: answer and add a reason (<i>because…</i>). In Part 2, ask your partner questions too: <i>What do you think? And you? I agree.</i> If you don’t understand, say: <i>Sorry, can you repeat that, please?</i></p>`
}
};
