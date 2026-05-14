# Base44 Build Prompt — Dr JP Calitz Inc Website

> **How to use this prompt:**
> Copy the section titled **MASTER PROMPT** in full and paste it into Base44 to begin the build.
> Once the base site is generated, use the **Follow-Up Prompts** below (one at a time) to refine each section.
> Upload your logo and images when Base44 asks, or reference the upload instructions at the bottom.

---

## MASTER PROMPT

Build a professional medical specialist website for **Dr JP Calitz Inc**, a specialist orthopaedic surgeon based in Pretoria, South Africa. The website must be clean, trustworthy, and modern — designed to convert visitors into patients.

---

### BRAND & DESIGN DIRECTION

- **Tone:** Professional, warm, and reassuring. This is a specialist medical practice — not a corporate firm. The design should inspire trust and calm confidence.

- **Colour palette — extracted directly from the practice logo:**
  - **Primary text / headings:** Warm taupe-bronze `#9C8B7A` — use for H1 and H2 headings
  - **Accent 1 – Teal:** `#4A9FA8` — use for CTA buttons, active nav links, icon accents, and hover states
  - **Accent 2 – Warm gold:** `#C4A882` — use for credential highlights, decorative rule lines, and subtle card borders
  - **Accent 3 – Muted rose:** `#B07A8A` — use sparingly for secondary badges, affiliation tags, or subtle decorative touches
  - **Background:** Warm off-white `#FAF9F7` — use as the default page background
  - **Section backgrounds (alternate):** Very light warm grey `#F2EFEb` — use for alternating sections
  - **Divider lines / decorative rules:** Light warm grey `#D4D0CC` — matching the horizontal rules in the logo
  - **Body text:** Dark charcoal `#3A3530` — warm-toned dark grey for all body copy
  - **Footer background:** Deep warm charcoal `#2C2825`
  - **CTA button:** Teal `#4A9FA8` background, white text; hover state: slightly darker teal `#3A8A93`
  - **DO NOT use** cool navy, purple gradients, or stark white backgrounds — the brand is warm and refined, not clinical-cold

- **Typography — matched to the logo aesthetic:**
  - **Headings (H1, H2):** Use **Cormorant Garamond** (Google Font) — elegant, high-contrast serif matching the logo's letterforms. Set H1 at a generous size with normal or light weight to replicate the logo's refined spacing.
  - **Subheadings / labels:** Use **Raleway** or **Josefin Sans** with wide letter-spacing (`letter-spacing: 0.15em`) in small caps or uppercase — matching the "GENERAL ORTHOPEDIC SURGEON" subtitle style in the logo.
  - **Body copy:** Use **Lato** or **Source Sans Pro** — clean, readable, neutral.
  - **Do not use** Inter, Roboto, Arial, or any geometric sans-serif as the heading font.

- **Decorative style — drawn from the logo:**
  - Use thin horizontal rule lines (`#D4D0CC`) above and below key headings, especially section titles, mirroring the logo's framing lines.
  - Section headings should feel like they echo the logo — centred, with generous spacing, in Cormorant Garamond, with a thin rule above and below.
  - Cards and panels should use a very subtle warm shadow and a `#C4A882` (gold) left border or top border accent rather than bold colour blocks.
  - Avoid harsh drop shadows — prefer soft, warm-toned shadows (`box-shadow: 0 4px 20px rgba(156, 139, 122, 0.12)`).

- **Logo placement:**
  - The uploaded logo (`Final_Logo.png`) has a transparent/white background. Place it in the top-left of the header on all pages.
  - In the header, display the logo at approximately 160–180px wide. Do not crop or alter it.
  - In the footer, display a slightly smaller version (approximately 120px wide), optionally with reduced opacity (0.85) to suit the dark footer background. If the logo does not show well on dark backgrounds, display just the text "Dr JP Calitz Inc" in Cormorant Garamond in the footer instead.

- **Images:** I will upload a professional headshot of Dr Calitz and practice/clinic photos. Use them as directed per page below.
- **Imagery placeholders:** Where I have not yet uploaded images, use a warm taupe-to-teal gradient placeholder (`linear-gradient(135deg, #9C8B7A, #4A9FA8)`) with the label of what goes there (e.g. [HERO IMAGE] or [HEADSHOT]).

---

