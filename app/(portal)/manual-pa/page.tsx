import { Suspense } from "react"
import ManualPaClient from "./ManualPaClient"

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ManualPaClient />
    </Suspense>
  )
}

// "use client";

// import { useState } from "react";
// import { useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { mockPAs } from "@/lib/mock-data";

// const stateOptions = [
//   "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
//   "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
//   "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
//   "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
//   "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY",
// ] as const;

// function splitName(fullName: string): { first: string; last: string } {
//   const parts = fullName.replace(/^(Dr\.\s+|Mr\.\s+|Mrs\.\s+|Ms\.\s+)/u, "").trim().split(" ");
//   return {
//     first: parts.at(0) ?? "",
//     last: parts.slice(1).join(" "),
//   };
// }

// export default function ManualPAPage() {
//   const searchParams = useSearchParams();
//   const paId = searchParams.get("paId");
//   const pa = paId ? mockPAs.find((p) => p.id === paId) : undefined;

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = () => {
//     setIsSubmitting(true);
//     setTimeout(() => {
//       setIsSubmitting(false);
//       setSubmitted(true);
//     }, 1_500);
//   };

//   // Extract names from PA data
//   const patientName = pa ? splitName(pa.memberName) : { first: "", last: "" };
//   const prescriberName = pa ? splitName(pa.providerName) : { first: "", last: "" };

//   // Parse medication name and strength (e.g., "Humira (adalimumab) 40mg")
//   const medMatch = pa?.medicationName.match(/^(.+?)\s+(\d+\s*mg.*)$/iu);
//   const medName = medMatch ? medMatch.at(1) ?? pa?.medicationName ?? "" : pa?.medicationName ?? "";
//   const medStrength = medMatch ? medMatch.at(2) ?? "" : "";

//   const isPrepopulated = Boolean(pa);
//   const backHref = pa ? `/epa/${pa.id}` : "/status";

//   if (submitted) {
//     return (
//       <div className="mx-auto max-w-3xl space-y-6">
//         {/* Page header */}
//         <div>
//           <h1 className="text-2xl font-bold text-charcoal">Manual Prior Authorization</h1>
//           <p className="mt-1 text-sm text-steel">
//             Submit a manual PA form to the health plan.
//           </p>
//         </div>

//         {/* Success banner */}
//         <div className="rounded-xl border border-teal-200 bg-teal-50 p-6">
//           <div className="flex items-start gap-4">
//             <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-teal-100">
//               <svg className="h-6 w-6 text-teal-dark" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
//                 <title>Success</title>
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//             </div>
//             <div className="flex-1">
//               <h2 className="text-xl font-bold text-teal-dark">Manual PA Submitted Successfully</h2>
//               <p className="mt-1 text-sm text-teal">
//                 Your manual Prior Authorization form has been submitted to the health plan for review.
//                 You will receive a determination within the plan&apos;s standard review timeframe (typically 5–10 business days).
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Summary */}
//         <Card className="border-0 shadow-sm">
//           <CardHeader className="pb-3">
//             <CardTitle className="text-base">Submission Summary</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//               <div>
//                 <span className="text-xs font-medium uppercase tracking-wide text-steel">Submission Type</span>
//                 <p className="mt-0.5 text-sm font-semibold text-charcoal">Manual PA (Fax/Portal)</p>
//               </div>
//               <div>
//                 <span className="text-xs font-medium uppercase tracking-wide text-steel">Submitted</span>
//                 <p className="mt-0.5 text-sm text-charcoal">{new Date().toLocaleDateString()}</p>
//               </div>
//               <div>
//                 <span className="text-xs font-medium uppercase tracking-wide text-steel">Status</span>
//                 <p className="mt-0.5">
//                   <span className="inline-flex items-center rounded-full border border-steel-light bg-steel-50 px-2.5 py-0.5 text-xs font-medium text-steel-dark">
//                     Pending Review
//                   </span>
//                 </p>
//               </div>
//             </div>
//             <div className="mt-4 rounded-lg bg-brand-50 p-4">
//               <h4 className="text-sm font-medium text-brand-dark">What happens next?</h4>
//               <ul className="mt-2 space-y-1 text-xs text-brand">
//                 <li className="flex items-start gap-2">
//                   <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
//                   The health plan will review your manual PA submission and any attached documentation.
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
//                   A determination will typically be issued within 5–10 business days.
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
//                   You may be contacted for additional clinical information during the review.
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
//                   The decision will be communicated via fax or through the plan&apos;s portal.
//                 </li>
//               </ul>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Actions */}
//         <div className="flex items-center gap-3">
//           <Link href="/status">
//             <Button className="bg-brand hover:bg-brand-dark" type="button">
//               View PA Status
//             </Button>
//           </Link>
//           <Link href="/dashboard">
//             <Button type="button" variant="outline">
//               Back to Dashboard
//             </Button>
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-3xl space-y-6">
//       {/* Page header */}
//       <div className="flex items-center gap-3">
//         <Link className="text-steel hover:text-charcoal" href={backHref}>
//           <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
//             <title>Back</title>
//             <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
//           </svg>
//         </Link>
//         <div>
//           <h1 className="text-2xl font-bold text-charcoal">Manual Prior Authorization Form</h1>
//           <p className="mt-1 text-sm text-steel">
//             {isPrepopulated
//               ? "This form has been prepopulated with information from the ePA submission. Please review and complete all remaining fields."
//               : "Complete all sections below. This form is not prepopulated — please enter all information manually."}
//           </p>
//         </div>
//       </div>

