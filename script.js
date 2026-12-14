const suspects = [
  {
    id: "lucia",
    name: "Lucia Delmas",
    role: "Fille de la victime",
    intro: "Lucia a découvert son père sur le sol le lendemain matin.",
    questions: [
      { text: "Comment avez-vous découvert votre père ?", answer: "J'étais venue lui apporter ses médicaments. Il se plaignait d'un mal de tête depuis deux jours.", evidence: "Découverte du corps", evidenceText: "Lucia affirme être venue apporter des médicaments à son père." },
      { text: "À quelle heure êtes-vous arrivée ?", answer: "Vers 9 heures. Personne ne répondait à la porte, alors j'ai utilisé mon double." },
      { text: "Lui ou son entourage était-il en danger ?", answer: "Il avait reçu une offre de rachat quelques semaines plus tôt. Il avait refusé, mais il était inquiet pour l'agence." },
      { text: "Avez-vous vu quelque chose d'anormal ?", answer: "Sa bouteille d'eau était sur la table basse. Elle était ouverte, contrairement à ses habitudes." },
      { text: "Connaissez-vous Yves Claqueduc ?", answer: "C'est le bras droit de mon père. Ils se disputaient souvent depuis quelques mois." }
    ]
  },
  {
    id: "carolina",
    name: "Carolina Multipla",
    role: "Ex-femme de la victime",
    intro: "Carolina est restée en bons termes avec Victor après leur séparation.",
    questions: [
      { text: "Où étiez-vous au moment du meurtre ?", answer: "Chez moi. J'ai passé la soirée seule." },
      { text: "Pourquoi êtes-vous restée liée à Victor ?", answer: "Nous avions gardé une relation correcte. J'ai encore des amis dans le milieu immobilier." },
      { text: "Saviez-vous qu'il refusait une offre de rachat ?", answer: "Oui. Victor avait peur de perdre l'indépendance de son agence. Il trouvait cette offre humiliante." },
      { text: "Connaissez-vous les problèmes financiers ?", answer: "Il m'avait confié que l'agence était lourdement endettée. Il pensait que personne ne devait intervenir." },
      { text: "Qui pensait-il responsable de ses ennuis ?", answer: "Il avait évoqué « l'homme de confiance » qui aurait vendu des dossiers confidentiels. Je ne sais pas s'il parlait d'Yves." }
    ]
  },
  {
    id: "marie",
    name: "Marie Anne",
    role: "Femme de la victime",
    intro: "Marie Anne vivait encore avec Victor, mais ils traversaient une période difficile.",
    questions: [
      { text: "Où étiez-vous vers 18 heures ?", answer: "En rendez-vous chez la notaire. J'ai quitté son bureau vers 19 h 30." },
      { text: "Victor souffrait-il encore de sa migraine ?", answer: "Oui. Il prenait ses comprimés dans la soirée. Il disait que les douleurs revenaient toujours à la même heure." },
      { text: "Avez-vous vu Yves le jour du meurtre ?", answer: "Il est venu vers 16 h 30 pour travailler sur des dossiers avec Victor. Il est reparti seul." },
      { text: "Saviez-vous que l'agence était en difficulté ?", answer: "Victor ne parlait plus que de cela. Il disait qu'il était obligé de vendre." },
      { text: "Une grosse agence avait-elle proposé un rachat ?", answer: "Oui. Victor avait refusé l'offre, mais il était préoccupé par la situation de l'agence. Je ne comprenais pas pourquoi il refusait d'être sauvé." }
    ]
  },
  {
    id: "yves",
    name: "Yves Claqueduc",
    role: "Bras droit de l'agence",
    intro: "Yves affirme avoir quitté Victor avant 17 heures.",
    questions: [
      { text: "Où étiez-vous mardi à 18 heures ?", answer: "J'étais rentré chez moi. Je n'ai appris la mort de Victor que le lendemain." },
      { text: "Pourquoi Victor voulait-il lui-même conserver l'agence ?", answer: "Il était fier de son indépendance. Mais refuser l'offre était une grave erreur financière." },
      { text: "Quel était l'état des comptes ?", answer: "L'agence était endettée. La fusion aurait épargné les employés. Victor ne voulait pas écouter la raison." },
      { text: "Avez-vous manipulé ses médicaments ?", answer: "Je ne suis pas venu chez lui ce jour-là." },
      { text: "Pourquoi votre nom apparaît-il sur un agenda ?", answer: "Je gérais ses rendez-vous. Il m'a demandé d'ouvrir un dossier sur une hypothétique prise de contrôle." },
      { text: "Connaissiez-vous son traitement contre les migraines ?", answer: "Bien sûr. Je préparais parfois ses dossiers médicaux administratifs, mais je ne touchais jamais à ses médicaments.", evidence: "Connaissance du traitement", evidenceText: "Yves connaît le traitement de Victor, malgré son prétendu rôle limité." },
      { text: "Qui voulait racheter l'agence ?", answer: "Plusieurs concurrents. Mais je sais que Victor comptait finaliser une vente. Il n'était pas aussi opposé qu'il le disait.", evidence: "Une vente préparée", evidenceText: "Yves suggère que Victor préparait lui-même une vente, contrairement à ses déclarations publiques." }
    ]
  }
];