### SITE STRUCTURE

Build the following pages, accessible from a sticky top navigation bar:

1. Home
2. About
3. Services
4. FAQs
5. Contact

Navigation items: **Home | About | Services | FAQs | Contact**
Add a prominent **"Book an Appointment"** CTA button in the top-right of the nav bar (teal `#4A9FA8` background, white text, rounded corners).
Add a **click-to-call button** (`tel:0128851818`) next to the CTA on desktop.

---

### GLOBAL ELEMENTS

**Header (sticky, all pages):**
- Logo (top-left) — I will upload this
- Navigation links: Home | About | Services | FAQs | Contact
- CTA button: "Book an Appointment" → links to Contact page
- Click-to-call: 012 885 1818
- On mobile: hamburger menu

**Footer (all pages):**
- Practice name: Dr JP Calitz Inc
- Address: Suite 1, Ground Floor, Consultation Block G, Netcare Montana Hospital, c/o Rooibos & Dr Swanepoel Road, Montana Park, Pretoria, 0159
- Phone: 012 885 1818 / 068 919 5478
- Email: drjpcalitz.ortho@gmail.com
- Hours: Mon–Thu 08:00–16:30 | Fri 08:00–13:00
- Quick links: Home | About | Services | FAQs | Contact
- Legal links: Disclaimer | Privacy Policy | POPIA Compliance
- Google Maps embed for Netcare Montana Hospital
- Copyright: © 2026 Dr JP Calitz Inc. All rights reserved.
- WhatsApp note: "WhatsApp available during office hours"

---

### PAGE 1 — HOME

**Meta title:** Orthopaedic Surgeon in Pretoria | Dr JP Calitz – Montana
**Meta description:** Specialist orthopaedic care in Pretoria for fractures, joint replacement, sports injuries & minimally invasive hip surgery. Book your consultation today.

**Section 1 — Hero**
- Full-width hero image (I will upload) with a warm dark overlay (deep charcoal `#2C2825` at 55% opacity, NOT a blue/navy overlay — keep the warmth)
- H1: `Specialist Orthopaedic Surgeon in Pretoria`
- Subheading: `Expert care for fractures, joint replacement, sports injuries, and minimally invasive hip surgery — at Netcare Montana Hospital.`
- Two CTA buttons: `Book an Appointment` (primary, teal `#4A9FA8`) | `View Our Services` (secondary, outlined white)

**Section 2 — Trust Strip**
- Horizontal bar with 4 credential/trust icons:
  - FC Ortho (SA) 2024
  - Netcare Montana Hospital
  - SAOA Member
  - Direct Anterior Hip Approach (DAA)

**Section 3 — Featured Services Grid**
- Heading: `Areas of Expertise`
- 3-column card grid (2 columns on mobile), each card has an icon, title, short description, and "Learn More" link to the Services page:
  1. **Trauma & Fracture Management** — Surgical and non-surgical care for adult and paediatric fractures, dislocations, and soft tissue injuries.
  2. **Joint Replacement Surgery** — Primary hip, knee, and shoulder replacement using modern implants and techniques to restore mobility and function.
  3. **Minimally Invasive Hip Surgery** — Specialised hip replacement via the direct anterior approach (DAA) and bikini incision for faster recovery with less disruption.
  4. **Sports Injuries** — Diagnosis and treatment of ligament, tendon, and cartilage injuries with a goal of safe return to sport.
  5. **Arthroscopic Surgery** — Minimally invasive knee and shoulder arthroscopy refined through advanced international training.
  6. **Degenerative & Arthritic Conditions** — Structured, evidence-based management from conservative care through to surgical intervention.

**Section 4 — About Teaser**
- Two-column layout: headshot placeholder (left) | text (right)
- Heading: `Meet Dr JP Calitz`
- Text: `Dr Jean-Pierre (JP) Calitz is a fellowship-trained Orthopaedic Surgeon based in Pretoria, practising at Netcare Montana Hospital. He holds the FC Ortho SA from the College of Orthopaedic Surgeons of South Africa (2024) and specialises in trauma, joint replacement, sports injuries, and minimally invasive hip surgery. His approach is grounded in clear communication, evidence-based treatment, and genuinely patient-centred care.`
- CTA: `Meet Dr Calitz →` → About page

