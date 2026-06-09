const timelineEvents = [
  {
    date: "100 BCE",
    title: "Birth in Rome",
    type: "rise",
    summary: "Caesar was born into the old patrician Julian family.",
    detail:
      "The family had famous ancestry but not the same wealth or influence as Rome's greatest political houses. Caesar's early life unfolded during the violent rivalry of Marius and Sulla."
  },
  {
    date: "60 BCE",
    title: "First Triumvirate",
    type: "rise",
    summary: "Caesar allied with Pompey and Crassus.",
    detail:
      "The alliance gave Caesar the backing to win office and later command in Gaul. It was not a formal constitution; it was practical power politics."
  },
  {
    date: "58-50 BCE",
    title: "Conquest of Gaul",
    type: "war",
    summary: "Caesar gained military glory, money, and loyal legions.",
    detail:
      "His Gallic campaigns made him one of Rome's most successful generals. They also frightened political rivals who saw his army as a threat to the Republic."
  },
  {
    date: "49 BCE",
    title: "Crossing the Rubicon",
    type: "war",
    summary: "Caesar marched into Italy and began civil war.",
    detail:
      "Crossing the Rubicon meant bringing an army into Roman-controlled Italy. It was a point of no return in the conflict between Caesar and Pompey's senatorial supporters."
  },
  {
    date: "48 BCE",
    title: "Victory Over Pompey",
    type: "war",
    summary: "Caesar defeated Pompey at Pharsalus.",
    detail:
      "Pompey fled and was killed in Egypt. Caesar became the dominant figure in Roman politics, though resistance continued."
  },
  {
    date: "46 BCE",
    title: "Dictator and Reformer",
    type: "rise",
    summary: "Caesar reorganized government and the calendar.",
    detail:
      "The Julian calendar was one of his lasting reforms. But the concentration of honors and offices around him deepened fears that Rome was losing republican government."
  },
  {
    date: "44 BCE",
    title: "Ides of March",
    type: "fall",
    summary: "Caesar was assassinated in the Senate.",
    detail:
      "A group of senators, including Brutus and Cassius, stabbed Caesar on March 15. They claimed they were killing a tyrant to free Rome."
  },
  {
    date: "42 BCE",
    title: "Philippi",
    type: "fall",
    summary: "Brutus and Cassius were defeated.",
    detail:
      "Mark Antony and Octavian defeated the conspirators. The assassination did not restore the Republic; it helped create another civil war."
  },
  {
    date: "27 BCE",
    title: "Augustus",
    type: "fall",
    summary: "Octavian became Augustus, first emperor.",
    detail:
      "Caesar's heir turned inherited prestige into permanent rule. Rome kept republican language, but real power shifted to one princeps."
  }
];

const comparisonTopics = {
  caesar: {
    real: "The real Caesar was a long-career general, politician, writer, reformer, and dictator. He was admired by soldiers and many common Romans, but feared by senators who thought his power threatened the Republic.",
    play: "Shakespeare's Caesar is present for only part of the play. He becomes a dramatic symbol of ambition, pride, public image, and the fear of monarchy."
  },
  brutus: {
    real: "The historical Brutus had republican ideals, family traditions, personal ties, and political calculations. His motives were mixed, as real politics usually is.",
    play: "Shakespeare makes Brutus the moral center: honorable, thoughtful, and tragically wrong about what violence will achieve."
  },
  antony: {
    real: "Mark Antony was a soldier and politician who used Caesar's memory to compete for power after the assassination.",
    play: "Antony becomes the great public speaker. His funeral speech turns the crowd against the conspirators and drives the play into civil conflict."
  },
  purpose: {
    real: "The historical crisis was about institutions, armies, debt, aristocratic rivalry, popular politics, and whether one person could dominate Rome.",
    play: "The drama compresses history to ask sharper questions: When is rebellion justified? Can murder save a state? Can language control a crowd?"
  }
};

const choices = {
  senate:
    "That was the conspirators' hope. In practice, they lacked a stable plan, Caesar's supporters still had power, and the city moved toward civil war.",
  antony:
    "Antony could rally the crowd and soldiers, but his rivalry with Octavian soon became another struggle for control of Rome.",
  octavian:
    "Octavian used Caesar's name with patience and force. After defeating Antony and Cleopatra, he became Augustus in 27 BCE."
};

