package com.loan.system.service;

import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import com.loan.system.model.RiskCategory;
import org.springframework.stereotype.Service;
import java.io.IOException;
import java.time.LocalDate;

@Service
public class PDFGeneratorService {

    private static final String PDF_DIR =
            "src/main/resources/sanction-letters/";

    public String generateSanctionLetter(
            String fullName,
            String email,
            String panNumber,
            Double loanAmount,
            Double emiAmount,
            Integer tenureMonths,
            Integer cibilScore,
            RiskCategory riskCategory) throws IOException {

        String fileName = PDF_DIR + "sanction_" +
                panNumber + "_" +
                System.currentTimeMillis() + ".pdf";

        PdfWriter writer = new PdfWriter(fileName);
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf);

        document.add(new Paragraph("LOAN SANCTION LETTER")
                .setFontSize(20).setBold()
                .setTextAlignment(TextAlignment.CENTER)
                .setFontColor(ColorConstants.DARK_GRAY));

        document.add(new Paragraph("TrustLine Finance | Mumbai, India")
                .setFontSize(10)
                .setTextAlignment(TextAlignment.CENTER));

        document.add(new Paragraph(" "));

        document.add(new Paragraph("Date: " + LocalDate.now())
                .setTextAlignment(TextAlignment.RIGHT));

        document.add(new Paragraph(" "));

        document.add(new Paragraph("Dear " + fullName + ",")
                .setFontSize(12));

        document.add(new Paragraph(
                "We are pleased to inform you that your loan " +
                        "application has been APPROVED. " +
                        "Below are the details of your sanctioned loan:")
                .setFontSize(11));

        document.add(new Paragraph(" "));

        Table table = new Table(
                UnitValue.createPercentArray(new float[]{50, 50}))
                .setWidth(UnitValue.createPercentValue(100));

        addTableRow(table, "Applicant Name", fullName);
        addTableRow(table, "Email", email);
        addTableRow(table, "PAN Number", panNumber);
        addTableRow(table, "Loan Amount", "Rs. " + loanAmount);
        addTableRow(table, "Interest Rate", "12% per annum");
        addTableRow(table, "Tenure", tenureMonths + " months");
        addTableRow(table, "Monthly EMI", "Rs. " + emiAmount);
        addTableRow(table, "Total Repayment",
                "Rs. " + Math.round(emiAmount * tenureMonths));
        addTableRow(table, "CIBIL Score", String.valueOf(cibilScore));
        addTableRow(table, "Risk Category", riskCategory.name());

        document.add(table);
        document.add(new Paragraph(" "));

        document.add(new Paragraph("Terms & Conditions:")
                .setBold().setFontSize(12));

        document.add(new Paragraph(
                "1. EMI must be paid on or before 5th of every month.\n" +
                        "2. Late payment will attract a penalty of 2% per month.\n" +
                        "3. Loan can be foreclosed after 6 months with 3% charge.\n" +
                        "4. This letter is valid for 30 days from date of issue.")
                .setFontSize(10));

        document.add(new Paragraph(" "));

        document.add(new Paragraph("Authorized Signatory")
                .setBold()
                .setTextAlignment(TextAlignment.RIGHT));

        document.add(new Paragraph("TrustLine Finance")
                .setTextAlignment(TextAlignment.RIGHT));

        document.close();
        return fileName;
    }

    private void addTableRow(Table table, String label, String value) {
        table.addCell(new Paragraph(label).setBold());
        table.addCell(new Paragraph(value));
    }
}