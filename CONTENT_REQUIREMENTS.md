# Nexluit Services — Verified Content Requirements

This checklist tracks real-world assets and business disclosures intentionally **not fabricated** during the website transformation. Add these once verified by the business owner.

## 1. Software Product Assets (High Priority)
- [ ] **MLM Management Software (`/software/mlm-software`)**
  - Upload real screenshots (Admin Dashboard, Genealogy Tree, Member E-Wallet, Payout Report) via Admin or `screenshots[]` in `SoftwareProduct`.
  - Add live demo URL (`demoUrl`) if a public sandbox exists.
  - Confirm whether Pro-tier white-label Android app is an active deliverable.
- [ ] **Solar Vendor Management Software (`/software/solar-vendor-management-software`)**
  - Upload real screenshots (Lead Pipeline, PDF Quotation Preview, Field Site Survey View, Subsidy Tracker).
  - Add live demo URL (`demoUrl`).
- [ ] **Multivendor E-commerce Platform (`/software/multivendor-ecommerce-platform`)**
  - Upload real screenshots (Buyer Storefront, Seller Panel, Commission/Payout Settlement View).
  - Add live demo URL (`demoUrl`).
- [ ] **E-learning Management Software (`/software/e-learning-software`)**
  - Upload real screenshots (Course Player, Mock Test Interface, Student Dashboard, Admin Analytics).
  - Add live demo URL (`demoUrl`).

## 2. Portfolio & Case Studies (`/portfolio`)
- [ ] Provide **2–4 real completed software or compliance transformation projects** with:
  - Client industry (and client name only if permitted)
  - Problem statement, architecture/solution delivered, and verified outcomes (no estimated metrics)
  - Genuine project screenshots

## 3. Company Credibility & Contact Details (`/about`, `/contact`, Legal)
- [ ] **Founder & Team Information:** Founding year, founder/leadership names and roles, verified team photos/bios.
- [ ] **Custom-Domain Email:** Replace `info.nexluit.services@gmail.com` in Admin Settings and `client/src/utils/siteContent.js` (`BRAND.contact.email`) with a branded domain email (e.g., `contact@nexluit.com`).
- [ ] **Social Media Links:** Official LinkedIn, GitHub/X, YouTube, Instagram URLs (currently blank).
- [ ] **Office Hours:** Verified working hours for `Admin > Settings`.
- [ ] **Legal Review:** Lawyer review of `Privacy Policy`, `Terms of Use`, `Refund Policy`, `Disclaimer`, `Software Service Agreement / SLA`, and `DPDP Data Handling` disclosures in `client/src/pages/Legal.jsx`.
- [ ] **Client Testimonials:** Only add genuine client reviews with `consentGiven: true` via Admin > Testimonials.
