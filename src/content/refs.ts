import type { Ref } from '../types'
import { ACT_REFS } from './act'

const usc = (title: number, section: string) => `https://www.govinfo.gov/link/uscode/${title}/${section}?type=usc&year=mostrecent&link-type=html`
const plaw = (law: string) => `https://www.govinfo.gov/content/pkg/PLAW-${law}/html/PLAW-${law}.htm`

const RULE57A = ACT_REFS['15 U.S.C. 57a(a)(1)(B)']
const FTC_LIMITS = ACT_REFS['15 U.S.C. 44, 45(a)(2), 46']
const EMERGENCY: Ref = { t: '2 U.S.C. 901(b)(2)(A)(i)', b: 'The budget law’s emergency adjustment. It covers money that {the Congress designates as emergency requirements in statute on an account by account basis and the President subsequently so designates}.', url: usc(2, '901') }
const SEQUESTER: Ref = { t: '2 U.S.C. 902', b: 'Automatic cuts, called sequestration, that enforce pay-as-you-go. The section’s heading is {Enforcing pay-as-you-go}.', url: usc(2, '902') }

// Where references in real text lead when the target isn't on the page. A key of "passage/text"
// covers one passage only.
const REFS: Record<string, Ref> = {
  ...ACT_REFS,
  'section 18(a)(1)(B) of the Federal Trade Commission Act (15 U.S.C. 57a(a)(1)(B))': RULE57A,
  'sections 4, 5(a)(2), or 6 of the Federal Trade Commission Act (15 U.S.C. 44, 45(a)(2), 46)': FTC_LIMITS,
  'tid-enforce/subsection (a)': { t: 'Section 3(a)', b: 'The platform duties: build a way to report images, post a notice about it, and remove a reported image within 48 hours. This excerpt starts at subsection (b).', url: '#m2/act-92' },
  'tid-amend2/subsection (a)': { t: 'Section 2(a)', b: 'The subsection that adds the new crime as 223(h) and moves the old (h) to (i). This excerpt starts at subsection (b).', url: '#m2/act-5' },
  'section 9202(a)(1) of the William M. (Mac) Thornberry National Defense Authorization Act for Fiscal Year 2021 (15 U.S.C. 4652(a)(1))': { t: 'Section 9202(a)(1) of the FY2021 NDAA', b: 'It creates {a trust fund to be known as the “Public Wireless Supply Chain Innovation Fund”}. The Code now carries section 9202 at 47 U.S.C. 906, not at the 15 U.S.C. cite printed here.', url: usc(47, '906') },
  'wireless-fund/subsection (c)': { t: 'Section 106(c), left out here', b: 'Allocation authority. {The President shall submit to Congress detailed account, program, and project allocations} of this money each year.', url: plaw('117publ167') },
  'section 251(b)(2)(A)(i) of the Balanced Budget and Emergency Deficit Control Act of 1985': EMERGENCY,
  'section 3302 of title 31, United States Code': { t: '31 U.S.C. 3302', b: 'The default for money an agency collects: {deposit the money in the Treasury as soon as practicable without deduction for any charge or claim}. The proviso sets that aside for these fees.', url: usc(31, '3302') },
  'nist-strs/section 4': { t: 'Section 4 of the whole Act', b: 'It gives the explanatory statement {the same effect with respect to the allocation of funds} as a conference report’s joint statement. It sits before division A, not in this division.', url: plaw('118publ42') },
  'section 601 of the Rural Electrification Act of 1936 (7 U.S.C. 950bb)': { t: '7 U.S.C. 950bb', b: '{Access to broadband telecommunications services in rural areas}. This section authorizes the loan program whose old balances are being cancelled.', url: usc(7, '950bb') },
  'section 2.101 of the Federal Acquisition Regulation': { t: '48 CFR 2.101', b: 'The procurement rules’ general definitions. Affiliates are businesses where {either one controls or can control the other} or a third party controls both.', url: 'https://www.ecfr.gov/current/title-48/section-2.101' },
  'coi-cert/subsection (b)': { t: 'Section 812(b), left out here', b: 'It lists what the plan must contain, starting with {an identification, where such identification is not otherwise prohibited by law or regulation, of any covered contracts} with a covered foreign entity.', url: plaw('118publ31') },
  'section 1105(a) of title 31, United States Code': { t: '31 U.S.C. 1105(a)', b: 'The law that makes the President send a budget {not later than the first Monday in February of each year}.', url: usc(31, '1105') },
  '50 U.S.C. 3334m': { t: '50 U.S.C. 3334m', b: '{Additional responsibilities of Director of National Intelligence for artificial intelligence policies, standards, and guidance for the intelligence community}. This is the section being amended.', url: usc(50, '3334m') },
  'dni-ai-policies/subsection (a)(1)': { t: '50 U.S.C. 3334m(a)(1)', b: 'Subsection (a) of the law being amended, not of this bill. It tells the DNI to {establish, and periodically conduct reviews of, policies, standards, and procedures} on AI.', url: usc(50, '3334m') },
  'section 101(a)(16) of title 10, United States Code': { t: '10 U.S.C. 101(a)(16)', b: 'Four committees: {the Committee on Armed Services and the Committee on Appropriations of the Senate}, and the same two in the House.', url: usc(10, '101') },
  'sections 3201 and 4024 of title 10, United States Code': { t: '10 U.S.C. 3201 and 4024', b: 'Section 3201 requires full and open competition for contracts. Section 4024 says money named in legislation should be {awarded through merit-based selection procedures}.', url: usc(10, '4024') },
  'section 1001 of this Act': { t: 'Section 1001', b: 'General transfer authority. The amount the Secretary may move under it {may not exceed $6,000,000,000}.', url: plaw('118publ31') },
  'Public Law 116–283; 10 U.S.C. 4001 note': { t: 'Section 808 of the FY2021 NDAA', b: '{Acquisition authority of the Director of the Joint Artificial Intelligence Center}. This is the section being amended.', url: plaw('116publ283') },
  'cdao-acting/subsection (a)': { t: 'Section 808(a) of the FY2021 NDAA', b: 'Subsection (a) of the law being amended. The Secretary must delegate {the acquisition authority to exercise the functions of a head of an agency}.', url: plaw('116publ283') },
  'Public Law 115–232': { t: 'Section 890 of the FY2019 NDAA', b: '{Pilot program to accelerate contracting and pricing processes}. This is the section being amended.', url: plaw('115publ232') },
  'pilot-ext/subsection (a)': { t: 'Section 890(a) of the FY2019 NDAA', b: 'Subsection (a) of the law being amended. It covers {contracts in excess of $50,000,000}.', url: plaw('115publ232') },
  'section 1737 of title 10, United States Code': { t: '10 U.S.C. 1737', b: 'Definitions for the acquisition workforce. A senior contracting official is {a director of contracting, or a principal deputy to a director of contracting}, in listed offices.', url: usc(10, '1737') },
  '22 U.S.C. 2651a': { t: '22 U.S.C. 2651a', b: '{Organization of Department of State}. The new office joins the ones already listed in this section.', url: usc(22, '2651a') },
  'section 238(g) of the National Defense Authorization Act for Fiscal Year 2019 (Public Law 115–232; 10 U.S.C. 4001 note)': { t: 'Section 238(g) of the FY2019 NDAA', b: 'Five kinds of AI, starting with {any artificial system that performs tasks under varying and unpredictable circumstances without significant human oversight}.', url: plaw('115publ232') },
  '18 U.S.C. 1913': { t: '18 U.S.C. 1913', b: '{Lobbying with appropriated moneys}. The ban does not stop employees from {communicating to any such Member or official, at his request}, through proper channels.', url: usc(18, '1913') },
  'sections 5901 and 5902 of title 5, United States Code': { t: '5 U.S.C. 5901 and 5902', b: 'Uniform allowances for Federal employees. The account may pay them within those limits.', url: usc(5, '5901') },
  'clause 1 of rule X': { t: 'House Rule X, clause 1', b: 'The list of standing committees and their subjects. It says matters {shall be referred to those committees, in accordance with clause 2 of rule XII}, which is this rule.', url: 'https://clerk.house.gov/legislative/house-rules.pdf' },
  'section 641(g) of this title': { t: '2 U.S.C. 641(g)', b: '{Limitation on changes to Social Security Act}. Reconciliation can’t change the old-age, survivors, and disability insurance program.', url: usc(2, '641') },
  'section 252 of the Balanced Budget and Emergency Deficit Control Act of 1985': SEQUESTER,
  'section 641 of this title': { t: '2 U.S.C. 641', b: '{Reconciliation}. A budget resolution can direct committees to change spending, revenue, or the debt limit.', url: usc(2, '641') },
  'section 405 of this title': { t: '5 U.S.C. 405', b: 'The Inspector General Act’s section on {Reports}, including the semiannual ones.', url: usc(5, '405') },
  'section 551': { t: '5 U.S.C. 551(4)', b: 'The Administrative Procedure Act’s definition: {the whole or a part of an agency statement of general or particular applicability and future effect designed to implement, interpret, or prescribe law or policy}.', url: usc(5, '551') },
  'cra-801d/section 802': { t: '5 U.S.C. 802', b: '{Congressional disapproval procedure}. The fast track for a joint resolution, including the Senate’s limits on debate.', url: usc(5, '802') },
}

export function refsFor(id: string, blocks: string[]): Record<string, Ref> | undefined {
  const found = blocks.flatMap((block) => [...block.matchAll(/\[r:([^\]]+)\]/g)]).flatMap(([, text]) => {
    const ref = REFS[`${id}/${text}`] ?? REFS[text]
    return ref ? [[text, ref] as const] : []
  })
  return found.length ? Object.fromEntries(found) : undefined
}