**Section 5 — Affiliations Strip**
- Heading: `Professional Memberships & Affiliations`
- Row of text-based badges/logos (I may upload logo images later):
  - CMSA | SAOA | SAAS | HPCSA | Netcare Montana Hospital

**Section 6 — Contact Teaser**
- Warm charcoal background (`#2C2825`) section with off-white text
- Heading: `Ready to Book a Consultation?`
- Address, phone, email, hours
- CTA: `Get in Touch →` → Contact page

---

### PAGE 2 — ABOUT

**Meta title:** About Dr JP Calitz | Orthopaedic Surgeon Pretoria
**Meta description:** Learn about Dr Jean-Pierre Calitz — his qualifications, training, clinical interests and patient-centred philosophy at Netcare Montana Hospital, Pretoria.

**Section 1 — Introduction**
- H1: `About Dr JP Calitz — Orthopaedic Surgeon, Pretoria`
- Two-column layout: professional headshot placeholder (left, sticky) | bio text (right)
- Bio text:
  > Dr Jean-Pierre (JP) Calitz is a specialist Orthopaedic Surgeon based in Pretoria, practising full-time at Netcare Montana Hospital and Cure Day Montana. He obtained his MBChB from the University of Pretoria in 2012 and was awarded his Fellowship in Orthopaedic Surgery from the College of Orthopaedic Surgeons of South Africa (FC Ortho SA, CMSA) in 2024.
  >
  > Dr Calitz completed his specialist registrar training at Steve Biko Academic Hospital, University of Pretoria, gaining extensive experience in adult and paediatric trauma, general orthopaedics, arthroplasty, and sports-related injuries.
  >
  > His clinical interests include complex fracture management, joint replacement surgery of the hip, knee and shoulder, sports injuries, and arthroscopic procedures. He has a particular focus on minimally invasive hip replacement surgery, including the direct anterior approach (DAA) and bikini incision technique.
  >
  > Dr Calitz regularly attends advanced international surgical workshops and courses — including arthroscopy training in Europe and Turkey, and minimally invasive hip replacement training in Europe — ensuring his practice remains at the forefront of orthopaedic surgery. He is a regular attendee of the annual South African Orthopaedic Congress.

**Section 2 — Qualifications & Memberships**
- H2: `Qualifications & Professional Memberships`
- Two columns:
  - Left — Qualifications:
    - MBChB — University of Pretoria (2012)
    - FC Ortho SA — College of Orthopaedic Surgeons of South Africa, CMSA (2024)
  - Right — Memberships:
    - College of Orthopaedic Surgeons of South Africa (CMSA)
    - South African Orthopaedic Association (SAOA)
    - South African Arthroplasty Society (SAAS)
    - Health Professions Council of South Africa (HPCSA)

**Section 3 — Areas of Clinical Focus**
- H2: `Areas of Clinical Focus`
- Icon list or card layout:
  - Adult & Paediatric Fracture Management
  - Joint Replacement: Hip, Knee & Shoulder
  - Minimally Invasive Hip Surgery (DAA & Bikini Incision)
  - Sports Injuries & Arthroscopy

**Section 4 — Philosophy**
- H2: `Patient Care Philosophy`
- Styled pull-quote block (teal left border or light background):
  > "My approach to patient care is grounded in clear communication, empathy, and a personalised focus. I prioritise understanding each patient's unique needs and ensure that diagnoses and treatment options are explained in an accessible and transparent way. I aim to empower patients to make well-informed decisions about their own care, while consistently delivering evidence-based, high-quality treatment that supports optimal recovery and functional outcomes."
  > — Dr JP Calitz

**Section 5 — Beyond the Clinic**
- H2: `Beyond the Clinic`
- Text: `Outside of his practice, Dr Calitz leads an active lifestyle — enjoying sport and regular physical training, which gives him meaningful insight into the needs of athletes and physically active patients. He is deeply family-oriented and guided by strong personal values, with a genuine commitment to serving his broader community.`

**Cross-links:**
- `See Our Services →` | `Book a Consultation →`

---

### PAGE 3 — SERVICES

**Meta title:** Orthopaedic Services in Pretoria | Dr JP Calitz
**Meta description:** Comprehensive orthopaedic care in Pretoria: trauma, joint replacement, minimally invasive hip surgery, sports injuries & arthroscopy at Netcare Montana Hospital.

