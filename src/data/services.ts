export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Digital Marketing",
    description:
      "Strategic online marketing campaigns including SEO, SEM, and social media management to boost your digital presence.",
    icon: "📱",
  },
  {
    id: 2,
    title: "Brand Strategy",
    description:
      "Comprehensive brand development from identity design to positioning and messaging that resonates with your audience.",
    icon: "🎯",
  },
  {
    id: 3,
    title: "Content Creation",
    description:
      "Engaging content across all mediums including video, photography, copywriting, and graphic design.",
    icon: "✍️",
  },
  {
    id: 4,
    title: "Market Research",
    description:
      "Data-driven insights and analytics to understand market trends, customer behavior, and competitive landscapes.",
    icon: "📊",
  },
  {
    id: 5,
    title: "Public Relations",
    description:
      "Media relations, crisis communication, and reputation management to maintain a positive public image.",
    icon: "📡",
  },
  {
    id: 6,
    title: "Event Marketing",
    description:
      "End-to-end event planning and execution for product launches, conferences, and promotional activations.",
    icon: "🎪",
  },
];
