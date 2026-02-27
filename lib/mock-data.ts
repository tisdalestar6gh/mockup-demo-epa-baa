export type PAStatus =
  | "Created"
  | "Pending"
  | "Denied"
  | "More Information Needed"
  | "Approved"
  | "Rejected";

export interface PriorAuthorization {
  id: string;
  referenceNumber: string;
  status: PAStatus;
  memberName: string;
  memberId: string;
  memberDob: string;
  providerName: string;
  providerNpi: string;
  medicationName: string;
  ndcCode: string;
  diagnosisCode: string;
  diagnosisDescription: string;
  pbm: "Humana" | "ESI";
  submittedDate: string | null;
  lastUpdated: string;
  decisionDate: string | null;
  expirationDate: string | null;
  hasOpenQuestions: boolean;
  notes: string;
}

export interface QuestionSet {
  id: string;
  paId: string;
  paReferenceNumber: string;
  memberName: string;
  medicationName: string;
  receivedDate: string;
  dueDate: string;
  status: "Pending" | "Completed";
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  type: "text" | "select" | "radio" | "checkbox" | "file";
  options?: string[];
  answer?: string;
  required: boolean;
}

export const mockPAs: PriorAuthorization[] = [
  {
    id: "pa-001",
    referenceNumber: "EPA-2026-00142",
    status: "More Information Needed",
    memberName: "James Morrison",
    memberId: "MBR-10045892",
    memberDob: "1965-03-12",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Betimol (timolol ophthalmic) 0.5%",
    ndcCode: "24208-0795-10",
    diagnosisCode: "H40.11X0",
    diagnosisDescription: "Primary open-angle glaucoma, stage unspecified",
    pbm: "Humana",
    submittedDate: "2026-02-10",
    lastUpdated: "2026-02-14",
    decisionDate: null,
    expirationDate: null,
    hasOpenQuestions: true,
    notes: "Additional clinical documentation requested.",
  },
  {
    id: "pa-002",
    referenceNumber: "EPA-2026-00138",
    status: "Approved",
    memberName: "Linda Kowalski",
    memberId: "MBR-10032776",
    memberDob: "1978-07-24",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Ozempic (semaglutide) 1mg",
    ndcCode: "00169-4132-12",
    diagnosisCode: "E11.9",
    diagnosisDescription: "Type 2 diabetes mellitus without complications",
    pbm: "ESI",
    submittedDate: "2026-02-05",
    lastUpdated: "2026-02-08",
    decisionDate: "2026-02-08",
    expirationDate: "2026-08-08",
    hasOpenQuestions: false,
    notes: "Approved for 6-month supply.",
  },
  {
    id: "pa-003",
    referenceNumber: "EPA-2026-00155",
    status: "Created",
    memberName: "Robert Alvarez",
    memberId: "MBR-10058341",
    memberDob: "1952-11-08",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Eliquis (apixaban) 5mg",
    ndcCode: "00003-0893-21",
    diagnosisCode: "I48.91",
    diagnosisDescription: "Unspecified atrial fibrillation",
    pbm: "Humana",
    submittedDate: null,
    lastUpdated: "2026-02-17",
    decisionDate: null,
    expirationDate: null,
    hasOpenQuestions: false,
    notes: "",
  },
  {
    id: "pa-004",
    referenceNumber: "EPA-2026-00121",
    status: "Denied",
    memberName: "Patricia Williams",
    memberId: "MBR-10012453",
    memberDob: "1990-01-30",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Dupixent (dupilumab) 300mg",
    ndcCode: "00024-5918-01",
    diagnosisCode: "L20.9",
    diagnosisDescription: "Atopic dermatitis, unspecified",
    pbm: "ESI",
    submittedDate: "2026-01-28",
    lastUpdated: "2026-02-03",
    decisionDate: "2026-02-03",
    expirationDate: null,
    hasOpenQuestions: false,
    notes: "Step therapy requirement not met. Patient must trial topical corticosteroids first.",
  },
  {
    id: "pa-005",
    referenceNumber: "EPA-2026-00160",
    status: "Pending",
    memberName: "Michael Thompson",
    memberId: "MBR-10067124",
    memberDob: "1983-09-15",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Jardiance (empagliflozin) 25mg",
    ndcCode: "00597-0152-30",
    diagnosisCode: "E11.65",
    diagnosisDescription: "Type 2 diabetes with hyperglycemia",
    pbm: "Humana",
    submittedDate: "2026-02-15",
    lastUpdated: "2026-02-16",
    decisionDate: null,
    expirationDate: null,
    hasOpenQuestions: false,
    notes: "Under clinical review by Dr. Patel.",
  },
  {
    id: "pa-006",
    referenceNumber: "EPA-2026-00098",
    status: "Denied",
    memberName: "Dorothy Mitchell",
    memberId: "MBR-10009887",
    memberDob: "1948-05-20",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Xarelto (rivaroxaban) 20mg",
    ndcCode: "50458-0580-30",
    diagnosisCode: "I82.401",
    diagnosisDescription: "Acute embolism of unspecified deep veins of right lower extremity",
    pbm: "ESI",
    submittedDate: "2025-11-10",
    lastUpdated: "2026-02-10",
    decisionDate: "2025-11-15",
    expirationDate: "2026-02-15",
    hasOpenQuestions: false,
    notes: "Authorization expired. Prescription was not filled within the authorized period.",
  },
  {
    id: "pa-007",
    referenceNumber: "EPA-2026-00163",
    status: "More Information Needed",
    memberName: "Angela Davis",
    memberId: "MBR-10071234",
    memberDob: "1975-12-03",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Keytruda (pembrolizumab) 200mg",
    ndcCode: "00006-3029-02",
    diagnosisCode: "C34.90",
    diagnosisDescription: "Malignant neoplasm of unspecified part of bronchus or lung",
    pbm: "Humana",
    submittedDate: "2026-02-16",
    lastUpdated: "2026-02-17",
    decisionDate: null,
    expirationDate: null,
    hasOpenQuestions: true,
    notes: "Please provide PD-L1 expression test results and staging documentation.",
  },
  {
    id: "pa-008",
    referenceNumber: "EPA-2026-00145",
    status: "Approved",
    memberName: "William Johnson",
    memberId: "MBR-10048901",
    memberDob: "1960-06-18",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Entresto (sacubitril/valsartan) 97/103mg",
    ndcCode: "00078-0696-20",
    diagnosisCode: "I50.22",
    diagnosisDescription: "Chronic systolic heart failure",
    pbm: "ESI",
    submittedDate: "2026-02-12",
    lastUpdated: "2026-02-12",
    decisionDate: "2026-02-12",
    expirationDate: "2026-05-12",
    hasOpenQuestions: false,
    notes: "Approved. Valid for 90 days.",
  },
  {
    id: "pa-009",
    referenceNumber: "EPA-2026-00087",
    status: "Rejected",
    memberName: "Catherine Brooks",
    memberId: "MBR-10023456",
    memberDob: "1970-04-11",
    providerName: "Dr. Sarah Chen",
    providerNpi: "1234567890",
    medicationName: "Humira (adalimumab) 40mg",
    ndcCode: "00074-4339-02",
    diagnosisCode: "M05.79",
    diagnosisDescription: "Rheumatoid arthritis with rheumatoid factor",
    pbm: "Humana",
    submittedDate: "2025-12-15",
    lastUpdated: "2026-01-20",
    decisionDate: "2026-01-05",
    expirationDate: null,
    hasOpenQuestions: false,
    notes: "ePA rejected. Provider did not respond to follow-up requests within the required timeframe.",
  },
];