const evidence = [
  { title: "Estimation de l'heure", text: "Victor serait décédé vers 18 h. Le poison aurait été absorbé dans une prise de médicament." },
  { title: "Découverte du corps", text: "Lucia a trouvé son père le lendemain matin, après être venue lui apporter ses médicaments." },
  { title: "Crise financière", text: "L'agence immobilière est lourdement endettée. Une offre de rachat aurait pu éviter la faillite." },
  { title: "Refus de Victor", text: "Victor aurait catégoriquement refusé de vendre l'agence malgré les risques financiers." }
];

let selectedId = null;
const asked = new Set();

const suspectList = document.querySelector("#suspect-list");
const suspectHeader = document.querySelector("#suspect-header");
const conversation = document.querySelector("#conversation");
const questionList = document.querySelector("#question-list");
const evidenceList = document.querySelector("#evidence-list");

function renderSuspects() {
  suspectList.innerHTML = suspects.map(s => `
    <button class="suspect ${selectedId === s.id ? "active" : ""}" data-id="${s.id}" type="button">
      <strong>${s.name}</strong>
      <span>${s.role}</span>
    </button>
  `).join("");
}

function renderEvidence() {
  evidenceList.innerHTML = evidence.map(item => `
    <article class="evidence">
      <strong>${item.title}</strong>
      ${item.text}
    </article>
  `).join("");
}

function selectSuspect(id) {
  selectedId = id;
  const suspect = suspects.find(s => s.id === id);
  renderSuspects();
  suspectHeader.innerHTML = `<p class="section-title">Interrogatoire</p><h2>${suspect.name}</h2><p>${suspect.role}</p>`;
  conversation.innerHTML = "";
  addMessage("Interrogateur", "Présentez-nous où vous étiez hier après-midi.", "investigator");
  addMessage(suspect.name, suspect.intro);
  renderQuestions();
}

function renderQuestions() {
  const suspect = suspects.find(s => s.id === selectedId);
  questionList.innerHTML = suspect.questions.map((q, index) => `
    <button class="question" data-index="${index}" type="button"
      ${asked.has(`${selectedId}:${index}`) ? "disabled" : ""}>${q.text}</button>
  `).join("");
}

function addMessage(speaker, text, type = "") {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.innerHTML = `<span class="speaker">${speaker}</span><p>${text}</p>`;
  conversation.appendChild(message);
  conversation.scrollTop = conversation.scrollHeight;
}

suspectList.addEventListener("click", event => {
  const button = event.target.closest(".suspect");
  if (button) selectSuspect(button.dataset.id);
});

questionList.addEventListener("click", event => {
  const button = event.target.closest(".question");
  if (!button) return;
  const suspect = suspects.find(s => s.id === selectedId);
  const index = Number(button.dataset.index);
  const question = suspect.questions[index];
  const key = `${selectedId}:${index}`;
  asked.add(key);
  addMessage("Interrogateur", question.text, "investigator");
  addMessage(suspect.name, question.answer);
  if (question.evidence) {
    evidence.push({ title: question.evidence, text: question.evidenceText });
    renderEvidence();
    addMessage("Indice ajouté", question.evidenceText, "evidence-note");
  }
  renderQuestions();
});

const dialog = document.querySelector("#accuse-dialog");
document.querySelector("#accuse-button").addEventListener("click", () => {
  document.querySelector("#accuse-options").innerHTML = suspects.map(s => `
    <label><input type="radio" name="culprit" value="${s.id}"> ${s.name}</label>
  `).join("");
  dialog.showModal();
});

document.querySelector("#submit-accusation").addEventListener("click", event => {
  event.preventDefault();
  const chosen = document.querySelector('input[name="culprit"]:checked');
  if (!chosen) return;
  const suspect = suspects.find(s => s.id === chosen.value);
  if (chosen.value === "yves") {
    addMessage("Verdict", `${suspect.name} a été accusé avec succès. Tu as découvert le coupable.`, "evidence-note");
  } else {
    addMessage("Verdict", `${suspect.name} n'est pas le coupable. Continue l'enquête.`, "evidence-note");
  }
  dialog.close();
});

renderSuspects();
renderEvidence();