/*
  ============================================================
  CALENDRIER DE L'AVENT LINKEDIN 2026 : le seul fichier à éditer
  ============================================================
  Chaque jour : remplis l'entrée du jour, puis git commit + push.

  Champs d'un post (tous optionnels) :
    title : titre court affiché dans la fenêtre
    text  : texte du post (les retours à la ligne sont conservés)
    url   : lien vers le post LinkedIn (bouton "Voir sur LinkedIn")
    tags  : liste de hashtags, ex. ["Python", "Django"]
    image : URL ou chemin d'une image (ex. "img/j01.png")

  Exemple :
    { day: 1, title: "Mon premier post", text: "Le texte...", url: "https://www.linkedin.com/posts/...", tags: ["Python"], image: "" },

  Tester une date : ouvrir index.html?date=2026-12-12
  Réinitialiser les portes ouvertes : index.html?reset
*/

window.ADVENT = {
  year: 2026,
  profile: "https://www.linkedin.com/in/oduval/",
  site: "https://duval.dev",
};

window.ADVENT_POSTS = [
  { day: 1,  title: "De Docling à Qdrant", text: "", url: "https://lnkd.in/p/eaK3D4We", tags: ["Docling", "Qdrant", "IA", "GenAI"], image: "" },
  { day: 2,  title: "SSE et streaming pour les chatbots", text: "", url: "https://lnkd.in/p/eXAYCYug", tags: ["SSE", "GenAI", "IA", "Streaming"], image: "" },
  { day: 3,  title: "Git : SSH et AddKeysToAgent (pour ne pas retaper sa passphrase)", text: "", url: "https://lnkd.in/p/eNFKeKrk", tags: ["git", "SSH", "gitlab", "github", "tips"], image: "" },
  { day: 4,  title: "Qdrant et la recherche hybride dense + sparse", text: "", url: "https://lnkd.in/p/eUbrPw2J", tags: ["BM25", "Qdrant", "Hybrid"], image: "" },
  { day: 5,  title: "KeePass : le coffre ultime", text: "", url: "https://lnkd.in/p/enKm9XTw", tags: ["keepass", "cyber", "security", "passwords"], image: "" },
  { day: 6,  title: "MCP et agents : aura-t-on encore besoin d'interfaces web à terme ?", text: "", url: "https://lnkd.in/p/eVP2deaE", tags: ["MCP", "IA", "Agents", "DevOps", "Python", "GenAI", "UI"], image: "" },
  { day: 7,  title: "Claude Code : les output styles", text: "", url: "https://lnkd.in/p/em7VjM86", tags: ["Claude", "ClaudeCode", "Tips", "DevX"], image: "" },
  { day: 8,  title: "Docling, OCR et VLM", text: "", url: "https://lnkd.in/p/e-Y3Ttg4", tags: ["Qdrant", "RAG", "IA", "VLM", "OCR", "Docling"], image: "" },
  { day: 9,  title: "A/B Testing Qwen 4 vs Qwen 3.8", text: "", url: "https://lnkd.in/p/euReREuw", tags: ["Qwen", "GenAI", "EDD", "Evaluation"], image: "" },
  { day: 10, title: "Claude et sécurité : UserPromptSubmit et PreToolUse", text: "", url: "https://lnkd.in/p/eqP3NneQ", tags: ["Claude", "ClaudeCode", "Security", "Secrets", "Hooks"], image: "" },
  { day: 11, title: "Neuralese", text: "", url: "https://lnkd.in/p/eZNy9Bj8", tags: ["LLM", "IA", "GenAI", "Neuralese", "Régulation"], image: "" },
  { day: 12, title: "Extension Claude pour VS Code", text: "", url: "https://lnkd.in/p/e6sZvqib", tags: ["Claude", "VSCode", "GenAI", "ClaudeCode"], image: "" },
  { day: 13, title: "Django vs FastAPI", text: "", url: "https://lnkd.in/p/e2G7Wi4K", tags: ["Django", "FastAPI", "API", "DRF"], image: "" },
  { day: 14, title: "Mon assistant IA sait calculer… sans calculer", text: "", url: "https://lnkd.in/p/eGv-Pb26", tags: ["LLM", "IA", "Tools", "Calculs", "Tokens", "Prediction"], image: "" },
  { day: 15, title: "Claude et la sandbox", text: "", url: "https://lnkd.in/p/eCrqK_wq", tags: ["Claude", "Security", "Sandbox"], image: "" },
  { day: 16, title: "Sentry : la sonde prod", text: "", url: "https://lnkd.in/p/e97XebMJ", tags: ["Sentry", "Monitoring", "Observabilité", "Django", "Angular", "Python", "DevOps"], image: "" },
  { day: 17, title: "Déploiement avec Claude et Jenkins : MCP et skill", text: "", url: "https://lnkd.in/p/esmvk4pJ", tags: ["GenAI", "MCP", "Jenkins", "Skill", "ClaudeCode", "CICD", "DevOps"], image: "" },
  { day: 18, title: "JavaScript et quelques pièges", text: "", url: "https://lnkd.in/p/efVVP7Ne", tags: ["JavaScript", "JS", "AngularJS", "TypeScript", "Dev"], image: "" },
  { day: 19, title: "Failles, fuites, quantique : le trio qui monte", text: "", url: "https://lnkd.in/p/e7qtuDdV", tags: ["Cyber", "PostQuantique", "Sécurité", "Quantique"], image: "" },
  { day: 20, title: "Les lois immuables du développement logiciel", text: "", url: "https://lnkd.in/p/eFbxnHCj", tags: ["Dev", "GenieLogiciel", "Agilité"], image: "" },
  { day: 21, title: "Claude App et les widgets", text: "", url: "https://lnkd.in/p/eG-qKAT7", tags: ["Claude", "Android", "iPhone", "Widgets"], image: "" },
  { day: 22, title: "Angular et FastAPI skills", text: "", url: "https://lnkd.in/p/eqErFFSS", tags: ["FastAPI", "Angular", "IA", "Python", "Agent"], image: "" },
  { day: 23, title: "La compaction et le hook PreCompact dans Claude", text: "", url: "https://lnkd.in/p/eExDrYr7", tags: ["Claude", "Compact", "Handoff", "IA"], image: "" },
  { day: 24, title: "Comparer 2 ou 3 LLM sur la même carte GPU, sans réécrire sa config à chaque fois avec Docker", text: "", url: "https://lnkd.in/p/ePMv_c6k", tags: ["Docker", "Profiles", "vLLM", "LLM", "IA", "DevOps", "Tips"], image: "" },
];
