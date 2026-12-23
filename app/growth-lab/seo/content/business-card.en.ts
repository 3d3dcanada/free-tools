import type { ToolGuide } from "../guide";
export default {
  slug: "business-card",
  locale: "en",
  title: "Free Business Card Maker: Print-Ready PDF, 17 Designs",
  description:
    "Pick one of 17 designs, type your details, download a two-sided PDF ready for the printer, or a sheet of 10 to print at home. Free, no watermark.",
  name: "Free Business Card Maker",
  headline: "Make a good introduction.",
  summary: "Design both sides, add a code, and download a file a print shop can use.",
  answer:
    "Make a two-sided business card for free. Type your details once, pick one of 17 designs, and download a PDF for a print shop or a sheet of ten to print at home. There is no watermark, and nothing is uploaded unless you ask for it.",
  steps: [
    "Pick the size first: 3.5 by 2 inches for Canada and the United States, or 85 by 55 mm for most of Europe. Then pick one of the 17 designs.",
    "Type your name, what you do, your business and how to reach you, once. They fill both sides of every design, so you can switch designs and compare. Drop in a logo or a photo where you want it.",
    "Choose what the QR code holds: your website or your contact card. The download window warns you when words sit too close to the cut, or when the code is too small or too pale to scan.",
    "Download the print PDF for a print shop, or the sheet of ten for your own printer. Print one, hold it, scan the code, and order the rest after that.",
  ],
  sections: [
    {
      heading: "What to put on a business card",
      paragraphs: [
        "Your name, what you do, and one good way to reach you. For most people that is enough. Give the name the biggest letters, because that is what somebody looks for when they find the card a week later. A website earns its line too: you can change the page long after the cards are printed.",
        "Use the back for something people can use, like the code, your opening hours or a blank line for an appointment. A long list of services and social accounts makes every line smaller, and then the phone number is hard to read. Check the design with your own name and its accents, because a long name can need a different design than the sample.",
      ],
    },
    {
      heading: "The numbers a print shop asks for",
      paragraphs: [
        "The size is 3.5 by 2 inches or 85 by 55 mm. The bleed is 3 mm of colour past the edge, so a cut that lands a little off leaves no white line. The safe line is 1/8 of an inch inside the edge: keep words and codes inside it. The picture is 300 dots to the inch. The print PDF is made to those numbers, with crop marks, and the front and back are its two pages.",
        "Keep the smallest line at 8 points or bigger. The maker tells you when a photo falls under 150 dots to the inch, because it will look soft on paper. The file uses screen colours (RGB). The shop turns them into ink, and a bright blue or green can come out duller, so ask to see a proof.",
      ],
    },
    {
      heading: "How to print business cards at home",
      paragraphs: [
        "Download the sheet of ten. It has cut marks, and the backs are on page two. Cards of 3.5 by 2 inches go on Letter paper, and cards of 85 by 55 mm go on A4. Print at 100% size, on the heaviest card stock your printer’s manual allows, and flip on the long edge.",
        "Print one sheet first and hold it up to a window to see whether the two sides line up. The cards touch each other, so cut on the marks with a sharp knife and a steel ruler. If a dark colour runs to the edge of your design, a print shop gives a cleaner edge, because the home sheet has no bleed between the cards.",
      ],
    },
    {
      heading: "A website code, a contact code, or a tap",
      paragraphs: [
        "A website code opens a page, and you can change that page any time. A contact code holds your name and number inside the pattern itself. It needs no website, but it can never change once it is printed, and many details make the pattern dense. Print either one at least 15 mm wide, dark on light, with clear space around it.",
        "There is a third way. A plastic card with a small chip inside opens your details when a phone touches it, with no app. 3D3D makes those, and you can see yours in 3D before you order.",
      ],
    },
  ],
  comparison: [
    {
      name: "Adobe Express",
      detail: "Business-card templates within a broader design editor.",
      url: "https://www.adobe.com/express/create/business-card",
    },
  ],
  faqs: [
    {
      q: "Is this business card maker really free?",
      a: "Yes. All 17 designs, both sides and every kind of file are free, with no watermark. On 3d3d.ca you get one download a day, or as many as you like with a free account.",
    },
    {
      q: "What size is a business card?",
      a: "In Canada and the United States, 3.5 by 2 inches. In most of Europe, 85 by 55 mm. The shapes differ a little, so look at your design again after you switch.",
    },
    {
      q: "What files do I get?",
      a: "A print PDF with the front, the back, 3 mm of bleed and crop marks. A sheet of ten for your own printer. And each side as a PNG, a JPG or an SVG, for an email signature or a website.",
    },
    {
      q: "Can I print the cards at home?",
      a: "Yes. Use the sheet of ten: Letter paper for 3.5 by 2 inch cards, A4 for 85 by 55 mm. Print one two-sided test, flip on the long edge, and check that both sides line up before you print the rest.",
    },
    {
      q: "How big should the QR code be?",
      a: "At least 15 mm wide, dark on light. The maker warns you when it is smaller or too pale. Bigger is safer when the code holds a whole contact, so scan the printed card before you order a full set.",
    },
    {
      q: "What does it check before I download?",
      a: "It warns you when words sit outside the safe line, a photo frame is empty, a photo will print soft, or the code is small or pale. It never blocks the download.",
    },
    {
      q: "Can I change my details after the cards are printed?",
      a: "Not on the paper, and not in a contact code. Point the code at your website instead, and change the page when something changes.",
    },
    {
      q: "Can a business card open my details with a tap?",
      a: "Not a paper one from this maker. 3D3D also makes a plastic card with a chip inside: one tap opens your name, phone, email and website, with no app. The code on it works for phones that cannot read a chip.",
    },
  ],
  service: { label: "Want a card people tap? See yours in 3D", path: "/tap-card-maker" },
} satisfies ToolGuide;
