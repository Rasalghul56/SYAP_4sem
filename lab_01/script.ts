//1
interface User {
    name: string;
    age: number;
}

const user: User = {
    name: 'gorkusha',
    age: 21
};

const deepCopy: User = { ...user };

console.log("1 задание");
console.log(user.name === deepCopy.name);

//2
let oneTwoThree: number[] = [1, 2, 3];
let arrayCopy: number[] = [...oneTwoThree];
let isEqual: boolean = oneTwoThree[2] === arrayCopy[2];
console.log("2 задание");
console.log(isEqual);

//3
interface Gorkusha {
    name: string;
    age: number;
    location: {
        city: string;
        country: string;
    }
}
const gorkusha: Gorkusha = {
    name: 'gorkusha',
    age: 19,
    location: {
        city: 'Minsk',
        country: 'Belarus'
    }
};

const shallowCopy: Gorkusha = { ...gorkusha, location: { ...gorkusha.location } };

let isNameEqual: boolean = gorkusha.name === shallowCopy.name;
let isCityEqual: boolean = gorkusha.location.city === shallowCopy.location.city;
console.log("3 задание");
console.log(isNameEqual);
console.log(isCityEqual);

//4
interface GorkushaProfile {
    name: string;
    age: number;
    skills: string[];
}
const gorkushaProfile: GorkushaProfile = {
    name: 'gorkusha',
    age: 19,
    skills: ["Python", "WOT", "Testeron", "Dyshat"]
}

const profileCopy: GorkushaProfile = structuredClone(gorkushaProfile);
console.log("4 задание");
console.log(gorkushaProfile.name === profileCopy.name);
console.log(gorkushaProfile.skills[2] === profileCopy.skills[2]);

//5
interface GorkushaItem {
    id: number;
    name: string;
    group: number;
}
const gorkushaItems: GorkushaItem[] = [
    {id: 1, name: 'gorkusha', group: 7},
    {id: 2, name: 'gorkusha2', group: 8},
    {id: 3, name: 'gorkusha3', group: 9},
    {id: 4, name: 'gorkusha4', group: 6},
    {id: 5, name: 'gorkusha5', group: 10},
]

let itemsCopy = structuredClone(gorkushaItems);
console.log("5 задание");
console.log(gorkushaItems[2]!.name === itemsCopy[2]!.name);
console.log(gorkushaItems[1]!.id === itemsCopy[1]!.id);
console.log(gorkushaItems[3]!.group === itemsCopy[3]!.group);

//6
interface GorkushaStudies{
    name:string;
    age:number;
    studies:{
        university:string;
        speciality:string;
        year:number;
        exams:{
            OAIP: boolean;
            Math: boolean;
        }
    }
}

const gorkushaStudies: GorkushaStudies = {
    name: 'gorkusha',
    age: 19,
    studies: {
        university: 'BSTU',
        speciality: 'hacker',
        year: 2025,
        exams: {
            OAIP: true,
            Math: true
        }
    }
};

let studiesCopy = structuredClone(gorkushaStudies);
let isNameEqual2: boolean = gorkushaStudies.name === studiesCopy.name;
let isSpecialityEqual: boolean = gorkushaStudies.studies.speciality === studiesCopy.studies.speciality;
let isExamEqual: boolean = gorkushaStudies.studies.exams.OAIP === studiesCopy.studies.exams.OAIP;
console.log("6 задание");
console.log(isNameEqual2);
console.log(isSpecialityEqual);
console.log(isExamEqual);

//7
interface GorkushaComplex {
    name: string;
    age: number;
    studies: {
        university: string;
        speciality: string;
        year: number;
        department: {
            faculty: string;
            group: number;
        };
        exams: {
            [subject: string]: boolean|number;
            mark: number;
        }[];
    };
}

let gorkushaComplex: GorkushaComplex = {
    name: 'gorkusha',
    age: 19,
    studies: {
        university: 'BSTU',
        speciality: 'hacker',
        year: 2025,
        department: {
            faculty: 'FIT',
            group: 8,
        },
        exams: [
            { OAIP: true, mark: 10 },
            { Math: true, mark: 10 },
        ]
    }
};

