export interface TeamMemberSocial {
  linkedin?: string;
  x?: string;
  facebook?: string;
}

export type TeamGroup = "founders" | "board" | "team";

export interface TeamMember {
  name: string;
  role: string;
  /** Short line under the role, e.g. a director's specialism. */
  focus?: string;
  photo?: string;
  group: TeamGroup;
  social?: TeamMemberSocial;
}

export const team: TeamMember[] = [
  // Founders
  { name: "Muideen Akinroye", role: "Founder", group: "founders", photo: "/ceo.jpg" },
  { name: "Oluwatobi Abosede", role: "Co-Founder", group: "founders", photo: "/tobi.jpg" },
  { name: "Muyideen Olawumi", role: "Co-Founder", group: "founders", photo: "/mui.jpg" },

  // Board of Directors
  { name: "Tolulope Olanipekun", role: "Director", group: "board", photo: "/tolulope.jpg" },
  { name: "Babatunde Amoo", role: "Director", group: "board", photo: "/babatunde.jpg" },
  { name: "Okunade Charles", role: "Director", focus: "AI & Machine Learning", group: "board", photo: "/charles.jpg" },
  { name: "Semiu Oyetunji", role: "Director", focus: "Cybersecurity", group: "board", photo: "/semiu.jpg" },

  // Team
  { name: "Eliana Tofunmi", role: "Ambassador", group: "team", photo: "/jesutofunmi.jpg" },
  { name: "Mark Oladele", role: "Project Manager", group: "team", photo: "/malea.jpg" },
  { name: "Sharafana Eich", role: "Mobile Developer", group: "team", photo: "/malee.jpg" },
  { name: "Bamigboye Rose", role: "Frontend Developer", group: "team", photo: "/rose.jpg" },
  { name: "James Goslin", role: "Backend Developer", group: "team", photo: "/maleb.jpg" },
  { name: "Akinpelu Peter", role: "Data Analyst", group: "team", photo: "/akin.jpg" },
  { name: "Samson Ezekiel", role: "DevOps Engineer", group: "team", photo: "/maled.jpg" },
  { name: "Francisca Omotosho", role: "Incident Responder", group: "team", photo: "/femaleb.jpg" },
  { name: "Oyedeji Fatai", role: "Software Developer", group: "team", photo: "/fatai.jpg" },
  { name: "Rahmon Mujeedat", role: "QA Officer", group: "team", photo: "/femalea.jpg" },
];

export const teamByGroup = (group: TeamGroup) => team.filter((m) => m.group === group);
