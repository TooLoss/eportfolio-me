// src/lib/i18n.ts
import { writable } from 'svelte/store';

const translations = {
    fr: {
        hero: {
            greeting: "Salut ! C'est Bilèle El Haddadi 👋",
            status: "ÉTUDIANT INGÉNIEUR LOGICIEL · 2ÈME ANNÉE",
            location: "TOULOUSE · FRANCE 🇫🇷",
            bio: "<p>Actuellement étudiant en 2ème année en sciences du numérique à l'ENSEEIHT, je suis féru d'informatique. Mon objectif est de devenir ingénieur logiciel, un métier qui me permettra de concevoir des architectures techniques robustes et de résoudre des problèmes complexes au quotidien.</p><p> Par curiosité, j'aime également explorer l'art numérique et la modélisation 3D. Que ce soit à travers une création visuelle ou un outil pensé pour simplifier les tâches de tous les jours, j'apprécie particulièrement de rendre mon travail accessible aux autres. Voir que mes projets sont utiles ou inspirants est ce qui donne tout son sens à ma démarche.</p>",
            resume: "Voir le CV"
        },
        sections: {
            education: "Formation",
            projects: "Projets",
            career: "Experience professionnel",
            interests: "Centres d'intérêt",
            contacts: "Contacts",
            mobility: "Mobilité international",
            ppp: "Projet Professionnel (PPP)"
        },
        education: {
            current: "Actuel",
            enseeiht: "Ingénieur en informatique à l'ENSEEIHT",
            enseeihtdesc: "Étudiant en génie logiciel à l'ENSEEIHT (l'n7), passionné par la conception logicielle, le code propre et l'architecture évolutive. Désireux de mettre à profit de solides bases théoriques et une expérience concrète des projets dans un poste stimulant en développement logiciel.",
            enseeihtcourse: "Cours principaux suivis à l'n7 (Filière Logiciel) :",
            enseeihtbutton: "Voir plus",
            prepa: "Classes préparatoires aux grandes écoles (CPGE) · MPSI/MP",
            prepadesc: "Formation supérieure intensive et pluridisciplinaire en mathématiques, physique et sciences industrielles, préparant aux concours nationaux d'entrée aux Grandes Écoles d'ingénieurs.",
            bac: "Baccalauréat - Mathématiques, Physique-Chimie, NSI · Mention Très Bien",
        },
        career: {
            net7: "Trésorier du club informatique de l'ENSEEIHT · net7",
            net7desc: "Maintien des serveurs et infrastructures. Développement de services pour 6 000+ étudiants. Gestion administrative, financière et des achats de l'association.",
            stagenet7: "Stagiaire en informatique 1ère année · net7",
            stagenet7desc: "Conception d'applications full-stack pour l'intégration des nouveaux élèves : site des défis, site de parrainage. Mise en ligne et gestion des serveurs.",
            prof: "Professeur particulier",
            profdesc: "Accompagnement personnalisé d'élèves du collège au lycée en mathématiques et physique-chimie. Suivi de la progression, remise à niveau et préparation aux examens.",
        },
        interests: {
            graph: "Passionné par le graphisme et la modélisation 3D, je conçois régulièrement des assets visuels et des showcases, dont une sélection est à retrouver sur <a href='https://www.behance.net/loss_' target='_blank' style='text-decoration: underline;'>Behance</a> et <a href='https://sketchfab.com/lossgraph' target='_blank' style='text-decoration: underline;'>Sketchfab</a>. Cette activité créative me permet à la fois de vider mon esprit et de stimuler ma créativité, m'offrant un regard neuf et un angle de vue différent lorsque je suis confronté à des problèmes techniques complexes.",
            graphnet7: "En tant que membre du bureau (trésorier) de net7 (INP-net), je m'occupe également de la direction artistique, des animations de logo et de la communication visuelle de l'association. Je gère notamment le compte <a href='https://www.instagram.com/net7toulouse/' target='_blank' style='text-decoration: underline;'>Instagram de net7</a>, mettant ma créativité au service de la vie étudiante.",
            volunteeringtitle: "Événements & Bénévolat",
            volunteeringdesc: "<p>Le volontariat fait partie intégrante de la formation d'ingénieur. À l'ENSEEIHT, l'engagement civic et les 60 heures de bénévolat intégrées au cursus sont l'occasion de sortir des salles de cours, de se confronter à d'autres réalités et de développer notre sens de l'engagement et des responsabilités.</p><p>C'est pourquoi, je participe activement à de nombreux événements tech et open-source en tant que bénévole. Mes rendez-vous favoris :</p>",
            volunteering: {
                cdi: "<p>J'ai participé aux deux éditions du <a href='capitoledulibre.org'>Capitole du Libre</a>. En tant que bénévoles, nous aidons à installer et à maintenir le bon déroulement de l'événement. De nombreux acteurs du logiciel libre y tiennent des conférences.</p><p>Plus particulièrement, avec l'association <a href='https://net7.dev/'>net7</a>, nous tenons un stand d'Install Party. Nous y promouvons le logiciel libre, installons des distributions Linux pour le public et effectuons des réparations électroniques.</p>",
                thcon: "Participation à l'organisation de la THcon en tant que bénévole. Participation aux conférences, ateliers techniques et échanges avec des professionnels du secteur.",
                swerc: "<p>En tant que trésorier de l'association <a href='https://net7.dev/' target='_blank' style='text-decoration: underline;'>net7</a>, j'ai pris l'initiative d'organiser notre participation au SWERC, une compétition internationale de programmation compétitive. Grâce au soutien financier de l'école et à une gestion en totale autonomie, nous avons relevé ce défi de bout en bout.</p><p>Même face à quelques imprévus logistiques, comme rater notre bus, nous avons su garder notre sang-froid et rebondir efficacement. Cette première expérience marque un véritable précédent pour l'association : nous avons atteint nos objectifs et sommes très fiers du chemin parcouru. Maintenant que nous savons ce niveau accessible, nous avons hâte de revenir encore plus forts l'année prochaine !</p>",
            }
        },
        courses: {
            title: "Cours à l'ENSEEIHT",
            description: "L'ENSEEIHT est une grande école d'ingénieurs publique située à Toulouse (Toulouse INP), reconnue pour l'excellence de ses enseignements dans les sciences du numérique, de l'énergie et de l'environnement. Après une classe préparatoire publique, c'est au sein de cette école en spécialité L2 que j'ai approfondi mes compétences techniques. Cette page rassemble les cours, projets et notions clés que j'y ai acquis."
        },
        mobility: {
            description: "<p>Ayant la double nationalité, je suis dispensé de la mobilité internationale obligatoire, ce qui me permet de m'investir pleinement dans les cours, les événements et la vie associative de l'ENSEEIHT.</p><p>J'ai néanmoins beaucoup voyagé, notamment en Espagne (où j'ai participé au concours SWERC), au Maroc, en Allemagne, en Angleterre et en Belgique. Naturellement sociable et ouvert aux autres cultures, je m'adapte facilement et mets cette énergie au service de mes engagements bénévoles.</p>",
        },
        announcement: {
            title: "🌟 Actuellement ouvert aux opportunités",
            description: "À la recherche d'un stage de 8 à 12 semaines dès juin 2027 pour ma deuxième année à l'ENSEEIHT, avec la possibilité de poursuivre ma troisième année en alternance."
        },
        seeprojects: "Voir les projets",
        seeprojectsdesc: "Voir plus de projets.",
        seemore: "Voir plus",
        back: "Retour",
        a: "à"
    },
    en: {
        hero: {
            greeting: "Hi! This is Bilèle El Haddadi 👋",
            status: "SOFTWARE ENGINEER STUDENT · SECOND YEAR",
            location: "TOULOUSE · FRANCE 🇫🇷",
            bio: "<p>Currently a second-year Digital Sciences student at ENSEEIHT, I am deeply passionate about computer science. My goal is to become a software engineer, a career that will allow me to design robust technical architectures and solve complex problems on a daily basis.</p><p>Driven by curiosity, I also enjoy exploring digital art and 3D modeling. Whether through a visual creation or a tool designed to simplify everyday tasks, I particularly enjoy making my work accessible to others. Seeing that my projects are useful or inspiring is what gives my work its true meaning.</p>",
            resume: "See resume"
        },
        sections: {
            education: "Education",
            projects: "Technical Projects",
            career: "Career Development",
            interests: "Interest",
            contacts: "Contacts",
            mobility: "International Mobility",
            ppp: "Professional Project (PPP)"
        },
        education: {
            current: "Present",
            enseeiht: "Computer Science Engineering Student at ENSEEIHT",
            enseeihtdesc: "Software Engineering Student at ENSEEIHT (l'n7) with a strong passion for software design, clean code, and scalable architecture. Eager to leverage solid theoretical foundations and hands-on project experience in a challenging software development role.",
            enseeihtcourse: "Relevant Coursework at ENSEEIHT (Software Engineering Track):",
            enseeihtbutton: "See more courses",
            prepa: "Classes préparatoires aux grandes écoles (CPGE) · MPSI/MP",
            prepadesc: "Intensive, multidisciplinary higher education program in mathematics, physics, and engineering sciences, preparing for the national competitive entrance exams to top engineering schools (Grandes Écoles).",
            bac: "French Baccalaureate Mathematics, Physics-Chemistry, CS · Highest Honors",
        },
        career: {
            net7: "Treasurer of the ENSEEIHT computer club · net7",
            net7desc: "Maintenance of servers and infrastructure. Development of services for 6,000+ students. Administrative, financial, and procurement management for the association.",
            prof: "Private Tutor",
            profdesc: "Provided personalized academic support in mathematics and physics-chemistry for middle and high school students. Monitored student progress, helped bridge knowledge gaps, and prepared them for exams.",
            stagenet7: "Full-Stack intern at net7",
            stagenet7desc: "Conception d'applications full-stack pour l'intégration des nouveaux élèves : site des défis, site de parrainage. Mise en ligne, gestion des serveurs.",
        },
        interests: {
            graph: "Passionate about graphic design and 3D modeling, I regularly create visual assets and showcases, a selection of which can be found on <a href='https://www.behance.net/loss_' target='_blank' style='text-decoration: underline;'>Behance</a> and <a href='https://sketchfab.com/lossgraph' target='_blank' style='text-decoration: underline;'>Sketchfab</a>. This creative outlet helps clear my mind and boosts my creativity, giving me a fresh perspective and a different angle when tackling complex technical problems.",
            graphnet7: "As a board member (treasurer) of net7 (INP-net), I also oversee the artistic direction, logo animations, and visual communication for the association. This includes managing the <a href='https://www.instagram.com/net7toulouse/' target='_blank' style='text-decoration: underline;'>net7 Instagram account</a>, bringing creative flair to student life.",
            volunteeringtitle: "Events & Volunteering",
            volunteeringdesc: "<p>Volunteering is an integral part of the engineering curriculum. At ENSEEIHT, Civic Engagement and the 60 hours of integrated community service provide an opportunity to step out of the classroom, engage with other realities, and develop our sense of commitment and responsibility.</p><p>That is why I actively participate in numerous tech and open-source events as a volunteer. My favorite events:</p>",
            volunteering: {
                cdi: "<p>I participated in both editions of <a href='capitoledulibre.org'>Capitole du Libre</a>. As volunteers, we help set up and ensure the smooth running of the event. Many free software stakeholders hold conferences there.</p><p>More specifically, along with the <a href='[https://net7.dev/](https://net7.dev/)'>net7</a> association, we run an Install Party booth. There, we promote free software, install Linux distributions for the public, and perform electronics repairs.</p>",
                thcon: "Volunteering in the organization of the THcon. Engagement within the cybersecurity community. Attending conferences, technical workshops, and networking with industry professionals.",
                swerc: "<p>As treasurer of <a href='https://net7.dev/' target='_blank' style='text-decoration: underline;'>net7</a>, I took the initiative to organize our participation in SWERC, a prestigious international competitive programming contest. With financial support from our school and full autonomy throughout the preparation, we tackled this challenge from start to finish.</p><p>Even when facing unexpected logistical hurdles, like missing our bus, we stayed resourceful and handled the situation smoothly. This milestone sets a real precedent for the association: we met our goals and are truly proud of how far we've come. Now that we know this level is within reach, we're eager to come back even stronger next year!</p>",
            }
        },
        courses: {
            title: "Coursework at ENSEEIHT",
            description: "ENSEEIHT is a public French Grande École of engineering located in Toulouse (Toulouse INP), renowned for its academic excellence in digital sciences, energy, and environmental engineering. After completing a public preparatory class (CPGE), I deepened my technical skills there within the L2 track. This page highlights the core courses, projects, and key concepts I acquired during my studies."
        },
        mobility: {
            description: "<p>Holding dual nationality exempts me from the mandatory international exchange, allowing me to stay fully invested in ENSEEIHT's coursework, events, and associative life, especially my volunteering commitments.</p><p>That said, I have traveled extensively across Spain (including competing in SWERC), Morocco, Germany, England, &hellip;. Naturally sociable and open-minded, I connect easily with people from any cultural background.</p>",
        },
        announcement: {
            title: "🌟 I'm currently open to work",
            description: "As part of my second year at ENSEEIHT, I am looking for an 8 to 12-week software engineering internship starting in June 2027. I am also open to continuing into my third year through a work-study program (apprenticeship / alternance)."
        },
        seeprojects: "View projects",
        seeprojectsdesc: "See all my projects.",
        seemore: "See more",
        back: "Back",
        a: "at"
    },
} as const;

export type Locale = 'fr' | 'en';
export type TranslationKey = Leaves<typeof translations.fr>;

type Leaves<T, D extends string = ''> = T extends object
    ? { [K in keyof T]-?: Leaves<T[K], D extends '' ? `${K & string}` : `${D}.${K & string}`> }[keyof T]
    : D;

export const locale = writable<Locale>('fr');

export function t(key: TranslationKey, currentLocale: Locale): string {
    const keys = key.split('.') as (keyof typeof translations.fr)[];
    let value: any = translations[currentLocale];

    for (const k of keys) {
        value = value?.[k];
    }

    return value || key;
}
