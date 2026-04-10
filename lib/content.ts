export type PricingPlan = {
  name: string;
  price: string;
  specs: string[];
  highlight?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Basic",
    price: "₹5,000/month",
    specs: ["GTX 1660 / RTX 2060", "16GB RAM", "512GB SSD", "Dedicated environment"],
  },
  {
    name: "Starter",
    price: "₹10,000/month",
    specs: [
      "RTX 3060 12GB",
      "Up to 32GB RAM",
      "1TB SSD",
      "Ready AI stack",
    ],
  },
  {
    name: "Pro",
    price: "₹20,000/month",
    specs: [
      "RTX 4060 Ti (16GB VRAM)",
      "16GB RAM",
      "1TB NVMe SSD",
      "Priority support",
    ],
    highlight: true,
  },
  {
    name: "Advanced",
    price: "₹50,000/month",
    specs: ["RTX 4090", "64GB RAM", "High compute throughput", "Dedicated environment"],
  },
  {
    name: "Enterprise",
    price: "₹1,00,000/month",
    specs: ["Multi-GPU / A100 / 2x4090", "128GB RAM", "Custom topology", "Priority support"],
  },
];

export const features = [
  {
    title: "Dedicated GPU Servers",
    description: "No shared hardware. Every deployment gets dedicated resources.",
  },
  {
    title: "Ready-to-Use Environment",
    description: "Pre-installed PyTorch, CUDA, and Stable Diffusion stack.",
  },
  {
    title: "Affordable vs AWS",
    description: "Predictable monthly plans built for AI teams and creators.",
  },
  {
    title: "India-Based Low Latency",
    description: "Faster access for India-first products and regional teams.",
  },
  {
    title: "Personal Support",
    description: "Direct technical guidance to unblock your workloads quickly.",
  },
];

export const workflowSteps = [
  { title: "Request trial", description: "Share your workload and team requirements." },
  { title: "Get instant access", description: "Provisioning is fast and onboarding is smooth." },
  { title: "Start building", description: "Run inference, training, and creative pipelines." },
];
