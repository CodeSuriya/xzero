/* ============================================================
   EDIT THIS FILE to update the portfolio. No other file needed.
   - New numbers (clients, projects, years): change STATS.
   - New client feedback: add to REVIEWS (section appears itself).
   - New project: copy one block in WORK.
   ============================================================ */
window.XZ = {
  /* Keep every number true. Add "Clients served" once you have one. */
  STATS: [
    ["7",    "tools live in daily business use"],
    ["60→5", "minutes to check one labour bill"],
    ["<1",   "minute to record a receipt"]
  ],

  /* Example: {quote:"...", name:"Ahmed", business:"Car rental, Al Quoz"} */
  REVIEWS: [],

  SERVICES: [
    ["Workflow automation","Repeated typing, checking and follow-ups handled by software."],
    ["AI bill and document reading","Photos and PDFs of bills and receipts turned into checked records."],
    ["Phone apps for your team","Bookings, trip logs, claims and approvals on one screen."],
    ["Reminders and follow-ups","Renewals, returns, service dates and client messages that are not forgotten."],
    ["Dashboards and reports","A clear view of today's work and money for the owner."]
  ],

  CERTS: [
    ["Career Essentials in Business Analysis by Microsoft and LinkedIn","Microsoft, LinkedIn","https://www.linkedin.com/learning/certificates/bedfa94dad6821465586f2355688c1080f00d5116e86d61fe40472911e439fac/"],
    ["Career Essentials in Project Management by Microsoft and LinkedIn","Microsoft, LinkedIn","https://www.linkedin.com/learning/certificates/14a76c3fb74a41e7be2786ae0e8a56f9b0d8239abad2f7f1489fa8ae5bea6b4d/"],
    ["Agile Scrum Master","Simplilearn",""],
    ["Become a Six Sigma Yellow Belt","LinkedIn Learning","https://www.linkedin.com/learning/certificates/190a1f4bf70202e2c077e550d451c615bfa74c8cf504eb6a784c84ddb214199e/"],
    ["Microsoft Power BI Desktop for Business Intelligence","Udemy","https://www.udemy.com/certificate/UC-9e49e724-f418-4ce7-92b8-15221a67cc2f/"],
    ["SQL and Relational Databases 101","IBM, Cognitive Class","https://courses.cognitiveclass.ai/certificates/e791461ac18b4a75a79b78a196267e52"],
    ["Introduction to Generative AI","Google Cloud","https://www.cloudskillsboost.google/public_profiles/be5885d5-99f9-4fa2-8e7b-0782b98ad28e/badges/8700562"],
    ["Business Analysis & Process Management","Coursera Project Network","https://coursera.org/verify/ZE9UV3J2JVT7"]
  ],

  FAQ: [
    ["Do my staff need to be technical?","No. The tools are made for phones, with simple screens, and I show your staff how to use them."],
    ["Do I have to replace my current software?","Not always. Where it makes sense, the new tool works beside what you already use."],
    ["How much does it cost?","It depends on the work. You get a written price before the build starts."],
    ["How long does it take?","A first prototype usually takes a few days. The full timeline is written into the agreement."],
    ["What happens to my data?","Before building, we agree where it is stored and who can see it."]
  ],

  BUSINESS: [
    {id:"rental", name:"Car rental",
     today:["Bookings are spread across WhatsApp chats","Someone has to remember every return date","Licence and ID copies are hard to find","Damage and fuel level are noted on paper"],
     system:["One booking board showing every car","Reminders before returns and document expiry","Customer documents saved with each booking","Handover photos stored with date and time"]},
    {id:"bike", name:"Motorbike",
     today:["Job cards are written by hand","Customers keep calling to ask if the bike is ready","Spare parts stock is a guess","Nobody follows up for the next service"],
     system:["Digital job card with photos of the bike","One-tap WhatsApp update when status changes","Parts count with a low-stock alert","A list of customers due for service"]},
    {id:"court", name:"Badminton court",
     today:["Slots are booked by phone and message","Two groups can get the same slot","Payments are written in a notebook","Regular players are not followed up"],
     system:["Players book a slot from a link or QR code","A taken slot cannot be booked again","Daily and monthly collection report","Membership and renewal reminders"]},
    {id:"gym", name:"Ladies gym",
     today:["Renewals are checked one member at a time","Personal training sessions are signed in a book","Member history is hard to look up","Offers are sent one by one"],
     system:["Renewal reminders before the end date","Trainer and member sign each session on a phone","Each member's history on one screen","Access limited to the staff you choose"],
     note:"I have already designed a gym app prototype. Ask me to show it."},
    {id:"other", name:"Other business",
     today:["The same details are typed again and again","Work is tracked in notebooks or memory","Follow-ups get missed when it is busy","You cannot see today's position at a glance"],
     system:["Enter it once, use it everywhere","One shared record your team can open on a phone","Automatic reminders","A simple dashboard for the owner"]}
  ],

  WORK: [
    {t:"Labour bill checking", r:"60 minutes down to about 5",
     p:"Each supplier bill was checked line by line against timesheets and agreed rates.",
     s:"AI reads the scanned bill, checks every line against the rates, warns about mismatches and duplicates, and writes the rows to the finance sheet."},
    {t:"Receipt and truck bill entry", r:"Under 1 minute per bill",
     p:"Receipts and transport bills were typed into Excel by hand.",
     s:"Take a photo or upload a PDF. The details are read, checked for duplicates and saved to a shared sheet."},
    {t:"Driver trip log and live board", r:"Paper logbooks replaced",
     p:"Drivers wrote journeys in paper books, and coordinators could not see who was free.",
     s:"Drivers log a trip in two taps. Coordinators watch a live board and assign the next job."},
    {t:"Meal claims and approval", r:"No more handwritten claims",
     p:"Claims were written on paper and bills went missing.",
     s:"Staff claim on their phone with a bill photo. The manager approves on screen."},
    {t:"Daily reminders for events and hire", r:"Sent at 9 AM without anyone checking",
     p:"Upcoming jobs and equipment returns depended on someone opening the sheet.",
     s:"The system checks every morning and sends the reminder itself."},
    {t:"Quotation to invoice", r:"No retyping",
     p:"Accepted quotations were typed again to make the invoice.",
     s:"A branded invoice is created from the quotation, using a saved client list."},
    {t:"Seasonal client emails", r:"Sent in reviewed batches",
     p:"The same email was sent to clients one at a time.",
     s:"Personalised drafts are prepared from the client list, reviewed, then sent in batches of 10."}
  ]
};
