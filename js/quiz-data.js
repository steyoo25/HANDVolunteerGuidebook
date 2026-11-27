/* ============================================================
   DUKE HAND VOLUNTEER GUIDEBOOK — Quiz Questions
   ------------------------------------------------------------
   HOW TO EDIT
   - Each module has its own block below (MODULE 1 ... MODULE 4).
   - Each question has:
       question     the question text
       correct      the one correct answer
       wrong        three incorrect answers
       explanation  one sentence shown when a volunteer gets it wrong
       source       the sentence on the module page the question comes from
                    (for reviewers only; not shown to volunteers)
   - Answer order is shuffled automatically, so it doesn't matter where the
     correct answer is listed.
   - Questions must come only from text on the module pages.
   - Pass mark and number of questions per attempt live at the top of
     js/quiz.js.
   ============================================================ */

window.HAND_QUIZZES = {

  /* ══════════════════════════════════════════════════════════
     MODULE 1 — Understanding Dementia  (module1.html)
     ══════════════════════════════════════════════════════════ */
  module1: {
    title: 'Understanding Dementia',
    questions: [
      {
        question: 'Which brain region plays a central role in forming new memories?',
        correct: 'The hippocampus',
        wrong: ['The amygdala', 'The cortex', 'The spinal cord'],
        explanation: 'The module explains that the hippocampus plays a central role in forming new memories.',
        source: 'The first is the hippocampus, which plays a central role in forming new memories.'
      },
      {
        question: 'Which brain region is described as the outer layer of the brain, involved in higher-level thinking, decision-making, and language?',
        correct: 'The cortex',
        wrong: ['The hippocampus', 'The amygdala', 'The synapse'],
        explanation: 'The cortex is the outer layer of the brain involved in higher-level thinking, decision-making, and language.',
        source: 'The second is the cortex, which is the outer layer of the brain that is involved in higher-level thinking, decision-making, and language.'
      },
      {
        question: 'What does the amygdala do?',
        correct: 'Processes emotions and helps us respond to the world around us',
        wrong: ['Forms new memories', 'Controls language and decision-making', 'Sends signals along the spinal cord'],
        explanation: 'The amygdala processes emotions and helps us respond to the world around us.',
        source: 'Finally, the amygdala processes emotions and helps us respond to the world around us.'
      },
      {
        question: 'According to the module, what is the key difference between normal age-related forgetfulness and dementia?',
        correct: 'In dementia, memory loss and confusion become severe enough to interfere with everyday life',
        wrong: [
          'Normal aging never involves any forgetfulness',
          'Dementia only affects a person\'s ability to remember names',
          'There is no real difference between the two'
        ],
        explanation: 'The key difference is that in dementia, memory loss and confusion become severe enough to interfere with everyday life.',
        source: 'However, the key difference with dementia is that memory loss and confusion become severe enough to interfere with everyday life.'
      },
      {
        question: 'Which of these is listed as part of normal aging rather than dementia?',
        correct: 'Needing extra time to recall names',
        wrong: ['Forgetting close family members', 'Getting lost in familiar places', 'Being unable to perform basic daily tasks'],
        explanation: 'The Normal Aging vs. Dementia comparison lists needing extra time to recall names as normal aging; the other three are listed under dementia.',
        source: 'Needing extra time to recall names (Normal Aging column); Forgetting close family members / Getting lost in familiar places / Unable to perform basic daily tasks (Dementia column)'
      },
      {
        question: 'Alzheimer\'s disease is described as a "progressive" brain disorder. What does that mean?',
        correct: 'Symptoms gradually worsen over time',
        wrong: ['Symptoms appear suddenly and then go away', 'Symptoms stay the same for life', 'It only affects movement'],
        explanation: 'The module defines progressive as meaning symptoms gradually worsen over time.',
        source: 'It is a progressive brain disorder, meaning symptoms gradually worsen over time.'
      },
      {
        question: 'In Alzheimer\'s disease, what are amyloid plaques?',
        correct: 'Clumps that form between brain cells and disrupt communication',
        wrong: [
          'Twisted fibers that build up inside brain cells',
          'New brain cells that replace damaged ones',
          'Chemical signals sent across synapses'
        ],
        explanation: 'Amyloid plaques are clumps that form between brain cells and disrupt communication.',
        source: 'First, amyloid plaques are clumps that form between brain cells and disrupt communication.'
      },
      {
        question: 'In Alzheimer\'s disease, what are tau tangles?',
        correct: 'Twisted fibers that build up inside brain cells and interfere with their ability to function',
        wrong: [
          'Clumps that form between brain cells',
          'Scar tissue on the outside of the brain',
          'Extra connections that form between neurons'
        ],
        explanation: 'Tau tangles are twisted fibers that build up inside the cells themselves and interfere with their ability to function.',
        source: 'Second, tau tangles are twisted fibers that build up inside the cells themselves and interfere with their ability to function.'
      },
      {
        question: 'According to the module, why is memory loss often one of the earliest and most noticeable symptoms of Alzheimer\'s?',
        correct: 'Parts of the brain shrink over time, particularly the hippocampus',
        wrong: [
          'The amygdala stops processing emotions first',
          'The spinal cord is affected before the brain',
          'Memory loss is caused by normal aging, not the disease'
        ],
        explanation: 'Mass cell death causes parts of the brain to shrink, particularly the hippocampus, which is why memory loss is often an early symptom.',
        source: 'Over time, mass cell death causes parts of the brain to physically shrink — particularly the hippocampus, which is why memory loss is often one of the earliest and most noticeable symptoms of Alzheimer\'s.'
      },
      {
        question: 'Which best describes how dementia is diagnosed?',
        correct: 'Several steps, such as reviewing medical history, discussing symptoms, and cognitive tests',
        wrong: [
          'A single quick test',
          'Brain imaging alone, in every case',
          'Volunteers assess residents during visits'
        ],
        explanation: 'Diagnosis is not a single test; it typically involves medical history, a discussion of symptoms, cognitive tests, and sometimes brain imaging.',
        source: 'Diagnosing dementia is not as simple as a single test and typically involves several steps.'
      },
      {
        question: 'Which is a reason the module gives for why early diagnosis matters?',
        correct: 'It gives families time and information to plan ahead for care',
        wrong: [
          'It guarantees the disease will not progress',
          'It means the person no longer needs support',
          'It replaces the need for cognitive tests'
        ],
        explanation: 'For families, early diagnosis provides the time and information needed to plan ahead for care.',
        source: 'For families, it provides the time and information needed to plan ahead for care and make important decisions before the disease progresses.'
      },
      {
        question: 'The module lists four non-medication approaches. Which one does it say volunteers play a huge role in, by combating isolation?',
        correct: 'Social engagement',
        wrong: ['Brain imaging', 'Cognitive testing', 'Medication management'],
        explanation: 'Under Social Engagement, the module says volunteers play a huge role in combating isolation.',
        source: 'Social Engagement — You play a huge role in combating isolation'
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════
     MODULE 2 — Music & Sound-Based Initiatives  (module2.html)
     ══════════════════════════════════════════════════════════ */
  module2: {
    title: 'Music & Sound-Based Initiatives',
    questions: [
      {
        question: 'How does the module define music therapy?',
        correct: 'Using music interventions to achieve individualized goals',
        wrong: [
          'Performing concerts for large audiences',
          'Teaching residents to read sheet music',
          'Playing background music during meals'
        ],
        explanation: 'Music therapy is the practice of using music interventions to achieve individualized goals, which can involve singing, composing or listening.',
        source: 'Music Therapy is the practice of using music interventions to achieve individualized goals. This can involve singing, composing or listening to music.'
      },
      {
        question: 'For individuals with dementia or Alzheimer\'s, what can personalized playlists of classics from their youth do, according to the module?',
        correct: 'Trigger memory recall, foster communication, and enhance emotional responses',
        wrong: [
          'Replace the need for social interaction',
          'Only provide background noise',
          'Make residents more agitated'
        ],
        explanation: 'Personalized playlists of classics from their youth can trigger memory recall, foster communication, and enhance emotional responses.',
        source: 'Especially for individuals with dementia or Alzheimer\'s disease, personalized playlists composed of classics from their youth can trigger memory recall, foster communication, and enhance emotional responses, even in individuals who normally don\'t express themselves as well.'
      },
      {
        question: 'Which conversation starter does the module suggest for musical conversations?',
        correct: 'Ask about a concert they have gone to and how that experience made them feel',
        wrong: [
          'Quiz them on the exact year a song was released',
          'Ask them to name every member of a band',
          'Avoid asking about music from their past'
        ],
        explanation: 'The module suggests asking residents about a concert they have gone to in the past and how that experience made them feel.',
        source: 'Share concert memories: Ask the residents about a concert they have gone to in the past and how that experience made them feel.'
      },
      {
        question: 'When two or more volunteers play or sing together, what does the module say can create a sense of participation and shared joy?',
        correct: 'Simple harmonies or call-and-response patterns',
        wrong: [
          'Playing as loudly as possible',
          'Only performing complex, technical pieces',
          'Asking residents to sit quietly and listen'
        ],
        explanation: 'Even simple harmonies or call-and-response patterns can create a sense of participation and shared joy.',
        source: 'Even simple harmonies or call-and-response patterns can create a sense of participation and shared joy, while boosting confidence for both volunteers and residents.'
      },
      {
        question: 'Which is given as an example of a group music activity that does not require live music?',
        correct: 'Music bingo or trivia',
        wrong: [
          'A solo violin recital',
          'A string quartet performance',
          'A live jazz band'
        ],
        explanation: 'Group music events do not always require live music; musical games like music bingo or trivia are one option.',
        source: 'Musical games: Music bingo or trivia add an extra layer of excitement, encouraging residents to listen, remember, and celebrate together.'
      },
      {
        question: 'Who does the module say volunteers should coordinate with to ensure smooth transitions, favorite song selections, and inclusive participation?',
        correct: 'Staff at each site',
        wrong: ['Residents\' doctors', 'Local radio stations', 'No one; volunteers should plan alone'],
        explanation: 'The module says to coordinate with staff at each site to ensure smooth transitions, favorite song selections, and inclusive participation.',
        source: 'Coordinate with staff at each site to ensure smooth transitions, favorite song selections, and inclusive participation.'
      },
      {
        question: 'In a one-on-one session, you hum a familiar tune and the resident smiles and taps their foot. What does the module suggest?',
        correct: 'Follow their lead and encourage them',
        wrong: [
          'Stop and switch to a different activity',
          'Correct their rhythm',
          'Ask them to stay still so they can listen'
        ],
        explanation: 'If you notice a resident smile, tap their foot, or begin to sing, the module says to follow their lead and encourage them.',
        source: 'If you notice them smile, tap their foot, or begin to sing, follow their lead and encourage them.'
      },
      {
        question: 'In a one-on-one session, what should you do if the resident seems unsure?',
        correct: 'Be patient, slow down, and try a different song',
        wrong: [
          'End the session right away',
          'Play the same song louder',
          'Insist that they sing along'
        ],
        explanation: 'If they seem unsure, the module says to be patient, slow down, and try a different song.',
        source: 'If they seem unsure, be patient, slow down, and try a different song.'
      },
      {
        question: 'What kind of music does the module recommend choosing for one-on-one sessions?',
        correct: 'Soothing music and rhythms that are meaningful to the resident',
        wrong: [
          'Loud, high-energy music to keep them alert',
          'Whatever is currently popular with volunteers',
          'Unfamiliar music so they hear something new'
        ],
        explanation: 'Rather than loud or overwhelming sounds, choose soothing music and rhythms that are meaningful to them.',
        source: 'Rather than loud or overwhelming sounds, choose soothing music and rhythms that are meaningful to them.'
      },
      {
        question: 'According to the module, what is the goal of one-on-one music engagement?',
        correct: 'Not to be a musician, but to have fun with residents and encourage their participation',
        wrong: [
          'To give a polished musical performance',
          'To teach residents to play an instrument well',
          'To test how many songs residents remember'
        ],
        explanation: 'The goal is not to be a musician, but to have fun with residents and encourage their participation.',
        source: 'The goal is not to be a musician, but to have fun with residents and encourage their participation.'
      },
      {
        question: 'Which simple instruments does the module suggest offering residents so they can play along?',
        correct: 'Maracas, bongos, and tambourines',
        wrong: ['Piano, violin, and cello', 'Trumpet, trombone, and tuba', 'Electric guitar and drum kit'],
        explanation: 'The module suggests offering simple instruments like maracas, bongos, and tambourines.',
        source: 'Offer simple instruments like maracas, bongos, and tambourines, and invite them to clap and play along to the beat.'
      },
      {
        question: 'You have an idea for a long-term music initiative, like an instrument closet. Who should you bring it to?',
        correct: 'The HAND executive team',
        wrong: ['The residents\' families', 'A local music store', 'No one; start it on your own'],
        explanation: 'Volunteers are encouraged to bring suggestions for music initiatives to the HAND executive team, who can help coordinate fundraising and partners.',
        source: 'Beyond incorporating music into creative engagement sessions, volunteers are also encouraged to bring any suggestions for music initiatives to the HAND executive team.'
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════
     MODULE 3 — Timeslips Creative Engagement  (module3.html)
     ══════════════════════════════════════════════════════════ */
  module3: {
    title: 'Timeslips Creative Engagement',
    questions: [
      {
        question: 'What is the goal of creative engagement in Timeslips?',
        correct: 'Shift the focus from "what is true" to "what is possible" and relieve the pressure of memory',
        wrong: [
          'Help residents remember facts about their past accurately',
          'Test residents\' memory in a fun way',
          'Teach residents to write stories correctly'
        ],
        explanation: 'The goal is to shift the focus from "what is true" to "what is possible," relieving the pressure of memory.',
        source: 'Goal: Shift the focus from "what is true" to "what is possible." We want to relieve the pressure of memory.'
      },
      {
        question: 'In the Timeslips context, what does "creativity" mean?',
        correct: 'Simply the action of expressing something, emphasizing imagination over accuracy',
        wrong: [
          'Coming up with something completely original or novel',
          'Producing a story that is factually accurate',
          'Following a story template exactly'
        ],
        explanation: 'In this space, creativity is simply the action of expressing something, emphasizing imagination over accuracy.',
        source: 'In this space, creativity is simply the action of expressing something, emphasizing imagination over accuracy.'
      },
      {
        question: 'A resident says the dog in the picture is flying. Which response follows the "Yes, and..." rule?',
        correct: '"A flying dog! Where is it flying to?"',
        wrong: [
          '"Look again, dogs can\'t fly."',
          '"Let\'s stick to what\'s actually in the picture."',
          '"Do you remember if you ever owned a dog?"'
        ],
        explanation: 'The "Yes, and..." rule means accepting absolutely every answer and rolling with it, for example: "A flying dog! Where is it flying to?"',
        source: 'Accept absolutely every answer. If someone says the dog in the picture is flying, try to roll with it: "A flying dog! Where is it flying to?"'
      },
      {
        question: 'Which of these is a "beautiful question"?',
        correct: '"What does the air smell like?"',
        wrong: [
          '"What year was this photo taken?"',
          '"Do you remember where you grew up?"',
          '"What is the name of the city in this photo?"'
        ],
        explanation: 'Beautiful questions encourage imagination rather than testing memory or knowledge; "What does the air smell like?" is one of the module\'s sensory examples.',
        source: 'Beautiful questions encourage people\'s imaginations and promote creativity in storytelling, rather than testing someone\'s memory or knowledge.'
      },
      {
        question: 'Why does the module suggest echoing people\'s responses?',
        correct: 'To demonstrate that you\'re actively listening to them',
        wrong: [
          'To correct any mistakes they made',
          'To fill silence so the session moves faster',
          'To check whether they remember what they said'
        ],
        explanation: 'Echoing people\'s responses demonstrates that you\'re actively listening to them.',
        source: '2.) echoing people\'s responses to demonstrate that you\'re actively listening to them.'
      },
      {
        question: 'When is an individual story a good choice?',
        correct: 'When the person prefers more control and enjoys using their imagination to create a deeper story',
        wrong: [
          'When the person is hesitant or not very engaged',
          'When you want the session to be more playful and funny',
          'Whenever more than one resident is present'
        ],
        explanation: 'Individual stories are perfect if the person prefers more control and enjoys using their imagination; they may not go as well if the person is hesitant.',
        source: 'Perfect if the person prefers more control over the session and enjoys using their imagination to create a deeper story.'
      },
      {
        question: 'Why can group stories work well?',
        correct: 'They help reinforce a sense of community and are often more playful and funny',
        wrong: [
          'They give each person total control of the story',
          'They work even when the group can\'t collaborate',
          'They are quieter and more focused than individual stories'
        ],
        explanation: 'Group stories help reinforce a sense of community and are often more playful and funny, as long as the group can collaborate effectively.',
        source: 'Works well because it helps reinforce a sense of community among participants, and is often more playful and funny—as long as the group can collaborate effectively.'
      },
      {
        question: 'Why should you have something to write residents\' ideas down on?',
        correct: 'So they see their words have value',
        wrong: [
          'So you can check their answers for accuracy later',
          'So you can report their memory to staff',
          'So you don\'t have to listen closely'
        ],
        explanation: 'The module lists something to write their ideas down on, so they see their words have value.',
        source: 'Something to write their ideas down on (so they see their words have value)'
      },
      {
        question: 'What is the final step in running a creative engagement session?',
        correct: 'Read the imaginative story back to them and celebrate what you built together',
        wrong: [
          'Ask them which parts of the story were true',
          'Pass around the image or object',
          'Ask a broad opening question'
        ],
        explanation: 'The last step is to read the imaginative story back to them and celebrate what you built together.',
        source: 'Read the imaginative story back to them. Celebrate what you built together.'
      },
      {
        question: 'Which communication tip does the module give?',
        correct: 'Sit at eye level, keep warm eye contact, and project your voice clearly without shouting',
        wrong: [
          'Stand so everyone can see you, and speak loudly',
          'Move quickly to the next question to keep energy up',
          'Avoid eye contact so residents don\'t feel pressured'
        ],
        explanation: 'The module says to sit at eye level, maintain warm eye contact, project your voice clearly without shouting, and give plenty of time to answer.',
        source: 'Sit at eye level, maintain warm eye contact, and project your voice clearly without shouting.'
      },
      {
        question: 'In the demo, the volunteer asked "what do you think his name could be?" without offering a list of names. Why was that effective?',
        correct: 'It gave total creative freedom and immediately gave ownership over the story',
        wrong: [
          'It tested whether the resident remembered the man',
          'It kept the story short',
          'It let the volunteer choose the name'
        ],
        explanation: 'By not providing a list of names, the volunteer gave total creative freedom, which immediately gave ownership over the story.',
        source: 'By not providing a list of names, the volunteer gave total creative freedom. This immediately gave ownership over the story.'
      },
      {
        question: 'In the demo, the volunteer noticed a jukebox and asked what music the character would enjoy. What technique is this?',
        correct: 'Sensory expansion: shifting from what was happening to what was heard',
        wrong: [
          'Testing the resident\'s knowledge of music history',
          'Correcting the resident\'s version of the story',
          'Wrapping up the session'
        ],
        explanation: 'By shifting from what was happening to what was heard, the volunteer opened a new sensory layer that deepened the resident\'s immersion.',
        source: 'By shifting from what was happening to what was heard, the volunteer opened a new sensory layer that deepened the resident\'s immersion in the character.'
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════
     MODULE 4 — Arts & Crafts Guidelines  (module4.html)
     ══════════════════════════════════════════════════════════ */
  module4: {
    title: 'Arts & Crafts Guidelines',
    questions: [
      {
        question: 'Under the "Clarity" design principle, what kind of colors should you use?',
        correct: 'Bold, high-contrast colors, like dark text on a light background',
        wrong: [
          'Soft pastel colors with light text',
          'As many colors as possible on each item',
          'Dark text on a dark background for a calm look'
        ],
        explanation: 'Many residents have low vision or trouble processing complicated visuals, so use bold and high-contrast colors like dark text on a light background.',
        source: 'Try to use bold and high-contrast colors like dark text on a light background.'
      },
      {
        question: 'Under the "Comfort" principle, which materials does the module suggest?',
        correct: 'Soft materials like fleece, felt, or cotton',
        wrong: ['Glass and metal', 'Rough burlap and sandpaper', 'Glitter and sequins'],
        explanation: 'Soft materials like fleece, felt, or cotton can be very soothing; avoid anything scratchy or irritating.',
        source: 'Soft materials like fleece, felt, or cotton can be very soothing for some patients.'
      },
      {
        question: 'Under the "Safety" principle, what should crafts avoid?',
        correct: 'Glass, fragile materials, or small pieces that could come loose',
        wrong: ['Soft fabrics', 'Bright colors', 'Large block lettering'],
        explanation: 'Residents may drop items or handle them firmly, so avoid glass, fragile materials, or small pieces that could come loose.',
        source: 'Avoid glass, fragile materials, or small pieces that could come loose.'
      },
      {
        question: 'How should messages on crafts be written?',
        correct: 'Clearly printed in large block letters, with short, warm wording',
        wrong: [
          'In decorative cursive to look more personal',
          'In small print so more text fits',
          'In long, detailed paragraphs'
        ],
        explanation: 'Always print messages clearly in large block letters and keep wording short and warm; many seniors find cursive hard to read.',
        source: 'Always print messages clearly in large block letters. Keep wording short and warm. Many seniors find cursive hard to read, and simple language makes your message more welcoming.'
      },
      {
        question: 'What kind of designs should go on the front of a "Thinking of You" caring card?',
        correct: 'Light, cheerful designs such as flowers, sunshine, or birds',
        wrong: [
          'Dark or dramatic imagery for contrast',
          'Holiday-specific themes',
          'Detailed photos of current events'
        ],
        explanation: 'Create light, cheerful designs such as flowers, sunshine, or birds, and avoid dark or "scary" imagery.',
        source: 'The Front: Create light, cheerful designs such as flowers, sunshine, or birds. Avoid dark or "scary" imagery.'
      },
      {
        question: 'Why does the module say not to mention holidays or specific dates on caring cards?',
        correct: 'So the cards can be used for any event year-round',
        wrong: [
          'Because residents dislike holidays',
          'Because dates are hard to read',
          'Because cards must be handed out the same day they are made'
        ],
        explanation: 'Do not mention holidays or specific dates so the cards can be used for any event year-round.',
        source: 'Do not mention holidays or specific dates so the cards can be used for any event year-round.'
      },
      {
        question: 'In a Sensory "Sunshine" Goodie Bag, which item is an example of the olfactory (smell) element?',
        correct: 'A small lavender sachet or lightly scented lotion',
        wrong: [
          'A smooth painted rock',
          'A hand-decorated bookmark',
          'A printed photo of a nature scene'
        ],
        explanation: 'For the olfactory element, include a small lavender sachet or a lightly scented lotion that is skin-friendly.',
        source: 'Olfactory: Include a small lavender sachet or a lightly scented lotion. Ensure it is skin-friendly.'
      },
      {
        question: 'If you include treats in a sensory goodie bag, what kind should you choose?',
        correct: 'Soft, familiar candies that are not a choking hazard',
        wrong: ['Hard candies that last a long time', 'Small nuts and seeds', 'Any candy; it doesn\'t matter'],
        explanation: 'If including treats, stick to soft, familiar candies that are not a choking hazard.',
        source: 'If including treats, stick to soft, familiar candies that are not a choking hazard.'
      },
      {
        question: 'What is the goal of the No-Sew Fleece Lap Blankets?',
        correct: 'To provide warmth and a sense of security during long events',
        wrong: [
          'To teach residents how to sew',
          'To decorate residents\' rooms',
          'To be used as a craft activity residents finish alone'
        ],
        explanation: 'The goal of the fleece lap blankets is to provide warmth and a sense of security during long events.',
        source: 'Goal: To provide warmth and a sense of security during long events.'
      },
      {
        question: 'In the fleece blanket prep step, what do you cut out of each corner of the layered fleece?',
        correct: 'A 4 x 4 inch square',
        wrong: ['A 1 x 1 inch square', 'A 10 x 10 inch square', 'Nothing; corners are left whole'],
        explanation: 'Layer the two pieces of fleece and cut a 4 x 4 inch square out of each corner.',
        source: 'Prep: Layer the two pieces of fleece and cut a 4 x 4 inch square out of each corner.'
      },
      {
        question: 'When decorating a popsicle stick photo frame, where should foam shapes or pom-poms go?',
        correct: 'On the corners only, keeping colors bright and decorations limited',
        wrong: [
          'Covering the entire frame',
          'Over the photo itself',
          'Loosely attached so residents can remove them'
        ],
        explanation: 'Add large foam shapes or pom-poms to corners only, keep colors bright, and limit decorations.',
        source: 'Decorate: Add large foam shapes or pom-poms to corners only. Keep colors bright and limit decorations.'
      },
      {
        question: 'What should you put in a photo frame if family photos are not available?',
        correct: 'A peaceful nature image, like clear skies, gardens, or beaches',
        wrong: [
          'A photo of the volunteer',
          'A calendar page with today\'s date',
          'Leave it empty'
        ],
        explanation: 'Insert a peaceful nature image if family photos are not available; landscapes with clear skies, gardens, or beaches work especially well.',
        source: 'Insert a peaceful nature image if family photos are not available. Landscapes with clear skies, gardens, or beaches work especially well.'
      }
    ]
  }
};
