import type { AnalysisResult } from '../types'

export const mockResults: Record<string, AnalysisResult> = {
  male: {
    animalType: '여우상',
    tagline: '섹시한 밀당고수',
    matchRate: 97,
    description:
      '여우상(사막여우상 포함)은 갸름한 턱선, 긴 눈매, 세련되고 도도하면서도 매혹적인 분위기를 풍기는 얼굴형을 말합니다. 고양이상과 비슷하지만, 중안부가 조금 더 길고 영리한 이미지가 강조되는 것이 특징이며, 주로 연예계에서 냉미녀/냉남미녀로 언급됩니다.',
    celebrities: ['차은우', '원빈', '현빈'],
    scores: [
      { name: '여우상', percentage: 97 },
      { name: '곰상', percentage: 20 },
      { name: '강아지상', percentage: 20 },
      { name: '사슴상', percentage: 12 },
    ],
  },
  female: {
    animalType: '여우상',
    tagline: '섹시한 밀당고수',
    matchRate: 97,
    description:
      '여우상(사막여우상 포함)은 갸름한 턱선, 긴 눈매, 세련되고 도도하면서도 매혹적인 분위기를 풍기는 얼굴형을 말합니다. 고양이상과 비슷하지만, 중안부가 조금 더 길고 영리한 이미지가 강조되는 것이 특징이며, 주로 연예계에서 냉미녀/냉남미녀로 언급됩니다.',
    celebrities: ['태연 (소녀시대)', '사쿠라 (르세라핌)', '아사 (베이비몬스터)'],
    scores: [
      { name: '여우상', percentage: 97 },
      { name: '곰상', percentage: 20 },
      { name: '강아지상', percentage: 20 },
      { name: '사슴상', percentage: 12 },
    ],
  },
}
