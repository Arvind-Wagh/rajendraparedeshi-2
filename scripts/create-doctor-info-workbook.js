const ExcelJS = require('exceljs');

const groups = [
  ['Home', [
    ['What name and professional title should appear in the website logo?', 'Dr. Rajendrasingh Pardeshi — Please confirm the spelling and title.'],
    ['What logo file should we use?', 'Not available.'],
    ['What is your main specialty?', 'Not available.'],
    ['What short tagline should appear beside your name?', 'Not available.'],
    ['What should the first hero heading and supporting sentence say?', 'Not available.'],
    ['What should the second hero heading and supporting sentence say?', 'Not available.'],
    ['What should each hero button say and link to?', 'Currently “Send an Enquiry” linking to the contact section. Please confirm.'],
    ['Which four verified numbers and labels, if any, may appear as counters?', 'Not available.'],
    ['What approved portrait should be used in the home page hero?', 'A portrait file is already in the project. Please confirm that it is current and approved for website use.'],
    ['What short introduction should appear below the hero?', 'Not available.']
  ]],
  ['About the Doctor', [
    ['What exact name should appear throughout the website?', 'Dr. Rajendrasingh Pardeshi. Please confirm.'],
    ['What degrees, registrations and professional titles may be listed?', 'Not available.'],
    ['What is your confirmed medical specialty?', 'Not available.'],
    ['What hospital or practice designation should be shown?', 'Not available.'],
    ['In what year did you start clinical practice?', 'Not available.'],
    ['What doctor-approved biography should we publish?', 'Not available.'],
    ['What short quote would you like to feature?', 'Not available.'],
    ['Which professional memberships, awards or achievements may be listed, with dates?', 'Not available. Please send only details you can verify.'],
    ['Which qualifications or achievements should not appear publicly?', 'Not available.'],
    ['Is the existing portrait approved for public website use, and what alt text should accompany it?', 'Portrait file available: assets/images/rajendrasingh_pardeshi.jpg. Please confirm permission and description.']
  ]],
  ['Services', [
    ['What is the name of service 1?', 'Not available.'], ['What is the doctor-approved description for service 1?', 'Not available.'],
    ['What is the name of service 2?', 'Not available.'], ['What is the doctor-approved description for service 2?', 'Not available.'],
    ['What is the name of service 3?', 'Not available.'], ['What is the doctor-approved description for service 3?', 'Not available.'],
    ['What is the name of service 4?', 'Not available.'], ['What is the doctor-approved description for service 4?', 'Not available.'],
    ['What is the name of service 5?', 'Not available.'], ['What is the doctor-approved description for service 5?', 'Not available.'],
    ['What is the name of service 6?', 'Not available.'], ['What is the doctor-approved description for service 6?', 'Not available.'],
    ['Which approved photo belongs with each service?', 'Not available.'],
    ['Which procedures, technologies or specialist services can be described, and what wording is approved?', 'Not available.'],
    ['Are there any sub-services, eligibility points or cautions patients should know?', 'Not available.']
  ]],
  ['Academic Profile', [
    ['What are the exact names of your degrees and awarding institutions?', 'Not available.'],
    ['What year did you complete each qualification?', 'Not available.'],
    ['What are your medical registration number and council?', 'Not available.'],
    ['Which teaching roles or academic appointments should be listed, with dates?', 'Not available.'],
    ['Which publications, presentations or research may be listed?', 'Not available.'],
    ['Can you provide links or copies to verify these academic details?', 'Not available.']
  ]],
  ['Blogs', [
    ['What is the title of blog article 1?', 'Not available.'], ['What date and author should appear for article 1?', 'Not available.'],
    ['What doctor-approved text and cover image should article 1 use?', 'Not available.'],
    ['What is the title of blog article 2?', 'Not available.'], ['What date and author should appear for article 2?', 'Not available.'],
    ['What doctor-approved text and cover image should article 2 use?', 'Not available.'],
    ['What is the title of blog article 3?', 'Not available.'], ['What date and author should appear for article 3?', 'Not available.'],
    ['What doctor-approved text and cover image should article 3 use?', 'Not available.'],
    ['Should any other educational topics be included?', 'Not available. All medical text must be reviewed before publication.']
  ]],
  ['FAQs', [
    ['What are the five most common questions patients ask?', 'Not available.'],
    ['What doctor-approved answer should appear for each question?', 'Not available.'],
    ['Are there any urgent symptoms or situations that need a specific instruction?', 'Not available. Please provide wording for clinical review.'],
    ['Which general medical disclaimer should accompany the answers?', 'Not available. Requires doctor and legal review.']
  ]],
  ['Testimonials', [
    ['May patient testimonials be published on the website?', 'No testimonials are currently included. Please confirm whether any may be used.'],
    ['For each approved testimonial, what exact text, patient name and location may be shown?', 'Not available. Obtain the patient’s written permission first.'],
    ['Can you provide a record of written consent for each testimonial?', 'Not available.'],
    ['Can you provide an approved patient photo/avatar, if one is to be used?', 'Not available.']
  ]],
  ['Gallery and Videos', [
    ['Which approved clinic, team or professional photos should appear in the gallery?', 'Project contains clinic_facility.jpg, menopause_clinic.jpg, rural_health.jpg, women_child.jpg and elderly_care.jpg. Please confirm ownership, accuracy and permission for each.'],
    ['What caption and date should accompany each approved gallery image?', 'Not available.'],
    ['Which three YouTube videos should be embedded or linked?', 'Not available.'],
    ['Can you provide final video URLs, titles and thumbnail permissions?', 'Not available.'],
    ['Is the existing clinic/facility imagery current and an accurate representation?', 'Images are present in the project. Please confirm.']
  ]],
  ['Contact and Appointments', [
    ['What is the current practice address and postal code?', 'Not available. The project lists Chhatrapati Sambhajinagar, Maharashtra. Please confirm the city; no street address is available.'],
    ['What telephone number should patients use for general enquiries?', 'Not available. A dummy number is currently shown.'],
    ['What emergency contact number should appear, if appropriate?', 'Not available. A dummy number is currently shown.'],
    ['What practice email address should receive enquiries?', 'Not available.'],
    ['What WhatsApp number should be linked?', 'Not available. A dummy number is currently shown.'],
    ['What are the practice opening days and hours?', 'Not available.'],
    ['Does the practice accept appointment requests by phone or email, and what should the button say?', 'The website currently offers “Send an Enquiry” only. Appointment booking is not implemented. Please confirm the wording and destination.'],
    ['What map location or Google Maps link should be used?', 'Not available. The website currently has a labeled map placeholder.'],
    ['What publications or book details should the website feature, if any?', 'Not available. The publication block is a placeholder.']
  ]],
  ['Social Media Links', [
    ['What is the official Facebook page URL?', 'Not available.'], ['What is the official Instagram profile URL?', 'Not available.'],
    ['What is the official YouTube channel URL?', 'Not available.'], ['What is the official LinkedIn profile URL?', 'Not available.'],
    ['Are there other official social or clinic website links to include?', 'Not available.']
  ]],
  ['Legal (privacy policy and disclaimer)', [
    ['Who is the legal owner or operator of the website?', 'Not available.'],
    ['Which country or jurisdiction should the website terms refer to?', 'Not available.'],
    ['Does the practice use any analytics, advertising, map or video services that collect visitor data?', 'The current form opens an email draft and the static website does not store enquiry data. Hosting logs or third-party services need confirmation.'],
    ['What should the privacy policy say about hosting logs and data handled outside this website?', 'Not available. Requires legal review.'],
    ['What final wording should explain the optional phone/SMS/RCS/WhatsApp consent?', 'Current form says consent is optional to be contacted about the enquiry by phone, SMS, RCS or WhatsApp. Please confirm and have counsel review.'],
    ['What medical disclaimer should appear on the site?', 'Not available. Requires doctor and legal review.'],
    ['Who should patients contact about privacy questions?', 'Not available.'],
    ['Has a lawyer reviewed the privacy policy, terms and disclaimer?', 'Not available.']
  ]]
];

