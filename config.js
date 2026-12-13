/* =====================================================================
   SITE SETTINGS — AI Made Simple for the Experienced Professional
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update dates, prices,
   payment details, links and form connections. Save the file and
   re-upload it. Every page reads from here.

   Rule of thumb: leave a value as ""  (empty) to HIDE that item
   (e.g. a social icon) until you have the link.
   ===================================================================== */

window.SITE_CONFIG = {

  /* ---------- NEXT PUBLIC BATCH ---------- */
  nextBatch: {
    label: "January 9, 2027 Batch",
    // Philippine time (+08:00). Countdown and "registration closed" use these.
    start: "2027-01-09T13:30:00+08:00",
    end:   "2027-01-09T17:30:00+08:00",
    dateText: "Saturday, January 9, 2027",
    timeText: "1:30 PM – 5:30 PM (Philippine time)",
    venueText: "Live online via Zoom",
    price: "₱1,499",
    priceNote: "per participant"
  },

  /* ---------- PUBLIC-RUN REGISTRATION → GOOGLE FORM ----------
     1) viewUrl: your Google Form link ending in /viewform
     2) fields: the entry IDs of each question (see README, "Connect the
        Google Form"). When these are filled in, the on-page form sends
        answers straight into your Google Form / Sheet.
     If only viewUrl is filled in, visitors are sent to the Google Form.  */
  googleForm: {
    viewUrl: "https://forms.gle/BVXwvaygGnHY8kMD8",
    fields: {
      fullName: "",   // e.g. "entry.123456789"
      email:    "",
      mobile:   "",
      company:  "",
      position: "",
      payment:  "",   // answer options must read exactly: GCash / Maya / Bank transfer
      source:   ""
    }
  },

  /* ---------- PAYMENT DETAILS (shown after registering) ---------- */
  payment: {
    gcash: { accountName: "Maria Monaliza Diaz", number: "0947 458 4646" },
    // Leave the Maya number empty to hide the Maya option
    maya:  { accountName: "", number: "" },
    bank:  { bankName: "BPI", accountName: "Maria Monaliza Diaz", accountNumber: "5846428234" }
  },

  /* ---------- CONTACT & CHAT ---------- */
  contact: {
    viberName: "Apple Diaz",
    viberDisplay: "0947 458 4646",
    viberNumberIntl: "+639474584646",
    // Used on the Home and Public Webinar pages (AI Ready PH)
    email: "apple@aireadyph.co",
    messengerUrl: "https://m.me/100063577276832",
    messengerLabel: "Message Apple Diaz on Facebook"
  },

  /* Used instead on the For Organizations and Thank-you pages (InteGreat) */
  contactCorporate: {
    email: "admin@integreatconsultancy.com",
    messengerUrl: "https://m.me/integreatbusinessmanagementconsultancy",
    messengerLabel: "Message InteGreat on Facebook"
  },

  social: {
    facebookInteGreat: "https://www.facebook.com/integreatbusinessmanagementconsultancy",
    facebookApple: "https://www.facebook.com/profile.php?id=100063577276832",   // Apple Diaz – AI-Powered Corporate Trainer
    linkedinInteGreat: "https://www.linkedin.com/company/integreatbusinessmanagementconsultancyinc/",
    linkedinApple: "https://www.linkedin.com/in/apple-diaz-caip-lpt-63b967103",
    website: "https://integreatconsultancy.com"
  },

  /* ---------- EXCLUSIVE (CORPORATE) PAGE ---------- */
  // Discovery-call booking page (Google Calendar appointment schedule,
  // Calendly, etc.). When filled in it appears embedded on the page.
  bookingUrl: "",

  // "25 Power Words" guide — the free guide for HR / L&D leads.
  leadMagnet: {
    // Sign-ups are emailed to this inbox via FormSubmit (free). See README.
    endpoint: "https://formsubmit.co/ajax/admin@integreatconsultancy.com",
    // Link to the guide (Google Drive file shared as "Anyone with the link").
    downloadUrl: "https://drive.google.com/file/d/1cBrJQ4mpsRl0cwGKHyNoAyuckJ5sLLPj/view?usp=sharing",
    // A copy of every sign-up also goes to this address
    cc: "applediaz@integreatconsultancy.com"
  }
};
