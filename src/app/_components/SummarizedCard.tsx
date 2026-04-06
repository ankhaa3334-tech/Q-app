"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import GeminiIcon from "../icons/GeminiIcon";
import BookIcon from "../icons/BookIcon";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import axios from "axios";

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer?: string;
  answer?: string;
};

type SummarizedCardProps = {
  quiz: QuizQuestion[];
  setQuiz: React.Dispatch<React.SetStateAction<QuizQuestion[]>>;
  summary: string;
  setSummary: React.Dispatch<React.SetStateAction<string>>;
  title: string;
  content: string;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  articleId: string;
};

export default function SummarizedCard({
  setQuiz,
  summary,
  title,
  content,
  setStep,
  articleId,
}: SummarizedCardProps) {
  const [loading, setLoading] = useState<boolean>(false);

  const handleTakeQuiz = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (loading) return;
    if (!articleId) {
      console.error("articleId is missing");
      return;
    }

    setLoading(true);

    try {
      const quizRes = await axios.post(`/api/article/${articleId}/quizzes`);

      console.log("quiz saved:", quizRes.data);

      const quizzes = quizRes.data.quizzes;

      if (!Array.isArray(quizzes) || quizzes.length === 0) {
        console.error("No quizzes returned:", quizzes);
        return;
      }

      setQuiz(quizzes);
      setStep(3);
    } catch (err: unknown) {
      const axiosError = err as {
        response?: { data?: unknown };
        message?: string;
      };

      console.error(
        "HANDLE TAKE QUIZ ERROR:",
        axiosError?.response?.data || axiosError?.message,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full rounded-3xl border border-white/10 bg-white/8 shadow-[0_24px_70px_rgba(2,6,23,0.45)] backdrop-blur-2xl">
      <CardHeader className="space-y-3 px-6 pb-0 pt-6 sm:px-8 sm:pt-8">
        <div className="flex items-center gap-2.5">
          <GeminiIcon />
          <CardTitle className="text-[24px] font-semibold tracking-[-0.02em] text-slate-100">
            Article Quiz Generator
          </CardTitle>
        </div>
        <CardDescription className="text-sm text-slate-400">
          Your article has been summarized. Review it, then generate a quiz.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 px-6 py-6 sm:px-8">
        <CardDescription className="flex items-center gap-2 text-sm text-slate-400">
          <BookIcon /> Summarized content
        </CardDescription>

        <div className="text-[26px] font-semibold leading-8 tracking-[-0.02em] text-slate-100">
          {title}
        </div>

        <div className="max-h-[360px] overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/25 p-4 text-sm leading-6 text-slate-300 backdrop-blur-md">
          {summary}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 px-6 pb-6 pt-0 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pb-8">
        <Dialog>
          <form>
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full cursor-pointer rounded-xl border-white/10 bg-white/6 text-sm text-slate-200 transition-colors hover:bg-white/10 sm:w-auto"
              >
                See content
              </Button>
            </DialogTrigger>

            <DialogContent className="border-white/10 bg-slate-950/65 p-6 backdrop-blur-2xl sm:max-w-3xl">
              <DialogHeader>
                <DialogTitle className="text-[24px] font-semibold tracking-[-0.02em] text-slate-100">
                  {title}
                </DialogTitle>
                <div className="max-h-[60vh] overflow-y-auto pt-2 text-sm leading-6 text-slate-300">
                  {content}
                </div>
              </DialogHeader>
            </DialogContent>
          </form>
        </Dialog>

        <Button
          type="button"
          className="h-11 w-full cursor-pointer rounded-xl bg-blue-500 px-5 text-sm font-medium text-slate-950 transition-colors hover:bg-blue-400 disabled:bg-slate-700 disabled:text-slate-400 sm:w-auto"
          disabled={loading || !articleId}
          onClick={handleTakeQuiz}
        >
          {loading ? "Take a quiz..." : "Take a quiz"}
        </Button>
      </CardFooter>
    </Card>
  );
}
