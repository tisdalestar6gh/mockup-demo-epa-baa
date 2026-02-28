"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


export default function BaaPage() {
  const router = useRouter();
  const [referenceCode, setReferenceCode] = useState("");
  const [npi, setNpi] = useState("");
  const [signerName, setSignerName] = useState("");
  const [signerTitle, setSignerTitle] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const code = sessionStorage.getItem("epa-reference-code");
    const storedNpi = sessionStorage.getItem("epa-npi");

    if (!code) {
      router.push("/");
      return;
    }

    setReferenceCode(code);
    setNpi(storedNpi || "1234567890");
  }, [router]);

  const handleSign = () => {
    setIsLoading(true);

    sessionStorage.setItem("epa-baa-signed", "true");
    sessionStorage.setItem("epa-baa-signer-name", signerName.trim() || "Demo Signer");

    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  };

  const coveredEntitySignature = signerName.trim() || "Covered Entity Signature";

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-brand-50 via-white to-steel-50 px-4 py-8">
      <Card className="w-full max-w-3xl border-0 shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">Business Associate Agreement (BAA)</CardTitle>
          <CardDescription>
            This agreement is required to be signed in order to complete your electronic prior authorization.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="rounded-md border border-brand-100 bg-brand-50/60 p-3 text-xs text-charcoal">
            <span className="font-semibold">Reference:</span>{" "}
            <span className="font-mono">{referenceCode}</span> &middot;{" "}
            <span className="font-semibold">NPI:</span>{" "}
            <span className="font-mono">{npi}</span>
          </div>

          <div className="max-h-72 space-y-4 overflow-y-auto rounded-md border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-charcoal-light">
            <div>
              <p className="font-semibold text-charcoal">BUSINESS ASSOCIATE AGREEMENT</p>
              <p className="font-semibold text-charcoal">PARx Solutions, Inc.</p>
              <p className="mt-1 text-xs">
                Please complete and SEND ALL PAGES of a signed copy to (866) 725-7063.
              </p>
            </div>

            <p>
              This Business Associate Agreement ("Agreement") is between PARx Solutions, Inc.
              (the "Business Associate" or "BA", as defined in the federal medical privacy
              regulations, 45 C.F.R. Parts 160 and 164 ("Privacy Rule"), as amended by the
              HITECH Act, and as they may be further amended in the future) and
              _______________________ (the "Covered Entity" or "CE", as defined in the
              Privacy Rule). This Agreement is effective upon signature by both Parties. BA
              shall ensure all agents and subcontractors, to whom it provides Protected Health
              Information ("PHI", as defined in the Privacy Rule) received from CE, agree to
              the same restrictions and conditions as agreed by BA herein.
            </p>

            <div>
              <p className="font-semibold text-charcoal">1. SERVICES</p>
              <p>
                BA will provide prior authorization, insurance verification, patient medical
                necessity requests, and/or patient referral requests ("Services") to CE. In the
                course of providing the Services, it will be necessary for CE to disclose PHI to
                BA and for BA to use such PHI on CE&apos;s behalf. BA will provide Services at no
                charge to CE. CE warrants that, to the best of its knowledge, all PHI and other
                information provided to BA will be accurate and not misleading. PARx may disclose
                CE&apos;s identity and information regarding the extent of CE&apos;s pre authorization
                activity, but not any PHI, to the manufacturer or distributor of the drug
                product(s) for which BA is providing Services. BA&apos;s Services are not intended to
                affect any of CE&apos;s prescribing decisions.
              </p>
            </div>

            <div>
              <p className="font-semibold text-charcoal">2. OBLIGATIONS AND ACTIVITIES OF BA</p>
              <p>
                (a) BA agrees to, consistent with the requirements of the Privacy Rule:
                (i) use only the minimum PHI necessary to perform the Services and not use or
                disclose PHI unless permitted or required by this Agreement or required by law;
                (ii) implement and maintain safeguards to ensure that PHI is used or disclosed
                only as authorized; (iii) report to CE, within 20 days, any use or disclosure of
                PHI not permitted by this Agreement, including any Breach of Unsecured PHI (as
                those terms are defined in the Privacy Rule) of which BA becomes aware following
                discovery, and take reasonable steps to cure such Breach; (iv) upon reasonable
                written notice, make available the information required for CE to provide an
                accounting of disclosures or to amend PHI; (v) amend PHI as directed by CE; and
                (vi) make available all required records for inspection by governmental
                authorities or access of individuals to their PHI.
              </p>
              <p className="mt-2">
                (b) The Parties agree that: (i) in general, BA&apos;s destruction of PHI (including,
                but not limited to, PHI contained in BA&apos;s and its agents&apos; and subcontractors&apos;
                computer systems) received from CE is not feasible; (ii) BA and its agents and
                subcontractors shall not be obligated to destroy such PHI; (iii) notwithstanding
                termination of this Agreement, BA hereby agrees to extend the protections of this
                Agreement to such PHI for so long as BA or its agents and subcontractors maintain
                such PHI; and (iv) the provisions of this sentence shall survive termination of
                this Agreement. The prior sentence notwithstanding, upon written request by CE to
                BA after termination of this Agreement, BA will use its best efforts to destroy
                all PHI of CE if feasible.
              </p>
            </div>

            <div>
              <p className="font-semibold text-charcoal">3. PERMITTED USES AND DISCLOSURES</p>
              <p>
                Unless specified herein or permitted by law, BA shall only:
                (a) use PHI provided by CE to perform Services under this Agreement;
                (b) aggregate CE&apos;s PHI with the PHI of other covered entities with which BA also
                acts in the capacity of a Business Associate only for purposes of providing CE
                with data analyses relating to the efficacy of BA&apos;s Services; in no circumstance
                may BA disclose CE&apos;s PHI to another covered entity unless such disclosure is
                explicitly authorized by CE; and
                (c) de-identify (as such term is used in the Privacy Rule) PHI as necessary for
                purposes of performing or providing Services, obligations, activities, permitted
                uses and disclosures hereunder, or as otherwise agreed to by the Parties, and
                data analyses evaluating the efficacy of BA&apos;s Services.
              </p>
            </div>

            <div>
              <p className="font-semibold text-charcoal">4. OBLIGATIONS OF CE</p>
              <p>
                CE hereby agrees:
                (a) to advise BA, in writing, of any arrangements of CE under the Privacy Rule
                that may impact the use and/or disclosure of PHI by BA under this Agreement;
                (b) to advise BA, in writing, of any revocation of any consent or authorization
                of any individual, and of any other change in any arrangement, affecting the use
                and/or disclosure of PHI to which CE has agreed, including, but not limited to,
                restrictions on the use and/or disclosure of PHI;
                (c) not to request BA to use or disclose PHI in any manner that would not be
                permissible under the Privacy Rule if done by CE; and
                (d) that BA may make any additional use and/or disclosure of PHI as permitted by
                the prior written approval of CE.
              </p>
            </div>

            <div>
              <p className="font-semibold text-charcoal">5. TERM AND TERMINATION</p>
              <p>
                This Agreement shall continue until:
                (a) either Party provides 30 days written notice to the other Party of its intent
                to terminate the Agreement; or
                (b) either Party determines that the other Party has breached a material term of
                this Agreement, in which case, at the sole discretion of the Party, it may
                terminate this Agreement immediately upon written notice to the other Party.
              </p>
            </div>

            <div>
              <p className="font-semibold text-charcoal">
                6. PERMISSION FOR BUSINESS ASSOCIATE TO SEND FAXES
              </p>
              <p>
                To comply with Federal Communication Commission regulations, BA is required to
                obtain CE&apos;s written permission to send facsimile communications to you concerning
                its products and services. CE agrees to receive facsimile documents from BA and
                this consent is valid until rescinded in writing.
              </p>
            </div>

            <div>
              <p className="font-semibold text-charcoal">7. GENERAL PROVISIONS</p>
              <p>
                (a) This Agreement shall be construed according to the laws of the Commonwealth
                of Massachusetts.
                (b) This Agreement may be executed in separate counterparts, including facsimile
                copies.
                (c) The individual signing this Agreement on behalf of CE states that he or she
                has the authority to do so.
                (d) CE hereby authorizes BA to use the signature below, and those separately
                provided by CE, for providing Services.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-gray-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-steel">Business Associate</p>
              <p className="mt-2 text-sm font-semibold text-charcoal">PARx Solutions, Inc.</p>
              <div className="mt-4 space-y-2 text-sm">
                <div>
                  <p className="text-xs text-steel">Signature</p>
                  <div className="mt-1 rounded border border-dashed border-gray-300 bg-gray-50 px-3 py-2">
                    <p className="font-serif text-xl italic text-charcoal">John Doster</p>
                  </div>
                  <p className="mt-1 text-xs text-steel">Printed Name: John Doster</p>
                </div>
                <div>
                  <p className="text-xs text-steel">Title</p>
                  <p className="font-medium text-charcoal">Sr. VP of Operations</p>
                </div>
              </div>
            </div>

            <div className="rounded-md border border-gray-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-steel">Covered Entity</p>
              <div className="mt-3 space-y-2">
                <Label htmlFor="signer-name">Signature (Type Full Name)</Label>
                <Input
                  id="signer-name"
                  onChange={(e) => setSignerName(e.target.value)}
                  placeholder="Enter full name"
                  type="text"
                  value={signerName}
                />
                <div className="rounded border border-dashed border-gray-300 bg-gray-50 px-3 py-2">
                  <p
                    className={`font-serif text-xl italic ${
                      signerName.trim() ? "text-charcoal" : "text-steel"
                    }`}
                  >
                    {coveredEntitySignature}
                  </p>
                </div>
                <p className="text-xs text-steel">
                  Signature preview is generated from the typed name.
                </p>
              </div>
              <div className="mt-3 space-y-2">
                <Label htmlFor="signer-title">Title</Label>
                <Input
                  id="signer-title"
                  onChange={(e) => setSignerTitle(e.target.value)}
                  placeholder="Medical Director"
                  type="text"
                  value={signerTitle}
                />
              </div>
            </div>
          </div>

          <label className="flex items-start gap-2 rounded-md border border-gray-200 bg-white p-3 text-sm" htmlFor="baa-agree">
            <input
              checked={agreed}
              className="mt-1 h-4 w-4"
              id="baa-agree"
              onChange={(e) => setAgreed(e.target.checked)}
              type="checkbox"
            />
            <span>
              I am signing as the Covered Entity and I am authorized to agree to all BAA terms.
            </span>
          </label>

          <div className="flex gap-3">
            <Button onClick={() => router.push("/")} type="button" variant="outline">
              Back
            </Button>
            <Button
              className="bg-brand hover:bg-brand-dark"
              disabled={!agreed || !signerName.trim() || !signerTitle.trim() || isLoading}
              onClick={handleSign}
              type="button"
            >
              {isLoading ? "Signing..." : "Sign BAA and Continue"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