**Section 1 — Intro**
- H1: `Orthopaedic Services in Pretoria | Dr JP Calitz`
- Intro text: `At Dr JP Calitz Inc, we offer a comprehensive range of orthopaedic services underpinned by fellowship-level surgical training, advanced international experience, and a commitment to evidence-based practice. From managing acute injuries to performing complex reconstructive procedures, patients receive specialist care tailored to their condition, lifestyle, and goals.`

**Section 2 — Services List**
Use an **accordion or expandable card layout** for each service. Each card shows the service name and a short teaser; clicking expands to reveal full detail.

---

**1. Adult & Paediatric Trauma**
*Teaser:* Surgical and non-surgical management of acute fractures, dislocations, and soft tissue injuries across all age groups.
*Expanded:* Dr Calitz has extensive experience managing orthopaedic trauma in both adults and children. Paediatric injuries require specialist consideration of growth plates and developing anatomy — areas in which Dr Calitz is trained and experienced. Care is guided by advanced fixation principles and supported by structured rehabilitation planning.
- Complex fracture fixation (upper and lower limb)
- Paediatric fracture management
- Dislocations and soft tissue injuries
- Post-traumatic rehabilitation coordination

---

**2. Joint Replacement Surgery**
*Teaser:* Primary hip, knee, and shoulder replacement using modern implants, personalised to each patient's anatomy and goals.
*Expanded:* Joint replacement surgery aims to relieve pain, restore mobility, and return patients to the activities that matter most to them. Dr Calitz plans each replacement carefully, accounting for the patient's anatomy, activity level, and long-term expectations.
- Total Hip Replacement
- Total & Partial Knee Replacement
- Shoulder Replacement

---

**3. Minimally Invasive Hip Surgery**
*Teaser:* Specialised hip replacement via the direct anterior approach (DAA) and bikini incision — less disruption, faster recovery.
*Expanded:* Dr Calitz has dedicated training in minimally invasive hip replacement surgery. The direct anterior approach (DAA) and bikini incision technique allow access to the hip joint without cutting through major muscle groups — resulting in reduced post-operative pain, lower dislocation risk, and an earlier return to mobility and daily activities.
- Direct Anterior Approach (DAA)
- Bikini incision technique
- Reduced soft tissue disruption
- Faster rehabilitation and earlier weight-bearing

---

**4. Sports Injuries**
*Teaser:* Expert diagnosis and treatment of sports-related orthopaedic conditions — with a focus on safe, complete return to sport.
*Expanded:* Sport and physical activity are central to a healthy lifestyle. When injuries occur, expert diagnosis and timely treatment make all the difference. Dr Calitz manages a broad range of sports orthopaedic conditions — from acute ligament injuries to overuse conditions — with a return-to-sport focus.
- Ligament injuries (ACL, PCL, MCL)
- Rotator cuff tears and shoulder instability
- Meniscal injuries
- Overuse and tendon conditions
- Return-to-sport rehabilitation planning

---

**5. Arthroscopic Surgery**
*Teaser:* Minimally invasive knee and shoulder arthroscopy — refined through advanced training in Europe and Turkey.
*Expanded:* Arthroscopy is a minimally invasive technique used to examine and treat problems within a joint through small incisions. Dr Calitz performs both knee and shoulder arthroscopic procedures. Patients typically benefit from shorter hospital stays, less scarring, and faster recovery compared to open surgery.
- Knee arthroscopy: meniscal repair, ligament reconstruction, cartilage procedures
- Shoulder arthroscopy: rotator cuff repair, labral repair, subacromial decompression

---

**6. Degenerative & Arthritic Conditions**
*Teaser:* Structured, stepwise management of arthritis and joint degeneration — from conservative care to surgical intervention.
*Expanded:* Degenerative joint conditions such as osteoarthritis are among the most common causes of pain and reduced mobility. Dr Calitz provides a structured approach beginning with conservative options and progressing to surgical intervention when clinically indicated.
- Osteoarthritis of the hip, knee, and shoulder
- Joint infiltrations and conservative management
- Surgical intervention when non-surgical options are exhausted

---

**CTA Section:**
- Background: warm charcoal `#2C2825`
- Text: `Ready to take the next step?`
- Button: `Book a Consultation` (teal `#4A9FA8`) → Contact page

