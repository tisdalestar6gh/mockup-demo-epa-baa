"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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

/* ------------------------------------------------------------------ */
/*  Simulated PBM question set returned after ePA submission           */
/* ------------------------------------------------------------------ */
interface PBMQuestion {
  id: string;
  text: string;
  type: "text" | "radio" | "select" | "checkbox" | "file";
  options?: string[];
  required: boolean;
}

const pbmQuestionSet: PBMQuestion[] = [
  {
    id: "pbm-q1",
    text: "The requested drug has a COVERED version on the plan\u2019s formulary, either a brand/generic version, a different formulation (i.e. tablet or capsule), or a different strength.",
    type: "text",
    required: true,
  },
  {
    id: "pbm-q2",
    text: "Is the patient currently taking the non-formulary drug? (Required: Please mark yes or no)",
    type: "radio",
    options: ["Yes", "No"],
    required: true,
  },
  {
    id: "pbm-q3",
    text: "Please specify all formulary alternatives that patient has (or likely to have) treatment failure, intolerance, or contraindication to (If a drug is NOT selected the understanding is that it would be an appropriate option)",
    type: "checkbox",
    options: [
      "Dorzolamide eye drops",
      "Timolol Maleate eye drops",
      "Dorzolamide-timolol eye drops",
      "None of the above",
    ],
    required: true,
  },
  {
    id: "pbm-q4",
    text: "One of the plan\u2019s formulary alternatives is the brand or generic version, a different strength, or a different formulation (i.e. tablet or capsule) of the requested drug, please provide a patient-specific clinical rationale to explain why this patient cannot take the brand or generic version, a different strength, or a different formulation (i.e. tablet or capsule).",
    type: "text",
    required: true,
  },
  {
    id: "pbm-q5",
    text: "If diagnosis was not previously provided, please provide diagnosis and ICD-10",
    type: "text",
    required: true,
  },
  {
    id: "pbm-q6",
    text: "Please attach chart notes",
    type: "file",
    required: false,
  },
];

/* ------------------------------------------------------------------ */
/*  Simulated Denied reason from PBM                                  */
/* ------------------------------------------------------------------ */
const deniedReason = {
  code: "STEP-THERAPY-01",
  title: "Step Therapy Requirement Not Met",
  description:
    "The requested medication requires completion of step therapy. The member must trial at least one preferred formulary alternative before the requested agent can be approved.",
  suggestion:
    "Consider prescribing a preferred formulary alternative first, or submit an appeal with documentation of medical necessity if step therapy is clinically inappropriate for this patient.",
};

