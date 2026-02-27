"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/*  Simulated PA context — represents the request linked to the        */
/*  reference code the provider received (e.g. via fax / EHR alert).   */
/* ------------------------------------------------------------------ */
const pendingPaContext = {
  patientName: "James Morrison",
  memberId: "MBR-10045892",
  dateOfBirth: "03/12/1965",
  insurancePlan: "Humana Gold Plus - HMO",
  medication: "Betimol (timolol ophthalmic) 0.5%",
  ndcCode: "24208-0795-10",
  quantity: "1 bottle (5 mL)",
  daysSupply: "30 days",
  diagnosis: "Primary open-angle glaucoma",
  diagnosisCode: "H40.11X0",
  prescriber: "Dr. Sarah Chen",
  npi: "1234567890",
};

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>Dashboard</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    label: "New ePA",
    href: "/epa/new",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>New ePA</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "PA Status",
    href: "/status",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>PA Status</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
  },
  {
    label: "Question Sets",
    href: "/questions",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>Question Sets</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    label: "Manual PA",
    href: "/manual-pa",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <title>Manual PA</title>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
];

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [showEpaModal, setShowEpaModal] = useState(false);

  useEffect(() => {
    const code = sessionStorage.getItem("epa-reference-code");
    if (code) {
      setReferenceCode(code);
      // Show the modal automatically on login (only if not already on the ePA page)
      if (!pathname.startsWith("/epa/new")) {
        setShowEpaModal(true);
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex min-h-dvh bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-[60] flex w-64 flex-col border-r border-gray-200 bg-white">
        {/* Sidebar header — logo area
            Place your logo at: public/images/logo.png
            It will appear here automatically. */}
        <div className="flex h-16 items-center gap-3 border-b border-gray-200 px-4">
          <div className="flex items-center gap-2">
            <Image
              alt="Logo"
              className="h-9 w-auto object-contain"
              height={36}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const sibling = target.nextElementSibling;
                if (sibling) (sibling as HTMLElement).style.display = "flex";
              }}
              src="/images/PARx-RGB.jpg"
              width={120}
            />
            {/* Fallback icon if no logo file exists yet */}
            <div className="hidden h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <title>ePA Logo</title>
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-charcoal">ePA Portal</div>
            <div className="text-xs text-steel">Provider Access</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-brand-50 text-brand-dark"
                    : "text-charcoal-light hover:bg-gray-100 hover:text-charcoal"
                )}
                href={item.href}
                key={item.href}
              >
                <span className={cn(isActive ? "text-brand" : "text-steel")}>
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar footer - user info */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand">
              SC
            </div>
            <div className="flex-1 truncate">
              <div className="text-sm font-medium text-charcoal">Dr. Sarah Chen</div>
              <div className="text-xs text-steel">NPI: 1234567890</div>
            </div>
            <Link className="text-steel hover:text-charcoal" href="/" title="Sign out">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <title>Sign Out</title>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
              </svg>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 flex-1">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 px-8 backdrop-blur-sm">
          <div />
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              Connected
            </span>
            <span className="text-sm text-steel">
              Meridian Health Group
            </span>
          </div>
        </header>

        {/* Start your ePA modal — shown immediately on login */}
        <Dialog open={showEpaModal} onOpenChange={setShowEpaModal}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50">
                <svg className="h-7 w-7 text-brand" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <title>Start ePA</title>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <DialogTitle className="text-center text-xl">
                Prior Authorization Request
              </DialogTitle>
              <DialogDescription className="text-center">
                You have a pending ePA request. Review the details below and begin when ready.
              </DialogDescription>
            </DialogHeader>

            {/* Reference code badge */}
            <div className="rounded-lg border border-brand-100 bg-brand-50/50 px-4 py-2.5 text-center">
              <p className="text-xs font-medium text-steel">Reference Code</p>
              <p className="mt-0.5 font-mono text-lg font-bold tracking-wider text-brand-dark">
                {referenceCode}
              </p>
            </div>

            {/* Patient & Medication details – two-column grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Patient Information */}
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <svg className="h-4 w-4 text-steel" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <title>Patient</title>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-steel">Patient Information</h4>
                </div>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-steel">Name</dt>
                    <dd className="font-medium text-charcoal">{pendingPaContext.patientName}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-steel">Member ID</dt>
                    <dd className="font-mono text-xs font-medium text-charcoal">{pendingPaContext.memberId}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-steel">Date of Birth</dt>
                    <dd className="font-medium text-charcoal">{pendingPaContext.dateOfBirth}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-steel">Insurance Plan</dt>
                    <dd className="text-right font-medium text-charcoal">{pendingPaContext.insurancePlan}</dd>
                  </div>
                </dl>
              </div>

              {/* Medication Information */}
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <svg className="h-4 w-4 text-steel" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <title>Medication</title>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-1.341 4.023A1.125 1.125 0 0116.59 19.5H7.41a1.125 1.125 0 01-1.069-.977L5 14.5m14 0H5" />
                  </svg>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-steel">Medication Details</h4>
                </div>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-steel">Drug</dt>
                    <dd className="text-right font-medium text-charcoal">{pendingPaContext.medication}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-steel">NDC</dt>
                    <dd className="font-mono text-xs font-medium text-charcoal">{pendingPaContext.ndcCode}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-steel">Quantity</dt>
                    <dd className="font-medium text-charcoal">{pendingPaContext.quantity}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-steel">Days Supply</dt>
                    <dd className="font-medium text-charcoal">{pendingPaContext.daysSupply}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Diagnosis row */}
            <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
              <div className="mb-2 flex items-center gap-2">
                <svg className="h-4 w-4 text-steel" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <title>Diagnosis</title>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c.918 0 1.718.555 2.062 1.349m-7.225.237A2.252 2.252 0 007.5 5.25v13.5A2.25 2.25 0 009.75 21h6.5A2.25 2.25 0 0018.5 18.75V5.25a2.252 2.252 0 00-1.788-1.414" />
                </svg>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-steel">Diagnosis</h4>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-charcoal">{pendingPaContext.diagnosis}</span>
                <span className="rounded bg-gray-200 px-2 py-0.5 font-mono text-xs font-medium text-charcoal-light">{pendingPaContext.diagnosisCode}</span>
              </div>
            </div>

            <DialogFooter className="flex gap-3 pt-2 sm:gap-2">
              <Button
                className="flex-1 sm:flex-none"
                onClick={() => setShowEpaModal(false)}
                type="button"
                variant="outline"
              >
                Go to Dashboard
              </Button>
              <Button
                className="flex-1 bg-brand hover:bg-brand-dark sm:flex-none"
                onClick={() => {
                  setShowEpaModal(false);
                  router.push("/epa/new");
                }}
                type="button"
              >
                Start ePA &rarr;
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Page content */}
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