export const mockQuestionSets: QuestionSet[] = [
  {
    id: "qs-001",
    paId: "pa-001",
    paReferenceNumber: "EPA-2026-00142",
    memberName: "James Morrison",
    medicationName: "Betimol (timolol ophthalmic) 0.5%",
    receivedDate: "2026-02-14",
    dueDate: "2026-02-21",
    status: "Pending",
    questions: [
      {
        id: "q-001-1",
        text: "The requested drug has a COVERED version on the plan\u2019s formulary, either a brand/generic version, a different formulation (i.e. tablet or capsule), or a different strength.",
        type: "text",
        required: true,
      },
      {
        id: "q-001-2",
        text: "Is the patient currently taking the non-formulary drug? (Required: Please mark yes or no)",
        type: "radio",
        options: ["Yes", "No"],
        required: true,
      },
      {
        id: "q-001-3",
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
        id: "q-001-4",
        text: "One of the plan\u2019s formulary alternatives is the brand or generic version, a different strength, or a different formulation (i.e. tablet or capsule) of the requested drug, please provide a patient-specific clinical rationale to explain why this patient cannot take the brand or generic version, a different strength, or a different formulation (i.e. tablet or capsule).",
        type: "text",
        required: true,
      },
      {
        id: "q-001-5",
        text: "If diagnosis was not previously provided, please provide diagnosis and ICD-10",
        type: "text",
        required: true,
      },
      {
        id: "q-001-6",
        text: "Please attach chart notes",
        type: "file",
        required: false,
      },
    ],
  },
  {
    id: "qs-003",
    paId: "pa-002",
    paReferenceNumber: "EPA-2026-00138",
    memberName: "Linda Kowalski",
    medicationName: "Ozempic (semaglutide) 1mg",
    receivedDate: "2026-02-06",
    dueDate: "2026-02-13",
    status: "Completed",
    questions: [
      {
        id: "q-003-1",
        text: "Has the patient tried and failed, or has a contraindication to, metformin therapy?",
        type: "radio",
        options: ["Yes", "No"],
        answer: "Yes",
        required: true,
      },
      {
        id: "q-003-2",
        text: "Please provide the patient\u2019s most recent HbA1c value and date of test.",
        type: "text",
        answer: "HbA1c 8.4% on 2026-01-15. Patient has been on metformin 2000mg daily for 18 months with inadequate glycemic control.",
        required: true,
      },
      {
        id: "q-003-3",
        text: "Please specify all formulary alternatives that patient has (or is likely to have) treatment failure, intolerance, or contraindication to.",
        type: "checkbox",
        options: [
          "Metformin",
          "Sulfonylurea (glipizide, glyburide)",
          "DPP-4 inhibitor (sitagliptin, saxagliptin)",
          "SGLT2 inhibitor (empagliflozin, dapagliflozin)",
          "None of the above",
        ],
        answer: "Metformin, Sulfonylurea (glipizide, glyburide)",
        required: true,
      },
      {
        id: "q-003-4",
        text: "Please provide clinical rationale for the requested medication over formulary alternatives.",
        type: "text",
        answer: "Patient has been on maximum dose metformin for 18 months with HbA1c remaining above target. Glipizide 10mg BID was trialed for 6 months (Apr-Oct 2025) resulting in recurrent hypoglycemic episodes requiring dose reduction, with HbA1c still at 8.1%. GLP-1 RA therapy is indicated per ADA guidelines for patients failing dual oral therapy, with additional cardiovascular benefit.",
        required: true,
      },
      {
        id: "q-003-5",
        text: "Please attach chart notes and lab results.",
        type: "file",
        answer: "lab-results-kowalski-2026-01.pdf",
        required: false,
      },
    ],
  },
  {
    id: "qs-004",
    paId: "pa-008",
    paReferenceNumber: "EPA-2026-00145",
    memberName: "William Johnson",
    medicationName: "Entresto (sacubitril/valsartan) 97/103mg",
    receivedDate: "2026-02-12",
    dueDate: "2026-02-19",
    status: "Completed",
    questions: [
      {
        id: "q-004-1",
        text: "What is the patient\u2019s current NYHA functional classification?",
        type: "select",
        options: ["Class I", "Class II", "Class III", "Class IV"],
        answer: "Class II",
        required: true,
      },
      {
        id: "q-004-2",
        text: "Has the patient been on a stable dose of an ACE inhibitor or ARB for at least 36 hours prior to initiating Entresto?",
        type: "radio",
        options: ["Yes", "No"],
        answer: "Yes",
        required: true,
      },
      {
        id: "q-004-3",
        text: "Please provide the patient\u2019s most recent left ventricular ejection fraction (LVEF) and date of echocardiogram.",
        type: "text",
        answer: "LVEF 32% on echocardiogram dated 2026-01-28. Patient has documented chronic systolic heart failure with reduced ejection fraction (HFrEF).",
        required: true,
      },
      {
        id: "q-004-4",
        text: "Is the patient currently taking an ACE inhibitor? (Entresto must not be co-administered with an ACE inhibitor.)",
        type: "radio",
        options: ["Yes", "No"],
        answer: "No",
        required: true,
      },
      {
        id: "q-004-5",
        text: "Please attach relevant cardiology notes and echocardiogram report.",
        type: "file",
        answer: "echo-report-johnson-2026-01.pdf",
        required: false,
      },
    ],
  },
  {
    id: "qs-002",
    paId: "pa-007",
    paReferenceNumber: "EPA-2026-00163",
    memberName: "Angela Davis",
    medicationName: "Keytruda (pembrolizumab) 200mg",
    receivedDate: "2026-02-17",
    dueDate: "2026-02-24",
    status: "Pending",
    questions: [
      {
        id: "q-002-1",
        text: "What is the patient's PD-L1 tumor proportion score (TPS)?",
        type: "text",
        required: true,
      },
      {
        id: "q-002-2",
        text: "Has genomic testing (e.g., EGFR, ALK, ROS1) been performed?",
        type: "radio",
        options: ["Yes", "No", "Pending results"],
        required: true,
      },
      {
        id: "q-002-3",
        text: "What is the current cancer staging (TNM)?",
        type: "text",
        required: true,
      },
      {
        id: "q-002-4",
        text: "What prior lines of therapy has the patient received?",
        type: "select",
        options: [
          "Treatment-naive (first line)",
          "One prior line of chemotherapy",
          "Two or more prior lines",
          "Prior immunotherapy",
        ],
        required: true,
      },
      {
        id: "q-002-5",
        text: "Please upload pathology report and any genomic testing results.",
        type: "file",
        required: false,
      },
    ],
  },
];

export function getStatusColor(status: PAStatus): string {
  const colors: Record<PAStatus, string> = {
    Created: "bg-brand-50 text-brand border-brand-light",
    Pending: "bg-steel-50 text-steel border-steel-light",
    "More Information Needed": "bg-orange-50 text-orange-700 border-orange-300",
    Approved: "bg-teal-50 text-teal-dark border-teal-light",
    Denied: "bg-red-50 text-red-700 border-red-300",
    Rejected: "bg-red-100 text-red-800 border-red-300",
  };
  return colors[status];
}
