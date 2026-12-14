// Your name, photo, links and menu. Shown on every page.
const PROFILE = {
  name: "Claudia Offner",
  role: "PhD researcher<br>University of Cambridge &<br>British Antarctic Survey",
  // role: "PhD researcher<br><i class='fa-solid fa-building-columns'></i> University of Cambridge &<br><i class='fa-solid fa-snowflake'></i> British Antarctic Survey",  location: "Cambridge, UK",
  // role: "PhD researcher<br><img class='inline-icon' src='assets/cam.png' alt=''> University of Cambridge &<br><img class='inline-icon' src='assets/bas.png' alt=''> British Antarctic Survey",
  photo: "assets/profile.jpg",
  links: [ // [icon, label, address]
    ["fa-solid fa-envelope", "Email", "mailto:offner.claudia@outlook.com"],
    ["ai ai-google-scholar", "Google Scholar", "https://scholar.google.com/citations?user=2XzroT8AAAAJ&hl=en"],
    // ["fa-brands fa-orcid", "ORCID", "https://orcid.org/0009-0007-2568-5375"],
    // ["fa-brands fa-github", "GitHub", "https://github.com/Claudia-Offner"],
    ["fa-brands fa-linkedin", "LinkedIn", "https://www.linkedin.com/in/claudia-offner-06b85a158/"]
  ],
  interests: []
};

const MENU = [ // [label, page]
  ["About", "index.html"],
  ["Publications", "publications.html"],
  ["Volunteering", "volunteering.html"],
  ["Projects", "projects.html"],
  ["CV", "cv.html"]
];