const quiz = [
  {
    q: "Why did many senators fear Caesar?",
    options: ["They feared he wanted king-like power.", "He wanted to abolish Latin.", "He refused all public honors."],
    answer: 0
  },
  {
    q: "What is Shakespeare's play most focused on?",
    options: ["Caesar's childhood", "Moral and political consequences of assassination", "The entire conquest of Gaul"],
    answer: 1
  },
  {
    q: "What happened after Caesar's death?",
    options: ["The Republic peacefully returned", "Rome left Italy", "Civil wars continued and empire followed"],
    answer: 2
  }
];

let currentQuestion = 0;

function renderTimeline(filter = "all") {
  const list = document.querySelector("#timeline-list");
  list.innerHTML = "";
  timelineEvents
    .filter((event) => filter === "all" || event.type === filter)
    .forEach((event, index) => {
      const item = document.createElement("button");
      item.className = "event";
      item.type = "button";
      item.innerHTML = `
        <span class="event-date">${event.date}</span>
        <span>
          <h3>${event.title}</h3>
          <p>${event.summary}</p>
        </span>
      `;
      item.addEventListener("click", () => selectEvent(event, item));
      list.appendChild(item);
      if (index === 0) selectEvent(event, item);
    });
}

function selectEvent(event, item) {
  document.querySelectorAll(".event").forEach((node) => node.classList.remove("active"));
  item.classList.add("active");
  document.querySelector("#timeline-detail").innerHTML = `
    <p class="eyebrow">${event.date}</p>
    <h3>${event.title}</h3>
    <p>${event.detail}</p>
  `;
}

function renderComparison(topic = "caesar") {
  const data = comparisonTopics[topic];
  document.querySelector("#comparison-panel").innerHTML = `
    <article class="comparison-column">
      <p class="eyebrow">Real Life</p>
      <h3>Historical Caesar</h3>
      <p>${data.real}</p>
    </article>
    <article class="comparison-column">
      <p class="eyebrow">Shakespeare</p>
      <h3>Stage Caesar</h3>
      <p>${data.play}</p>
    </article>
  `;
}

function renderQuiz() {
  const item = quiz[currentQuestion];
  document.querySelector("#quiz-question").textContent = item.q;
  document.querySelector("#quiz-feedback").textContent = "";
  const options = document.querySelector("#quiz-options");
  options.innerHTML = "";
  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => {
      document.querySelectorAll(".quiz-options button").forEach((node) => node.classList.remove("selected"));
      button.classList.add("selected");
      document.querySelector("#quiz-feedback").textContent =
        index === item.answer ? "Correct." : "Not quite. Try the historical consequence, not the hopeful slogan.";
    });
    options.appendChild(button);
  });
}

document.querySelectorAll(".chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((node) => node.classList.remove("active"));
    button.classList.add("active");
    renderTimeline(button.dataset.filter);
  });
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((node) => node.classList.remove("active"));
    button.classList.add("active");
    renderComparison(button.dataset.topic);
  });
});

document.querySelectorAll("[data-reveal]").forEach((card) => {
  card.addEventListener("click", () => card.classList.toggle("is-open"));
});

document.querySelectorAll("[data-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-choice]").forEach((node) => node.classList.remove("selected"));
    button.classList.add("selected");
    document.querySelector("#choice-result").textContent = choices[button.dataset.choice];
  });
});

document.querySelector("#next-question").addEventListener("click", () => {
  currentQuestion = (currentQuestion + 1) % quiz.length;
  renderQuiz();
});

renderTimeline();
renderComparison();
renderQuiz();

function moveToSection(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  const offset = document.querySelector(".site-header")?.offsetHeight || 0;
  const top = target.getBoundingClientRect().top + window.pageYOffset - offset - 12;
  window.scrollTo({ top, behavior: "smooth" });
}

document.querySelectorAll('.site-header a[href^="#"], .hero-actions a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href");
    if (!target || target === "#top") return;
    event.preventDefault();
    history.pushState(null, "", target);
    moveToSection(target);
  });
});

window.addEventListener("load", () => {
  if (location.hash) {
    setTimeout(() => moveToSection(location.hash), 60);
  }
});
