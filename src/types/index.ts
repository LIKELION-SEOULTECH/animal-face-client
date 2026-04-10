export type Gender = 'male' | 'female'

export interface AnimalScore {
  name: string
  percentage: number
}

export interface AnalysisResult {
  animalType: string
  tagline: string
  matchRate: number
  description: string
  celebrities: string[]
  scores: AnimalScore[]
}
