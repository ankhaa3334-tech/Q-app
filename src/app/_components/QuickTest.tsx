"use client";
import { Button } from "@/components/ui/button";
import GeminiIcon from "../icons/GeminiIcon";
import { XIcon } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

type QuickTestProps = {
  quiz?: QuizQuestion[];
  setStep: React.Dispatch<React.SetStateAction<number>>;
  setResult: React.Dispatch<
    React.SetStateAction<
      {
        question: string;
        selected: string;
        correct: string;
        isCorrect: boolean;
      }[]
    >
  >;
  setSelectedOptions: React.Dispatch<React.SetStateAction<number[]>>;
};

type QuizQuestion = {
  question: string;
  options: string[];
  answer?: string;
};

const getCorrectAnswerText = (question: QuizQuestion) => {
  const rawAnswer = question.answer?.trim();

  if (!rawAnswer) {
    return "";
  }

  const parsedIndex = Number(rawAnswer);

  if (
    Number.isInteger(parsedIndex) &&
    parsedIndex >= 0 &&
    parsedIndex < question.options.length
  ) {
    return question.options[parsedIndex];
  }

  return rawAnswer;
};

export default function QuickTest({
  setStep,
  quiz,
  setSelectedOptions,
  setResult,
}: QuickTestProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const parsedQuiz: QuizQuestion[] = Array.isArray(quiz)
    ? quiz
    : JSON.parse(quiz as unknown as string);
  const currentQuestion = parsedQuiz[currentQuestionIndex];

  const handleAnswerClick = (optionIndex: number) => {
    const selectedAnswer = currentQuestion.options[optionIndex];
    const correctAnswer = getCorrectAnswerText(currentQuestion);

    setSelectedOptions((prev) => [...prev, optionIndex]);
    setResult((prev) => [
      ...prev,
      {
        question: currentQuestion.question,
        selected: selectedAnswer,
        correct: correctAnswer,
        isCorrect: selectedAnswer === correctAnswer,
      },
    ]);

    if (currentQuestionIndex < parsedQuiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep(4);
    }
  };

  return (
    <div className="w-full">
      <div className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-[0_24px_70px_rgba(2,6,23,0.45)] backdrop-blur-2xl sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
            <GeminiIcon />
                <div className="text-[24px] font-semibold tracking-[-0.02em] text-slate-100">
                  Quick test
                </div>
              </div>
              <div className="text-sm leading-6 text-slate-400">
                Take a quick test about your knowledge from your content.
              </div>
            </div>
            <Dialog>
              <form>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-10 w-10 cursor-pointer rounded-xl border-white/10 bg-white/6 text-slate-300 transition-colors hover:bg-white/10 hover:text-slate-100"
                  >
                    <XIcon className="size-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="border-white/10 bg-slate-950/65 p-6 backdrop-blur-2xl sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle className="text-[24px] font-semibold tracking-[-0.02em] text-slate-100">
                      Are you sure?
                    </DialogTitle>
                    <DialogDescription className="text-sm leading-6 text-red-500">
                      If you press &apos;Cancel&apos;, this quiz will restart
                      from the beginning.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter className="flex-col gap-3 sm:flex-row sm:justify-between">
                    <DialogClose asChild>
                      <Button
                        type="submit"
                        className="h-11 w-full rounded-xl bg-blue-500 text-slate-950 hover:bg-blue-400 sm:w-auto"
                      >
                        Go back
                      </Button>
                    </DialogClose>
                    <Button
                      variant="outline"
                      className="h-11 w-full rounded-xl border-slate-700 text-slate-300 hover:bg-slate-800 sm:w-auto"
                      onClick={() => setStep(1)}
                    >
                      Cancel quiz
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </form>
            </Dialog>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-5 backdrop-blur-md sm:p-6">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="text-lg font-medium leading-7 text-slate-100">
                  {currentQuestion.question}
                </div>
                <div className="text-base font-medium text-slate-200">
                  {currentQuestionIndex + 1}/
                  <span className="text-sm font-medium text-slate-500">
                    {parsedQuiz.length}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((option, optionIndex) => (
                  <Button
                    key={optionIndex}
                    variant="outline"
                    className="h-auto min-h-14 cursor-pointer justify-start rounded-2xl border-white/10 bg-white/6 px-4 py-3 text-left text-sm leading-6 text-slate-300 whitespace-normal transition-colors hover:bg-white/10 hover:text-slate-100"
                    onClick={() => handleAnswerClick(optionIndex)}
                  >
                    {optionIndex + 1}. {option}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