let complexCopy: GorkushaComplex = structuredClone(gorkushaComplex);
console.log("7 задание");
console.log(gorkushaComplex.name === complexCopy.name);
console.log(gorkushaComplex.studies.speciality === complexCopy.studies.speciality);
console.log(gorkushaComplex.studies.department.faculty === complexCopy.studies.department.faculty);
console.log(gorkushaComplex.studies.exams === complexCopy.studies.exams);

let gorkushaCopy: GorkushaComplex = structuredClone(gorkushaComplex);
gorkushaCopy.studies.department.group = 12;
gorkushaCopy.studies.exams[1]!.mark = 10;
console.log(`"group:" ${gorkushaComplex.studies.department.group}, "mark:"${gorkushaComplex.studies.exams[1]!.mark}`);
console.log(`"group:" ${gorkushaCopy.studies.department.group}, "mark:"${gorkushaCopy.studies.exams[1]!.mark}`);

// Задание 8
interface Professor {
    name: string;
    degree: string;
}

type Exam8 = Record<string, boolean | number | Professor> & {
    mark: number;
    professor: Professor;
};

interface Studies8 {
    university: string;
    speciality: string;
    year: number;
    department: {
        faculty: string;
        group: number;
    };
    exams: Exam8[];
}

interface GorkushaPerson {
    name: string;
    age: number;
    studies: Studies8;
}

let gorkushaPerson: GorkushaPerson = {
    name: 'gorkusha',
    age: 21,
    studies: {
        university: 'BSTU',
        speciality: 'hacker',
        year: 2025,
        department: {
            faculty: 'FIT',
            group: 8,
        },
        exams: [
            {
                ASD: true,
                mark: 8,
                professor: {
                    name: 'Professor Gorkusha',
                    degree: 'PhD'
                }
            },
            {
                Math: true,
                mark: 10,
                professor: {
                    name: 'Professor Gorkusha',
                    degree: 'PhD'
                }
            },
        ]
    }
};

let personCopy: GorkushaPerson = structuredClone(gorkushaPerson);
console.log("8 задание");
console.log(gorkushaPerson.name === personCopy.name);
console.log(gorkushaPerson.studies.speciality === personCopy.studies.speciality);
console.log(gorkushaPerson.studies.exams[1]!.professor.name === personCopy.studies.exams[1]!.professor.name);

let gorkushaPersonCopy: GorkushaPerson = structuredClone(gorkushaPerson);
gorkushaPersonCopy.studies.exams[1]!.professor.name = "Gorkusha";

console.log(`"professor:" ${gorkushaPerson.studies.exams[1]!.professor.name}`);
console.log(`"professor:" ${gorkushaPersonCopy.studies.exams[1]!.professor.name}`);

// Задание 9
interface Article {
    title: string;
    pagesNumber: number;
}

type GorkushaASD = {
    maths: boolean;
    mark: number;
    ASD: {
        name: string;
        degree: string;
        articles: Article[];
    };
};

type GorkushaExamSecond = {
    programming: boolean;
    mark: number;
    professor: {
        name: string;
        degree: string;
        articles: Article[];
    };
};

interface Studies9 {
    university: string;
    speciality: string;
    year: number;
    department: {
        faculty: string;
        group: number;
    };
    exams: [GorkushaASD, GorkushaExamSecond]; 
}

interface GorkushaDeep {
    name: string;
    age: number;
    studies: Studies9;
}

let gorkushaDeep: GorkushaDeep = {
    name: 'gorkusha',
    age: 19,
    studies: {
        university: 'BSTU',
        speciality: 'hacker',
        year: 2025,
        department: {
            faculty: 'FIT',
            group: 8,
        },
        exams: [
            {
                maths: true,
                mark: 8,
                ASD: {
                    name: 'Gorkusha',
                    degree: 'PhD',
                    articles: [
                        { title: "Article 1", pagesNumber: 3 },
                        { title: "Article 2", pagesNumber: 5 },
                        { title: "Article 3", pagesNumber: 1 },
                    ]
                }
            },
            {
                programming: true,
                mark: 10,
                professor: {
                    name: 'Gorkusha',
                    degree: 'PhD',
                    articles: [
                        { title: "Article 4", pagesNumber: 3 },
                        { title: "Article 5", pagesNumber: 5 },
                        { title: "Article 6", pagesNumber: 1 },
                    ]
                }
            },
        ]
    }
};

