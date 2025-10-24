// Mock data for AgriPulse application

export interface Livestock {
  id: string
  name: string
  type: "cow" | "sheep" | "goat" | "pig" | "chicken"
  breed: string
  age: number
  weight: number
  healthStatus: "healthy" | "sick" | "recovering" | "critical"
  lastCheckup: string
  image: string
}

export interface FeedSchedule {
  id: string
  livestockId: string
  livestockName: string
  feedType: string
  amount: string
  time: string
  completed: boolean
  date: string
}

export interface VetLog {
  id: string
  livestockId: string
  livestockName: string
  date: string
  type: "checkup" | "vaccination" | "treatment" | "surgery"
  description: string
  veterinarian: string
  notes: string
}

export interface GrowthData {
  date: string
  weight: number
  height?: number
}

export const mockLivestock: Livestock[] = [
  {
    id: "1",
    name: "Bessie",
    type: "cow",
    breed: "Holstein",
    age: 3,
    weight: 650,
    healthStatus: "healthy",
    lastCheckup: "2025-01-05",
    image: "/holstein-cow-in-farm.jpg",
  },
  {
    id: "2",
    name: "Dolly",
    type: "sheep",
    breed: "Merino",
    age: 2,
    weight: 75,
    healthStatus: "healthy",
    lastCheckup: "2025-01-03",
    image: "/merino-sheep-in-pasture.jpg",
  },
  {
    id: "3",
    name: "Billy",
    type: "goat",
    breed: "Boer",
    age: 1,
    weight: 45,
    healthStatus: "recovering",
    lastCheckup: "2025-01-08",
    image: "/boer-goat.jpg",
  },
  {
    id: "4",
    name: "Wilbur",
    type: "pig",
    breed: "Yorkshire",
    age: 1,
    weight: 120,
    healthStatus: "healthy",
    lastCheckup: "2025-01-02",
    image: "/yorkshire-pig.jpg",
  },
  {
    id: "5",
    name: "Clucky",
    type: "chicken",
    breed: "Rhode Island Red",
    age: 1,
    weight: 3,
    healthStatus: "healthy",
    lastCheckup: "2025-01-06",
    image: "/rhode-island-red-chicken.jpg",
  },
  {
    id: "6",
    name: "Daisy",
    type: "cow",
    breed: "Jersey",
    age: 4,
    weight: 500,
    healthStatus: "healthy",
    lastCheckup: "2025-01-04",
    image: "/jersey-cow.jpg",
  },
]

export const mockFeedSchedules: FeedSchedule[] = [
  {
    id: "1",
    livestockId: "1",
    livestockName: "Bessie",
    feedType: "Hay & Grain Mix",
    amount: "15 kg",
    time: "06:00",
    completed: true,
    date: "2025-01-10",
  },
  {
    id: "2",
    livestockId: "1",
    livestockName: "Bessie",
    feedType: "Hay & Grain Mix",
    amount: "15 kg",
    time: "18:00",
    completed: false,
    date: "2025-01-10",
  },
  {
    id: "3",
    livestockId: "2",
    livestockName: "Dolly",
    feedType: "Grass & Pellets",
    amount: "3 kg",
    time: "07:00",
    completed: true,
    date: "2025-01-10",
  },
  {
    id: "4",
    livestockId: "3",
    livestockName: "Billy",
    feedType: "Mixed Grains",
    amount: "2 kg",
    time: "08:00",
    completed: false,
    date: "2025-01-10",
  },
  {
    id: "5",
    livestockId: "4",
    livestockName: "Wilbur",
    feedType: "Corn & Soybean",
    amount: "5 kg",
    time: "09:00",
    completed: true,
    date: "2025-01-10",
  },
]

export const mockVetLogs: VetLog[] = [
  {
    id: "1",
    livestockId: "1",
    livestockName: "Bessie",
    date: "2025-01-05",
    type: "checkup",
    description: "Routine health checkup",
    veterinarian: "Dr. Sarah Johnson",
    notes: "All vitals normal. Recommended vitamin supplements.",
  },
  {
    id: "2",
    livestockId: "2",
    livestockName: "Dolly",
    date: "2025-01-03",
    type: "vaccination",
    description: "Annual vaccination",
    veterinarian: "Dr. Michael Chen",
    notes: "Administered standard vaccines. No adverse reactions.",
  },
  {
    id: "3",
    livestockId: "3",
    livestockName: "Billy",
    date: "2025-01-08",
    type: "treatment",
    description: "Minor infection treatment",
    veterinarian: "Dr. Sarah Johnson",
    notes: "Prescribed antibiotics for 7 days. Follow-up in 2 weeks.",
  },
  {
    id: "4",
    livestockId: "4",
    livestockName: "Wilbur",
    date: "2025-01-02",
    type: "checkup",
    description: "Weight monitoring",
    veterinarian: "Dr. Michael Chen",
    notes: "Healthy weight gain. Continue current feed schedule.",
  },
  {
    id: "5",
    livestockId: "6",
    livestockName: "Daisy",
    date: "2024-12-28",
    type: "vaccination",
    description: "Seasonal vaccination",
    veterinarian: "Dr. Sarah Johnson",
    notes: "Completed vaccination schedule for winter season.",
  },
]

export const mockGrowthData: Record<string, GrowthData[]> = {
  "1": [
    { date: "2024-10-01", weight: 600 },
    { date: "2024-11-01", weight: 615 },
    { date: "2024-12-01", weight: 630 },
    { date: "2025-01-01", weight: 650 },
  ],
  "2": [
    { date: "2024-10-01", weight: 68 },
    { date: "2024-11-01", weight: 70 },
    { date: "2024-12-01", weight: 72 },
    { date: "2025-01-01", weight: 75 },
  ],
  "3": [
    { date: "2024-10-01", weight: 35 },
    { date: "2024-11-01", weight: 38 },
    { date: "2024-12-01", weight: 42 },
    { date: "2025-01-01", weight: 45 },
  ],
}