//       {/* Info banner */}
//       <div className={`rounded-xl border p-4 ${isPrepopulated ? "border-teal-200 bg-teal-50" : "border-orange-200 bg-orange-50"}`}>
//         <div className="flex items-center gap-3">
//           <svg className={`h-5 w-5 flex-shrink-0 ${isPrepopulated ? "text-teal-dark" : "text-orange-600"}`} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
//             <title>Info</title>
//             <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
//           </svg>
//           <p className={`text-sm ${isPrepopulated ? "text-teal-dark" : "text-orange-700"}`}>
//             {isPrepopulated
//               ? `This form has been prepopulated with data from ${pa?.referenceNumber ?? "the ePA"}. Please review all fields for accuracy and complete any remaining information.`
//               : "This form is prepopulated with the information we have on file. Please review all fields for accuracy and complete any remaining information."}
//           </p>
//         </div>
//       </div>

//       {/* Section 1: Health Plan / Insurance Info */}
//       <Card className="border-0 shadow-sm">
//         <CardHeader>
//           <CardTitle className="text-lg">Health Plan / Insurance Information</CardTitle>
//           <CardDescription>Enter the patient&apos;s insurance and plan details</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPlanName">Health Plan Name</Label>
//               <Input id="mpPlanName" defaultValue={pa?.pbm ?? ""} placeholder="Humana" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPlanPhone">Health Plan Phone Number</Label>
//               <Input id="mpPlanPhone" defaultValue={pa ? "(800) 555-2546" : ""} placeholder="(800) 555-2546" type="tel" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPlanFax">Health Plan Fax Number</Label>
//               <Input id="mpPlanFax" defaultValue={pa ? "(800) 555-2547" : ""} placeholder="(800) 555-2547" type="tel" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpGroupNumber">Group Number</Label>
//               <Input id="mpGroupNumber" defaultValue={pa ? "GRP-44821" : ""} placeholder="GRP-44821" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPolicyNumber">Policy / Member ID</Label>
//               <Input id="mpPolicyNumber" defaultValue={pa?.memberId ?? ""} placeholder="MBR-10023456" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpRxBin">Rx BIN Number</Label>
//               <Input id="mpRxBin" defaultValue={pa ? "610014" : ""} placeholder="610014" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpRxPcn">Rx PCN</Label>
//               <Input id="mpRxPcn" defaultValue={pa ? "04" : ""} placeholder="04" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpRxGroup">Rx Group</Label>
//               <Input id="mpRxGroup" defaultValue={pa ? "RXGRP01" : ""} placeholder="RXGRP01" />
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Section 2: Patient Information */}
//       <Card className="border-0 shadow-sm">
//         <CardHeader>
//           <CardTitle className="text-lg">Patient Information</CardTitle>
//           <CardDescription>Enter the patient&apos;s demographic information</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientFirst">First Name</Label>
//               <Input id="mpPatientFirst" defaultValue={patientName.first} placeholder="Catherine" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientMiddle">Middle Initial</Label>
//               <Input id="mpPatientMiddle" defaultValue={pa ? "M" : ""} placeholder="M" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientLast">Last Name</Label>
//               <Input id="mpPatientLast" defaultValue={patientName.last} placeholder="Brooks" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientDob">Date of Birth</Label>
//               <Input id="mpPatientDob" defaultValue={pa?.memberDob ?? ""} placeholder="1970-04-11" type="date" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientGender">Gender</Label>
//               <Select defaultValue={pa ? "female" : undefined}>
//                 <SelectTrigger id="mpPatientGender">
//                   <SelectValue placeholder="Select" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="male">Male</SelectItem>
//                   <SelectItem value="female">Female</SelectItem>
//                   <SelectItem value="other">Other</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpPatientAddress">Street Address</Label>
//             <Input id="mpPatientAddress" defaultValue={pa ? "742 Elm Street" : ""} placeholder="742 Elm Street" />
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientCity">City</Label>
//               <Input id="mpPatientCity" defaultValue={pa ? "Louisville" : ""} placeholder="Louisville" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientState">State</Label>
//               <Select defaultValue={pa ? "KY" : undefined}>
//                 <SelectTrigger id="mpPatientState">
//                   <SelectValue placeholder="Select" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {stateOptions.map((st) => (
//                     <SelectItem key={st} value={st}>{st}</SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientZip">ZIP Code</Label>
//               <Input id="mpPatientZip" defaultValue={pa ? "40202" : ""} placeholder="40202" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientPhone">Phone Number</Label>
//               <Input id="mpPatientPhone" defaultValue={pa ? "(502) 555-0178" : ""} placeholder="(502) 555-0178" type="tel" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientAllergies">Known Allergies</Label>
//               <Input id="mpPatientAllergies" defaultValue={pa ? "Sulfonamides" : ""} placeholder="Sulfonamides" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientHeight">Height</Label>
//               <Input id="mpPatientHeight" defaultValue={pa ? "5'6\"" : ""} placeholder="5'6&quot;" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPatientWeight">Weight</Label>
//               <Input id="mpPatientWeight" defaultValue={pa ? "154 lbs" : ""} placeholder="154 lbs" />
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Section 3: Prescriber Information */}
//       <Card className="border-0 shadow-sm">
//         <CardHeader>
//           <CardTitle className="text-lg">Prescriber Information</CardTitle>
//           <CardDescription>Enter the prescribing provider&apos;s information</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberFirst">First Name</Label>
//               <Input id="mpPrescriberFirst" defaultValue={prescriberName.first} placeholder="Sarah" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberLast">Last Name</Label>
//               <Input id="mpPrescriberLast" defaultValue={prescriberName.last} placeholder="Chen" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberNpi">NPI Number</Label>
//               <Input id="mpPrescriberNpi" defaultValue={pa?.providerNpi ?? ""} placeholder="1234567890" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberDea">DEA Number</Label>
//               <Input id="mpPrescriberDea" defaultValue={pa ? "FC1234567" : ""} placeholder="FC1234567" />
//             </div>
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpPrescriberSpecialty">Specialty</Label>
//             <Input id="mpPrescriberSpecialty" defaultValue={pa ? "Rheumatology" : ""} placeholder="Rheumatology" />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpPrescriberAddress">Office Address</Label>
//             <Input id="mpPrescriberAddress" defaultValue={pa ? "200 Abraham Flexner Way, Suite 400" : ""} placeholder="200 Abraham Flexner Way, Suite 400" />
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberCity">City</Label>
//               <Input id="mpPrescriberCity" defaultValue={pa ? "Louisville" : ""} placeholder="Louisville" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberState">State</Label>
//               <Select defaultValue={pa ? "KY" : undefined}>
//                 <SelectTrigger id="mpPrescriberState">
//                   <SelectValue placeholder="Select" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {stateOptions.map((st) => (
//                     <SelectItem key={st} value={st}>{st}</SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberZip">ZIP Code</Label>
//               <Input id="mpPrescriberZip" defaultValue={pa ? "40202" : ""} placeholder="40202" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberPhone">Phone Number</Label>
//               <Input id="mpPrescriberPhone" defaultValue={pa ? "(502) 555-0199" : ""} placeholder="(502) 555-0199" type="tel" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberFax">Fax Number</Label>
//               <Input id="mpPrescriberFax" defaultValue={pa ? "(502) 555-0200" : ""} placeholder="(502) 555-0200" type="tel" />
//             </div>
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpPrescriberContact">Office Contact Person</Label>
//             <Input id="mpPrescriberContact" defaultValue={pa ? "Jessica Miller, RN" : ""} placeholder="Jessica Miller, RN" />
//           </div>
//         </CardContent>
//       </Card>

