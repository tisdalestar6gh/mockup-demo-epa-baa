"use client";

import { useState } from "react";
import Image from "next/image";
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

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [referenceCode, setReferenceCode] = useState("");
  const [npi, setNpi] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const code = referenceCode.trim() || "PA-2026-00842";
    const npiValue = npi.trim() || "1234567890";

    if (typeof window !== "undefined") {
      sessionStorage.setItem("epa-reference-code", code);
      sessionStorage.setItem("epa-npi", npiValue);
      sessionStorage.setItem("epa-baa-signed", "false");
    }

    setTimeout(() => {
      router.push("/baa");
    }, 800);
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-brand-50 via-white to-steel-50">
      <div className="w-full max-w-md px-4">
        {/* Logo / Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-20 w-56 items-center justify-center">
            <Image
              alt="Company Logo"
              className="h-auto max-h-20 w-auto object-contain"
              height={80}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const sibling = target.nextElementSibling;
                if (sibling) (sibling as HTMLElement).style.display = "flex";
              }}
              src="/images/PARx-RGB.jpg"
              width={224}
            />
            {/* Fallback placeholder */}
            <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-brand text-white shadow-lg">
              <svg
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <title>ePA Portal Logo</title>
                <path
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-charcoal">ePA Provider Portal</h1>
          <p className="mt-1 text-sm text-steel">
            Electronic Prior Authorization Management
          </p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Start Authentication</CardTitle>
            <CardDescription>
              Enter your reference code and NPI number to continue to the BAA process.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleLogin}>
              <div className="space-y-2">
                <Label htmlFor="referenceCode">Reference Code</Label>
                <div className="relative">
                  <Input
                    className="pl-10 font-mono tracking-wider uppercase"
                    id="referenceCode"
                    onChange={(e) => setReferenceCode(e.target.value)}
                    placeholder="PA-2026-XXXXX"
                    type="text"
                    value={referenceCode}
                  />
                  <svg
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <title>Reference Code</title>
                    <path
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="text-xs text-steel">
                  This is the code included in the letter mailed to your practice.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="npi">NPI Number</Label>
                <div className="relative">
                  <Input
                    className="pl-10 font-mono tracking-wider"
                    id="npi"
                    maxLength={10}
                    onChange={(e) => setNpi(e.target.value)}
                    placeholder="1234567890"
                    type="text"
                    value={npi}
                  />
                  <svg
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <title>NPI Number</title>
                    <path
                      d="M4.5 5.25A2.25 2.25 0 016.75 3h10.5a2.25 2.25 0 012.25 2.25v13.5A2.25 2.25 0 0117.25 21H6.75a2.25 2.25 0 01-2.25-2.25V5.25zM8.25 8.25h7.5M8.25 12h7.5M8.25 15.75h4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="text-xs text-steel">
                  Enter your 10-digit National Provider Identifier.
                </p>
              </div>
              <Button
                className="w-full bg-brand hover:bg-brand-dark"
                disabled={isLoading}
                type="submit"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <title>Loading</title>
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        fill="currentColor"
                      />
                    </svg>
                    Continuing...
                  </span>
                ) : (
                  "Continue to BAA"
                )}
              </Button>
            </form>
            <div className="mt-4 rounded-lg bg-brand-50 p-3 text-center text-xs text-brand">
              <strong>Demo Mode:</strong> Enter any reference code and NPI (or leave blank) to preview the BAA workflow.
            </div>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-steel">
          &copy; 2026 ePA Provider Portal &mdash; Mockup Demo
        </p>
      </div>
    </div>
  );
}
