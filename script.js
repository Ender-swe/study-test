const tests = [
  {
    title: "AOC Unplanned Shutoff",
    questions: [
      {
        number: 1,
        question:
          "The Operator may need to notify the unplanned shutoff to which of the following?",
        options: [
          "A federal organization",
          "A local law enforcement agency",
          "A state regulatory agency",
          "An internal auditor",
        ],
        answer: 2,
      },
      {
        number: 2,
        question:
          "Manually identifying the exact cause of the unplanned shutoff may include which of the following?",
        options: [
          "Performing hydraulic pressure testing and checking if there are any leaks",
          "Excavating the entire pipeline and checking if there are any leaks or corrosion",
          "Following the pipeline upstream and checking the pressure gauges or flowmeters",
          "Reaching out to customers and asking them if their service is affected",
        ],
        answer: 2,
      },
      {
        number: 3,
        question:
          "What will customers experience when an unplanned shutoff happens in a pipeline system?",
        options: [
          "An outage",
          "A gas leak",
          "A period of free product",
          "Delivery of a wrong product",
        ],
        answer: 0,
      },
      {
        number: 4,
        question:
          "What should workers do immediately upon recognizing an unplanned shutoff, given that the situation is not dangerous?",
        options: [
          "Identify the cause",
          "Finish their task before reporting the issue",
          "Attempt to restore the service",
          "Report it to their supervisor or Operator",
        ],
        answer: 3,
      },
      {
        number: 5,
        question:
          "Which of the following personnel may be able to identify the cause of an unplanned shutoff by using the SCADA system?",
        options: [
          "The Control Room",
          "The competent person",
          "The onsite workers",
          "The emergency services",
        ],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Restoring the pipeline system may include all of the following, EXCEPT",
        options: [
          "Activating pressure relief devices",
          "Correcting a valve position",
          "Redirecting the product flow",
          "Replacing an inoperable pipeline component",
        ],
        answer: 0,
      },
      {
        number: 7,
        question: "What can workers check to recognize an unplanned shutoff?",
        options: [
          "Pressure relief valves",
          "Rectifiers",
          "Valves",
          "Pressure gauges",
        ],
        answer: 3,
      },
      {
        number: 8,
        question:
          "Which of the following situations could cause an unplanned shutoff?",
        options: [
          "A scheduled maintenance",
          "Rainy weather",
          "Incorrect valve operations",
          "Low demands on the pipeline system",
        ],
        answer: 2,
      },
      {
        number: 9,
        question:
          "Who will the SCADA system alert when it identifies a shutoff?",
        options: [
          "The local emergency personnel",
          "The Control Room",
          "The onsite workers",
          "The local poison center",
        ],
        answer: 1,
      },
      {
        number: 10,
        question: "What do federal regulations require Operators to have?",
        options: [
          "Policies on when it is allowable to report an unplanned shutoff",
          "Procedures on how to react to an unplanned shutoff",
          "Guidelines on who should report an unplanned shutoff to an emergency service",
          "Restrictions on communicating with the media",
        ],
        answer: 1,
      },
    ],
  },
  {
    title: "Measure Atmospheric Corrosion (0191)",
    questions: [
      {
        number: 1,
        question:
          "When measuring atmospheric corrosion, which of the following is something records should clearly demonstrate?",
        options: [
          "The internal pressure of the pipe",
          "The mechanical integrity of the tracer wire",
          "The amount of chlorides and sulfides in the product",
          "The adequacy of corrosion control measures",
        ],
        answer: 3,
      },
      {
        number: 2,
        question:
          "How can workers ensure the test equipment is functioning correctly?",
        options: [
          "By applying the equipment against test blocks",
          "By performing a structure-to-electrolyte potential survey",
          "By applying the equipment to a known concentration of test gas",
          "By performing a quantitative fit test",
        ],
        answer: 0,
      },
      {
        number: 3,
        question:
          "Which of the following physical characteristics associated with atmospheric corrosion appears as the accumulation of a reddish-brown iron oxide powder?",
        options: ["Scale", "Pitting", "Rust", "Slag"],
        answer: 2,
      },
      {
        number: 4,
        question:
          "Which of the following is a sign of atmospheric corrosion associated with mechanical damage like scratches?",
        options: [
          "Patination",
          "Jagged edges",
          "Mechanical abrasions",
          "Alumina",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "All of the following are general steps for preparing the pipe surface, EXCEPT",
        options: [
          "Visually determine the surface area that requires cleaning",
          "Evenly remove damaged coating and foreign material according to the Operator’s requirements",
          "Prepare the appropriate equipment and cleaning materials",
          "Abrasive blast areas with severe metal deterioration",
        ],
        answer: 3,
      },
      {
        number: 6,
        question:
          "Samantha has recognized a fire or explosion while working in the field. Which of the following is a reaction Samantha can perform to protect life?",
        options: [
          "Ask people nearby to shelter in place in an interior room",
          "Startup and drive away any nearby vehicles",
          "Evacuate company personnel and members of the public",
          "Inspect and assess any damage to the pipe",
        ],
        answer: 2,
      },
      {
        number: 7,
        question:
          "Which of the following physical characteristics associated with atmospheric corrosion appears as the formation of small, isolated cavities and depressions?",
        options: ["Rust", "Scale", "Pitting", "Slag"],
        answer: 2,
      },
      {
        number: 8,
        question:
          "When measuring atmospheric corrosion, which of the following is a general step workers should perform to confirm the test equipment functions within the Operator’s specified parameters?",
        options: [
          "Verify the equipment is calibrated",
          "Perform a clean air check",
          "Coduct a sniff test",
          "Implement the equipment’s safety measures",
        ],
        answer: 0,
      },
      {
        number: 9,
        question:
          "How can workers ensure atmospheric corrosion findings are properly recorded?",
        options: [
          "By circling corroded areas with chalk and showing the Operator",
          "By applying a rubber mold over the corroded area",
          "By reviewing and confirming proper documentation of corrosion attributes",
          "By packaging and mailing off the internal sample for laboratory analysis",
        ],
        answer: 2,
      },
      {
        number: 10,
        question:
          "Which of the following is a general step for measuring with an ultrasonic thickness (UT) meter?",
        options: [
          "Fill the meter with a suitable test fluid",
          "Insert a borescope into the drilled hole",
          "Observe the pipe surface for sparks",
          "Apply couplant to the transducer and pipe surface",
        ],
        answer: 3,
      },
      {
        number: 11,
        question:
          "Which of the following is NOT an indicator of an equipment or component malfunction?",
        options: [
          "Typical startup noises",
          "Unusual appearance",
          "Unexpected odors",
          "Unexpected noises",
        ],
        answer: 0,
      },
      {
        number: 12,
        question:
          "Which of the following is an appropriate reaction when discovering equipment that is corroded to the extent that repair or replacement is required?",
        options: [
          "Ensuring that the product supply to the area with the corroded components is shut down",
          "Grinding off the surface corrosion and applying a new layer of coating over the area",
          "Welding a containment sleeve over the corroded area",
          "Pressure testing the corroded component until failure",
        ],
        answer: 0,
      },
      {
        number: 13,
        question:
          "John is performing regular maintenance on a pipe when he notices a smell that resembles rotten eggs. What could this smell indicate?",
        options: [
          "A nearby gas leak",
          "Nearby heavy equipment",
          "Symptoms of heat stress",
          "Nearby high-voltage powerlines",
        ],
        answer: 0,
      },
      {
        number: 14,
        question:
          "How should workers assess the pipe surface for signs of blistering and wrinkling that could indicate atmospheric corrosion?",
        options: [
          "By measuring the pipe’s coating thickness with calipers",
          "By visually inspecting or physically feeling for texture differences",
          "By performing a soap solution or CGI test on the pipe surface",
          "By collecting an odorization sample",
        ],
        answer: 1,
      },
      {
        number: 15,
        question:
          "Jon observes metal loss due to corrosion on a pipeline, but has determined that no hazard is present. What should be Jon’s next step?",
        options: [
          "Assess the pipeline to determine the severity of the metal loss",
          "Add additional coating to the pipeline to protect the metal loss",
          "Seal the area with tape or an adhesive cover or cover it with a tarp",
          "Document the metal loss and continue with other assignments",
        ],
        answer: 0,
      },
      {
        number: 16,
        question: "How can workers prepare to measure atmospheric corrosion?",
        options: [
          "Apply a wrapped coating",
          "Collect a product sample",
          "Clean the pipe surface",
          "Bisect the pipe segment",
        ],
        answer: 2,
      },
      {
        number: 17,
        question:
          "Which of the following is a sign of atmospheric corrosion associated with mechanical damage like dents or gouges?",
        options: [
          "Forging marks",
          "Accumulating rust or scale",
          "Oil or grease residue",
          "Fabrication defects",
        ],
        answer: 1,
      },
      {
        number: 18,
        question:
          "When measuring with a pit depth gauge, how can workers verify the corroded area’s depth?",
        options: [
          "Perform a visual inspection",
          "Remeasure the pits with a micrometer",
          "Recalibrate the pit depth gauge",
          "Repeat the measurement process multiple times",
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
          "Visual inspection",
        ],
        answer: 2,
      },
      {
        number: 4,
        question:
          "Which of the following actions is NOT a step in performing a flow system leak check on an older model CGI?",
        options: [
          "Seal the inlet fitting with an index finger",
          "Squeeze the aspirator bulb",
          "Inflate the aspirator bulb with water",
          "Seal the aspirator outlet side",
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
        number: 7,
        question:
          "What reaction should a worker take if a damaged component does NOT present a hazard?",
        options: [
          "Isolate the immediate area using tape or barriers and determine the cause of the damage",
          "Contact the manufacturer to determine the cost of the damage and replace the component",
          "Determine if the operation of the equipment is safe and determine the cause of the damage",
          "Perform testing on the damaged component until failure and record the results before replacing",
        ],
        answer: 2,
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
    title: "Fire Extinguisher Basics",
    questions: [
      {
        number: 1,
        question: "A Class A fire may be fueled by which of the following?",
        options: ["Electricity", "Paper", "Alkaloids", "Grease"],
        answer: 1,
      },
      {
        number: 2,
        question:
          "When possible, which of the following is the first step for extinguishing a Class C fire?",
        options: [
          "Let the liquid fuel source burn out of the fire",
          "Unplug the electrical device that started the fire",
          "Dampen the fuel source with water",
          "Turn off nearby water sources",
        ],
        answer: 1,
      },
      {
        number: 3,
        question:
          "Water can only be used as an extinguishing agent for which class of fire?",
        options: ["Class K", "Class A", "Class B", "Class C"],
        answer: 1,
      },
      {
        number: 4,
        question:
          "Which of the following is a correct step for using a fire extinguisher?",
        options: [
          "Insert the pin into the handle to activate the extinguisher",
          "Aim the hose at the base of the fire",
          "Squeeze the hose to ensure acceptable expellant pressure",
          "Sweep the expellant up and down over the fire",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "Magnesium and titanium are the most common metal fuels for which class of fire?",
        options: ["Class K", "Class D", "Class C", "Class B"],
        answer: 1,
      },
      {
        number: 6,
        question:
          "All commercially available fire extinguishers will be labeled A, B, C, D, or K to indicate which of the following?",
        options: [
          "The density of the expellant",
          "The size of fire that it can extinguish",
          "The size of the extinguisher",
          "The type of fire that it can extinguish",
        ],
        answer: 3,
      },
      {
        number: 7,
        question: "PASS stands for:",
        options: [
          "Pull, Advance, Squeeze, Sweep",
          "Pull, Aim, Sweep, Stand",
          "Pass, Aim, Sweep, Squeeze",
          "Pull, Aim, Squeeze, Sweep",
        ],
        answer: 3,
      },
      {
        number: 8,
        question: "Which of the following describes ABC extinguishers?",
        options: [
          "They are dry chemical type extinguishers",
          "They contain a combination of water and carbon dioxide",
          "They can be used on any class of fire",
          "They are usually lighter and last longer than Class F extinguishers",
        ],
        answer: 0,
      },
      {
        number: 9,
        question: "A Class B fire may be fueled by which of the following?",
        options: ["Wood", "Cotton", "Gasoline", "Carbon dioxide"],
        answer: 2,
      },
      {
        number: 10,
        question:
          "Overloaded electrical components may fuel which of the following types of fires?",
        options: ["Class A", "Class B", "Class C", "Class D"],
        answer: 2,
      },
    ],
  },
  {
    title: "Ignition Sources",
    questions: [
      {
        number: 1,
        question:
          "Which of the following terms is the process of connecting electrically conductive materials together?",
        options: ["Bonding", "Proofing", "Arcing", "Switching"],
        answer: 0,
      },
      {
        number: 2,
        question:
          "Samantha has recognized a fire or explosion while working in the field. Which of the following is a reaction Samantha can perform to protect life?",
        options: [
          "Ask people nearby to shelter in place in an interior room",
          "Startup and drive away any nearby vehicles",
          "Evacuate company personnel and members of the public",
          "Inspect and assess any damage to the pipe",
        ],
        answer: 2,
      },
      {
        number: 3,
        question:
          "Which of the following is often the only element of the fire tetrahedron that workers can remove from the jobsite?",
        options: [
          "The oxygen",
          "The fuel",
          "The ignition source",
          "The extinguisher",
        ],
        answer: 2,
      },
      {
        number: 4,
        question:
          "Which of the following is NOT an element of the fire tetrahedron?",
        options: ["Chemical chain reaction", "Fuel", "Oxygen", "Suppressant"],
        answer: 3,
      },
      {
        number: 5,
        question:
          "Which of the following prevents the ignition of hazardous gases by using simplified circuits that operate with less energy?",
        options: [
          "Intrinsically safe equipment",
          "Combustive equipment",
          "Extrinsic equipment",
          "Hot work equipment",
        ],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Which of the following is defined as the flow of electricity down an unintended path?",
        options: [
          "Exothermic reaction",
          "Bonding",
          "Grounding",
          "Stray current",
        ],
        answer: 3,
      },
      {
        number: 7,
        question:
          "Which of the following is a general procedure used to minimize the risk of a fire or explosion?",
        options: [
          "Turn on flashlights",
          "Prevent the use of vehicles",
          "Start battery-powered generators",
          "Wear synthetic clothing",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "What will likely occur if all four elements of the fire tetrahedron are combined?",
        options: [
          "Electrical arcing",
          "A gas leak",
          "A fire or explosion",
          "An atmospheric isolation",
        ],
        answer: 2,
      },
      {
        number: 9,
        question: "All of the following are potential ignition sources, EXCEPT",
        options: [
          "Vehicles",
          "Static electricity",
          "Grounding rods",
          "Open flames",
        ],
        answer: 2,
      },
      {
        number: 10,
        question: "Which of the following could ignite a flammable atmosphere?",
        options: ["Water vapor", "Neon", "A lit cigarette", "Carbon"],
        answer: 2,
      },
      {
        number: 11,
        question:
          "Which of the following can reduce the risk of arcing by directing electricity to the earth?",
        options: [
          "Static build-up",
          "Grounding",
          "The presence of nearby gases",
          "Pressurizing the metals",
        ],
        answer: 1,
      },
      {
        number: 12,
        question:
          "John is performing regular maintenance on a pipe when he notices a smell that resembles rotten eggs. What could this smell indicate?",
        options: [
          "A nearby gas leak",
          "Nearby heavy equipment",
          "Symptoms of heat stress",
          "Nearby high-voltage powerlines",
        ],
        answer: 0,
      },
    ],
  },
  {
    title: "Leak Grading",
    questions: [
      {
        number: 1,
        question:
          "What should workers do if a leak is identified in a customer’s facility?",
        options: [
          "Plug the service valve upstream of the customer meter",
          "Take an odorization sample to ensure a proper odorant concentration",
          "Notify legal expertise to determine whose responsibility the leak is",
          "Notify the customer and determine if it is necessary to turn the meter OFF",
        ],
        answer: 3,
      },
      {
        number: 2,
        question: "Which of the following describes a Grade 2 leak?",
        options: [
          "A leak that presents an existing or likely hazard to persons or property",
          "A leak that is non-hazardous upon detection, but will still require a scheduled repair due to the chance of a future hazard",
          "A leak that is non-hazardous upon detection and will likely remain non-hazardous",
          "A leak in an urban area where gas cannot accumulate",
        ],
        answer: 1,
      },
      {
        number: 3,
        question: "Which of the following describes a Grade 1 leak?",
        options: [
          "A leak that presents an existing or likely hazard to persons or property",
          "A leak that is non-hazardous upon detection but requires a scheduled repair due to the chance of a future hazard",
          "A leak that is non-hazardous upon detection and will likely remain non-hazardous",
          "A leak in an urban area where gas cannot accumulate",
        ],
        answer: 0,
      },
      {
        number: 4,
        question:
          "Where should workers perform a field startup of leak detection equipment?",
        options: [
          "Near the leaking pipe or component",
          "In an environment that is not polluted with natural gas",
          "In a hydrogen-saturated environment",
          "In a controlled, hazardous atmosphere",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "All of the following are factors that may change the migration pattern of natural gas, EXCEPT",
        options: [
          "Soil conditions",
          "Ground surface conditions",
          "Weather conditions",
          "Local wildlife population",
        ],
        answer: 3,
      },
      {
        number: 6,
        question:
          "Terry has recognized a hazardous atmospheric condition on-site and has evacuated company personnel, including himself. What should his next step be?",
        options: [
          "Notifying a DOT inspector",
          "Completing all documentation",
          "Pressure testing nearby lines",
          "Calling 911, if necessary",
        ],
        answer: 3,
      },
      {
        number: 7,
        question:
          "Jessica has recognized the ignition of a hazardous gas while working in the field. Which of the following is a reaction Jessica can perform to protect life?",
        options: [
          "Ask individuals to shelter in place in an interior room",
          "Startup and drive away any nearby vehicles",
          "Evacuate company personnel and members of the public",
          "Inspect and assess any damage to the pipe",
        ],
        answer: 2,
      },
      {
        number: 8,
        question:
          "Which of the following is an example of an appropriate response to a Grade 1 leak?",
        options: [
          "Schedule a repair one week from the inspection date",
          "Redirect traffic around the affected area",
          "Reevaluate the leak one month from the inspection date",
          "Test the leak severity with a lit match",
        ],
        answer: 1,
      },
      {
        number: 9,
        question:
          "Which of the following is a factor workers will grade leaks on?",
        options: ["Migration pattern", "Temperature", "Oxidation", "Volume"],
        answer: 0,
      },
      {
        number: 10,
        question: "Which of the following describes a Grade 3 leak?",
        options: [
          "A leak that presents an existing or likely hazard to persons or property",
          "A leak that is non-hazardous upon detection but requires a scheduled repair due to the chance of a future hazard",
          "A leak that is non-hazardous upon detection and will likely remain non-hazardous",
          "A leak in an urban area where gas cannot accumulate",
        ],
        answer: 2,
      },
      {
        number: 11,
        question:
          "Which of the following is a survey method used to investigate leaks?",
        options: [
          "Soil subsidence survey",
          "Hydrometer survey",
          "Hygrometer survey",
          "Pipe-to-soil potential survey",
        ],
        answer: 0,
      },
      {
        number: 12,
        question: "How can workers perform a barhole survey?",
        options: [
          "By making test holes in the ground following the direction of the pipeline system",
          "By spraying a soap solution onto the pipe or component to visually identify leaks",
          "By identifying improper connections, rust, stains, or water build-up on the pipe or component",
          "By disassembling all meters within the survey area to determine proper fit-up of components",
        ],
        answer: 0,
      },
      {
        number: 13,
        question:
          "All of the following are the general procedures for performing a leak investigation, EXCEPT",
        options: [
          "Reference company maps and charts",
          "Prepare survey equipment",
          "Increase the pipeline pressure",
          "Determine the leak’s migration pattern",
        ],
        answer: 2,
      },
      {
        number: 14,
        question:
          "Paul has recognized the release of a hazardous gas while working in the field. How can Paul react to protect property?",
        options: [
          "Wet the leaking area with a soapy solution",
          "Eliminate any ignition sources",
          "Startup and drive away any nearby vehicles",
          "Inspect and assess any damage to the pipe",
        ],
        answer: 1,
      },
    ],
  },
  {
    title: "Perform Walking Gas Leakage Survey (1261)",
    questions: [
      {
        number: 1,
        question:
          "Leaks that develop in porous soils typically create which of the following as they vent upward?",
        options: [
          "A pyramid pattern",
          "A funnel pattern",
          "A miniature crater pattern",
          "A zig-zag pattern",
        ],
        answer: 1,
      },
      {
        number: 2,
        question:
          "Which of the following is NOT a requirement when classifying a leak?",
        options: [
          "Confirming the leak is natural gas",
          "Building a structure on top of the leak",
          "Determining its concentration",
          "Determining the size and magnitude",
        ],
        answer: 1,
      },
      {
        number: 3,
        question:
          "A soap solution test can be used to detect small leaks in which of the following?",
        options: [
          "Aboveground piping",
          "Sandy soils",
          "Buried piping",
          "Rocky soils",
        ],
        answer: 0,
      },
      {
        number: 4,
        question:
          "Terry has recognized a hazardous atmospheric condition on-site and has evacuated company personnel, including himself. What should his next step be?",
        options: [
          "Notifying a supervisor",
          "Completing all documentation",
          "Calling 911, if necessary",
          "Pressure testing nearby lines",
        ],
        answer: 2,
      },
      {
        number: 5,
        question:
          "When surveying underground piping, the worker should sample the atmosphere along the pipeline route at which of the following heights?",
        options: [
          "In between chest and eye level",
          "As close as possible to the ground",
          "Approximately 4 feet above the ground",
          "Shoulder height or above",
        ],
        answer: 1,
      },
      {
        number: 6,
        question:
          "Where gas piping is buried under pavement, the worker should concentrate GDE sampling around all of the following, EXCEPT",
        options: [
          "Sidewalk or pavement cracks",
          "Pavement edges",
          "Road pavement patches",
          "The center of new pavement",
        ],
        answer: 3,
      },
      {
        number: 7,
        question:
          "Samantha has recognized a fire or explosion while working in the field. Which of the following is a reaction Samantha can perform to protect life?",
        options: [
          "Ask people nearby to shelter in place in an interior room",
          "Startup and drive away any nearby vehicles",
          "Evacuate company personnel and members of the public",
          "Inspect and assess any damage to the pipe",
        ],
        answer: 2,
      },
      {
        number: 8,
        question:
          "Which of the following is a type of gas detection equipment (GDE)?",
        options: [
          "Combustible gas indicators",
          "Holiday detectors",
          "Records or maps of facility locations",
          "Flame arrestors",
        ],
        answer: 0,
      },
      {
        number: 9,
        question:
          "Darius is planning to perform a walking gas leak survey. Which of the following days has a weather forecast suitable to perform the survey?",
        options: [
          "Monday, which will have heavy rains or wet, heavy snow",
          "Tuesday, which will have ice, frost, or frozen ground conditions",
          "Wednesday, which will be sunny with heavy wind",
          "Thursday, which will be overcast with minimal wind",
        ],
        answer: 3,
      },
      {
        number: 10,
        question:
          "Which of the following is NOT an area workers should check during a walking gas leakage survey?",
        options: [
          "Aboveground piping",
          "Underground piping",
          "Inside a customer’s home",
          "Underground structures",
        ],
        answer: 2,
      },
      {
        number: 11,
        question: "Which of the following describes a Class 2 location?",
        options: [
          "Any class location unit that has more than 10 but less than 46 buildings intended for human occupancy",
          "Any class location unit that has 46 or more buildings intended for human occupancy",
          "Any offshore area or any class location unit containing 10 or fewer buildings intended for human occupancy",
          "An area where a pipeline lies within 100 yards of either a building, playground, recreation area, outdoor theater, or any other place of public assembly",
        ],
        answer: 0,
      },
      {
        number: 12,
        question:
          "Which of the following is NOT a factor to consider when determining the magnitude or size of the leak?",
        options: [
          "The pressure in the line",
          "The location of the leak",
          "The size of the hole in the line",
          "The type of GDE used",
        ],
        answer: 3,
      },
      {
        number: 13,
        question:
          "John is performing regular maintenance on a pipe when he notices a smell that resembles rotten eggs. What could this smell indicate?",
        options: [
          "A nearby gas leak",
          "Nearby heavy equipment",
          "Symptoms of heat stress",
          "Nearby high-voltage powerlines",
        ],
        answer: 0,
      },
      {
        number: 14,
        question:
          "Richard is planning to conduct a walking leakage survey of underground piping. Which of the following steps should he take first?",
        options: [
          "Checking for gas around the edge of a parking lot because paved areas tend to confine gas flow and push it outward to the boundaries of the pavement",
          "Increasing the pressure of the line to make any potential leaks more visible",
          "Looking around the pipeline to see if there are any visible signs of leaks",
          "Obtaining pipeline construction maps and previous survey records, which could help by pinpointing and marking the pipeline's location",
        ],
        answer: 3,
      },
      {
        number: 15,
        question:
          "Which of the following is NOT a potential indicator of a gas leak?",
        options: [
          "The smell of odorized natural gas odor",
          "Hissing sounds from pressurized pipelines",
          "Healthy grass and plants",
          "Heavy concentration of insects",
        ],
        answer: 2,
      },
      {
        number: 16,
        question: "Match the term with the appropriate definition",
        terms: [
          "Class 1 location",
          "Class 3 location",
          "Class 4 location",
          "Class 2 location",
        ],
        options: [
          "Any offshore area or any class location unit containing 10 or fewer buildings intended for human occupancy",
          "Any location unit where buildings with four or more stories aboveground are prevalent",
          "Any class location unit with 46 or more buildings intended for human occupancy",
          "Any class location unit with more than 10 but less than 46 buildings intended for human occupancy",
        ],
        matches: [0, 2, 1, 3],
      },
      {
        number: 17,
        question:
          "Where should workers perform a field startup of gas detection equipment?",
        options: [
          "In a known hazardous atmosphere",
          "In a clean air environment outside the affected survey area",
          "Near or downwind from the suspected source of the leak",
          "Inside a customer’s facility just outside the affected survey area",
        ],
        answer: 1,
      },
      {
        number: 18,
        question:
          "Which of the following have higher resistance that can spread the gas laterally over an irregular pattern?",
        options: [
          "Loose, rocky soil",
          "Dry, sandy soil",
          "Highly porous soil",
          "Tightly packed clay soil",
        ],
        answer: 3,
      },
    ],
  },
  {
    title: "Locate Underground Pipelines (1291)",
    questions: [
      {
        number: 1,
        question:
          "Ryan hears an impact sound on the job site and notices that some equipment has struck the pipeline. What should be Ryan’s first reaction?",
        options: [
          "Scrape the pipeline’s coating to test its thickness",
          "Evacuate company personnel if a hazard exists",
          "Immediately paint over any damage to the pipe",
          "Conduct a pressure test of the pipe",
        ],
        answer: 1,
      },
      {
        number: 2,
        question:
          "High-frequency settings may NOT be ideal in which of the following situations?",
        options: [
          "Locating poorly conductive pipes",
          "Locating pipes with casings or rubber gaskets",
          "Locating pipes in congested areas",
          "Locating pipes with damaged tracer wire",
        ],
        answer: 2,
      },
      {
        number: 3,
        question:
          "Which of the following best describes how workers should make notifications after locating?",
        options: [
          "Call the city or county surveying office",
          "Show pictures of the marked locate area to the property owner",
          "Text a coworker about the location of underground pipelines",
          "Follow company policies and procedures for making notifications",
        ],
        answer: 3,
      },
      {
        number: 4,
        question:
          "Which of the following should workers inspect during a test equipment check of locating equipment?",
        options: [
          "Battery level",
          "Equipment color",
          "Manufacturer name",
          "Lens tint",
        ],
        answer: 0,
      },
      {
        number: 5,
        question:
          "During line locating, a receiver is used for which of the following?",
        options: [
          "To detect the signal and locate the pipe",
          "To send an electromagnetic signal to the buried pipeline",
          "To make notifications to the Operator",
          "To receive messages from the Control Room",
        ],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Which of the following is true of the conductive locating method?",
        options: [
          "It requires a safety sweep",
          "It requires a direct connection to the pipeline",
          "It is also called the inductive method",
          "It requires two people",
        ],
        answer: 1,
      },
      {
        number: 7,
        question:
          "Which of the following line locating methods may require performing a safety sweep first?",
        options: ["Productive", "Inductive", "Conductive", "Reductive"],
        answer: 1,
      },
      {
        number: 8,
        question:
          "Which of the following is NOT considered a temporary marker?",
        options: ["Flags", "Paint", "Whiskers", "Casing vents"],
        answer: 3,
      },
      {
        number: 9,
        question:
          "White, L-shaped chalk or paint lines indicate which of the following?",
        options: [
          "L-shaped pipes",
          "Private property",
          "Locations where there are no underground lines",
          "Locate areas",
        ],
        answer: 3,
      },
      {
        number: 10,
        question:
          "What reaction should a worker take if a damaged component does NOT present a hazard?",
        options: [
          "Isolate the immediate area using tape or barriers and determine the cause of the damage",
          "Contact the manufacturer to determine the cost of the damage and replace the component",
          "Determine if the operation of the equipment is safe and determine the cause of the damage",
          "Perform testing on the damaged component until failure and record the results before replacing",
        ],
        answer: 2,
      },
      {
        number: 11,
        question:
          "Manuel has finished locating all required pipelines in a locate area. What should he do with this knowledge of the pipes’ locations?",
        options: [
          "Post the locations on social media",
          "Post a map of the locations at the nearest roadway",
          "Compare the locations with Operator documentation",
          "Remove all temporary markings and try to remember the locations",
        ],
        answer: 2,
      },
      {
        number: 12,
        question:
          "Before performing a locate, workers should check the locate area for all of the following, EXCEPT",
        options: [
          "Valve boxes",
          "Electrical transformers",
          "Meter sets",
          "Litter",
        ],
        answer: 3,
      },
      {
        number: 13,
        question:
          "Which of the following is one way to test locating equipment’s accuracy before heading out into the field?",
        options: [
          "Point the locating equipment at an electrical source and observe it",
          "Switch the equipment to sonar mode and whistle into the receiver",
          "Use the equipment to find a pipe that you already know the location of",
          "Turn on the equipment in a congested, urban area and set it to a high frequency",
        ],
        answer: 2,
      },
      {
        number: 14,
        question:
          "Rick recognizes a missing or misplaced line marker. Which of the following is NOT an appropriate reaction?",
        options: [
          "Removing additional markers to fill the gap",
          "Reporting misaligned markers to a supervisor",
          "Correcting the marker alignment or placement",
          "Completing all required documentation",
        ],
        answer: 0,
      },
      {
        number: 15,
        question:
          "Potholing and probing are methods for which of the following?",
        options: [
          "Ensuring adequate moisture levels",
          "Holiday testing",
          "Verifying the pipe’s location",
          "Aerating the pipeline",
        ],
        answer: 2,
      },
      {
        number: 16,
        question: "Which of the following best describes locating?",
        options: [
          "Keep the receiver horizontal, swinging it about 90° while locating",
          "Keep the receiver vertical, swinging it about 30° while locating",
          "Keep the receiver horizontal and avoid a swinging motion while locating",
          "Keep the receiver vertical and avoid a swinging motion while locating",
        ],
        answer: 3,
      },
      {
        number: 17,
        question:
          "Which piece of equipment sends an electromagnetic current to the buried pipeline?",
        options: ["Detector", "Grounding stake", "Receiver", "Transmitter"],
        answer: 3,
      },
      {
        number: 18,
        question: "Which type of line do yellow markers indicate?",
        options: [
          "Slurry",
          "Natural gas",
          "Potable water",
          "Communication lines",
        ],
        answer: 1,
      },
    ],
  },
  {
    title: "Reporting Field Gas Leaks",
    questions: [
      {
        number: 1,
        question:
          "What is the first step workers should take when reacting to a gas leak?",
        options: [
          "Eliminate any source of ignition",
          "Evacuate the area",
          "Turn off all product to the line",
          "Call all coworkers in the area to inform them",
        ],
        answer: 0,
      },
      {
        number: 2,
        question:
          "Natural gas is naturally odorless. What chemical is added to natural gas to give it a pungent, rotten egg or sulfur-like smell?",
        options: ["Carbon monoxide", "Mercaptan", "Ammonia", "Magnesium"],
        answer: 1,
      },
      {
        number: 3,
        question:
          "How long must the documentation for any survey, inspection, test, or patrol of a transmission line be kept?",
        options: [
          "1 year or until the next patrol, survey, inspection, or test is completed",
          "2 years or until the next patrol, survey, inspection, or test is completed",
          "5 years or until the next patrol, survey, inspection, or test is completed",
          "10 years or until the next patrol, survey, inspection, or test is completed",
        ],
        answer: 2,
      },
      {
        number: 4,
        question:
          "Natural gas is colorless and not visible to the naked eye, but there are still multiple ways to detect a leak by sight. Which of the following is NOT a method used to detect natural gas by sight?",
        options: [
          "Look for dead vegetation",
          "Spray red dye into the air and observe how the droplets land",
          "Look for a cloud near a pipeline or pipeline component",
          "Use an infrared camera",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "In general, which of the following is NOT information that should be shared with the Control Room or supervisor when reporting a gas leak?",
        options: [
          "The exact location of the leak",
          "The reporting worker’s social security number",
          "The location where responding personnel can meet the reporting worker",
          "A description of the situation",
        ],
        answer: 1,
      },
      {
        number: 6,
        question: "Which of the following may indicate a gas leak?",
        options: [
          "A hissing sound from a pipeline or pipeline component",
          "An unusual color pattern on a pipeline or pipeline component",
          "A rose-like smell",
          "A significant change in the temperature",
        ],
        answer: 0,
      },
      {
        number: 7,
        question:
          "Which of the following devices may be used to detect levels of gas present in the air and may help indicate when gas is leaking from a pipeline or pipeline component?",
        options: [
          "A flow metering device",
          "A combustible gas indicator",
          "A nonabrasive blasting sprayer",
          "An odorizer",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "Which of the following is NOT a means by which a worker may identify a gas leak?",
        options: [
          "Odor",
          "Sight",
          "Notification from leak detection equipment",
          "Time of day",
        ],
        answer: 3,
      },
      {
        number: 9,
        question:
          "What should Operators do when they are notified of a potential gas leak?",
        options: [
          "Write this information in the daily log and close out the case",
          "Take the name, email, and phone number of the reporting party and follow back up with them in one week",
          "Immediately begin evacuating the area",
          "Dispatch workers to investigate",
        ],
        answer: 3,
      },
      {
        number: 10,
        question:
          "Which of the following parties does NOT need to be notified when responding to a gas leak?",
        options: [
          "The City Council",
          "The Control Room",
          "Supervisors",
          "911 if there is an immediate danger or an evacuation may be necessary",
        ],
        answer: 0,
      },
    ],
  },
  {
    title: "Install and Maintain Pipeline Markers (1301)",
    questions: [
      {
        number: 1,
        question:
          "Which of the following is an example of a permanent marker with a sharply-contrasting background?",
        options: [
          "Gray words on a white background",
          "Yellow words on a black background",
          "Gray words on a black background",
          "Green words on a red background",
        ],
        answer: 1,
      },
      {
        number: 2,
        question:
          "Which of the following is a question workers should ask themselves when evaluating existing markers for legibility and accuracy?",
        options: [
          "Is the marker at least six feet tall?",
          "Is the Operator’s email address listed on the marker?",
          "Is the marker parallel with the pipeline?",
          "Is the information on the marker up-to-date?",
        ],
        answer: 3,
      },
      {
        number: 3,
        question:
          "After noticing equipment striking a pipeline, Rob has evacuated company personnel and notified a supervisor. What other step may Rob be required to take?",
        options: [
          "Issuing citations to company personnel",
          "Backfilling the pipeline evenly",
          "Completing all required documentation",
          "Taking a temperature reading",
        ],
        answer: 2,
      },
      {
        number: 4,
        question:
          "Which of the following is NOT a step for installing pipeline markers?",
        options: [
          "Clearing weeds or other obstructions",
          "Digging two feet into the ground",
          "Notifying customers within four miles",
          "Verifying the marker’s depth",
        ],
        answer: 2,
      },
      {
        number: 5,
        question:
          "Which of the following is NOT a procedure for preparing to install a marker?",
        options: [
          "Determine the marker type and installation method",
          "Identify locations for marker placement",
          "Confirm the pipe’s location",
          "Squeeze off the pipe",
        ],
        answer: 3,
      },
      {
        number: 6,
        question: "Which of the following is NOT a permanent pipeline marker?",
        options: [
          "Yellow-capped white post",
          "Round warning sign on a post",
          "Yellow flag on a stake",
          "Yellow post with a black cap",
        ],
        answer: 2,
        images: [
          "images/marker-6-a.png",
          "images/marker-6-b.png",
          "images/marker-6-c.png",
          "images/marker-6-d.png",
        ],
      },
      {
        number: 7,
        question:
          "Rick recognizes a missing or misplaced line marker. Which of the following is NOT an appropriate reaction?",
        options: [
          "Removing additional markers to fill the gap",
          "Reporting misaligned markers to a supervisor",
          "Correcting the marker alignment or placement",
          "Completing all required documentation",
        ],
        answer: 0,
      },
      {
        number: 8,
        question:
          "Which of the following marker arrangements ensures that the pipeline’s location is accurately known? (click image to enlarge)",
        options: [
          "Three posts, including one beside the lower bend",
          "Posts tracing the upper and lower bends",
          "Posts clustered at the upper bend with one near the lower end",
          "Posts aligned along the right side of both bends",
        ],
        answer: 1,
        images: [
          "images/marker-8-a.jpg",
          "images/marker-8-b.jpg",
          "images/marker-8-c.jpg",
          "images/marker-8-d.jpg",
        ],
      },
      {
        number: 9,
        question:
          "After safely and securely exposing the underground subsurface infrastructure, Rodney found that the pipeline cover is inadequate. If no hazard is present, what should be his response?",
        options: [
          "Cover the pipeline appropriately",
          "Smell for gas or liquid odors",
          "Check the atmospheric conditions",
          "Listen for leaking sounds",
        ],
        answer: 0,
      },
      {
        number: 10,
        question:
          "After installation, the dirt around the marker should be compacted so that it is which of the following?",
        options: [
          "Even with the ground",
          "Two inches below ground level",
          "Two inches above ground level",
          "Even with the pipeline",
        ],
        answer: 0,
      },
      {
        number: 11,
        question:
          "All of the following are locations where federal regulations require installation of permanent markers, EXCEPT",
        options: [
          "Where the pipe is above ground locations in publicly accessible areas",
          "Where the pipeline crosses a railroad",
          "Where the pipeline crosses a public road",
          "Where the pipeline crosses an open field",
        ],
        answer: 3,
      },
      {
        number: 12,
        question:
          "Which marker color indicates gas, oil, steam, or other hazardous gas or liquid pipelines?",
        options: ["Red", "Blue", "Orange", "Yellow"],
        answer: 3,
      },
      {
        number: 13,
        question:
          "Which of the following is NOT a federal requirement for permanent pipeline markers?",
        options: [
          "Pipeline Operator phone number with the area code",
          "Pipeline Operator name",
          "Pipeline product",
          "Pipeline Operator logo",
        ],
        answer: 3,
      },
    ],
  },
  {
    title:
      "Inspect Pipeline Surface Conditions by Patrolling Right-of-Way or Easement (1311)",
    questions: [
      {
        number: 1,
        question:
          "Paul has recognized the release of a hazardous gas while working in the field. How can Paul react to protect property?",
        options: [
          "Wet the leaking area with a soapy solution",
          "Startup and drive away any nearby vehicles",
          "Eliminate any ignition sources",
          "Inspect and assess any damage to the pipe",
        ],
        answer: 2,
      },
      {
        number: 2,
        question:
          "Ground patrols who walk or use a vehicle to inspect the line may also be called which of the following?",
        options: ["Outriders", "Rangers", "Linewalkers", "Spotters"],
        answer: 2,
      },
      {
        number: 3,
        question:
          "What might Operators do if they determine that outside forces threaten a pipeline segment’s integrity?",
        options: [
          "Perform destructive testing",
          "Increase the frequency of patrols",
          "Increase the pipeline’s MAOP",
          "Cut and cap the pipeline segment",
        ],
        answer: 1,
      },
      {
        number: 4,
        question:
          "Which of the following is a potential sign of a missing or malfunctioning pipeline support or anchor?",
        options: [
          "Discoloration of coating",
          "Bowing or sagging pipeline",
          "Abnormal pipeline pressure",
          "Static buildup on tools",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "What reaction should a worker take if a damaged component does NOT present a hazard?",
        options: [
          "Isolate the immediate area using tape or barriers and determine the cause of the damage",
          "Contact the manufacturer to determine the cost of the damage and replace the component",
          "Determine if the operation of the equipment is safe and determine the cause of the damage",
          "Perform testing on the damaged component until failure and record the results before replacing",
        ],
        answer: 2,
      },
      {
        number: 6,
        question:
          "Which of the following is a condition that would NOT require making notifications because it doesn’t impact the safety or integrity of the pipeline?",
        options: [
          "Excessive vegetation",
          "Unauthorized construction activity",
          "Leaks",
          "Undisturbed soil",
        ],
        answer: 3,
      },
      {
        number: 7,
        question:
          "Dead vegetation, hissing, or roaring may all be signs of which of the following?",
        options: [
          "A gas pipeline",
          "A product leak",
          "Wildlife in the area",
          "A valve that needs lubrication",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "What should be done to protect a pipeline segment from damage due to excavation activities?",
        options: [
          "Launch and receive a smart pig",
          "Develop and apply a right-of-way management plan",
          "Develop and apply an exposure control plan",
          "Conduct an emergency evacuation",
        ],
        answer: 1,
      },
      {
        number: 9,
        question:
          "Which of the following is a requirement for protecting the right-of-way?",
        options: [
          "Develop and apply a plan to monitor and reduce the chances of unstable soil and ground movement",
          "Periodically analyze the soil acidity to identify signs of encroachment",
          "Close off areas with signs of leaks, either by the use of barbed wire or electric fencing",
          "Wrap restricted pipeline segments in rockshield to discourage vandalism",
        ],
        answer: 0,
      },
      {
        number: 10,
        question:
          "Which of the following is described as activity on the company’s right-of-way that is performed by outside parties?",
        options: [
          "Encroachment",
          "Downzoning",
          "Grade separation",
          "Abrasive blasting",
        ],
        answer: 0,
      },
      {
        number: 11,
        question:
          "Why do most right-of-way policies ban trees from growing on the ROW?",
        options: [
          "It may disrupt communication between SCADA systems and the Control Room",
          "It may attract wildlife considered to be endangered or a threatened species",
          "It may cause soil to become susceptible to erosion and washouts",
          "It may hamper inspection or block access for maintenance and repair",
        ],
        answer: 3,
      },
      {
        number: 12,
        question:
          "Signs of conditions that can potentially impact the pipeline’s safety and integrity include all of the following, EXCEPT",
        options: [
          "Damaged pipe supports",
          "Vandalism",
          "Visible coating damage",
          "Cloudy weather",
        ],
        answer: 3,
      },
      {
        number: 13,
        question:
          "Sulfur-like odors caused by mercaptan may indicate which of the following?",
        options: [
          "Displaced soil",
          "Encroachment",
          "A leak or product release",
          "Nesting insects or pests",
        ],
        answer: 2,
      },
      {
        number: 14,
        question:
          "How often should Class 1 and Class 2 locations at highway and railroad crossings be inspected?",
        options: [
          "At least once every 10 years",
          "At least once every five years",
          "At least twice per year",
          "At least ten times per year",
        ],
        answer: 2,
      },
      {
        number: 15,
        question:
          "Which of the following is an appropriate reaction when discovering equipment that is corroded to the extent that repair or replacement is required?",
        options: [
          "Ensuring that the product supply to the area with the corroded components is shut down",
          "Applying a new layer of coating over the corroded area",
          "Installing rock shield over the corroded area",
          "Pressure testing the corroded component until failure",
        ],
        answer: 0,
      },
      {
        number: 16,
        question:
          "Which of the following describes how to identify the correct right-of-way?",
        options: [
          "Drive until you see flex post markers",
          "Review company maps, records, and alignment sheets",
          "Search city records for the pipeline’s latitude",
          "Look for cleared areas on satellite images",
        ],
        answer: 1,
      },
    ],
  },
  {
    title: "Deactivating, Purging, and Removing a Gas Meter",
    questions: [
      {
        number: 1,
        question: "What is another name for a blank washer?",
        options: [
          "Dummy washer",
          "Blind washer",
          "Break washer",
          "Stop washer",
        ],
        answer: 1,
      },
      {
        number: 2,
        question:
          "Per federal regulation, which of the following is NOT one of three actions that must be taken when discontinuing gas service to a customer?",
        options: [
          "The valve that is closed to prevent gas flow to the customer must be locked or closed by other means to prevent the opening of the valve by unauthorized persons",
          "A mechanical device or fitting that will prevent the flow of gas must be installed in the service line or in the meter assembly",
          "The valve must be installed with an easily-accessible valve that anyone can open in the event of a leak",
          "The customer’s piping must be physically disconnected from the gas supply and the open pipe ends must be sealed",
        ],
        answer: 2,
      },
      {
        number: 3,
        question:
          "Which of the following is the first step of preliminary work when deactivating a meter?",
        options: [
          "Attempt to inform an adult that the meter will be shut off",
          "Verify the address where the meter is located",
          "Note if special needs or crisis situation exists",
          "Handle request to leave the meter in service",
        ],
        answer: 1,
      },
      {
        number: 4,
        question:
          "After observing standing water in a trench, Lee has evacuated all company personnel from the trench and notified his supervisor. What other responsibility does Lee have?",
        options: [
          "Completing all required documentation",
          "Draining the trench with a bucket",
          "Providing rubber boots for all workers",
          "Covering the trench with a tarp",
        ],
        answer: 0,
      },
      {
        number: 5,
        question:
          "Which of the following is NOT a step in disconnecting a residential meter during purging and removal?",
        options: [
          "Disconnecting the meter from inlet piping",
          "Disconnecting the meter from outlet piping",
          "Installing swivel plugs as applicable",
          "Physically connecting the gas supply",
        ],
        answer: 3,
      },
      {
        number: 6,
        question:
          "If a customer’s piping is physically disconnected from the gas supply, what must also be done?",
        options: [
          "The open pipe ends must be sealed",
          "A fitting must be removed",
          "The locking device must be opened",
          "The flow of gas must be directed to the next customer’s home",
        ],
        answer: 0,
      },
      {
        number: 7,
        question:
          "Which of the following is the first step when performing the shut-off for an accessible meter?",
        options: [
          "Use electrical tester on the meter and piping",
          "Turn the meter valve off",
          "Document the meter reading",
          "Install a blank washer",
        ],
        answer: 0,
      },
      {
        number: 8,
        question:
          "Any valve that is closed to prevent the flow of gas to a customer must also be provided with which of the following?",
        options: [
          "A special flare point that will prevent gas ignition and flash back",
          "A means designed to prevent unauthorized persons from opening the valve",
          "An easily accessible switch that can also be remotely operated",
          "A corrosion inhibitor injection system",
        ],
        answer: 1,
      },
      {
        number: 9,
        question:
          "Which of the following is NOT a general step involved in deactivating a gas meter?",
        options: [
          "Performing preliminary work",
          "Shutting off gas service",
          "Removing the meter",
          "Providing customer communication",
        ],
        answer: 2,
      },
      {
        number: 10,
        question:
          "Which of the following is NOT required when verifying condition for meter purging and removal?",
        options: [
          "Using a volt sensor or similar electrical testing device",
          "Verifying the meter has been deactivated",
          "Verifying the customer piping has been disconnected",
          "Ensuring the riser valve is in the “closed” or “OFF” position",
        ],
        answer: 2,
      },
      {
        number: 11,
        question:
          "Danny recognizes an unexpected odor associated with the equipment he is using. Which of the following is an appropriate reaction?",
        options: [
          "Continue using the equipment as normal",
          "Stop using the equipment immediately",
          "Continue to use the equipment, but document that it is damaged",
          "Closely examine the equipment while it is running",
        ],
        answer: 1,
      },
      {
        number: 12,
        question:
          "What reaction should a worker take if a damaged component does NOT present a hazard?",
        options: [
          "Isolate the immediate area using tape or barriers and determine the cause of the damage",
          "Contact the manufacturer to determine the cost of the damage and replace the component",
          "Determine if the operation of the equipment is safe and determine the cause of the damage",
          "Perform testing on the damaged component until failure and record the results before replacing",
        ],
        answer: 2,
      },
      {
        number: 13,
        question:
          "Which of the following is true of purging and removing a meter?",
        options: [
          "Purging and removing are often done immediately after deactivating the meter",
          "Purging and removing are always done immediately after deactivating the meter",
          "Purging and removing cannot be done the same day as deactivating the meter",
          "Purging and removing are part of the process of deactivating the meter",
        ],
        answer: 0,
      },
      {
        number: 14,
        question: "Which of the following is true of deactivating a gas meter?",
        options: [
          "It is the act of physically removing the meter",
          "It shuts the meter off from use, temporarily or permanently",
          "It is always accompanied by removal of the meter",
          "It is never accompanied by removal of the meter",
        ],
        answer: 1,
      },
    ],
  },
  {
    title: "AOC Overpressure (MAOP Exceeded)",
    questions: [
      {
        number: 1,
        question:
          "When reacting to an overpressure condition, what should workers do with the pressure relief valves until the pressure level returns to normal?",
        options: [
          "Deactivate them",
          "Remove them",
          "Hammer them down",
          "Let them release the product",
        ],
        answer: 3,
      },
      {
        number: 2,
        question:
          "If the overpressure condition could be dangerous, what should workers do?",
        options: [
          "Attempt to repair the device before it gets worse",
          "Abandon their work and go home for the day",
          "Move to a safe area and follow the Operator’s emergency plan",
          "Finish their work as soon as possible before addressing the condition",
        ],
        answer: 2,
      },
      {
        number: 3,
        question:
          "What may Operators be required to do when reacting to an overpressure condition?",
        options: [
          "Report the situation to local media personnel",
          "Report the situation to a state regulatory agency",
          "Report the situation to a local law enforcement agency",
          "Report the situation to a local environmental agency",
        ],
        answer: 1,
      },
      {
        number: 4,
        question:
          "Once the cause of an overpressure condition is identified, who should attempt to correct it?",
        options: [
          "The Operator",
          "Third-party evaluators",
          "Emergency personnel",
          "Qualified individuals",
        ],
        answer: 3,
      },
      {
        number: 5,
        question:
          "What must happen when a pipeline’s pressure exceeds the MAOP?",
        options: [
          "The pressure relief valves must be deactivated",
          "The pressure relief valves must be removed",
          "The pipeline must be shut off or the pressure must be reduced",
          "The pipeline must be excavated or the pressure must be increased",
        ],
        answer: 2,
      },
      {
        number: 6,
        question:
          "Which of the following devices being activated indicates that the pipeline is experiencing an overpressure condition?",
        options: [
          "Pressure relief valves",
          "Internal devices (pigs)",
          "Corrosion coupons",
          "Booster pumps or compressors",
        ],
        answer: 0,
      },
      {
        number: 7,
        question:
          "Who will the SCADA system alert when it identifies overpressure in the pipeline system?",
        options: [
          "The Operator",
          "The Control Room",
          "Onsite workers",
          "Trainers",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "What can workers check to recognize an overpressure condition during scheduled maintenance or anytime they are working on pipelines?",
        options: [
          "a. Flowmeters",
          "b. Pycnometers",
          "c. Temperature gauges",
          "d. Pressure gauges",
        ],
        answer: 3,
      },
      {
        number: 9,
        question:
          "When reacting to an overpressure condition, what should workers ensure until the pressure level returns to normal?",
        options: [
          "That the pig launchers directly upstream remain open",
          "That the shutoff valves directly upstream remain open",
          "That the pumps or compressors directly upstream remain shut down",
          "That the separation systems directly upstream remain shut down",
        ],
        answer: 1,
      },
      {
        number: 10,
        question:
          "What must workers do immediately upon identifying overpressure in the pipeline, given that the situation is not dangerous?",
        options: [
          "Report the situation to their supervisor, Operator, or the pipeline operations center",
          "Notify local emergency services about the situation",
          "Alert customers about the situation",
          "Contact local media and provide details about the situation",
        ],
        answer: 0,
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
          "Why is information provided by the controller or dispatcher—like street names and nearby local highways— important when responding to a gas release?",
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
  {
    title: "AOC Blowing Gas or Liquid Release",
    questions: [
      {
        number: 1,
        question:
          "Which of the following groups or individuals may be able to shut off the product flow remotely?",
        options: [
          "The Operator",
          "The Control Room",
          "The local law enforcement agency",
          "The federal regulatory agency",
        ],
        answer: 1,
      },
      {
        number: 2,
        question:
          "Workers can use all of the following indicators to recognize blowing gases or liquid releases, EXCEPT",
        options: [
          "Supervisory Control and Data Acquisition (SCADA) systems",
          "Leak tests",
          "Physical indicators",
          "Chemical indicators",
        ],
        answer: 3,
      },
      {
        number: 3,
        question:
          "Workers may need to contact all of the following personnel after arriving at the leak location, EXCEPT",
        options: [
          "The Operator or supervisor",
          "Local emergency personnel",
          "The Control Room or dispatcher",
          "Local media outlets",
        ],
        answer: 3,
      },
      {
        number: 4,
        question:
          "What should workers do if the leak could threaten life or property?",
        options: [
          "Set up barriers around the leak location",
          "Repair or replace the cause of the leak",
          "Evacuate nearby non-essential personnel and isolate the location",
          "Clean up any liquid and ventilate the area",
        ],
        answer: 2,
      },
      {
        number: 5,
        question:
          "Who should identify the cause of the leak and repair or replace the pipeline as necessary?",
        options: [
          "Qualified workers",
          "Local firefighters",
          "Direct supervisors",
          "The Operator",
        ],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Which of the following is one of the common causes of blowing gas or liquid release of a pipeline?",
        options: [
          "Infestation on the pipeline",
          "Dead vegetation",
          "Damage to the pipeline",
          "Liquid pools near the pipeline",
        ],
        answer: 2,
      },
      {
        number: 7,
        question:
          "From which direction should workers approach the leak location?",
        options: [
          "From an upwind direction",
          "From a downwind direction",
          "From a left-wind direction",
          "From a right-wind direction",
        ],
        answer: 0,
      },
      {
        number: 8,
        question: "What might workers use to conduct a leak survey?",
        options: [
          "A manometer",
          "A laser thermometer",
          "A gas pycnometer",
          "A combustible gas indicator (CGI)",
        ],
        answer: 3,
      },
      {
        number: 9,
        question:
          "What can workers conduct to confirm a blowing gas or liquid release on a pipeline?",
        options: [
          "Sniff surveys",
          "Seepage tests",
          "Leak surveys",
          "Multimeter tests",
        ],
        answer: 2,
      },
      {
        number: 10,
        question:
          "Which of the following is NOT one of the indicators of a blowing gas or liquid release?",
        options: [
          "Encroachment",
          "The smell of petroleum or the odorant mercaptan",
          "Bubbling in wet areas",
          "Hissing or whistling noises",
        ],
        answer: 0,
      },
    ],
  },
  {
    title: "Abnormal Operating Conditions - Buckled or Dented Pipe",
    questions: [
      {
        number: 1,
        question:
          "Who must evaluate, repair, or replace damaged pipe or components?",
        options: [
          "Any worker on the jobsite",
          "Control Room personnel",
          "A qualified individual",
          "A pipeline inspector",
        ],
        answer: 2,
      },
      {
        number: 2,
        question: "Where do unconstrained dents typically occur on a pipeline?",
        options: [
          "On the inside",
          "At the sides",
          "On the bottom",
          "On the top",
        ],
        answer: 3,
      },
      {
        number: 3,
        question:
          "Which of the following affects large sections of the pipeline and typically occurs with offshore pipelines?",
        options: [
          "Lateral gouge",
          "Vertical dent",
          "Local buckling",
          "Global buckling",
        ],
        answer: 3,
      },
      {
        number: 4,
        question:
          "What is the correct term for physical damage made by external contact or force placed on the pipe by a tool, equipment, or machinery?",
        options: [
          "Mechanical damage",
          "Deplorable damage",
          "Extraordinary damage",
          "Buckling damage",
        ],
        answer: 0,
      },
      {
        number: 5,
        question:
          "Which term describes a pipe wall that partially collapses, causing the curvature of a pipe to become flattened or oval?",
        options: ["Buckle", "Dent", "Girth weld", "Gouge"],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Which of the following causes lateral buckling of the pipeline?",
        options: [
          "Loading and securing pipe to lifting equipment improperly",
          "Operating at high temperatures and pressures",
          "Using excessive backfill material",
          "Operating pipelines offshore",
        ],
        answer: 1,
      },
      {
        number: 7,
        question:
          "Which of the following affects a specific location on the pipe resulting in kinks, wrinkles, ovality, and possible collapse?",
        options: [
          "Global buckling",
          "Local buckling",
          "Lateral gouge",
          "Vertical dent",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "Which of the following is NOT an example of mechanical damage?",
        options: ["Gouge", "Scrape", "Crease", "Corrosion"],
        answer: 3,
      },
      {
        number: 9,
        question:
          "When buckles or dents affect the integrity of the pipeline, workers should take all of the following steps, EXCEPT",
        options: [
          "Stop work",
          "Mark the location (if safe to do so)",
          "Contact one-call services",
          "Report the damage to the Operator",
        ],
        answer: 2,
      },
      {
        number: 10,
        question:
          "Which of the following is a smooth depression in the pipe that does not reduce the thickness of the pipe wall itself?",
        options: [
          "Unconstrained dent",
          "Constrained dent",
          "Plain dent",
          "Injurious dent",
        ],
        answer: 2,
      },
      {
        number: 11,
        question:
          "What kind of dent does NOT remain in contact with the indenter?",
        options: [
          "Constrained dent",
          "Unconstrained dent",
          "Restricted dent",
          "Unrestricted dent",
        ],
        answer: 1,
      },
      {
        number: 12,
        question: "Which of the following describes an injurious dent?",
        options: [
          "A depression in the pipe that does not reduce the wall thickness of the pipe",
          "A depression in the pipe wall deep enough to reduce the wall thickness",
          "A smooth depression in the pipe that does not reduce the wall thickness of the pipe",
          "A smooth depression in the pipe that appears vertically on the pipe",
        ],
        answer: 1,
      },
      {
        number: 13,
        question: "Which of the following is true about mechanical damage?",
        options: [
          "It can be prevented by installing pipeline arrestors",
          "It often leads to “pipeline walking” if left uncorrected",
          "It is always considered injurious",
          "It is always considered as a dent",
        ],
        answer: 2,
      },
      {
        number: 14,
        question:
          "What kind of buckling typically occurs in pipelines laid over uneven surfaces or surfaces with loose soils?",
        options: [
          "Free span buckling",
          "Lateral buckling",
          "Upheaval buckling",
          "Upright buckling",
        ],
        answer: 0,
      },
      {
        number: 15,
        question:
          "Which of the following is NOT a protective measure for preventing dents?",
        options: [
          "Contacting the appropriate one-call services before excavating",
          "Using appropriate padding material when transporting or storing pipe",
          "Removing leftover debris from the trench excavation",
          "Allowing backfill soil to naturally compact around the pipe",
        ],
        answer: 3,
      },
      {
        number: 16,
        question:
          "Which of the following is NOT a protective measure for preventing buckling?",
        options: [
          "Using suitable backfill material that prevents pipe expansion",
          "Using pipes that do NOT have out-of-straightness flaws",
          "Increasing friction between the pipe’s surface and the soil",
          "Installing pipe at greater depths in areas containing loose soils",
        ],
        answer: 2,
      },
    ],
  },
  {
    title: "AOC Fire or Explosion",
    questions: [
      {
        number: 1,
        question:
          "Taylor works in a Control Room for a large pipeline Operator. Just after midnight, Taylor answers a call from a man who lives in a remote area, far outside of town. The man reports that he can see a glowing orange light coming from just beyond the tree line from behind his home. The man has seen many permanent pipeline markers in the nearby area and wonders if it could be a pipeline on fire. What should Taylor do?",
        options: [
          "Ask the man to investigate the glowing light and call back later",
          "Treat the report seriously and respond immediately",
          "Ignore the call, as the report cannot be confirmed over the phone",
          "Ask the man to call back during normal operating hours",
        ],
        answer: 1,
      },
      {
        number: 2,
        question:
          "Which of the following can cause fires or explosions in the field?",
        options: [
          "When there are weather conditions like high humidity and harsh sunlight",
          "When workers wear flame-retardant clothing when welding",
          "When the pipeline has inadequate soil cover",
          "When sparks from hot work activities contact combustible objects",
        ],
        answer: 3,
      },
      {
        number: 3,
        question:
          "What should workers do to prevent ignition of a flammable or explosive atmosphere?",
        options: [
          "Use appropriate gas or leak detection equipment",
          "Use flashlights to search for leaks",
          "Use a cell phone to update the Control Room",
          "Use a vehicle to evacuate personnel from the area",
        ],
        answer: 0,
      },
      {
        number: 4,
        question: "Which of the following is NOT an ignition source?",
        options: [
          "Cell phones",
          "Electrical equipment",
          "Vehicles",
          "Electrical ground",
        ],
        answer: 3,
      },
      {
        number: 5,
        question: "How can workers prevent fires or explosions?",
        options: [
          "By frequently wetting the area with a hose",
          "By watching for and eliminating fire hazards",
          "By covering combustible materials with a layer of sand",
          "By keeping an open flame nearby to notice the first signs of a product leak",
        ],
        answer: 1,
      },
      {
        number: 6,
        question: "Which of the following defines flammability range?",
        options: [
          "The various ignition sources for natural gas or crude oil vapors",
          "The weather conditions necessary to create a flammable or explosive atmosphere",
          "The percentage of gas or vapors necessary to create a flammable atmosphere",
          "The temperature necessary for fire to ignite",
        ],
        answer: 2,
      },
      {
        number: 7,
        question: "Which of the following is true about responding to fires?",
        options: [
          "Small fires can be ignored until open tasks are finished",
          "Fires do not have to be responded to immediately",
          "All fires should be treated seriously and require immediate attention",
          "Only large fires require immediate attention",
        ],
        answer: 2,
      },
      {
        number: 8,
        question:
          "Emergency manuals must have procedures for all of the following groups, EXCEPT",
        options: [
          "Operating personnel",
          "The general public",
          "Supervisors",
          "Controllers",
        ],
        answer: 1,
      },
      {
        number: 9,
        question:
          "When responding to a fire or explosion, you should generally do which of the following?",
        options: [
          "Protect people first, then property",
          "Protect property first, then people",
          "Protect the environment first, then property",
          "Protect property first, then the environment",
        ],
        answer: 0,
      },
      {
        number: 10,
        question:
          "Which of the following is a sign or indication of a fire or explosion?",
        options: [
          "Seeing a sheen on water",
          "Hearing a metal clanking sound",
          "Smelling ammonia",
          "Feeling intense heat",
        ],
        answer: 3,
      },
      {
        number: 11,
        question:
          "Jordan, an employee at a small crude oil operator, is performing routine valve maintenance when, suddenly, a pump catches on fire. Jordan should do all of the following, EXCEPT",
        options: [
          "Evacuate everyone from the immediate area",
          "Contact the Control Room and other affected personnel",
          "Extinguish the fire with water",
          "Call 911",
        ],
        answer: 2,
      },
    ],
  },
  {
    title: "AOC Flammable Gas or Explosive Atmosphere",
    questions: [
      {
        number: 1,
        question:
          "All of the following are signs or indications of a flammable gas or explosive atmosphere, EXCEPT",
        options: [
          "Hearing a hissing or spilling sound",
          "Smelling a rotten egg, skunk, or chemical odor",
          "Seeing blowing dirt or bubbles in liquid",
          "Normal pipeline pressure gauge readings",
        ],
        answer: 3,
      },
      {
        number: 2,
        question: "What is a gas’s upper explosive limit (UEL)?",
        options: [
          "The highest concentration of gas that can still ignite",
          "The lowest concentration of gas that can still ignite",
          "The average concentration of gas that will ignite",
          "The median concentration of gas that will ignite",
        ],
        answer: 0,
      },
      {
        number: 3,
        question:
          "Which of the following is NOT a liquid that may be carried in a hazardous liquid pipeline?",
        options: ["Helium", "Crude oil", "Liquified natural gas", "Gasoline"],
        answer: 0,
      },
      {
        number: 4,
        question:
          "Which of the following is appropriate equipment to use for detecting a flammable gas or explosive atmosphere?",
        options: [
          "Combustible gas indicator",
          "Multimeter",
          "Holiday detector",
          "Thermometer",
        ],
        answer: 0,
      },
      {
        number: 5,
        question:
          "Which of the following is an ignition source for a flammable gas or explosive atmosphere?",
        options: ["Painting", "Welding", "Watering", "Glazing"],
        answer: 1,
      },
      {
        number: 6,
        question:
          "Which of the following is a common cause of flammable or explosive atmospheres?",
        options: [
          "Pipelines exposed to mild temperatures and climates",
          "Activities involving coating or re-coating a pipeline or its components",
          "Pipeline or pipeline component failure due to excessive corrosion or age",
          "Routine inspections of pipeline facilities",
        ],
        answer: 2,
      },
      {
        number: 7,
        question:
          "If an employee is required to approach or enter an area with a flammable gas or explosive atmosphere, which of the following should the worker NOT do?",
        options: [
          "Wear appropriate PPE",
          "Approach the area from upwind",
          "Use an open flame",
          "Maintain situational awareness",
        ],
        answer: 2,
      },
      {
        number: 8,
        question:
          "What kind of equipment can be used when approaching a potentially flammable gas or explosive atmosphere?",
        options: [
          "Plastic-coated equipment",
          "Heavy equipment",
          "Heat detecting equipment",
          "Intrinsically safe equipment",
        ],
        answer: 3,
      },
      {
        number: 9,
        question:
          "How should workers react to a flammable gas or explosive atmosphere?",
        options: [
          "Use a cell phone to contact coworkers in the nearby area",
          "Turn on all equipment and appliances in the area",
          "Approach the hazardous area from downwind",
          "Follow established practices and company policy",
        ],
        answer: 3,
      },
      {
        number: 10,
        question:
          "What should workers do when the public could be exposed to an explosive atmosphere?",
        options: [
          "Close all schools and businesses in the area for the day",
          "Assist with evacuations, traffic control, or other response activities",
          "Recruit the public to help company employees locate the source of vapor",
          "Ask the public to stay in the area until the explosive atmosphere condition is resolved",
        ],
        answer: 1,
      },
      {
        number: 11,
        question: "What is a gas’s lower explosive limit (LEL)?",
        options: [
          "The highest concentration of gas that can still ignite",
          "The lowest concentration of gas that can still ignite",
          "The average concentration of gas that will ignite",
          "The median concentration of gas that will ignite",
        ],
        answer: 1,
      },
    ],
  },
  {
    title:
      "AOC Unintended Release of Gas or Liquid from a Pressure Relief Device",
    questions: [
      {
        number: 1,
        question:
          "Which of the following methods is a way to detect gas blowing?",
        options: [
          "Tasting the air around the device",
          "Using an infrared camera",
          "Utilizing a windsock",
          "Shutting off gas to the device",
        ],
        answer: 1,
      },
      {
        number: 2,
        question:
          "Which of the following conditions may indicate gas blowing from a pressure relief device?",
        options: [
          "A sweet smell",
          "A hissing sound",
          "An area of grass surrounding the device",
          "A patch of discoloration on the pipe",
        ],
        answer: 1,
      },
      {
        number: 3,
        question:
          "Upon recognizing a faulty relief valve, personnel should immediately contact the Control Room. In general, what should employees do next?",
        options: [
          "Upon receiving permission from the Control Room operator, remove the faulty relief valve",
          "Upon receiving permission from the Control Room operator, fully release the pressure on the line",
          "Upon receiving permission from the Control Room operator, block or obstruct the valve",
          "Upon receiving permission from the Control Room operator, close off flow to the device using a shut- off valve",
        ],
        answer: 3,
      },
      {
        number: 4,
        question:
          "When an employee recognizes an unintentional release from a pressure relief device, who should the employee notify first?",
        options: [
          "The local hospital",
          "911",
          "The Control Room or immediate supervisor",
          "Colleagues",
        ],
        answer: 2,
      },
      {
        number: 5,
        question:
          "Which of the following should employees do when reacting to liquid flowing?",
        options: [
          "Drive the company vehicle to get closer to the release",
          "Turn off pressure to the line",
          "Obstruct the pressure relief device",
          "Wear appropriate PPE",
        ],
        answer: 3,
      },
      {
        number: 6,
        question: "Which of the following is NOT true about natural gas?",
        options: [
          "Natural gas is odorless",
          "Natural gas has no taste",
          "Natural gas is always visible to the naked eye",
          "Natural gas vapor can be combustible",
        ],
        answer: 2,
      },
      {
        number: 7,
        question:
          "Which of the following should employees NOT do when reacting to gas blowing?",
        options: [
          "Block the pressure relief device",
          "Notify appropriate personnel",
          "Wear all appropriate PPE",
          "Avoid any activity that may generate a spark",
        ],
        answer: 0,
      },
      {
        number: 8,
        question:
          "Why is it important to utilize a combustible gas indicator and avoid activities that could produce a spark when responding to an unintentional release of gas or liquid from a pressure relief device?",
        options: [
          "Natural gas has a strong smell and the smell is more intense when heated",
          "Gas vapors can build up in the air, exceeding the lower explosive limit, resulting in a fire or explosion",
          "The combustible gas indicator will notify the user when the user is close enough to the pipe for static electricity to be produced",
          "Sparks can cause a combustible gas indicator to malfunction, making it difficult for employees to know the percentage of gas vapor in the air",
        ],
        answer: 1,
      },
      {
        number: 9,
        question:
          "Which of the following is NOT a possible indicator of liquid flowing?",
        options: [
          "An increase of liquid in an overflow container",
          "A small or large puddle around the pipe",
          "A strong stream of liquid flowing from the pipe",
          "A visible cloud of gas",
        ],
        answer: 3,
      },
      {
        number: 10,
        question:
          "If gas or liquid is escaping from a pressure relief device, but the pressure in the line is at or below normal operating pressure, what may be causing the release of gas or liquid?",
        options: [
          "A faulty pressure relief device",
          "Extreme external temperatures",
          "An unobservant Control Room operator",
          "Overpressure in the pipeline",
        ],
        answer: 0,
      },
    ],
  },
  {
    title: "AOC Loss of Communication (SCADA)",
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
        answer: 3,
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
    title: "AOC No Gas or No Liquid/No Flow",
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
          "What will flowmeters show when there is a no flow condition in the pipeline?",
        options: [
          "Abnormally low flow rates",
          "Normal operating flow rates",
          "Abnormally high flow rates",
          "Abnormally fluctuating flow rates",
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
          "A lack of odorization",
          "Activation of an emergency shutdown (ESD) system",
        ],
        answer: 2,
      },
      {
        number: 10,
        question:
          "Which of the following is NOT one of the actions workers may have to perform when reacting to a no flow condition in a pipeline?",
        options: [
          "Report to the supervisor or Operator and the Control Room",
          "Move to a safe area",
          "Contact the local media",
          "Identify the cause",
        ],
        answer: 2,
      },
    ],
  },
  {
    title: "AOC Report of Gas Odor or Hazardous Liquid Release",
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
          "From upwind or crosswind",
          "By foot while using a cell phone",
        ],
        answer: 2,
      },
      {
        number: 5,
        question:
          "Which of the following statements about gas odor or hazardous liquid release reports is true?",
        options: [
          "Every report should be handled as if it were an actual leak or release until determined otherwise",
          "Not every report is an emergency, so a report should not be prioritized unless it’s confirmed",
          "Gas odor reports are sometimes due to an under filling of the odorant used in the natural gas odorizing process",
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
          "High winds",
        ],
        answer: 1,
      },
    ],
  },
  {
    title: "AOC Under Odorization",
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
        answer: 2,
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
    title: "AOC Under Pressure",
    questions: [
      {
        number: 1,
        question: "What do federal regulations require Operators to have?",
        options: [
          "Procedures on how to react to under pressure conditions",
          "Policies on who is permitted to report under pressure conditions",
          "Restrictions on when to report under pressure conditions",
          "Guidelines on how to communicate with customers during an under pressure condition",
        ],
        answer: 0,
      },
      {
        number: 2,
        question:
          "When reacting to an under pressure condition, which of the following can workers perform to identify the equipment or component causing the condition?",
        options: [
          "Pigging",
          "Scheduled maintenance",
          "Sniff tests",
          "Manual checkups",
        ],
        answer: 3,
      },
      {
        number: 3,
        question:
          "What can workers check to identify an under pressure condition during scheduled maintenance or anytime they are working on pipelines?",
        options: [
          "Flowmeters",
          "Densitometers",
          "Temperature gauges",
          "Pressure gauges",
        ],
        answer: 3,
      },
      {
        number: 4,
        question:
          "What may Operators be required to do when reacting to an under pressure condition?",
        options: [
          "Report the situation to the Department of Transportation (DOT)",
          "Report the situation to a state regulatory agency",
          "Report the situation to all affected contractors",
          "Report the situation to a local law enforcement agency",
        ],
        answer: 1,
      },
      {
        number: 5,
        question:
          "What system can identify abnormal pressure levels in the pipeline system?",
        options: [
          "Supervisory Control and Data Acquisition (SCADA)",
          "Control of Operation Data Acquisition (CODA)",
          "Maintenance Upkeep Data Acquisition (MUDA)",
          "Operation Ratio Administration (ORA)",
        ],
        answer: 0,
      },
      {
        number: 6,
        question:
          "Which of the following individuals should restore the normal operating pressure if it is safe to do so?",
        options: [
          "Emergency personnel",
          "The Operator",
          "Qualified workers",
          "Supervisors",
        ],
        answer: 2,
      },
      {
        number: 7,
        question:
          "All of the following could cause under pressure conditions, EXCEPT",
        options: [
          "Wrong valve positions",
          "Insufficient cathodic protection",
          "Inoperable pipeline components",
          "Compressor or pump failure",
        ],
        answer: 1,
      },
      {
        number: 8,
        question:
          "What might customers report when a pipeline is experiencing under pressure?",
        options: ["Pungent odor", "Leaks", "Outages", "Abnormal vapors"],
        answer: 2,
      },
      {
        number: 9,
        question:
          "What should workers do if they notice an under pressure condition, given that the condition is not dangerous?",
        options: [
          "Notify customers",
          "Identify the cause",
          "Repair or replace damaged components",
          "Report to the supervisor or Operator",
        ],
        answer: 3,
      },
      {
        number: 10,
        question:
          "What is the first thing a worker should do if they notice an under pressure condition and the condition could be dangerous?",
        options: [
          "Move to a safe area",
          "Report to the supervisor or Operator",
          "Identify the cause",
          "Notify customers",
        ],
        answer: 0,
      },
    ],
  },
];
let current = 0;
const $ = (id) => document.getElementById(id);
const modulePicker = $("module");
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
    JSON.parse(localStorage.getItem("atmos_cbt_answers_v1") || "{}"),
  );
} catch (e) {}
function persist() {
  try {
    localStorage.setItem("atmos_cbt_answers_v1", JSON.stringify(saved));
  } catch (e) {}
}
function choices(q, j, value) {
  if (q.terms) {
    const definitions = q.options.map((o) => `<li>${esc(o)}</li>`).join("");
    const selects = q.terms.map((term, k) => {
      const options = q.options
        .map(
          (_, n) =>
            `<option value="${n}" ${value?.[k] === n ? "selected" : ""}>${"ABCD"[n]}</option>`,
        )
        .join("");
      return `<label class="option">${esc(term)} <select name="q${j}" data-term="${k}"><option value="">Choose a definition</option>${options}</select></label>`;
    });
    return `<ol type="A">${definitions}</ol>${selects.join("")}`;
  }
  return q.options
    .map((o, k) => {
      const picture = q.images
        ? ` <a href="${q.images[k]}" target="_blank" rel="noopener" aria-label="Enlarge choice ${"ABCD"[k]}"><img src="${q.images[k]}" alt="${esc(o)}"></a>`
        : "";
      return `<div class="choice"><label class="option"><input type="radio" name="q${j}" value="${k}" ${value === k ? "checked" : ""}>${"ABCD"[k]}. ${esc(o)}</label>${picture}</div>`;
    })
    .join("");
}
function show(i) {
  current = i;
  modulePicker.value = String(i);
  $("previous").hidden = modulePicker.selectedIndex === 0;
  $("next").hidden = modulePicker.selectedIndex === modulePicker.options.length - 1;
  let t = tests[i];
  $("title").textContent = t.title;
  $("questions").innerHTML = t.questions
    .map(
      (q, j) =>
        `<article class="card" id="question-${j}"><fieldset><legend>${q.number}. ${esc(q.question)}</legend>${choices(q, j, saved[i]?.[j])}</fieldset><p class="feedback" aria-live="polite"></p></article>`,
    )
    .join("");
  $("score").textContent = "";
  update();
}
const passingPercent = 80;
function isCorrect(q, value) {
  return q.terms
    ? q.matches.every((answer, k) => value?.[k] === answer)
    : value === q.answer;
}
function testResult(i) {
  const questions = tests[i].questions;
  let answered = 0;
  let correct = 0;
  let started = false;
  questions.forEach((q, j) => {
    const value = saved[i]?.[j];
    if (q.terms) {
      const filled = q.terms.filter((_, k) => Number.isInteger(value?.[k])).length;
      if (filled) started = true;
      if (filled === q.terms.length) answered++;
    } else if (Number.isInteger(value)) {
      started = true;
      answered++;
    }
    if (isCorrect(q, value)) correct++;
  });
  const total = questions.length;
  let status = started ? "In progress" : "Not started";
  if (answered === total)
    status = correct * 100 >= passingPercent * total ? "Passed" : "Failed";
  return { title: tests[i].title, answered, total, correct, status };
}
function update() {
  const { answered: n, total } = testResult(current);
  $("status").textContent = `${n} of ${total} answered`;
  $("meter").style.width = (100 * n) / total + "%";
}
$("questions").addEventListener("change", (e) => {
  if (e.target.matches("input[type=radio], select[data-term]")) {
    saved[current] ??= {};
    const j = Number(e.target.name.slice(1));
    if (e.target.matches("select")) {
      saved[current][j] ??= {};
      const k = e.target.dataset.term;
      if (e.target.value === "") delete saved[current][j][k];
      else saved[current][j][k] = Number(e.target.value);
    } else saved[current][j] = Number(e.target.value);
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
  const { correct, total: graded } = testResult(current);
  tests[current].questions.forEach((q, j) => {
    let card = $("question-" + j),
      labels = card.querySelectorAll(".option"),
      v = saved[current]?.[j],
      f = card.querySelector(".feedback");
    labels.forEach((l) => l.classList.remove("good", "bad"));
    if (q.terms) {
      const right = isCorrect(q, v);
      q.matches.forEach((answer, k) =>
        labels[k].classList.add(v?.[k] === answer ? "good" : "bad"),
      );
      f.textContent = right
        ? "Correct."
        : q.terms
            .map((term, k) => `${term}: ${"ABCD"[q.matches[k]]}`)
            .join(" • ");
      return;
    }
    labels[q.answer].classList.add("good");
    if (v === undefined)
      f.textContent = `Not answered. Answer key: ${"ABCD"[q.answer]}.`;
    else if (isCorrect(q, v)) {
      f.textContent = "Correct.";
    } else {
      labels[v].classList.add("bad");
      f.textContent = `Incorrect. Answer key: ${"ABCD"[q.answer]}.`;
    }
  });
  $("score").textContent =
    `Score: ${correct}/${graded} (${Math.round((100 * correct) / graded)}%)`;
  $("score").scrollIntoView({ behavior: "smooth", block: "center" });
};
$("report").onclick = () => {
  const results = tests.map((_, i) => testResult(i));
  const url = URL.createObjectURL(createReportPdf(results, passingPercent));
  const link = document.createElement("a");
  link.href = url;
  link.download = "EWN-CBT-practice-report.pdf";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
$("reset").onclick = () => {
  delete saved[current];
  persist();
  show(current);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
tests
  .map((test, index) => ({ title: test.title, index }))
  .sort((a, b) => a.title.localeCompare(b.title))
  .forEach(({ title, index }, position) => {
    const isFirst = position === 0;
    modulePicker.add(new Option(title, index, isFirst, isFirst));
  });
modulePicker.addEventListener("change", () => show(Number(modulePicker.value)));
function moveTest(offset) {
  const option = modulePicker.options[modulePicker.selectedIndex + offset];
  if (option) {
    show(Number(option.value));
    $("title").focus();
  }
}
$("previous").onclick = () => moveTest(-1);
$("next").onclick = () => moveTest(1);
show(Number(modulePicker.value));