//       {/* Section 4: Medication Requested */}
//       <Card className="border-0 shadow-sm">
//         <CardHeader>
//           <CardTitle className="text-lg">Medication Requested</CardTitle>
//           <CardDescription>Enter the medication details for this prior authorization</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="mpMedName">Medication Name</Label>
//             <Input id="mpMedName" defaultValue={medName} placeholder="Humira (adalimumab)" />
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpMedStrength">Strength</Label>
//               <Input id="mpMedStrength" defaultValue={medStrength} placeholder="40mg" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpMedDosageForm">Dosage Form</Label>
//               <Select defaultValue={pa ? "injection" : undefined}>
//                 <SelectTrigger id="mpMedDosageForm">
//                   <SelectValue placeholder="Select" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="tablet">Tablet</SelectItem>
//                   <SelectItem value="capsule">Capsule</SelectItem>
//                   <SelectItem value="injection">Injection</SelectItem>
//                   <SelectItem value="solution">Solution</SelectItem>
//                   <SelectItem value="cream">Cream / Ointment</SelectItem>
//                   <SelectItem value="inhaler">Inhaler</SelectItem>
//                   <SelectItem value="patch">Patch</SelectItem>
//                   <SelectItem value="drops">Drops</SelectItem>
//                   <SelectItem value="other">Other</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpMedNdc">NDC Code</Label>
//               <Input id="mpMedNdc" defaultValue={pa?.ndcCode ?? ""} placeholder="00074-4339-02" className="font-mono" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpMedRoute">Route of Administration</Label>
//               <Select defaultValue={pa ? "subcutaneous" : undefined}>
//                 <SelectTrigger id="mpMedRoute">
//                   <SelectValue placeholder="Select" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="oral">Oral</SelectItem>
//                   <SelectItem value="subcutaneous">Subcutaneous</SelectItem>
//                   <SelectItem value="intramuscular">Intramuscular</SelectItem>
//                   <SelectItem value="intravenous">Intravenous</SelectItem>
//                   <SelectItem value="topical">Topical</SelectItem>
//                   <SelectItem value="ophthalmic">Ophthalmic</SelectItem>
//                   <SelectItem value="inhalation">Inhalation</SelectItem>
//                   <SelectItem value="other">Other</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpMedDirections">Directions for Use (SIG)</Label>
//             <Input id="mpMedDirections" defaultValue={pa ? "Inject 40mg subcutaneously every other week" : ""} placeholder="Inject 40mg subcutaneously every other week" />
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <div className="space-y-2">
//               <Label htmlFor="mpMedQuantity">Quantity</Label>
//               <Input id="mpMedQuantity" defaultValue={pa ? "2 pens" : ""} placeholder="2 pens" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpMedDaysSupply">Days Supply</Label>
//               <Input id="mpMedDaysSupply" defaultValue={pa ? "28" : ""} placeholder="28" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpMedRefills">Number of Refills</Label>
//               <Input id="mpMedRefills" defaultValue={pa ? "5" : ""} placeholder="5" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpMedNewOrRenewal">New or Renewal</Label>
//               <Select defaultValue={pa ? "new" : undefined}>
//                 <SelectTrigger id="mpMedNewOrRenewal">
//                   <SelectValue placeholder="Select" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="new">New Request</SelectItem>
//                   <SelectItem value="renewal">Renewal / Continuation</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpMedDateNeeded">Date Medication Needed</Label>
//               <Input id="mpMedDateNeeded" defaultValue={pa ? "2026-02-25" : ""} type="date" />
//             </div>
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpPharmacy">Dispensing Pharmacy Name &amp; Phone</Label>
//             <Input id="mpPharmacy" defaultValue={pa ? "Walgreens Pharmacy #12345 — (502) 555-0321" : ""} placeholder="Walgreens Pharmacy #12345 — (502) 555-0321" />
//           </div>
//         </CardContent>
//       </Card>

