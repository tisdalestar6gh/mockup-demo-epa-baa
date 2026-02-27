"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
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
import {
  getStatusColor,
  mockPAs,
  type PAStatus,
} from "@/lib/mock-data";

const statusFilters: Array<PAStatus | "All"> = [
  "All",
  "Created",
  "Pending",
  "More Information Needed",
  "Approved",
  "Denied",
  "Rejected",
];

export default function StatusPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const filteredPAs = mockPAs.filter((pa) => {
    const matchesSearch =
      searchTerm === "" ||
      pa.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pa.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pa.memberId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pa.medicationName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "All" || pa.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-charcoal">PA Status</h1>
          <p className="mt-1 text-sm text-steel">
            View and track all your prior authorization requests.
          </p>
        </div>
        <Link href="/epa/new">
          <Button className="bg-brand hover:bg-brand-dark" type="button">
            <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <title>Plus</title>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New ePA
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <Input
                className="w-full"
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by reference #, member name, ID, or medication..."
                type="search"
                value={searchTerm}
              />
            </div>
            <div className="w-full sm:w-48">
              <Select onValueChange={setStatusFilter} value={statusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  {statusFilters.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-0">
          <CardTitle className="text-sm font-medium text-steel">
            {filteredPAs.length} result{filteredPAs.length !== 1 ? "s" : ""}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs font-medium uppercase tracking-wide text-steel">
                  <th className="px-6 py-3">Reference #</th>
                  <th className="px-6 py-3">Member</th>
                  <th className="px-6 py-3">Medication</th>
                  <th className="px-6 py-3">PBM</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Submitted</th>
                  <th className="px-6 py-3">Last Updated</th>
                  <th className="px-6 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredPAs.map((pa) => (
                  <tr className={`transition-colors ${pa.status === "Rejected" ? "bg-red-50/60 hover:bg-red-50" : "hover:bg-gray-50"}`} key={pa.id}>
                    <td className="px-6 py-4">
                      <Link className="text-sm font-medium text-brand hover:underline" href={`/epa/${pa.id}`}>
                        {pa.referenceNumber}
                      </Link>
                      {pa.hasOpenQuestions && (
                        <span className="ml-2 inline-flex h-2 w-2 rounded-full bg-orange-500" title="Has open questions" />
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-charcoal">{pa.memberName}</div>
                      <div className="text-xs text-steel">{pa.memberId}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-charcoal-light">{pa.medicationName}</div>
                      <div className="text-xs text-steel-light">NDC: {pa.ndcCode}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        pa.pbm === "Humana"
                          ? "bg-brand-50 text-brand"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        {pa.pbm}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusColor(pa.status)}`}>
                          {pa.status}
                        </span>
                        {pa.status === "Rejected" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700" title="Manual PA submission required">
                            <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <title>Action Required</title>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                            Action Required
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-steel">{pa.submittedDate ?? "—"}</td>
                    <td className="px-6 py-4 text-sm text-steel">{pa.lastUpdated}</td>
                    <td className="px-6 py-4">
                      <Link href={`/epa/${pa.id}`}>
                        <Button size="sm" type="button" variant="ghost">
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
                {filteredPAs.length === 0 && (
                  <tr>
                    <td className="px-6 py-12 text-center text-sm text-steel" colSpan={8}>
                      No prior authorizations found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

