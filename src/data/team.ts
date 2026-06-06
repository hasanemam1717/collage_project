export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    role: "Department Chair",
    bio: "Leading the department with over 20 years of experience in marketing strategy and academic excellence.",
    image: "/team/team-1.jpg",
  },
  {
    id: 2,
    name: "Prof. James Chen",
    role: "Digital Marketing Director",
    bio: "Expert in digital transformation and online marketing strategies with a passion for data-driven decisions.",
    image: "/team/team-2.jpg",
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    role: "Brand Strategy Lead",
    bio: "Specializing in brand development and consumer behavior with a PhD in Marketing Psychology.",
    image: "/team/team-3.jpg",
  },
  {
    id: 4,
    name: "Prof. Michael Thompson",
    role: "Content Strategy Head",
    bio: "Award-winning content strategist with expertise in multimedia storytelling and content marketing.",
    image: "/team/team-4.jpg",
  },
];
