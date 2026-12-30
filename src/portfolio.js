/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Lakshmi Ramesh",
  title: "Hi, I'm Lakshmi",
  subTitle: emoji(
    "I'm a Senior Systems Software Engineer at NVIDIA, working on GPU computing, AI training and inference."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1JGKpzZU2cQPAqpJb8le7lVccrVPAGxSZ/view?usp=sharing",
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/rlaxmi024",
  linkedin: "https://www.linkedin.com/in/rlakshmi24/",
  gmail: "lakshmi.ghc@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "About Me 👩‍💻",
  subTitle: [
    "At NVIDIA, I build real-time video applications with CUDA, TensorRT and DeepStream. I also benchmark training and inference across GPUs and fine-tune language models on local hardware.",
    " My graduate research at IUPUI focused on segmenting brain tumors in 3D MRI scans."
  ],

  skills: [
    emoji("⚡ Programming Languages: Python, C/C++, Embedded C, MATLAB, Bash, Shell, Java, HTML, Javascript" ),
    emoji("⚡ Libraries: NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, SciPy, NLTK, OpenCV, Flask, Hugging Face"),
    emoji("⚡ Tools and Frameworks: PyTorch, TensorFlow, Keras, MONAI, Git, GitHub, Jira, Docker, Tensorboard, GCP")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  title: "Education 🎓",
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Purdue University (IUPUI)",
      logo: require("./assets/images/purdue.png"),
      subHeader: "Master of Science in Electrical and Computer Engineering",
      duration: "August 2021 - August 2023",
      desc: "My master's thesis focused on 3D brain tumor segmentation using deep learning.",
      descBullets: [
        "Relevant Coursework: ECE_57000: Artificial Intelligence, ECE_62900: Neural Networks, ECE_59500: Social Networks with ML, ECE_602: Lumped System Theory, ECE_60800: Computational Models and Methods, ECE_53801: Discrete Event Dynamic Systems",
        "Awarded USD 15,500 scholarship (top 2% among 8000 students)",
        "Worked as a research assistant and teaching assistant at IUPUI."
      ]
    },
    {
      schoolName: "Savitribai Phule Pune University",
      logo: require("./assets/images/sppu.png"),
      subHeader: "Bachelor of Engineering in Electronics and Telecommunication Engineering",
      duration: "August 2016 - April 2020",
      desc: "PVG’s College of Engineering and Technology",
      descBullets: [
        "Ranked in top 5 in the program.",
        "Coursework: EnTC_404185D: Artificial Intelligence, EnTC_404185D: Image & Video Processing, EnTC_404191A: Machine Learning",
        "Conducted a research with ARAI to develop a novel OCPP protocol to establish communication link between charge point and server for secure charging of EVs"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  title:"Experience 🏢",
  experience: [
    {
      role: "Senior Systems Software Engineer",
      company: "NVIDIA",
      companylogo: "https://avatars.githubusercontent.com/u/1728152?s=128",
      date: "Joined NVIDIA in 2024",
      descBullets: [
        "Develop real-time video applications with CUDA, TensorRT and DeepStream.",
        "Build Python and C++ benchmarks for AI training and inference on NVIDIA GPUs.",
        "Led model fine-tuning on DGX Spark and built PyTorch and Unsloth benchmarks for the product launch."
      ]
    },
    {
      role: "Electronic Systems Engineer",
      company: "Cummins",
      companylogo: require("./assets/images/cummins.png"),
      date: "Aug 2023 – Feb 2024",
      desc: "Universal load driver",
      descBullets: [
        "Developed LabVIEW software to replace $90,000 in signal generators.",
        "Implemented adaptive grouping for 32 analog and digital channels operating at different frequencies."
      ]
    },
    {
      role: "Machine Learning Research Assistant",
      company: "UbiEi Lab, IUPUI",
      companylogo: require("./assets/images/UbiEi_Lab.png"),
      date: "Aug 2022 – Aug 2023",
      desc: "Brain Tumor Segmentation from 3D MRI Scans",
      descBullets: [
        "Worked with radiologists to segment 3 tumor regions from 4 MRI sequences using 3D models.",
        "Developed an uncertainty-based refinement method that achieved a 91% Dice score with UNETR in PyTorch.",
        "Fused two MRI modalities using cross-attention, cutting training time by 60% and model size by 40%."
      ]
    },
    {
      role: "Machine Learning Research Assistant",
      company: "UbiEi Lab, IUPUI",
      companylogo: require("./assets/images/UbiEi_Lab.png"),
      date: "2021–22 academic year",
      desc: "First-year graduate research",
      descBullets: [
        "Studied machine learning methods for brain tumor segmentation in MRI scans."
      ]
    },
    {
      role: "Teaching Assistant",
      company: "IUPUI",
      companylogo: require("./assets/images/purdue.png"),
      date: "2021–22 academic year",
      desc: "ECE_66200: Pattern Recognition And Decision Making, ECE_62900: Neural Networks and Machine Learning, ECE_20400: Introduction to Electrical Circuits",
      descBullets: [
        " Conducted weekly lectures, project presentations and exams ",
        " Assisted the instructor in grading weekly assignments, projects and quizzes",
        " Conducted regular office hour to help students resolve their queries"
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "Cummins Inc.",
      companylogo: require("./assets/images/cummins.png"),
      date: "May 2022 – Aug 2022",
      desc: "ULD for ECU Verification",
      descBullets: [
        "Simulated 20 load driver designs and proposed a four-month implementation plan for NI FPGA hardware.",
        "Automated electronic control unit tests with a graphical interface, reducing manual intervention by 70%."
      ]
    },
    {
      role: "Machine Learning & Control Intern",
      company: "KPIT",
      companylogo: require("./assets/images/kpit.jpg"),
      date: "Jan 2020 – Jan 2021",
      desc: "Automotive driver assistance",
      descBullets: [
        "Simulated three automotive systems with CNN-based control in Simulink for the driver assistance team.",
        "Used YOLOv4 and data augmentation to detect pedestrians and crosswalks with 87% mean average precision.",
        "Worked with business teams to deploy a 12 MB INT8 TensorFlow Lite model that ran 40% faster."
      ]
    },
    {
      role: "Machine Learning Intern",
      company: "Tata Consultancy Services",
      companylogo: require("./assets/images/tcs.jpg"),
      date: "Sep 2020 – Dec 2020",
      desc: "Emotion recognition for text",
      descBullets: [
        "Built an emotion recognition pipeline for an internal natural language processing tool.",
        "Fine-tuned BERT using masked language modeling and classification training, achieving an AUC of 0.93.",
        "Defined API requirements for dynamic batching, reducing inference latency to 2.5 seconds per 1,000 calls."
      ]
    }
  ]
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Research Projects 🧠"),
  subtitle:
    "",

  achievementsCards: [
    {
      title: "Morphology Classification of Gravitationally Lensed Galaxies",
      subtitle:
        "Implemented an EfficientNet and U-Net pipeline for dewarping galaxies that have been distorted by the strong gravitational lensing effect",
      image: require("./assets/images/galaxy_dewarping.jpg"),
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/rlaxmi024/AI-Galaxy_Dewarping"
        },
      ]
    },
    {
      title: "Spatiotemporal Demand Forecasting of e-Scooter Rides",
      subtitle:
        "Employed an sparse LSTM-autoencoder to forecast the hourly demand for e-scooters in a 16000-node lattice graph.",
      image: require("./assets/images/escooter.png"),
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/rlaxmi024/Spatiotemporal-demand-prediction"
        }
      ]
    },

    {
      title: "Personalized Book Search",
      subtitle: "Developed a search and recommendation engine that tailors book search results based on individual preferences.",
      image: require("./assets/images/book_search.jpeg"),
      footerLink: [
        {
          name: "GitHub", 
          url: "https://github.com/rlaxmi024/Personlized-book-search"},
      ]
    },

    {
      title: "Soundspaces, Embodied AI challenge, CVPR 2022",
      subtitle: "Designed a multimodal ML algorithm capable of navigating unseen 3D environments to locate an unknown sound source",
      image: require("./assets/images/soundpsaces.jpg"),
      footerLink: [
        {
          name: "GitHub", 
          url: "https://github.com/rlaxmi024/audio-visual-navigation"},
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};
/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Use the contact details below instead of the GitHub bio.
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Research",
  projects: [
    {
      image: require("./assets/images/IEEE.png"),
      projectName: "Brain Tumor Segmentation",
      projectDesc: "Master’s thesis · Purdue University (IUPUI), 2023",
      footerLink: [
        {
          name: "Read thesis",
          url: "https://scholarworks.indianapolis.iu.edu/bitstreams/393a4956-b809-471b-8cc9-bb91a2a79203/download"
        }
      ]
    }
  ],
  display: true
};


// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  email_address: socialMediaLinks.gmail
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