---

### PAGE 4 — FAQs

**Meta title:** Orthopaedic FAQs | Dr JP Calitz – Pretoria
**Meta description:** Answers to common questions about consultations, payment, and appointments with Dr JP Calitz at Netcare Montana Hospital, Pretoria.

**Section 1 — Intro**
- H1: `Frequently Asked Questions`
- Intro: `Below you'll find answers to the most common questions before your first consultation with Dr JP Calitz. If your question isn't listed, please contact the practice directly — we're happy to help.`

**Section 2 — FAQ Accordion**
Use a clean accordion layout (question visible, answer expands on click):

1. **What should I bring to my first consultation?**
   Please bring your Identity Document (ID), your Medical Aid card, and any previous imaging (X-rays, MRI, or CT scans) relevant to your condition. This allows Dr Calitz to conduct the most thorough assessment possible at your first visit.

2. **How do I schedule or reschedule an appointment?**
   Contact the practice by phone at 012 885 1818 or 068 919 5478 during office hours. WhatsApp messages are also welcome during office hours.

3. **What payment methods are accepted?**
   Consultation fees may be settled by cash or card. A point-of-sales machine is available at the practice. Please bring your medical aid card. For billing queries, contact the practice directly.

4. **Is there a cancellation policy?**
   Please contact the practice as early as possible if you are unable to attend your scheduled appointment. Timely notice allows the practice to assist other patients who may be waiting for care.

5. **Are virtual consultations available?**
   Virtual consultations are not currently offered. In-person consultations are preferred to allow for a thorough clinical examination and, where necessary, same-session imaging.

6. **What do I do in an emergency?**
   For any orthopaedic emergency, please proceed directly to the Emergency Department at Netcare Montana Hospital, where you will receive immediate assessment and care.

7. **What are your operating hours?**
   Monday: 08:00 – 16:00
   Tuesday & Wednesday: 08:00 – 16:30
   Thursday: 08:00 – 16:00
   Friday: 08:00 – 13:00

**Cross-links:**
- `Browse our services →` | `Contact us →`

---

### PAGE 5 — CONTACT

**Meta title:** Contact Dr JP Calitz | Book an Appointment – Pretoria
**Meta description:** Book a consultation with Dr JP Calitz. Call 012 885 1818. Located at Netcare Montana Hospital, Montana Park, Pretoria.

**Section 1 — Hero**
- H1: `Contact Dr JP Calitz | Orthopaedic Surgeon, Pretoria`
- Subheading: `We look forward to helping you on your road to recovery.`

**Section 2 — Two-column layout**
Left column — Contact Details:
- **Practice:** Dr JP Calitz Inc
- **Address:** Suite 1, Ground Floor, Consultation Block G, Netcare Montana Hospital, c/o Rooibos & Dr Swanepoel Road, Montana Park, Pretoria, 0159
- **Phone:** 012 885 1818 / 068 919 5478 (click-to-call links)
- **Email:** drjpcalitz.ortho@gmail.com (mailto link)
- **WhatsApp:** Available during office hours
- **Emergency:** Please proceed directly to the Netcare Montana Hospital Emergency Department
- **Hours:**
  - Monday: 08:00 – 16:00
  - Tuesday & Wednesday: 08:00 – 16:30
  - Thursday: 08:00 – 16:00
  - Friday: 08:00 – 13:00

Right column — Contact Form:
- Fields: Full Name | Email Address | Phone Number | Message
- Submit button: "Send Message" (teal `#4A9FA8` background, white text)
- Note below form: "This form is for appointment enquiries only. For emergencies, please go directly to the Netcare Montana Hospital Emergency Department."

**Section 3 — Google Maps Embed**
- Full-width map embed for: Netcare Montana Hospital, c/o Rooibos & Dr Swanepoel Road, Montana Park, Pretoria, 0159

---

### SEO & TECHNICAL REQUIREMENTS

