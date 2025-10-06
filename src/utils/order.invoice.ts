import path from "path";
import fs from "fs";
import puppeteer from "puppeteer";
import handlebars from "handlebars";
import config from "../config";

export default async function generatePDF(invoiceData : any, metaData: { orderId: string, orderKey: string }, bankInfo:{
  accountName: string;
  accountNo:string;
  bankName: string;
  branchName: string;
  bankAddress: string
}) {
  try {

    // 1. Load and compile HTML template
    const templatePath = path.join(__dirname, "invoice.template.html");
    const htmlTemplate = fs.readFileSync(templatePath, "utf8");
    const compileTemplate = handlebars.compile(htmlTemplate);
    const finalHtml = compileTemplate({...invoiceData,...bankInfo,...metaData});

    // 2. Generate PDF using Puppeteer
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(finalHtml, { waitUntil: "networkidle0" });
    const filename = `invoice-${metaData.orderId}-${Date.now()}.pdf`;
    const outputPath = path.join(__dirname, `../../uploads/${filename}`);
    
    await page.pdf({
      path: outputPath,
      format: "A4",
      printBackground: true,
      margin: { top: "20px", bottom: "20px" },
    });

    await browser.close();

    const publicUrl = `${config.backend_image_url}/${filename}`;

    return publicUrl;
  } catch (error) {
    console.error("Failed to generate PDF:", error);
  }
}
