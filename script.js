const tests = [
  {
    title: "Report of Gas Odor or Hazardous Liquid Release",
    questions: [
      {
        number: 1,
        question:
          "According to federal regulations, how often must Operators review and update procedures for operations, maintenance, and emergencies?",
        options: [
          "Every three years at intervals not exceeding 30 months",
          "Quarterly",
          "Twice a year at intervals not exceeding 8 months",
          "Once a year at intervals not exceeding 15 months",
        ],
        answer: 3,
      },
      {
        number: 2,
        question:
          "When taking a report of a gas odor or hazardous liquid release, the worker handling the call should attempt to collect as much information as possible to help those who will be responding to the report. Which of the following is NOT information that the worker should record?",
        options: [
          "The caller’s date of birth",
          "The caller’s name",
          "The caller’s contact information",
          "The date and time of the call",
        ],
        answer: 0,
      },
      {
        number: 3,
        question:
          "If reacting to a report involves approaching a possible natural gas leak or hazardous liquid release, which of the following is especially important?",
        options: [
          "Bringing a company cell phone",
          "Wearing appropriate PPE",
          "Using a generic flashlight",
          "Using a vehicle",
        ],
        answer: 1,
      },
      {
        number: 4,
        question:
          "How should you approach an area with a potential natural gas leak or hazardous liquid release?",
        options: [
          "From downwind",
          "By vehicle",
          "From upwind or crosswind ",
          "By foot while using a cell phone photograph.",
        ],
        answer: null,
      },
      {
        number: 5,
        question:
          "Which of the following statements about gas odor or hazardous liquid release reports is true?",
        options: [
          "Every report should be handled as if it were an actual leak or release until determined otherwise",
          "Not every report is an emergency, so a report should not be prioritized unless it’s confirmed",
          "Gas odor reports are sometimes due to an underfilling of the odorant used in the natural gas odorizing process",
          "Reports can only be made by local officials or company employees",
        ],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Where can workers find response procedures when reacting to a gas odor or hazardous liquid release report?",
        options: [
          "The PHMSA homepage",
          "The public emergency plans",
          "The Operator’s Operation and Maintenance Manual",
          "The DHS/FEMA homepage",
        ],
        answer: 2,
      },
      {
        number: 7,
        question:
          "Which of the following is true of gas odor or hazardous liquid release reports?",
        options: [
          "They can come from anyone, including the general public, local officials, or company employees",
          "They should be treated as low-risk, low-priority tasks compared to other company duties",
          "They will expire after a certain period of time, as determined by state and federal regulations",
          "They should be treated as false alarms until determined otherwise",
        ],
        answer: 0,
      },
      {
        number: 8,
        question:
          "Which of the following should a worker taking a gas odor or hazardous liquid release report instruct a caller to do?",
        options: [
          "Stay in the area of the leak or release",
          "Call and notify all nearby family members",
          "Do not touch any electrical equipment or appliances",
          "Turn on the television to stay up-to-date on the situation",
        ],
        answer: 2,
      },
      {
        number: 9,
        question:
          "Which of the following is a sign of a natural gas leak that may be reported?",
        options: [
          "Seeing dirty water",
          "Seeing algae in a pond",
          "Smelling a mildew or moldy odor",
          "Hearing a hissing sound",
        ],
        answer: 3,
      },
      {
        number: 10,
        question:
          "Which of the following is a sign of a hazardous liquid release that may be reported?",
        options: [
          "Seeing clear water",
          "Seeing algae in a pond",
          "Smelling a strong chemical smell",
          "Smelling mildew or moldy odor",
        ],
        answer: 2,
      },
      {
        number: 11,
        question:
          "Which of the following is a common way to receive a gas odor or hazardous liquid leak report?",
        options: [
          "From an online news article",
          "Over the phone",
          "Through rumors",
          "From a social media post",
        ],
        answer: 1,
      },
      {
        number: 12,
        question:
          "Which of the following is a hazard associated with natural gas leaks or hazardous liquid releases?",
        options: [
          "Nitrogen dominant atmosphere",
          "Fire or explosion",
          "Over pressurization",
          "High winds [original option text unclear]",
        ],
        answer: 1,
      },
    ],
  },
  {
    title: "No Gas or Liquid No Flow",
    questions: [
      {
        number: 1,
        question:
          "What should workers do when reacting to a no flow condition in a pipeline if the situation could be dangerous?",
        options: [
          "Restore the product flow",
          "Barricade the area",
          "Report the situation to a state regulatory agency",
          "Move to a safe area",
        ],
        answer: 3,
      },
      {
        number: 2,
        question:
          "What will happen when the supervisory control and data acquisition (SCADA) system identifies a no flow condition in the pipeline system?",
        options: [
          "It will alert the Operator",
          "It will alert the local law enforcement agency",
          "It will alert the nearest contractors",
          "It will alert the Control Room",
        ],
        answer: 3,
      },
      {
        number: 3,
        question:
          "What will the Operator typically do when they receive reports of service outages from customers?",
        options: [
          "They will notify the federal regulatory agency of a no flow condition",
          "They will notify workers of a no flow condition",
          "They will notify the local emergency personnel of a no flow condition",
          "They will notify the local poison center of a no flow condition",
        ],
        answer: 1,
      },
      {
        number: 4,
        question:
          "What will  flowmeters show when there is a no flow condition in the pipeline?",
        options: [
          "Abnormally low flow rates",
          "Normal operating flow rates",
          "Abnormally high flow rates",
          "Abnormally  fluctuating flow rates",
        ],
        answer: 0,
      },
      {
        number: 5,
        question:
          "Who should repair or replace any malfunctioning components or devices?",
        options: [
          "Local firefighters",
          "The Operator",
          "Qualified workers",
          "State regulatory agents",
        ],
        answer: 2,
      },
      {
        number: 6,
        question:
          "How might workers identify the cause of the no flow condition in a pipeline?",
        options: [
          "By calling the one-call service (811)",
          "By performing manual checkups",
          "By requesting data from the federal regulatory agency",
          "By conducting a non-destructive testing (NDT)",
        ],
        answer: 1,
      },
      {
        number: 7,
        question:
          "Which of the following is NOT one of the devices or conditions that workers can use to recognize no flow conditions?",
        options: [
          "Outages",
          "Internal devices (PIGs)",
          "Supervisory Control and Data Acquisition (SCADA) systems",
          "Pressure gauges and flowmeters",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "What should workers do if the no flow condition could threaten life, property, or the environment?",
        options: [
          "Contact emergency services like 911",
          "Contact the local poison center",
          "Contact homeowner’s associations nearby",
          "Contact other off-duty workers",
        ],
        answer: 0,
      },
      {
        number: 9,
        question:
          "All of the following are possible causes of a no flow condition in a pipeline, EXCEPT",
        options: [
          "Pipeline damage",
          "A malfunction in a compressor station or pipeline component",
          "A lack of odorization  ",
          "Activation of an emergency shutdown (ESD) system",
        ],
        answer: null,
      },
      {
        number: 10,
        question:
          "Which of the following is NOT one of the actions workers may have to perform when reacting to a no flow condition in a pipeline?",
        options: [
          "Report to the supervisor or Operator and the Control Room",
          "Move to a safe area",
          "Contact the local media",
          "Identify the cause [original option text unclear]",
        ],
        answer: 2,
      },
    ],
  },
  {
    title: "Loss of Communication SCADA",
    questions: [
      {
        number: 1,
        question:
          "What must be performed between SCADA displays and repaired or replaced equipment?",
        options: [
          "Data transferring",
          "Information checking",
          "System updating",
          "Verification testing",
        ],
        answer: 3,
      },
      {
        number: 2,
        question:
          "What must Operators maintain to provide controllers a proper response to alarms?",
        options: [
          "SCADA system design documentations",
          "Outlines of essential SCADA controls",
          "Written alarm management plans",
          "Visual troubleshooting flowcharts",
        ],
        answer: 2,
      },
      {
        number: 3,
        question:
          "Why should indicated colors and their meanings remain consistent when used as an alarm system indicator?",
        options: [
          "To avoid confusion and prevent human errors",
          "To increase the overall reaction time to alarms",
          "To communicate complex messages quickly",
          "To prevent controllers from overthinking",
        ],
        answer: 0,
      },
      {
        number: 4,
        question:
          "What kind of alarms require immediate action and notification to the appropriate personnel?",
        options: [
          "False alarms",
          "Critical alarms",
          "Backup alarms",
          "Relief alarms",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "When using colors as an alarm system indicator, what does each color represent for a pipeline component?",
        options: ["Its status", "Its pressure", "Its temperature", "Its age"],
        answer: 0,
      },
      {
        number: 6,
        question:
          "When responding to communication loss discrepancies, what can the controller use to direct qualified workers to investigate and make corrections?",
        options: [
          "Remote terminal units",
          "Alarm system indicators",
          "Programmable logic controllers",
          "Digital control relays",
        ],
        answer: 1,
      },
      {
        number: 7,
        question:
          "Depending on the effect of the communication loss, what may controllers need to perform until communication is re-established?",
        options: [
          "Verification checks of all onsite workers",
          "Total shutdown of the entire pipeline system",
          "Emergency broadcasting announcements",
          "Manual monitoring of the pipeline system",
        ],
        answer: 3,
      },
      {
        number: 8,
        question:
          "Controllers will be alerted about communication loss in the SCADA system by which of the following?",
        options: [
          "Digital control relays contacting local media outlets",
          "Programmable logic controllers emitting pulses and vibrations",
          "Sensors activating an alarm in the Control Room",
          "Remote terminal units sending radio wave signals to local alarm systems",
        ],
        answer: 2,
      },
      {
        number: 9,
        question:
          "All of the following are examples of text alarm system indicators, EXCEPT",
        options: ["Abbreviations", "Data values", "Codes", "Symbols"],
        answer: null,
      },
      {
        number: 10,
        question:
          "What should controllers regularly perform to ensure active communication between SCADA and sensors?",
        options: [
          "Speed verifications",
          "Diagnostic checks",
          "Performance runs",
          "Annual upgrades",
        ],
        answer: 1,
      },
      {
        number: 11,
        question:
          "Which of the following is NOT a common cause of communication loss between the SCADA system and pipeline components?",
        options: [
          "Radiation emissions",
          "Electrical interference",
          "Natural disasters",
          "Security attacks",
        ],
        answer: 0,
      },
      {
        number: 12,
        question: "What are located at critical points along the pipeline?",
        options: ["Emergency systems", "SCADA displays", "Sensors", "Signals"],
        answer: 2,
      },
    ],
  },
  {
    title: "Under Odorization",
    questions: [
      {
        number: 1,
        question:
          "What should workers do immediately upon noticing under odorization?",
        options: [
          "Report it to their supervisor or Operator",
          "Check the odorization equipment",
          "Remove and replace the faulty equipment",
          "Notify affected customers",
        ],
        answer: 0,
      },
      {
        number: 2,
        question:
          "If the gas leak could cause significant damage to persons, property, or the environment, what might workers have to do?",
        options: [
          "Contact emergency services",
          "Contact the Department of Transportation (DOT)",
          "Contact the local government agency",
          "Contact cleaning services",
        ],
        answer: 0,
      },
      {
        number: 3,
        question:
          "What must the Operator conduct to ensure that the gas has the proper concentration of odorant mixed in?",
        options: [
          "Periodic sampling of combustible gas",
          "Sniff testing of combustible gas",
          "Gas detection test near pipeline systems",
          "Leak test on pipeline systems",
        ],
        answer: 0,
      },
      {
        number: 4,
        question:
          "What must workers check if sniff test results indicate an under odorization?",
        options: [
          "The valve positions and pressure-relief devices",
          "The odorization and pressure-regulating equipment",
          "The extremities and CGIs",
          "The odorant and SCADA",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "When there is a leak of under odorized combustible gas, what should workers especially avoid?",
        options: [
          "Eating or drinking",
          "Using CGIs",
          "Spraying water onto the gas leak",
          "Igniting the gas",
        ],
        answer: 3,
      },
      {
        number: 6,
        question:
          "How can workers identify that the gas is under odorized using gas detectors?",
        options: [
          "When the surrounding area feels cooler than usual, and the gas detector detects a gas leak",
          "When they cannot smell any odorant, but a gas detector detects the presence of gas",
          "When the surrounding area feels warmer than usual, but the gas detector does not detect a gas leak",
          "When they can smell a metallic-like scent, and the gas detector does not detect a gas leak",
        ],
        answer: 1,
      },
      {
        number: 7,
        question:
          "All of the following are types of gas detectors that workers can use to identify a gas leak, EXCEPT",
        options: [
          "Combustible gas indicator (CGI)",
          "Multi-gas detector",
          "Gas ionization (GI) device",
          "Gas measurement instrument (GMI)",
        ],
        answer: 2,
      },
      {
        number: 8,
        question: "All of the following could cause under odorization, EXCEPT",
        options: [
          "A malfunctioning gas odorizer",
          "Insufficient amount of odorant",
          "A condition preventing odorant from mixing",
          "Aged or expired odorant",
        ],
        answer: 3,
      },
      {
        number: 9,
        question:
          "What should Operators and workers do any time an under odorization is detected?",
        options: [
          "Isolate the leaking section of pipe for a minimum of 24 hours",
          "Ventilate and flow fresh air near the system",
          "Monitor and ensure that the combustible gas is not leaking",
          "Check and ensure that the valves are locked and tagged",
        ],
        answer: null,
      },
      {
        number: 10,
        question: "What does a sniff test involve?",
        options: [
          "Taking at least three deep breaths at the extremities to check the gas’s smell",
          "Letting a trained sniffer dog sniff the gas at the extremities to check the gas’s smell",
          "Applying a soap solution at the extremities and smelling it to check the gas’s smell",
          "Using an odorometer or test unit at the extremities to check the gas’s smell",
        ],
        answer: 3,
      },
    ],
  },
  {
    title: "Combustible Gas Indicator",
    questions: [
      {
        number: 1,
        question:
          "Evacuating the area is an acceptable reaction to which of the following situations?",
        options: [
          "The CGI has detected a non-hazardous gas leak",
          "The CGI has indicated a gas leak at, near, or above the gas’ LEL",
          "The CGI has not detected a gas leak",
          "The worker cannot smell the odor of natural gas",
        ],
        answer: 1,
      },
      {
        number: 2,
        question: "Which of the following is NOT true of CGIs?",
        options: [
          "CGIs indicate the PPM of gas present",
          "CGIs notify workers of their current elevation or depth underground",
          "CGIs help workers identify if vapors have reached hazardous levels",
          "CGIs detect leaks in enclosed spaces",
        ],
        answer: 1,
      },
      {
        number: 3,
        question:
          "Routine maintenance of a CGI could include all of the following, EXCEPT",
        options: [
          "Sensor replacement",
          "Cleaning",
          "Submersion testing",
          "Visual inspection [additional question text merged in original]",
        ],
        answer: 2,
      },
      {
        number: 5,
        question:
          "Which of the following must workers do when using a CGI to detect leaks?",
        options: [
          "Allow time for the CGI to fully detect any gases before moving to a different area",
          "Wave the CGI between potential leak areas to force air through its inlet",
          "Turn the CGI off and back on again in gaseous atmospheres to get a fresh reading",
          "Use a butane lighter to prompt the CGI’s visual and auditory alarms between leak checks",
        ],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Which of the following could indicate a CGI has detected gas?",
        options: [
          "A change in the inflation rate of the bulb",
          "Visual or auditory alarms",
          "A text message or email",
          "Condensation on the CGI",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "What should workers do before performing maintenance on a CGI?",
        options: [
          "Recoat the device with appropriate varnish",
          "Puncture the aspirator bulb",
          "Refer to manufacturer’s instructions",
          "Hold the CGI near an ignition source",
        ],
        answer: 2,
      },
      {
        number: 9,
        question:
          "Which of the following is an action that should be performed when inspecting a CGI?",
        options: [
          "Calibration check",
          "Non-destructive test",
          "Odorization check",
          "Destructive test",
        ],
        answer: 0,
      },
      {
        number: 10,
        question:
          "Which of the following is NOT an appropriate reaction when detecting a calibration failure of equipment?",
        options: [
          "Evacuating from the immediate area if a hazard exists",
          "Discontinuing using the device",
          "Switching the positions of the batteries in the device",
          "Notifying a supervisor or appropriate Operator representative",
        ],
        answer: 2,
      },
      {
        number: 11,
        question:
          "Mark hears a hissing sound and sees dirt blowing from the ground in front of him. How should Mark react, given a hazard exists?",
        options: [
          "He should use his hand to plug the leak",
          "He should use a flashlight to determine the leak’s flow rate",
          "He should close the upstream valve",
          "He should evacuate people from the area",
        ],
        answer: 3,
      },
      {
        number: 12,
        question: "Which of the following could be involved in zeroing a CGI?",
        options: [
          "Turning on the CGI in a gaseous atmosphere",
          "Placing the CGI on a weight scale",
          "Removing the CGI’s batteries to perform a manual reset",
          "Ensuring the CGI reads zero in a clean air environment",
        ],
        answer: 3,
      },
      {
        number: 13,
        question:
          "Which of the following is the first step workers should perform after detecting a leak?",
        options: [
          "Use a phone to call the Control Room",
          "Calibrate the CGI",
          "Zero the CGI",
          "Determine if a hazard exists",
        ],
        answer: 3,
      },
      {
        number: 14,
        question: "What should a worker do first when measuring gas?",
        options: [
          "Document the make and model of the CGI",
          "Remove the battery for long term storage",
          "Create a series of small holes in the ground",
          "Turn on the CGI in a clean air environment",
        ],
        answer: 3,
      },
      {
        number: 15,
        question:
          "Why may workers be unable to detect a gas leak using their own senses?",
        options: [
          "Gases only collect in open areas",
          "The wind makes gas vapor prone to combustion",
          "Gases become liquid in cold temperatures",
          "Some gases are undetectable without special equipment",
        ],
        answer: 3,
      },
    ],
  },
  {
    title: "Accidental Release of Gas",
    questions: [
      {
        number: 1,
        question: "What kind of information does the one-call service provide?",
        options: [
          "The location of underground utilities",
          "The location of class location units",
          "Pipe manufacturer’s contact information",
          "Local emergency services’ contact information",
        ],
        answer: 0,
      },
      {
        number: 2,
        question:
          "What must workers regularly perform along the right-of-way to identify signs of leaks, encroachment activities, or any other activities that could affect the pipeline’s safety or integrity?",
        options: [
          "Coating inspections",
          "Pipe replacements",
          "Pigging",
          "Patrols",
        ],
        answer: 3,
      },
      {
        number: 3,
        question:
          "Workers responding to a potential gas release should confirm the release using which of the following devices?",
        options: [
          "A thermal radar sensor",
          "A single- or multi-gas detector",
          "An ultrasonic thickness gauge",
          "A no-contact laser thermometer",
        ],
        answer: 1,
      },
      {
        number: 4,
        question:
          "Establishing emergency plans, informing the public, and performing patrols are all general considerations of what in regard to accidental gas releases?",
        options: [
          "Communicating an accidental gas release",
          "Recognizing an accidental gas release",
          "Preparing for an accidental gas release",
          "Reacting to an accidental gas release",
        ],
        answer: 2,
      },
      {
        number: 5,
        question:
          "Mobilizing to the site of the leak, making notifications upon arrival, and preventing ignition are all general procedures for performing what in regard to accidental gas releases?",
        options: [
          "Preventing an accidental gas release",
          "Recognizing an accidental gas release",
          "Preparing for an accidental gas release",
          "Responding to an accidental gas release",
        ],
        answer: 3,
      },
      {
        number: 6,
        question:
          "Why is information provided by the controller or dispatcher—like street names and nearby local highways—important when responding to a gas release?",
        options: [
          "It can help workers better communicate with public officials and news agencies",
          "It can help workers tell any family or friends living nearby to evacuate",
          "It can help workers prioritize their response speed or if it is needed at all",
          "It can help workers better locate and mobilize to the potential gas release",
        ],
        answer: 3,
      },
      {
        number: 7,
        question:
          "When determining an isolation area, why should factors like the weather, atmospheric conditions, and the time of day be considered?",
        options: [
          "They can all affect how combustible gas spread in the air",
          "They can all affect the types of PPE to wear in response",
          "They can all affect the strength of communication equipment",
          "They can all affect the type of isolation barriers to use",
        ],
        answer: 0,
      },
      {
        number: 8,
        question:
          "What must the Operator follow when developing a written public education program?",
        options: [
          "The one-call service’s recommended practices",
          "The local emergency service’s recommended practices",
          "The American Petroleum Institute’s recommended practices",
          "The Occupational Safety and Health Administration’s recommended practices",
        ],
        answer: 2,
      },
      {
        number: 9,
        question:
          "All of the following are common physical indicators for pipeline leaks, EXCEPT",
        options: [
          "Sulfur or rotten egg-like smell",
          "Blue or green staining of the pipe",
          "Hissing or whistling noises",
          "Dead animals and vegetation",
        ],
        answer: 1,
      },
      {
        number: 10,
        question:
          "When mobilizing to the site of a potential gas release, how should workers approach, if possible?",
        options: [
          "From the nearest highway",
          "From the least used road",
          "From upwind",
          "From uphill",
        ],
        answer: 2,
      },
      {
        number: 11,
        question:
          "Which of the following is a class location that has buildings with four or more stories above ground?",
        options: [
          "Class 1 Location",
          "Class 2 Location",
          "Class 3 Location",
          "Class 4 Location",
        ],
        answer: 3,
      },
      {
        number: 12,
        question:
          "Workers must perform leakage surveys at intervals not exceeding 15 months but at least one calendar year. Which of the following locations are exceptions to this requirement?",
        options: [
          "Class 1 and Class 2 Locations that are near bodies of water",
          "Class 1 and Class 2 Locations that are located along the right-of-way",
          "Class 3 and Class 4 Locations that do NOT use an added odorant",
          "Class 3 and Class 4 Locations that do NOT have emergency services within a two-mile radius",
        ],
        answer: 2,
      },
    ],
  },
];
let current = 0;
const $ = (id) => document.getElementById(id);
const saved = {};
function esc(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
try {
  Object.assign(
    saved,
    JSON.parse(localStorage.getItem("ew_cbt_answers_v2") || "{}"),
  );
} catch (e) {}
function persist() {
  try {
    localStorage.setItem("ew_cbt_answers_v2", JSON.stringify(saved));
  } catch (e) {}
}
function show(i) {
  current = i;
  $("tabs").innerHTML = tests
    .map(
      (t, j) =>
        `<button class="${j === i ? "active" : ""}" onclick="show(${j})">${esc(t.title)}</button>`,
    )
    .join("");
  let t = tests[i];
  $("title").textContent = t.title;
  $("questions").innerHTML = t.questions
    .map(
      (q, j) =>
        `<article class="card" id="question-${j}"><fieldset><legend>${q.number}. ${esc(q.question)}</legend>${q.options.map((o, k) => `<label class="option"><input type="radio" name="q${j}" value="${k}" ${saved[i]?.[j] === k ? "checked" : ""}>${"ABCD"[k]}. ${esc(o)}</label>`).join("")}</fieldset><p class="feedback" aria-live="polite"></p></article>`,
    )
    .join("");
  $("score").textContent = "";
  update();
}
function update() {
  let n = Object.keys(saved[current] || {}).length,
    total = tests[current].questions.length;
  $("status").textContent = `${n} of ${total} answered`;
  $("meter").style.width = (100 * n) / total + "%";
}
$("questions").addEventListener("change", (e) => {
  if (e.target.matches("input[type=radio]")) {
    saved[current] ??= {};
    saved[current][Number(e.target.name.slice(1))] = Number(e.target.value);
    persist();
    update();
    $("score").textContent = "";
    document
      .querySelectorAll(".option")
      .forEach((x) => x.classList.remove("good", "bad"));
    document.querySelectorAll(".feedback").forEach((x) => (x.textContent = ""));
  }
});
$("grade").onclick = () => {
  let correct = 0,
    graded = 0;
  tests[current].questions.forEach((q, j) => {
    let card = $("question-" + j),
      labels = card.querySelectorAll(".option"),
      v = saved[current]?.[j],
      f = card.querySelector(".feedback");
    labels.forEach((l) => l.classList.remove("good", "bad"));
    if (q.answer === null) {
      f.textContent = "Not graded: the original answer marking is uncertain.";
      return;
    }
    graded++;
    labels[q.answer].classList.add("good");
    if (v === undefined)
      f.textContent = `Not answered. Answer key: ${"ABCD"[q.answer]}.`;
    else if (v === q.answer) {
      correct++;
      f.textContent = "Correct.";
    } else {
      labels[v].classList.add("bad");
      f.textContent = `Incorrect. Answer key: ${"ABCD"[q.answer]}.`;
    }
  });
  $("score").textContent =
    `Score: ${correct}/${graded} (${Math.round((100 * correct) / graded)}%)${graded < tests[current].questions.length ? " • " + (tests[current].questions.length - graded) + " ungraded" : ""}`;
  $("score").scrollIntoView({ behavior: "smooth", block: "center" });
};
$("reset").onclick = () => {
  delete saved[current];
  persist();
  show(current);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
show(0);
