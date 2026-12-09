// Builds the survey from docs/ux/survey.md as a Google Form with a linked response Sheet.
// Run once from script.google.com (function createSurvey). Kept here so the form can be rebuilt.

function createSurvey() {
  const form = FormApp.create('Crypto tracking — 3 minute survey')
    .setDescription(
      'Main ek product designer hoon aur samajhna chahta hoon ki log apne crypto ko kaise track karte hain. ' +
        '3 minute lagenge. Hum koi amount, wallet ya login detail nahi poochenge. Koi sahi ya galat jawab nahi hai.',
    )
    .setCollectEmail(false)
    .setLimitOneResponsePerUser(false) // no Google sign-in needed to answer
    .setAllowResponseEdits(false)
    .setProgressBar(true)
    .setConfirmationMessage('Bahut shukriya! 🙏 Aapke jawab se humein bahut help milegi.');

  // Q1 screener: "Kabhi nahi thi" ends the form.
  const q1 = form.addMultipleChoiceItem().setTitle('Q1. Kya aapke paas abhi koi cryptocurrency hai?').setRequired(true);
  const main = form.addPageBreakItem().setTitle('Aapka crypto aur tracking');
  q1.setChoices([
    q1.createChoice('Haan', main),
    q1.createChoice('Pehle thi, ab nahi', main),
    q1.createChoice('Kabhi nahi thi', FormApp.PageNavigationType.SUBMIT),
  ]);

  const single = (title, choices) => form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices);

  single('Q2. Aap crypto me kitne time se invest kar rahe ho?', [
    '6 mahine se kam',
    '6 mahine – 2 saal',
    '2 – 4 saal',
    '4 saal se zyada',
  ]);
  single('Q3. Aapka crypto kitni jagah pe hai (exchanges + wallets milake)?', ['1', '2', '3–4', '5 ya zyada', 'Pata nahi']);
  form
    .addCheckboxItem()
    .setTitle('Q4. Aap abhi apne crypto ko kaise track karte ho?')
    .setHelpText('Jitne laagu hon, sab chuno.')
    .setChoiceValues([
      'Exchange ki apni app/website',
      'Spreadsheet (Excel / Google Sheets)',
      'Portfolio tracker app (jaise CoinGecko, CoinStats, CoinMarketCap, KoinX)',
      'Notes app / diary / screenshots',
      'Track nahi karta',
    ])
    .showOtherOption(true);
  single('Q5. Aap apna portfolio kitni baar check karte ho?', [
    'Din me kai baar',
    'Roz ek baar',
    'Hafte me kuch baar',
    'Mahine me kuch baar',
    'Bahut kam',
  ]);
  single('Q6. Profit/loss sochte waqt aap kis currency me sochte ho?', [
    'Indian Rupee (₹)',
    'US Dollar ($)',
    'Dono',
    'Profit/loss track nahi karta',
  ]);
  form
    .addCheckboxItem()
    .setTitle('Q7. Portfolio check karte waqt aapke liye sabse zaroori kya hai?')
    .setHelpText('Zyada se zyada 2 chuno.')
    .setChoiceValues([
      'Total value abhi kitni hai',
      'Total profit ya loss',
      'Har coin ka profit ya loss',
      'Aaj (24 ghante) me kitna badla',
      'Kaunsa coin portfolio ka kitna hissa hai',
      'Tax ke liye record',
    ])
    .setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(2).build());
  single('Q8. Aapne kabhi koi tracking tool (app ya spreadsheet) use karna shuru karke chhoda hai?', [
    'Haan',
    'Nahi, jo use karta hoon wahi chal raha hai',
    'Nahi, kabhi try hi nahi kiya',
  ]);
  form
    .addParagraphTextItem()
    .setTitle(
      'Q9. Pichhli baar jab aapne apna crypto check kiya, wo experience kaisa tha? Kya accha laga, kya mushkil laga?',
    );
  form.addParagraphTextItem().setTitle('Q10. Aapne koi tracking tool chhoda ya kabhi use nahi kiya — to kyun?');

  // Opt-in: "Haan" shows the contact page, "Nahi" submits.
  const optIn = form
    .addMultipleChoiceItem()
    .setTitle('Kya aap 20 minute ki call pe apna experience share karna chahoge?')
    .setRequired(true);
  const contact = form.addPageBreakItem().setTitle('Contact');
  form
    .addTextItem()
    .setTitle('WhatsApp number ya email')
    .setHelpText('Sirf call schedule karne ke liye. Kisi aur ke saath share nahi hoga.')
    .setRequired(true);
  optIn.setChoices([optIn.createChoice('Haan', contact), optIn.createChoice('Nahi', FormApp.PageNavigationType.SUBMIT)]);

  const sheet = SpreadsheetApp.create('Crypto tracking survey — responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('Public link: ' + form.getPublishedUrl());
  Logger.log('Edit link: ' + form.getEditUrl());
  Logger.log('Sheet: ' + sheet.getUrl());
}
