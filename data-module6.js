/* Module 6 — Research in IT
   All content comes from the Module 6 Topic 1-6 PDF handouts. */
window.MODULE_DATA = window.MODULE_DATA || {};
window.MODULE_DATA[6] = {
  n: 6,
  title: "Research in IT",
  blurb: "Research basics, research problems, literature review, ideation, development priorities and the concept note.",
  concepts: [
    {
      id: "m6-research",
      topic: "Topic 1: Introduction to Research in IT",
      title: "Research and IT Research",
      def: "Research is a systematic process of collecting, analyzing and interpreting information to answer questions.",
      body: [
        "The process is organized, uses relevant evidence, reaches objective conclusions and addresses a specific gap in knowledge.",
        "Research in IT is the systematic investigation of technologies, systems and digital tools to understand problems and evaluate solutions. It covers software and applications, cybersecurity, networks and AI, and human impact.",
        "The word systematic matters. A quick search or a single opinion is not research, because the method and the evidence must support the conclusion."
      ],
      terms: [
        ["Research", "A systematic process of gathering and analyzing information to answer a question."],
        ["Evidence", "Information that supports a claim."],
        ["Knowledge gap", "Something not yet answered or explained."],
        ["Objective", "Based on facts rather than personal feeling."]
      ],
      example: "A study measures whether a new enrollment system reduces processing time for students.",
      mistake: "Do not call a personal opinion research, because research needs a method and evidence."
    },
    {
      id: "m6-importance",
      topic: "Topic 1: Introduction to Research in IT",
      title: "Why Research Matters and What Makes It Good",
      def: "IT research supports problem-solving, innovation, evidence-based decisions and better digital services.",
      body: [
        "Research identifies the causes of computing problems, tests new technological methods, validates solutions with data and helps deliver better services.",
        "Good IT research has seven characteristics: clear purpose, systematic process, evidence-based sources, logical reasoning, ethical conduct, relevance to a real problem and reproducibility.",
        "Reproducibility means the method is described well enough for another person to repeat the study.",
        "Ethics is part of quality, not a separate topic, because research uses people's data and time."
      ],
      terms: [
        ["Reproducibility", "Enough methodological detail for another person to repeat the study."],
        ["Relevance", "The study addresses a meaningful problem."],
        ["Evidence-based", "Conclusions rest on relevant data."],
        ["Logical", "Reasoning follows in a valid way."]
      ],
      example: "A report explains its sampling, tools and analysis so another class can repeat the survey.",
      mistake: "Do not call a study good only because the topic is interesting, because method and evidence decide quality."
    },
    {
      id: "m6-vsproject",
      topic: "Topic 1: Introduction to Research in IT",
      title: "Research Versus Project Development",
      def: "IT research seeks answers or new knowledge, while project development builds a technology solution.",
      body: [
        "Research investigates claims with evidence and evaluates whether a solution works. Project development focuses on software requirements, implementation and testing.",
        "A project can answer a research question when it is evaluated properly. Building an app alone is development; measuring its effect on users is research.",
        "The handout presents the two as a comparison, not as enemies. Many IT studies combine a built artifact with an evaluation."
      ],
      terms: [
        ["Research", "Work that seeks answers or new knowledge."],
        ["Project development", "Work that builds a technology solution."],
        ["Evaluation", "Judging how well a solution works."],
        ["Requirement", "A needed function or quality of a system."]
      ],
      example: "A team builds an attendance app, then compares its recording time with the manual method.",
      mistake: "Do not present a finished system as research without evaluation, because building is not the same as answering a question."
    },
    {
      id: "m6-types",
      topic: "Topic 1: Introduction to Research in IT",
      title: "Types of IT Research and Common Areas",
      def: "IT research types differ by purpose: basic, applied, experimental, descriptive, evaluative and design and development.",
      body: [
        "Basic research expands fundamental computing knowledge, applied research investigates practical solutions, and experimental research tests effects under controlled conditions.",
        "Descriptive research describes existing systems or behaviors, evaluative research assesses performance and usability, and design and development research builds and evaluates digital artifacts.",
        "Common areas are software engineering, cybersecurity, AI and data, cloud computing, human-computer interaction and information systems.",
        "The type follows the question. A usability question calls for an evaluative design, while a theory question calls for basic research."
      ],
      terms: [
        ["Basic research", "Research that expands fundamental knowledge."],
        ["Applied research", "Research aimed at a practical solution."],
        ["Experimental research", "Research that tests effects under controlled conditions."],
        ["Design and development research", "Research that builds and evaluates a digital artifact."]
      ],
      example: "A study that measures task completion time in a new interface is evaluative research.",
      mistake: "Do not pick a research type by habit, because the question should decide the design."
    },
    {
      id: "m6-process",
      topic: "Topic 1: Introduction to Research in IT",
      title: "The Research Process and Evidence Types",
      def: "The research process moves from a problem to shared results through eight steps that may be revisited.",
      body: [
        "The steps are: identify the problem, review the literature, formulate objectives, select methods, collect data, analyze findings, draw conclusions and communicate results.",
        "The process is iterative. New evidence can send a researcher back to an earlier step.",
        "Evidence can be quantitative (numerical measurements and statistics), qualitative (descriptions of experiences and behaviors) or mixed methods (a combined approach for a fuller understanding)."
      ],
      terms: [
        ["Quantitative data", "Numerical measurements and statistics."],
        ["Qualitative data", "Descriptions of experiences and behaviors."],
        ["Mixed methods", "A combined quantitative and qualitative approach."],
        ["Iterative", "Repeating and revisiting steps as work develops."]
      ],
      example: "A survey gives numbers, interviews give reasons, and together they form a mixed methods study.",
      mistake: "Do not treat the steps as a one-way line, because analysis often changes the question or the method."
    },
    {
      id: "m6-ethics",
      topic: "Topic 1: Introduction to Research in IT",
      title: "Ethics in IT Research",
      def: "Research ethics protects participants, their data and the honesty of the work.",
      body: [
        "Informed consent means participants agree voluntarily and understand the study. Privacy protects personal and identifiable data. Data security means storing and handling data responsibly.",
        "Fairness means considering biases and societal effects. Academic integrity means citing sources and avoiding plagiarism. Responsible AI means ensuring accuracy and transparency.",
        "Ethics applies at every step, from the first interview to the final report."
      ],
      terms: [
        ["Informed consent", "Voluntary agreement after understanding the study."],
        ["Privacy", "Protection of personal and identifiable data."],
        ["Academic integrity", "Honest scholarship with proper citation."],
        ["Responsible AI", "Using AI accurately and transparently."]
      ],
      example: "A researcher explains the purpose of a survey and lets students decline without penalty.",
      mistake: "Do not collect names and personal details that the study does not need, because privacy starts with data minimization."
    },
    {
      id: "m6-problem",
      topic: "Topic 2: Identifying Research Problems",
      title: "The Research Problem, Its Value and Sources",
      def: "A research problem is a specific issue or knowledge gap that requires systematic investigation.",
      body: [
        "The handout gives observed examples: frequent access interruptions on learning platforms, inaccurate inventory records in a business, and confusing enrollment navigation on school websites.",
        "Identifying a problem gives direction, limits scope, determines data needs and proves community value.",
        "Sources of IT problems include personal observations, user experiences, existing systems and their limits, previous studies, technological developments and community needs.",
        "A problem must be observed or documented, not assumed."
      ],
      terms: [
        ["Research problem", "A specific issue that needs systematic investigation."],
        ["Scope", "The boundaries of a study."],
        ["Direction", "The path an investigation follows."],
        ["Community need", "A difficulty experienced by a local group."]
      ],
      example: "Students report that the enrollment site loses their input during peak hours.",
      mistake: "Do not assume a failure without evidence, because an uninvestigated claim is not a problem statement."
    },
    {
      id: "m6-topicvsproblem",
      topic: "Topic 2: Identifying Research Problems",
      title: "Topic Versus Problem and Narrowing the Focus",
      def: "A topic is a broad area, while a problem is the specific difficulty inside it that the study will address.",
      body: [
        "The handout contrasts broad areas with observed problems: cybersecurity versus unrecognized phishing messages, mobile apps versus app navigation difficulties, networking versus peak-hour performance drops.",
        "Narrowing happens in four steps: general area, specific topic, observed problem, research focus. For example: computer networking, campus Wi-Fi, slow peak connections, then measuring performance differences.",
        "A narrow focus makes the study feasible and the question answerable."
      ],
      terms: [
        ["Topic", "A broad area of interest."],
        ["Problem", "A specific difficulty within a topic."],
        ["Research focus", "The precise point the study will examine."],
        ["Narrowing", "Reducing a broad area to a specific question."]
      ],
      example: "\"Artificial intelligence\" is a topic; \"unrecognized phishing messages among staff\" is a problem.",
      mistake: "Do not stop at a broad topic, because a topic does not yet say what is wrong or what will be measured."
    },
    {
      id: "m6-goodproblem",
      topic: "Topic 2: Identifying Research Problems",
      title: "A Good Problem and Feasibility",
      def: "A good research problem has one clear focus, a real need, verifiable evidence and a feasible plan.",
      body: [
        "It is easily understood, targets one issue and addresses a meaningful need. It requires verifiable evidence, matches available resources and respects user privacy.",
        "Feasibility has four checks: time, budget, access and literature. The study must fit the semester, use affordable tools, reach the intended users and have reliable background sources.",
        "A problem that fails one check will usually fail later, when data cannot be collected."
      ],
      terms: [
        ["Feasibility", "Whether a study can be completed with the available time, money and access."],
        ["Verifiable evidence", "Proof that can be checked."],
        ["Access", "The ability to reach the intended users or system."],
        ["Resources", "Time, money, tools and people available for the study."]
      ],
      example: "A campus Wi-Fi study is feasible because the researcher can measure connections on campus within one term.",
      mistake: "Do not choose a problem that needs data you cannot obtain, because access is a feasibility limit."
    },
    {
      id: "m6-gap",
      topic: "Topic 2: Identifying Research Problems",
      title: "Identifying a Research Gap",
      def: "A research gap is an area that existing studies have not adequately addressed.",
      body: [
        "There are five kinds. A knowledge gap leaves a core question unanswered. A context gap means the issue was not studied in a specific setting. A method gap means different or better methods are needed.",
        "An evaluation gap means system testing is incomplete. A population gap means a specific group of users has received limited attention.",
        "A gap justifies a new study, because it shows what the evidence still lacks."
      ],
      terms: [
        ["Knowledge gap", "A core question that remains unanswered."],
        ["Context gap", "An issue not studied in a particular setting."],
        ["Method gap", "A need for different or better research methods."],
        ["Population gap", "Limited attention to a specific group of users."]
      ],
      example: "Many studies test a mobile attendance app with college students, but none test senior high students.",
      mistake: "Do not claim a gap without checking the literature, because an unchecked claim may already be answered."
    },
    {
      id: "m6-statement",
      topic: "Topic 2: Identifying Research Problems",
      title: "From Problem to Question and Problem Statement",
      def: "A problem statement turns an observed difficulty into a documented need for investigation.",
      body: [
        "The handout shows the move: an observed problem (difficult enrollment navigation) becomes a stated problem (usability requires formal evaluation) and then a question (how do students evaluate usability?).",
        "A written problem statement has four parts: context, problem, impact and research need. Context names the specific situation and location, the problem states the core difficulty, impact names the negative effect, and the research need states the required focus.",
        "Common mistakes are too broad a topic, assuming a failure without evidence, jumping to a software solution, developing an app with no clear problem, an infeasible scope and ignoring previous research."
      ],
      terms: [
        ["Problem statement", "A short written statement of context, problem, impact and research need."],
        ["Research question", "A specific question the study will answer."],
        ["Impact", "The negative effect of the problem."],
        ["Research need", "The investigation the problem requires."]
      ],
      example: "At a campus registrar, manual enrollment slows processing; this study measures the usability of the online form.",
      mistake: "Do not start with the proposed software, because the problem must come before the solution."
    },
    {
      id: "m6-litreview",
      topic: "Topic 3: Literature Review and Related Work",
      title: "Literature Review and Related Work",
      def: "A literature review is a structured examination of existing information, research and publications on a topic.",
      body: [
        "The review shows what is already established, which methods were used and which questions remain unanswered. If you study campus Wi-Fi, you review work on wireless networks, speed, connectivity and network performance.",
        "Related work is the set of previous studies, systems and technologies directly connected to your research. For an attendance system, that could be QR-code, RFID and biometric systems.",
        "The review is important because it builds background, avoids repetition, reveals limitations and justifies why the new study is needed."
      ],
      terms: [
        ["Literature review", "A structured examination of existing research on a topic."],
        ["Related work", "Previous studies and systems directly connected to your study."],
        ["Synthesis", "Combining findings from several studies into a larger conclusion."],
        ["Justification", "The reason the new study is needed."]
      ],
      example: "A review of attendance systems compares QR, RFID and biometric approaches before choosing one.",
      mistake: "Do not list studies one by one without linking them, because a review must explain what they mean together."
    },
    {
      id: "m6-sources",
      topic: "Topic 3: Literature Review and Related Work",
      title: "Sources of Related Literature",
      def: "Reliable sources include peer-reviewed publications, academic books and institutional reports.",
      body: [
        "Academic publications include peer-reviewed journal articles, conference papers and proceedings, and academic books or textbooks.",
        "Institutional reports include university research repositories, government and institutional reports, and theses, dissertations and technical documents.",
        "Choose sources by credibility, relevance and quality, not because they appear first in a search."
      ],
      terms: [
        ["Peer review", "Checking by experts before publication."],
        ["Repository", "An online collection of research outputs."],
        ["Thesis", "A long research paper for a degree."],
        ["Credibility", "How trustworthy a source is."]
      ],
      example: "A government report on internet coverage supports a study of rural connectivity.",
      mistake: "Do not trust the first search result, because ranking is not a measure of quality."
    },
    {
      id: "m6-evaluate",
      topic: "Topic 3: Literature Review and Related Work",
      title: "Finding and Evaluating Sources",
      def: "Academic databases and five checks help a researcher find and judge sources.",
      body: [
        "Useful tools are Google Scholar for scholarly literature across disciplines, IEEE Xplore for computing, electronics and networking, the ACM Digital Library for computer science, ScienceDirect for multiple fields, and university libraries for repositories and catalog access.",
        "Some full text needs an institutional login.",
        "Evaluate every source on authority (who wrote or published it), relevance (does it fit the problem), currency (is it recent enough), accuracy (are claims supported by evidence) and purpose (does it inform, persuade or advertise)."
      ],
      terms: [
        ["Authority", "The credibility of the author or publisher."],
        ["Currency", "How recent the source is."],
        ["Accuracy", "Whether claims are supported by evidence."],
        ["Purpose", "The reason the source was written."]
      ],
      example: "A vendor blog is checked with caution because its purpose is to advertise.",
      mistake: "Do not accept a source only because it is recent, because a recent weak source is still weak."
    },
    {
      id: "m6-search",
      topic: "Topic 3: Literature Review and Related Work",
      title: "Search Keywords and Operators",
      def: "Effective searching uses terms from the research question with AND, OR and quotation marks.",
      body: [
        "For the topic \"usability of an online enrollment system\", useful keywords are online enrollment system, website usability, student user experience and enrollment application evaluation.",
        "AND narrows results by requiring both terms. OR broadens results by including either term. Quotation marks search for an exact phrase.",
        "Good keywords save time and surface sources that a single general term would miss."
      ],
      terms: [
        ["Keyword", "A word or phrase used to search."],
        ["AND operator", "Narrows results by requiring both terms."],
        ["OR operator", "Broadens results by accepting either term."],
        ["Exact phrase", "A search for the words in a fixed order."]
      ],
      example: "\"enrollment system\" AND usability returns fewer, more focused results than enrollment alone.",
      mistake: "Do not search with a whole sentence, because short key terms work better in databases."
    },
    {
      id: "m6-synthesis",
      topic: "Topic 3: Literature Review and Related Work",
      title: "Summarizing, Synthesizing and the Literature Matrix",
      def: "Summarizing explains one study, while synthesizing connects and compares findings across studies.",
      body: [
        "A summary states the main points of an individual study. A synthesis groups findings, identifies common themes and points out disagreements or missing evidence.",
        "For example, one study found that students had trouble navigating an enrollment site. A synthesis reports that studies A, B and C all found navigation problems in online services, which suggests usability is critical.",
        "A literature matrix helps track sources. It records author and year, research title, research objective, method, main findings, and limitations or relevance. Record full citation details while reading."
      ],
      terms: [
        ["Summary", "The main points of one study."],
        ["Synthesis", "A combined view across several studies."],
        ["Literature matrix", "A table that compares sources and their findings."],
        ["Theme", "A pattern that appears across studies."]
      ],
      example: "Three studies with different samples all report slow enrollment, so the review names processing time as a theme.",
      mistake: "Do not write a review as a list of summaries, because the reader needs the relationship between studies."
    },
    {
      id: "m6-citation",
      topic: "Topic 3: Literature Review and Related Work",
      title: "Citation, Referencing and Plagiarism",
      def: "A citation acknowledges a source in your writing, and a reference gives the details needed to find it.",
      body: [
        "In APA style, an in-text citation looks like (Santos, 2024), and a narrative citation reads \"Santos (2024) explained that...\". A reference entry includes author, year, title, publication information and a DOI or URL.",
        "Plagiarism is presenting another person's words, ideas or work as your own. Avoid it by citing borrowed information, paraphrasing in your own words, using quotation marks for exact wording and listing complete references.",
        "Paraphrasing still requires a citation, because the original idea belongs to its source. Never invent authors, findings or citations."
      ],
      terms: [
        ["Citation", "A note in the text that names the source of information."],
        ["Reference", "Full details of a source so readers can locate it."],
        ["APA style", "A common citation format using author and year."],
        ["Plagiarism", "Presenting another's words or ideas as your own."]
      ],
      example: "(Santos, 2024) points the reader to the full entry in the reference list.",
      mistake: "Do not assume that rewording removes the need to cite, because the idea still belongs to its source."
    },
    {
      id: "m6-ideation",
      topic: "Topic 4: Research Ideation Techniques",
      title: "Research Ideation",
      def: "Research ideation is the process of generating, exploring and developing possible ideas for IT projects.",
      body: [
        "It moves from observation to idea. A teacher notices that students forget class schedules, so the idea is an automated schedule management application.",
        "Ideation matters because it finds meaningful topics, identifies solvable problems, explores emerging technologies and avoids overly broad scopes.",
        "Sources of ideas include personal everyday experiences, school and community needs, limitations in existing technology, recommendations from previous studies and current technology trends."
      ],
      terms: [
        ["Ideation", "Generating and developing possible ideas."],
        ["Observation", "Noticing a real situation or difficulty."],
        ["Scope", "How much a project will cover."],
        ["Trend", "A technology or practice gaining attention."]
      ],
      example: "A student notices long queues at the canteen and proposes a pre-order app.",
      mistake: "Do not start from a technology you like, because the idea should answer an observed need."
    },
    {
      id: "m6-techniques",
      topic: "Topic 4: Research Ideation Techniques",
      title: "Seven Ideation Techniques",
      def: "The handout lists seven techniques: brainstorming, mind mapping, problem identification, SCAMPER, observation, reviewing previous research and trend analysis.",
      body: [
        "Brainstorming generates rapid ideas with no initial criticism, then groups similar concepts; outputs could be digital attendance monitoring or an online enrollment system.",
        "Mind mapping organizes ideas around one central topic with branches such as records, attendance and grades. Problem identification moves from observation to analysis to formulation, for example campus Wi-Fi drops during peak hours become an assessment of campus Wi-Fi performance.",
        "SCAMPER prompts Substitute, Combine, Adapt, Modify, Put to another use, Eliminate and Reverse. Observation examines real situations, such as difficult platform access or manual attendance. Reviewing previous research turns an existing study into a new angle. Trend analysis scans areas such as AI, cybersecurity, IoT and cloud computing."
      ],
      terms: [
        ["Brainstorming", "Rapid idea generation without early criticism."],
        ["Mind map", "A visual diagram of ideas around a central topic."],
        ["SCAMPER", "A checklist of seven prompts for changing an idea."],
        ["Trend analysis", "Studying current technology directions for opportunities."]
      ],
      example: "A mind map with \"information system\" at the center branches into records, attendance and grades.",
      mistake: "Do not reject ideas during brainstorming, because early criticism stops the flow of options."
    },
    {
      id: "m6-evaluateidea",
      topic: "Topic 4: Research Ideation Techniques",
      title: "Evaluating Ideas and Turning Them into Topics",
      def: "A research idea is judged on relevance, feasibility, originality, information, value and ethics.",
      body: [
        "The idea must address a real problem, be completable with current resources, offer a new perspective, have sufficient reliable sources, provide useful findings and protect participant privacy.",
        "To refine it, move from general idea to identified problem to possible idea to refined topic. Student attendance becomes manual recording is slow, then QR code monitoring, then evaluation of a QR-based attendance system.",
        "Common mistakes are choosing overly broad topics, lacking a real-world problem, copying without contribution, proposing expensive solutions, following trends blindly and ignoring resource availability."
      ],
      terms: [
        ["Relevance", "The idea addresses a real problem."],
        ["Originality", "The idea offers a new perspective."],
        ["Feasibility", "The idea can be completed with current resources."],
        ["Refined topic", "A specific, workable version of an idea."]
      ],
      example: "\"Student attendance\" becomes \"Evaluation of a QR-Based Attendance System\".",
      mistake: "Do not copy an existing project without adding a question, because copying adds no contribution."
    },
    {
      id: "m6-priorities",
      topic: "Topic 5: Aligning IT Research with Priorities",
      title: "Local and National Development Priorities",
      def: "Development priorities are the needs and goals that a community or country must improve.",
      body: [
        "Local priorities include school needs such as faster enrollment, better student records, reliable campus internet and secure student information. Community needs include accessible services, faster disaster alerts, better waste monitoring and improved communication.",
        "National priorities named in the handout are quality education, accessible healthcare, economic growth, digital transformation, disaster resilience and environmental protection.",
        "The Philippine Development Plan 2023-2028 aims for economic transformation, job creation and poverty reduction, with focus on education, digitalization, agriculture and good governance.",
        "The UN Sustainable Development Goals connect global aims to local projects, such as SDG 4 quality education, SDG 3 good health, SDG 9 innovation and SDG 11 sustainable cities."
      ],
      terms: [
        ["Development priority", "A need or goal that a community or country must improve."],
        ["Philippine Development Plan", "The national plan for 2023-2028 covering economic and social goals."],
        ["Digital transformation", "Using digital technology to improve how institutions operate."],
        ["SDG", "A United Nations Sustainable Development Goal."]
      ],
      example: "A barangay with delayed flood warnings matches a disaster resilience priority.",
      mistake: "Do not treat priorities as slogans, because they point to measurable local problems."
    },
    {
      id: "m6-alignment",
      topic: "Topic 5: Aligning IT Research with Priorities",
      title: "Aligning Research with Development Needs",
      def: "Aligned IT research connects a real local problem to a priority and proposes a feasible digital solution.",
      body: [
        "IT supports development by solving actual problems, improving existing systems and creating social impact for schools, businesses and government. Education can use online learning platforms, healthcare patient records, agriculture crop and weather monitoring, and governance online document processing.",
        "The handout matches needs to topics: manual attendance to a QR-based system, slow enrollment to an online enrollment system, poor emergency communication to a community alert app, and disorganized records to digital records management.",
        "Alignment is judged on relevance, target users, feasibility, impact and sustainability. Common challenges are limited internet, few devices, limited technical knowledge, budget limits, privacy concerns and resistance to technology.",
        "From a priority, the researcher observes the problem, determines users, proposes a solution, checks feasibility and formulates a specific topic."
      ],
      terms: [
        ["Alignment", "A clear link between a research topic and a real priority."],
        ["Target users", "The people a system is built for."],
        ["Sustainability", "Whether a solution can keep working over time."],
        ["Feasibility", "Whether the project can be done with available resources."]
      ],
      example: "A school with slow enrollment builds an online enrollment system, then measures processing time.",
      mistake: "Do not propose an expensive system for a community without devices or internet, because it will not last."
    },
    {
      id: "m6-conceptnote",
      topic: "Topic 6: Drafting a Research Concept Note",
      title: "The Research Concept Note",
      def: "A research concept note is a brief document that introduces a proposed study before a full proposal.",
      body: [
        "It gives a quick overview of the problem, the goal, the method and the impact. It is short and concise, presents the main idea and is used for initial evaluation.",
        "A full proposal is detailed and comprehensive, explains the research in depth and is used for formal approval.",
        "The concept note gives direction, pinpoints the problem and objectives, checks feasibility and lets instructors evaluate the idea early.",
        "A clear note saves time, because a weak idea is caught before a long proposal is written."
      ],
      terms: [
        ["Concept note", "A brief document introducing a proposed study."],
        ["Proposal", "A detailed document used for formal approval."],
        ["Feasibility", "Whether the project is possible."],
        ["Initial evaluation", "An early review of an idea."]
      ],
      example: "A student submits a two-page concept note before writing the full research proposal.",
      mistake: "Do not fill a concept note with detail that belongs in the full proposal, because brevity is its purpose."
    },
    {
      id: "m6-parts",
      topic: "Topic 6: Drafting a Research Concept Note",
      title: "The Nine Parts of a Concept Note",
      def: "A standard concept note has nine parts: title, background, problem statement, objectives, significance, scope and limits, methodology, expected output and references.",
      body: [
        "The title is clear, specific and related to the problem. The background explains the situation that led to the research, and the problem statement names the issue to solve. The objectives split into a general objective and smaller specific objectives.",
        "Significance names who benefits, such as students, teachers, administrators and future researchers. Scope lists what is included, and limitations list what is excluded.",
        "The methodology can follow five steps: gather user needs, design the interface and data, develop the system, test for errors, and evaluate with user feedback. References use verifiable sources such as journal articles, books, reliable websites and related studies, in APA style.",
        "The handout's sample title is \"Development of a QR-Based Student Attendance Monitoring System\", and the expected output is a functional attendance web application."
      ],
      subs: [
        { h: "1. Title of the Study", p: "Clear, specific and related to the identified problem." },
        { h: "2. Background of the Study", p: "The current situation, the existing problem and the proposed solution." },
        { h: "3. Statement of the Problem", p: "The specific issues the study aims to solve." },
        { h: "4. Objectives of the Study", p: "A general objective and the smaller specific objectives that support it." },
        { h: "5. Significance of the Study", p: "Who benefits and why the study matters." },
        { h: "6. Scope and Limitations", p: "What the study includes and what it leaves out." },
        { h: "7. Proposed Methodology", p: "Gather needs, design, develop, test and evaluate." },
        { h: "8. Expected Output", p: "The web app, mobile app, database system or research report produced." },
        { h: "9. References", p: "Verifiable sources in APA style." }
      ],
      terms: [
        ["General objective", "The overall goal of the research."],
        ["Specific objectives", "Smaller tasks that support the main goal."],
        ["Significance of the study", "Who benefits and why it matters."],
        ["Scope and limitations", "What the study includes and what it leaves out."]
      ],
      example: "The sample note sets scope as QR recording and report generation, and excludes facial recognition.",
      mistake: "Do not leave the scope vague, because a study that includes everything cannot be finished."
    }
  ],

  questions: {
    mc: [
      { c: "m6-research", q: "What makes information gathering count as research?", o: ["It uses a systematic process and evidence", "It is done quickly", "It uses a computer", "It is shared on social media"], a: 0, r: "Research is systematic, evidence-based and targets a knowledge gap." },
      { c: "m6-importance", q: "Which characteristic means another person can repeat the study from the write-up?", o: ["Relevance", "Reproducibility", "Ethics", "Clarity"], a: 1, r: "Reproducibility needs enough methodological detail." },
      { c: "m6-importance", q: "Why is research important in IT?", o: ["It identifies causes and validates solutions with data", "It replaces all testing", "It removes the need for users", "It guarantees profit"], a: 0, r: "Research supports problem-solving, innovation and evidence." },
      { c: "m6-vsproject", q: "What is the main difference between research and project development?", o: ["Research seeks answers; development builds a solution", "Research needs no method; development does", "Development never tests anything", "Research never builds anything"], a: 0, r: "Research investigates with evidence; development builds a technology solution." },
      { c: "m6-types", q: "Which research type builds and evaluates a digital artifact?", o: ["Descriptive", "Design and development", "Basic", "Experimental"], a: 1, r: "Design and development research builds and evaluates digital artifacts." },
      { c: "m6-types", q: "A study measuring how well a new system performs and how usable it is belongs to which type?", o: ["Evaluative research", "Basic research", "Descriptive research", "Historical research"], a: 0, r: "Evaluative research assesses performance and usability." },
      { c: "m6-process", q: "Which step comes right after reviewing the literature?", o: ["Collect data", "Formulate objectives", "Communicate results", "Draw conclusions"], a: 1, r: "The order is problem, literature, objectives, methods, data, analysis, conclusions, communication." },
      { c: "m6-process", q: "Descriptions of experiences and behaviors are which type of evidence?", o: ["Quantitative", "Qualitative", "Statistical", "Numerical"], a: 1, r: "Qualitative data describes experiences and behaviors." },
      { c: "m6-ethics", q: "What does informed consent require?", o: ["A payment to participants", "Voluntary agreement after understanding the study", "A signature from the instructor only", "Hiding the study purpose"], a: 1, r: "Participants agree voluntarily and understand the study." },
      { c: "m6-problem", q: "Which is an observed IT problem from the handout?", o: ["Confusing enrollment navigation", "A new laptop model", "A software license price", "A programming contest"], a: 0, r: "The handout lists confusing enrollment navigation as an observed example." },
      { c: "m6-problem", q: "What does identifying a problem give a study?", o: ["Direction and scope", "A guaranteed result", "A finished system", "A reference list"], a: 0, r: "A problem gives direction, scope, data needs and relevance." },
      { c: "m6-topicvsproblem", q: "Which sequence narrows a study correctly?", o: ["General area, specific topic, observed problem, research focus", "Research focus, topic, area, problem", "Problem, topic, area, focus", "Topic, focus, area, problem"], a: 0, r: "The handout narrows from area to topic to problem to focus." },
      { c: "m6-goodproblem", q: "Which is a feasibility check for a research problem?", o: ["Time, budget, access and literature", "Font, color, layout and logo", "Author, title, year and DOI", "Likes, shares, comments and views"], a: 0, r: "Feasibility checks time, budget, access and available literature." },
      { c: "m6-gap", q: "A study tests an app only with one group and ignores another. Which gap does this suggest?", o: ["Population gap", "Knowledge gap", "Context gap", "Method gap"], a: 0, r: "A population gap means a specific user group got limited attention." },
      { c: "m6-statement", q: "Which four parts belong in a problem statement?", o: ["Context, problem, impact, research need", "Title, author, date, school", "Aim, method, budget, output", "Scope, limit, reference, appendix"], a: 0, r: "A problem statement covers context, problem, impact and research need." },
      { c: "m6-statement", q: "Which is a common mistake in identifying a problem?", o: ["Proposing software before proving the problem", "Reading previous studies", "Limiting the scope", "Writing the context"], a: 0, r: "Confusing the solution with the problem is a listed mistake." },
      { c: "m6-litreview", q: "What is related work?", o: ["Previous studies and systems connected to your research", "A list of your own opinions", "The budget of a project", "A software license"], a: 0, r: "Related work covers previous studies and systems linked to the study." },
      { c: "m6-litreview", q: "Why does a literature review matter?", o: ["It avoids repetition and justifies the new study", "It replaces data collection", "It guarantees publication", "It removes the need for citation"], a: 0, r: "It builds background, avoids repetition and justifies the need." },
      { c: "m6-sources", q: "Which is a reliable academic source?", o: ["A peer-reviewed journal article", "An anonymous comment", "A random social post", "A broken link"], a: 0, r: "Peer-reviewed articles are credible academic sources." },
      { c: "m6-sources", q: "How should sources be chosen?", o: ["By credibility, relevance and quality", "By search ranking only", "By title length", "By number of images"], a: 0, r: "Choose by credibility, relevance and quality." },
      { c: "m6-evaluate", q: "Which database is described as essential for computer science research?", o: ["ACM Digital Library", "A travel booking site", "A photo gallery", "A gaming store"], a: 0, r: "ACM Digital Library is named for computer science." },
      { c: "m6-evaluate", q: "Checking who wrote or published a source tests its ______.", o: ["authority", "currency", "purpose", "relevance"], a: 0, r: "Authority asks who wrote or published the source." },
      { c: "m6-search", q: "Which search operator narrows results by requiring both terms?", o: ["OR", "AND", "quotation marks", "a question mark"], a: 1, r: "AND requires both terms and narrows the results." },
      { c: "m6-synthesis", q: "What does synthesizing add beyond summarizing?", o: ["It lists one study in detail", "It connects and compares findings across studies", "It copies the abstract", "It removes citations"], a: 1, r: "Synthesis connects and compares findings across studies." },
      { c: "m6-synthesis", q: "What does a literature matrix track?", o: ["Sources, objectives, methods, findings and limits", "Only the author names", "The project budget", "The final system code"], a: 0, r: "A matrix compares sources across objectives, methods and findings." },
      { c: "m6-citation", q: "Which is an APA in-text citation?", o: ["Santos, 2024", "Santos page 3 of my notes", "Google search result", "www.santos.com"], a: 0, r: "APA uses author and year in the text." },
      { c: "m6-citation", q: "Paraphrasing a source still requires ______.", o: ["a citation", "a new author", "a quotation mark", "a summary only"], a: 0, r: "The idea still belongs to its source, so cite it." },
      { c: "m6-ideation", q: "What is research ideation?", o: ["Generating and developing possible project ideas", "Writing the final report", "Encoding data", "Testing a network"], a: 0, r: "Ideation generates, explores and develops ideas." },
      { c: "m6-ideation", q: "Which is a source of research ideas?", o: ["Limitations in existing technology", "A random number table", "A software license", "A page margin"], a: 0, r: "Sources include needs, limits of existing tech, trends and prior studies." },
      { c: "m6-techniques", q: "In SCAMPER, what does the E stand for?", o: ["Eliminate", "Evaluate", "Encode", "Explain"], a: 0, r: "SCAMPER is Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse." },
      { c: "m6-techniques", q: "Which technique organizes ideas visually around one central topic?", o: ["Mind mapping", "Trend analysis", "Observation", "Sampling"], a: 0, r: "A mind map branches ideas from a central topic." },
      { c: "m6-evaluateidea", q: "Which is a criterion for evaluating a research idea?", o: ["Originality", "Font size", "Cover color", "File format"], a: 0, r: "Ideas are judged on relevance, feasibility, originality, information, value and ethics." },
      { c: "m6-evaluateidea", q: "Which is a common ideation mistake?", o: ["Choosing an overly broad topic", "Checking resources", "Reading prior studies", "Defining users"], a: 0, r: "Overly broad topics are a listed mistake." },
      { c: "m6-priorities", q: "Which is a national development priority named in the handout?", o: ["Disaster resilience", "More billboards", "Longer queues", "Fewer schools"], a: 0, r: "National priorities include education, health, growth, digitalization, resilience and environment." },
      { c: "m6-priorities", q: "What does the Philippine Development Plan 2023-2028 aim for?", o: ["Economic transformation, job creation and poverty reduction", "Only military spending", "Removing all digital services", "Reducing school enrollment"], a: 0, r: "The plan targets economic transformation, jobs and poverty reduction." },
      { c: "m6-alignment", q: "Which factor is used to judge research alignment?", o: ["Relevance, users, feasibility, impact and sustainability", "Length, font, color and title", "Age, gender, school and grade", "Speed, size, weight and cost"], a: 0, r: "Alignment factors are relevance, target users, feasibility, impact and sustainability." },
      { c: "m6-alignment", q: "Which IT solution matches poor emergency communication?", o: ["A community alert application", "An e-wallet", "A photo editor", "A game engine"], a: 0, r: "The handout pairs poor emergency communication with a community alert app." },
      { c: "m6-conceptnote", q: "What is the purpose of a research concept note?", o: ["To introduce a proposed study briefly for initial evaluation", "To replace the final report", "To list every reference in full", "To present final results"], a: 0, r: "A concept note gives a short overview for initial evaluation." },
      { c: "m6-conceptnote", q: "How does a concept note differ from a full proposal?", o: ["It is short and used for initial evaluation", "It is longer and used for approval", "It has no problem statement", "It needs no title"], a: 0, r: "The note is short; the proposal is detailed and formally approved." },
      { c: "m6-parts", q: "How many parts does a standard concept note have?", o: ["Five", "Seven", "Nine", "Twelve"], a: 2, r: "The handout lists nine components." },
      { c: "m6-parts", q: "Which part states who benefits from the study?", o: ["Significance of the study", "Scope and limitations", "Title", "References"], a: 0, r: "Significance names the beneficiaries and why it matters." }
    ],
    id: [
      { c: "m6-research", q: "Give the term for the systematic investigation of technologies and digital tools to understand problems and evaluate solutions.", a: "it research", alt: ["research in it", "research"] },
      { c: "m6-vsproject", q: "Which activity builds a technology solution rather than seeking new knowledge?", a: "project development", alt: ["development", "software development"] },
      { c: "m6-types", q: "Which research type assesses performance and usability?", a: "evaluative research", alt: ["evaluative"] },
      { c: "m6-process", q: "Give the evidence type that uses numerical measurements and statistics.", a: "quantitative", alt: ["quantitative data", "quantitative research"] },
      { c: "m6-ethics", q: "What is the term for voluntary participant agreement after understanding the study?", a: "informed consent" },
      { c: "m6-topicvsproblem", q: "Give the term for a broad area of interest, as opposed to a specific difficulty.", a: "topic" },
      { c: "m6-gap", q: "What do we call an area that existing studies have not adequately addressed?", a: "research gap", alt: ["gap"] },
      { c: "m6-search", q: "Which search operator broadens results by accepting either term?", a: "or", alt: ["or operator"] },
      { c: "m6-synthesis", q: "Give the term for combining and comparing findings across several studies.", a: "synthesis", alt: ["synthesizing"] },
      { c: "m6-citation", q: "Which citation style uses author and year, such as (Santos, 2024)?", a: "apa", alt: ["apa style"] },
      { c: "m6-techniques", q: "Which ideation technique uses seven prompts including Substitute, Combine and Eliminate?", a: "scamper", alt: ["scamper technique"] },
      { c: "m6-priorities", q: "Which 2023-2028 national plan sets economic transformation and poverty reduction goals?", a: "philippine development plan", alt: ["pdp", "philippine development plan 2023-2028"] },
      { c: "m6-conceptnote", q: "Give the term for the brief document that introduces a study before a full proposal.", a: "concept note", alt: ["research concept note"] }
    ],
    match: [
      {
        t: "Module 6: Match each research type or term to its meaning",
        pairs: [
          ["Basic research", "Expands fundamental computing knowledge"],
          ["Applied research", "Investigates real-world practical solutions"],
          ["Descriptive research", "Describes existing systems or behaviors"],
          ["Evaluative research", "Assesses performance and usability"],
          ["Design and development", "Builds and evaluates digital artifacts"],
          ["Experimental research", "Tests effects under controlled conditions"],
          ["Mixed methods", "Combines quantitative and qualitative evidence"]
        ]
      },
      {
        t: "Module 6: Match each concept note part to its content",
        pairs: [
          ["Title", "Clear, specific name of the study"],
          ["Background", "The situation that led to the research"],
          ["Problem statement", "The specific issue to solve"],
          ["Objectives", "The general goal and smaller tasks"],
          ["Significance", "Who benefits and why it matters"],
          ["Scope and limits", "What is included and excluded"],
          ["Methodology", "How the system will be developed and tested"]
        ]
      }
    ],
    bank: [
      {
        t: "Module 6: Word bank — complete each statement",
        words: ["quantitative", "qualitative", "plagiarism", "citation", "brainstorming", "observation", "feasibility", "sustainability", "reproducibility", "authority", "synthesis", "informed consent"],
        items: [
          { s: "Numerical measurements and statistics are ______ data.", a: "quantitative" },
          { s: "Descriptions of experiences and behaviors are ______ data.", a: "qualitative" },
          { s: "Presenting another person's work as your own is ______.", a: "plagiarism" },
          { s: "A note in the text that names the source of information is a ______.", a: "citation" },
          { s: "Rapid idea generation with no early criticism is ______.", a: "brainstorming" },
          { s: "Examining real situations to find problems is ______.", a: "observation" },
          { s: "Whether a study fits the time, budget and access available is its ______.", a: "feasibility" },
          { s: "Whether a solution can keep working over time is its ______.", a: "sustainability" },
          { s: "Enough method detail for another person to repeat the study is ______.", a: "reproducibility" },
          { s: "The credibility of a source's author or publisher is its ______.", a: "authority" },
          { s: "Connecting findings across several studies is ______.", a: "synthesis" },
          { s: "Voluntary participant agreement after understanding the study is ______.", a: "informed consent" }
        ]
      }
    ]
  }
};