- Each page must have a unique `<title>` and `<meta description>` as specified above
- All pages must be mobile-responsive
- Navigation must be sticky (stays at top on scroll)
- All phone numbers must be click-to-call links (`tel:`)
- Email address must be a `mailto:` link
- Smooth scroll behaviour between sections
- Add a WhatsApp floating button (bottom-right corner, green, links to `https://wa.me/27689195478`) on all pages
- Add `rel="noopener noreferrer"` on all external links
- Use semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<h1>`–`<h3>`
- Ensure only one `<h1>` per page
- Forms should show a simple success message on submission (no redirect needed for now)

---

### ASSETS I WILL UPLOAD

Please prompt me or create clearly labelled placeholders for the following, which I will provide:

| Asset | Status | Where it is used |
|---|---|---|
| Logo — `Final_Logo.png` | ✅ Uploaded | Header (all pages), Footer |
| Dr Calitz headshot (JPG/PNG) | ⏳ To upload | Home – About Teaser, About page |
| Hero image (clinic or surgical setting) | ⏳ To upload | Home – Hero section |
| Practice/clinic photos (optional) | ⏳ To upload | About page, Services page backgrounds |
| Affiliation logos (CMSA, SAOA, SAAS, HPCSA) | ⏳ To upload | Home – Affiliations strip, About page |

---

## FOLLOW-UP PROMPTS

Use these one at a time after the initial build to refine specific areas.

---

**Logo is already uploaded (Final_Logo.png):**
> The logo file `Final_Logo.png` has been uploaded. Please place it in the header (top-left, approximately 170px wide) and in the footer (approximately 120px wide). The logo has a light/white background — in the footer, if it does not display well against the dark background, replace it with the text "Dr JP Calitz Inc" styled in Cormorant Garamond. The logo links to the Home page on all pages.

---

**After uploading the headshot:**
> I have uploaded a professional headshot of Dr Calitz. Please place it in the About Teaser section on the Home page and in the Introduction section of the About page. On the About page, the image should be displayed in a vertical (portrait) format on the left, with the bio text flowing on the right. Add a subtle box shadow and a thin navy border-radius around the image.

---

**After uploading the hero image:**
> I have uploaded a hero image for the Home page. Please replace the hero placeholder with this image. Apply a dark navy overlay at approximately 50% opacity so the white headline text remains legible. The image should be full-width and approximately 85–90vh tall on desktop.

---

**To fine-tune typography to match the logo more closely:**
> Please review the heading typography across all pages. H1 and H2 headings should be set in Cormorant Garamond at a generous size, in the warm taupe-bronze colour `#9C8B7A`. Section titles should have a thin horizontal rule line (`#D4D0CC`) above and below, centred, echoing the framing lines in the logo. Subheadings and label text (e.g. credential tags, affiliation names) should use Raleway or Josefin Sans in uppercase with `letter-spacing: 0.15em`, matching the "GENERAL ORTHOPEDIC SURGEON" style in the logo.

---

**To add a WhatsApp button:**
> Please add a floating WhatsApp contact button in the bottom-right corner of every page. Use the standard WhatsApp green (#25D366) with the WhatsApp icon. It should link to https://wa.me/27689195478 and open in a new tab. Add a subtle bounce animation on page load to draw attention to it. On mobile, this button should be slightly smaller so it doesn't obstruct content.

---

**To add a patient information download section to the FAQs page:**
> Please add a new section at the bottom of the FAQs page titled "Patient Forms & Information". Include two download card items: (1) Billing Policy Form and (2) Patient Entry Form. Style them as clean download cards with a document icon, the file name, and a "Download" button. I will upload the PDF files — please create placeholders for now.

---

**To refine the Services page layout:**
> Please update the Services page so each service card has a relevant medical icon (use an icon library such as Heroicons or Font Awesome). Icons should be in teal `#4A9FA8`. The expanded accordion should reveal the bullet list with checkmark icons in teal. Add a subtle hover state on each closed accordion item (thin gold `#C4A882` left border on hover). Ensure the "Book a Consultation" CTA section at the bottom has a warm charcoal `#2C2825` background with off-white text and a teal outlined button.

---

**To improve mobile experience:**
> Please review the site on mobile screen sizes and make the following improvements: (1) The hero text on the Home page should be smaller and better padded on mobile. (2) The services grid should stack to a single column on screens under 480px. (3) The contact page two-column layout should stack vertically on mobile, with the contact form appearing first and the contact details below. (4) The floating WhatsApp button should not overlap the mobile navigation.

---

*End of Base44 Build Prompt — Dr JP Calitz Inc*