async function main() {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Doctor Information', { views: [{ state: 'frozen', ySplit: 1 }] });
  sheet.columns = [
    { key: 'no', width: 6 }, { key: 'section', width: 25 }, { key: 'needed', width: 52 },
    { key: 'current', width: 54 }, { key: 'documents', width: 38 }, { key: 'answer', width: 58 }, { key: 'status', width: 16 }
  ];
  sheet.addRow(['No.', 'Section', 'Information needed from the doctor', 'What we already have', 'Documents, photos or videos to send', "Doctor's answer", 'Status']);
  const header = sheet.getRow(1);
  header.height = 34;
  header.eachCell(cell => { cell.font = { bold: true, color: { argb: 'FF20252B' } }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7EAED' } }; cell.alignment = { vertical: 'middle', wrapText: true }; cell.border = { top: { style: 'thin', color: { argb: 'FFB7BDC3' } }, bottom: { style: 'thin', color: { argb: 'FF8D969F' } }, left: { style: 'thin', color: { argb: 'FFD3D7DB' } }, right: { style: 'thin', color: { argb: 'FFD3D7DB' } } }; });
  let n = 1;
  for (const [section, questions] of groups) {
    const sectionRow = sheet.addRow(['', section, '', '', '', '', '']);
    sectionRow.height = 22;
    sectionRow.getCell(2).font = { bold: true };
    sectionRow.getCell(2).alignment = { vertical: 'middle' };
    for (const [needed, current] of questions) {
      const row = sheet.addRow([n++, section, needed, current, '', '', 'Pending']);
      row.height = 44;
      row.eachCell({ includeEmpty: true }, cell => {
        cell.alignment = { vertical: 'top', wrapText: true };
        cell.border = { top: { style: 'thin', color: { argb: 'FFD3D7DB' } }, bottom: { style: 'thin', color: { argb: 'FFD3D7DB' } }, left: { style: 'thin', color: { argb: 'FFD3D7DB' } }, right: { style: 'thin', color: { argb: 'FFD3D7DB' } } };
      });
      row.getCell(6).protection = { locked: false };
      row.getCell(7).dataValidation = { type: 'list', allowBlank: false, formulae: ['"Pending,Received"'], showErrorMessage: true, errorTitle: 'Choose a status', error: 'Select Pending or Received.' };
    }
  }
  sheet.autoFilter = { from: 'A1', to: `G${sheet.rowCount}` };
  sheet.pageSetup = { paperSize: sheet.PAPERSIZE_A4, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.25, right: 0.25, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 } };
  sheet.properties.defaultRowHeight = 36;
  await workbook.xlsx.writeFile('Doctor-Information-Needed.xlsx');
  console.log(`Created ${sheet.rowCount} rows including ${n - 1} questions.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
