export type Discipline = 'Architecture' | 'Landscape' | 'Urban design';
export type Filter = Discipline | 'All' | 'Competitions';
export interface Frame { src: string; caption: string; }
export interface Project {
  id: string; title: string; location: string; year: number; category: Discipline;
  type: string; scope: string; description: string; role: string; credits: string;
  page: number; award: string; link: string; competition: boolean; frames: Frame[];
}
export const CV = 'documents/Omar-Walid-Badr-CV.pdf';
export const BOOK = 'https://ugc.production.linktr.ee/b46a5b6f-f495-4054-8f23-2e1d76e18658_Omar-Badr--Architectural-X-Landscape-Portfolio-Compressed.pdf';
export const EMAIL = 'omarwalidshawki@gmail.com';
export const SOCIAL = [
  {
    "name": "LinkedIn",
    "url": "https://www.linkedin.com/in/omar-badr-8a6742270/"
  },
  {
    "name": "Behance",
    "url": "https://www.behance.net/OmarWalidBadr/projects"
  },
  {
    "name": "Instagram",
    "url": "https://www.instagram.com/omarwalidd1/"
  },
  {
    "name": "Facebook",
    "url": "https://www.facebook.com/omar.walid.badr"
  },
  {
    "name": "Linktree",
    "url": "https://linktr.ee/omarwalidshawki"
  }
];
export const PROJECTS: Project[] = [
  {
    "id": "sciara-vista",
    "title": "Sciara Vista",
    "location": "Bronte, Italy",
    "year": 2026,
    "category": "Architecture",
    "type": "Hospitality",
    "scope": "Openair Suites · Terraviva",
    "description": "Eight suites sit among the orchards at the foot of Mount Etna. Their spacing follows the scatter of volcanic stones across the site. Each room faces the mountain through a private garden, with sunken courtyards and planting screening the neighbouring terraces.",
    "role": "Concept development and architectural diagrams.",
    "credits": "Omar Badr and Rossana Bordone",
    "page": 11,
    "award": "First prize",
    "link": "https://www.terravivacompetitions.com/openair-suites-competition-results-2026/",
    "competition": true,
    "frames": [
      {
        "src": "images/sciara.jpg",
        "caption": "Arrival path beneath Mount Etna"
      },
      {
        "src": "images/room.jpg",
        "caption": "A suite opens onto its private garden"
      },
      {
        "src": "images/pool.jpg",
        "caption": "Reflections of Etna across the pool"
      },
      {
        "src": "images/axon.jpg",
        "caption": "Axonometric drawing of the site"
      },
      {
        "src": "images/site-plan.jpg",
        "caption": "The eight suites and their gardens"
      },
      {
        "src": "images/suite-plan.jpg",
        "caption": "Suite and courtyard plan"
      },
      {
        "src": "images/pavilion.jpg",
        "caption": "Sheltered gathering space"
      },
      {
        "src": "images/garden.jpg",
        "caption": "Planting and shade at the pool"
      }
    ]
  },
  {
    "id": "laveria-lamarmora",
    "title": "Laveria Lamarmora",
    "location": "Sardinia, Italy",
    "year": 2026,
    "category": "Architecture",
    "type": "Adaptive reuse",
    "scope": "Architecture Design Studio · Politecnico di Milano",
    "description": "A former ore washing plant steps down the cliffs at Nebida. Prefabricated vaulted rooms fit inside its stone walls. Red stair towers connect three terraces, tracing a route from the public courtyard to private rooms overlooking the sea.",
    "role": "Site analysis, diagrams of the building form, collage and architectural visualisations.",
    "credits": "Omar Badr, Fabian Jose Carrion Rivera, Isabella Calderón Gómez and Vartika Khare",
    "page": 26,
    "award": "",
    "link": "",
    "competition": false,
    "frames": [
      {
        "src": "images/laveria.jpg",
        "caption": "Red circulation tower between the vaulted rooms"
      },
      {
        "src": "images/laveria-concept.jpg",
        "caption": "How the new rooms fit into the stepped ruin"
      }
    ]
  },
  {
    "id": "archipelagoon",
    "title": "Archipelagoon",
    "location": "Venice, Italy",
    "year": 2026,
    "category": "Landscape",
    "type": "Lagoon restoration",
    "scope": "Venice Studio · Snøhetta × Openfabric",
    "description": "At San Secondo, the team studied how water, sediment and wildlife move around the abandoned islands of the Venetian lagoon. A low jetty, curved gabion walls and openings in the shoreline create sheltered pockets for nesting fish and salt marsh plants.",
    "role": "Concept development and axonometric drawings for the group proposal.",
    "credits": "Venice Studio, Group B. Tutors included Jette Cathrin Hopp, Angelo Pezzotta, Mayur Mehta and Francesco Garofalo.",
    "page": 4,
    "award": "",
    "link": "https://ugc.production.linktr.ee/7cd22a68-06f3-447b-b6ef-74d6b04cd9a3_Snohetta-Venice-Studio-Workshop.pdf",
    "competition": false,
    "frames": [
      {
        "src": "images/wetland.jpg",
        "caption": "A sheltered habitat at the edge of the lagoon"
      },
      {
        "src": "images/archipelagoon.jpg",
        "caption": "Connections across the Venetian lagoon"
      },
      {
        "src": "images/island.jpg",
        "caption": "Plan of San Secondo"
      },
      {
        "src": "images/lagoon-section.jpg",
        "caption": "Section through the island edge"
      },
      {
        "src": "images/lagoon-marsh.jpg",
        "caption": "The island’s marshes and nesting areas"
      },
      {
        "src": "images/water.jpg",
        "caption": "Study of habitats above and below the waterline"
      },
      {
        "src": "images/lagoon-ecology.jpg",
        "caption": "Section through the planted shoreline"
      },
      {
        "src": "images/san-secondo.jpg",
        "caption": "Aerial view of San Secondo"
      }
    ]
  },
  {
    "id": "port-of-siracusa",
    "title": "Port of Siracusa",
    "location": "Siracusa, Italy",
    "year": 2026,
    "category": "Urban design",
    "type": "Waterfront",
    "scope": "AOUMM · Port redevelopment competition",
    "description": "A public walking route follows the edge of the port. Tree canopies shade the steps of an amphitheatre facing Ortigia. Permeable paving and planted areas bring Mediterranean wet and dry habitats into the waterfront.",
    "role": "QGIS mapping, axonometric drawings, urban sections and 3D modelling.",
    "credits": "AOUMM, Milan",
    "page": 14,
    "award": "",
    "link": "",
    "competition": true,
    "frames": [
      {
        "src": "images/siracusa.jpg",
        "caption": "The port and proposed public waterfront"
      },
      {
        "src": "images/siracusa-plan.jpg",
        "caption": "Landscape plan along the quay"
      },
      {
        "src": "images/port-section.jpg",
        "caption": "Planting, paths and stepped seating"
      }
    ]
  },
  {
    "id": "fire-and-dams",
    "title": "Fire and Dams",
    "location": "Santa Luzia, Portugal",
    "year": 2026,
    "category": "Landscape",
    "type": "Landscape research",
    "scope": "Advanced Landscape Design · Politecnico di Milano",
    "description": "The team mapped how wildfire might cross the Santa Luzia catchment. They tested a landscape of water storage, terraces and managed woodland, with hiking trails doubling as firebreaks. A physical model let the team observe how fire moved across the terrain.",
    "role": "QGIS mapping, 3D diagrams, visualisation and collaborative model studies.",
    "credits": "Omar Badr, Şevki Yapıcı, Rossana Bordone and Angela Zoni",
    "page": 28,
    "award": "",
    "link": "https://www.behance.net/gallery/242836749/FIRE-AND-DAMS-PORTUGAL",
    "competition": false,
    "frames": [
      {
        "src": "images/catchment.jpg",
        "caption": "The Santa Luzia dam and surrounding terrain"
      },
      {
        "src": "images/model.jpg",
        "caption": "Topography and water storage model"
      },
      {
        "src": "images/model-burn.jpg",
        "caption": "The terrain model after the fire test"
      },
      {
        "src": "images/fire-strategy.jpg",
        "caption": "Drawing of the landscape strategy"
      }
    ]
  },
  {
    "id": "traces-of-return",
    "title": "Traces of Return",
    "location": "Milan, Italy",
    "year": 2025,
    "category": "Landscape",
    "type": "Regeneration",
    "scope": "Urban and Landscape Regeneration Studio · Politecnico di Milano",
    "description": "At Porto di Mare in Milan, paths and clearings reconnect the neighbourhood with the landscape of Chiaravalle. Traces of old field boundaries and existing buildings shape new places to gather.",
    "role": "Strategy map, masterplan, 3D diagrams and visualisations combining site photography with AI-assisted imagery.",
    "credits": "",
    "page": 30,
    "award": "",
    "link": "",
    "competition": false,
    "frames": [
      {
        "src": "images/traces.jpg",
        "caption": "Aerial proposal for Porto di Mare"
      },
      {
        "src": "images/traces-plan.jpg",
        "caption": "Masterplan and route network"
      },
      {
        "src": "images/traces-detail.jpg",
        "caption": "Landscape and planting details"
      },
      {
        "src": "images/traces-view.jpg",
        "caption": "Eye-level studies along the route"
      },
      {
        "src": "images/traces-context.jpg",
        "caption": "The existing site and proposed intervention"
      }
    ]
  },
  {
    "id": "hiking-through-history",
    "title": "Hiking Through History",
    "location": "Villeneuve, Italy",
    "year": 2024,
    "category": "Architecture",
    "type": "Heritage conservation",
    "scope": "Reuse the Fortress · Reuse Italy",
    "description": "Hikers approaching Châtel-Argent in the Aosta Valley find a string of small shelters along the hillside. The design turns the chapel into a shared dining room, places an exhibition beneath the tower and opens a lookout over the valley.",
    "role": "3D diagrams and architectural visualisations.",
    "credits": "Omar Badr, Youssef Ramadan and Shehab Yasser",
    "page": 17,
    "award": "Second prize",
    "link": "https://www.reuseitaly.com/competitions/reuse-the-fortress-villeneuve/",
    "competition": true,
    "frames": [
      {
        "src": "images/fortress.jpg",
        "caption": "The proposal at Châtel-Argent"
      },
      {
        "src": "images/tower.jpg",
        "caption": "The lookout in the stone tower"
      },
      {
        "src": "images/exhibition.jpg",
        "caption": "Daylight in the underground exhibition"
      },
      {
        "src": "images/citadel.jpg",
        "caption": "Axonometric view of the fortress"
      },
      {
        "src": "images/fortress-section.jpg",
        "caption": "Section through the hillside"
      },
      {
        "src": "images/shelter.jpg",
        "caption": "Prefabricated shelter assembly"
      },
      {
        "src": "images/chapel.jpg",
        "caption": "Chapel and shelter plans"
      }
    ]
  },
  {
    "id": "rivivo",
    "title": "RiVivo",
    "location": "Cascina Lossano, Italy",
    "year": 2023,
    "category": "Architecture",
    "type": "Rural housing",
    "scope": "Reimagining Italian Living · Terraviva",
    "description": "Two courtyards organise a community around the farm buildings of Cascina Lossano. One gives residents a place to gather throughout the year. The other opens the working landscape to seasonal activities.",
    "role": "Design process diagrams and architectural visualisations.",
    "credits": "Omar Badr, Youssef Ramadan and Shehab Yasser",
    "page": 20,
    "award": "Featured mention",
    "link": "https://www.behance.net/gallery/184783545/Reimagining-Italian-living-Architectural-Competition",
    "competition": true,
    "frames": [
      {
        "src": "images/rivivo.jpg",
        "caption": "Shared garden among the farm buildings"
      },
      {
        "src": "images/riverplan.jpg",
        "caption": "Axonometric plan of the farmstead"
      },
      {
        "src": "images/rural-courtyard.jpg",
        "caption": "A gathering place along the courtyard edge"
      }
    ]
  },
  {
    "id": "institute-for-creative-industries",
    "title": "Institute for Creative Industries",
    "location": "Alexandria, Egypt",
    "year": 2022,
    "category": "Architecture",
    "type": "Adaptive reuse",
    "scope": "Graduation project · Arab Academy for Science, Technology & Maritime Transport",
    "description": "Omar proposed a new use for a former salt and soda factory in Alexandria. Workshops and galleries occupy the industrial halls, with a public route through the complex. Visitors can watch students make, test and exhibit work under the factory roofs.",
    "role": "Individual graduation project, from site research and design through to visualisation.",
    "credits": "Supervised by Assem Mounir",
    "page": 7,
    "award": "Tamayouz Top 50",
    "link": "https://www.behance.net/gallery/176344905/Institute-for-Creative-Industry-",
    "competition": true,
    "frames": [
      {
        "src": "images/institute-interior.jpg",
        "caption": "Public exhibition hall inside the factory"
      },
      {
        "src": "images/institute-exterior.jpg",
        "caption": "New construction meets the old factory walls"
      },
      {
        "src": "images/institute.jpg",
        "caption": "Overview of the retained industrial roofs"
      },
      {
        "src": "images/archives.jpg",
        "caption": "Archival study of the factory"
      },
      {
        "src": "images/factory-plan.jpg",
        "caption": "The workshops and teaching spaces"
      },
      {
        "src": "images/factory-section.jpg",
        "caption": "Section through the central hall"
      },
      {
        "src": "images/factory.jpg",
        "caption": "Alexandria and the illuminated complex"
      }
    ]
  },
  {
    "id": "stop-motion",
    "title": "Stop-Motion",
    "location": "Alexandria, Egypt",
    "year": 2022,
    "category": "Architecture",
    "type": "Community library",
    "scope": "Undergraduate design studio · AASTMT",
    "description": "A vertical library stacks quiet reading rooms, shared workspaces and places to meet above a small urban footprint. The route through the building brings readers into contact with activity on neighbouring floors.",
    "role": "Individual concept, parametric modelling in Rhino and Grasshopper, and architectural visualisation.",
    "credits": "",
    "page": 22,
    "award": "",
    "link": "",
    "competition": false,
    "frames": [
      {
        "src": "images/stop-motion.jpg",
        "caption": "Aerial study of the library after dark"
      },
      {
        "src": "images/library-section.jpg",
        "caption": "The vertical sequence of public rooms"
      }
    ]
  },
  {
    "id": "sparelle",
    "title": "Sparelle",
    "location": "Alexandria, Egypt",
    "year": 2021,
    "category": "Urban design",
    "type": "Neighbourhood plan",
    "scope": "El Deresa, Moharam Bek · AASTMT",
    "description": "The plan looks back to the village that preceded industrial development in El Deresa. Its earlier pattern of streets and open spaces connects housing, work and public gardens while allowing residents to stay in the neighbourhood.",
    "role": "Masterplan, 3D diagrams and visualisations as part of a student design team.",
    "credits": "",
    "page": 24,
    "award": "",
    "link": "",
    "competition": false,
    "frames": [
      {
        "src": "images/sparelle.jpg",
        "caption": "Proposed streets and open spaces in Moharam Bek"
      },
      {
        "src": "images/sparelle-plan.jpg",
        "caption": "Neighbourhood masterplan and access network"
      }
    ]
  }
];
export const EXPERIENCE = [
  {
    "period": "Sep 2026 – Present",
    "studio": "Atelier Lorentzen Langkilde",
    "role": "Architectural intern",
    "location": "Copenhagen, Denmark",
    "detail": "Omar joined the Copenhagen practice during his master’s studies at Politecnico di Milano.",
    "works": [],
    "project": ""
  },
  {
    "period": "Jun – Jul 2026",
    "studio": "Snøhetta × Openfabric",
    "role": "Venice Studio participant",
    "location": "Venice, Italy",
    "detail": "In the Lagoonal Architecture workshop, Omar’s group studied San Secondo and its surrounding islands. He developed concept sketches and axonometric drawings for Archipelagoon.",
    "works": [],
    "project": "archipelagoon"
  },
  {
    "period": "Dec 2025 – Mar 2026",
    "studio": "AOUMM",
    "role": "Landscape design intern",
    "location": "Milan, Italy",
    "detail": "Omar mapped the Port of Siracusa in QGIS, modelled the proposed waterfront in Rhino and drew sections and axonometric views showing how people would move through the landscape.",
    "works": [],
    "project": "port-of-siracusa"
  },
  {
    "period": "Feb – Sep 2024",
    "studio": "Alchemy Architecture",
    "role": "Junior architect",
    "location": "Cairo, Egypt",
    "detail": "Plans, diagrams, 3D models and visualisations for residential, commercial and landscape projects.",
    "works": [
      "Playa · North Coast",
      "Park Street · Cairo",
      "Palmet · Cairo",
      "LA7 Gym · North Coast",
      "Playa Gate · North Coast",
      "Seashell · Ras El Hekma"
    ],
    "project": ""
  },
  {
    "period": "Dec 2023 – Feb 2024",
    "studio": "Cube Consultant",
    "role": "Architectural intern",
    "location": "Cairo, Egypt",
    "detail": "Omar contributed to the visual development of Pearl Cave Tower, a residential and resort proposal in Muscat, using Midjourney and Photoshop.",
    "works": [],
    "project": ""
  },
  {
    "period": "Jun 2022 – Oct 2023",
    "studio": "Bina Engineering + Omran Architects",
    "role": "Junior architect",
    "location": "Al Khobar, Saudi Arabia",
    "detail": "Concept sketches, diagrams, 3D models and renderings for cultural, landscape and commercial projects. The team won first prize for Ajdan Nabd Al Khobar.",
    "works": [
      "Waterfront Cultural Center · Al Khobar",
      "Ajdan Nabd · Al Khobar",
      "Lifestyle Developer Park · Al Khobar",
      "Jazzan · Jazan",
      "NHC · Jeddah",
      "NHC · Khamis Mushait"
    ],
    "project": ""
  },
  {
    "period": "2019",
    "studio": "Bina Engineering + Omran Architects",
    "role": "Architectural intern",
    "location": "Al Khobar, Saudi Arabia",
    "detail": "An undergraduate internship focused on conceptual drawing, hand sketching and 3D modelling.",
    "works": [],
    "project": ""
  }
];
export const EDUCATION = [
  {
    "period": "2024 – 2027",
    "title": "MSc in Sustainable Architecture and Landscape Design",
    "institution": "Politecnico di Milano · Piacenza, Italy",
    "note": "Expected March 2027"
  },
  {
    "period": "2017 – 2022",
    "title": "BSc in Architectural Engineering and Environmental Design",
    "institution": "Arab Academy for Science, Technology & Maritime Transport · Alexandria, Egypt",
    "note": ""
  },
  {
    "period": "Schooling",
    "title": "Taymour English School, American Division",
    "institution": "Omar also attended Alexandria Language School.",
    "note": ""
  },
  {
    "period": "Qualifications",
    "title": "Digital Fabrication and Computational Design",
    "institution": "2024",
    "note": ""
  },
  {
    "period": "Accreditation",
    "title": "RIBA Part 1",
    "institution": "Royal Institute of British Architects · 2022",
    "note": ""
  }
];
export const AWARDS = [
  {
    "year": 2026,
    "title": "Openair Suites",
    "host": "Terraviva · Sciara Vista",
    "result": "First prize",
    "url": "https://www.terravivacompetitions.com/openair-suites-competition-results-2026/"
  },
  {
    "year": 2024,
    "title": "Reuse the Fortress",
    "host": "Reuse Italy · Hiking Through History",
    "result": "Second prize",
    "url": "https://www.reuseitaly.com/competitions/reuse-the-fortress-villeneuve/"
  },
  {
    "year": 2023,
    "title": "Ajdan Nabd Al Khobar",
    "host": "Bina Engineering + Omran Architects",
    "result": "First prize",
    "url": "documents/Omar-Walid-Badr-CV.pdf#page=2"
  },
  {
    "year": 2023,
    "title": "Waterfront Cultural Center",
    "host": "Dana Bay · Bina Engineering + Omran Architects",
    "result": "Shortlisted",
    "url": "documents/Omar-Walid-Badr-CV.pdf#page=2"
  },
  {
    "year": 2023,
    "title": "Rural Housing",
    "host": "Terraviva · RiVivo",
    "result": "Featured mention",
    "url": "https://www.behance.net/gallery/184783545/Reimagining-Italian-living-Architectural-Competition"
  },
  {
    "year": 2023,
    "title": "Egyptian Graduation Projects",
    "host": "We Are DESCO · Institute for Creative Industries",
    "result": "Shortlisted",
    "url": "documents/Omar-Badr-Certificates.pdf"
  },
  {
    "year": 2022,
    "title": "Cityscape Design Charrette",
    "host": "RIBA · Sustainable Intervention in Cairo",
    "result": "Third prize",
    "url": "https://aast.edu/en/news/news-details.php?event_type_id=1&language=1&news_id=4610271&unit_id=46"
  },
  {
    "year": 2022,
    "title": "Tamayouz Excellence Award",
    "host": "International Architecture Graduation Projects",
    "result": "Top 50",
    "url": "https://www.architecturegraduationprojects.com/institute-for-creative-industries/"
  }
];
