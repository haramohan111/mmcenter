import type { CSSProperties } from "react";
import Header from "@/components/Header";
import ReportSearch from "@/components/ReportSearch";
import { SITE } from "@/lib/site";

const schema = {
  ...{
  "@context": "https://schema.org",
  "@type": [
    "MedicalBusiness",
    "DiagnosticLab"
  ],
  "name": "MM Diagnostic Center",
  "description": "Blood test and pathology (patho) lab in CDA Sector 10, Kataka (Katak). Sugar, thyroid, liver and kidney tests. Call 70085 28405 to book.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot No. 2F/777, CDA Sector 10",
    "addressLocality": "Kataka",
    "addressRegion": "Odisha",
    "addressCountry": "IN"
  },
  "areaServed": [
    "CDA, Kataka",
    "Kataka",
    "Katak"
  ],
  "telephone": "+917008528405",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 20.4842268,
    "longitude": 85.8225637
  },
  "hasMap": "https://maps.app.goo.gl/3P1pXTmmAsFbV5ec8",
  "alternateName": "MM Diagnostic Centre",
  "availableService": [
    {
      "@type": "MedicalTest",
      "name": "Complete Blood Count (CBC)"
    },
    {
      "@type": "MedicalTest",
      "name": "Blood Sugar Test"
    },
    {
      "@type": "MedicalTest",
      "name": "HbA1c"
    },
    {
      "@type": "MedicalTest",
      "name": "Thyroid Profile"
    },
    {
      "@type": "MedicalTest",
      "name": "Lipid Profile"
    },
    {
      "@type": "MedicalTest",
      "name": "Liver Function Test"
    },
    {
      "@type": "MedicalTest",
      "name": "Kidney Function Test"
    }
  ],
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "07:00",
    "closes": "22:00"
  }
},
  url: SITE.url,
  image: `${SITE.url}og-image.png`,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />


  <div className="topbar">
    <div className="wrap">
      <span>Plot No. 2F/777, CDA Sector 10, Kataka, Odisha</span>
      <a href="tel:+917008528405">Call Priybrata: +91 70085 28405</a>
    </div>
  </div>

  <Header />

  <main>
  <section className="bp-offer" aria-labelledby="bp-title">
    <div className="wrap">
      <span className="bp-heart" aria-hidden="true">❤️</span>
      <div>
        <h2 id="bp-title">FREE Blood Pressure Check</h2>
        <p>Visit our clinic: Plot No. 2F/777, CDA Sector 10, Kataka. Open every day, 7 AM to 10 PM.</p>
      </div>
      <div className="bp-actions">
        <a className="btn" href="https://maps.app.goo.gl/3P1pXTmmAsFbV5ec8" target="_blank" rel="noopener">📍 Visit Us</a>
        <a className="btn" href="tel:+917008528405">📞 Call Now</a>
      </div>
    </div>
  </section>

  <section className="hero" id="home">
    <div className="wrap hero-grid">
      <div>
        <h1><span className="tag">Pathology Lab and Blood Test in CDA Sector 10, Kataka</span>Careful testing.<br />Clear reports.</h1>
        <p>Pathology and diagnostic services at CDA Sector 10, Kataka.</p>
        <div className="actions">
          <a className="btn" href="https://wa.me/917008528405?text=I%20want%20to%20book%20a%20test">Book on WhatsApp</a>
          <a className="btn outline" href="tel:+917008528405">Call Now</a>
        </div>
      </div>
      <ul className="hero-card">
        <li><span>❤️</span> <b>Free blood pressure check</b></li>
        <li><span>🏠</span> Home sample collection</li>
        <li><span>📄</span> Reports on WhatsApp</li>
        <li><span>🧪</span> Wide range of tests</li>
        <li><span>👨‍👩‍👧</span> Family health packages</li>
      </ul>
    </div>
  </section>

      <ReportSearch />

  <section className="intro" id="patholab">
    <div className="wrap faq">
      <h2>Patho Lab for Blood Tests in Kataka (Katak)</h2>
      <p>MM Diagnostic Center is a diagnostic center and pathology lab at Plot No. 2F/777, CDA Sector 10, Kataka (Katak, କଟକ), Odisha. People come to us for blood tests such as CBC, blood sugar, HbA1c, thyroid profile, lipid profile, liver function and kidney function. To book a blood test, call or WhatsApp <a href="tel:+917008528405">+91 70085 28405</a>.</p>
    </div>
  </section>

  <section id="services">
    <div className="wrap">
      <h2>Our Blood Test Services</h2>
      <p className="sub">Contact us to confirm test availability and timing.</p>
      <div className="grid">
        <article className="card"><span>🩸</span><h3>Blood Tests</h3><p>CBC, ESR, blood group and haemoglobin.</p></article>
        <article className="card"><span>🍬</span><h3>Diabetes</h3><p>Fasting sugar, PP sugar and HbA1c.</p></article>
        <article className="card"><span>❤️</span><h3>Heart Health</h3><p>Lipid profile and ECG.</p></article>
        <article className="card"><span>🦋</span><h3>Thyroid</h3><p>T3, T4 and TSH.</p></article>
        <article className="card"><span>🧫</span><h3>Liver and Kidney</h3><p>LFT, KFT, urea and creatinine.</p></article>
        <article className="card"><span>🔬</span><h3>Urine and Stool</h3><p>Routine, microscopy and culture.</p></article>
      </div>
    </div>
  </section>

  <section id="tests">
    <div className="wrap">
      <h2>All Pathology Tests</h2>
      <p className="sub">Tap a category to see its tests. Call us to confirm availability and price.</p>
      <div className="tests">
        <details open><summary>Haematology (Blood)</summary><ul><li>Complete Blood Count (CBC)</li><li>Haemoglobin</li><li>ESR</li><li>Platelet Count</li><li>Blood Group and Rh Typing</li><li>Peripheral Smear</li><li>Reticulocyte Count</li><li>Absolute Eosinophil Count</li><li>PT / INR</li><li>APTT</li><li>Bleeding and Clotting Time</li></ul></details>
        <details open><summary>Diabetes</summary><ul><li>Fasting Blood Sugar</li><li>Post Prandial Blood Sugar</li><li>Random Blood Sugar</li><li>HbA1c</li><li>Glucose Tolerance Test</li><li>Urine Microalbumin</li></ul></details>
        <details open><summary>Liver and Kidney</summary><ul><li>Liver Function Test (LFT)</li><li>Bilirubin</li><li>SGOT / SGPT</li><li>Alkaline Phosphatase</li><li>Kidney Function Test (KFT)</li><li>Blood Urea</li><li>Serum Creatinine</li><li>Uric Acid</li><li>Electrolytes (Na, K, Cl)</li></ul></details>
        <details open><summary>Heart and Lipid</summary><ul><li>Lipid Profile</li><li>Total Cholesterol</li><li>Triglycerides</li><li>HDL / LDL</li><li>Troponin</li><li>CK-MB</li><li>ECG</li></ul></details>
        <details><summary>Thyroid and Hormones</summary><ul><li>Thyroid Profile (T3, T4, TSH)</li><li>Free T3 / Free T4</li><li>Prolactin</li><li>FSH and LH</li><li>Testosterone</li><li>Beta hCG</li><li>PSA</li></ul></details>
        <details><summary>Vitamins and Minerals</summary><ul><li>Vitamin D</li><li>Vitamin B12</li><li>Serum Calcium</li><li>Serum Iron and TIBC</li><li>Ferritin</li><li>Phosphorus</li><li>Magnesium</li></ul></details>
        <details><summary>Fever and Infection</summary><ul><li>Malaria Test</li><li>Dengue (NS1, IgG, IgM)</li><li>Typhoid (Widal)</li><li>CRP</li><li>RA Factor</li><li>ASO Titre</li><li>HIV</li><li>HBsAg</li><li>HCV</li><li>VDRL</li></ul></details>
        <details><summary>Urine, Stool and Culture</summary><ul><li>Urine Routine and Microscopy</li><li>Urine Culture</li><li>Urine Pregnancy Test</li><li>Stool Routine</li><li>Stool Occult Blood</li><li>Blood Culture</li><li>Sputum AFB</li><li>Semen Analysis</li></ul></details>
      </div>
    </div>
  </section>

  <section className="alt" id="packages">
    <div className="wrap">
      <h2>Health Checkup Packages</h2>
      <p className="sub">Call us for current prices.</p>
      <div className="grid">
        <article className="card">
          <h3>Basic Checkup</h3>
          <ul><li>CBC</li><li>Fasting blood sugar</li><li>Urine routine</li></ul>
          <a className="btn" href="#contact">Enquire</a>
        </article>
        <article className="card featured">
          <h3>Full Body Checkup</h3>
          <ul><li>CBC and sugar</li><li>Lipid and thyroid profile</li><li>Liver and kidney tests</li></ul>
          <a className="btn" href="#contact">Enquire</a>
        </article>
        <article className="card">
          <h3>Senior Citizen</h3>
          <ul><li>HbA1c</li><li>Lipid and kidney profile</li><li>ECG</li></ul>
          <a className="btn" href="#contact">Enquire</a>
        </article>
      </div>
    </div>
  </section>

  <section id="about">
    <div className="wrap">
      <h2>How It Works</h2>
      <p className="sub">MM Diagnostic Center serves CDA and nearby areas of Kataka.</p>
      <ol className="grid steps">
        <li className="card"><h3>Book</h3><p>Call or message us with the test you need.</p></li>
        <li className="card"><h3>Give Sample</h3><p>Visit the center or ask for home collection.</p></li>
        <li className="card"><h3>Get Report</h3><p>Collect it at the center or receive it on WhatsApp.</p></li>
      </ol>
    </div>
  </section>

  <section className="alt reviews" id="reviews">
    <div className="wrap">
      <h2>Google Reviews</h2>
      <p className="sub">Visited MM Diagnostic Center? Share your honest experience, or read what others have said.</p>
      {SITE.rating && (
        <div className="rating">
          <strong>{SITE.rating.value.toFixed(1)}</strong>
          <span className="stars" style={{ "--rating": SITE.rating.value } as CSSProperties} role="img" aria-label={`${SITE.rating.value} out of 5 on Google`}>★★★★★</span>
          <p>{SITE.rating.count} Google reviews, checked on {SITE.rating.checkedOn}</p>
        </div>
      )}
      <div className="actions">
        <a className="btn" href="https://maps.app.goo.gl/3P1pXTmmAsFbV5ec8" target="_blank" rel="noopener">⭐ Write a Review</a>
        <a className="btn outline" href="https://maps.app.goo.gl/3P1pXTmmAsFbV5ec8" target="_blank" rel="noopener">Read Reviews on Google</a>
      </div>
    </div>
  </section>

  <section id="faq">
    <div className="wrap faq">
      <h2>Frequently Asked Questions</h2>
      <p className="sub">Quick answers before you visit.</p>
      <details name="faq"><summary>Which is the best patho lab in Kataka (Katak) for me?</summary><p>Choose a lab by checking its registration, who signs the reports, report time, price and distance. Ask MM Diagnostic Center, CDA Sector 10, about these before you book.</p></details>
      <details name="faq"><summary>Where can I get a blood test in CDA Sector 10, Kataka?</summary><p>At MM Diagnostic Center, Plot No. 2F/777, CDA Sector 10, Kataka. Call or WhatsApp +91 70085 28405 to book.</p></details>
      <details name="faq"><summary>How do I book a test?</summary><p>Call us or send a WhatsApp message with the test name and your preferred time.</p></details>
      <details name="faq"><summary>Do I need to fast before a blood test?</summary><p>Some tests, such as fasting blood sugar, need fasting, and many do not. Ask us or your doctor before you come. Do not stop any medicine unless your doctor tells you to.</p></details>
      <details name="faq"><summary>Is home sample collection available?</summary><p>Call us to check whether home collection is available in your area and at what time.</p></details>
      <details name="faq"><summary>When will I get my report?</summary><p>It depends on the test. We will tell you the expected time when you give your sample.</p></details>
      <details name="faq"><summary>How can I receive my report?</summary><p>Collect it at the center, or ask us to send it on WhatsApp.</p></details>
      <details name="faq"><summary>Do I need a doctor's prescription?</summary><p>Please bring your prescription if you have one. Call us to ask about tests without one.</p></details>
      <details name="faq"><summary>The test I need is not listed. What should I do?</summary><p>Call or message us and we will confirm whether it can be done.</p></details>
    </div>
  </section>

  <section className="alt" id="contact">
    <div className="wrap contact">
      <div>
        <h2>Contact Our Patho Lab</h2>
        <p><b>Address:</b> MM Diagnostic Center, Plot No. 2F/777, CDA Sector 10, Kataka, Odisha</p>
        <p><b>Phone:</b> <a href="tel:+917008528405">+91 70085 28405</a> (Priybrata)</p>
        <p><b>Email:</b> <a href="mailto:info@example.com">info@example.com</a></p>
        <p><b>Hours:</b> Monday to Sunday, 7 AM to 10 PM.</p>
        <div className="actions">
          <a className="btn" href="https://wa.me/917008528405">WhatsApp Us</a>
          <a className="btn outline" href="https://maps.app.goo.gl/3P1pXTmmAsFbV5ec8" target="_blank" rel="noopener">Get Directions</a>
        </div>
      </div>
      <div className="map">
        <iframe title="Map showing MM Diagnostic Center" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
          src="https://maps.google.com/maps?q=20.4842268,85.8225637&z=18&hl=en&output=embed"></iframe>
        <a className="map-link" href="https://maps.app.goo.gl/3P1pXTmmAsFbV5ec8" target="_blank" rel="noopener">📍 Open in Google Maps</a>
      </div>
    </div>
  </section>

  </main>

  <details className="share">
    <summary>🔗 Share</summary>
    <ul>
      <li><a style={{ "--c": "#128c4a" } as CSSProperties} href={`https://wa.me/?text=MM%20Diagnostic%20Center%20-%20Blood%20Test%20and%20Pathology%20Lab%2C%20CDA%20Sector%2010%2C%20Kataka.%20Call%20%2B91%2070085%2028405%20${encodeURIComponent(SITE.url)}`} target="_blank" rel="noopener">WhatsApp</a></li>
      <li><a style={{ "--c": "#1877f2" } as CSSProperties} href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE.url)}`} target="_blank" rel="noopener">Facebook</a></li>
      <li><a style={{ "--c": "#111111" } as CSSProperties} href={`https://twitter.com/intent/tweet?text=MM%20Diagnostic%20Center%20-%20Blood%20Test%20and%20Pathology%20Lab%2C%20CDA%20Sector%2010%2C%20Kataka.%20Call%20%2B91%2070085%2028405&url=${encodeURIComponent(SITE.url)}`} target="_blank" rel="noopener">X (Twitter)</a></li>
      <li><a style={{ "--c": "#1d7fb8" } as CSSProperties} href={`https://t.me/share/url?url=${encodeURIComponent(SITE.url)}&text=MM%20Diagnostic%20Center%20-%20Blood%20Test%20and%20Pathology%20Lab%2C%20CDA%20Sector%2010%2C%20Kataka.%20Call%20%2B91%2070085%2028405`} target="_blank" rel="noopener">Telegram</a></li>
      <li><a style={{ "--c": "#0a66c2" } as CSSProperties} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE.url)}`} target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a style={{ "--c": "#6b7a80" } as CSSProperties} href={`mailto:?subject=MM%20Diagnostic%20Center&body=MM%20Diagnostic%20Center%20-%20Blood%20Test%20and%20Pathology%20Lab%2C%20CDA%20Sector%2010%2C%20Kataka.%20Call%20%2B91%2070085%2028405%20${encodeURIComponent(SITE.url)}`} target="_blank" rel="noopener">Email</a></li>
    </ul>
  </details>

  <footer>
    <p>© 2026 MM Diagnostic Center, CDA Sector 10, Kataka</p>
    {SITE.facebookUrl && (
      <a className="fb" href={SITE.facebookUrl} target="_blank" rel="noopener">Follow us on Facebook</a>
    )}
    <p className="credit">Design and developed by <a href="https://netvly.com" target="_blank" rel="noopener">Netvly</a></p>
  </footer>
    </>
  );
}
