window.SPANORA = {
  config: {
    email: "Conecta@spanora.info",
    whatsapp: "2001275368833",
    currency: "EGP",
    lensStyle: "torch",
    revealThreshold: 0.9
  },
  tagline: {
    es: "Tus metas marcan el camino y tus intereses hacen tuyo el viaje.",
    en: "Your goals mark the way, and your interests make the journey yours."
  },
  intro: {
    completion: "This is how easily you're going to be reading Spanish after the course.",
    paragraphs: [
      {
        es: "Cuando empecé a aprender español, me di cuenta de algo: aprender un idioma no es solo aprender palabras. Es entrar en otra forma de ver el mundo. Pero también sentí que faltaba algo. Faltaba un espacio donde el idioma, la cultura y la vida real se encontraran. Un espacio donde aprender español fuera una experiencia, no una obligación. Yo necesitaba ese espacio. Y con el tiempo, entendí que no era la única. Por eso nació Spanora.",
        en: "When I started learning Spanish, I realised something: learning a language isn't just learning words. It's stepping into another way of seeing the world. But I also felt that something was missing. There was no space where language, culture and real life came together. A space where learning Spanish was an experience, not an obligation. I needed that space. And over time, I understood I wasn't the only one. That is why Spanora was born."
      },
      {
        es: "Spanora es el lugar que me habría gustado tener cuando empecé. Un lugar donde la lengua, la cultura y las personas se encuentren. Un lugar para quienes aman y aprecian la cultura, y para quienes quieren dar un paso más en su camino profesional. Para quienes quieren entender el español con profundidad, y usarlo con confianza, tanto en la vida cotidiana como en el mundo profesional.",
        en: "Spanora is the place I wish I'd had when I started. A place where language, culture and people meet. A place for those who love and appreciate the culture, and for those who want to take a step further on their professional path. For those who want to understand Spanish in depth, and use it with confidence, both in everyday life and in the professional world."
      },
      {
        es: "Esto no es solo un curso de español. Es una comunidad. Es una forma de aprender diferente. Y hoy, quiero compartirla contigo.",
        en: "This is not just a Spanish course. It's a community. It's a different way of learning. And today, I want to share it with you."
      }
    ]
  },
  teacher: {
    name: "Mai AbdelAziz",
    photo: "./assets/photo.jpeg",
    credentials: [
      { label: "Academic background", value: "Faculty of Al-Alsun, Ain Shams University" },
      { label: "Spanish language proficiency", value: "DELE C1 Certification" },
      { label: "Teacher training", value: "Formación de Profesores (ELE), Instituto Cervantes" },
      { label: "Teaching experience", value: "Collaborating teacher at Instituto Cervantes de Alejandría" }
    ]
  },
  programs: [
    {
      name: "Traditional Spanora Course",
      acronym: "LCP",
      icon: "cap",
      label: "Language Core Program",
      description: [
        "Our Traditional Spanora Course follows a structured and effective language learning path. Each session includes a balanced combination of grammar, reading, listening, and writing, designed to build a strong and lasting foundation in Spanish.",
        "Lessons follow a clear academic progression while incorporating engaging activities, cultural insights, and real-life language nuances. Students are gradually introduced to professional and practical Spanish used in everyday communication."
      ],
      format: "Online · recordings available on request",
      // Temporary values for the owner to replace with finalized sublevel fees and hours.
      fees: [
        {
          level: "A1",
          sublevels: [
            { level: "A1.1", price: 8000, hours: "40 h" },
            { level: "A1.2", price: 8000, hours: "40 h" },
            { level: "A1.3", price: 8000, hours: "40 h" }
          ]
        },
        {
          level: "A2",
          sublevels: [
            { level: "A2.1", price: 8000, hours: "40 h" },
            { level: "A1.2", price: 8000, hours: "40 h" },
            { level: "A1.3", price: 8000, hours: "40 h" }
          ]
        },
        {
          level: "B1",
          sublevels: [
            { level: "B1.1", price: 11000, hours: "55 h" },
            { level: "B1.2", price: 10500, hours: "52.5 h" },
            { level: "B1.3", price: 10500, hours: "52.5 h" }
          ]
        },
        {
          level: "B2",
          sublevels: [
            { level: "B2.1", price: 13500, hours: "67.5 h" },
            { level: "B2.2", price: 13500, hours: "67.5" },
            { level: "B2.3", price: 13000, hours: "65 h" }
          ]
        }
      ],
      feeNote: "Each sublevel is paid separately, so you can continue at your own pace without committing to the full level."
    },
    {
      name: "Amo la Lectura",
      acronym: "",
      label: "Spanora Reading Program",
      icon: "book",
      description: [
        "Learn Spanish through the power of literature. In this program, we explore carefully selected Spanish texts and books together, using them as a gateway to language mastery.",
        "Students develop reading fluency, pronunciation, vocabulary, and grammatical awareness while discovering the richness of Spanish-speaking cultures and authors. It is an immersive and intellectually stimulating way to learn the language."
      ],
      prerequisite: "Prerequisite: Students should have at least an A1 level in Spanish.",
      format: "Online · live on Google Meet",
      fees: [
        { level: "A2", price: 4500, hours: "20h - 2 hours per week" },
        { level: "B1", price: 6750, hours: "30h - 2 hours per week" },
        { level: "B2", price: 6750, hours: "30h - 2 hours per week" }
      ]
    },
    {
      name: "Via Entrenamiento",
      acronym: "",
      label: "Spanora Immersion Program",
      icon: "music",
      description: [
        "An energetic and interactive approach to learning Spanish through films, music, and real media. Together we watch movies, analyze song lyrics, and naturally absorb vocabulary, grammar, and pronunciation along the way.",
        "This course helps students develop practical communication skills quickly and gain a deeper understanding of how Spanish is spoken in real life across different cultures."
      ],
      aside: "And yes, participation may include singing along to Spanish classics.",
      prerequisite: "Prerequisite: Students should have at least an A1 level in Spanish.",
      format: "Online · live on Google Meet",
      fees: [
       { level: "A2", price: 4500, hours: "20h - 2 hours per week" },
       { level: "B1", price: 6750, hours: "30h - 2 hours per week" },
       { level: "B2", price: 6750, hours: "30h - 2 hours per week" }
      ]
    },
    {
      name: "Spanora for Professionals",
      acronym: "",
      label: "Professional Spanish",
      icon: "briefcase",
      description: [
        "A specialized program designed for professionals who wish to enter Spanish-speaking work environments with confidence.",
        "This course focuses on professional vocabulary, workplace communication, presentations, and industry-relevant language skills to help you navigate international opportunities effectively."
      ],
      format: "Online · recordings available on request",
      fees: [{ level: null, label: "Program fee", price: 2000 }]
    }
  ],
  testimonials: [
    { quote: "Fuiste un maestro increíble que estaba lleno de pasión por la enseñanza y el amor por el idioma. Lo siento por no haber avanzado más con el idioma español porque no estoy en Egipto en este momento, pero si tuviera la oportunidad de volver y continuar con el idioma, definitivamente te buscaría primero. ☺️☺️.", translation: "You were an incredible teacher, full of passion for teaching and love for the language. I'm sorry I didn't make more progress in Spanish because I'm not in Egypt right now, but if I had the chance to come back and continue learning, I would definitely look for you first. ☺️☺️.", name: "Gad", program: "A1" },
    { quote: "De verdad fue un curso genial❤️. En ese momento estuve en el grupo de adolescentes y me animaste mucho a continuar, y tus clases me han beneficiado hasta ahora, y lo pasé genial. Desde entonces no he parado de aprender español y ahora estoy en el nivel B2.2. Gracias por tu esfuerzo😍", translation: "It really was a great course ❤️. At the time I was in the teenage group, and you encouraged me a lot to keep going. Your classes have helped me up to now, and I had a wonderful time. I haven't stopped learning Spanish since, and I'm now at level B2.2. Thank you for all your effort 😍.", name: "Alia", program: "A1" },
    { quote: "Me encantó aprender español contigo! Tu forma de enseñar hacía que todo fuera fácil y divertido, y conseguiste que me enamorara del idioma. Tus clases siempre eran muy interactivas, hacíamos muchas actividades y ¡aprender contigo siempre fue muy divertido! Siempre fuiste muy paciente con nosotros, y te lo agradezco muchísimo. ¡Me alegra mucho haber sido tu alumna! ❤️", translation: "I loved learning Spanish with you! Your way of teaching made everything easy and fun, and you made me fall in love with the language. Your classes were always interactive, we did lots of activities, and learning with you was always so much fun! You were always very patient with us, and I'm so grateful. I'm very glad I was your student! ❤️", name: "Mariam", program: "A1" },
    { quote: "Fue muy divertido asistir a tus clases y Me encanto aprender español contigo Tu forma de enseñar hacía que las clases fueran muy interesantes y divertidas .conseguiste que me enamorara del idioma", translation: "It was so much fun attending your classes, and I loved learning Spanish with you. Your way of teaching made the classes very interesting and fun, and you made me fall in love with the language.", name: "Abdulrahman", program: "A1" },
    { quote: "Me encantó mucho asistir a tus cursos Porque sabes cómo entregar información de una manera simple y fácil y haces un gran esfuerzo para entregar información y sabes cómo tratar con nosotros y honestamente porque también me encanta su risa y la amo personalmente❤️🫰🤞", translation: "I really loved attending your courses because you know how to explain things simply and clearly, and you make a great effort to share information and connect with us. Honestly, I also love your laugh and personally adore you ❤️🫰🤞.", name: "Ayténe", program: "Adolescents course - A1" },
    { quote: "Fue un curso increíble y me encantó muchísimo aprender contigo Desde la primera vez que decidí aprender español, me pareciste una persona muy amable, organizada y trabajadora Además, siempre preparabas actividades diferentes e interesantes.", translation: "It was an incredible course, and I absolutely loved learning with you. From the moment I decided to learn Spanish, you seemed very kind, organised, and hardworking. You also always prepared different and interesting activities.", name: "Rewan", program: "A1" }
  ],
  faqs: [
    { question: "How do I choose the right course for me?", answer: "Start with your goals! Think about why you want to learn Spanish, what motivates you, and how you prefer to learn. If you're unsure, contact us and we'll help you explore the most suitable option." },
    { question: "How long does it take to learn Spanish?", answer: "It depends on your starting level, your goals, how often you practice, and the course you choose. Learning a language takes time, but consistent practice and the right approach can help you make steady progress." },
    { id: "faq-level", question: "How do I know my Spanish level?", answer: "You just need to send us an email, and we will be in touch with a test to determine your exact level and start from there." },
    { question: "Are the courses online or in person?", answer: "Our available learning formats will depend on the courses offered. For the reading and entertainment courses, the sessions will be through Google Meets. As for the the LCP, Spanish for professionals course, we offer online sessions, and you can also contact us for the recorded sessions. We don't offer in person courses at the moment." },
    { question: "Do I receive a certificate after completing a course?", answer: "Our courses prepare you for the DELE exam, which is the certified language level certificate, that can be obtained through the Cervantes Institute. We do not offer certificates at the moment." },
    { question: "How can I register for a course?", answer: "Get in touch with us to explore the available courses, find the right fit for your goals, and learn about registration, schedules, and fees." },
    { question: "How long does it take to finish a course?", answer: "The LCP course follows the standard Spanish levels that are based on CEFR (Common European Framework of Reference for Languages). The course duration depends on whether the sessions are regular or intensified. Contact us to choose the type that better fits your schedule." },
    { question: "Do I need to buy a book for the LCP?", answer: "We'll be working with Aula, so yes. :) " }
  ]
};
