"use client";

import { use, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockQuestionSets } from "@/lib/mock-data";

export default function QuestionSetResponsePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="py-20 text-center text-steel">Loading...</div>}>
      <QuestionSetContent params={params} />
    </Suspense>
  );
}

function QuestionSetContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const qs = mockQuestionSets.find((q) => q.id === id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkboxAnswers, setCheckboxAnswers] = useState<Record<string, string[]>>({});

  if (!qs) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-lg font-semibold text-charcoal">Question Set Not Found</h2>
        <p className="mt-2 text-sm text-steel">
          This question set doesn&apos;t exist or has already been completed.
        </p>
        <Link className="mt-4" href="/questions">
          <Button type="button" variant="outline">Back to Questions</Button>
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      router.push("/questions");
    }, 1000);
  };

  const updateAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const toggleCheckbox = (questionId: string, value: string) => {
    setCheckboxAnswers((prev) => {
      const current = prev[questionId] ?? [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [questionId]: updated };
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <Link className="text-steel hover:text-charcoal" href="/questions">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <title>Back</title>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-charcoal">Respond to Questions</h1>
        </div>
        <p className="mt-1 text-sm text-steel">
          {qs.paReferenceNumber} &middot; {qs.memberName} &middot; {qs.medicationName}
        </p>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
        <svg className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <title>Info</title>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
        <div>
          <p className="text-sm font-medium text-orange-800">Response Required</p>
          <p className="text-xs text-orange-600">
            Please answer the following questions by <strong>{qs.dueDate}</strong> to avoid delays in processing your PA request.
          </p>
        </div>
      </div>

      {/* Questions Form */}
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          {qs.questions.map((question, index) => (
            <Card className="border-0 shadow-sm" key={question.id}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-start gap-2 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-dark">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">
                    {question.text}
                    {question.required && <span className="ml-1 text-red-500">*</span>}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pl-14">
                {question.type === "text" && (
                  <textarea
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    onChange={(e) => updateAnswer(question.id, e.target.value)}
                    placeholder="Enter your response..."
                    required={question.required}
                    value={answers[question.id] ?? ""}
                  />
                )}

                {question.type === "radio" && question.options && (
                  <div className="space-y-2">
                    {question.options.map((option) => (
                      <label className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-gray-50" key={option}>
                        <input
                          checked={answers[question.id] === option}
                          className="h-4 w-4 border-gray-300 accent-brand"
                          name={question.id}
                          onChange={() => updateAnswer(question.id, option)}
                          required={question.required}
                          type="radio"
                          value={option}
                        />
                        <span className="text-sm text-charcoal-light">{option}</span>
                      </label>
                    ))}
                  </div>
                )}

                {question.type === "checkbox" && question.options && (
                  <div className="space-y-2">
                    {question.options.map((option) => (
                      <label className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-gray-50" key={option}>
                        <input
                          checked={(checkboxAnswers[question.id] ?? []).includes(option)}
                          className="h-4 w-4 rounded border-gray-300 accent-brand"
                          onChange={() => toggleCheckbox(question.id, option)}
                          type="checkbox"
                          value={option}
                        />
                        <span className="text-sm text-charcoal-light">{option}</span>
                      </label>
                    ))}
                  </div>
                )}

                {question.type === "select" && question.options && (
                  <Select
                    onValueChange={(val) => updateAnswer(question.id, val)}
                    required={question.required}
                    value={answers[question.id] ?? ""}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      {question.options.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                {question.type === "file" && (
                  <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">
                    <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <title>Upload</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                    <p className="mt-2 text-sm text-gray-500">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400">PDF, JPEG, PNG (max 10MB)</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Submit */}
        <div className="mt-6 flex items-center justify-between rounded-lg border bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            {qs.questions.filter((q) => q.required).length} required question(s)
          </p>
          <div className="flex gap-3">
            <Button type="button" variant="outline">
              Save Draft
            </Button>
            <Button
              className="bg-brand hover:bg-brand-dark"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <title>Loading</title>
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" />
                  </svg>
                  Submitting...
                </span>
              ) : (
                "Submit Responses"
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

