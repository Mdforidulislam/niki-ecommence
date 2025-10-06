const fs = require('fs');
const path = require('path');
const handlebars = require('handlebars');
const puppeteer = require('puppeteer');

const invoiceData = {
  items: [
    {
      date: '2025/05/28',
      orderId: '81000007',
      productName: 'Wakouji Herb Tea (24x310ml)',
      janCode: '98260011159852',
      expiry: '2027/06/18',
      boxes: 19,
      pieces: 456,
      unit: 'Cans',
      unitPrice: '¥65.00',
      amount: '¥65.00',
    },
    {
      date: '2025/05/28',
      orderId: '81000008',
      productName: 'Wakouji Herb Tea (24x310ml)',
      janCode: '98260011159852',
      expiry: '2027/06/18',
      boxes: 19,
      pieces: 456,
      unit: 'Cans',
      unitPrice: '¥65.00',
      amount: '¥65.00',
    },
    // Add more items if you want
  ],
  totalBoxes: 133,
  totalPieces: 3192,
  subtotal: '¥355,680',
  tax: '¥28,454',
  total: '¥384,134',
};

async function generatePDF(invoiceData) {
  try {
    const templatePath = path.join(__dirname,"src", 'utils/invoice.template.html');
    const htmlTemplate = fs.readFileSync(templatePath, 'utf8');
    const compileTemplate = handlebars.compile(htmlTemplate);
    const finalHtml = compileTemplate(invoiceData);

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setContent(finalHtml, {
      waitUntil: 'networkidle0',
    });

    const outputPath = path.join(__dirname,'invoice.pdf');
    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '20px', bottom: '20px' },
    });

    await browser.close();
    console.log('✅ PDF generated:', outputPath);
  } catch (error) {
    console.error('❌ Failed to generate PDF:', error);
  }
}

generatePDF();
