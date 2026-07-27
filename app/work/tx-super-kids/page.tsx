import CaseStudyPage, { type CaseStudy } from "../case-study";

const txSuperKids: CaseStudy = {
  id: "002",
  title: "TX SUPER KIDS",
  deck: "A production teacher-onboarding and compliance platform for childcare companies, built solo for a real client.",
  year: "2025",
  role: "FULL-STACK ENGINEER",
  status: "IN PRODUCTION",
  stack: "NEXT.JS, SUPABASE, DROPBOX, ADOBE SIGN",
  heroImage: "/assets/work/tx-super-kids-teacher.png",
  gallery: [
    {
      src: "/assets/work/tx-super-kids-company.png",
      alt: "TX Super Kids company management interface",
    },
    {
      src: "/assets/work/tx-super-kids-forms.png",
      alt: "TX Super Kids dynamic teacher application form",
    },
  ],
  sections: [
    {
      id: "001",
      label: "THE PROBLEM",
      title: "REPLACE SPREADSHEETS AND EMAIL ATTACHMENTS WITH ONE TRUSTED FLOW.",
      body: "Childcare companies manage background checks, training certificates, health records, and other teacher paperwork. The platform lets a director invite a teacher with one link, collect the required information, and track every review from submission to approval.",
      points: [
        "Teacher invitations with automated email delivery",
        "Dynamic forms and document collection",
        "Per-form approval and rejection",
        "Resubmission without losing the review trail",
      ],
    },
    {
      id: "002",
      label: "THE HARD PART",
      title: "APPROVAL IS A STATE MODEL, NOT A SINGLE BUTTON.",
      body: "A teacher can submit only part of the required paperwork while every submitted form is approved. The system must still keep that teacher under review. Approval happens only when every assigned form is both submitted and approved.",
      points: [
        "Assigned, submitted, and approved tracked separately",
        "Missing required forms block final approval",
        "Rejected forms return to the teacher for correction",
        "Director status always reflects the complete record",
      ],
    },
    {
      id: "003",
      label: "MULTI-TENANCY",
      title: "EVERY COMPANY OWNS ITS OWN DATA.",
      body: "Multiple childcare companies use the platform, but no record crosses tenant boundaries. Each company connects its own Dropbox account, and the system creates and maintains its Pending, Approved, and Rejected document structure automatically.",
      points: [
        "Strict organization-scoped access",
        "Per-company Dropbox connection",
        "Automatic folder movement when status changes",
        "Sensitive files never land on an application server I control",
      ],
    },
    {
      id: "004",
      label: "AUTOMATION",
      title: "CUSTOM FORMS AND EXPIRING DOCUMENTS, HANDLED WITHOUT MANUAL CHASING.",
      body: "Directors build their own forms with text fields, dropdowns, dates, and file inputs. They can mark a requirement as expiring, and the platform sends reminders two weeks before, one week before, and on the expiry date.",
      points: [
        "Company-specific form builder",
        "Adobe Sign form assignment",
        "Scheduled expiry reminders",
        "Direct resubmission links for teachers",
      ],
    },
    {
      id: "005",
      label: "PRODUCTION",
      title: "LOCKED DOWN BEFORE REAL TEACHERS USED IT.",
      body: "Before launch I completed a focused security pass: session checks on every protected route, strict tenant isolation, database row-level security as a second boundary, and no private credentials exposed to the browser.",
      points: [
        "Role-based access for super admin, company admin, and teacher",
        "Server-side authorization on protected routes",
        "Database-level row security",
        "Production use by a real childcare client",
      ],
    },
  ],
  next: {
    title: "OUTPOST",
    href: "/work/outpost",
  },
};

export default function TxSuperKidsPage() {
  return <CaseStudyPage project={txSuperKids} />;
}
