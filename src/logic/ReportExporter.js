import jsPDF from 'jspdf';

/**
 * Generates a professional PDF report from an interview record.
 * @param {Object} record - The full interview record {profile, report, timestamp}
 */
export const generateProfessionalPDF = (record) => {
    const student = record; // Renaming for internal compatibility with existing logic
    const doc = new jsPDF();

    // 1. Sleek Header
    doc.setFillColor(10, 25, 47);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("ShriTEK Innovations", 20, 20);
    doc.setFontSize(14);
    doc.text("Professional Mock Assessment Report", 20, 30);

    // 2. Profile Section
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text(`Name: ${student.profile.name}`, 20, 60);
    doc.text(`USN: ${student.profile.usn}`, 20, 70);
    doc.text(`Branch: ${student.profile.branch}`, 20, 80);
    doc.text(`Semester: ${student.profile.semester}`, 20, 90);
    doc.text(`Type: ${student.profile.type}`, 120, 60);
    doc.text(`Date: ${new Date(student.timestamp).toLocaleDateString()}`, 120, 70);

    // 3. Final Score Callout
    doc.setFillColor(240, 240, 240);
    doc.rect(20, 105, 170, 30, 'F');
    doc.setFontSize(16);
    doc.text("Overall Performance", 30, 125);
    doc.setFontSize(24);
    doc.setTextColor(16, 185, 129); // Professional Green
    doc.text(`${student.report.overall}/10`, 150, 125);

    // 4. Detailed Breakdown Section
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Questions & Response Analysis", 20, 150);
    doc.setLineWidth(0.5);
    doc.line(20, 152, 190, 152);

    let yPos = 160;

    if (student.report.qa_log && student.report.qa_log.length > 0) {
        student.report.qa_log.forEach((log, index) => {
            if (yPos > 260) {
                doc.addPage();
                yPos = 20;
            }

            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(`Q${index + 1}: ${log.question}`, 20, yPos);

            yPos += 7;
            doc.setFontSize(11);
            doc.setTextColor(0, 0, 0);
            const splitAnswer = doc.splitTextToSize(log.answer || "No response recorded", 170);
            doc.text(splitAnswer, 20, yPos);

            yPos += (splitAnswer.length * 5) + 5;
            doc.setFontSize(10);
            doc.setTextColor(16, 185, 129);
            doc.text(`AI Logic Score: ${log.score}/10`, 20, yPos);

            yPos += 12;
        });
    }

    // 5. Strategic Feedback
    if (student.report.detailedFeedback) {
        if (yPos > 210) {
            doc.addPage();
            yPos = 20;
        }

        doc.setFontSize(16);
        doc.setTextColor(10, 25, 47);
        doc.text("AI Strategic Feedback", 20, yPos);
        yPos += 10;

        const categories = [
            { label: 'Technical Proficiency', data: student.report.detailedFeedback.technical },
            { label: 'Communication Strategy', data: student.report.detailedFeedback.communication },
            { label: 'Behavioral Insights', data: student.report.detailedFeedback.behavioral }
        ];

        categories.forEach(cat => {
            if (yPos > 260) {
                doc.addPage();
                yPos = 20;
            }
            doc.setFontSize(12);
            doc.setTextColor(30, 60, 100);
            doc.text(cat.label, 20, yPos);
            yPos += 7;
            doc.setFontSize(10);
            doc.setTextColor(80, 80, 80);
            cat.data.forEach(s => {
                const splitS = doc.splitTextToSize(`• ${s}`, 170);
                doc.text(splitS, 25, yPos);
                yPos += (splitS.length * 5) + 2;
            });
            yPos += 8;
        });
    }

    // 6. Footer on last page
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`© 2026 ShriTEK Innovations Assessment Portfolio - Generated on ${new Date().toLocaleString()}`, 20, 285);

    doc.save(`${student.profile.name || 'Student'}_ShriTEK_Assessment.pdf`);
};

// Keeping original export for backward compatibility during transition if needed
export const exportToPDF = generateProfessionalPDF;