//       {/* Section 5: Diagnosis & Clinical Information */}
//       <Card className="border-0 shadow-sm">
//         <CardHeader>
//           <CardTitle className="text-lg">Diagnosis &amp; Clinical Information</CardTitle>
//           <CardDescription>Enter diagnosis and clinical justification for the request</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpDiagCode1">Primary Diagnosis (ICD-10)</Label>
//               <Input id="mpDiagCode1" placeholder="" className="font-mono" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpDiagDesc1">Diagnosis Description</Label>
//               <Input id="mpDiagDesc1" placeholder="" />
//             </div>
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpDiagCode2">Secondary Diagnosis (ICD-10)</Label>
//               <Input id="mpDiagCode2" placeholder="" className="font-mono" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpDiagDesc2">Secondary Diagnosis Description</Label>
//               <Input id="mpDiagDesc2" placeholder="" />
//             </div>
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpMedsPrevTried">Medications Previously Tried &amp; Failed (include dates, doses, and outcomes)</Label>
//             <textarea
//               className="flex min-h-[100px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
//               id="mpMedsPrevTried"
//               placeholder=""
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpClinicalRationale">Clinical Rationale / Medical Necessity</Label>
//             <textarea
//               className="flex min-h-[120px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
//               id="mpClinicalRationale"
//               placeholder=""
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mpLabResults">Relevant Lab Results / Test Data</Label>
//             <textarea
//               className="flex min-h-[80px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
//               id="mpLabResults"
//               placeholder=""
//             />
//           </div>
//         </CardContent>
//       </Card>

