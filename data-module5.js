/* Module 5 — Applications of IT
   All content comes from the Module 5 Topic 1-2 PDF handouts. */
window.MODULE_DATA = window.MODULE_DATA || {};
window.MODULE_DATA[5] = {
  n: 5,
  title: "Applications of IT",
  blurb: "Where information technology is applied, how industries change, and the themes that run through every domain.",
  concepts: [
    {
      id: "m5-domains",
      topic: "Topic 1: IT Application Domains",
      title: "IT Application Domains",
      def: "IT application domains are the fields, industries or areas of human activity where information technology is used to solve problems, process information, automate tasks and improve decisions.",
      body: [
        "The same technology appears in many fields with different goals. Education uses online learning platforms, healthcare uses electronic medical records, agriculture uses smart irrigation and business uses e-commerce.",
        "Domains matter because they define the users, the risks and the rules. A hospital record system and a school grading system both store data, but they answer to different privacy needs.",
        "IT is not limited to technology professions. It supports almost every modern industry."
      ],
      terms: [
        ["Application domain", "A field or industry where IT is applied."],
        ["Automation", "Using technology to complete tasks with less human effort."],
        ["Information system", "An organized set of parts that collects and uses data."],
        ["Domain", "A area of activity with its own needs and rules."]
      ],
      example: "A student information system manages enrollment, grades and academic records for a school.",
      mistake: "Do not assume IT belongs only to technology companies, because every industry applies it."
    },
    {
      id: "m5-cs-math-bio",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Computer Science, Mathematics and Biology",
      def: "IT supports computer science, mathematics and the life sciences by providing the tools to compute, model and analyze complex information.",
      body: [
        "In computer science, IT and software development, AI, databases and cybersecurity work together to build and maintain robust digital systems.",
        "In mathematics, computers handle calculations, numerical analysis, statistical analysis, mathematical modeling and data visualization. A spreadsheet can compute grades; statistical software can analyze research data.",
        "In biology and biotechnology, bioinformatics compares DNA sequences and analyzes genetic codes, medical imaging supports diagnosis, and computational models simulate cellular processes. High-performance computers let researchers compare sequences and find genetic similarities between organisms."
      ],
      terms: [
        ["Bioinformatics", "Using computing to analyze biological data such as DNA."],
        ["Numerical analysis", "Computing approximate solutions to mathematical problems."],
        ["Data visualization", "Showing data as charts or other visuals."],
        ["Computational model", "A computer representation of a real system."]
      ],
      example: "Researchers use high-performance computers to compare DNA sequences and identify genetic similarities.",
      mistake: "Do not treat computing in science as only storage, because modeling, visualization and analysis are central."
    },
    {
      id: "m5-agri",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Agriculture",
      def: "IT in agriculture helps farmers monitor crops, manage natural resources and raise productivity with measured data.",
      body: [
        "Precision GPS gives accurate field mapping and routes machinery. Drones and satellites monitor crop health from above. Smart sensors track soil moisture and weather automatically.",
        "Data from these tools supports decisions such as when to water or where to apply treatment, which reduces waste and input cost.",
        "The technology only helps if the readings are reliable and the farmer can act on them. Connectivity and device maintenance are common limits."
      ],
      terms: [
        ["Precision GPS", "Satellite positioning used for accurate field mapping."],
        ["Remote sensing", "Observing crops or land from drones or satellites."],
        ["Smart sensor", "A device that measures conditions automatically."],
        ["Irrigation schedule", "A plan for when and how much to water."]
      ],
      example: "A farmer uses soil-moisture sensors to set precise watering schedules and reduce water waste.",
      mistake: "Do not install sensors without a plan for using the readings, because data alone does not save water."
    },
    {
      id: "m5-media",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Entertainment and Gaming",
      def: "IT in entertainment and gaming builds interactive environments, delivers media and connects players across networks.",
      body: [
        "Video games depend on game engines, physics engines and networking. Streaming and CGI deliver high-definition media and visual effects, while VR, AR and esports create immersive and competitive experiences.",
        "Game developers combine programming, 3D graphics software and networking to power large online multiplayer games.",
        "The domain pushes hardware hard, so performance, latency and content moderation are constant concerns."
      ],
      terms: [
        ["Game engine", "Software that provides the core tools for building a game."],
        ["CGI", "Computer-generated imagery used in media."],
        ["Esports", "Competitive gaming as an organized activity."],
        ["Multiplayer", "A game mode with several connected players."]
      ],
      example: "A studio uses a game engine and network code so thousands of players share one online world.",
      mistake: "Do not think gaming is only graphics, because networking, physics and performance also decide the result."
    },
    {
      id: "m5-edu",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Education",
      def: "IT in education reshapes teaching, remote learning, assessment and school administration.",
      body: [
        "Learning management systems and virtual classrooms give one hub for course materials, submissions and video lessons. Digital assessments give instant quizzes and automated grading. AI-assisted tools offer personalized tutoring and adaptive learning paths.",
        "Students can access lectures, submit work and receive feedback through a virtual learning environment without being in the same room.",
        "Access is the limiting factor. A student without a reliable device or connection cannot use a platform that exists."
      ],
      terms: [
        ["Learning management system (LMS)", "A platform that hosts course content and activities."],
        ["Virtual classroom", "An online space for live or recorded lessons."],
        ["Adaptive learning", "A path that adjusts to a learner's progress."],
        ["Virtual learning environment (VLE)", "A digital space for course materials and feedback."]
      ],
      example: "A class submits work and gets feedback through the school's learning management system.",
      mistake: "Do not assume a platform guarantees learning, because access, motivation and teaching still matter."
    },
    {
      id: "m5-health",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Healthcare",
      def: "IT in healthcare improves patient care with digital records, remote consultation and diagnostic support.",
      body: [
        "Electronic health records keep secure digital patient histories. Telemedicine lets patients consult a specialist without travelling. Clinical decision support gives data-driven diagnostic recommendations.",
        "A patient can consult securely through a telemedicine platform, which saves travel time and reaches distant communities.",
        "Patient data is highly sensitive, so confidentiality and reliable systems are critical. A system failure can disrupt care."
      ],
      terms: [
        ["Electronic health record (EHR)", "A secure digital patient medical history."],
        ["Telemedicine", "Remote medical consultation using technology."],
        ["Clinical decision support", "Software that suggests diagnoses or treatments from data."],
        ["Confidentiality", "Keeping patient information private."]
      ],
      example: "A patient in a province consults a city specialist through a telemedicine platform.",
      mistake: "Do not trade patient privacy for convenience, because health records need strong protection."
    },
    {
      id: "m5-business",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Business and Commerce",
      def: "IT in business streamlines operations, reaches customers globally and supports managerial decisions.",
      body: [
        "E-commerce and digital payments run secure online storefronts and transactions. ERP systems manage resources, and CRM systems manage customer relations. Business intelligence uses analytics for strategic growth.",
        "An online retailer can track inventory, orders, payments and delivery through integrated enterprise software.",
        "Integration is the point and the risk: when one system fails or holds bad data, the effect spreads."
      ],
      terms: [
        ["E-commerce", "Trading goods or services online."],
        ["ERP", "Enterprise resource planning software that links core business processes."],
        ["CRM", "Customer relationship management software."],
        ["Business intelligence", "Analytics used to guide business strategy."]
      ],
      example: "An online store tracks stock, orders, payments and delivery in one linked system.",
      mistake: "Do not buy analytics tools before the data is clean, because reports from bad data mislead managers."
    },
    {
      id: "m5-gov",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Government and Public Services",
      def: "IT in government delivers public services online and supports traffic management and disaster response.",
      body: [
        "E-government services let citizens submit applications and access records online. Traffic management and GPS support real-time routing and congestion control. Disaster monitoring uses emergency communications and public alert systems.",
        "Citizens can use official portals to access public records and pay fees without visiting an office.",
        "Barriers include low tech literacy, data protection duties and outdated online information that misleads citizens."
      ],
      terms: [
        ["E-government", "Public services delivered online."],
        ["Public record", "A document or data item held by a government office."],
        ["Early warning system", "A system that alerts people before or during a hazard."],
        ["Digital service", "A service delivered through a digital channel."]
      ],
      example: "A resident requests a permit through the city government portal and tracks its status online.",
      mistake: "Do not publish a service portal without updating it, because old information misleads citizens."
    },
    {
      id: "m5-comms-eng",
      topic: "Topic 1: IT Application Domains",
      title: "IT in Communication, Engineering and Other Domains",
      def: "IT connects people through messaging and media, and supports engineering, research and many smaller service fields.",
      body: [
        "Messaging, social media, digital journalism and cloud collaboration keep people connected in real time. Distributed teams edit shared documents and meet by video across countries.",
        "In engineering and scientific research, CAD and CAM software designs and manufactures parts, simulations test theories before construction, and robotics supports precise data collection. Engineers use CAD to model and test a structure before building it.",
        "Other domains include manufacturing with automated production, environmental science with climate and pollution sensors, tourism with online bookings and maps, banking with fund transfers and fraud detection, and public safety with emergency alerts."
      ],
      terms: [
        ["CAD", "Computer-aided design software for models and drawings."],
        ["CAM", "Computer-aided manufacturing."],
        ["Digital journalism", "News produced and published online."],
        ["Cloud collaboration", "Several people editing shared files online."]
      ],
      example: "Engineers test a bridge design in simulation before any physical construction begins.",
      mistake: "Do not treat IT as a separate sector, because it supports almost every modern industry."
    },
    {
      id: "m5-transform",
      topic: "Topic 1: IT Application Domains",
      title: "How IT Transforms Industries and Its Risks",
      def: "IT changes industries through automation, efficiency, accuracy, connectivity, data-driven decisions and innovation.",
      body: [
        "Automation reduces repetitive manual work, efficiency speeds up workflows, and accuracy reduces human error. Connectivity enables real-time communication, analytics supports informed decisions, and new digital services create innovation.",
        "These benefits depend on proper implementation, good data quality, user training and robust systems. Without them, a new platform can slow work or add errors.",
        "The risks are cybersecurity threats, privacy concerns, the digital divide, system dependence, job displacement and misinformation. Online learning, for example, widens access but leaves students without reliable internet disadvantaged."
      ],
      terms: [
        ["Efficiency", "Doing work with less time or effort."],
        ["System dependence", "Reliance on a system that may fail."],
        ["Data quality", "How accurate and reliable data is."],
        ["Job displacement", "Loss of a role because of automation."]
      ],
      example: "A school automates enrollment, which is faster, but a network outage stops all applications.",
      mistake: "Do not measure an IT project only by its features, because training, data quality and support decide the real benefit."
    },
    {
      id: "m5-ph",
      topic: "Topic 1: IT Application Domains",
      title: "IT Application Domains in the Philippines",
      def: "Philippine IT use appears in education, agriculture, commerce, healthcare, government and entertainment.",
      body: [
        "Education uses online classes and digital learning portals. Agriculture uses weather monitoring and digital farm apps. Commerce uses e-wallets and online shopping.",
        "Healthcare uses teleconsultations and health portals. Government uses online public services and e-governance. Entertainment uses mobile gaming and video streaming.",
        "These examples connect daily Filipino experience to the general domains, and they show where access and reliability still vary."
      ],
      terms: [
        ["E-wallet", "A digital wallet for payments and transfers."],
        ["Teleconsultation", "A medical consultation done remotely."],
        ["E-governance", "Government work supported by digital systems."],
        ["Digital portal", "A website that gives access to services or records."]
      ],
      example: "A commuter pays a fare with an e-wallet and books a ride through a mobile app.",
      mistake: "Do not copy a foreign case directly, because local connectivity and user habits shape what works."
    },
    {
      id: "m5-pervasive",
      topic: "Topic 2: Pervasive IT Themes",
      title: "Pervasive IT Themes",
      def: "Pervasive IT themes are the principles, practices and technologies that shape all digital systems, whatever the industry.",
      body: [
        "Education, healthcare, agriculture, business and government use different tools, but the foundational principles are the same. These themes affect how systems are designed, built, managed and used.",
        "The themes include user-centeredness, security, systems thinking, management of complexity, best practices, human-computer interaction, information management, adaptability and professionalism.",
        "Because the themes are universal, a skill learned in one domain transfers to another."
      ],
      terms: [
        ["Pervasive", "Present across all areas rather than one."],
        ["Principle", "A basic rule that guides decisions."],
        ["Systems thinking", "Looking at how parts of a system affect each other."],
        ["Best practice", "A method shown to work well."]
      ],
      example: "A hospital and a school both need user testing, access control and reliable backups.",
      mistake: "Do not learn only the tools of one industry, because the underlying principles transfer."
    },
    {
      id: "m5-user",
      topic: "Topic 2: Pervasive IT Themes",
      title: "User-Centeredness and Advocacy",
      def: "User-centeredness designs technology around the needs, abilities and experiences of the people who use it.",
      body: [
        "The practice covers usability and accessibility, user feedback and rigorous testing, and inclusive design with ethical advocacy.",
        "A school portal must have clear navigation, readable text and accessible features so students can register without difficulty.",
        "Advocacy means speaking for users who are often ignored, such as people with disabilities or limited digital skills.",
        "A system that the designer finds easy can still block a first-time user."
      ],
      terms: [
        ["Usability", "How easily people can use a system to reach their goal."],
        ["Accessibility", "Design that works for people with different abilities."],
        ["Inclusive design", "Design that considers a wide range of users."],
        ["User feedback", "Information from users about their experience."]
      ],
      example: "A registration form is tested with students who use screen readers before it is released.",
      mistake: "Do not design for yourself only, because your habits are not the habits of every user."
    },
    {
      id: "m5-security",
      topic: "Topic 2: Pervasive IT Themes",
      title: "Information Assurance and Security",
      def: "Information assurance and security protect systems against unauthorized access, disruption and data loss.",
      body: [
        "The CIA triad names three goals. Confidentiality means data is accessible only to authorized people. Integrity means information stays accurate and uncorrupted. Availability means it is accessible reliably when needed.",
        "Safeguards include authentication, access controls, backups and encryption. The threats include phishing, malware and breaches.",
        "A school protects student records with strong passwords, granular permissions and regular secure backups.",
        "Security is a balance: too little control exposes data, and too much control blocks the work."
      ],
      terms: [
        ["Confidentiality", "Data is seen only by authorized people."],
        ["Integrity", "Data stays accurate and unaltered."],
        ["Availability", "Data and services are there when needed."],
        ["Access control", "Rules that limit who can use which resources."]
      ],
      example: "Only the registrar's office can edit grades, and daily backups keep the records recoverable.",
      mistake: "Do not focus only on keeping attackers out, because availability and integrity are also part of security."
    },
    {
      id: "m5-systems",
      topic: "Topic 2: Pervasive IT Themes",
      title: "The IT Systems Model",
      def: "An IT system is a set of connected components that work together for a specific purpose.",
      body: [
        "The handout uses four parts: input, process, output and feedback. Input is the data entered, process is the operation performed, output is the result produced, and feedback is information used to evaluate or improve the system.",
        "A grading system receives student scores, calculates grades, displays results, and lets staff correct a grade when an error is flagged.",
        "Feedback is what makes the system improvable. Without it, the same error repeats every term.",
        "The model applies to a single app and to a whole organization."
      ],
      terms: [
        ["Input", "Data entered into a system."],
        ["Process", "The operations performed on the data."],
        ["Output", "The result the system produces."],
        ["Feedback", "Information used to judge or improve the system."]
      ],
      example: "A grading system takes scores as input and returns computed grades and a correction path.",
      mistake: "Do not design a system without feedback, because errors then go unnoticed."
    },
    {
      id: "m5-complexity",
      topic: "Topic 2: Pervasive IT Themes",
      title: "Managing Complexity and Best Practices",
      def: "Managing complexity means breaking large problems into smaller parts, and best practices keep software work consistent and traceable.",
      body: [
        "Abstraction hides unnecessary detail, modeling represents how a system works, and modularity splits a large system into independent components. Standards and design patterns give teams proven ways to build.",
        "A shopping system, for example, is divided into separate modules for products, accounts, payments and deliveries.",
        "Best practices include coding standards, clear documentation, testing and QA protocols, collaboration and peer review. Version control with Git tracks changes, supports branching and merging, and restores a stable earlier version when needed."
      ],
      terms: [
        ["Abstraction", "Hiding detail so the important part is clear."],
        ["Modularity", "Splitting a system into independent parts."],
        ["Design pattern", "A reusable solution to a recurring design problem."],
        ["Version control", "A system that records changes to code over time."]
      ],
      example: "A team fixes a payment bug on a branch, tests it, then merges it without breaking the product module.",
      mistake: "Do not build one giant module, because a small change then risks the whole system."
    },
    {
      id: "m5-hci",
      topic: "Topic 2: Pervasive IT Themes",
      title: "ICT, HCI and Platform Technologies",
      def: "ICT covers the devices and services used to create and share information, and HCI studies how people interact with them.",
      body: [
        "ICT includes computers and mobile devices, email and messaging, video meetings and shared cloud documents.",
        "Human-computer interaction covers UI and UX design, usability and accessibility, clear feedback, navigation and error prevention. A well-designed app uses clear buttons, simple instructions and helpful error messages.",
        "Platform technologies include operating systems, databases, cloud platforms and runtimes. Programming tells the computer what to do, web systems include sites, applications, servers, APIs and browsers, and system integration connects components so they exchange data."
      ],
      terms: [
        ["ICT", "Technologies for creating, storing and sharing information."],
        ["HCI", "The study of how people interact with computers."],
        ["UI", "The visual and interactive part of a product."],
        ["API", "An interface that lets systems exchange data."]
      ],
      example: "A mobile app with clear labels and a helpful error message shows good HCI practice.",
      mistake: "Do not treat a good-looking interface as good HCI, because usability and error handling also count."
    },
    {
      id: "m5-professional",
      topic: "Topic 2: Pervasive IT Themes",
      title: "Professionalism, Ethics and Lifelong Learning",
      def: "IT professionals need responsibility, honest communication and continuous learning as tools change.",
      body: [
        "Professional conduct includes honesty, accountability and reliability, respect for privacy and intellectual property, and strong teamwork with transparent communication.",
        "Ethical responsibility means reporting a discovered vulnerability through proper channels instead of exploiting it.",
        "Adaptability means mastering new languages, frameworks and tools, updating knowledge and solving unfamiliar problems. A web developer may need to learn a new framework when a project demands a modern stack.",
        "Soft skills are part of the technical work, because systems are built and used by people."
      ],
      terms: [
        ["Accountability", "Accepting responsibility for your work."],
        ["Lifelong learning", "Continuing to learn throughout a career."],
        ["Intellectual property", "Rights over created work."],
        ["Transparent communication", "Sharing problems and limits openly."]
      ],
      example: "A developer finds a security hole and reports it instead of posting it publicly.",
      mistake: "Do not stop learning after training, because the tools continue to change."
    },
    {
      id: "m5-data-info",
      topic: "Topic 2: Pervasive IT Themes",
      title: "Data Versus Information",
      def: "Data is raw facts, figures or observations, and information is processed data that carries meaning.",
      body: [
        "Scores of 75, 80 and 95 are data. The calculated average of 83.33 is information, because the numbers were processed into a useful statement.",
        "The distinction matters because a system can hold a large amount of data and still provide little information. Meaning comes from processing, context and presentation.",
        "Good decisions need information, not just volume."
      ],
      terms: [
        ["Data", "Raw facts and observations."],
        ["Information", "Processed data with meaning."],
        ["Average", "A calculated central value of a set of numbers."],
        ["Context", "The situation that gives data meaning."]
      ],
      example: "Raw quiz scores become useful information when the average and the pass rate are computed.",
      mistake: "Do not call raw values information, because meaning appears only after processing."
    },
    {
      id: "m5-global",
      topic: "Topic 2: Pervasive IT Themes",
      title: "IT and Globalization",
      def: "IT globalization is the use of digital technology to connect people, businesses and governments across borders.",
      body: [
        "Global e-commerce, remote work, international outsourcing and cloud services let a Filipino IT professional work for a firm in another country.",
        "The effects reach the economy, culture, politics, health and security. Economically, IT creates digital businesses and jobs but benefits are uneven because of access and digital literacy. Culturally, local music and arts reach global audiences. Politically, portals widen participation but also spread misinformation.",
        "In health, records and telemedicine improve care but need strong privacy. In security, the same tools can protect or disrupt, which makes ethics central."
      ],
      terms: [
        ["Globalization", "Closer connection of people and organizations across countries."],
        ["Outsourcing", "Contracting work to an outside provider, often abroad."],
        ["Remote workforce", "Staff who work from another location."],
        ["Dual-use technology", "Technology that can serve good or harmful purposes."]
      ],
      example: "A developer in Manila joins daily video meetings with a team based in Australia.",
      mistake: "Do not assume globalization spreads benefits evenly, because the digital divide limits who can join."
    }
  ],

  questions: {
    mc: [
      { c: "m5-domains", q: "What is an IT application domain?", o: ["A field where IT is used to solve problems", "A type of computer cable", "A programming language", "A cloud subscription plan"], a: 0, r: "Domains are the fields and industries where IT is applied." },
      { c: "m5-cs-math-bio", q: "What does bioinformatics mainly analyze?", o: ["Genetic codes and biological data", "Network traffic", "Game physics", "Business invoices"], a: 0, r: "Bioinformatics analyzes genetic codes and biological data." },
      { c: "m5-cs-math-bio", q: "A spreadsheet that computes student grades is an example of IT in ______.", o: ["mathematics", "healthcare", "tourism", "public safety"], a: 0, r: "The handout gives spreadsheets and statistical software as math examples." },
      { c: "m5-agri", q: "Which technology gives accurate field mapping and machinery routing?", o: ["Precision GPS", "Telemedicine", "A CRM system", "An LMS"], a: 0, r: "Precision GPS supports field mapping and routing." },
      { c: "m5-media", q: "What do game developers combine to power large online multiplayer games?", o: ["Spreadsheets and email", "Programming, 3D graphics and networking", "Sensors and GPS", "ERP and CRM systems"], a: 1, r: "Programming, 3D graphics software and networking power online games." },
      { c: "m5-edu", q: "Which tool gives one hub for course materials, submissions and feedback?", o: ["An LMS", "An EHR", "A CRM", "A CAD tool"], a: 0, r: "A learning management system hosts course content and activities." },
      { c: "m5-health", q: "What is telemedicine?", o: ["Medical consultation at a distance", "A digital patient record", "A hospital billing system", "A clinical laboratory test"], a: 0, r: "Telemedicine is remote consultation using technology." },
      { c: "m5-business", q: "Which system manages resources and customer relations for a business?", o: ["ERP and CRM", "CAD and CAM", "LMS and VLE", "GPS and GIS"], a: 0, r: "ERP manages resources and CRM manages customer relations." },
      { c: "m5-gov", q: "Which is an example of e-government?", o: ["Submitting a permit application on an official portal", "Sending a personal email", "Playing an online game", "Editing a photo"], a: 0, r: "Online public applications and records are e-government services." },
      { c: "m5-comms-eng", q: "What does CAD software let engineers do?", o: ["Create and test 3D models before construction", "Schedule hospital appointments", "Grade student papers", "Track farm moisture"], a: 0, r: "CAD creates, simulates and tests models before building." },
      { c: "m5-transform", q: "Which condition is needed for IT benefits to appear in an industry?", o: ["Proper implementation and user training", "More paper forms", "Fewer security controls", "No data checks"], a: 0, r: "Benefits rely on implementation, data quality, training and robust systems." },
      { c: "m5-ph", q: "Which Philippine example belongs to commerce?", o: ["Online classes", "E-wallets and online shopping", "Teleconsultations", "E-governance portals"], a: 1, r: "The handout lists e-wallets and online shopping under commerce." },
      { c: "m5-pervasive", q: "What makes an IT theme pervasive?", o: ["It applies across all domains", "It is used by one company", "It is new this year", "It needs special hardware"], a: 0, r: "Pervasive themes shape all digital systems and industries." },
      { c: "m5-user", q: "A portal is tested with students who use screen readers. Which theme is this?", o: ["Accessibility and user-centeredness", "Job displacement", "Version control", "Globalization"], a: 0, r: "User-centeredness includes accessibility and inclusive design." },
      { c: "m5-security", q: "Which part of the CIA triad means information stays accurate and uncorrupted?", o: ["Confidentiality", "Integrity", "Availability", "Anonymity"], a: 1, r: "Integrity means information remains accurate and unaltered." },
      { c: "m5-systems", q: "In the IT systems model, what is feedback used for?", o: ["To evaluate or improve the system", "To delete the output", "To replace the input", "To stop all processing"], a: 0, r: "Feedback judges or improves the system." },
      { c: "m5-complexity", q: "Splitting a shopping system into product, account, payment and delivery parts is an example of ______.", o: ["modularity", "encryption", "automation", "abstraction only"], a: 0, r: "Modularity divides a system into independent components." },
      { c: "m5-hci", q: "Which practice belongs to human-computer interaction?", o: ["Clear navigation and helpful error messages", "Buying more servers", "Writing database queries", "Routing network packets"], a: 0, r: "HCI covers usability, feedback, navigation and error prevention." },
      { c: "m5-professional", q: "A developer finds a vulnerability and reports it through proper channels. This shows ______.", o: ["ethical responsibility", "job displacement", "abstraction", "scalability"], a: 0, r: "The handout uses this as an ethical responsibility example." },
      { c: "m5-data-info", q: "Scores of 75, 80 and 95 become information when they are ______.", o: ["stored in a file", "processed into an average", "printed twice", "shared with a friend"], a: 1, r: "Processing raw values into an average gives them meaning." },
      { c: "m5-global", q: "A Filipino developer works remotely for a foreign firm. This shows IT and ______.", o: ["globalization", "bioinformatics", "e-waste", "inheritance"], a: 0, r: "Remote international work is an effect of IT globalization." }
    ],
    id: [
      { c: "m5-domains", q: "Give the term for a field or industry where IT is applied.", a: "application domain", alt: ["it application domain", "domain"] },
      { c: "m5-cs-math-bio", q: "Which field uses computing to analyze DNA and genetic codes?", a: "bioinformatics" },
      { c: "m5-agri", q: "Which technology uses satellites for accurate field mapping and machinery routing?", a: "precision gps", alt: ["gps"] },
      { c: "m5-edu", q: "Give the short name for the platform that hosts course content, submissions and grades.", a: "lms", alt: ["learning management system"] },
      { c: "m5-health", q: "Give the term for a secure digital patient medical history.", a: "electronic health record", alt: ["ehr", "electronic medical record", "emr"] },
      { c: "m5-business", q: "Which software category manages a company's resources, such as stock and orders?", a: "erp", alt: ["enterprise resource planning"] },
      { c: "m5-security", q: "Which CIA triad goal means data is accessible reliably when needed?", a: "availability" },
      { c: "m5-systems", q: "Give the name of the IT systems model part that holds the data entered into a system.", a: "input" },
      { c: "m5-complexity", q: "Which tool records code changes and restores an earlier stable version?", a: "version control", alt: ["git", "version control system"] },
      { c: "m5-hci", q: "Give the acronym for the study of how people interact with computers.", a: "hci", alt: ["human-computer interaction", "human computer interaction"] },
      { c: "m5-data-info", q: "Give the term for processed data that provides meaning.", a: "information" },
      { c: "m5-global", q: "Give the term for the closer connection of people and businesses across countries.", a: "globalization" }
    ],
    match: [
      {
        t: "Module 5: Match each domain to an IT example",
        pairs: [
          ["Education", "Learning management system"],
          ["Healthcare", "Electronic health record"],
          ["Agriculture", "Soil-moisture sensor"],
          ["Business", "E-commerce checkout"],
          ["Government", "Online permit portal"],
          ["Entertainment", "Online multiplayer game"],
          ["Engineering", "CAD model simulation"]
        ]
      },
      {
        t: "Module 5: Match each pervasive theme to its meaning",
        pairs: [
          ["User-centeredness", "Design around users' needs and abilities"],
          ["Confidentiality", "Only authorized people can see the data"],
          ["Integrity", "Data stays accurate and uncorrupted"],
          ["Availability", "Systems are accessible when needed"],
          ["Modularity", "A system is split into independent parts"],
          ["Usability", "Users can reach their goal without difficulty"],
          ["Globalization", "Technology connects people across borders"]
        ]
      }
    ],
    bank: [
      {
        t: "Module 5: Word bank — complete each statement",
        words: ["telemedicine", "e-commerce", "sensor", "feedback", "abstraction", "version control", "data", "information", "accessibility", "bioinformatics", "ERP", "outsourcing"],
        items: [
          { s: "A remote medical consultation is called ______.", a: "telemedicine" },
          { s: "Buying and selling goods online is ______.", a: "e-commerce" },
          { s: "A smart farm device that measures soil moisture is a ______.", a: "sensor" },
          { s: "In the systems model, information used to improve the system is ______.", a: "feedback" },
          { s: "Hiding unnecessary detail so the important part is clear is ______.", a: "abstraction" },
          { s: "Git is a tool used for ______.", a: "version control" },
          { s: "Raw facts and figures are called ______.", a: "data" },
          { s: "Processed data that has meaning is ______.", a: "information" },
          { s: "Design that works for people with different abilities is ______.", a: "accessibility" },
          { s: "Computing analysis of DNA and genetic codes is ______.", a: "bioinformatics" },
          { s: "Software that links core business processes such as stock and orders is ______.", a: "ERP" },
          { s: "Contracting work to an outside provider, often abroad, is ______.", a: "outsourcing" }
        ]
      }
    ]
  }
};
