/* ============================================================
   EDIT THIS FILE to update the portfolio.
   - New numbers (clients, projects, years): change STATS.
   - New client feedback: add to REVIEWS (section appears itself).
   - New project: copy one line in WORK, then update STATS.
   ============================================================ */
window.XZ = {
  /* Keep every number true. Add ["1","clients served"] once you have one. */
  STATS: [
    ["10","projects built"],
    ["15","AI services"],
    ["7", "systems in daily use"]
  ],

  /* Example: {quote:"...", name:"Ahmed", business:"Car rental, Al Quoz"} */
  REVIEWS: [],

  SERVICES: [
    ["Automation and apps",  ["AI automation setup","Apps and web tools","Claude setup for teams","Chatbots and website assistants","AI voice agents"]],
    ["Sales and marketing",  ["Lead generation systems","Content and social media","AI design","Product ads","Personal branding"]],
    ["Business operations",  ["Financial analysis and reporting","HR and onboarding automation","Research and market reports"]],
    ["Advice and training",  ["AI team training","AI consulting and roadmap"]]
  ],

  /* Solutions are grouped by need, so they fit any business. */
  SOLUTIONS: [
    {name:"Get more customers", items:[
      ["Enquiries wait for a reply","Instant answers on your website or phone, day and night"],
      ["Finding new clients takes hours","A researched, ranked list of prospects"],
      ["Social media is posted when there is time","A steady plan with content ready to post"],
      ["Old customers are forgotten","Follow-up messages prepared on time"]]},
    {name:"Handle bookings", items:[
      ["Bookings sit in chats and calls","One booking board your team shares"],
      ["The same slot or item is given twice","Taken slots are blocked automatically"],
      ["Return and renewal dates rely on memory","Reminders before every date"],
      ["Customers ask for status again and again","Updates sent in one tap"]]},
    {name:"Control money", items:[
      ["Bills and receipts are typed by hand","Take a photo and the record is filled in"],
      ["Wrong or repeated bills slip through","Rates and duplicates checked automatically"],
      ["Invoices are written from scratch","Quotation turned into invoice"],
      ["Month-end figures arrive late","A live view of money in and out"]]},
    {name:"Run daily work", items:[
      ["Tasks are tracked on paper","Phone screens your staff can use easily"],
      ["You call around to know who is free","A live board of jobs and people"],
      ["Claims and approvals pile up","Submit, approve and record on screen"],
      ["Checks depend on someone remembering","Daily reminders sent by the system"]]},
    {name:"Support your team", items:[
      ["New staff are trained from memory","A guided onboarding checklist"],
      ["Staff ask the same questions","An assistant that answers from your own rules"],
      ["Hiring documents are chased one by one","Documents collected and tracked"],
      ["The team has AI but does not use it well","Practical training on your own tasks"]]}
  ],

  INDUSTRIES: ["Car rental","Vehicle service","Gyms and fitness","Sports courts","Salons and clinics","Restaurants","Retail and e-commerce","Real estate","Logistics","Construction","Events","Travel","Education","Accounting","Recruitment","Marketing agencies"],

  /* [category, title, result, step 1, step 2, step 3] */
  WORK: [
    ["Finance","Labour bill checking","Bills checked against agreed rates","Scanned bill","AI checks each line","Finance sheet"],
    ["Finance","Receipt and truck bill entry","No manual typing","Photo or PDF","Details read","Shared record"],
    ["Finance","Quotation to invoice","No retyping","Final quotation","Pick client","Branded invoice"],
    ["Operations","Driver trip log and live board","Paper logbooks replaced","Driver taps","Trip saved","Live board"],
    ["Operations","Meal claims and approval","No handwritten claims","Claim with photo","Manager approves","Record updated"],
    ["Operations","Event and hire reminders","Nobody has to check the sheet","Job list","Checked daily","Reminder sent"],
    ["Sales and marketing","Sales lead research","Every lead scored the same way","Target profile","AI research","Ranked leads"],
    ["Sales and marketing","Seasonal client emails","Personal, reviewed, in batches","Client list","AI drafts","Review and send"],
    ["Sales and marketing","AI video editor","Raw footage to ready Reel","Event footage","Cut to music","Reel to post"],
    ["Sales and marketing","Content studio","Daily posts prepared","Post idea","Caption and image","Content bank"]
  ],

  /* Choices in the contact box; the one tapped goes into the WhatsApp message. */
  NEEDS: ["More customers","Bookings","Bills and money","Daily work","Staff training","Not sure yet"],

  STEPS: [
    ["Visit","I watch how the work is done today and where time is lost.","A clear list of what to fix first"],
    ["Prototype","I build a first version you can open on your phone.","Something real to try, usually in a few days"],
    ["Agreement","We fix the scope, price and terms before the real build.","A written price with no guesswork"],
    ["Launch","I build it, train your staff and fix what real use brings up.","A working system your team can use"]
  ],

  FAQ: [
    ["Do my staff need to be technical?","No. The tools are made for phones, with simple screens, and I show your staff how to use them."],
    ["Do I have to replace my current software?","Not always. Where it makes sense, the new tool works beside what you already use."],
    ["How much does it cost?","It depends on the work. You get a written price before the build starts."],
    ["How long does it take?","A first prototype usually takes a few days. The full timeline is written into the agreement."],
    ["What happens to my data?","Before building, we agree where it is stored and who can see it."]
  ]
};