/* ------------------------------------------------------------------ */
/*  Step labels                                                        */
/* ------------------------------------------------------------------ */
const STEPS = [
  { num: 1, label: "Prescriber Details" },
  { num: 2, label: "Patient Details" },
  { num: 3, label: "Medication Details" },
  { num: 4, label: "PBM Response" },
  { num: 5, label: "Manual PA Form" },
] as const;

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default function NewEPAPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // PBM response state — "question_set" | "denied" | "rejected" | null
  const [pbmResponse, setPbmResponse] = useState<"question_set" | "denied" | "rejected" | null>(null);

  // Demo toggle — lets the presenter choose which PBM response to show
  const [demoScenario, setDemoScenario] = useState<"question_set" | "denied" | "rejected">("question_set");

  // Question answers
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkboxAnswers, setCheckboxAnswers] = useState<Record<string, string[]>>({});
  const [isSubmittingAnswers, setIsSubmittingAnswers] = useState(false);
  const [answersSubmitted, setAnswersSubmitted] = useState(false);

  // Manual PA form state
  const [showManualPAForm, setShowManualPAForm] = useState(false);
  const [isSubmittingManualPA, setIsSubmittingManualPA] = useState(false);
  const [manualPASubmitted, setManualPASubmitted] = useState(false);

  // ePA form data — captured in Steps 1–3, used to prepopulate manual PA in Step 5
  const [formData, setFormData] = useState<Record<string, string>>({});
  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Map select keys to display names for prepopulation
  const planDisplayNames: Record<string, string> = {
    humana: "Humana", aetna: "Aetna", cigna: "Cigna", united: "UnitedHealthcare",
    bcbs: "Blue Cross Blue Shield", anthem: "Anthem", kaiser: "Kaiser Permanente",
    centene: "Centene", molina: "Molina Healthcare", other: "Other",
  };

  /* Submit ePA → simulate PBM processing → show response */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Phase 1: "Submitting to PBM…" (1.2 s)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsProcessing(true);
      setStep(4);

      // Phase 2: "Processing…" then reveal result (2 s)
      setTimeout(() => {
        setIsProcessing(false);
        setPbmResponse(demoScenario);
      }, 2_000);
    }, 1_200);
  };

  /* Submit question set answers */
  const handleSubmitAnswers = () => {
    setIsSubmittingAnswers(true);
    setTimeout(() => {
      setIsSubmittingAnswers(false);
      setAnswersSubmitted(true);
    }, 1_000);
  };

  /* Start manual PA form */
  const handleStartManualPA = () => {
    setShowManualPAForm(true);
    setStep(5);
  };

  /* Submit manual PA form */
  const handleSubmitManualPA = () => {
    setIsSubmittingManualPA(true);
    setTimeout(() => {
      setIsSubmittingManualPA(false);
      setManualPASubmitted(true);
    }, 1_500);
  };

  /* Helper: update answer */
  const updateAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  /* Helper: toggle checkbox answer */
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
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-charcoal">New ePA Request</h1>
        <p className="mt-1 text-sm text-steel">
          Submit a new electronic Prior Authorization request.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2">
        {STEPS.filter((s) => s.num <= 4 || showManualPAForm).map((s, i, arr) => (
          <div className="flex items-center gap-2" key={s.num}>
            <button
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                step >= s.num
                  ? "bg-brand text-white"
                  : "bg-gray-200 text-steel"
              }`}
              disabled={s.num >= 4}
              onClick={() => {
                if (s.num < 4) setStep(s.num);
              }}
              type="button"
            >
              {step > s.num ? (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <title>Complete</title>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                s.num
              )}
            </button>
            <span className={`text-sm ${step >= s.num ? "font-medium text-charcoal" : "text-steel-light"}`}>
              {s.label}
            </span>
            {i < arr.length - 1 && (
              <div className={`mx-2 h-px w-12 ${step > s.num ? "bg-brand" : "bg-gray-200"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Demo scenario toggle (only visible on steps 1-3) */}
      {step < 4 && (
        <div className="flex items-center gap-3 rounded-lg border border-dashed border-brand-light bg-brand-50 p-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand">Demo:</span>
          <span className="text-xs text-brand">PBM response scenario</span>
          <div className="flex gap-1">
            <button
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                demoScenario === "question_set"
                  ? "bg-brand text-white"
                  : "bg-white text-brand border border-brand-light"
              }`}
              onClick={() => setDemoScenario("question_set")}
              type="button"
            >
              Question Set
            </button>
            <button
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                demoScenario === "denied"
                  ? "bg-brand text-white"
                  : "bg-white text-brand border border-brand-light"
              }`}
              onClick={() => setDemoScenario("denied")}
              type="button"
            >
              Denied
            </button>
            <button
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                demoScenario === "rejected"
                  ? "bg-brand text-white"
                  : "bg-white text-brand border border-brand-light"
              }`}
              onClick={() => setDemoScenario("rejected")}
              type="button"
            >
              Rejected
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* -------------------------------------------------------- */}
        {/* Step 1: Prescriber Details                                */}
        {/* -------------------------------------------------------- */}
        {step === 1 && (
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Prescriber Details</CardTitle>
              <CardDescription>Enter the prescribing provider information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="prescriberNpi">NPI Number</Label>
                <Input id="prescriberNpi" onChange={(e) => updateField("prescriberNpi", e.target.value)} placeholder="e.g., 1234567890" value={formData.prescriberNpi ?? ""} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="prescriberFirstName">First Name</Label>
                  <Input id="prescriberFirstName" onChange={(e) => updateField("prescriberFirstName", e.target.value)} placeholder="Sarah" value={formData.prescriberFirstName ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prescriberLastName">Last Name</Label>
                  <Input id="prescriberLastName" onChange={(e) => updateField("prescriberLastName", e.target.value)} placeholder="Chen" value={formData.prescriberLastName ?? ""} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="prescriberAddress">Street Address</Label>
                <Input id="prescriberAddress" onChange={(e) => updateField("prescriberAddress", e.target.value)} placeholder="123 Medical Center Dr" value={formData.prescriberAddress ?? ""} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="prescriberCity">City</Label>
                  <Input id="prescriberCity" onChange={(e) => updateField("prescriberCity", e.target.value)} placeholder="Louisville" value={formData.prescriberCity ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prescriberState">State</Label>
                  <Select onValueChange={(val) => updateField("prescriberState", val)} value={formData.prescriberState}>
                    <SelectTrigger id="prescriberState">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AL">AL</SelectItem>
                      <SelectItem value="AK">AK</SelectItem>
                      <SelectItem value="AZ">AZ</SelectItem>
                      <SelectItem value="AR">AR</SelectItem>
                      <SelectItem value="CA">CA</SelectItem>
                      <SelectItem value="CO">CO</SelectItem>
                      <SelectItem value="CT">CT</SelectItem>
                      <SelectItem value="DE">DE</SelectItem>
                      <SelectItem value="FL">FL</SelectItem>
                      <SelectItem value="GA">GA</SelectItem>
                      <SelectItem value="HI">HI</SelectItem>
                      <SelectItem value="ID">ID</SelectItem>
                      <SelectItem value="IL">IL</SelectItem>
                      <SelectItem value="IN">IN</SelectItem>
                      <SelectItem value="IA">IA</SelectItem>
                      <SelectItem value="KS">KS</SelectItem>
                      <SelectItem value="KY">KY</SelectItem>
                      <SelectItem value="LA">LA</SelectItem>
                      <SelectItem value="ME">ME</SelectItem>
                      <SelectItem value="MD">MD</SelectItem>
                      <SelectItem value="MA">MA</SelectItem>
                      <SelectItem value="MI">MI</SelectItem>
                      <SelectItem value="MN">MN</SelectItem>
                      <SelectItem value="MS">MS</SelectItem>
                      <SelectItem value="MO">MO</SelectItem>
                      <SelectItem value="MT">MT</SelectItem>
                      <SelectItem value="NE">NE</SelectItem>
                      <SelectItem value="NV">NV</SelectItem>
                      <SelectItem value="NH">NH</SelectItem>
                      <SelectItem value="NJ">NJ</SelectItem>
                      <SelectItem value="NM">NM</SelectItem>
                      <SelectItem value="NY">NY</SelectItem>
                      <SelectItem value="NC">NC</SelectItem>
                      <SelectItem value="ND">ND</SelectItem>
                      <SelectItem value="OH">OH</SelectItem>
                      <SelectItem value="OK">OK</SelectItem>
                      <SelectItem value="OR">OR</SelectItem>
                      <SelectItem value="PA">PA</SelectItem>
                      <SelectItem value="RI">RI</SelectItem>
                      <SelectItem value="SC">SC</SelectItem>
                      <SelectItem value="SD">SD</SelectItem>
                      <SelectItem value="TN">TN</SelectItem>
                      <SelectItem value="TX">TX</SelectItem>
                      <SelectItem value="UT">UT</SelectItem>
                      <SelectItem value="VT">VT</SelectItem>
                      <SelectItem value="VA">VA</SelectItem>
                      <SelectItem value="WA">WA</SelectItem>
                      <SelectItem value="WV">WV</SelectItem>
                      <SelectItem value="WI">WI</SelectItem>
                      <SelectItem value="WY">WY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prescriberZip">ZIP Code</Label>
                  <Input id="prescriberZip" onChange={(e) => updateField("prescriberZip", e.target.value)} placeholder="40202" value={formData.prescriberZip ?? ""} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="prescriberPhone">Phone Number</Label>
                  <Input id="prescriberPhone" onChange={(e) => updateField("prescriberPhone", e.target.value)} placeholder="(502) 555-0100" type="tel" value={formData.prescriberPhone ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prescriberFax">Fax Number</Label>
                  <Input id="prescriberFax" onChange={(e) => updateField("prescriberFax", e.target.value)} placeholder="(502) 555-0101" type="tel" value={formData.prescriberFax ?? ""} />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button
                  className="bg-brand hover:bg-brand-dark"
                  onClick={() => setStep(2)}
                  type="button"
                >
                  Next: Patient Details
                  <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <title>Next</title>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* -------------------------------------------------------- */}
        {/* Step 2: Patient Details                                   */}
        {/* -------------------------------------------------------- */}
        {step === 2 && (
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Patient Details</CardTitle>
              <CardDescription>Enter the patient / member information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="planName">Plan Name</Label>
                  <Select onValueChange={(val) => updateField("planName", val)} value={formData.planName}>
                    <SelectTrigger id="planName">
                      <SelectValue placeholder="Select health plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="humana">Humana</SelectItem>
                      <SelectItem value="aetna">Aetna</SelectItem>
                      <SelectItem value="cigna">Cigna</SelectItem>
                      <SelectItem value="united">UnitedHealthcare</SelectItem>
                      <SelectItem value="bcbs">Blue Cross Blue Shield</SelectItem>
                      <SelectItem value="anthem">Anthem</SelectItem>
                      <SelectItem value="kaiser">Kaiser Permanente</SelectItem>
                      <SelectItem value="centene">Centene</SelectItem>
                      <SelectItem value="molina">Molina Healthcare</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pbmMemberId">PBM Member ID</Label>
                  <Input id="pbmMemberId" className="font-mono" onChange={(e) => updateField("pbmMemberId", e.target.value)} placeholder="e.g., MBR-10045892" value={formData.pbmMemberId ?? ""} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patientFirstName">First Name</Label>
                  <Input id="patientFirstName" onChange={(e) => updateField("patientFirstName", e.target.value)} placeholder="James" value={formData.patientFirstName ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patientLastName">Last Name</Label>
                  <Input id="patientLastName" onChange={(e) => updateField("patientLastName", e.target.value)} placeholder="Morrison" value={formData.patientLastName ?? ""} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patientDob">Date of Birth</Label>
                  <Input id="patientDob" onChange={(e) => updateField("patientDob", e.target.value)} type="date" value={formData.patientDob ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patientPhone">Phone Number</Label>
                  <Input id="patientPhone" onChange={(e) => updateField("patientPhone", e.target.value)} placeholder="(555) 123-4567" type="tel" value={formData.patientPhone ?? ""} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientAddress">Street Address</Label>
                <Input id="patientAddress" onChange={(e) => updateField("patientAddress", e.target.value)} placeholder="456 Oak Street" value={formData.patientAddress ?? ""} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="patientCity">City</Label>
                  <Input id="patientCity" onChange={(e) => updateField("patientCity", e.target.value)} placeholder="Louisville" value={formData.patientCity ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patientState">State</Label>
                  <Select onValueChange={(val) => updateField("patientState", val)} value={formData.patientState}>
                    <SelectTrigger id="patientState">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AL">AL</SelectItem>
                      <SelectItem value="AK">AK</SelectItem>
                      <SelectItem value="AZ">AZ</SelectItem>
                      <SelectItem value="AR">AR</SelectItem>
                      <SelectItem value="CA">CA</SelectItem>
                      <SelectItem value="CO">CO</SelectItem>
                      <SelectItem value="CT">CT</SelectItem>
                      <SelectItem value="DE">DE</SelectItem>
                      <SelectItem value="FL">FL</SelectItem>
                      <SelectItem value="GA">GA</SelectItem>
                      <SelectItem value="HI">HI</SelectItem>
                      <SelectItem value="ID">ID</SelectItem>
                      <SelectItem value="IL">IL</SelectItem>
                      <SelectItem value="IN">IN</SelectItem>
                      <SelectItem value="IA">IA</SelectItem>
                      <SelectItem value="KS">KS</SelectItem>
                      <SelectItem value="KY">KY</SelectItem>
                      <SelectItem value="LA">LA</SelectItem>
                      <SelectItem value="ME">ME</SelectItem>
                      <SelectItem value="MD">MD</SelectItem>
                      <SelectItem value="MA">MA</SelectItem>
                      <SelectItem value="MI">MI</SelectItem>
                      <SelectItem value="MN">MN</SelectItem>
                      <SelectItem value="MS">MS</SelectItem>
                      <SelectItem value="MO">MO</SelectItem>
                      <SelectItem value="MT">MT</SelectItem>
                      <SelectItem value="NE">NE</SelectItem>
                      <SelectItem value="NV">NV</SelectItem>
                      <SelectItem value="NH">NH</SelectItem>
                      <SelectItem value="NJ">NJ</SelectItem>
                      <SelectItem value="NM">NM</SelectItem>
                      <SelectItem value="NY">NY</SelectItem>
                      <SelectItem value="NC">NC</SelectItem>
                      <SelectItem value="ND">ND</SelectItem>
                      <SelectItem value="OH">OH</SelectItem>
                      <SelectItem value="OK">OK</SelectItem>
                      <SelectItem value="OR">OR</SelectItem>
                      <SelectItem value="PA">PA</SelectItem>
                      <SelectItem value="RI">RI</SelectItem>
                      <SelectItem value="SC">SC</SelectItem>
                      <SelectItem value="SD">SD</SelectItem>
                      <SelectItem value="TN">TN</SelectItem>
                      <SelectItem value="TX">TX</SelectItem>
                      <SelectItem value="UT">UT</SelectItem>
                      <SelectItem value="VT">VT</SelectItem>
                      <SelectItem value="VA">VA</SelectItem>
                      <SelectItem value="WA">WA</SelectItem>
                      <SelectItem value="WV">WV</SelectItem>
                      <SelectItem value="WI">WI</SelectItem>
                      <SelectItem value="WY">WY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patientZip">ZIP Code</Label>
                  <Input id="patientZip" onChange={(e) => updateField("patientZip", e.target.value)} placeholder="40207" value={formData.patientZip ?? ""} />
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <Button onClick={() => setStep(1)} type="button" variant="outline">
                  <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <title>Back</title>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                  Back
                </Button>
                <Button
                  className="bg-brand hover:bg-brand-dark"
                  onClick={() => setStep(3)}
                  type="button"
                >
                  Next: Medication Details
                  <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <title>Next</title>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* -------------------------------------------------------- */}
        {/* Step 3: Medication Details & Submit                       */}
        {/* -------------------------------------------------------- */}
        {step === 3 && (
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Medication Details</CardTitle>
              <CardDescription>Specify the requested medication and submit</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="productDescription">Product Description</Label>
                <Input id="productDescription" onChange={(e) => updateField("productDescription", e.target.value)} placeholder="e.g., Humira (adalimumab) Pen 40mg/0.8mL" value={formData.productDescription ?? ""} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ndcCode">NDC Code</Label>
                  <Input id="ndcCode" className="font-mono" onChange={(e) => updateField("ndcCode", e.target.value)} placeholder="e.g., 00074-4339-02" value={formData.ndcCode ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="drugClass">Drug Class</Label>
                  <Select onValueChange={(val) => updateField("drugClass", val)} value={formData.drugClass}>
                    <SelectTrigger id="drugClass">
                      <SelectValue placeholder="Select drug class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="biologic">Biologic / Biosimilar</SelectItem>
                      <SelectItem value="specialty">Specialty Medication</SelectItem>
                      <SelectItem value="branded">Brand Name (non-formulary)</SelectItem>
                      <SelectItem value="controlled">Controlled Substance</SelectItem>
                      <SelectItem value="oncology">Oncology</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="strength">Strength &amp; Dosage Form</Label>
                  <Input id="strength" onChange={(e) => updateField("strength", e.target.value)} placeholder="e.g., 40mg/0.8mL prefilled syringe" value={formData.strength ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity / Days Supply</Label>
                  <Input id="quantity" min="1" onChange={(e) => updateField("quantity", e.target.value)} type="number" value={formData.quantity ?? "30"} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="directions">Directions for Use (SIG)</Label>
                <Input id="directions" onChange={(e) => updateField("directions", e.target.value)} placeholder="e.g., Inject 40mg subcutaneously every other week" value={formData.directions ?? ""} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="diagnosisCode">Primary Diagnosis (ICD-10)</Label>
                  <Input id="diagnosisCode" className="font-mono" onChange={(e) => updateField("diagnosisCode", e.target.value)} placeholder="e.g., M06.9" value={formData.diagnosisCode ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diagnosisDesc">Diagnosis Description</Label>
                  <Input id="diagnosisDesc" onChange={(e) => updateField("diagnosisDesc", e.target.value)} placeholder="e.g., Rheumatoid arthritis, unspecified" value={formData.diagnosisDesc ?? ""} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pbm">PBM</Label>
                  <Select onValueChange={(val) => updateField("pbm", val)} value={formData.pbm}>
                    <SelectTrigger id="pbm">
                      <SelectValue placeholder="Select PBM" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="humana">Humana</SelectItem>
                      <SelectItem value="esi">ESI</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pharmacy">Dispensing Pharmacy</Label>
                  <Input id="pharmacy" onChange={(e) => updateField("pharmacy", e.target.value)} placeholder="e.g., CVS Specialty #1234" value={formData.pharmacy ?? ""} />
                </div>
              </div>

              {/* Attestation */}
              <div className="rounded-lg bg-brand-50 p-4">
                <h4 className="text-sm font-medium text-brand-dark">Provider Attestation</h4>
                <p className="mt-1 text-xs text-brand">
                  By submitting this ePA, I certify that the information provided is accurate
                  and that the requested medication is medically necessary for the patient&apos;s condition.
                </p>
                <label className="mt-3 flex items-center gap-2">
                  <input className="h-4 w-4 rounded border-gray-300 accent-brand" defaultChecked type="checkbox" />
                  <span className="text-sm text-brand-dark">I agree to the above attestation</span>
                </label>
              </div>
              <div className="flex justify-between pt-4">
                <Button onClick={() => setStep(2)} type="button" variant="outline">
                  <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <title>Back</title>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                  Back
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
                      Submitting to PBM...
                    </span>
                  ) : (
                    <>
                      <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <title>Submit</title>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                      </svg>
                      Submit ePA Request
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </form>

      {/* ============================================================ */}
      {/* Step 4: PBM Response                                         */}
      {/* ============================================================ */}
      {step === 4 && (
        <div className="space-y-6">
          {/* Processing state */}
          {isProcessing && (
            <Card className="border-0 shadow-sm">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="relative mb-6">
                  {/* Animated rings */}
                  <div className="absolute inset-0 h-16 w-16 animate-ping rounded-full bg-brand/20" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand/10">
                    <svg className="h-8 w-8 animate-spin text-brand" fill="none" viewBox="0 0 24 24">
                      <title>Processing</title>
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-charcoal">Processing ePA with PBM</h3>
                <p className="mt-2 text-sm text-steel">
                  Your request has been submitted. Awaiting PBM response&hellip;
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand" style={{ animationDelay: "0ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand" style={{ animationDelay: "150ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand" style={{ animationDelay: "300ms" }} />
                </div>
              </CardContent>
            </Card>
          )}

          {/* ====================================================== */}
          {/* DENIED response                                          */}
          {/* ====================================================== */}
          {pbmResponse === "denied" && (
            <div className="space-y-6">
              {/* Status banner */}
              <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
                    <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <title>Denied</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-bold text-red-800">ePA Denied</h2>
                      <span className="inline-flex items-center rounded-full border border-red-300 bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                        {deniedReason.code}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-red-600">
                      The PBM has returned a denial for this prior authorization request.
                    </p>
                  </div>
                </div>
              </div>

              {/* Denial details */}
              <Card className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Denial Reason</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal">{deniedReason.title}</h4>
                    <p className="mt-1 text-sm text-steel">{deniedReason.description}</p>
                  </div>
                  <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-orange-800">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <title>Suggestion</title>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                      </svg>
                      Recommended Next Steps
                    </h4>
                    <p className="mt-1 text-sm text-orange-700">{deniedReason.suggestion}</p>
                  </div>
                </CardContent>
              </Card>

              {/* PA reference info */}
              <Card className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Request Reference</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Reference #</span>
                      <p className="mt-0.5 text-sm font-semibold text-brand">EPA-2026-00172</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Submitted</span>
                      <p className="mt-0.5 text-sm text-charcoal">{new Date().toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Response Time</span>
                      <p className="mt-0.5 text-sm text-charcoal">Real-time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Link href="/status">
                  <Button className="bg-brand hover:bg-brand-dark" type="button">
                    View All PAs
                  </Button>
                </Link>
                <Link href="/epa/new">
                  <Button
                    onClick={() => {
                      setPbmResponse(null);
                      setStep(1);
                    }}
                    type="button"
                    variant="outline"
                  >
                    Submit New ePA
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* ====================================================== */}
          {/* REJECTED response — ePA not available, manual PA needed */}
          {/* ====================================================== */}
          {pbmResponse === "rejected" && (
            <div className="space-y-6">
              {/* Status banner */}
              <div className="rounded-xl border border-gray-300 bg-gray-50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gray-200">
                    <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <title>Rejected</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-bold text-gray-800">ePA Workflow Not Available</h2>
                      <span className="inline-flex items-center rounded-full border border-red-300 bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                        Rejected
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">
                      The electronic prior authorization workflow is not available for this request.
                      A manual Prior Authorization must be submitted directly to the health plan.
                    </p>
                  </div>
                </div>
              </div>

              {/* Explanation */}
              <Card className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Why was this ePA rejected?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-steel">
                      The PBM has indicated that this prior authorization cannot be processed electronically.
                      This may be due to the medication, plan type, or other factors that require a manual review process.
                    </p>
                  </div>
                  <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-orange-800">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <title>Next Steps</title>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                      </svg>
                      What to do next
                    </h4>
                    <p className="mt-1 text-sm text-orange-700">
                      Complete the manual PA form below with all required information and submit it to the health plan for review.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* PA reference info */}
              <Card className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Request Reference</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Reference #</span>
                      <p className="mt-0.5 text-sm font-semibold text-brand">EPA-2026-00172</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Submitted</span>
                      <p className="mt-0.5 text-sm text-charcoal">{new Date().toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Status</span>
                      <p className="mt-0.5">
                        <span className="inline-flex items-center rounded-full border border-red-300 bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
                          Rejected
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Manual PA prompt */}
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
                        Since the ePA workflow is not available, you must submit a manual Prior Authorization form directly to the health plan.
                        The form will be prepopulated with information from your ePA submission for convenience.
                      </p>
                      <Button
                        className="mt-4 bg-orange-600 hover:bg-orange-700"
                        onClick={handleStartManualPA}
                        type="button"
                      >
                        <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <title>Form</title>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Complete Manual PA Form
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Link href="/status">
                  <Button className="bg-brand hover:bg-brand-dark" type="button">
                    View All PAs
                  </Button>
                </Link>
                <Link href="/epa/new">
                  <Button
                    onClick={() => {
                      setPbmResponse(null);
                      setStep(1);
                    }}
                    type="button"
                    variant="outline"
                  >
                    Submit New ePA
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* ====================================================== */}
          {/* QUESTION SET response                                   */}
          {/* ====================================================== */}
          {pbmResponse === "question_set" && !answersSubmitted && (
            <div className="space-y-6">
              {/* Status banner */}
              <div className="rounded-xl border border-orange-200 bg-orange-50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
                    <svg className="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <title>Questions</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-bold text-orange-800">Additional Information Required</h2>
                      <span className="inline-flex items-center rounded-full border border-orange-300 bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-700">
                        Question Set
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-orange-600">
                      The PBM requires additional clinical information to process your ePA. Please answer the questions below.
                    </p>
                  </div>
                </div>
              </div>

              {/* Reference info */}
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Reference #</span>
                      <p className="mt-0.5 text-sm font-semibold text-brand">EPA-2026-00172</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Response Type</span>
                      <p className="mt-0.5 text-sm text-charcoal">Question Set</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Questions</span>
                      <p className="mt-0.5 text-sm text-charcoal">{pbmQuestionSet.length} questions</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Due By</span>
                      <p className="mt-0.5 text-sm font-medium text-orange-700">
                        {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Question form */}
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">PBM Questions</CardTitle>
                  <CardDescription>
                    Complete all required questions and provide clinical information to continue processing your ePA.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {pbmQuestionSet.map((q, index) => (
                    <div className="space-y-2 rounded-lg border border-gray-100 bg-gray-50/50 p-4" key={q.id}>
                      <div className="flex items-start gap-3">
                        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                          {index + 1}
                        </span>
                        <div className="flex-1 space-y-3">
                          <label className="text-sm font-medium text-charcoal" htmlFor={q.id}>
                            {q.text}
                            {q.required && <span className="ml-1 text-red-500">*</span>}
                          </label>

                          {/* Text input */}
                          {q.type === "text" && (
                            <textarea
                              className="flex min-h-[80px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                              id={q.id}
                              onChange={(e) => updateAnswer(q.id, e.target.value)}
                              placeholder="Enter your response..."
                              value={answers[q.id] || ""}
                            />
                          )}

                          {/* Radio options */}
                          {q.type === "radio" && q.options && (
                            <div className="space-y-2">
                              {q.options.map((option) => (
                                <label className="flex items-center gap-2 cursor-pointer" key={option}>
                                  <input
                                    checked={answers[q.id] === option}
                                    className="h-4 w-4 accent-brand"
                                    name={q.id}
                                    onChange={() => updateAnswer(q.id, option)}
                                    type="radio"
                                    value={option}
                                  />
                                  <span className="text-sm text-charcoal">{option}</span>
                                </label>
                              ))}
                            </div>
                          )}

                          {/* Checkbox options */}
                          {q.type === "checkbox" && q.options && (
                            <div className="space-y-2">
                              {q.options.map((option) => (
                                <label className="flex items-center gap-2 cursor-pointer" key={option}>
                                  <input
                                    checked={(checkboxAnswers[q.id] ?? []).includes(option)}
                                    className="h-4 w-4 rounded border-gray-300 accent-brand"
                                    onChange={() => toggleCheckbox(q.id, option)}
                                    type="checkbox"
                                    value={option}
                                  />
                                  <span className="text-sm text-charcoal">{option}</span>
                                </label>
                              ))}
                            </div>
                          )}

                          {/* Select dropdown */}
                          {q.type === "select" && q.options && (
                            <Select onValueChange={(val) => updateAnswer(q.id, val)}>
                              <SelectTrigger className="bg-white" id={q.id}>
                                <SelectValue placeholder="Select an option..." />
                              </SelectTrigger>
                              <SelectContent>
                                {q.options.map((option) => (
                                  <SelectItem key={option} value={option}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}

                          {/* File upload */}
                          {q.type === "file" && (
                            <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-4 text-center">
                              <svg className="mx-auto h-6 w-6 text-steel" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                <title>Upload</title>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                              </svg>
                              <p className="mt-1 text-xs text-gray-500">
                                Drag & drop or click to upload (PDF, JPEG, PNG)
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Submit answers */}
                  <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                    <p className="text-xs text-steel">
                      <span className="text-red-500">*</span> Required fields must be completed before submission
                    </p>
                    <Button
                      className="bg-brand hover:bg-brand-dark"
                      disabled={isSubmittingAnswers}
                      onClick={handleSubmitAnswers}
                      type="button"
                    >
                      {isSubmittingAnswers ? (
                        <span className="flex items-center gap-2">
                          <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <title>Loading</title>
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" />
                          </svg>
                          Submitting Answers...
                        </span>
                      ) : (
                        <>
                          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <title>Submit</title>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                          </svg>
                          Submit Answers to PBM
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* ====================================================== */}
          {/* ANSWERS SUBMITTED confirmation                          */}
          {/* ====================================================== */}
          {pbmResponse === "question_set" && answersSubmitted && (
            <div className="space-y-6">
              {/* Success banner */}
              <div className="rounded-xl border border-teal-200 bg-teal-50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-teal-100">
                    <svg className="h-6 w-6 text-teal-dark" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <title>Success</title>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-teal-dark">Answers Submitted Successfully</h2>
                    <p className="mt-1 text-sm text-teal">
                      Your responses have been sent to the PBM for review. The ePA is now back under review and you will be notified of the final determination.
                    </p>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <Card className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Submission Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Reference #</span>
                      <p className="mt-0.5 text-sm font-semibold text-brand">EPA-2026-00172</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Status</span>
                      <p className="mt-0.5">
                        <span className="inline-flex items-center rounded-full border border-steel-light bg-steel-50 px-2.5 py-0.5 text-xs font-medium text-steel-dark">
                          Pending
                        </span>
                      </p>
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wide text-steel">Questions Answered</span>
                      <p className="mt-0.5 text-sm text-charcoal">{pbmQuestionSet.length} of {pbmQuestionSet.length}</p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-lg bg-brand-50 p-4">
                    <h4 className="text-sm font-medium text-brand-dark">What happens next?</h4>
                    <ul className="mt-2 space-y-1 text-xs text-brand">
                      <li className="flex items-start gap-2">
                        <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        The PBM will review your submitted clinical information.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        A determination will be issued, typically within 24–72 hours.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        You can track the status on the PA Status page at any time.
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Link href="/status">
                  <Button className="bg-brand hover:bg-brand-dark" type="button">
                    View PA Status
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button type="button" variant="outline">
                    Back to Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* Step 5: Manual PA Form (prepopulated from ePA Steps 1-3)       */}
      {/* ============================================================ */}
      {step === 5 && showManualPAForm && !manualPASubmitted && (
        <div className="space-y-6">
          {/* Header banner */}
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <title>Manual PA</title>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-orange-800">Manual Prior Authorization Form</h2>
                <p className="mt-1 text-sm text-orange-600">
                  This form has been prepopulated with information from your ePA submission. Please review and complete all remaining fields.
                </p>
              </div>
            </div>
          </div>

          {/* Section 1: Health Plan / Insurance Info */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Health Plan / Insurance Information</CardTitle>
              <CardDescription>Enter the patient&apos;s insurance and plan details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPlanName">Health Plan Name</Label>
                  <Input id="manualPlanName" defaultValue={formData.planName ? (planDisplayNames[formData.planName] ?? formData.planName) : "Humana"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPlanPhone">Health Plan Phone Number</Label>
                  <Input id="manualPlanPhone" defaultValue="(800) 555-2546" type="tel" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPlanFax">Health Plan Fax Number</Label>
                  <Input id="manualPlanFax" defaultValue="(800) 555-2547" type="tel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualGroupNumber">Group Number</Label>
                  <Input id="manualGroupNumber" defaultValue="GRP-44821" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPolicyNumber">Policy / Member ID</Label>
                  <Input id="manualPolicyNumber" defaultValue={formData.pbmMemberId || "MBR-10045892"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualRxBin">Rx BIN Number</Label>
                  <Input id="manualRxBin" defaultValue="015905" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualRxPcn">Rx PCN</Label>
                  <Input id="manualRxPcn" defaultValue="SC0060" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualRxGroup">Rx Group</Label>
                  <Input id="manualRxGroup" defaultValue="RX9876" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Patient Information */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Patient Information</CardTitle>
              <CardDescription>Enter the patient&apos;s demographic information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="manualPatientFirst">First Name</Label>
                  <Input id="manualPatientFirst" defaultValue={formData.patientFirstName || "James"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPatientMiddle">Middle Initial</Label>
                  <Input id="manualPatientMiddle" defaultValue="R" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPatientLast">Last Name</Label>
                  <Input id="manualPatientLast" defaultValue={formData.patientLastName || "Morrison"} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPatientDob">Date of Birth</Label>
                  <Input id="manualPatientDob" defaultValue={formData.patientDob || "1968-03-15"} type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPatientGender">Gender</Label>
                  <Select defaultValue="male">
                    <SelectTrigger id="manualPatientGender">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                  <Label htmlFor="manualPatientAddress">Street Address</Label>
                  <Input id="manualPatientAddress" defaultValue={formData.patientAddress || "456 Oak Street"} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="manualPatientCity">City</Label>
                  <Input id="manualPatientCity" defaultValue={formData.patientCity || "Louisville"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPatientState">State</Label>
                  <Select defaultValue={formData.patientState || "KY"}>
                    <SelectTrigger id="manualPatientState">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AL">AL</SelectItem>
                      <SelectItem value="AK">AK</SelectItem>
                      <SelectItem value="AZ">AZ</SelectItem>
                      <SelectItem value="AR">AR</SelectItem>
                      <SelectItem value="CA">CA</SelectItem>
                      <SelectItem value="CO">CO</SelectItem>
                      <SelectItem value="CT">CT</SelectItem>
                      <SelectItem value="DE">DE</SelectItem>
                      <SelectItem value="FL">FL</SelectItem>
                      <SelectItem value="GA">GA</SelectItem>
                      <SelectItem value="HI">HI</SelectItem>
                      <SelectItem value="ID">ID</SelectItem>
                      <SelectItem value="IL">IL</SelectItem>
                      <SelectItem value="IN">IN</SelectItem>
                      <SelectItem value="IA">IA</SelectItem>
                      <SelectItem value="KS">KS</SelectItem>
                      <SelectItem value="KY">KY</SelectItem>
                      <SelectItem value="LA">LA</SelectItem>
                      <SelectItem value="ME">ME</SelectItem>
                      <SelectItem value="MD">MD</SelectItem>
                      <SelectItem value="MA">MA</SelectItem>
                      <SelectItem value="MI">MI</SelectItem>
                      <SelectItem value="MN">MN</SelectItem>
                      <SelectItem value="MS">MS</SelectItem>
                      <SelectItem value="MO">MO</SelectItem>
                      <SelectItem value="MT">MT</SelectItem>
                      <SelectItem value="NE">NE</SelectItem>
                      <SelectItem value="NV">NV</SelectItem>
                      <SelectItem value="NH">NH</SelectItem>
                      <SelectItem value="NJ">NJ</SelectItem>
                      <SelectItem value="NM">NM</SelectItem>
                      <SelectItem value="NY">NY</SelectItem>
                      <SelectItem value="NC">NC</SelectItem>
                      <SelectItem value="ND">ND</SelectItem>
                      <SelectItem value="OH">OH</SelectItem>
                      <SelectItem value="OK">OK</SelectItem>
                      <SelectItem value="OR">OR</SelectItem>
                      <SelectItem value="PA">PA</SelectItem>
                      <SelectItem value="RI">RI</SelectItem>
                      <SelectItem value="SC">SC</SelectItem>
                      <SelectItem value="SD">SD</SelectItem>
                      <SelectItem value="TN">TN</SelectItem>
                      <SelectItem value="TX">TX</SelectItem>
                      <SelectItem value="UT">UT</SelectItem>
                      <SelectItem value="VT">VT</SelectItem>
                      <SelectItem value="VA">VA</SelectItem>
                      <SelectItem value="WA">WA</SelectItem>
                      <SelectItem value="WV">WV</SelectItem>
                      <SelectItem value="WI">WI</SelectItem>
                      <SelectItem value="WY">WY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPatientZip">ZIP Code</Label>
                  <Input id="manualPatientZip" defaultValue={formData.patientZip || "40207"} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPatientPhone">Phone Number</Label>
                  <Input id="manualPatientPhone" defaultValue={formData.patientPhone || "(502) 555-1234"} type="tel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPatientAllergies">Known Allergies</Label>
                  <Input id="manualPatientAllergies" defaultValue="Penicillin, Sulfa drugs" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPatientHeight">Height</Label>
                  <Input id="manualPatientHeight" defaultValue={`5'10"`} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPatientWeight">Weight</Label>
                  <Input id="manualPatientWeight" defaultValue="185 lbs" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Prescriber Information */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Prescriber Information</CardTitle>
              <CardDescription>Enter the prescribing provider&apos;s information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberFirst">First Name</Label>
                  <Input id="manualPrescriberFirst" defaultValue={formData.prescriberFirstName || "Sarah"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberLast">Last Name</Label>
                  <Input id="manualPrescriberLast" defaultValue={formData.prescriberLastName || "Chen"} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberNpi">NPI Number</Label>
                  <Input id="manualPrescriberNpi" defaultValue={formData.prescriberNpi || "1234567890"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberDea">DEA Number</Label>
                  <Input id="manualPrescriberDea" defaultValue="FC1234563" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="manualPrescriberSpecialty">Specialty</Label>
                <Input id="manualPrescriberSpecialty" defaultValue="Rheumatology" />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="manualPrescriberAddress">Office Address</Label>
                  <Input id="manualPrescriberAddress" defaultValue={formData.prescriberAddress || "123 Medical Center Dr"} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberCity">City</Label>
                  <Input id="manualPrescriberCity" defaultValue={formData.prescriberCity || "Louisville"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberState">State</Label>
                  <Select defaultValue={formData.prescriberState || "KY"}>
                    <SelectTrigger id="manualPrescriberState">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AL">AL</SelectItem>
                      <SelectItem value="AK">AK</SelectItem>
                      <SelectItem value="AZ">AZ</SelectItem>
                      <SelectItem value="AR">AR</SelectItem>
                      <SelectItem value="CA">CA</SelectItem>
                      <SelectItem value="CO">CO</SelectItem>
                      <SelectItem value="CT">CT</SelectItem>
                      <SelectItem value="DE">DE</SelectItem>
                      <SelectItem value="FL">FL</SelectItem>
                      <SelectItem value="GA">GA</SelectItem>
                      <SelectItem value="HI">HI</SelectItem>
                      <SelectItem value="ID">ID</SelectItem>
                      <SelectItem value="IL">IL</SelectItem>
                      <SelectItem value="IN">IN</SelectItem>
                      <SelectItem value="IA">IA</SelectItem>
                      <SelectItem value="KS">KS</SelectItem>
                      <SelectItem value="KY">KY</SelectItem>
                      <SelectItem value="LA">LA</SelectItem>
                      <SelectItem value="ME">ME</SelectItem>
                      <SelectItem value="MD">MD</SelectItem>
                      <SelectItem value="MA">MA</SelectItem>
                      <SelectItem value="MI">MI</SelectItem>
                      <SelectItem value="MN">MN</SelectItem>
                      <SelectItem value="MS">MS</SelectItem>
                      <SelectItem value="MO">MO</SelectItem>
                      <SelectItem value="MT">MT</SelectItem>
                      <SelectItem value="NE">NE</SelectItem>
                      <SelectItem value="NV">NV</SelectItem>
                      <SelectItem value="NH">NH</SelectItem>
                      <SelectItem value="NJ">NJ</SelectItem>
                      <SelectItem value="NM">NM</SelectItem>
                      <SelectItem value="NY">NY</SelectItem>
                      <SelectItem value="NC">NC</SelectItem>
                      <SelectItem value="ND">ND</SelectItem>
                      <SelectItem value="OH">OH</SelectItem>
                      <SelectItem value="OK">OK</SelectItem>
                      <SelectItem value="OR">OR</SelectItem>
                      <SelectItem value="PA">PA</SelectItem>
                      <SelectItem value="RI">RI</SelectItem>
                      <SelectItem value="SC">SC</SelectItem>
                      <SelectItem value="SD">SD</SelectItem>
                      <SelectItem value="TN">TN</SelectItem>
                      <SelectItem value="TX">TX</SelectItem>
                      <SelectItem value="UT">UT</SelectItem>
                      <SelectItem value="VT">VT</SelectItem>
                      <SelectItem value="VA">VA</SelectItem>
                      <SelectItem value="WA">WA</SelectItem>
                      <SelectItem value="WV">WV</SelectItem>
                      <SelectItem value="WI">WI</SelectItem>
                      <SelectItem value="WY">WY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberZip">ZIP Code</Label>
                  <Input id="manualPrescriberZip" defaultValue={formData.prescriberZip || "40202"} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberPhone">Phone Number</Label>
                  <Input id="manualPrescriberPhone" defaultValue={formData.prescriberPhone || "(502) 555-0100"} type="tel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberFax">Fax Number</Label>
                  <Input id="manualPrescriberFax" defaultValue={formData.prescriberFax || "(502) 555-0101"} type="tel" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="manualPrescriberContact">Office Contact Person</Label>
                <Input id="manualPrescriberContact" defaultValue="Lisa Thompson" />
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Medication Requested */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Medication Requested</CardTitle>
              <CardDescription>Enter the medication details for this prior authorization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="manualMedName">Medication Name</Label>
                <Input id="manualMedName" defaultValue={formData.productDescription || "Humira (adalimumab) Pen 40mg/0.8mL"} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualMedStrength">Strength</Label>
                  <Input id="manualMedStrength" defaultValue={formData.strength || "40mg/0.8mL"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualMedDosageForm">Dosage Form</Label>
                  <Select defaultValue="injection">
                    <SelectTrigger id="manualMedDosageForm">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tablet">Tablet</SelectItem>
                      <SelectItem value="capsule">Capsule</SelectItem>
                      <SelectItem value="injection">Injection</SelectItem>
                      <SelectItem value="solution">Solution</SelectItem>
                      <SelectItem value="cream">Cream / Ointment</SelectItem>
                      <SelectItem value="inhaler">Inhaler</SelectItem>
                      <SelectItem value="patch">Patch</SelectItem>
                      <SelectItem value="drops">Drops</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualMedNdc">NDC Code</Label>
                  <Input id="manualMedNdc" className="font-mono" defaultValue={formData.ndcCode || "00074-4339-02"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualMedRoute">Route of Administration</Label>
                  <Select defaultValue="subcutaneous">
                    <SelectTrigger id="manualMedRoute">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oral">Oral</SelectItem>
                      <SelectItem value="subcutaneous">Subcutaneous</SelectItem>
                      <SelectItem value="intramuscular">Intramuscular</SelectItem>
                      <SelectItem value="intravenous">Intravenous</SelectItem>
                      <SelectItem value="topical">Topical</SelectItem>
                      <SelectItem value="ophthalmic">Ophthalmic</SelectItem>
                      <SelectItem value="inhalation">Inhalation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="manualMedDirections">Directions for Use (SIG)</Label>
                <Input id="manualMedDirections" defaultValue={formData.directions || "Inject 40mg subcutaneously every other week"} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="manualMedQuantity">Quantity</Label>
                  <Input id="manualMedQuantity" defaultValue={formData.quantity || "2"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualMedDaysSupply">Days Supply</Label>
                  <Input id="manualMedDaysSupply" defaultValue="30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualMedRefills">Number of Refills</Label>
                  <Input id="manualMedRefills" defaultValue="5" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualMedNewOrRenewal">New or Renewal</Label>
                  <Select defaultValue="new">
                    <SelectTrigger id="manualMedNewOrRenewal">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New Request</SelectItem>
                      <SelectItem value="renewal">Renewal / Continuation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualMedDateNeeded">Date Medication Needed</Label>
                  <Input id="manualMedDateNeeded" defaultValue="2026-02-25" type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="manualPharmacy">Dispensing Pharmacy Name &amp; Phone</Label>
                <Input id="manualPharmacy" defaultValue={formData.pharmacy || "CVS Specialty #1234 — (800) 237-2767"} />
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Diagnosis & Clinical Information */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Diagnosis &amp; Clinical Information</CardTitle>
              <CardDescription>Enter diagnosis and clinical justification for the request</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualDiagCode1">Primary Diagnosis (ICD-10)</Label>
                  <Input id="manualDiagCode1" className="font-mono" defaultValue={formData.diagnosisCode || "M06.9"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualDiagDesc1">Diagnosis Description</Label>
                  <Input id="manualDiagDesc1" defaultValue={formData.diagnosisDesc || "Rheumatoid arthritis, unspecified"} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualDiagCode2">Secondary Diagnosis (ICD-10)</Label>
                  <Input id="manualDiagCode2" className="font-mono" defaultValue="M05.79" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualDiagDesc2">Secondary Diagnosis Description</Label>
                  <Input id="manualDiagDesc2" defaultValue="Rheumatoid arthritis with rheumatoid factor, multiple sites" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="manualMedsPrevTried">Medications Previously Tried &amp; Failed (include dates, doses, and outcomes)</Label>
                <textarea
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  defaultValue={"1. Methotrexate 15mg weekly (Jan 2024 – Jun 2024): Inadequate response after 6 months; persistent joint swelling and elevated ESR.\n2. Sulfasalazine 1000mg BID (Jul 2024 – Dec 2024): Discontinued due to GI intolerance (nausea, vomiting).\n3. Leflunomide 20mg daily (Jan 2025 – Aug 2025): Partial response but developed elevated liver enzymes (ALT 3x ULN)."}
                  id="manualMedsPrevTried"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="manualClinicalRationale">Clinical Rationale / Medical Necessity</Label>
                <textarea
                  className="flex min-h-[120px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  defaultValue={"Patient has failed three conventional DMARDs over 18+ months with documented inadequate response, intolerance, and adverse effects. Disease remains active with DAS28-ESR score of 5.1, indicating high disease activity. Biologic therapy with adalimumab is medically necessary to prevent further joint destruction and functional decline. No contraindications to TNF-alpha inhibitor therapy."}
                  id="manualClinicalRationale"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="manualLabResults">Relevant Lab Results / Test Data</Label>
                <textarea
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  defaultValue={"ESR: 42 mm/hr (elevated, ref <20)\nCRP: 3.8 mg/dL (elevated, ref <0.5)\nRF: 128 IU/mL (positive)\nAnti-CCP: >250 U/mL (strongly positive)\nCBC, LFTs, Hep B/C: Within normal limits\nTB screening (QuantiFERON): Negative"}
                  id="manualLabResults"
                />
              </div>
            </CardContent>
          </Card>

          {/* Section 6: Supporting Documents */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Supporting Documentation</CardTitle>
              <CardDescription>Attach relevant clinical documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-6 text-center">
                <svg className="mx-auto h-8 w-8 text-steel" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <title>Upload</title>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
                <p className="mt-2 text-sm text-steel">
                  Drag &amp; drop files or click to upload
                </p>
                <p className="mt-1 text-xs text-steel-light">
                  Chart notes, lab results, medical records (PDF, JPEG, PNG — max 10MB each)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 7: Attestation & Submit */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Prescriber Attestation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-4 text-sm text-charcoal-light leading-relaxed">
                I certify that the information provided on this form is accurate and complete to the best of my knowledge.
                The medication requested is medically necessary for the diagnosis indicated. I understand that any
                falsification or misrepresentation may result in denial of the request and possible legal action.
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="manualPrescriberSignature">Prescriber Signature (Printed Name)</Label>
                  <Input id="manualPrescriberSignature" defaultValue={formData.prescriberFirstName && formData.prescriberLastName ? `${formData.prescriberFirstName} ${formData.prescriberLastName}` : "Sarah Chen"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manualSignatureDate">Date</Label>
                  <Input id="manualSignatureDate" defaultValue={new Date().toISOString().split("T").at(0)} type="date" />
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <Button
                  onClick={() => {
                    setShowManualPAForm(false);
                    setStep(4);
                  }}
                  type="button"
                  variant="outline"
                >
                  <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <title>Back</title>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                  Back to ePA Result
                </Button>
                <Button
                  className="bg-brand hover:bg-brand-dark"
                  disabled={isSubmittingManualPA}
                  onClick={handleSubmitManualPA}
                  type="button"
                >
                  {isSubmittingManualPA ? (
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <title>Loading</title>
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" />
                      </svg>
                      Submitting Manual PA...
                    </span>
                  ) : (
                    <>
                      <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <title>Submit</title>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                      </svg>
                      Submit Manual PA
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ============================================================ */}
      {/* Step 5: Manual PA Submitted Confirmation                      */}
      {/* ============================================================ */}
      {step === 5 && manualPASubmitted && (
        <div className="space-y-6">
          {/* Success banner */}
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-teal-100">
                <svg className="h-6 w-6 text-teal-dark" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <title>Success</title>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-teal-dark">Manual PA Submitted Successfully</h2>
                <p className="mt-1 text-sm text-teal">
                  Your manual Prior Authorization form has been submitted to the health plan for review.
                  You will receive a determination within the plan&apos;s standard review timeframe (typically 5–10 business days).
                </p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Submission Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wide text-steel">Submission Type</span>
                  <p className="mt-0.5 text-sm font-semibold text-charcoal">Manual PA (Fax/Portal)</p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wide text-steel">Submitted</span>
                  <p className="mt-0.5 text-sm text-charcoal">{new Date().toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wide text-steel">Status</span>
                  <p className="mt-0.5">
                    <span className="inline-flex items-center rounded-full border border-steel-light bg-steel-50 px-2.5 py-0.5 text-xs font-medium text-steel-dark">
                      Pending Review
                    </span>
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-lg bg-brand-50 p-4">
                <h4 className="text-sm font-medium text-brand-dark">What happens next?</h4>
                <ul className="mt-2 space-y-1 text-xs text-brand">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                    The health plan will review your manual PA submission and any attached documentation.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                    A determination will typically be issued within 5–10 business days.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                    You may be contacted for additional clinical information during the review.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                    The decision will be communicated via fax or through the plan&apos;s portal.
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/status">
              <Button className="bg-brand hover:bg-brand-dark" type="button">
                View PA Status
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button type="button" variant="outline">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

