import { apiClient } from "./api";

export interface OnboardingAnswerItem {
  questionKey: string;
  answer: string | string[];
}

export const onboardingService = {
  async saveAnswers(answers: OnboardingAnswerItem[]) {
    return await apiClient("/onboarding", {
      method: "POST",
      body: JSON.stringify({ answers }),
    });
  },

  async getAnswers() {
    return await apiClient("/onboarding");
  },
};
