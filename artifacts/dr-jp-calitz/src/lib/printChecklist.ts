export function printPatientChecklist() {
  const win = window.open("", "_blank", "width=820,height=1000");
  if (!win) return;

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Patient Checklist — Dr JP Calitz Inc</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Lato:wght@400;600&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Lato', sans-serif;
      background: #fff;
      color: #3A3530;
      padding: 48px 56px;
      max-width: 760px;
      margin: 0 auto;
      font-size: 13px;
      line-height: 1.6;
    }

    /* ── Header ── */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1.5px solid #C4A882;
      padding-bottom: 20px;
      margin-bottom: 28px;
    }
    .header img { height: 52px; }
    .header-right { text-align: right; }
    .header-right .practice { font-size: 11px; color: #9C8B7A; letter-spacing: 0.06em; text-transform: uppercase; }
    .header-right .address  { font-size: 11px; color: #3A3530; margin-top: 2px; line-height: 1.5; }

    /* ── Title block ── */
    .title-block { margin-bottom: 28px; }
    .title-block h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 30px;
      color: #9C8B7A;
      font-weight: 600;
      margin-bottom: 4px;
    }
    .title-block p { color: #3A3530; font-size: 12px; }

    /* ── Rule ── */
    .rule { border: none; border-top: 1px solid #E8E4DF; margin: 20px 0; }

    /* ── Section heading ── */
    .section-heading {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #C4A882;
      margin-bottom: 14px;
    }

    /* ── Checklist items ── */
    .checklist { list-style: none; margin-bottom: 24px; }
    .checklist li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 8px 0;
      border-bottom: 1px solid #F2EFEB;
      font-size: 13px;
    }
    .checklist li:last-child { border-bottom: none; }
    .checkbox {
      width: 16px;
      height: 16px;
      border: 1.5px solid #C4A882;
      border-radius: 3px;
      shrink: 0;
      margin-top: 1px;
      flex-shrink: 0;
    }
    .checklist .label { color: #3A3530; }
    .checklist .note  { color: #9C8B7A; font-size: 11px; margin-top: 1px; }

    /* ── Two-column layout ── */
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px; }

    /* ── Info box ── */
    .info-box {
      background: #F2EFEB;
      border-left: 3px solid #4A9FA8;
      border-radius: 4px;
      padding: 14px 16px;
      font-size: 12px;
    }
    .info-box strong { color: #4A9FA8; display: block; margin-bottom: 4px; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; }

    /* ── Warning box ── */
    .warn-box {
      background: #FEF2F2;
      border: 1px solid #FECACA;
      border-radius: 4px;
      padding: 12px 14px;
      font-size: 12px;
      color: #7F1D1D;
      margin-bottom: 24px;
    }
    .warn-box strong { display: block; margin-bottom: 2px; }

    /* ── Footer ── */
    .footer {
      border-top: 1.5px solid #C4A882;
      padding-top: 16px;
      margin-top: 28px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: #9C8B7A;
    }

    @media print {
      body { padding: 24px 32px; }
      @page { margin: 12mm; size: A4; }
    }
  </style>
</head>
<body>

  <div class="header">
    <img src="${window.location.origin}/logo.png" alt="Dr JP Calitz Inc" />
    <div class="header-right">
      <div class="practice">Specialist Orthopaedic Surgeon</div>
      <div class="address">
        Suite 1, Ground Floor, Consultation Block G<br/>
        Netcare Montana Hospital, Pretoria<br/>
        Tel: 012 885 1818 &nbsp;|&nbsp; 068 919 5478
      </div>
    </div>
  </div>

  <div class="title-block">
    <h1>First Visit Checklist</h1>
    <p>Please read through this checklist before your appointment with Dr JP Calitz.</p>
  </div>

  <p class="section-heading">What to Bring</p>
  <ul class="checklist">
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">South African Identity Document or Passport</div>
      </div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">Medical Aid Card &amp; Membership Number</div>
        <div class="note">Also bring your medical aid's pre-authorisation number if surgery has been discussed</div>
      </div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">Referral Letter from your GP or Specialist</div>
        <div class="note">If applicable — not required but helpful</div>
      </div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">Previous Imaging</div>
        <div class="note">X-rays, MRI scans, CT scans, or any related radiology reports on disc or printed film</div>
      </div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">Current Medication List</div>
        <div class="note">Include medication names, dosages, and frequency — or bring your medication packaging</div>
      </div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">Previous Surgical Notes or Procedure Reports</div>
        <div class="note">If you have had relevant orthopaedic surgery in the past</div>
      </div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">Workman's Compensation (COID / WCA) Documents</div>
        <div class="note">If your injury is work-related</div>
      </div>
    </li>
  </ul>

  <hr class="rule" />

  <p class="section-heading">On the Day</p>
  <ul class="checklist">
    <li>
      <div class="checkbox"></div>
      <div class="label">Arrive 10–15 minutes early to complete registration paperwork</div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div>
        <div class="label">Wear comfortable, loose-fitting clothing</div>
        <div class="note">Dr Calitz may need to examine the affected area — easy access helps</div>
      </div>
    </li>
    <li>
      <div class="checkbox"></div>
      <div class="label">Bring a support person if you would like assistance or company</div>
    </li>
  </ul>

  <hr class="rule" />

  <div class="two-col">
    <div class="info-box">
      <strong>Office Hours</strong>
      Monday – Thursday: 08:00 – 16:30<br/>
      Friday: 08:00 – 13:00
    </div>
    <div class="info-box">
      <strong>Contact</strong>
      Tel: 012 885 1818<br/>
      WhatsApp: 068 919 5478<br/>
      drjpcalitz.ortho@gmail.com
    </div>
  </div>

  <div class="warn-box">
    <strong>In Case of Emergency</strong>
    Please proceed directly to the Emergency Department at Netcare Montana Hospital. Do not wait for an office appointment.
  </div>

  <div class="footer">
    <span>Dr JP Calitz Inc &mdash; Specialist Orthopaedic Surgeon</span>
    <span>Netcare Montana Hospital, Pretoria &nbsp;|&nbsp; www.drjpcalitz.co.za</span>
  </div>

</body>
</html>`);

  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 600);
}
