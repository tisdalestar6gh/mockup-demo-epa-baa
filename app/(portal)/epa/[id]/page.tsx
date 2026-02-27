"use client";

import { use, Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getStatusColor,
  mockPAs,
  mockQuestionSets,
} from "@/lib/mock-data";

export default function PADetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="py-20 text-center text-steel">Loading...</div>}>
      <PADetailContent params={params} />
    </Suspense>
  );
}

function PADetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const pa = mockPAs.find((p) => p.id === id);
  const questionSets = mockQuestionSets.filter((qs) => qs.paId === id);
  const pendingQs = questionSets.filter((qs) => qs.status === "Pending");
  const completedQs = questionSets.filter((qs) => qs.status === "Completed");

  if (!pa) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-lg font-semibold text-charcoal">PA Not Found</h2>
        <p className="mt-2 text-sm text-steel">
          The prior authorization you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link className="mt-4" href="/status">
          <Button type="button" variant="outline">Back to PA List</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Link className="text-steel hover:text-charcoal" href="/status">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <title>Back</title>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </Link>
            <h1 className="text-2xl font-bold text-charcoal">{pa.referenceNumber}</h1>
            <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${getStatusColor(pa.status)}`}>
              {pa.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-steel">
            {pa.submittedDate ? <>Submitted {pa.submittedDate} &middot; </> : null}Last updated {pa.lastUpdated}
          </p>
        </div>
        {pa.status === "More Information Needed" && pendingQs.length > 0 && (
          <Link href={`/questions/${pendingQs.at(0)?.id}`}>
            <Button className="bg-orange-600 hover:bg-orange-700" type="button">
              <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <title>Respond</title>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
              </svg>
              Respond to Questions
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Member Information */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Member Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="Name" value={pa.memberName} />
            <InfoRow label="Member ID" value={pa.memberId} />
            <InfoRow label="Date of Birth" value={pa.memberDob} />
          </CardContent>
        </Card>

        {/* Medication Information */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Medication Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="Medication" value={pa.medicationName} />
            <InfoRow label="NDC Code" value={pa.ndcCode} />
            <InfoRow label="PBM" value={pa.pbm} />
          </CardContent>
        </Card>

        {/* Diagnosis */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Diagnosis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="ICD-10" value={pa.diagnosisCode} />
            <InfoRow label="Description" value={pa.diagnosisDescription} />
            <InfoRow label="Provider" value={pa.providerName} />
          </CardContent>
        </Card>
      </div>

      {/* Decision Details (if applicable) */}
      {pa.decisionDate && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Decision Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <InfoRow label="Decision Date" value={pa.decisionDate} />
              {pa.expirationDate && (
                <InfoRow label="Expiration Date" value={pa.expirationDate} />
              )}
              <InfoRow label="Decision" value={pa.status} />
            </div>
            {pa.notes && (
              <div className="mt-4 rounded-lg bg-gray-50 p-4">
                <p className="text-sm text-charcoal-light">{pa.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Manual PA prompt for rejected PAs (ePA workflow not available) */}
      {pa.status === "Rejected" && (
        <Card className="border-2 border-dashed border-orange-300 bg-orange-50/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <title>Manual Form</title>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-orange-800">Complete a Manual Prior Authorization</h3>
                <p className="mt-1 text-sm text-orange-700">
                  The ePA workflow is not available for this request. You will need to submit a manual Prior Authorization form directly to the health plan.
                  The form will need to be completed in full — no information will be carried over.
                </p>
                <Link href={`/manual-pa?paId=${pa.id}`}>
                  <Button className="mt-4 bg-orange-600 hover:bg-orange-700" type="button">
                    <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <title>Form</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Complete Manual PA Form
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes (if no decision yet) */}
      {!pa.decisionDate && pa.notes && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-600">{pa.notes}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pending Question Sets */}
      {pendingQs.length > 0 && (
        <Card className="border-orange-200 bg-orange-50/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-orange-800">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <title>Questions</title>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
              Pending Question Sets
            </CardTitle>
            <CardDescription className="text-orange-600">
              Additional information has been requested
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingQs.map((qs) => (
              <div className="flex items-center justify-between rounded-lg border border-orange-200 bg-white p-4" key={qs.id}>
                <div>
                  <div className="text-sm font-medium text-charcoal">
                    {qs.questions.length} question(s) &middot; Received {qs.receivedDate}
                  </div>
                  <div className="text-xs text-orange-600">Due: {qs.dueDate}</div>
                </div>
                <Link href={`/questions/${qs.id}`}>
                  <Button className="bg-orange-600 hover:bg-orange-700" size="sm" type="button">
                    Respond
                  </Button>
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Completed Question Sets (read-only) */}
      {completedQs.length > 0 && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-charcoal">
              <svg className="h-5 w-5 text-teal-dark" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <title>Completed</title>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Completed PA Form
            </CardTitle>
            <CardDescription>
              Questions and responses submitted to the PBM
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {completedQs.map((qs) => (
              <div className="space-y-4" key={qs.id}>
                <div className="flex items-center gap-3 text-xs text-steel">
                  <span>Received: {qs.receivedDate}</span>
                  <span>&middot;</span>
                  <span>Responded: {qs.dueDate}</span>
                  <span className="inline-flex items-center rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-dark">
                    Completed
                  </span>
                </div>
                {qs.questions.map((q, index) => (
                  <div className="rounded-lg border border-gray-100 bg-gray-50/50 p-4" key={q.id}>
                    <div className="flex items-start gap-3">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-dark">
                        {index + 1}
                      </span>
                      <div className="flex-1 space-y-2">
                        <p className="text-sm font-medium text-charcoal">{q.text}</p>
                        {q.answer ? (
                          <div className="rounded-md border border-teal-100 bg-white p-3">
                            {q.type === "file" ? (
                              <div className="flex items-center gap-2 text-sm text-brand">
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                  <title>File</title>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
                                </svg>
                                {q.answer}
                              </div>
                            ) : (
                              <p className="text-sm text-charcoal-light">{q.answer}</p>
                            )}
                          </div>
                        ) : (
                          <p className="text-xs italic text-steel-light">No response provided</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Timeline */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <TimelineItem
              date={pa.lastUpdated}
              description={pa.status === "More Information Needed" ? "Additional information requested from provider" : `Status updated to ${pa.status}`}
              title={`Status: ${pa.status}`}
            />
            {pa.decisionDate && (
              <TimelineItem
                date={pa.decisionDate}
                description={pa.notes || "Decision rendered"}
                title={`Decision: ${pa.status}`}
              />
            )}
            {pa.submittedDate ? (
              <TimelineItem
                date={pa.submittedDate}
                description={`ePA submitted for ${pa.medicationName} (NDC: ${pa.ndcCode})`}
                title="ePA Submitted"
              />
            ) : (
              <TimelineItem
                date={pa.lastUpdated}
                description={`ePA created for ${pa.medicationName} (NDC: ${pa.ndcCode})`}
                title="ePA Created"
              />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-steel">{label}</dt>
      <dd className="mt-0.5 text-sm text-charcoal">{value}</dd>
    </div>
  );
}

function TimelineItem({
  title,
  description,
  date,
}: {
  title: string;
  description: string;
  date: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="flex h-3 w-3 items-center justify-center rounded-full bg-brand" />
        <div className="w-px flex-1 bg-gray-200" />
      </div>
      <div className="pb-4">
        <div className="text-sm font-medium text-charcoal">{title}</div>
        <div className="text-xs text-steel">{description}</div>
        <div className="mt-1 text-xs text-steel-light">{date}</div>
      </div>
    </div>
  );
}