//       {/* Section 6: Supporting Documents */}
//       <Card className="border-0 shadow-sm">
//         <CardHeader>
//           <CardTitle className="text-lg">Supporting Documentation</CardTitle>
//           <CardDescription>Attach relevant clinical documents</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="flex items-start gap-3 rounded-lg border border-brand-light bg-brand-50 p-4">
//             <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
//               <title>Tip</title>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
//             </svg>
//             <div>
//               <p className="text-sm font-medium text-brand-dark">Tip: Attach chart notes for the patient</p>
//               <p className="mt-0.5 text-xs text-brand">
//                 Most health plans require clinical documentation — such as chart notes, lab results, and medical records — to support the PA review. Including these upfront can help avoid delays.
//               </p>
//             </div>
//           </div>
//           <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-6 text-center">
//             <svg className="mx-auto h-8 w-8 text-steel" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
//               <title>Upload</title>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
//             </svg>
//             <p className="mt-2 text-sm text-steel">
//               Drag &amp; drop files or click to upload
//             </p>
//             <p className="mt-1 text-xs text-steel-light">
//               Chart notes, lab results, medical records (PDF, JPEG, PNG — max 10MB each)
//             </p>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Section 7: Attestation & Submit */}
//       <Card className="border-0 shadow-sm">
//         <CardHeader>
//           <CardTitle className="text-lg">Prescriber Attestation</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="rounded-lg bg-gray-50 p-4 text-sm text-charcoal-light leading-relaxed">
//             I certify that the information provided on this form is accurate and complete to the best of my knowledge.
//             The medication requested is medically necessary for the diagnosis indicated. I understand that any
//             falsification or misrepresentation may result in denial of the request and possible legal action.
//           </div>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="space-y-2">
//               <Label htmlFor="mpPrescriberSignature">Prescriber Signature (Printed Name)</Label>
//               <Input id="mpPrescriberSignature" defaultValue={pa ? `${prescriberName.first} ${prescriberName.last}` : ""} placeholder="Sarah Chen" />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="mpSignatureDate">Date</Label>
//               <Input id="mpSignatureDate" defaultValue={pa ? new Date().toISOString().slice(0, 10) : ""} type="date" />
//             </div>
//           </div>
//           <div className="flex items-center justify-between border-t border-gray-200 pt-4">
//             <Link href={backHref}>
//               <Button type="button" variant="outline">
//                 <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
//                   <title>Back</title>
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
//                 </svg>
//                 Cancel
//               </Button>
//             </Link>
//             <Button
//               className="bg-brand hover:bg-brand-dark"
//               disabled={isSubmitting}
//               onClick={handleSubmit}
//               type="button"
//             >
//               {isSubmitting ? (
//                 <span className="flex items-center gap-2">
//                   <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
//                     <title>Loading</title>
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                     <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" />
//                   </svg>
//                   Submitting Manual PA...
//                 </span>
//               ) : (
//                 <>
//                   <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
//                     <title>Submit</title>
//                     <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
//                   </svg>
//                   Submit Manual PA
//                 </>
//               )}
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
