import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DesiredActivityQuestion from "@/components/onboarding/questions/DesiredActivityQuestion";
import MultiSelectList from "@/components/onboarding/questions/MultiSelectList";
import QuestionShell from "@/components/onboarding/questions/QuestionShell";
import SingleSelectList from "@/components/onboarding/questions/SingleSelectList";
import { useAppModal } from "@/context/ModalContext";
import { useAuth } from "@/context/AuthContext";
import { onboardingService } from "@/services/onboardingService";
import { onboardingStorage } from "@/utils/onboardingStorage";

const FOCUS_AREAS = [
  { label: "Mind & focus", emoji: "🧠" },
  { label: "Health & fitness", emoji: "🏃" },
  { label: "Learning", emoji: "📚" },
  { label: "Work & career", emoji: "💼" },
  { label: "Personal growth", emoji: "🎨" },
  { label: "Something else", emoji: "🌱" },
];

const STARTING_POINTS = [
  { label: "Something really easy" },
  { label: "A small challenge" },
  { label: "Somewhere in between" },
  { label: "I'll decide as I go" },
];

const BEST_TIMES = [
  { label: "Morning", emoji: "🌅" },
  { label: "Afternoon", emoji: "☀️" },
  { label: "Evening", emoji: "🌙" },
  { label: "It depends" },
];

const OnboardingQuestions = () => {
  const router = useRouter();
  const { user } = useAuth();
  const { showSuccess, showError } = useAppModal();

  const [step, setStep] = useState(0);
  const [focusAreas, setFocusAreas] = useState<string[]>([]);
  const [desiredActivity, setDesiredActivity] = useState("");
  const [startingPoint, setStartingPoint] = useState<string | null>(null);
  const [bestTime, setBestTime] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const answersRef = useRef<{ [key: string]: string | string[] }>({});

  const totalSteps = 4;

  const toggleFocusArea = (label: string) => {
    setFocusAreas((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const handleNext = () => {
    if (step === 0) answersRef.current.focus_areas = focusAreas;
    if (step === 1) answersRef.current.desired_activity = desiredActivity.trim();
    if (step === 2) answersRef.current.starting_point = startingPoint!;
    if (step === 3) {
      answersRef.current.best_time = bestTime!;
      handleSubmit();
      return;
    }
    setStep((s) => s + 1);
  };

  const canContinue = () => {
    if (step === 0) return focusAreas.length > 0;
    if (step === 1) return desiredActivity.trim().length > 0;
    if (step === 2) return startingPoint !== null;
    if (step === 3) return bestTime !== null;
    return false;
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const answers = Object.entries(answersRef.current).map(
        ([questionKey, answer]) => ({ questionKey, answer })
      );
      await onboardingService.saveAnswers(answers);
      if (user?.id) await onboardingStorage.markComplete(user.id);
      showSuccess(
        "You're all set. Time for your first tiny win.",
        "Welcome to TinyWins"
      );
      router.replace("/(tabs)/home");
    } catch (err) {
      console.log(err, "Couldn't save onboarding answers");
      showError(
        "We couldn't save your answers. You can retry from your profile.",
        "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      {step === 0 && (
        <QuestionShell
          step={step}
          totalSteps={totalSteps}
          title="What would you like to work on?"
          subtitle="Pick everything that feels relevant. This helps us suggest habits that fit you."
          buttonText="Continue"
          onPress={handleNext}
          disabled={!canContinue()}
        >
          <MultiSelectList
            options={FOCUS_AREAS}
            selected={focusAreas}
            onToggle={toggleFocusArea}
          />
        </QuestionShell>
      )}

      {step === 1 && (
        <QuestionShell
          step={step}
          totalSteps={totalSteps}
          title="What have you been wanting to do more often?"
          subtitle="No pressure — just what's been on your mind."
          buttonText="Continue"
          onPress={handleNext}
          disabled={!canContinue()}
        >
          <DesiredActivityQuestion
            value={desiredActivity}
            onChange={setDesiredActivity}
            examples={[
              "Read before bed",
              "Go for walks",
              "Practice coding",
              "Drink more water",
              "Journal",
            ]}
          />
        </QuestionShell>
      )}

      {step === 2 && (
        <QuestionShell
          step={step}
          totalSteps={totalSteps}
          title="What's a comfortable starting point for you?"
          subtitle="There's no wrong answer — this just shapes your suggestions."
          buttonText="Continue"
          onPress={handleNext}
          disabled={!canContinue()}
        >
          <SingleSelectList
            options={STARTING_POINTS}
            selected={startingPoint}
            onSelect={setStartingPoint}
          />
        </QuestionShell>
      )}

      {step === 3 && (
        <QuestionShell
          step={step}
          totalSteps={totalSteps}
          title="When do you usually have time for yourself?"
          subtitle="We'll use this to suggest gentle reminder times."
          buttonText="Finish"
          onPress={handleNext}
          disabled={!canContinue()}
          loading={saving}
        >
          <SingleSelectList
            options={BEST_TIMES}
            selected={bestTime}
            onSelect={setBestTime}
          />
        </QuestionShell>
      )}
    </SafeAreaView>
  );
};

export default OnboardingQuestions;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
