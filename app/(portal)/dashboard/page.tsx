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
import {
  getStatusColor,
  mockPAs,
  mockQuestionSets,
} from "@/lib/mock-data";

const stats = [
  {
    label: "Total PAs",
    value: mockPAs.length,
    change: "+3 this week",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>Total PAs</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    color: "bg-brand-50 text-brand",
  },
  {
    label: "Pending Review",
    value: mockPAs.filter((pa) => ["Created", "Pending"].includes(pa.status)).length,
    change: "2 urgent",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>Pending Review</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "bg-steel-50 text-steel",
  },
  {
    label: "Action Required",
    value: mockQuestionSets.filter((qs) => qs.status === "Pending").length + mockPAs.filter((pa) => pa.status === "Rejected").length,
    change: "Respond by due date",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>Action Required</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
    color: "bg-orange-50 text-orange-600",
  },
  {
    label: "Approved",
    value: mockPAs.filter((pa) => pa.status === "Approved").length,
    change: "This month",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>Approved</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "bg-teal-50 text-teal-dark",
  },
];

export default function DashboardPage() {
  const recentPAs = mockPAs.slice(0, 6);
  const pendingQuestions = mockQuestionSets.filter((qs) => qs.status === "Pending");
  const rejectedPAs = mockPAs.filter((pa) => pa.status === "Rejected");
  const hasActionItems = pendingQuestions.length > 0 || rejectedPAs.length > 0;

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-charcoal">Dashboard</h1>
          <p className="mt-1 text-sm text-steel">
            Welcome back, Dr. Chen. Here&apos;s your PA overview.
          </p>
        </div>
        <Link href="/epa/new">
          <Button className="bg-brand hover:bg-brand-dark" type="button">
            <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <title>Plus</title>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New ePA Request
          </Button>
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card className="border-0 shadow-sm" key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-steel">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold text-charcoal">{stat.value}</p>
                  <p className="mt-1 text-xs text-steel-light">{stat.change}</p>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Action items column */}
        {hasActionItems && (
          <div className="space-y-6 lg:col-span-1">
            {/* Action Required - ePA Question Sets */}
            {pendingQuestions.length > 0 && (
              <Card className="border-orange-200 bg-orange-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base text-orange-800">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <title>Alert</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                    ePA Action Required
                  </CardTitle>
                  <CardDescription className="text-orange-600">
                    {pendingQuestions.length} question set(s) need your response
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {pendingQuestions.map((qs) => (
                    <Link
                      className="block rounded-lg border border-orange-200 bg-white p-3 transition-colors hover:border-orange-300 hover:bg-orange-50"
                      href={`/questions/${qs.id}`}
                      key={qs.id}
                    >
                      <div className="text-sm font-medium text-charcoal">{qs.paReferenceNumber}</div>
                      <div className="text-xs text-steel">{qs.memberName} &mdash; {qs.medicationName}</div>
                      <div className="mt-1 text-xs font-medium text-orange-600">
                        Due: {qs.dueDate}
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Manual PA Required - Rejected PAs */}
            {rejectedPAs.length > 0 && (
              <Card className="border-red-200 bg-red-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base text-red-800">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <title>Manual PA</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    Manual PA Required
                  </CardTitle>
                  <CardDescription className="text-red-600">
                    {rejectedPAs.length} rejected ePA(s) require a manual PA submission
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {rejectedPAs.map((pa) => (
                    <Link
                      className="block rounded-lg border border-red-200 bg-white p-3 transition-colors hover:border-red-300 hover:bg-red-50"
                      href={`/epa/${pa.id}`}
                      key={pa.id}
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-charcoal">{pa.referenceNumber}</div>
                        <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${getStatusColor(pa.status)}`}>
                          {pa.status}
                        </span>
                      </div>
                      <div className="text-xs text-steel">{pa.memberName} &mdash; {pa.medicationName}</div>
                      <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <title>Arrow</title>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                        Complete Manual PA Form
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Recent PAs */}
        <Card className={`border-0 shadow-sm ${hasActionItems ? "lg:col-span-2" : "lg:col-span-3"}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base">Recent Prior Authorizations</CardTitle>
              <CardDescription>Your latest PA submissions</CardDescription>
            </div>
            <Link href="/status">
              <Button size="sm" type="button" variant="outline">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {/* Table header */}
              <div className="grid grid-cols-12 gap-4 border-b border-gray-100 pb-2 text-xs font-medium uppercase tracking-wide text-steel">
                <div className="col-span-2">Reference</div>
                <div className="col-span-3">Member</div>
                <div className="col-span-3">Medication</div>
                <div className="col-span-3">Status</div>
                <div className="col-span-1">Date</div>
              </div>
              {/* Table rows */}
              {recentPAs.map((pa) => (
                <Link
                  className={`grid grid-cols-12 items-center gap-4 rounded-lg py-3 transition-colors ${pa.status === "Rejected" ? "bg-red-50/60 hover:bg-red-50" : "hover:bg-gray-50"}`}
                  href={`/epa/${pa.id}`}
                  key={pa.id}
                >
                  <div className="col-span-2">
                    <span className="text-sm font-medium text-brand">{pa.referenceNumber}</span>
                  </div>
                  <div className="col-span-3 text-sm text-charcoal">{pa.memberName}</div>
                  <div className="col-span-3 text-sm text-steel truncate">{pa.medicationName}</div>
                  <div className="col-span-3 flex items-center gap-2">
                    <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${getStatusColor(pa.status)}`}>
                      {pa.status}
                    </span>
                    {pa.status === "Rejected" && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <title>Attention</title>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <div className="col-span-1 text-xs text-steel-light">{pa.submittedDate ? pa.submittedDate.slice(5) : "—"}</div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