let deepCopy2: GorkushaDeep = structuredClone(gorkushaDeep);
console.log("9 задание");
console.log(gorkushaDeep.name === deepCopy2.name);
console.log(gorkushaDeep.studies.speciality === deepCopy2.studies.speciality);
console.log(gorkushaDeep.studies.exams[1].professor.articles[1] === deepCopy2.studies.exams[1].professor.articles[1]);

let gorkushaDeepCopy: GorkushaDeep = structuredClone(gorkushaDeep);
gorkushaDeepCopy.studies.exams[0].ASD.articles[2]!.pagesNumber = 100;

console.log(`"Title:" ${gorkushaDeep.studies.exams[0].ASD.articles[2]!.title} "Page numbers (original):" ${gorkushaDeep.studies.exams[0].ASD.articles[2]!.pagesNumber}`);
console.log(`"Title:" ${gorkushaDeepCopy.studies.exams[0].ASD.articles[2]!.title} "Page numbers (copy):" ${gorkushaDeepCopy.studies.exams[0].ASD.articles[2]!.pagesNumber}`);

// Задание 10
interface Post {
    id: number;
    message: string;
    likesCount: number;
}

interface ProfilePage {
    posts: Post[];
    newPostText: string;
}

interface Dialog {
    id: number;
    name: string;
}

interface Message {
    id: number;
    message: string;
}

interface DialogsPage {
    dialogs: Dialog[];
    messages: Message[];
}

interface State {
    profilePage: ProfilePage;
    dialogsPage: DialogsPage;
    sidebar: any[];
}

interface Store {
    state: State;
}

let store: Store = {
    state: {
        profilePage: {
            posts: [
                { id: 1, message: 'gorkusha', likesCount: 1000000 },
                { id: 2, message: 'gorkusha2', likesCount: 1000000 },
            ],
            newPostText: 'About gorkusha',
        },
        dialogsPage: {
            dialogs: [
                { id: 1, name: 'gorkusha' },
                { id: 2, name: 'gorkusha2' },
                { id: 3, name: 'gorkusha3' },
                { id: 4, name: 'gorkusha4' },
            ],
            messages: [
                { id: 1, message: 'hihihi' },
                { id: 2, message: 'hihihihahaha' },
                { id: 3, message: 'hihihihahahahehehe' },
            ],
        },
        sidebar: [],
    },
};

let storeCopy: Store = structuredClone(store);
console.log("10 задание");
console.log(store.state.profilePage.posts[1] === storeCopy.state.profilePage.posts[1]);
console.log(store.state.dialogsPage.dialogs[1] === storeCopy.state.dialogsPage.dialogs[1]);
console.log(store.state.dialogsPage.messages[1] === storeCopy.state.dialogsPage.messages[1]);

let storeCopyMsg0: Store = structuredClone(store);
storeCopyMsg0.state.dialogsPage.messages[0]!.message = "";
let storeCopyMsg1: Store = structuredClone(store);
storeCopyMsg1.state.dialogsPage.messages[1]!.message = "-_-";
let storeCopyMsg2: Store = structuredClone(store);
storeCopyMsg2.state.dialogsPage.messages[2]!.message = "hahaha";

console.log(`"Messages:" ${store.state.dialogsPage.messages[0]!.message}`);
console.log(`"Messages:" ${storeCopyMsg0.state.dialogsPage.messages[0]!.message}`);
console.log(`"Messages:" ${store.state.dialogsPage.messages[1]!.message}`);
console.log(`"Messages:" ${storeCopyMsg1.state.dialogsPage.messages[1]!.message}`);
console.log(`"Messages:" ${store.state.dialogsPage.messages[2]!.message}`);
console.log(`"Messages:" ${storeCopyMsg2.state.dialogsPage.messages[2]!.message}`);

interface GorkushaBase {
    name: string;
    age: number;
}
interface GorkushaId {
    id: number;
}
interface GorkushaExtended extends GorkushaId, GorkushaBase {}