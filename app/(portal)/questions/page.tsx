"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockQuestionSets } from "@/lib/mock-data";

export default function QuestionsPage() {
  const pending = mockQuestionSets.filter((qs) => qs.status === "Pending");
  const completed = mockQuestionSets.filter((qs) => qs.status === "Completed");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">Question Sets</h1>
        <p className="mt-1 text-sm text-steel">
          Respond to additional information requests for your PA submissions.
        </p>
      </div>

      {/* Pending */}
      {pending.length > 0 ? (
        <div className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-orange-800">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <title>Pending</title>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            Pending Response ({pending.length})
          </h2>
          {pending.map((qs) => (
            <Card className="border-orange-200 bg-orange-50/30 transition-shadow hover:shadow-md" key={qs.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-charcoal">
                        {qs.paReferenceNumber}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
                        {qs.questions.length} question(s)
                      </span>
                    </div>
                    <p className="text-sm text-charcoal-light">
                      {qs.memberName} &mdash; {qs.medicationName}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-steel">
                      <span>Received: {qs.receivedDate}</span>
                      <span className="font-medium text-orange-600">
                        Due: {qs.dueDate}
                      </span>
                    </div>
                  </div>
                  <Link href={`/questions/${qs.id}`}>
                    <Button className="bg-orange-600 hover:bg-orange-700" type="button">
                      Respond
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-0 shadow-sm">
          <CardContent className="flex flex-col items-center py-12">
            <svg className="h-12 w-12 text-teal" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <title>All clear</title>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-charcoal">All Caught Up!</h3>
            <p className="mt-1 text-sm text-steel">
              No pending question sets require your response.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Completed */}
      {completed.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-charcoal-light">
            Previously Completed ({completed.length})
          </h2>
          {completed.map((qs) => (
            <Card className="border-0 shadow-sm opacity-75" key={qs.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-charcoal-light">
                      {qs.paReferenceNumber}
                    </span>
                    <p className="text-sm text-steel">
                      {qs.memberName} &mdash; {qs.medicationName}
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-dark">
                    Completed
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

