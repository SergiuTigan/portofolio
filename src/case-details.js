// The case-study text (context, what was built, metrics, architecture,
// lessons) and the per-app breakdown. Loaded only with a case page.
export const DETAILS = {
  "platform": {
    "tags": [
      "Angular",
      "NgRx",
      "Micro-frontends",
      "Design systems",
      "PWA"
    ],
    "context": [
      {
        "en": "I develop the core frontend of a white-label consumer platform in a heavily regulated industry. Ten brands run on it across several European markets, each with its own look, its own regulatory copy and its own promotional calendar — and all of them on one codebase.",
        "ro": "Dezvolt frontendul principal al unei platforme white-label de consum, într-o industrie strict reglementată. Zece branduri rulează pe ea, în mai multe piețe europene, fiecare cu propriul aspect, propriile texte de reglementare și propriul calendar de promoții — toate pe un singur cod."
      },
      {
        "en": "My side of the work is the modular Angular/NgRx architecture that makes that possible, plus ownership of user-facing feature areas: lobby pages, gamification and payment flows.",
        "ro": "Partea mea este arhitectura modulară Angular/NgRx care face asta posibilă, plus responsabilitatea unor zone de produs: paginile de lobby, gamificarea și fluxurile de plată."
      }
    ],
    "challenge": [
      {
        "en": "Onboarding a new brand used to mean touching code. Colors, typography, layout and copy were spread across components, so every launch was a small fork waiting to happen — and ten brands multiply every inconsistency by ten.",
        "ro": "Adăugarea unui brand nou însemna atins codul. Culorile, tipografia, layoutul și textele erau împrăștiate în componente, deci fiecare lansare era un mic fork în devenire — iar zece branduri înmulțesc orice inconsecvență cu zece."
      },
      {
        "en": "At the same time the surface is real-time: balances, live pricing, reward states and payment confirmations all change under the user, on mobile, on unreliable connections.",
        "ro": "În același timp, interfața e în timp real: balanțe, prețuri live, stări de recompensă și confirmări de plată se schimbă sub utilizator, pe mobil, pe conexiuni instabile."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Runtime theming system",
          "ro": "Sistem de theming la runtime"
        },
        "body": {
          "en": "Color palettes, typography and layout expressed as tokens, so a new brand is configuration rather than a code change.",
          "ro": "Palete de culori, tipografie și layout exprimate ca tokenuri, astfel încât un brand nou e configurație, nu modificare de cod."
        }
      },
      {
        "title": {
          "en": "Shared component libraries",
          "ro": "Librării de componente comune"
        },
        "body": {
          "en": "One set of components reused across every brand deployment, which is what keeps ten brands from drifting apart.",
          "ro": "Un set de componente reutilizate în toate brandurile — asta ține cele zece branduri să nu se despartă în timp."
        }
      },
      {
        "title": {
          "en": "Real-time feature areas",
          "ro": "Zone de produs în timp real"
        },
        "body": {
          "en": "Lobby, gamification and payments, with complex state managed through NgRx Store, Effects and Entity.",
          "ro": "Lobby, gamificare și plăți, cu stare complexă gestionată prin NgRx Store, Effects și Entity."
        }
      },
      {
        "title": {
          "en": "Mobile-first delivery",
          "ro": "Livrare mobile-first"
        },
        "body": {
          "en": "Responsive PWA with i18n across markets, covered by Jasmine/Karma tests.",
          "ro": "PWA responsiv, cu i18n pentru toate piețele, acoperit cu teste Jasmine/Karma."
        }
      },
      {
        "title": {
          "en": "Automated pre-PR review",
          "ro": "Review automat înainte de PR"
        },
        "body": {
          "en": "An Angular code-review pipeline (Claude Code + GitHub CLI) that flags anti-patterns before a human ever opens the diff.",
          "ro": "Un pipeline de review Angular (Claude Code + GitHub CLI) care semnalează anti-pattern-uri înainte ca un om să deschidă diff-ul."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Brands on one codebase",
          "ro": "Branduri pe un singur cod"
        },
        "before": "1",
        "after": "10",
        "note": {
          "en": "Consumer brands live across regulated markets.",
          "ro": "Branduri de consum, live în piețe reglementate."
        }
      },
      {
        "label": {
          "en": "Code-review turnaround",
          "ro": "Timp de review"
        },
        "before": {
          "en": "baseline",
          "ro": "referință"
        },
        "after": "−80%",
        "note": {
          "en": "After the automated pre-PR review pipeline landed.",
          "ro": "După introducerea pipeline-ului automat de review."
        }
      },
      {
        "label": {
          "en": "New brand onboarding",
          "ro": "Onboarding brand nou"
        },
        "before": {
          "en": "code fork",
          "ro": "fork de cod"
        },
        "after": {
          "en": "config",
          "ro": "configurație"
        },
        "note": {
          "en": "Theming moved out of components and into tokens.",
          "ro": "Themingul a ieșit din componente și a intrat în tokenuri."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "White-label is a discipline, not a feature",
          "ro": "White-label e o disciplină, nu un feature"
        },
        "body": {
          "en": "The moment a brand needs \"just one exception\", the system starts dying. Most of the work is saying no in a way that still solves the brand's problem.",
          "ro": "În momentul în care un brand are nevoie de „doar o excepție”, sistemul începe să moară. Cea mai mare parte a muncii e să spui nu într-un fel care totuși rezolvă problema brandului."
        }
      },
      {
        "title": {
          "en": "Automate the boring half of review",
          "ro": "Automatizează jumătatea plictisitoare din review"
        },
        "body": {
          "en": "Letting a tool catch anti-patterns first meant humans reviewed decisions instead of formatting.",
          "ro": "Lăsând un tool să prindă primul anti-pattern-urile, oamenii au ajuns să revizuiască decizii, nu formatare."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Brands",
          "ro": "Branduri"
        },
        "nodes": [
          {
            "label": {
              "en": "Brand config (×10)",
              "ro": "Config brand (×10)"
            },
            "note": {
              "en": "Each brand is a token bundle: palette, typography, layout, market copy and legal text. No brand ships its own components.",
              "ro": "Fiecare brand e un pachet de tokenuri: paletă, tipografie, layout, texte de piață și texte legale. Niciun brand nu are componente proprii."
            }
          },
          {
            "label": {
              "en": "Market / locale",
              "ro": "Piață / limbă"
            },
            "note": {
              "en": "i18n keys and regulatory copy resolve per market, so the same feature can be compliant in several jurisdictions at once.",
              "ro": "Cheile i18n și textele de reglementare se rezolvă pe piață, deci același feature poate fi conform în mai multe jurisdicții simultan."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Shell",
          "ro": "Shell"
        },
        "nodes": [
          {
            "label": {
              "en": "Theming engine",
              "ro": "Motor de theming"
            },
            "note": {
              "en": "Reads the active brand config and applies tokens at runtime — color, radius, typography, spacing, wordmark. This is the piece that turns ten launches into ten config files.",
              "ro": "Citește configul brandului activ și aplică tokenurile la runtime — culoare, rotunjire, tipografie, spațiere, logo. Asta transformă zece lansări în zece fișiere de configurare."
            }
          },
          {
            "label": {
              "en": "Routing & guards",
              "ro": "Rutare și guards"
            },
            "note": {
              "en": "Feature areas are lazy-loaded per brand entitlement; a brand without a feature never downloads its code.",
              "ro": "Zonele de produs se încarcă lazy, per drepturile brandului; un brand fără un feature nu descarcă niciodată acel cod."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Features",
          "ro": "Funcționalități"
        },
        "nodes": [
          {
            "label": {
              "en": "Content & discovery",
              "ro": "Conținut și descoperire"
            },
            "note": {
              "en": "Content tiles, categories, search and personalisation — the highest-traffic surface, so it is the most carefully virtualised.",
              "ro": "Tile-uri de conținut, categorii, căutare și personalizare — suprafața cu cel mai mult trafic, deci și cea mai atent virtualizată."
            }
          },
          {
            "label": {
              "en": "Gamification",
              "ro": "Gamificare"
            },
            "note": {
              "en": "Missions, tournaments and reward states, which are the hardest to model because they change while the user is looking at them.",
              "ro": "Misiuni, turnee și stări de recompensă — cel mai greu de modelat, pentru că se schimbă chiar în timp ce utilizatorul se uită la ele."
            }
          },
          {
            "label": {
              "en": "Payments",
              "ro": "Plăți"
            },
            "note": {
              "en": "Deposit and withdrawal flows with per-market providers, optimistic UI and hard failure states.",
              "ro": "Fluxuri de depunere și retragere cu furnizori pe piață, UI optimist și stări de eșec clare."
            }
          }
        ]
      },
      {
        "title": {
          "en": "State",
          "ro": "Stare"
        },
        "nodes": [
          {
            "label": "NgRx Store",
            "note": {
              "en": "One predictable state tree per feature area; brand switching does not mean re-teaching every component where its data lives.",
              "ro": "Un arbore de stare previzibil pe zonă de produs; schimbarea brandului nu înseamnă reînvățarea fiecărei componente unde îi stau datele."
            }
          },
          {
            "label": "Effects / Entity",
            "note": {
              "en": "Effects isolate side effects (sockets, payment callbacks); Entity keeps large collections of games and offers normalised.",
              "ro": "Effects izolează efectele secundare (socket-uri, callback-uri de plată); Entity ține colecțiile mari de jocuri și oferte normalizate."
            }
          },
          {
            "label": {
              "en": "Shared UI lib",
              "ro": "Librărie UI comună"
            },
            "note": {
              "en": "The component layer every brand consumes — the reason a fix lands once and appears everywhere.",
              "ro": "Stratul de componente pe care îl consumă toate brandurile — motivul pentru care o corecție se face o dată și apare peste tot."
            }
          }
        ]
      }
    ],
    "demoNote": {
      "en": "A brand configurator over the anonymised product: tokens, entitled modules and market copy on the left drive the whole surface on the right — flip a module and its nav item appears, switch market and the regulatory footer follows, or generate a brand from scratch in one click.",
      "ro": "Un configurator de brand peste produsul anonimizat: tokenurile, modulele activate și textele de piață din stânga conduc toată interfața din dreapta — activezi un modul și îi apare intrarea în meniu, schimbi piața și footerul de reglementare se schimbă, sau generezi un brand de la zero într-un click."
    }
  },
  "exadel": {
    "tags": [
      "Angular 18",
      "Module Federation",
      "Nx",
      "Highcharts",
      "NgRx"
    ],
    "context": [
      {
        "en": "Compliance teams have to prove that their people were trained, on time, on the right regulation. The Cockpit is where they do it; I built the Campaigns module — the part that creates, schedules and manages awareness and training campaigns.",
        "ro": "Echipele de conformitate trebuie să dovedească faptul că oamenii lor au fost instruiți, la timp, pe reglementarea corectă. Cockpit-ul e locul unde fac asta; eu am construit modulul de Campanii — partea care creează, programează și gestionează campaniile de conștientizare și training."
      },
      {
        "en": "It shipped as an independent micro-frontend, composed into the host with Module Federation, in a shared Nx monorepo alongside other teams.",
        "ro": "A fost livrat ca micro-frontend independent, compus în host prin Module Federation, într-un monorepo Nx partajat cu alte echipe."
      }
    ],
    "challenge": [
      {
        "en": "Several teams shipping into one product, on their own schedules, without stepping on each other. A single deployable would have made every release a negotiation.",
        "ro": "Mai multe echipe livrează în același produs, pe propriile calendare, fără să se calce reciproc. Un singur deployable ar fi făcut din fiecare release o negociere."
      },
      {
        "en": "And the domain is fussy: a campaign targets employee groups that overlap, in several languages, with deadlines that regulators actually check.",
        "ro": "Iar domeniul e pretențios: o campanie țintește grupuri de angajați care se suprapun, în mai multe limbi, cu termene pe care autoritățile le verifică în realitate."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Multi-step campaign wizard",
          "ro": "Wizard de campanie în mai mulți pași"
        },
        "body": {
          "en": "Create, schedule and manage awareness and training campaigns, with the state of a half-finished campaign surviving navigation.",
          "ro": "Creezi, programezi și gestionezi campanii de conștientizare și training, iar starea unei campanii neterminate supraviețuiește navigării."
        }
      },
      {
        "title": {
          "en": "Recipient management",
          "ro": "Gestionarea destinatarilor"
        },
        "body": {
          "en": "Employee- and group-level targeting, resolving overlaps so nobody gets the same mandatory training twice.",
          "ro": "Țintire la nivel de angajat și grup, cu rezolvarea suprapunerilor, ca nimeni să nu primească același training obligatoriu de două ori."
        }
      },
      {
        "title": {
          "en": "Completion dashboards",
          "ro": "Dashboarduri de finalizare"
        },
        "body": {
          "en": "Real-time tracking in Highcharts — the view a compliance officer opens before an audit.",
          "ro": "Urmărire în timp real cu Highcharts — ecranul pe care un responsabil de conformitate îl deschide înainte de audit."
        }
      },
      {
        "title": {
          "en": "i18n for campaign content",
          "ro": "i18n pentru conținut"
        },
        "body": {
          "en": "Campaign copy localised per organisation, not just per app shell.",
          "ro": "Textele campaniei localizate pe organizație, nu doar la nivelul shell-ului."
        }
      },
      {
        "title": {
          "en": "Shared Web Components library",
          "ro": "Librărie comună de Web Components"
        },
        "body": {
          "en": "Contributed to a cross-team Web Components + Angular library, documented in Storybook.",
          "ro": "Am contribuit la o librărie Web Components + Angular pentru mai multe echipe, documentată în Storybook."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Deploy independence",
          "ro": "Independență la deploy"
        },
        "before": {
          "en": "one release train",
          "ro": "un singur tren de release"
        },
        "after": {
          "en": "per-module",
          "ro": "pe modul"
        },
        "note": {
          "en": "Module Federation let Campaigns ship without waiting for the host.",
          "ro": "Module Federation a permis livrarea modulului Campanii fără să aștepte hostul."
        }
      },
      {
        "label": {
          "en": "Component reuse",
          "ro": "Reutilizare de componente"
        },
        "before": {
          "en": "per-team copies",
          "ro": "copii pe echipă"
        },
        "after": {
          "en": "shared library",
          "ro": "librărie comună"
        },
        "note": {
          "en": "Web Components + Angular, documented in Storybook.",
          "ro": "Web Components + Angular, documentate în Storybook."
        }
      },
      {
        "label": {
          "en": "Audit readiness",
          "ro": "Pregătire pentru audit"
        },
        "before": {
          "en": "manual chasing",
          "ro": "urmărire manuală"
        },
        "after": {
          "en": "live dashboard",
          "ro": "dashboard live"
        },
        "note": {
          "en": "Completion tracked as it happens instead of collected after.",
          "ro": "Finalizarea e urmărită pe loc, nu colectată ulterior."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Micro-frontends buy autonomy, not simplicity",
          "ro": "Micro-frontendurile cumpără autonomie, nu simplitate"
        },
        "body": {
          "en": "The wins are organisational — independent releases, clear ownership. The cost is contracts and versioning discipline, and you pay it every sprint.",
          "ro": "Câștigurile sunt organizaționale — release-uri independente, responsabilitate clară. Costul e disciplina de contracte și versionare, și îl plătești în fiecare sprint."
        }
      },
      {
        "title": {
          "en": "Wizards are state machines wearing a UI",
          "ro": "Wizardurile sunt automate de stare îmbrăcate în UI"
        },
        "body": {
          "en": "Modelling the campaign as explicit state, not as four screens, is what made validation and resumability tractable.",
          "ro": "Modelarea campaniei ca stare explicită, nu ca patru ecrane, a făcut validarea și reluarea gestionabile."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Host",
          "ro": "Host"
        },
        "nodes": [
          {
            "label": {
              "en": "Cockpit shell",
              "ro": "Shell Cockpit"
            },
            "note": {
              "en": "Owns auth, navigation and layout; knows about remotes only through a manifest, not through their code.",
              "ro": "Deține autentificarea, navigarea și layoutul; știe de remote-uri doar prin manifest, nu prin codul lor."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Remotes",
          "ro": "Remote-uri"
        },
        "nodes": [
          {
            "label": {
              "en": "Campaigns (mine)",
              "ro": "Campanii (al meu)"
            },
            "note": {
              "en": "The module I built: wizard, recipient management, dashboards. Deployed on its own cadence via Module Federation.",
              "ro": "Modulul construit de mine: wizard, gestionare destinatari, dashboarduri. Livrat pe propriul ritm, prin Module Federation."
            }
          },
          {
            "label": {
              "en": "Other domain modules",
              "ro": "Alte module de domeniu"
            },
            "note": {
              "en": "Sibling remotes owned by other teams — the reason the contract between host and remote has to be boring and stable.",
              "ro": "Remote-uri paralele deținute de alte echipe — motivul pentru care contractul host–remote trebuie să fie plictisitor și stabil."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Shared",
          "ro": "Comun"
        },
        "nodes": [
          {
            "label": {
              "en": "Nx monorepo libs",
              "ro": "Librării în monorepo Nx"
            },
            "note": {
              "en": "One dependency graph, enforced boundaries, affected-only builds. Nx is what keeps a shared repo from becoming a shared mess.",
              "ro": "Un singur graf de dependențe, granițe impuse, build doar pe ce s-a schimbat. Nx e ce ține un repo comun să nu devină o harababură comună."
            }
          },
          {
            "label": {
              "en": "Web Components + Storybook",
              "ro": "Web Components + Storybook"
            },
            "note": {
              "en": "Framework-agnostic components so non-Angular consumers can use them, documented so nobody has to read the source.",
              "ro": "Componente agnostice de framework, ca să le poată folosi și consumatori non-Angular, documentate ca nimeni să nu fie obligat să citească sursa."
            }
          },
          {
            "label": "i18next",
            "note": {
              "en": "Localisation for campaign content, which is authored per organisation rather than shipped with the build.",
              "ro": "Localizare pentru conținutul campaniilor, scris pe organizație, nu livrat cu buildul."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Backend",
          "ro": "Backend"
        },
        "nodes": [
          {
            "label": "NestJS APIs",
            "note": {
              "en": "Campaign, recipient and completion services; the frontend treats completion as a stream, not a nightly report.",
              "ro": "Servicii de campanii, destinatari și finalizare; frontendul tratează finalizarea ca flux, nu ca raport nocturn."
            }
          }
        ]
      }
    ],
    "demoNote": {
      "en": "The wizard, rebuilt anonymised: four steps, overlapping recipient groups resolved into a single count, and a completion ring once you launch.",
      "ro": "Wizardul, refăcut anonimizat: patru pași, grupuri de destinatari suprapuse rezolvate într-un singur total și un inel de finalizare după lansare."
    }
  },
  "mtd": {
    "tags": [
      "Angular",
      "Ag-Grid",
      "Angular Material",
      "Data-dense UI"
    ],
    "context": [
      {
        "en": "The tool manages software updates for vehicles across five Volkswagen Group brands — Volkswagen, Seat, Porsche, Cupra, Bentley. I owned the entire frontend end-to-end as the only frontend engineer on it.",
        "ro": "Tool-ul gestionează update-urile software pentru vehicule din cinci mărci Volkswagen Group — Volkswagen, Seat, Porsche, Cupra, Bentley. Am deținut tot frontendul, ca singur inginer frontend."
      },
      {
        "en": "That meant working directly with backend developers on data flow and translating stakeholder requirements into shipped screens, without a designer or a second pair of frontend hands.",
        "ro": "Asta a însemnat lucru direct cu dezvoltatorii backend pe fluxul de date și traducerea cerințelor din business în ecrane livrate, fără designer și fără a doua pereche de mâini pe frontend."
      }
    ],
    "challenge": [
      {
        "en": "Everything here is data-dense and consequential. An operator is looking at thousands of rows of vehicle, version and rollout state, and a wrong action reaches real cars.",
        "ro": "Totul aici e dens în date și are consecințe. Un operator se uită la mii de rânduri de vehicule, versiuni și stări de lansare, iar o acțiune greșită ajunge la mașini reale."
      },
      {
        "en": "So the interface has to make state legible at a glance — what is live, what is staged, what is held — and stay fast while doing it.",
        "ro": "Deci interfața trebuie să facă starea lizibilă din prima privire — ce e live, ce e pregătit, ce e blocat — și să rămână rapidă în timp ce face asta."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Data-dense operations UI",
          "ro": "UI dens de operațiuni"
        },
        "body": {
          "en": "Ag-Grid and ngx-datatable views over vehicle and rollout data, with Angular Material and Bootstrap for the surrounding shell.",
          "ro": "Vederi Ag-Grid și ngx-datatable peste datele de vehicule și lansări, cu Angular Material și Bootstrap pentru restul interfeței."
        }
      },
      {
        "title": {
          "en": "Five-marque support",
          "ro": "Suport pentru cinci mărci"
        },
        "body": {
          "en": "One tool covering five Volkswagen Group brands, each with its own model range and rollout rules.",
          "ro": "Un singur tool pentru cinci mărci Volkswagen Group, fiecare cu gama și regulile ei de lansare."
        }
      },
      {
        "title": {
          "en": "Direct backend collaboration",
          "ro": "Colaborare directă cu backendul"
        },
        "body": {
          "en": "Shaped the data flow with backend developers rather than consuming whatever arrived.",
          "ro": "Am modelat fluxul de date împreună cu dezvoltatorii backend, în loc să consum ce venea."
        }
      },
      {
        "title": {
          "en": "Full frontend handover",
          "ro": "Predare completă a frontendului"
        },
        "body": {
          "en": "Defined the role, interviewed and selected the incoming developer, and onboarded them for zero-disruption continuity.",
          "ro": "Am definit rolul, am intervievat și selectat dezvoltatorul care a preluat, apoi l-am onboardat pentru continuitate fără întreruperi."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Marques served",
          "ro": "Mărci deservite"
        },
        "before": "—",
        "after": "5",
        "note": {
          "en": "Volkswagen, Seat, Porsche, Cupra, Bentley.",
          "ro": "Volkswagen, Seat, Porsche, Cupra, Bentley."
        }
      },
      {
        "label": {
          "en": "Frontend team size",
          "ro": "Mărimea echipei frontend"
        },
        "before": "1",
        "after": "1",
        "note": {
          "en": "Sole frontend engineer for the full engagement — spec to shipped.",
          "ro": "Singur inginer frontend pe toată durata — de la spec la livrare."
        }
      },
      {
        "label": {
          "en": "Handover",
          "ro": "Predare"
        },
        "before": {
          "en": "single point of failure",
          "ro": "punct unic de eșec"
        },
        "after": {
          "en": "onboarded successor",
          "ro": "succesor onboardat"
        },
        "note": {
          "en": "Role defined, candidate selected, continuity kept.",
          "ro": "Rol definit, candidat selectat, continuitate păstrată."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Being the only frontend means owning the questions too",
          "ro": "Să fii singurul pe frontend înseamnă să deții și întrebările"
        },
        "body": {
          "en": "There was nobody to hand an ambiguity to. Going to the stakeholder directly was faster than guessing, every single time.",
          "ro": "Nu aveam cui să pasez o ambiguitate. Să merg direct la stakeholder a fost mai rapid decât să ghicesc, de fiecare dată."
        }
      },
      {
        "title": {
          "en": "Leaving well is part of the job",
          "ro": "Să pleci bine face parte din job"
        },
        "body": {
          "en": "Hiring and onboarding my own replacement was the difference between a contract ending and a project stalling.",
          "ro": "Să recrutez și să onboardez propriul înlocuitor a fost diferența dintre un contract care se încheie și un proiect care se blochează."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Operators",
          "ro": "Operatori"
        },
        "nodes": [
          {
            "label": {
              "en": "Rollout console",
              "ro": "Consolă de lansare"
            },
            "note": {
              "en": "The screen an operator lives in: filter by marque, inspect a model, advance or hold a rollout.",
              "ro": "Ecranul în care trăiește operatorul: filtrează pe marcă, inspectează un model, avansează sau blochează o lansare."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Frontend",
          "ro": "Frontend"
        },
        "nodes": [
          {
            "label": "Ag-Grid",
            "note": {
              "en": "Virtualised grids for the large datasets — sorting, filtering and column state that survive a page reload.",
              "ro": "Griduri virtualizate pentru seturi mari de date — sortare, filtrare și stare de coloane care supraviețuiesc unui reload."
            }
          },
          {
            "label": "ngx-datatable",
            "note": {
              "en": "Lighter tabular views where a full grid would be overkill.",
              "ro": "Vederi tabelare mai ușoare, acolo unde un grid complet ar fi exagerat."
            }
          },
          {
            "label": {
              "en": "Material + Bootstrap shell",
              "ro": "Shell Material + Bootstrap"
            },
            "note": {
              "en": "Navigation, dialogs and forms around the data views.",
              "ro": "Navigare, dialoguri și formulare în jurul vederilor de date."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Data",
          "ro": "Date"
        },
        "nodes": [
          {
            "label": {
              "en": "Update service",
              "ro": "Serviciu de update"
            },
            "note": {
              "en": "Version, campaign and rollout state per model; the frontend renders state, it never invents it.",
              "ro": "Versiune, campanie și stare de lansare pe model; frontendul afișează starea, nu o inventează niciodată."
            }
          },
          {
            "label": {
              "en": "Fleet data",
              "ro": "Date de flotă"
            },
            "note": {
              "en": "Vehicle counts per marque and model, which is what turns a percentage into a number of real cars.",
              "ro": "Numărul de vehicule pe marcă și model — asta transformă un procent în număr de mașini reale."
            }
          }
        ]
      }
    ],
    "demoNote": {
      "en": "An anonymised rollout console — five marques, sortable columns, live rollout bars. The real tool is under NDA; this is its shape, not its data.",
      "ro": "O consolă de lansare anonimizată — cinci mărci, coloane sortabile, bare de lansare live. Tool-ul real e sub NDA; asta e forma lui, nu datele lui."
    }
  },
  "she": {
    "tags": [
      "Angular",
      "Nx",
      "Angular Material",
      "SCSS"
    ],
    "context": [
      {
        "en": "The client needed a solution for managing tax reports, integrating closely with backend teams so the data flow stayed seamless. I also ran the client meetings where requirements were gathered.",
        "ro": "Clientul avea nevoie de o soluție pentru gestionarea rapoartelor fiscale, integrată strâns cu echipele de backend, pentru un flux de date fără fricțiune. Am condus și întâlnirile cu clientul, unde se strângeau cerințele."
      },
      {
        "en": "Several frontend applications lived in one Nx monorepo, sharing a component layer I designed.",
        "ro": "Mai multe aplicații frontend trăiau în același monorepo Nx, împărțind un strat de componente proiectat de mine."
      }
    ],
    "challenge": [
      {
        "en": "Tax reporting is repetitive in structure and unforgiving in detail. Building each screen by hand would have been slow and inconsistent; generating them needed components predictable enough to generate against.",
        "ro": "Raportarea fiscală e repetitivă în structură și neiertătoare în detalii. Construirea manuală a fiecărui ecran ar fi fost lentă și inconsecventă; generarea lor cerea componente suficient de previzibile ca să poți genera pe baza lor."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Tax-report management",
          "ro": "Management de rapoarte fiscale"
        },
        "body": {
          "en": "The client-facing flow for creating, reviewing and filing reports, integrated closely with backend services.",
          "ro": "Fluxul pentru client de creare, verificare și depunere a rapoartelor, integrat strâns cu serviciile de backend."
        }
      },
      {
        "title": {
          "en": "Nx multi-app monorepo",
          "ro": "Monorepo Nx cu mai multe aplicații"
        },
        "body": {
          "en": "Multiple frontend applications sharing one dependency graph and one component layer.",
          "ro": "Mai multe aplicații frontend care împart un graf de dependențe și un strat de componente."
        }
      },
      {
        "title": {
          "en": "Components for code generation",
          "ro": "Componente pentru generare de cod"
        },
        "body": {
          "en": "Reusable Angular Material + vanilla SCSS components designed to be assembled by a code-generation tool.",
          "ro": "Componente reutilizabile Angular Material + SCSS vanilla, proiectate ca să fie asamblate de un tool de generare de cod."
        }
      },
      {
        "title": {
          "en": "Client-facing requirements work",
          "ro": "Lucru direct cu clientul pe cerințe"
        },
        "body": {
          "en": "Led the meetings that kept delivery aligned with what the business actually needed.",
          "ro": "Am condus întâlnirile care au ținut livrarea aliniată cu ce avea nevoie businessul."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Apps in the monorepo",
          "ro": "Aplicații în monorepo"
        },
        "before": {
          "en": "separate repos",
          "ro": "repo-uri separate"
        },
        "after": {
          "en": "one Nx graph",
          "ro": "un graf Nx"
        },
        "note": {
          "en": "Shared libs, enforced boundaries, affected-only builds.",
          "ro": "Librării comune, granițe impuse, build doar pe ce s-a schimbat."
        }
      },
      {
        "label": {
          "en": "New screen delivery",
          "ro": "Livrare de ecrane noi"
        },
        "before": {
          "en": "hand-written",
          "ro": "scrise de mână"
        },
        "after": {
          "en": "generated + reviewed",
          "ro": "generate + revizuite"
        },
        "note": {
          "en": "Codegen assembled the scaffold; humans reviewed the details.",
          "ro": "Codegenul construia scheletul; oamenii revizuiau detaliile."
        }
      },
      {
        "label": {
          "en": "Requirements loop",
          "ro": "Ciclul de cerințe"
        },
        "before": {
          "en": "relayed",
          "ro": "transmise indirect"
        },
        "after": {
          "en": "direct",
          "ro": "direct"
        },
        "note": {
          "en": "I ran the client meetings myself.",
          "ro": "Am condus personal întâlnirile cu clientul."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Generation forces good components",
          "ro": "Generarea forțează componente bune"
        },
        "body": {
          "en": "You cannot generate against a component with special cases. Designing for codegen made the manual code better too.",
          "ro": "Nu poți genera pe baza unei componente plină de cazuri speciale. Proiectarea pentru codegen a făcut și codul manual mai bun."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Apps",
          "ro": "Aplicații"
        },
        "nodes": [
          {
            "label": {
              "en": "Client tax reporting",
              "ro": "Raportare fiscală client"
            },
            "note": {
              "en": "The main deliverable: report lifecycle from draft to filed.",
              "ro": "Livrabilul principal: ciclul de viață al raportului, din draft până la depus."
            }
          },
          {
            "label": {
              "en": "Internal tools",
              "ro": "Unelte interne"
            },
            "note": {
              "en": "Sibling apps in the same monorepo, sharing the component layer.",
              "ro": "Aplicații paralele în același monorepo, care împart stratul de componente."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Shared",
          "ro": "Comun"
        },
        "nodes": [
          {
            "label": {
              "en": "UI component lib",
              "ro": "Librărie de componente UI"
            },
            "note": {
              "en": "Angular Material plus vanilla SCSS, deliberately free of special cases so a generator could compose it.",
              "ro": "Angular Material plus SCSS vanilla, intenționat fără cazuri speciale, ca un generator să le poată compune."
            }
          },
          {
            "label": {
              "en": "Codegen tool",
              "ro": "Tool de codegen"
            },
            "note": {
              "en": "Consumed those components to scaffold new screens, which is where the delivery speed came from.",
              "ro": "Consuma acele componente ca să genereze ecrane noi — de acolo a venit viteza de livrare."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Backend",
          "ro": "Backend"
        },
        "nodes": [
          {
            "label": {
              "en": "Reporting services",
              "ro": "Servicii de raportare"
            },
            "note": {
              "en": "Close integration was the point: the frontend had to reflect filing state exactly, with no local guesses.",
              "ro": "Integrarea strânsă era esențială: frontendul trebuia să reflecte exact starea depunerii, fără presupuneri locale."
            }
          }
        ]
      }
    ],
    "demoNote": {
      "en": "Three apps in one monorepo, a shared component layer, and report generation — the workflow, anonymised.",
      "ro": "Trei aplicații într-un monorepo, un strat de componente comun și generarea rapoartelor — fluxul, anonimizat."
    }
  },
  "be": {
    "tags": [
      "Angular 17",
      "Angular Material",
      "Bootstrap 5",
      "Drag & drop"
    ],
    "context": [
      {
        "en": "I built financial applications for a leading Romanian bank: a financial-planning tool, and a drag-and-drop PDF generator that streamlined report creation for banking and investment professionals.",
        "ro": "Am construit aplicații financiare pentru o bancă mare din România: un tool de planificare financiară și un generator de PDF cu drag & drop, care a simplificat crearea rapoartelor pentru profesioniștii din bancă și investiții."
      },
      {
        "en": "Working with backend and business teams, we set milestones together and shipped inside strict deadlines.",
        "ro": "Lucrând cu echipele de backend și de business, am stabilit împreună milestone-urile și am livrat în termene strânse."
      }
    ],
    "challenge": [
      {
        "en": "Advisors were assembling client reports by hand, which is slow and inconsistent — two advisors, two documents, same client situation.",
        "ro": "Consultanții asamblau rapoartele pentru clienți manual, ceea ce e lent și inconsecvent — doi consultanți, două documente, aceeași situație a clientului."
      },
      {
        "en": "The fix had to feel like arranging a document, not filling in a form, while producing output a bank is willing to put its name on.",
        "ro": "Soluția trebuia să se simtă ca aranjarea unui document, nu ca completarea unui formular, dar să producă un rezultat pe care o bancă e dispusă să și-l asume."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Drag-and-drop PDF generator",
          "ro": "Generator PDF cu drag & drop"
        },
        "body": {
          "en": "Advisors compose a report from blocks and see the document take shape as they arrange it.",
          "ro": "Consultanții compun raportul din blocuri și văd documentul luând formă în timp ce îl aranjează."
        }
      },
      {
        "title": {
          "en": "Financial-planning tool",
          "ro": "Tool de planificare financiară"
        },
        "body": {
          "en": "The modelling side that feeds those reports.",
          "ro": "Partea de modelare care alimentează acele rapoarte."
        }
      },
      {
        "title": {
          "en": "Responsive banking UI",
          "ro": "UI bancar responsiv"
        },
        "body": {
          "en": "Modern interfaces on Angular 17 with Angular Material and Bootstrap 5.",
          "ro": "Interfețe moderne pe Angular 17, cu Angular Material și Bootstrap 5."
        }
      },
      {
        "title": {
          "en": "Milestone-driven delivery",
          "ro": "Livrare pe milestone-uri"
        },
        "body": {
          "en": "Partnered with backend and business teams to set milestones and ship within strict deadlines.",
          "ro": "Am colaborat cu echipele de backend și business pentru stabilirea milestone-urilor și livrare în termene strânse."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Report assembly",
          "ro": "Asamblarea raportului"
        },
        "before": {
          "en": "manual",
          "ro": "manuală"
        },
        "after": {
          "en": "composed from blocks",
          "ro": "compusă din blocuri"
        },
        "note": {
          "en": "The generator streamlined report creation for advisors.",
          "ro": "Generatorul a simplificat crearea rapoartelor pentru consultanți."
        }
      },
      {
        "label": {
          "en": "Output consistency",
          "ro": "Consecvența rezultatului"
        },
        "before": {
          "en": "advisor-dependent",
          "ro": "depinde de consultant"
        },
        "after": {
          "en": "templated",
          "ro": "pe șablon"
        },
        "note": {
          "en": "Same blocks, same structure, every client.",
          "ro": "Aceleași blocuri, aceeași structură, pentru fiecare client."
        }
      },
      {
        "label": {
          "en": "Delivery",
          "ro": "Livrare"
        },
        "before": "—",
        "after": {
          "en": "on deadline",
          "ro": "la termen"
        },
        "note": {
          "en": "Milestones set jointly with backend and business.",
          "ro": "Milestone-uri stabilite împreună cu backendul și businessul."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Direct manipulation beats forms",
          "ro": "Manipularea directă bate formularele"
        },
        "body": {
          "en": "Once advisors could arrange the document instead of describing it, training more or less stopped being a topic.",
          "ro": "Din momentul în care consultanții puteau aranja documentul în loc să îl descrie, trainingul a încetat aproape complet să fie o discuție."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Advisor",
          "ro": "Consultant"
        },
        "nodes": [
          {
            "label": {
              "en": "Report composer",
              "ro": "Compozitor de raport"
            },
            "note": {
              "en": "Block palette on the left, document order in the middle, live preview on the right — arrange, do not describe.",
              "ro": "Paleta de blocuri în stânga, ordinea documentului în mijloc, previzualizare live în dreapta — aranjezi, nu descrii."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Frontend",
          "ro": "Frontend"
        },
        "nodes": [
          {
            "label": {
              "en": "Drag & drop engine",
              "ro": "Motor drag & drop"
            },
            "note": {
              "en": "Block ordering and reordering as first-class state, so the preview and the PDF always agree.",
              "ro": "Ordinea și reordonarea blocurilor ca stare de prim rang, ca previzualizarea și PDF-ul să fie mereu de acord."
            }
          },
          {
            "label": {
              "en": "Planning models",
              "ro": "Modele de planificare"
            },
            "note": {
              "en": "The financial-planning tool that produces the numbers the report blocks display.",
              "ro": "Tool-ul de planificare financiară care produce cifrele afișate de blocurile raportului."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Output",
          "ro": "Rezultat"
        },
        "nodes": [
          {
            "label": {
              "en": "PDF pipeline",
              "ro": "Pipeline PDF"
            },
            "note": {
              "en": "Renders the composed layout into a bank-branded document, which is where consistency stops being optional.",
              "ro": "Transformă layoutul compus într-un document cu brandul băncii — aici consecvența nu mai e opțională."
            }
          }
        ]
      }
    ],
    "demoNote": {
      "en": "Add blocks, reorder them, watch the PDF preview follow. Same interaction model as the real generator, without the bank's branding.",
      "ro": "Adaugă blocuri, reordonează-le, urmărește previzualizarea PDF. Același model de interacțiune ca generatorul real, fără brandul băncii."
    }
  },
  "dobby": {
    "tags": [
      "Angular 20",
      "Node",
      "SQLite",
      "Microsoft sign-in",
      "Azure DevOps"
    ],
    "context": [
      {
        "en": "Lunch at the office is catered. Every week the caterer sends the menu as an Excel file, a few hundred people have to choose from it for five days, and someone has to send the totals back on time.",
        "ro": "Prânzul la birou vine de la o firmă de catering. În fiecare săptămână, meniul sosește ca fișier Excel, câteva sute de oameni trebuie să aleagă din el pentru cinci zile, iar cineva trebuie să trimită totalurile înapoi la timp."
      },
      {
        "en": "I built Dobby around that loop. Admins upload the caterer’s file as it is; employees sign in with their work Microsoft account and pick soup, main course or special, salad and extra for each day; the week locks on schedule and exports straight back into the format the caterer expects.",
        "ro": "Am construit Dobby în jurul acestei bucle. Adminii încarcă fișierul de la catering exact cum vine; angajații intră cu contul Microsoft de serviciu și aleg ciorbă, fel principal sau special, salată și extra pentru fiecare zi; săptămâna se închide la timp și se exportă direct în formatul pe care îl așteaptă firma de catering."
      }
    ],
    "challenge": [
      {
        "en": "The input is a human-made spreadsheet. Categories are marked by bold cells, dates live in the file name, and the same menu sometimes arrives twice. The import has to understand the file the caterer actually sends, not the one we wish they sent.",
        "ro": "Datele de intrare sunt un tabel făcut de om. Categoriile sunt marcate cu celule bold, datele stau în numele fișierului, iar același meniu vine uneori de două ori. Importul trebuie să înțeleagă fișierul pe care îl trimite firma de catering, nu pe cel pe care ni l-am dori."
      },
      {
        "en": "And the rules are social, not technical: weeks lock, but some people need an exception; plans change, so a meal you will not eat should go to someone who will; guests and interview candidates eat too, without accounts.",
        "ro": "Iar regulile sunt sociale, nu tehnice: săptămânile se închid, dar unii au nevoie de o excepție; planurile se schimbă, deci o masă pe care n-o mănânci ar trebui să ajungă la cineva care o mănâncă; și invitații sau candidații la interviu mănâncă, fără conturi."
      }
    ],
    "built": [
      {
        "title": {
          "en": "An import that reads the real file",
          "ro": "Un import care citește fișierul real"
        },
        "body": {
          "en": "Excel menus parsed with bold cells as categories and a heuristic fallback, dates from the file name, duplicates caught by file hash; two menu formats supported side by side.",
          "ro": "Meniuri Excel citite cu celulele bold drept categorii și o euristică de rezervă, date din numele fișierului, duplicate prinse după hash-ul fișierului; două formate de meniu suportate în paralel."
        }
      },
      {
        "title": {
          "en": "A week you pick from",
          "ro": "O săptămână din care alegi"
        },
        "body": {
          "en": "Current, next and last week as day cards; a day-by-day picker; week locking with per-person unlock overrides.",
          "ro": "Săptămâna curentă, următoarea și cea trecută ca fișe pe zile; alegere zi cu zi; închiderea săptămânii, cu deblocări individuale."
        }
      },
      {
        "title": {
          "en": "Pass the meal",
          "ro": "Pasează masa"
        },
        "body": {
          "en": "Can’t make it? Offer your meal to anyone or to a named colleague, who claims it in one tap — so a meal someone cannot eat goes to someone who will.",
          "ro": "Nu ajungi? Îți oferi masa oricui sau unui coleg anume, care o revendică dintr-o atingere — așa o masă pe care cineva n-o poate mânca ajunge la cineva care o mănâncă."
        }
      },
      {
        "title": {
          "en": "Guests without accounts",
          "ro": "Invitați fără cont"
        },
        "body": {
          "en": "Tokenised invite links let visitors and interview candidates pick meals; an admin confirms or rejects, and confirmed guests count in the totals.",
          "ro": "Linkuri de invitație cu token permit vizitatorilor și candidaților la interviu să-și aleagă mesele; un admin confirmă sau respinge, iar invitații confirmați intră în totaluri."
        }
      },
      {
        "title": {
          "en": "An admin panel that closes the loop",
          "ro": "Un panou de admin care închide bucla"
        },
        "body": {
          "en": "Upload, statistics per day and person, exports for the caterer, ordering on someone’s behalf, feedback inbox and an email to everyone when the menu is ready.",
          "ro": "Încărcare, statistici pe zi și pe persoană, exporturi pentru catering, comenzi în numele cuiva, inbox de feedback și un email către toți când meniul e gata."
        }
      },
      {
        "title": {
          "en": "Several offices, one app",
          "ro": "Mai multe birouri, o singură aplicație"
        },
        "body": {
          "en": "Locations added later as a migration on live data: location admins see their office, a super admin manages offices, assigns people, can view the app as any user, and backs it up.",
          "ro": "Locațiile au fost adăugate ulterior, ca migrare pe date live: adminii de locație își văd biroul, un super admin administrează birourile, alocă oamenii, poate vedea aplicația ca orice utilizator și face backup."
        }
      },
      {
        "title": {
          "en": "Reviews, feedback, onboarding",
          "ro": "Recenzii, feedback, onboarding"
        },
        "body": {
          "en": "Star reviews per dish with a public anonymised page, a feedback form and a six-step in-app tutorial.",
          "ro": "Recenzii cu stele pentru fiecare fel, cu o pagină publică anonimizată, un formular de feedback și un tutorial de șase pași în aplicație."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Daily users",
          "ro": "Utilizatori zilnici"
        },
        "before": "—",
        "after": "~250",
        "note": {
          "en": "Employees ordering lunch every working day.",
          "ro": "Angajați care își comandă prânzul în fiecare zi lucrătoare."
        }
      },
      {
        "label": {
          "en": "Weekly order for the caterer",
          "ro": "Comanda săptămânală pentru catering"
        },
        "before": "—",
        "after": {
          "en": "one export",
          "ro": "un export"
        },
        "note": {
          "en": "Totals per day and dish, in the caterer’s format.",
          "ro": "Totaluri pe zi și pe fel, în formatul firmei de catering."
        }
      },
      {
        "label": {
          "en": "Automated tests",
          "ro": "Teste automate"
        },
        "before": "—",
        "after": "~240",
        "note": {
          "en": "API tests with Jest and Supertest, component tests with Jasmine.",
          "ro": "Teste de API cu Jest și Supertest, teste de componente cu Jasmine."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Import the file people already send",
          "ro": "Importă fișierul pe care oamenii îl trimit deja"
        },
        "body": {
          "en": "The caterer’s spreadsheet is the source of truth, so the import reads it as it arrives — bold cells, dates in the file name — instead of asking anyone to change how they work.",
          "ro": "Tabelul firmei de catering e sursa de adevăr, așa că importul îl citește exact cum vine — celule bold, date în numele fișierului — în loc să ceară cuiva să-și schimbe felul de lucru."
        }
      },
      {
        "title": {
          "en": "Design for plans that change",
          "ro": "Proiectează pentru planuri care se schimbă"
        },
        "body": {
          "en": "Weeks lock so the caterer gets a firm order, but life does not lock. Passing meals, per-person unlocks and ordering on someone’s behalf all exist for the same reason.",
          "ro": "Săptămânile se închid ca firma de catering să primească o comandă fermă, dar viața nu se închide. Pasarea meselor, deblocările individuale și comenzile în numele cuiva există toate din același motiv."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Clients",
          "ro": "Clienți"
        },
        "nodes": [
          {
            "label": {
              "en": "Employee app",
              "ro": "Aplicația angajatului"
            },
            "note": {
              "en": "Angular 20 with signals and lazy routes: weeks, picker, passed meals, reviews, tutorial, in Romanian and English.",
              "ro": "Angular 20 cu signals și rute lazy: săptămâni, alegere, mese pasate, recenzii, tutorial, în română și engleză."
            }
          },
          {
            "label": {
              "en": "Admin panel",
              "ro": "Panoul de admin"
            },
            "note": {
              "en": "Upload, weeks, statistics, exports, guests, email, feedback; super-admin tools for offices and backups.",
              "ro": "Încărcare, săptămâni, statistici, exporturi, invitați, email, feedback; unelte de super admin pentru birouri și backupuri."
            }
          },
          {
            "label": {
              "en": "Guest page",
              "ro": "Pagina de invitat"
            },
            "note": {
              "en": "A public, token-based page for people without an account.",
              "ro": "O pagină publică, pe bază de token, pentru cei fără cont."
            }
          }
        ]
      },
      {
        "title": "API",
        "nodes": [
          {
            "label": "Node + Express",
            "note": {
              "en": "89 route handlers across 13 routers, documented in Swagger.",
              "ro": "89 de handlere în 13 routere, documentate în Swagger."
            }
          },
          {
            "label": {
              "en": "Microsoft sign-in",
              "ro": "Autentificare Microsoft"
            },
            "note": {
              "en": "Work accounts only; people imported in advance are linked on first sign-in.",
              "ro": "Doar conturi de serviciu; persoanele importate dinainte sunt legate la prima autentificare."
            }
          },
          {
            "label": {
              "en": "Excel in, Excel out",
              "ro": "Excel la intrare, Excel la ieșire"
            },
            "note": {
              "en": "Menu parsing on upload and exports for the caterer, statistics, reviews and feedback.",
              "ro": "Citirea meniului la încărcare și exporturi pentru catering, statistici, recenzii și feedback."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Data and delivery",
          "ro": "Date și livrare"
        },
        "nodes": [
          {
            "label": "SQLite (WAL)",
            "note": {
              "en": "Plain SQL, sixteen tables, migrations by table rebuild — enough for a few hundred people, and one file to back up.",
              "ro": "SQL simplu, șaisprezece tabele, migrări prin reconstruirea tabelelor — suficient pentru câteva sute de oameni și un singur fișier de salvat."
            }
          },
          {
            "label": {
              "en": "Pipeline",
              "ro": "Pipeline"
            },
            "note": {
              "en": "Docker images built in Azure DevOps, pushed to a registry, deployed to a stage server provisioned with Ansible, Cloudflare cache purged.",
              "ro": "Imagini Docker construite în Azure DevOps, urcate într-un registru, livrate pe un server configurat cu Ansible, cu golirea cache-ului Cloudflare."
            }
          }
        ]
      }
    ],
    "demoNote": null
  },
  "horae": {
    "live": {
      "url": "https://demo.test.horae.ca",
      "user": "demo@horae.ca",
      "pass": "HoraeDemo2026!"
    },
    "tags": [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Multi-tenant",
      "White-label",
      "Real-time",
      "RBAC"
    ],
    "context": [
      {
        "en": "Horae is the largest thing I have built alone. It runs the day of a confectionery business end to end: recipes and costing, production tasks, stock with FIFO lots, orders, delivery notes, transfers between locations, equipment and analytics. Acadeea, the first customer, is now simply the flagship tenant — one organisation among many.",
        "ro": "Horae e cel mai mare lucru construit de mine singur. Acoperă ziua unei cofetării cap-coadă: rețete și costuri, taskuri de producție, stoc cu loturi FIFO, comenzi, avize de livrare, transferuri între locații, echipamente și analize. Acadeea, primul client, e acum pur și simplu tenantul principal — o organizație între multe altele."
      },
      {
        "en": "One NestJS + Prisma + PostgreSQL backend owns all business logic; four thin clients consume the same REST + WebSocket contract: a Next.js 16 admin web app, a native SwiftUI iOS app, a Kotlin/Compose Android app, and inbound webhooks from eBriza and WooCommerce. I designed it, built it, deploy it and operate it.",
        "ro": "Un singur backend NestJS + Prisma + PostgreSQL deține toată logica de business; patru clienți subțiri consumă același contract REST + WebSocket: o aplicație web de administrare în Next.js 16, o aplicație nativă SwiftUI pe iOS, o aplicație Android Kotlin/Compose și webhookuri de la eBriza și WooCommerce. Eu am proiectat-o, am construit-o, o deployez și o operez."
      }
    ],
    "challenge": [
      {
        "en": "Multi-tenancy is the part that has to be right on the first try. Around twenty-two data models carry an organisation id, and a single missed scope in a query is a data leak between two competing businesses — not a bug you patch politely.",
        "ro": "Multi-tenancy e partea care trebuie să fie corectă din prima. Vreo douăzeci și două de modele de date au un id de organizație, iar un singur scope ratat într-un query e o scurgere de date între două afaceri concurente — nu un bug pe care îl repari relaxat."
      },
      {
        "en": "On top of that: white-label branding per tenant, dynamic database-defined roles instead of hardcoded ones, real-time task and stock updates that reach the right organisation only, and the same domain re-implemented in TypeScript, Swift and Kotlin without the three drifting apart.",
        "ro": "Pe deasupra: branding white-label pe tenant, roluri dinamice definite în bază de date în loc de roluri hardcodate, actualizări în timp real de taskuri și stoc care ajung doar la organizația potrivită, și același domeniu reimplementat în TypeScript, Swift și Kotlin fără ca cele trei să se despartă în timp."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Tenant isolation in the data layer",
          "ro": "Izolarea tenantului în stratul de date"
        },
        "body": {
          "en": "A Prisma client extension driven by request-scoped AsyncLocalStorage injects the organisation id into every read and stamps it on every write, with per-org uniques replacing the old global ones and an enforcement level switch for rollout.",
          "ro": "O extensie de client Prisma alimentată de AsyncLocalStorage pe request injectează id-ul organizației în fiecare citire și îl aplică la fiecare scriere, cu unicități pe organizație în locul celor globale și un comutator de nivel de aplicare pentru lansare."
        }
      },
      {
        "title": {
          "en": "White-label per organisation",
          "ro": "White-label pe organizație"
        },
        "body": {
          "en": "Name, accent plus secondary and tertiary brand colors, font, logo set and app icon live on the tenant row; all clients derive their tints and chart colors from those three colors, with optional per-platform token overrides for tenants that want a fully custom look.",
          "ro": "Nume, accent plus culori secundare și terțiare, font, set de logouri și iconiță de aplicație stau pe rândul tenantului; toți clienții își derivă nuanțele și culorile de grafic din acele trei culori, cu suprascrieri opționale de tokenuri pe platformă pentru tenanții care vor un aspect complet propriu."
        }
      },
      {
        "title": {
          "en": "Production chain: recipe → task → stock",
          "ro": "Lanțul de producție: rețetă → task → stoc"
        },
        "body": {
          "en": "Recipes nest (a semi-preparat is a recipe), so cost is computed recursively; a task scales a recipe, draws raw materials down FIFO from stock lots, records exact lot attribution for traceability, and writes actual-versus-expected yield.",
          "ro": "Rețetele se cuibăresc (un semipreparat e o rețetă), deci costul se calculează recursiv; un task scalează o rețetă, consumă materia primă FIFO din loturi, înregistrează atribuirea exactă a lotului pentru trasabilitate și scrie randamentul real față de cel așteptat."
        }
      },
      {
        "title": {
          "en": "Dynamic roles, not hardcoded ones",
          "ro": "Roluri dinamice, nu hardcodate"
        },
        "body": {
          "en": "Authorization is CASL abilities computed from database-defined roles cloned per organisation, so a tenant can shape its own permission set; clients keep a permission map only to hide UI, never to enforce.",
          "ro": "Autorizarea sunt abilități CASL calculate din roluri definite în baza de date și clonate pe organizație, deci un tenant își poate modela propriul set de permisiuni; clienții țin o hartă de permisiuni doar pentru a ascunde UI, niciodată pentru a impune reguli."
        }
      },
      {
        "title": {
          "en": "Org-scoped real-time",
          "ro": "Timp real limitat la organizație"
        },
        "body": {
          "en": "Socket.IO rooms are scoped per organisation and per role, so task, stock and low-stock events reach exactly the people entitled to them — and an event with no resolvable organisation is dropped rather than broadcast.",
          "ro": "Camerele Socket.IO sunt limitate pe organizație și pe rol, deci evenimentele de task, stoc și stoc scăzut ajung exact la cine are dreptul — iar un eveniment fără organizație identificabilă e aruncat, nu difuzat."
        }
      },
      {
        "title": {
          "en": "Host routing with session handoff",
          "ro": "Rutare pe host cu transfer de sesiune"
        },
        "body": {
          "en": "Marketing sits on the apex domain, each organisation on its own subdomain; logging in on the apex mints a single-use handoff code that transfers the session to the tenant host.",
          "ro": "Partea de marketing stă pe domeniul principal, fiecare organizație pe propriul subdomeniu; autentificarea pe domeniul principal generează un cod de transfer de unică folosință care mută sesiunea pe hostul tenantului."
        }
      },
      {
        "title": {
          "en": "External order ingestion",
          "ro": "Preluarea comenzilor externe"
        },
        "body": {
          "en": "Per-integration webhooks from eBriza and WooCommerce land as external order rows, then map onto real orders through product mappings on an explicit sync step.",
          "ro": "Webhookuri per integrare de la eBriza și WooCommerce ajung ca rânduri de comenzi externe, apoi se mapează pe comenzi reale prin mapări de produse, la un pas de sincronizare explicit."
        }
      },
      {
        "title": {
          "en": "Release discipline for a solo operator",
          "ro": "Disciplină de release pentru un operator solo"
        },
        "body": {
          "en": "Release branches, conventional commits, Prisma migrations instead of destructive pushes, separate test and production environments across all four clients, and a curated Romanian changelog served from the API.",
          "ro": "Branch-uri de release, conventional commits, migrări Prisma în loc de push-uri distructive, medii separate de test și producție pe toți cei patru clienți și un changelog curatoriat în română, servit din API."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Clients on one contract",
          "ro": "Clienți pe un singur contract"
        },
        "before": "1",
        "after": "4",
        "note": {
          "en": "Next.js web, SwiftUI iOS, Compose Android, plus external integrations — all thin over the same REST + WebSocket API.",
          "ro": "Web Next.js, iOS SwiftUI, Android Compose, plus integrări externe — toate subțiri peste același API REST + WebSocket."
        }
      },
      {
        "label": {
          "en": "Tenancy model",
          "ro": "Model de tenancy"
        },
        "before": {
          "en": "single business",
          "ro": "o singură afacere"
        },
        "after": {
          "en": "multi-tenant",
          "ro": "multi-tenant"
        },
        "note": {
          "en": "~22 org-scoped models; the first customer became one tenant among many.",
          "ro": "~22 de modele limitate pe organizație; primul client a devenit un tenant între multe altele."
        }
      },
      {
        "label": {
          "en": "Tenant branding",
          "ro": "Branding pe tenant"
        },
        "before": {
          "en": "hardcoded theme",
          "ro": "temă hardcodată"
        },
        "after": {
          "en": "white-label",
          "ro": "white-label"
        },
        "note": {
          "en": "Colors, font, logos and app icon come from the organisation row.",
          "ro": "Culorile, fontul, logourile și iconița vin din rândul organizației."
        }
      },
      {
        "label": {
          "en": "Authorization",
          "ro": "Autorizare"
        },
        "before": {
          "en": "hardcoded roles",
          "ro": "roluri hardcodate"
        },
        "after": {
          "en": "DB-defined CASL",
          "ro": "CASL din baza de date"
        },
        "note": {
          "en": "Abilities computed per tenant; clients check abilities, not role names.",
          "ro": "Abilități calculate pe tenant; clienții verifică abilități, nu nume de roluri."
        }
      },
      {
        "label": {
          "en": "Schema changes",
          "ro": "Modificări de schemă"
        },
        "before": {
          "en": "destructive push",
          "ro": "push distructiv"
        },
        "after": {
          "en": "migrations",
          "ro": "migrări"
        },
        "note": {
          "en": "Both live environments baselined; deploys run migrations.",
          "ro": "Ambele medii live au fost baseline-uite; deployurile rulează migrări."
        }
      },
      {
        "label": {
          "en": "Team",
          "ro": "Echipă"
        },
        "before": "—",
        "after": "1",
        "note": {
          "en": "Backend, web, iOS, Android, infrastructure and operations.",
          "ro": "Backend, web, iOS, Android, infrastructură și operare."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Put tenancy in the data layer, not in the queries",
          "ro": "Pune tenancy-ul în stratul de date, nu în query-uri"
        },
        "body": {
          "en": "Every place a developer could forget the organisation filter is a place they eventually will. Moving it into a Prisma extension made isolation a property of the system instead of a habit.",
          "ro": "Fiecare loc în care un dezvoltator poate uita filtrul de organizație e un loc în care va uita cândva. Mutarea lui într-o extensie Prisma a făcut izolarea o proprietate a sistemului, nu un obicei."
        }
      },
      {
        "title": {
          "en": "Four clients means the contract is the product",
          "ro": "Patru clienți înseamnă că produsul e contractul"
        },
        "body": {
          "en": "Web, iOS and Android each re-implement their own models, so anything ambiguous in the API gets interpreted three different ways. Writing the contract down — and keeping the docs current — is cheaper than reconciling three interpretations later.",
          "ro": "Web, iOS și Android își reimplementează fiecare propriile modele, deci orice ambiguitate din API e interpretată în trei feluri. Scrierea contractului — și menținerea documentației la zi — e mai ieftină decât reconcilierea a trei interpretări mai târziu."
        }
      },
      {
        "title": {
          "en": "Speak the customer's language, literally",
          "ro": "Vorbește limba clientului, la propriu"
        },
        "body": {
          "en": "The domain vocabulary and the interface are Romanian, including the status names in the data model. Pastry chefs work with their hands busy; translating the tool into their words removed most of the training.",
          "ro": "Vocabularul domeniului și interfața sunt în română, inclusiv numele stărilor din modelul de date. Cofetarii lucrează cu mâinile ocupate; traducerea uneltei în cuvintele lor a eliminat aproape tot trainingul."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Clients",
          "ro": "Clienți"
        },
        "nodes": [
          {
            "label": {
              "en": "Web — Next.js 16",
              "ro": "Web — Next.js 16"
            },
            "note": {
              "en": "App Router with React 19: the full admin surface — recipes, tasks, stock, orders, transfers, analytics. Host-routed, so each organisation lives on its own subdomain while marketing stays on the apex.",
              "ro": "App Router cu React 19: toată suprafața de administrare — rețete, taskuri, stoc, comenzi, transferuri, analize. Rutată pe host, deci fiecare organizație stă pe propriul subdomeniu, iar marketingul rămâne pe domeniul principal."
            }
          },
          {
            "label": {
              "en": "iOS — SwiftUI",
              "ro": "iOS — SwiftUI"
            },
            "note": {
              "en": "A production-grade native app covering every domain, built for people working with their hands busy in a kitchen. Tokens in Keychain, real-time over the WebSocket channel.",
              "ro": "O aplicație nativă completă, care acoperă toate domeniile, făcută pentru oameni care lucrează cu mâinile ocupate în bucătărie. Tokenuri în Keychain, timp real prin canalul WebSocket."
            }
          },
          {
            "label": {
              "en": "Android — Compose",
              "ro": "Android — Compose"
            },
            "note": {
              "en": "Kotlin and Jetpack Compose, covering almost every domain; a few admin screens stay web-only. Tokens in encrypted preferences; it consumes exactly the same REST contract.",
              "ro": "Kotlin și Jetpack Compose, acoperă aproape toate domeniile; câteva ecrane de administrare rămân doar pe web. Tokenuri în preferințe criptate; consumă exact același contract REST."
            }
          },
          {
            "label": {
              "en": "Integrations",
              "ro": "Integrări"
            },
            "note": {
              "en": "eBriza and WooCommerce push orders in through per-integration webhooks; they land as external order rows and become real orders on an explicit sync.",
              "ro": "eBriza și WooCommerce trimit comenzi prin webhookuri per integrare; acestea ajung ca rânduri de comenzi externe și devin comenzi reale la o sincronizare explicită."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Contract",
          "ro": "Contract"
        },
        "nodes": [
          {
            "label": {
              "en": "REST /api/v1",
              "ro": "REST /api/v1"
            },
            "note": {
              "en": "JSON, paginated lists, one standard error body with a correlation id, documented in Swagger and exported as an OpenAPI spec. Every client is thin over this.",
              "ro": "JSON, liste paginate, un singur corp standard de eroare cu id de corelare, documentat în Swagger și exportat ca specificație OpenAPI. Fiecare client e subțire peste asta."
            }
          },
          {
            "label": {
              "en": "Auth + handoff",
              "ro": "Auth + handoff"
            },
            "note": {
              "en": "RS256 access tokens carrying the organisation, opaque refresh tokens with rotation, and a single-use handoff code that moves a session from the apex domain to the tenant subdomain.",
              "ro": "Tokenuri de acces RS256 care conțin organizația, tokenuri de refresh opace cu rotație și un cod de transfer de unică folosință care mută sesiunea de pe domeniul principal pe subdomeniul tenantului."
            }
          },
          {
            "label": {
              "en": "Socket.IO /ws",
              "ro": "Socket.IO /ws"
            },
            "note": {
              "en": "Org- and role-scoped rooms for task, stock, low-stock and activity events. An event that cannot resolve its organisation is dropped rather than leaked.",
              "ro": "Camere limitate pe organizație și rol pentru evenimente de task, stoc, stoc scăzut și activitate. Un eveniment care nu își poate identifica organizația e aruncat, nu scurs."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Backend",
          "ro": "Backend"
        },
        "nodes": [
          {
            "label": {
              "en": "NestJS modules",
              "ro": "Module NestJS"
            },
            "note": {
              "en": "Recipes and pricing, tasks, stock, orders and deliveries, locations and transfers, equipment, analytics, organisations, integrations — one module per domain, all business logic here and nowhere else.",
              "ro": "Rețete și prețuri, taskuri, stoc, comenzi și livrări, locații și transferuri, echipamente, analize, organizații, integrări — un modul pe domeniu, toată logica de business aici și nicăieri altundeva."
            }
          },
          {
            "label": {
              "en": "Tenant extension",
              "ro": "Extensie de tenant"
            },
            "note": {
              "en": "The heart of the isolation: a Prisma extension over request-scoped AsyncLocalStorage that injects the organisation into reads and stamps it on writes, with a configurable enforcement level.",
              "ro": "Inima izolării: o extensie Prisma peste AsyncLocalStorage pe request, care injectează organizația în citiri și o aplică la scrieri, cu nivel de aplicare configurabil."
            }
          },
          {
            "label": {
              "en": "CASL abilities",
              "ro": "Abilități CASL"
            },
            "note": {
              "en": "Abilities built from database-defined roles, cached briefly per role, checked in route guards. Administrators short-circuit to manage-all; everyone else is data.",
              "ro": "Abilități construite din roluri definite în baza de date, cache-uite scurt pe rol, verificate în guards. Administratorii sar direct la manage-all; restul e configurație în date."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Data",
          "ro": "Date"
        },
        "nodes": [
          {
            "label": {
              "en": "PostgreSQL + Prisma",
              "ro": "PostgreSQL + Prisma"
            },
            "note": {
              "en": "Around twenty-two org-scoped models: recipes and versions, tasks and status history, stock lots and movements, orders and delivery notes, locations and transfers, equipment. Schema changes ship as migrations.",
              "ro": "Aproximativ douăzeci și două de modele limitate pe organizație: rețete și versiuni, taskuri și istoric de stări, loturi și mișcări de stoc, comenzi și avize, locații și transferuri, echipamente. Modificările de schemă se livrează ca migrări."
            }
          },
          {
            "label": {
              "en": "FIFO lots",
              "ro": "Loturi FIFO"
            },
            "note": {
              "en": "Stock is held in lots with expiry and supplier invoice; production draws them down oldest-first and records exact lot attribution per task, which is what makes a traceability sheet possible.",
              "ro": "Stocul e ținut în loturi cu expirare și factură de furnizor; producția le consumă începând cu cel mai vechi și înregistrează atribuirea exactă a lotului pe task — asta face posibilă fișa de trasabilitate."
            }
          },
          {
            "label": {
              "en": "Redis · S3 · SMTP",
              "ro": "Redis · S3 · SMTP"
            },
            "note": {
              "en": "Cache and sessions, object storage for invoices, signatures, logos and PDFs, and mail for invitations and notifications.",
              "ro": "Cache și sesiuni, stocare de obiecte pentru facturi, semnături, logouri și PDF-uri, și email pentru invitații și notificări."
            }
          }
        ]
      }
    ],
    "demoNote": {
      "en": "The production chain, rebuilt: switch tenant to watch the white-label accent take over, then move a task from to-do to done and watch FIFO stock lots draw down and the traceability line appear.",
      "ro": "Lanțul de producție, refăcut: schimbă tenantul ca să vezi accentul white-label preluând interfața, apoi mută un task din de-făcut în finalizat și urmărește cum se consumă loturile FIFO și apare linia de trasabilitate."
    }
  },
  "alfred": {
    "tags": [
      "SwiftUI",
      "macOS",
      "Node",
      "PostgreSQL",
      "Claude API",
      "Agentic",
      "Encryption"
    ],
    "context": [
      {
        "en": "Alfred is the tool I open most: a personal assistant built for exactly one user, on iPhone, Mac and a small web client, over a Node/Prisma/PostgreSQL API that I host myself. It logs gym sessions against a push/pull/legs plan with a progression engine, meals and water, habits and chores, a journal with mood signals, a goals-and-reviews layer and the household budget.",
        "ro": "Alfred e unealta pe care o deschid cel mai des: un asistent personal făcut pentru exact un utilizator, pe iPhone, Mac și un client web mic, peste un API Node/Prisma/PostgreSQL găzduit de mine. Loghează sesiuni de sală pe un plan push/pull/legs cu motor de progresie, mese și apă, obiceiuri și treburi, un jurnal cu semnale de stare, un strat de obiective și recenzii și bugetul casei."
      },
      {
        "en": "The interesting part is the assistant. A Claude-powered agent runs a manual tool-use loop over a registry of typed tools — log a set, add an expense, complete a task, read exercise progression, summarise the month — and a reflection loop runs deterministic checks over the real data (budget pace, stagnating lifts, postponed tasks, mood decline) and raises observations the user has to acknowledge, dismiss with a reason, or turn into a task.",
        "ro": "Partea interesantă e asistentul. Un agent bazat pe Claude rulează o buclă manuală de tool-use peste un registru de tool-uri tipizate — loghează o serie, adaugă o cheltuială, închide un task, citește progresia unui exercițiu, rezumă luna — iar o buclă de reflecție rulează verificări deterministe peste datele reale (ritmul bugetului, exerciții stagnante, taskuri amânate, scăderea stării) și ridică observații pe care utilizatorul trebuie să le confirme, să le respingă cu motiv sau să le transforme în task."
      }
    ],
    "challenge": [
      {
        "en": "This is the most personal data I own — income, health, what I ate, how I slept. It had to be unreadable to anyone with a database dump, including the hosting provider, while still being queryable enough for an AI to reason over it.",
        "ro": "Sunt cele mai personale date pe care le am — venit, sănătate, ce am mâncat, cum am dormit. Trebuiau să fie ilizibile pentru oricine ar avea un dump al bazei, inclusiv furnizorul de hosting, dar suficient de interogabile ca un AI să poată raționa peste ele."
      },
      {
        "en": "And an assistant that invents numbers is worse than no assistant. It had to read figures through tools, say “I have no way to know” when no tool covers a question, and never celebrate or coach generically.",
        "ro": "Iar un asistent care inventează cifre e mai rău decât niciun asistent. Trebuia să citească cifrele prin tool-uri, să spună „nu am de unde să știu” când niciun tool nu acoperă întrebarea și să nu felicite sau să dea sfaturi generice."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Encryption at rest, aggregation in the app",
          "ro": "Criptare la repaus, agregare în aplicație"
        },
        "body": {
          "en": "Amounts, titles, notes and reference blobs are AES-256-GCM encrypted before they reach PostgreSQL, with a key separate from the auth token; every analytics tool aggregates in the app layer because the database cannot.",
          "ro": "Sumele, titlurile, notele și blob-urile de referință sunt criptate AES-256-GCM înainte să ajungă în PostgreSQL, cu o cheie separată de tokenul de autentificare; fiecare tool de analiză agregă în aplicație, pentru că baza de date nu poate."
        }
      },
      {
        "title": {
          "en": "Agentic assistant with a typed tool registry",
          "ro": "Asistent agentic cu registru de tool-uri tipizate"
        },
        "body": {
          "en": "A hand-rolled tool-use loop (max six rounds) over tools for tasks, budget lines, subscriptions, workouts, journal and books; cheap model for chat and mutations, deep model for document analysis and reviews — every request logs which one served it.",
          "ro": "O buclă de tool-use scrisă de mână (maximum șase runde) peste tool-uri pentru taskuri, linii de buget, abonamente, antrenamente, jurnal și cărți; model ieftin pentru chat și mutații, model adânc pentru analiză de documente și recenzii — fiecare request loghează care l-a servit."
        }
      },
      {
        "title": {
          "en": "Reflection loop → observations",
          "ro": "Buclă de reflecție → observații"
        },
        "body": {
          "en": "Daily and weekly cron passes run deterministic checks over the data and emit at most three observations with encrypted evidence; critical ones push to the phone. No plain close: acknowledge, dismiss with a reason, or act.",
          "ro": "Treceri cron zilnice și săptămânale rulează verificări deterministe peste date și emit cel mult trei observații cu dovezi criptate; cele critice ajung push pe telefon. Fără închidere simplă: confirmi, respingi cu motiv sau acționezi."
        }
      },
      {
        "title": {
          "en": "Progression engine for the gym",
          "ro": "Motor de progresie pentru sală"
        },
        "body": {
          "en": "Work sets pre-filled from the last session of that exact slot, warm-up sets excluded from the math, “raise the weight” suggested when every set hits the top of its range, stagnation flagged after three flat sessions.",
          "ro": "Seriile de lucru precompletate din ultima sesiune a aceluiași slot, seriile de încălzire excluse din calcul, „urcă greutatea” sugerat când fiecare serie atinge capătul intervalului, stagnarea semnalată după trei sesiuni plate."
        }
      },
      {
        "title": {
          "en": "Goals, weekly reviews, calendar feed",
          "ro": "Obiective, recenzii săptămânale, calendar"
        },
        "body": {
          "en": "A five-step weekly review that refuses a sixth next-week task, markdown import/export that round-trips, and a webcal feed Apple Calendar subscribes to without headers.",
          "ro": "O recenzie săptămânală în cinci pași care refuză al șaselea task, import/export markdown care face dus-întors fără pierderi și un feed webcal la care Apple Calendar se abonează fără headere."
        }
      },
      {
        "title": {
          "en": "Prompt regression suite",
          "ro": "Suită de regresie pentru prompt"
        },
        "body": {
          "en": "Ten scenarios assert the assistant’s first action against system-prompt changes: reads figures via tools, admits what it cannot know, refers medical questions to a doctor, refuses to propose goals.",
          "ro": "Zece scenarii verifică prima acțiune a asistentului la schimbări de system prompt: citește cifrele prin tool-uri, admite ce nu poate ști, trimite întrebările medicale la medic, refuză să propună obiective."
        }
      },
      {
        "title": {
          "en": "A job hunt that runs itself",
          "ro": "O căutare de job care se ține singură"
        },
        "body": {
          "en": "A pipeline from lead to offer fed by public job feeds, mail classification and the Job Check browser extension, which researches a company and drops the verdict on the lead. Alfred drafts the messages; it never logs into a job board.",
          "ro": "Un pipeline de la lead la ofertă alimentat de feeduri publice de joburi, clasificarea mailurilor și extensia de browser Job Check, care cercetează compania și pune verdictul pe lead. Alfred scrie mesajele; nu intră niciodată în conturi pe site-urile de joburi."
        }
      },
      {
        "title": {
          "en": "Inside Claude, too",
          "ro": "Și din Claude"
        },
        "body": {
          "en": "An MCP connector with OAuth 2.1 exposes the same tools to claude.ai and Claude Desktop, scoped to one owner.",
          "ro": "Un conector MCP cu OAuth 2.1 expune aceleași tool-uri în claude.ai și Claude Desktop, limitate la un singur proprietar."
        }
      },
      {
        "title": {
          "en": "Native everywhere, one API",
          "ro": "Nativ peste tot, un singur API"
        },
        "body": {
          "en": "SwiftUI on iPhone and Mac with widgets, a share extension and App Intents; a React web app for the desk. Every feature ships on all of them together.",
          "ro": "SwiftUI pe iPhone și Mac, cu widget-uri, extensie de share și App Intents; o aplicație web React pentru birou. Fiecare funcție se livrează pe toate deodată."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Readable in a DB dump",
          "ro": "Lizibil într-un dump al bazei"
        },
        "before": {
          "en": "everything",
          "ro": "tot"
        },
        "after": {
          "en": "nothing",
          "ro": "nimic"
        },
        "note": {
          "en": "AES-256-GCM on every sensitive field, key separate from auth.",
          "ro": "AES-256-GCM pe fiecare câmp sensibil, cheie separată de autentificare."
        }
      },
      {
        "label": {
          "en": "Assistant tools",
          "ro": "Tool-uri ale asistentului"
        },
        "before": {
          "en": "free text",
          "ro": "text liber"
        },
        "after": "135",
        "note": {
          "en": "Typed read and write tools; the model never guesses a number.",
          "ro": "Tool-uri tipizate de citire și scriere; modelul nu ghicește niciodată o cifră."
        }
      },
      {
        "label": {
          "en": "Platforms",
          "ro": "Platforme"
        },
        "before": "1",
        "after": "5",
        "note": {
          "en": "iPhone, Mac, web, a claude.ai connector and the Job Check browser extension.",
          "ro": "iPhone, Mac, web, un conector claude.ai și extensia de browser Job Check."
        }
      },
      {
        "label": {
          "en": "Prompt regressions caught",
          "ro": "Regresii de prompt prinse"
        },
        "before": {
          "en": "by hand",
          "ro": "manual"
        },
        "after": {
          "en": "10 scenarios",
          "ro": "10 scenarii"
        },
        "note": {
          "en": "Run before any system-prompt change.",
          "ro": "Rulate înaintea oricărei schimbări de system prompt."
        }
      },
      {
        "label": {
          "en": "Users",
          "ro": "Utilizatori"
        },
        "before": "—",
        "after": "1",
        "note": {
          "en": "Built for exactly one person, which is the point.",
          "ro": "Făcut pentru exact o persoană — asta e ideea."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Make the model read, never remember",
          "ro": "Pune modelul să citească, nu să-și amintească"
        },
        "body": {
          "en": "Every number the assistant says comes from a tool call it made in that turn. The day I let it answer from context, it started being confidently wrong about my own budget.",
          "ro": "Fiecare cifră pe care o spune asistentul vine dintr-un apel de tool făcut în acea tură. În ziua în care l-am lăsat să răspundă din context, a început să greșească cu încredere despre propriul meu buget."
        }
      },
      {
        "title": {
          "en": "Observations need a cost to dismiss",
          "ro": "Observațiile trebuie să coste ceva la respingere"
        },
        "body": {
          "en": "A nudge you can swipe away is noise. Requiring a reason to dismiss turned the reflection loop from a notification feed into a conversation with myself.",
          "ro": "Un ghiont pe care îl poți da la o parte e zgomot. Cerând un motiv la respingere, bucla de reflecție a devenit din feed de notificări o conversație cu mine însumi."
        }
      },
      {
        "title": {
          "en": "Encrypt first, then design the queries",
          "ro": "Criptează întâi, apoi proiectează interogările"
        },
        "body": {
          "en": "Once amounts are ciphertext the database cannot sum them. Deciding that early forced every analytics path into the app layer, which turned out to be the right place for the business rules anyway.",
          "ro": "Odată ce sumele sunt text cifrat, baza de date nu le mai poate aduna. Decizia luată devreme a împins toată analiza în aplicație — care s-a dovedit oricum locul potrivit pentru regulile de business."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Clients",
          "ro": "Clienți"
        },
        "nodes": [
          {
            "label": "iPhone + Mac — SwiftUI",
            "note": {
              "en": "The daily surface: today, workout logging, meals and water, chat. Widgets and App Intents for the fast paths, a share extension for capturing from anywhere.",
              "ro": "Suprafața zilnică: azi, logare antrenament, mese și apă, chat. Widget-uri și App Intents pentru căile rapide, extensie de share pentru captură de oriunde."
            }
          },
          {
            "label": {
              "en": "Web client",
              "ro": "Client web"
            },
            "note": {
              "en": "A single-file SPA served by the API itself for desk use; same bearer token, same-origin calls, CORS stays off.",
              "ro": "Un SPA dintr-un singur fișier servit chiar de API pentru birou; același bearer token, apeluri same-origin, CORS rămâne oprit."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Assistant",
          "ro": "Asistent"
        },
        "nodes": [
          {
            "label": {
              "en": "Tool-use loop",
              "ro": "Bucla de tool-use"
            },
            "note": {
              "en": "Manual agentic loop, max six rounds, over a typed registry; each mutation returns a one-line summary the UI shows as an action chip.",
              "ro": "Buclă agentică manuală, maximum șase runde, peste un registru tipizat; fiecare mutație întoarce un rezumat de o linie pe care UI-ul îl arată ca chip de acțiune."
            }
          },
          {
            "label": {
              "en": "Model routing",
              "ro": "Rutare de modele"
            },
            "note": {
              "en": "A fast model for chat and mutations, a deep one when an attachment or a review is involved; the choice is logged per request.",
              "ro": "Un model rapid pentru chat și mutații, unul adânc când e implicat un atașament sau o recenzie; alegerea e logată per request."
            }
          },
          {
            "label": {
              "en": "Reflection loop",
              "ro": "Bucla de reflecție"
            },
            "note": {
              "en": "Deterministic checks on a schedule, not an LLM guessing: budget pace, postponed tasks, training gaps, mood decline, stale metrics. Evidence stored encrypted.",
              "ro": "Verificări deterministe pe program, nu un LLM care ghicește: ritmul bugetului, taskuri amânate, pauze de antrenament, scăderea stării, metrici învechite. Dovezile stau criptate."
            }
          }
        ]
      },
      {
        "title": {
          "en": "API",
          "ro": "API"
        },
        "nodes": [
          {
            "label": "Node + Express + Prisma",
            "note": {
              "en": "One module per life domain; business rules as pure, unit-tested functions; node-cron for digests, nudges and the reflection passes.",
              "ro": "Un modul pe domeniu de viață; reguli de business ca funcții pure, testate unitar; node-cron pentru rezumate, ghionturi și trecerile de reflecție."
            }
          },
          {
            "label": {
              "en": "Auth + rate limits",
              "ro": "Auth + limite"
            },
            "note": {
              "en": "A single high-entropy bearer token compared in constant time, generic 401s, per-IP limits and a brute-force limiter. Nothing public except health and the calendar feed.",
              "ro": "Un singur bearer token cu entropie mare comparat în timp constant, 401 generice, limite per IP și limitator de forță brută. Nimic public în afară de health și feed-ul de calendar."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Data",
          "ro": "Date"
        },
        "nodes": [
          {
            "label": "PostgreSQL + AES-256-GCM",
            "note": {
              "en": "Sensitive fields are ciphertext in the database; the app decrypts only for authenticated responses and aggregates in memory.",
              "ro": "Câmpurile sensibile sunt text cifrat în bază; aplicația decriptează doar pentru răspunsuri autentificate și agregă în memorie."
            }
          },
          {
            "label": "APNs · webcal · Docker",
            "note": {
              "en": "Push for due tasks, digests and critical observations; an .ics feed for Apple Calendar; everything in containers on a box I run.",
              "ro": "Push pentru taskuri scadente, rezumate și observații critice; un feed .ics pentru Apple Calendar; totul în containere pe o mașină pe care o administrez eu."
            }
          }
        ]
      }
    ],
    "demoNote": {
      "en": "The assistant, anonymised: pick a message and watch it call tools before it answers — then see the reflection loop raise an observation you have to deal with.",
      "ro": "Asistentul, anonimizat: alege un mesaj și urmărește cum apelează tool-uri înainte să răspundă — apoi vezi bucla de reflecție ridicând o observație de care trebuie să te ocupi."
    }
  },
  "jobcheck": {
    "tags": [
      "Manifest V3",
      "Chrome / Arc",
      "Claude",
      "Alfred API"
    ],
    "context": [
      {
        "en": "Job hunting has a boring, expensive middle: opening forty tabs, reading every post to find the one sentence that says “hybrid, Munich, three days a week”, then searching the company on four review sites. Job Check does that middle while you keep browsing.",
        "ro": "Căutarea unui job are o parte de mijloc plictisitoare și scumpă: deschizi patruzeci de taburi, citești fiecare anunț ca să găsești propoziția care spune „hibrid, München, trei zile pe săptămână”, apoi cauți compania pe patru site-uri de recenzii. Job Check face partea asta în timp ce tu navighezi mai departe."
      },
      {
        "en": "You add the job on the page, or a whole search list at once. A background queue analyses three at a time and sorts them into matches, to clarify, in progress, applied and not worth it — each with a fit score, the posting quoted where it matters, and a researched view of the company.",
        "ro": "Adaugi jobul de pe pagină sau o listă întreagă de rezultate dintr-odată. O coadă în fundal analizează câte trei deodată și le sortează în potrivite, de clarificat, în lucru, aplicate și nu merită — fiecare cu scor de potrivire, anunțul citat acolo unde contează și o imagine cercetată a companiei."
      }
    ],
    "challenge": [
      {
        "en": "An AI that says “great fit!” to a role you legally cannot take is worse than useless. Eligibility — location, remote rules, visa, language — has to be checked first and quoted from the posting, not inferred.",
        "ro": "Un AI care spune „potrivire excelentă!” pentru un rol pe care legal nu îl poți lua e mai rău decât inutil. Eligibilitatea — locație, reguli de remote, viză, limbă — trebuie verificată prima și citată din anunț, nu dedusă."
      },
      {
        "en": "And research is expensive. Most posts can be ruled out for free, so the tool must spend tokens only on the jobs that survive the cheap checks.",
        "ro": "Iar cercetarea costă. Majoritatea anunțurilor pot fi eliminate gratis, deci unealta trebuie să cheltuie tokeni doar pe joburile care trec de verificările ieftine."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Verdicts you can audit",
          "ro": "Verdicte pe care le poți verifica"
        },
        "body": {
          "en": "DA / POATE / NU with a 0–100 score, the eligibility line quoted from the post, fit point by point, company size and funding, what reviewers and the press say, interview process, salary estimate, questions for the recruiter, and sources.",
          "ro": "DA / POATE / NU cu scor 0–100, linia de eligibilitate citată din anunț, potrivirea punct cu punct, mărimea și finanțarea companiei, ce spun recenziile și presa, procesul de interviu, estimarea de salariu, întrebări pentru recruiter și surse."
        }
      },
      {
        "title": {
          "en": "A queue that survives the browser",
          "ro": "O coadă care rezistă browserului"
        },
        "body": {
          "en": "A service-worker queue runs three analyses in parallel and picks up where it stopped after the worker sleeps; the toolbar badge counts what is left, then the good matches.",
          "ro": "O coadă în service worker rulează trei analize în paralel și continuă de unde a rămas după ce workerul adoarme; badge-ul din toolbar numără ce a rămas, apoi potrivirile bune."
        }
      },
      {
        "title": {
          "en": "Zero-token filters first",
          "ro": "Întâi filtre fără tokeni"
        },
        "body": {
          "en": "On-site and hybrid roles, excluded companies and past employers are dropped locally before any AI call; an optional quick check runs before the full research.",
          "ro": "Rolurile on-site și hibride, companiile excluse și foștii angajatori sunt eliminați local, înainte de orice apel AI; o verificare rapidă opțională rulează înaintea cercetării complete."
        }
      },
      {
        "title": {
          "en": "Bring your own model, or use Alfred",
          "ro": "Modelul tău sau Alfred"
        },
        "body": {
          "en": "Any of Anthropic, OpenAI, Gemini, OpenRouter or an OpenAI-compatible API, detected from the key — or sign in to Alfred and run the check server-side with web search.",
          "ro": "Anthropic, OpenAI, Gemini, OpenRouter sau orice API compatibil OpenAI, detectat din cheie — sau te autentifici în Alfred și analiza rulează pe server, cu căutare web."
        }
      },
      {
        "title": {
          "en": "Two-way sync with Alfred Jobs",
          "ro": "Sincronizare în ambele sensuri cu Alfred Jobs"
        },
        "body": {
          "en": "Yes and maybe become leads with the verdict on their timeline; marking applied moves the lead, dismissing closes it; the CV and profile import back from Alfred, and “Apply” uses Alfred’s cover-letter tools.",
          "ro": "„Da” și „poate” devin leaduri cu verdictul pe istoric; marcarea ca aplicat mută leadul, respingerea îl închide; CV-ul și profilul se importă din Alfred, iar „Aplică” folosește uneltele de scrisori din Alfred."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Reading a post for eligibility",
          "ro": "Citirea unui anunț pentru eligibilitate"
        },
        "before": {
          "en": "by hand",
          "ro": "manual"
        },
        "after": {
          "en": "quoted",
          "ro": "citat"
        },
        "note": {
          "en": "The deciding sentence is shown, not paraphrased.",
          "ro": "Propoziția decisivă e arătată, nu parafrazată."
        }
      },
      {
        "label": {
          "en": "Parallel analyses",
          "ro": "Analize în paralel"
        },
        "before": "1",
        "after": "3",
        "note": {
          "en": "Queued in the background while you browse.",
          "ro": "În coadă, în fundal, cât navighezi."
        }
      },
      {
        "label": {
          "en": "Job boards logged into",
          "ro": "Conturi folosite pe site-uri de joburi"
        },
        "before": "—",
        "after": "0",
        "note": {
          "en": "Public post data only; nothing is submitted on your behalf.",
          "ro": "Doar date publice din anunțuri; nimic nu e trimis în numele tău."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Make the model quote, not judge",
          "ro": "Pune modelul să citeze, nu să judece"
        },
        "body": {
          "en": "Verdicts became trustworthy the moment each one had to show the sentence from the post it was based on.",
          "ro": "Verdictele au devenit de încredere din momentul în care fiecare a trebuit să arate propoziția din anunț pe care se bazează."
        }
      },
      {
        "title": {
          "en": "The cheapest call is the one you skip",
          "ro": "Cel mai ieftin apel e cel pe care nu-l faci"
        },
        "body": {
          "en": "A local filter for the obvious no’s cut the cost of a search page more than any prompt tuning did.",
          "ro": "Un filtru local pentru „nu”-urile evidente a redus costul unei pagini de rezultate mai mult decât orice optimizare de prompt."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "In the browser",
          "ro": "În browser"
        },
        "nodes": [
          {
            "label": {
              "en": "Content script",
              "ro": "Content script"
            },
            "note": {
              "en": "Reads the current job, docks the panel beside the page and, on supported boards, collects a whole results list.",
              "ro": "Citește jobul curent, lipește panoul lângă pagină și, pe site-urile suportate, colectează o listă întreagă de rezultate."
            }
          },
          {
            "label": {
              "en": "Side panel + list",
              "ro": "Panou lateral + listă"
            },
            "note": {
              "en": "The queue grouped by verdict, the verdict detail, and the apply / applied / dismiss actions.",
              "ro": "Coada grupată pe verdict, detaliul verdictului și acțiunile aplică / am aplicat / respinge."
            }
          },
          {
            "label": {
              "en": "Service worker",
              "ro": "Service worker"
            },
            "note": {
              "en": "The analysis queue, retries and the badge; everything persisted in chrome.storage so nothing is lost when it sleeps.",
              "ro": "Coada de analize, reîncercările și badge-ul; totul salvat în chrome.storage, ca nimic să nu se piardă când adoarme."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Engines",
          "ro": "Motoare"
        },
        "nodes": [
          {
            "label": {
              "en": "Own key",
              "ro": "Cheie proprie"
            },
            "note": {
              "en": "Direct calls to the provider the key belongs to.",
              "ro": "Apeluri directe la furnizorul căruia îi aparține cheia."
            }
          },
          {
            "label": "Alfred",
            "note": {
              "en": "A server-side check with web search on Alfred’s subscription, polled until done; results filed as leads.",
              "ro": "O analiză pe serverul Alfred, cu căutare web, pe abonamentul Alfred, interogată până e gata; rezultatele intră ca leaduri."
            }
          }
        ]
      }
    ],
    "demoNote": null
  },
  "ironpulse": {
    "tags": [
      "SwiftUI",
      "NestJS",
      "Offline-first",
      "Multi-tenant"
    ],
    "context": [
      {
        "en": "Most personal trainers still run their practice on paper: an A4 sheet per client, filled in with a pen between sets, retyped into a spreadsheet if at all. Progress is invisible until someone flips back through the pages.",
        "ro": "Majoritatea antrenorilor personali își țin încă practica pe hârtie: o foaie A4 per client, completată cu pixul între serii, rescrisă într-un tabel dacă se mai rescrie. Progresul e invizibil până când cineva răsfoiește înapoi paginile."
      },
      {
        "en": "Iron Pulse gives each trainer their own branded, isolated practice. The trainer builds programs and sees clients ranked by what needs attention; the client gets their own app to log sets, attendance and measurements while they train.",
        "ro": "Iron Pulse îi dă fiecărui antrenor propria practică, cu brandul lui, izolată de ceilalți. Antrenorul construiește programe și își vede clienții ordonați după ce cere atenție; clientul are propria aplicație în care își loghează seriile, prezența și măsurătorile în timp ce se antrenează."
      }
    ],
    "challenge": [
      {
        "en": "Gyms are often basements. The app has to work completely offline mid-workout, resume a session interrupted by a phone call, and reconcile afterwards without ever losing or silently overwriting a logged set.",
        "ro": "Sălile sunt adesea la subsol. Aplicația trebuie să meargă complet offline în mijlocul antrenamentului, să reia o sesiune întreruptă de un telefon și să se sincronizeze după, fără să piardă sau să suprascrie vreodată pe tăcute o serie logată."
      },
      {
        "en": "And a trainer with thirty clients does not want an alphabetical list — they want to know who has disappeared, who has plateaued and who is in the gym right now.",
        "ro": "Iar un antrenor cu treizeci de clienți nu vrea o listă alfabetică — vrea să știe cine a dispărut, cine a stagnat și cine e acum în sală."
      }
    ],
    "built": [
      {
        "title": {
          "en": "Offline-first sync",
          "ro": "Sincronizare offline-first"
        },
        "body": {
          "en": "A local database mirrors the server; push and pull with per-entity conflict rules, client-generated time-ordered ids, and the next workout computed on the device.",
          "ro": "O bază locală oglindește serverul; push și pull cu reguli de conflict pe entitate, id-uri generate pe client și ordonate în timp, iar următorul antrenament e calculat pe dispozitiv."
        }
      },
      {
        "title": {
          "en": "Logged data is never overwritten",
          "ro": "Datele logate nu se suprascriu niciodată"
        },
        "body": {
          "en": "Every entry records who entered it, when and from which device; later changes are appended as corrections.",
          "ro": "Fiecare înregistrare păstrează cine a introdus-o, când și de pe ce dispozitiv; modificările ulterioare se adaugă drept corecturi."
        }
      },
      {
        "title": {
          "en": "Real prescriptions",
          "ro": "Prescripții reale"
        },
        "body": {
          "en": "Warm-ups, drop sets, rest-pause, supersets and tempo, assembled in a phone builder or a keyboard-first web builder, and published to the client with conflicts resolved first.",
          "ro": "Încălzire, drop seturi, rest-pause, superseturi și tempo, puse cap la cap într-un constructor pe telefon sau într-unul web condus din tastatură, și publicate către client după rezolvarea conflictelor."
        }
      },
      {
        "title": {
          "en": "Signals, not lists",
          "ro": "Semnale, nu liste"
        },
        "body": {
          "en": "The trainer’s panel ranks clients by absence, plateau and “in the gym now”, with the chart behind each signal one tap away.",
          "ro": "Panoul antrenorului ordonează clienții după absență, platou și „în sală acum”, cu graficul din spatele fiecărui semnal la o atingere distanță."
        }
      },
      {
        "title": {
          "en": "A tenant per trainer",
          "ro": "Un tenant per antrenor"
        },
        "body": {
          "en": "Each trainer’s clients, library and branding are isolated by a data-layer extension, so a query that forgets the filter still cannot leak.",
          "ro": "Clienții, biblioteca și brandul fiecărui antrenor sunt izolate printr-o extensie în stratul de date, așa că un query care uită filtrul tot nu poate scurge date."
        }
      }
    ],
    "metrics": [
      {
        "label": {
          "en": "Workout sheet",
          "ro": "Foaia de antrenament"
        },
        "before": {
          "en": "paper",
          "ro": "hârtie"
        },
        "after": {
          "en": "live app",
          "ro": "aplicație live"
        },
        "note": {
          "en": "Logged by the client, set by set.",
          "ro": "Logată de client, serie cu serie."
        }
      },
      {
        "label": {
          "en": "Signal needed in the gym",
          "ro": "Semnal necesar în sală"
        },
        "before": "—",
        "after": "0",
        "note": {
          "en": "Fully offline, reconciled afterwards.",
          "ro": "Complet offline, sincronizat după."
        }
      },
      {
        "label": {
          "en": "Logged sets overwritten",
          "ro": "Serii logate suprascrise"
        },
        "before": "—",
        "after": "0",
        "note": {
          "en": "Corrections are appended, never replaced.",
          "ro": "Corecturile se adaugă, nu înlocuiesc."
        }
      }
    ],
    "lessons": [
      {
        "title": {
          "en": "Design the offline case first",
          "ro": "Proiectează întâi cazul offline"
        },
        "body": {
          "en": "Treating “no signal” as the normal state, not an error, decided the data model, the ids and the sync — and made the online case trivial.",
          "ro": "Tratând „fără semnal” ca stare normală, nu ca eroare, s-au decis modelul de date, id-urile și sincronizarea — iar cazul online a devenit banal."
        }
      },
      {
        "title": {
          "en": "Sort is not filter",
          "ro": "Sortarea nu e filtrare"
        },
        "body": {
          "en": "A trainer wants to see every client, ordered by urgency, and narrow the list only when they choose to. Making those two separate controls shaped the whole panel.",
          "ro": "Un antrenor vrea să-și vadă toți clienții, ordonați după urgență, și să restrângă lista doar când alege el. Separarea celor două controale a dat forma întregului panou."
        }
      }
    ],
    "arch": [
      {
        "title": {
          "en": "Apps",
          "ro": "Aplicații"
        },
        "nodes": [
          {
            "label": {
              "en": "Client — iOS",
              "ro": "Client — iOS"
            },
            "note": {
              "en": "Today, live logging, attendance, measurements and progress; works without a connection.",
              "ro": "Azi, logare live, prezență, măsurători și progres; merge fără conexiune."
            }
          },
          {
            "label": {
              "en": "Trainer — iOS",
              "ro": "Antrenor — iOS"
            },
            "note": {
              "en": "Panel of signals, clients, builder, assign and publish, in-session measurements.",
              "ro": "Panoul de semnale, clienți, constructor, atribuire și publicare, măsurători în sesiune."
            }
          },
          {
            "label": {
              "en": "Trainer — web",
              "ro": "Antrenor — web"
            },
            "note": {
              "en": "The desk: a three-panel, keyboard-driven builder and client sheets.",
              "ro": "Biroul: un constructor în trei panouri, condus din tastatură, și fișele clienților."
            }
          }
        ]
      },
      {
        "title": "Sync",
        "nodes": [
          {
            "label": {
              "en": "Local store",
              "ro": "Stocare locală"
            },
            "note": {
              "en": "Mirrors the server schema so every screen reads locally.",
              "ro": "Oglindește schema serverului, ca fiecare ecran să citească local."
            }
          },
          {
            "label": {
              "en": "Push / pull",
              "ro": "Push / pull"
            },
            "note": {
              "en": "A cursor per device, conflict rules per entity, corrections appended.",
              "ro": "Un cursor per dispozitiv, reguli de conflict pe entitate, corecturi adăugate."
            }
          }
        ]
      },
      {
        "title": {
          "en": "Backend",
          "ro": "Backend"
        },
        "nodes": [
          {
            "label": "NestJS + Prisma",
            "note": {
              "en": "Tenancy enforced in the data layer; one contract for iOS and web.",
              "ro": "Tenancy impus în stratul de date; un singur contract pentru iOS și web."
            }
          }
        ]
      }
    ],
    "demoNote": null
  }
};

// What is inside each product, app by app — high level, for the case pages.
export const APPS = {
  "horae": [
    {
      "name": {
        "en": "Web app",
        "ro": "Aplicația web"
      },
      "tech": "Next.js 16 · React 19",
      "items": [
        {
          "en": "Dashboard for the day: production, deliveries, stock alerts, expiring lots",
          "ro": "Panoul zilei: producție, livrări, alerte de stoc, loturi care expiră"
        },
        {
          "en": "Production board and calendar; recipes with nested costing and versions",
          "ro": "Tabla și calendarul de producție; rețete cu cost cuibărit și versiuni"
        },
        {
          "en": "Stock across locations: lots, expiry, movements, low stock, stock reviews",
          "ro": "Stoc pe locații: loturi, expirări, mișcări, stoc scăzut, revizii de stoc"
        },
        {
          "en": "Orders, delivery calendar, transfers, sales-to-stock from eBriza and WooCommerce",
          "ro": "Comenzi, calendar de livrări, transferuri, vânzări → stoc din eBriza și WooCommerce"
        },
        {
          "en": "Statistics, users and roles, branding, backups, activity log",
          "ro": "Statistici, utilizatori și roluri, branding, backupuri, jurnal de activitate"
        }
      ]
    },
    {
      "name": "iOS",
      "tech": "SwiftUI · iOS 17+",
      "items": [
        {
          "en": "Every domain of the web app, built for hands busy in a kitchen",
          "ro": "Toate domeniile aplicației web, pentru mâini ocupate în laborator"
        },
        {
          "en": "Tasks with yield capture as production finishes",
          "ro": "Taskuri cu înregistrarea randamentului la finalizare"
        },
        {
          "en": "Orders, deliveries and transfers between locations",
          "ro": "Comenzi, livrări și transferuri între locații"
        },
        {
          "en": "Real-time updates, notifications, in-app tutorial and help",
          "ro": "Actualizări în timp real, notificări, tutorial și ajutor în aplicație"
        }
      ]
    },
    {
      "name": "Android",
      "tech": "Kotlin · Jetpack Compose",
      "items": [
        {
          "en": "Dashboard, recipes with cost breakdown, create and edit",
          "ro": "Panou, rețete cu defalcarea costului, creare și editare"
        },
        {
          "en": "Tasks, stock movements, transfers, sales-to-stock confirmation",
          "ro": "Taskuri, mișcări de stoc, transferuri, confirmarea vânzărilor în stoc"
        },
        {
          "en": "Orders with signature, users and roles, bulk actions",
          "ro": "Comenzi cu semnătură, utilizatori și roluri, acțiuni în masă"
        },
        {
          "en": "A few admin screens stay web-only",
          "ro": "Câteva ecrane de administrare rămân doar pe web"
        }
      ]
    },
    {
      "name": "API",
      "tech": "NestJS · Prisma · PostgreSQL",
      "items": [
        {
          "en": "One module per domain; all business logic lives here",
          "ro": "Un modul pe domeniu; toată logica de business stă aici"
        },
        {
          "en": "Tenant isolation in the data layer, CASL roles from the database",
          "ro": "Izolarea tenanților în stratul de date, roluri CASL din baza de date"
        },
        {
          "en": "Org-scoped real-time over Socket.IO",
          "ro": "Timp real limitat la organizație, prin Socket.IO"
        },
        {
          "en": "eBriza and WooCommerce webhooks, invitations, backups, changelog, OpenAPI",
          "ro": "Webhookuri eBriza și WooCommerce, invitații, backupuri, changelog, OpenAPI"
        }
      ]
    }
  ],
  "alfred": [
    {
      "name": "iPhone",
      "tech": "SwiftUI · WidgetKit · App Intents",
      "items": [
        {
          "en": "Today: eating window, shopping list, macros, lesson of the day",
          "ro": "Azi: fereastra de mâncat, lista de cumpărături, macro-uri, lecția zilei"
        },
        {
          "en": "Workout logging with the progression engine",
          "ro": "Logarea antrenamentelor, cu motorul de progresie"
        },
        {
          "en": "Chat with the assistant, with attachments",
          "ro": "Chat cu asistentul, cu atașamente"
        },
        {
          "en": "Vault: money, payments, documents, jobs",
          "ro": "Vault: bani, plăți, documente, joburi"
        },
        {
          "en": "Widgets, share extension, Siri shortcuts",
          "ro": "Widgeturi, extensie de share, scurtături Siri"
        }
      ]
    },
    {
      "name": "Mac",
      "tech": "SwiftUI",
      "items": [
        {
          "en": "Native sidebar app with every module",
          "ro": "Aplicație nativă cu sidebar și toate modulele"
        },
        {
          "en": "Menu bar extra next to the clock",
          "ro": "Extra în bara de meniu, lângă ceas"
        }
      ]
    },
    {
      "name": {
        "en": "Web app",
        "ro": "Aplicația web"
      },
      "tech": "React · Vite",
      "items": [
        {
          "en": "The desk version: home, chat, plan, body, learn, vault, goals",
          "ro": "Versiunea de birou: acasă, chat, plan, corp, învățare, vault, obiective"
        },
        {
          "en": "Job pipeline from lead to offer, with drafts and timelines",
          "ro": "Pipeline de joburi de la lead la ofertă, cu ciorne și istoric"
        },
        {
          "en": "Courses, flashcards, music playlists, a public blog",
          "ro": "Cursuri, flashcarduri, playlisturi, un blog public"
        }
      ]
    },
    {
      "name": "API",
      "tech": "Node · Express · Prisma · PostgreSQL",
      "items": [
        {
          "en": "22 modules behind one API, 135 assistant tools",
          "ro": "22 de module în spatele unui API, 135 de tool-uri pentru asistent"
        },
        {
          "en": "Encryption at rest with AES-256-GCM",
          "ro": "Criptare la repaus cu AES-256-GCM"
        },
        {
          "en": "Reflection loop, digests and reminders on a schedule, push to the phone",
          "ro": "Bucla de reflecție, rezumate și amintiri programate, push pe telefon"
        },
        {
          "en": "Google Calendar, Gmail and IMAP triage, Apple Health, BNR rates",
          "ro": "Google Calendar, triere Gmail și IMAP, Apple Health, cursuri BNR"
        }
      ]
    },
    {
      "name": {
        "en": "Connectors",
        "ro": "Conectori"
      },
      "tech": "MCP · browser extension",
      "items": [
        {
          "en": "claude.ai and Claude Desktop connector over OAuth 2.1",
          "ro": "Conector pentru claude.ai și Claude Desktop, prin OAuth 2.1"
        },
        {
          "en": "Job Check extension files verdicts as leads",
          "ro": "Extensia Job Check trimite verdictele ca leaduri"
        },
        {
          "en": "Calendar feed Apple Calendar subscribes to",
          "ro": "Feed de calendar la care se abonează Apple Calendar"
        }
      ]
    }
  ],
  "jobcheck": [
    {
      "name": {
        "en": "Side panel",
        "ro": "Panoul lateral"
      },
      "tech": "Content script · iframe",
      "items": [
        {
          "en": "The job on the current page, with apply / applied / dismiss",
          "ro": "Jobul de pe pagina curentă, cu aplică / am aplicat / respinge"
        },
        {
          "en": "The queue grouped by verdict and sorted by fit",
          "ro": "Coada grupată pe verdict și sortată după potrivire"
        },
        {
          "en": "Full verdict: eligibility quote, fit, company, salary, sources",
          "ro": "Verdictul complet: citatul de eligibilitate, potrivire, companie, salariu, surse"
        }
      ]
    },
    {
      "name": {
        "en": "Background",
        "ro": "În fundal"
      },
      "tech": "Service worker",
      "items": [
        {
          "en": "Analysis queue, three at a time, survives restarts",
          "ro": "Coada de analize, câte trei deodată, rezistă repornirilor"
        },
        {
          "en": "Toolbar badge: jobs left, then good matches",
          "ro": "Badge în toolbar: joburi rămase, apoi potrivirile bune"
        },
        {
          "en": "Collects whole result lists from supported boards",
          "ro": "Colectează liste întregi de rezultate de pe site-urile suportate"
        }
      ]
    },
    {
      "name": {
        "en": "Settings",
        "ro": "Setări"
      },
      "tech": "chrome.storage",
      "items": [
        {
          "en": "Engine: own key for any major provider, or Alfred",
          "ro": "Motor: cheie proprie pentru orice furnizor major, sau Alfred"
        },
        {
          "en": "Profile and CV, imported from Alfred",
          "ro": "Profil și CV, importate din Alfred"
        },
        {
          "en": "Token savers: local filters, excluded and past companies, quick check",
          "ro": "Economie de tokeni: filtre locale, companii excluse și trecute, verificare rapidă"
        }
      ]
    },
    {
      "name": {
        "en": "Alfred side",
        "ro": "Partea din Alfred"
      },
      "tech": "Alfred API",
      "items": [
        {
          "en": "Server-side check with web search",
          "ro": "Analiză pe server, cu căutare web"
        },
        {
          "en": "Yes and maybe become leads; applied and dismissed stay in sync",
          "ro": "„Da” și „poate” devin leaduri; aplicat și respins rămân sincronizate"
        },
        {
          "en": "Cover letter and message drafts from the panel",
          "ro": "Scrisori de intenție și mesaje direct din panou"
        }
      ]
    }
  ],
  "dobby": [
    {
      "name": {
        "en": "Employee app",
        "ro": "Aplicația angajatului"
      },
      "tech": "Angular 20 · Tailwind",
      "items": [
        {
          "en": "This week, next week and last week as day cards",
          "ro": "Săptămâna asta, următoarea și cea trecută, ca fișe pe zile"
        },
        {
          "en": "Day-by-day picker: soup, main or special, salad, extra",
          "ro": "Alegere zi cu zi: ciorbă, fel principal sau special, salată, extra"
        },
        {
          "en": "Pass a meal to anyone or a named colleague; claim theirs",
          "ro": "Pasezi masa oricui sau unui coleg anume; o revendici pe a lor"
        },
        {
          "en": "Find a colleague’s week, rate dishes, read reviews",
          "ro": "Vezi săptămâna unui coleg, dai note felurilor, citești recenzii"
        },
        {
          "en": "Microsoft sign-in, tutorial, Romanian and English",
          "ro": "Autentificare Microsoft, tutorial, română și engleză"
        }
      ]
    },
    {
      "name": {
        "en": "Admin panel",
        "ro": "Panoul de admin"
      },
      "tech": {
        "en": "per office",
        "ro": "pe birou"
      },
      "items": [
        {
          "en": "Upload the caterer’s Excel menu; import selections",
          "ro": "Încarci meniul Excel de la catering; imporți selecții"
        },
        {
          "en": "Lock and unlock weeks, with per-person exceptions",
          "ro": "Închizi și deschizi săptămâni, cu excepții individuale"
        },
        {
          "en": "Statistics per day and person; Excel exports",
          "ro": "Statistici pe zi și pe persoană; exporturi Excel"
        },
        {
          "en": "Guest invites with an approval queue",
          "ro": "Invitații pentru oaspeți, cu coadă de aprobare"
        },
        {
          "en": "Order for someone else; email everyone; feedback inbox",
          "ro": "Comanzi în numele cuiva; email către toți; inbox de feedback"
        }
      ]
    },
    {
      "name": {
        "en": "Super admin",
        "ro": "Super admin"
      },
      "tech": {
        "en": "all offices",
        "ro": "toate birourile"
      },
      "items": [
        {
          "en": "Offices and who belongs to which",
          "ro": "Birourile și cine aparține fiecăruia"
        },
        {
          "en": "Promote office admins",
          "ro": "Numești adminii de birou"
        },
        {
          "en": "View the app as any user",
          "ro": "Vezi aplicația ca orice utilizator"
        },
        {
          "en": "Backup and restore",
          "ro": "Backup și restaurare"
        }
      ]
    },
    {
      "name": "API",
      "tech": "Node · Express · SQLite",
      "items": [
        {
          "en": "89 endpoints across 13 routers, Swagger docs",
          "ro": "89 de endpointuri în 13 routere, documentație Swagger"
        },
        {
          "en": "Excel parsing and exports, email notifications",
          "ro": "Citire și export Excel, notificări pe email"
        },
        {
          "en": "Docker, Azure DevOps pipeline, Ansible, Cloudflare",
          "ro": "Docker, pipeline Azure DevOps, Ansible, Cloudflare"
        },
        {
          "en": "~240 automated tests",
          "ro": "~240 de teste automate"
        }
      ]
    }
  ],
  "ironpulse": [
    {
      "name": {
        "en": "Client app",
        "ro": "Aplicația clientului"
      },
      "tech": "SwiftUI · offline-first",
      "items": [
        {
          "en": "Today’s workout, resumed if it was interrupted",
          "ro": "Antrenamentul de azi, reluat dacă a fost întrerupt"
        },
        {
          "en": "Live set logging, “machine is taken”, session tally",
          "ro": "Logare live pe serii, „aparatul e ocupat”, bilanțul sesiunii"
        },
        {
          "en": "Attendance, measurements, progress per exercise",
          "ro": "Prezență, măsurători, progres pe exercițiu"
        },
        {
          "en": "Branded with the trainer’s identity",
          "ro": "Cu brandul antrenorului"
        }
      ]
    },
    {
      "name": {
        "en": "Trainer app",
        "ro": "Aplicația antrenorului"
      },
      "tech": "SwiftUI",
      "items": [
        {
          "en": "Panel of clients ranked by urgency signals",
          "ro": "Panoul clienților, ordonați după semnale de urgență"
        },
        {
          "en": "Client sheet: program, last sessions, plateaus",
          "ro": "Fișa clientului: program, ultimele sesiuni, platouri"
        },
        {
          "en": "Day builder, assign and publish, templates",
          "ro": "Constructor de zi, atribuire și publicare, șabloane"
        },
        {
          "en": "In-session measurements and invitations",
          "ro": "Măsurători în sesiune și invitații"
        }
      ]
    },
    {
      "name": {
        "en": "Trainer web",
        "ro": "Web pentru antrenor"
      },
      "tech": "Next.js",
      "items": [
        {
          "en": "Keyboard-first three-panel program builder",
          "ro": "Constructor de program în trei panouri, condus din tastatură"
        },
        {
          "en": "Client list, sheets and progress charts",
          "ro": "Lista clienților, fișe și grafice de progres"
        }
      ]
    },
    {
      "name": "API",
      "tech": "NestJS · Prisma · PostgreSQL",
      "items": [
        {
          "en": "A tenant per trainer, isolated in the data layer",
          "ro": "Un tenant per antrenor, izolat în stratul de date"
        },
        {
          "en": "Push/pull sync with per-entity conflict rules",
          "ro": "Sincronizare push/pull cu reguli de conflict pe entitate"
        },
        {
          "en": "Append-only corrections with author and device",
          "ro": "Corecturi adăugate, cu autor și dispozitiv"
        }
      ]
    }
  ]
};
