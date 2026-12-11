/* Module 4 — Overview of the Computing Industry and Profession
   All content comes from the Module 4 Topic 1-4 PDF handouts. */
window.MODULE_DATA = window.MODULE_DATA || {};
window.MODULE_DATA[4] = {
  n: 4,
  title: "Overview of the Computing Industry and Profession",
  blurb: "Current trends, career paths, social impact and professional ethics in computing.",
  concepts: [
    {
      id: "m4-trends",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Current and Emerging Technologies",
      def: "Computing trends are technologies, methods and practices that gain adoption and change how people and organizations use computers.",
      body: [
        "The handout separates trends into current and emerging technologies. Current technologies are already widely adopted and heavily relied on in daily operations, such as cloud computing and enterprise databases. Emerging technologies are still developing or expanding into new domains, such as quantum computing and advanced neural systems.",
        "The two groups are not fixed. A technology can be current in one field and still emerging in another. Judge a technology by how far a specific domain has adopted it, not by its age."
      ],
      terms: [
        ["Current technology", "A technology already widely adopted and relied on in daily operations."],
        ["Emerging technology", "A technology still developing or expanding into new domains."],
        ["Adoption", "The process of a technology becoming accepted and used in practice."],
        ["Application domain", "The field or industry where a technology is used."]
      ],
      example: "Cloud storage is current for most offices, while quantum computing is still emerging for them.",
      mistake: "Do not label a technology as only current or only emerging, because the answer depends on the application domain."
    },
    {
      id: "m4-ai",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Artificial Intelligence and Generative AI",
      def: "Artificial intelligence lets computer systems perform tasks that need human-like intelligence, pattern recognition and content creation.",
      body: [
        "AI systems learn patterns from data and then apply those patterns to new input. Generative AI goes further and produces new content, such as text, images or code.",
        "Organizations use AI for chatbots, AI-assisted programming, personalized recommendations and content generation. The gains are faster work and less repetitive effort, but the same tools can give wrong answers, carry bias or expose private data.",
        "An answer that sounds confident is not proof that the answer is correct. People must check the output before they rely on it."
      ],
      subs: [
        { h: "Common applications", p: "Chatbots and virtual assistants, AI-assisted programming, personalized recommendations, image and content generation." },
        { h: "Advantages", p: "Increased productivity, workflow automation and faster information processing." },
        { h: "Challenges", p: "Incorrect outputs and hallucinations, algorithmic bias, privacy risk and overreliance." }
      ],
      terms: [
        ["Generative AI", "AI that creates new content such as text, images or code."],
        ["Hallucination", "An incorrect AI output that is stated as if it were true."],
        ["Algorithmic bias", "Unfair treatment built into a system by its data or design."],
        ["Overreliance", "Trusting a tool so much that people stop checking it."]
      ],
      example: "An AI coding assistant suggests a function; the programmer still tests it before adding it to the project.",
      mistake: "Do not treat AI output as proven fact, because a system can produce incorrect content in confident wording."
    },
    {
      id: "m4-cloud",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Cloud Computing",
      def: "Cloud computing delivers storage, servers, databases and software over the internet.",
      body: [
        "With cloud computing, the provider owns and maintains the physical machines, and the user reaches the service through a network. Common uses are file sharing, remote work, application hosting, automated backup and real-time team collaboration.",
        "Capacity can grow or shrink on demand, so a team avoids buying servers for a peak it rarely reaches. The trade-offs are dependence on internet access, subscription costs, privacy questions and service outages.",
        "A cloud service is still someone else's computer, so the data rules and access controls remain the user's responsibility."
      ],
      terms: [
        ["Cloud service", "Computing resources delivered over the internet instead of on local hardware."],
        ["Scalability", "The ability to add or remove capacity as demand changes."],
        ["Subscription cost", "A repeated payment for continued use of a service."],
        ["Service outage", "A period when a provider's service is not available."]
      ],
      example: "Google Drive and Microsoft 365 keep files and applications online so a team can work from different places.",
      mistake: "Do not keep the only copy of important work in the cloud, because lost connectivity or an outage can block access."
    },
    {
      id: "m4-cyber",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Cybersecurity and Data Privacy",
      def: "Cybersecurity protects systems, networks and data from attacks, while data privacy covers the responsible collection and use of personal information.",
      body: [
        "Security work covers both the technology and the people who use it. Common threats are phishing, social engineering, malware and ransomware. Common controls are multi-factor authentication, encryption and secure backups.",
        "Privacy adds a second duty: collect only what is needed and use it only for a stated purpose. Banking, healthcare, government, e-commerce and education all depend on this work.",
        "A single careless click can defeat strong technical controls, so user awareness is part of security, not an extra."
      ],
      terms: [
        ["Phishing", "A fake message that tries to make a person reveal information or open a harmful link."],
        ["Social engineering", "Manipulating people, rather than machines, to gain access."],
        ["Ransomware", "Malware that blocks data until a payment is made."],
        ["Multi-factor authentication", "A login that needs two or more different proofs of identity."],
        ["Encryption", "Scrambling data so only authorized parties can read it."]
      ],
      example: "A bank protects accounts with multi-factor authentication and encrypts customer records.",
      mistake: "Do not share a one-time verification code, because a real organization never needs it from you."
    },
    {
      id: "m4-bigdata",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Big Data and Data Analytics",
      def: "Big data and analytics examine large, complex, rapidly generated datasets to find patterns, answer questions and support decisions.",
      body: [
        "The data comes from many sources at high speed, and it is often too large for a spreadsheet. Analytics turns that raw material into evidence: trends, forecasts and exceptions.",
        "Organizations use it to predict customer behavior, monitor performance, detect fraudulent transactions and study student performance. Good analytics supports evidence-based decisions and better operational efficiency.",
        "The result is only as good as the input. Poor data quality, biased conclusions and privacy risk can turn a confident report into a wrong decision."
      ],
      terms: [
        ["Big data", "Very large and fast-growing datasets that need special tools to process."],
        ["Data analytics", "Examining data to find patterns and support decisions."],
        ["Data quality", "How accurate, complete and reliable a dataset is."],
        ["Biased conclusion", "A finding distorted by unfair or unrepresentative data."]
      ],
      example: "A bank reviews transaction data to flag payments that look fraudulent.",
      mistake: "Do not assume that more data always gives a better answer, because poor or biased data gives poor conclusions."
    },
    {
      id: "m4-iot",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Internet of Things (IoT)",
      def: "The Internet of Things is a network of physical objects with sensors, software and connectivity that collect and exchange data.",
      body: [
        "An IoT device senses its environment, sends the readings over a network and often acts on the result. Examples include smartwatches, smart home appliances, precision agriculture tools and remote health monitors.",
        "The main gains are automation, real-time monitoring and better use of resources. The main problems are weak security, connectivity gaps and the cost of maintaining many devices.",
        "Because devices often run unattended, an unpatched sensor can stay exposed for a long time."
      ],
      terms: [
        ["Sensor", "A device that measures a physical condition such as moisture or temperature."],
        ["Connectivity", "The ability of a device to send and receive data over a network."],
        ["Real-time monitoring", "Watching a condition as it happens."],
        ["Precision agriculture", "Farming guided by measured data such as soil moisture."]
      ],
      example: "Soil-moisture sensors in a farm send readings that trigger watering only when the soil is dry.",
      mistake: "Do not connect a device and leave its default password, because that is a common security weakness."
    },
    {
      id: "m4-edge",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Edge Computing",
      def: "Edge computing processes data near the device or place where it is generated instead of sending everything to a distant cloud server.",
      body: [
        "Sending every reading to a data center adds delay and uses network capacity. Edge computing handles the data locally and sends only what matters.",
        "Smart security cameras, factory machine sensors and autonomous vehicles use this approach. The benefits are faster response, less network traffic and better local privacy.",
        "The limits are smaller device resources, more distributed maintenance and the need to secure many locations."
      ],
      terms: [
        ["Edge device", "A device that processes data where it is created."],
        ["Latency", "The delay between an action and the response."],
        ["Network traffic", "The amount of data moving across a network."],
        ["Local processing", "Computing done close to the data source."]
      ],
      example: "A self-driving car must decide to brake at once, so it processes sensor data inside the vehicle.",
      mistake: "Do not describe edge computing as a replacement for the cloud, because most systems use both."
    },
    {
      id: "m4-xr",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "AR, VR and Extended Reality",
      def: "AR adds digital information to the real world, VR places users in a computer-generated environment, and XR covers both.",
      body: [
        "Augmented reality keeps the real scene and lays digital content over it. Virtual reality replaces the scene with a simulated one. Extended reality is the umbrella term for both, including mixed forms.",
        "Uses include virtual laboratories, training, architecture and simulation, and interactive entertainment. Benefits are immersive learning and safer practice.",
        "Equipment cost, motion discomfort and accessibility problems limit wider use. A virtual lab also cannot fully reproduce the feel of real materials."
      ],
      terms: [
        ["Augmented reality (AR)", "Digital content added on top of the real world."],
        ["Virtual reality (VR)", "A fully computer-generated environment for the user."],
        ["Extended reality (XR)", "The umbrella term for AR, VR and mixed forms."],
        ["Motion discomfort", "Nausea or dizziness caused by a VR experience."]
      ],
      example: "A nursing class practices a procedure in VR before touching real equipment.",
      mistake: "Do not use AR and VR as synonyms, because only VR replaces the real scene."
    },
    {
      id: "m4-robotics",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Robotics and Intelligent Automation",
      def: "Robotics and intelligent automation combine hardware, sensors and software to do physical tasks and automate digital workflows.",
      body: [
        "A robot acts in the physical world, while intelligent automation handles repeatable digital processes such as form routing or data entry. Both depend on sensors and programmed rules.",
        "Industry uses them in manufacturing and warehousing, healthcare assistance and repetitive office work. The gains are consistent output, high productivity and the ability to do hazardous tasks.",
        "The risks are job displacement, the cost of oversight and the difficulty of implementing automation well."
      ],
      terms: [
        ["Robot", "A machine that senses and acts in the physical world under program control."],
        ["Intelligent automation", "Software that completes repeatable digital workflows with little human input."],
        ["Job displacement", "The loss of a role because a machine now does the task."],
        ["Hazardous task", "Work that is dangerous for a person to do."]
      ],
      example: "A warehouse robot moves stock at night, while software routes routine invoice approvals.",
      mistake: "Do not assume automation only removes jobs, because it also changes roles and creates new ones."
    },
    {
      id: "m4-quantum",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Quantum Computing",
      def: "Quantum computing uses quantum-mechanical properties called qubits to process information in a way that differs from classical bits.",
      body: [
        "A classical bit is either 0 or 1. A qubit follows quantum rules, so a quantum machine can approach some problems in a fundamentally different way.",
        "Potential uses include advanced chemistry and materials science, complex logistics optimization and next-generation cryptography. The current limits are high error rates, extreme hardware complexity and difficulty scaling stable systems.",
        "Because quantum machines could break some current encryption, organizations must prepare their security for that risk."
      ],
      terms: [
        ["Qubit", "The basic unit of quantum information."],
        ["Error rate", "How often a computation produces an incorrect result."],
        ["Cryptography", "Methods that protect information by encoding it."],
        ["Scaling", "Increasing a system's size while keeping it usable."]
      ],
      example: "Researchers study quantum methods to model molecules that are too complex for classical simulation.",
      mistake: "Do not expect quantum computers to replace ordinary computers now, because current machines still have very high error rates."
    },
    {
      id: "m4-twins",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Digital Twins and Smart Systems",
      def: "A digital twin is a digital representation of a real object or process, kept current with data from its physical counterpart.",
      body: [
        "The twin is a model that receives live readings from the real system. That link lets a team test a change in the model before trying it in the real world.",
        "Factories use twins for predictive maintenance, and cities use them for infrastructure and flood planning. The benefit is cheaper, safer testing and earlier warning of failure.",
        "The challenges are sensor reliability, integration cost and the work of keeping the model synchronized with reality."
      ],
      terms: [
        ["Digital twin", "A live digital model of a real object or process."],
        ["Predictive maintenance", "Servicing equipment before it fails, based on data."],
        ["Synchronization", "Keeping the model up to date with the real system."],
        ["Simulation", "Testing a scenario in a model instead of reality."]
      ],
      example: "A city runs flood scenarios on a digital twin of its drainage system before a storm season.",
      mistake: "Do not treat a one-time model as a digital twin, because the twin must stay synchronized with live data."
    },
    {
      id: "m4-green",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Green Computing and Sustainable IT",
      def: "Green computing designs, uses and disposes of technology in ways that reduce energy use, environmental damage and electronic waste.",
      body: [
        "Computing infrastructure uses large amounts of electricity and rare earth minerals, and old devices become waste. Green computing addresses the whole life of the equipment.",
        "Key practices are energy-efficient data centers, hardware repair and reuse, efficient software workloads and responsible e-waste management. Growing digital demand makes this an ethical and operational priority, not only an environmental one.",
        "Sustainability also covers accessibility and fair access, because a efficient system that excludes users is not fully sustainable."
      ],
      terms: [
        ["Green computing", "Computing practice that reduces energy use and environmental harm."],
        ["E-waste", "Discarded electronic equipment and parts."],
        ["Energy-efficient data center", "A facility designed to do more work per unit of power."],
        ["Hardware reuse", "Extending the life of a device instead of replacing it."]
      ],
      example: "A school repairs and reassigns old laptops instead of buying new units for every room.",
      mistake: "Do not treat green computing as only saving electricity, because disposal, materials and device life also count."
    },
    {
      id: "m4-blockchain",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "Blockchain and Decentralized Apps",
      def: "A blockchain is a distributed ledger that records transactions in cryptographically protected linked blocks.",
      body: [
        "Each block is linked to the one before it, and copies of the ledger are held across many participants. Changing an old record would break the chain, so the history is tamper-resistant.",
        "Uses include digital asset transactions, supply-chain traceability and shared records between organizations that do not fully trust each other. The limits are scalability, energy use and regulatory uncertainty.",
        "A blockchain is a database with a specific trade-off, not a default choice. Many records are better kept in a secure conventional database."
      ],
      terms: [
        ["Distributed ledger", "A record of transactions copied across many participants."],
        ["Block", "A group of transactions linked to the previous block."],
        ["Tamper-resistant", "Hard to change without detection."],
        ["Scalability", "The ability to handle growing numbers of transactions."]
      ],
      example: "A supply chain records each handover of goods on a shared ledger so every partner sees the same history.",
      mistake: "Do not put every database on a blockchain, because not every record needs a distributed ledger."
    },
    {
      id: "m4-5g",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "5G and Advanced Connectivity",
      def: "5G is mobile network technology built for high data rates, very low latency and a large number of connected devices.",
      body: [
        "The design targets three needs at once: speed, quick response and device density. That supports high-speed mobile broadband, industrial IoT and remote medical monitoring.",
        "The barriers are high infrastructure cost, coverage gaps and cybersecurity threats. A network that is fast in one city can still be absent in a rural area.",
        "Connectivity gaps widen the rural divide, so access is a social question as well as a technical one."
      ],
      terms: [
        ["Latency", "The delay before data starts to arrive."],
        ["Device density", "The number of devices a network can serve in one area."],
        ["Coverage gap", "An area without reliable network service."],
        ["Rural divide", "The access gap between rural and urban communities."]
      ],
      example: "A rural health center uses a strong mobile link for remote consultation with a city specialist.",
      mistake: "Do not assume a new network standard reaches everyone at launch, because coverage gaps remain."
    },
    {
      id: "m4-integration",
      topic: "Topic 1: Current Trends in Computing Technology",
      title: "How Trends Work Together: Smart Agriculture",
      def: "Real systems combine several computing trends into one integrated system instead of using them one at a time.",
      body: [
        "The handout follows a Philippine smart agriculture example in four steps. IoT sensors measure soil moisture and temperature. Cloud or 5G links transmit and store the readings securely. AI and analytics estimate irrigation and crop needs. Smart control then waters the crop with safety safeguards.",
        "Each step depends on the one before it, so a failure in one layer can stop the whole system. If connectivity is lost, sensor readings may not reach the analytics layer.",
        "The example shows why designers must plan for failure and keep a safe manual fallback."
      ],
      subs: [
        { h: "Step 1: Sense", p: "IoT sensors measure soil moisture and temperature." },
        { h: "Step 2: Transmit and store", p: "Cloud or 5G carries and stores the readings securely." },
        { h: "Step 3: Analyze", p: "AI and analytics estimate irrigation and crop needs." },
        { h: "Step 4: Act", p: "Smart control waters the crop with safety safeguards." }
      ],
      terms: [
        ["System integration", "Connecting separate components so they work as one system."],
        ["Smart agriculture", "Farming that uses sensors and data to guide actions."],
        ["Fallback", "A safe alternative when the main system fails."],
        ["Single point of failure", "One part whose failure stops the whole system."]
      ],
      example: "A farm waters only when the sensor data and the crop model both show a need.",
      mistake: "Do not design each part alone, because the weakest link decides whether the whole system works."
    },
    {
      id: "m4-industry",
      topic: "Topic 2: Career Opportunities in the Computing Industry",
      title: "The Computing Industry",
      def: "The computing industry is made of organizations and professionals who develop, maintain, secure and support computer systems, software, networks, data and digital services.",
      body: [
        "Its major areas are software and application development, IT infrastructure and cybersecurity, data science and AI or machine learning, and cloud computing and networking.",
        "Computing professionals work in education, healthcare, banking, government, agriculture, retail and entertainment. They do not all work for technology companies.",
        "This spread matters for a job search: a hospital, a bank and a farm cooperative all need computing staff."
      ],
      terms: [
        ["Computing industry", "Organizations and professionals that build and support digital systems."],
        ["IT infrastructure", "The hardware, networks and services that systems run on."],
        ["Data science", "Work that turns data into insight and models."],
        ["Digital service", "A service delivered through computing technology."]
      ],
      example: "A hospital employs developers, a database administrator and security staff for its records system.",
      mistake: "Do not limit a job search to technology companies, because most industries hire computing staff."
    },
    {
      id: "m4-devroles",
      topic: "Topic 2: Career Opportunities in the Computing Industry",
      title: "Software, Web and Mobile Roles",
      def: "Software, web and mobile roles design, build, test and maintain the programs people use.",
      body: [
        "A software developer or engineer designs, develops, tests and maintains applications. Daily work includes writing and reviewing code, fixing bugs, testing reliability and working with designers and other developers.",
        "A web developer builds websites and web applications. Front-end work covers the user-facing elements and interactions; back-end work covers server logic, APIs and data processing; full-stack work covers both.",
        "A mobile app developer builds for phones and tablets, with attention to mobile interfaces and API integration. A computer programmer writes the logic that makes a program work, such as a grade calculator.",
        "All of these roles share programming, problem-solving, debugging and teamwork."
      ],
      terms: [
        ["Front-end", "The part of a system users see and interact with."],
        ["Back-end", "Server-side logic, APIs and data processing."],
        ["Full-stack", "Work that covers both front-end and back-end."],
        ["API", "An interface that lets one program request data or actions from another."],
        ["Debugging", "Finding and fixing errors in code."]
      ],
      example: "A team builds a university website with a secure student login, then ships a companion mobile app.",
      mistake: "Do not mix up front-end and back-end duties, because one is the user interface and the other is the server logic."
    },
    {
      id: "m4-dataroles",
      topic: "Topic 2: Career Opportunities in the Computing Industry",
      title: "Design, Database, Data and AI Roles",
      def: "These roles design usable products, keep data organized and build models that turn data into insight.",
      body: [
        "A UI/UX designer makes digital products usable, understandable and visually appropriate. The work uses wireframing, prototyping and user research, as in an intuitive enrollment portal.",
        "A database administrator manages databases and their security. The role needs SQL, database management and a security mindset, because records such as student data must stay safe.",
        "A data analyst or scientist examines data to answer questions and build predictive models, using SQL, Python or R, statistics and visualization. An AI or machine learning engineer builds models such as fraud detection or image recognition and needs Python, mathematics and knowledge of ML algorithms."
      ],
      terms: [
        ["Wireframe", "A simple layout sketch of a screen before design."],
        ["Prototype", "A test version of a design used for feedback."],
        ["SQL", "The standard language for querying relational databases."],
        ["Predictive model", "A model that estimates a future or unknown value."],
        ["Machine learning", "Methods that let a system improve from data."]
      ],
      example: "A data analyst studies student performance records to help the academic office plan support classes.",
      mistake: "Do not treat UI/UX as decoration only, because the role includes user research and usability testing."
    },
    {
      id: "m4-infaroles",
      topic: "Topic 2: Career Opportunities in the Computing Industry",
      title: "Infrastructure, Security and Delivery Roles",
      def: "These roles keep systems running, safe and delivered on time.",
      body: [
        "A network administrator builds, configures, monitors and maintains networks, using TCP/IP, routing, switching and troubleshooting. A cybersecurity analyst investigates attacks such as phishing and secures accounts, using networking, operating system security and analytical thinking.",
        "Other paths include IT support, which troubleshoots hardware and software; cloud engineering, which manages cloud infrastructure; and DevOps, which improves software delivery and reliability.",
        "QA testers check requirements and defects, game developers build game mechanics, and IT project managers coordinate schedules, teams and budgets. These roles suit people who want to work with technology without programming all day."
      ],
      terms: [
        ["TCP/IP", "The core set of protocols that networks use to communicate."],
        ["Routing", "Directing network traffic to its destination."],
        ["DevOps", "Practices that speed up delivery and improve reliability."],
        ["QA testing", "Checking software against requirements to find defects."]
      ],
      example: "A campus network administrator keeps laboratory Wi-Fi and wired links working during enrollment week.",
      mistake: "Do not assume infrastructure roles avoid programming, because automation and scripting are common there."
    },
    {
      id: "m4-skills",
      topic: "Topic 2: Career Opportunities in the Computing Industry",
      title: "Technical Skills and Soft Skills",
      def: "Technical skills help a person perform the work, and soft skills help that person work well with others.",
      body: [
        "Technical skills include programming and databases, networking and cybersecurity fundamentals, web development and data analysis.",
        "Soft skills include communication and teamwork, critical thinking and problem-solving, adaptability and time management. A strong solution that nobody can explain or maintain still fails the team.",
        "Employers look for both, so a portfolio should show the work and the thinking behind it."
      ],
      terms: [
        ["Technical skill", "A specific ability used to do the computing work."],
        ["Soft skill", "A personal or interpersonal ability such as communication."],
        ["Portfolio", "A collection of work that shows a person's skills."],
        ["Adaptability", "The ability to adjust to new tools and situations."]
      ],
      example: "A developer explains a design choice clearly in a review, which shows both technical and communication skill.",
      mistake: "Do not focus on technical skills alone, because poor communication blocks good work."
    },
    {
      id: "m4-careerpath",
      topic: "Topic 2: Career Opportunities in the Computing Industry",
      title: "Preparation, Pathway and Philippine Opportunities",
      def: "A computing career is built in stages: explore, learn, practice, build a portfolio and gain experience.",
      body: [
        "The handout gives a five-step pathway: explore your interests and the problems you enjoy solving, learn foundational technical and professional skills, practice with exercises and projects, build a portfolio that shows evidence of your work, then pursue internships or entry-level roles.",
        "Preparation differs by path: web developers publish websites, software developers create apps and practice coding, networking students configure networks, and security students learn operating system and security fundamentals.",
        "In the Philippines, common sectors are BPO and IT-enabled services, banks and fintech, government offices, and retail, logistics, e-commerce and remote work. Entry roles include junior developer, IT support or help desk analyst, QA tester and junior data analyst."
      ],
      subs: [
        { h: "The five-step pathway", p: "Explore your interests, learn foundational skills, practice with projects, build a portfolio, then gain experience." },
        { h: "Preparation by career", p: "Web development: build and publish websites. Software: create apps and practice coding. Networking: configure networks and troubleshoot. Cybersecurity: learn operating system and security fundamentals." },
        { h: "Philippine sectors and entry roles", p: "BPO and IT-enabled services, banks and fintech, government, retail and logistics. Entry roles: junior developer, IT support or help desk analyst, QA tester, junior data analyst." }
      ],
      terms: [
        ["Portfolio", "Evidence of your projects and skills that you can show employers."],
        ["Internship", "A supervised work placement that builds experience."],
        ["Certification", "A credential that confirms a specific skill."],
        ["Entry-level role", "A first job that needs limited professional experience."]
      ],
      example: "A student publishes two class projects, joins an internship and applies for a junior developer post.",
      mistake: "Do not wait for graduation to start a portfolio, because projects and practice are part of preparation."
    },
    {
      id: "m4-challenges",
      topic: "Topic 2: Career Opportunities in the Computing Industry",
      title: "Challenges in the Computing Profession",
      def: "Computing work brings constant change, complex problems, deadline pressure and ethical duties.",
      body: [
        "Professionals must keep up with rapidly changing technology and solve unfamiliar problems. They also meet deadlines while protecting sensitive data and keeping professional and ethical standards.",
        "The needed mindset is technical competence plus patience, adaptability, communication and a continuous willingness to learn.",
        "Burnout and shortcuts appear when a team treats learning time as optional."
      ],
      terms: [
        ["Continuous learning", "Keeping skills current as tools change."],
        ["Deadline pressure", "The stress of finishing work by a fixed date."],
        ["Professional ethics", "Standards of right conduct in work decisions."],
        ["Technical competence", "The skill to do the technical work correctly."]
      ],
      example: "A team adopts a new framework mid-project and must schedule learning time without missing the release date.",
      mistake: "Do not treat a degree as the end of learning, because the tools change during a career."
    },
    {
      id: "m4-impactdef",
      topic: "Topic 3: Impact of Computing in Society",
      title: "The Impact of Computing",
      def: "The impact of computing is the way digital systems influence people's behavior, relationships, opportunities and institutions.",
      body: [
        "Computing changes how people communicate, learn and work, and it creates both opportunities and problems. The effect appears at the level of one person, a community and a whole society.",
        "The relationship runs both ways. Society shapes technology through human needs, values, laws and problems, and technology shapes society by changing behavior and expectations.",
        "Flexible education needs, for example, led to online learning platforms, which then changed how teaching works."
      ],
      terms: [
        ["Institution", "An established organization such as a school or government office."],
        ["Two-way relationship", "A relationship where each side affects the other."],
        ["Digital literacy", "The ability to use digital tools safely and effectively."],
        ["Adoption", "The take-up of a technology by users."]
      ],
      example: "Online learning widened access to lessons, but students with weak internet were left behind.",
      mistake: "Do not say technology always improves life, because the outcome depends on design and governance."
    },
    {
      id: "m4-posimpact",
      topic: "Topic 3: Impact of Computing in Society",
      title: "Positive Impacts of Computing",
      def: "Computing improves communication, education, business, healthcare, government and science when it is used well.",
      body: [
        "Communication and connectivity bridge distances through messaging, video calls and fast information sharing. Education gains online resources and virtual classrooms. Business gains e-commerce, digital banking and remote work.",
        "Healthcare gains electronic medical records, telemedicine and computer-assisted procedures. Government gains online applications, digital documents and faster public alerts. Science and agriculture gain sensors, weather forecasting and environmental tracking.",
        "Each gain carries a condition. Online learning needs reliable access, telemedicine needs privacy, and digital government needs accurate information."
      ],
      terms: [
        ["Telemedicine", "Medical consultation at a distance using technology."],
        ["E-commerce", "Buying and selling goods or services online."],
        ["E-government", "Public services delivered through digital channels."],
        ["Electronic medical record", "A digital record of a patient's health history."]
      ],
      example: "A patient consults a specialist through a telemedicine platform without travelling to the city.",
      mistake: "Do not assume that access alone creates learning, because distraction and unreliable connections still limit it."
    },
    {
      id: "m4-negimpact",
      topic: "Topic 3: Impact of Computing in Society",
      title: "Negative Impacts of Computing",
      def: "Computing can harm privacy, safety, truth, employment and well-being when it is misused or poorly governed.",
      body: [
        "Privacy risks include data breaches, identity theft and tracking without consent. Cybercrime includes phishing, malware, ransomware and online harassment. Misinformation and disinformation spread quickly through social platforms.",
        "Automation changes employment: it speeds up repetitive work but can reduce or alter jobs and demand retraining. Heavy screen use can disrupt sleep and reduce face-to-face contact.",
        "Protection steps include strong unique passwords and multi-factor authentication, checking app permissions, verifying senders and links, and setting screen-time limits."
      ],
      terms: [
        ["Misinformation", "False information shared without intent to deceive."],
        ["Disinformation", "Deliberately misleading information."],
        ["Cyberbullying", "Harassment carried out through digital channels."],
        ["Automation", "Machines doing tasks with less human intervention."]
      ],
      example: "A viral post with many shares turns out to be false, because popularity is not proof of accuracy.",
      mistake: "Do not treat likes and shares as evidence of truth, because false claims can spread widely."
    },
    {
      id: "m4-divide",
      topic: "Topic 3: Impact of Computing in Society",
      title: "The Digital Divide",
      def: "The digital divide is the gap between people who have adequate access to digital technology and those who do not.",
      body: [
        "The gap has several causes: no reliable internet, the high cost of devices and connectivity, geographic barriers and limited digital literacy.",
        "Possible responses are affordable internet and public computer labs, digital literacy and training programs, and accessible website design for underserved communities.",
        "The gap affects fairness. A required online assignment can be unfair when some students have no stable connection at home.",
        "Access alone does not close the gap; people also need the skills and confidence to use the tools."
      ],
      terms: [
        ["Digital divide", "The access gap between connected and unconnected groups."],
        ["Digital literacy", "The skills needed to use digital tools well."],
        ["Accessibility", "Design that lets people with different needs use a system."],
        ["Connectivity", "Reliable access to a network."]
      ],
      example: "A class requires an online submission, but a student without home internet must travel to a computer lab.",
      mistake: "Do not assume all students have reliable internet and a device, because the divide is often invisible in a classroom."
    },
    {
      id: "m4-appreciation",
      topic: "Topic 4: Appreciation of Computing in Society",
      title: "Appreciation of Computing",
      def: "Appreciating computing means recognizing the value of digital technology in improving lives and solving problems, while using it responsibly and ethically.",
      body: [
        "Appreciation is more than liking gadgets. It includes valuing online learning access, the convenience of digital banking and the protection of personal data.",
        "It also means understanding that powerful technology must be used well. A system that works but harms users is not a success.",
        "Appreciation shows in choices: cite a source, respect privacy, test a system and report a weakness through the right channel."
      ],
      terms: [
        ["Appreciation", "Recognizing the value of something and treating it with care."],
        ["Responsible use", "Using technology in a safe, fair and honest way."],
        ["Digital banking", "Banking services delivered through digital channels."],
        ["Privacy", "Control over who can access personal information."]
      ],
      example: "A student values the online library, cites its sources and keeps account details private.",
      mistake: "Do not reduce appreciation to enjoying gadgets, because it also includes ethical and responsible use."
    },
    {
      id: "m4-profresponsibility",
      topic: "Topic 4: Appreciation of Computing in Society",
      title: "Responsibilities of Computing Professionals",
      def: "Computing professionals must deliver accurate, secure, safe and honest systems, and answer for the results.",
      body: [
        "Accuracy and reliability mean systems work correctly under all conditions. Security and privacy mean sensitive data is protected from unauthorized access. Quality and safety mean systems are tested and errors that could harm users are fixed.",
        "Honesty and transparency mean communicating limitations, risks and problems truthfully. Respect for users means considering their diverse needs, abilities and circumstances. Accountability means accepting responsibility for technical decisions and correcting mistakes promptly.",
        "A good solution must be useful, reliable, secure and appropriate for its users."
      ],
      terms: [
        ["Accountability", "Taking responsibility for decisions and their results."],
        ["Transparency", "Being open about how a system works and where it falls short."],
        ["Access control", "Rules that decide who may access which data."],
        ["Reliability", "Working correctly and consistently over time."]
      ],
      example: "A school IT staff member refuses to share a student's grades with an unauthorized person.",
      mistake: "Do not treat a working demo as a finished system, because testing, security and honesty about limits are part of the job."
    },
    {
      id: "m4-ethics",
      topic: "Topic 4: Appreciation of Computing in Society",
      title: "Computing Ethics and Core Principles",
      def: "Computing ethics is the set of moral principles that guide how people design, develop, use and manage digital technology.",
      body: [
        "The core principles are privacy and confidentiality, fairness, honesty and integrity, and accessibility and inclusion.",
        "Privacy means accessing personal information only when properly authorized, fairness means avoiding unfair discrimination, honesty means not falsifying results or stealing work, and inclusion means designing for people with different needs.",
        "Data protection applies these rules in practice: access only what is needed, use strong security and access controls, and report incidents through the proper channel.",
        "Ignoring ethics has real costs: exposed data, biased algorithms, harmful untested software, and penalties for plagiarism or piracy. Academic honesty also applies to code and AI tools, which must be acknowledged and understood.",
        "Something can be technically possible and still be unethical."
      ],
      terms: [
        ["Computing ethics", "Moral principles for designing and using technology."],
        ["Confidentiality", "Keeping authorized information private."],
        ["Intellectual property", "Legal rights over created work such as code or writing."],
        ["Plagiarism", "Presenting another person's work as your own."]
      ],
      example: "A developer reports a security weakness through the proper channel instead of exploiting it.",
      mistake: "Do not assume a technically possible action is ethical, because ethics judges the effect on people."
    }
  ],

  questions: {
    mc: [
      { c: "m4-trends", q: "What makes a technology an emerging technology in the handout?", o: ["It is new to the market this year", "It is still developing or expanding into new domains", "It costs more than current technology", "It has no practical use yet"], a: 1, r: "Emerging technologies are still developing or moving into new domains." },
      { c: "m4-trends", q: "A technology can be current in one field and emerging in another. This shows that trends depend on the ______.", o: ["brand of the product", "application domain", "age of the vendor", "number of users online"], a: 1, r: "The handout says adoption depends on the specific application domain." },
      { c: "m4-ai", q: "Which AI challenge means the system states a wrong fact as if it were true?", o: ["Algorithmic bias", "Hallucination", "Overreliance", "Automation"], a: 1, r: "A hallucination is an incorrect output presented as fact." },
      { c: "m4-ai", q: "Which of these is listed as an advantage of AI?", o: ["Guaranteed correct answers", "Workflow automation", "Zero privacy risk", "No need for human checks"], a: 1, r: "The handout lists workflow automation among AI advantages." },
      { c: "m4-cloud", q: "What is the main trade-off when a team stores all files only in the cloud?", o: ["The files become public", "The files cannot be edited", "Access needs a working internet connection", "The files lose their format"], a: 2, r: "Cloud work depends on internet access and the provider's service." },
      { c: "m4-cyber", q: "A fake email asks you to verify your school account through an unknown link. This is ______.", o: ["phishing", "encryption", "a backup plan", "multi-factor authentication"], a: 0, r: "A message that pushes you to an unfamiliar link to steal details is phishing." },
      { c: "m4-cyber", q: "Which practice adds a second, different proof of identity at login?", o: ["Encryption", "Secure backup", "Multi-factor authentication", "Data privacy"], a: 2, r: "MFA requires two or more different proofs of identity." },
      { c: "m4-bigdata", q: "What is the main purpose of big data analytics?", o: ["To store files in the cloud", "To find patterns that support decisions", "To replace all human workers", "To encrypt network traffic"], a: 1, r: "Analytics examines large datasets to find patterns and support decisions." },
      { c: "m4-iot", q: "What does an IoT device use to measure conditions such as soil moisture?", o: ["A sensor", "A router", "A firewall", "A compiler"], a: 0, r: "IoT objects use sensors to collect data about their environment." },
      { c: "m4-edge", q: "Why does an autonomous vehicle process data inside the vehicle?", o: ["To reduce equipment cost", "To get a faster response", "To store more data in the cloud", "To avoid using sensors"], a: 1, r: "Edge processing reduces delay so the car can react at once." },
      { c: "m4-xr", q: "Which technology adds digital information on top of the real world?", o: ["Virtual reality", "Augmented reality", "Edge computing", "Blockchain"], a: 1, r: "AR overlays digital content on the real scene." },
      { c: "m4-robotics", q: "Which is a listed challenge of robotics and intelligent automation?", o: ["Job displacement risks", "Too much face-to-face contact", "Lower consistency of output", "Inability to do hazardous tasks"], a: 0, r: "Automation can displace workers, alongside oversight and cost issues." },
      { c: "m4-quantum", q: "What is the basic unit of quantum information?", o: ["A byte", "A qubit", "A block", "A node"], a: 1, r: "Quantum computers use qubits instead of classical bits." },
      { c: "m4-twins", q: "What keeps a digital twin useful over time?", o: ["A one-time 3D model", "Live data from its physical counterpart", "A larger screen", "A separate database"], a: 1, r: "A digital twin must stay synchronized with live data from the real object." },
      { c: "m4-green", q: "Which practice belongs to green computing?", o: ["Replacing devices every year", "Repairing and reusing hardware", "Running servers at full load when idle", "Discarding old parts in general waste"], a: 1, r: "Repair, reuse and recycling extend device life and reduce e-waste." },
      { c: "m4-blockchain", q: "What is the main promise of a blockchain ledger?", o: ["It makes every database faster", "Its linked records are hard to change without detection", "It removes the need for any security", "It stores only images"], a: 1, r: "Linked, cryptographically protected blocks make the record tamper-resistant." },
      { c: "m4-5g", q: "Which problem is listed for 5G despite its speed?", o: ["Coverage gaps and the rural divide", "Very high latency", "Low device density", "Inability to support mobile broadband"], a: 0, r: "High infrastructure cost leaves coverage gaps, especially in rural areas." },
      { c: "m4-integration", q: "In the smart agriculture example, what happens right after the sensors measure soil moisture?", o: ["The system waters the crop", "Readings are transmitted and stored", "The crop model is deleted", "The device is recycled"], a: 1, r: "Readings go to cloud or 5G storage before analysis and control." },
      { c: "m4-industry", q: "Which statement about computing careers is correct?", o: ["All computing professionals work for tech companies", "Computing professionals also work in banks, schools and hospitals", "Only developers work in the computing industry", "The industry excludes government offices"], a: 1, r: "Computing staff work across many industries, not only tech firms." },
      { c: "m4-devroles", q: "Which role builds server-side logic, APIs and data processing?", o: ["Front-end developer", "Back-end developer", "UI designer", "QA tester"], a: 1, r: "Back-end work covers server logic, APIs and data processing." },
      { c: "m4-dataroles", q: "Which skills belong to a database administrator?", o: ["Wireframing and user research", "SQL, database management and security", "Game mechanics and physics", "Routing and switching"], a: 1, r: "A DBA manages databases and their security with SQL." },
      { c: "m4-infaroles", q: "Who investigates phishing attacks and secures employee accounts?", o: ["Network administrator", "Cybersecurity analyst", "Data scientist", "UI/UX designer"], a: 1, r: "The cybersecurity analyst handles attacks and account security." },
      { c: "m4-skills", q: "Which set contains only soft skills?", o: ["Python, SQL, networking", "Communication, teamwork, adaptability", "HTML, CSS, JavaScript", "Routing, switching, TCP/IP"], a: 1, r: "Soft skills cover how a person works with others and manages work." },
      { c: "m4-careerpath", q: "What comes right after learning foundational skills in the career pathway?", o: ["Explore interests", "Practice with exercises and projects", "Apply for a management post", "Retire from the field"], a: 1, r: "The sequence is explore, learn, practice, portfolio, experience." },
      { c: "m4-challenges", q: "Which mindset does the handout say computing professionals need?", o: ["A fixed set of skills", "Patience, adaptability and willingness to learn", "Avoiding communication", "Working alone only"], a: 1, r: "Technical competence plus patience, adaptability and communication." },
      { c: "m4-impactdef", q: "What does a two-way relationship between computing and society mean?", o: ["Only technology changes society", "Society shapes technology and technology shapes society", "Society cannot influence technology", "Technology has no social effect"], a: 1, r: "Human needs shape technology, and technology changes behavior in return." },
      { c: "m4-posimpact", q: "Which is a positive impact of computing in healthcare?", o: ["Telemedicine consultations", "More paper records", "Slower diagnosis", "Fewer medical studies"], a: 0, r: "Telemedicine lets patients consult remotely." },
      { c: "m4-negimpact", q: "What is disinformation?", o: ["False information shared by mistake", "Deliberately misleading information", "A verified news report", "A private message"], a: 1, r: "Disinformation is false content shared on purpose to mislead." },
      { c: "m4-divide", q: "Which factor contributes to the digital divide?", o: ["High cost of devices and connectivity", "Too many public computer labs", "Free digital training", "Accessible website design"], a: 0, r: "Cost, coverage and limited literacy widen the gap." },
      { c: "m4-appreciation", q: "What does appreciation of computing include beyond enjoying gadgets?", o: ["Buying newer devices", "Using technology responsibly and ethically", "Avoiding all digital tools", "Sharing accounts with friends"], a: 1, r: "Appreciation includes responsible and ethical use." },
      { c: "m4-profresponsibility", q: "A developer tells users about a known limitation of a system. Which duty is shown?", o: ["Accountability only", "Honesty and transparency", "Scalability", "Automation"], a: 1, r: "Honesty and transparency mean communicating limits and risks truthfully." },
      { c: "m4-ethics", q: "Which action is ethical under the handout's principles?", o: ["Copying a classmate's project", "Reporting a vulnerability through proper channels", "Releasing software with known severe flaws", "Accessing private files without permission"], a: 1, r: "Proper reporting protects users and follows professional duty." }
    ],
    id: [
      { c: "m4-trends", q: "Give the term for technologies that are already widely adopted and relied on in daily operations.", a: "current technologies", alt: ["current technology"] },
      { c: "m4-cloud", q: "Name the trend that delivers storage, servers, databases and software over the internet.", a: "cloud computing" },
      { c: "m4-cyber", q: "Name the malware that blocks access to data until a payment is made.", a: "ransomware" },
      { c: "m4-bigdata", q: "Give the term for examining very large datasets to find patterns and support decisions.", a: "big data analytics", alt: ["data analytics", "big data"] },
      { c: "m4-edge", q: "Name the delay between an action and the system's response.", a: "latency" },
      { c: "m4-xr", q: "Which umbrella term covers both augmented reality and virtual reality?", a: "extended reality", alt: ["xr"] },
      { c: "m4-quantum", q: "What is the basic unit of quantum information called?", a: "qubit" },
      { c: "m4-twins", q: "Name the live digital model of a real object or process.", a: "digital twin" },
      { c: "m4-green", q: "Give the term for discarded electronic equipment and parts.", a: "e-waste", alt: ["electronic waste", "ewaste"] },
      { c: "m4-blockchain", q: "What is the shared record of transactions copied across many participants called?", a: "distributed ledger" },
      { c: "m4-integration", q: "Which farming approach uses sensors and data to guide watering and crop care?", a: "smart agriculture", alt: ["precision agriculture"] },
      { c: "m4-devroles", q: "Which developer role builds the part of a system that users see and interact with?", a: "front-end developer", alt: ["front end developer", "frontend developer", "front-end"] },
      { c: "m4-dataroles", q: "Which role manages databases and their security using SQL?", a: "database administrator", alt: ["dba"] },
      { c: "m4-infaroles", q: "Which role builds, configures and maintains computer networks?", a: "network administrator", alt: ["network engineer", "network admin"] },
      { c: "m4-impactdef", q: "Give the term for the gap between people with adequate digital access and those without.", a: "digital divide" }
    ],
    match: [
      {
        t: "Module 4: Match each computing trend to its main purpose",
        pairs: [
          ["Cloud computing", "Provide computing resources over the internet"],
          ["Edge computing", "Process data near where it is created"],
          ["Blockchain", "Keep a tamper-resistant shared ledger"],
          ["Digital twin", "Model a real object with live data"],
          ["Green computing", "Reduce energy use and e-waste"],
          ["5G", "Provide fast mobile links with low delay"],
          ["Quantum computing", "Process information with qubits"]
        ]
      },
      {
        t: "Module 4: Match each role to its main work",
        pairs: [
          ["UI/UX designer", "Wireframes, prototypes and user research"],
          ["Data scientist", "Predictive models from data"],
          ["Cybersecurity analyst", "Investigates phishing and secures accounts"],
          ["IT project manager", "Coordinates schedules, teams and budgets"],
          ["QA tester", "Checks software requirements and defects"],
          ["DevOps engineer", "Improves software delivery and reliability"],
          ["Computer programmer", "Writes program logic such as a grade calculator"]
        ]
      }
    ],
    bank: [
      {
        t: "Module 4: Word bank — complete each statement",
        words: ["hallucination", "scalability", "phishing", "sensor", "latency", "e-waste", "qubit", "digital twin", "portfolio", "digital divide", "ransomware", "telemedicine"],
        items: [
          { s: "An AI output that is wrong but stated as fact is a ______.", a: "hallucination" },
          { s: "The ability to add or remove cloud capacity as demand changes is ______.", a: "scalability" },
          { s: "A fake message that pushes a user to an unknown login link is ______.", a: "phishing" },
          { s: "An IoT device measures soil moisture with a ______.", a: "sensor" },
          { s: "The delay before data starts to arrive on a network is ______.", a: "latency" },
          { s: "Discarded electronic equipment and parts are called ______.", a: "e-waste" },
          { s: "A ______ is the basic unit of quantum information.", a: "qubit" },
          { s: "A ______ is a digital model kept current with live data from a real object.", a: "digital twin" },
          { s: "A collection of work that shows your skills is called a ______.", a: "portfolio" },
          { s: "The gap between people with adequate digital access and those without is the ______.", a: "digital divide" },
          { s: "Malware that blocks data until payment is ______.", a: "ransomware" },
          { s: "Medical consultation at a distance is called ______.", a: "telemedicine" }
        ]
      }
    ]
  }
};
