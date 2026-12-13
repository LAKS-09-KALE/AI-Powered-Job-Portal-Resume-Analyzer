
const pdf = require("pdf-parse");
const fs = require("fs");

const extractTextFromResume = async (
  filePathOrBuffer,
  mimetype = "application/pdf"
) => {
  try {
    let buffer;

    // Get PDF buffer
    if (Buffer.isBuffer(filePathOrBuffer)) {
      buffer = filePathOrBuffer;
    } else if (typeof filePathOrBuffer === "string") {
      buffer = await fs.promises.readFile(filePathOrBuffer);
    } else {
      throw new Error("Invalid resume file.");
    }

    if (!buffer || buffer.length === 0) {
      throw new Error("Resume file is empty.");
    }

    let extractedText = "";

    // Extract text from PDF
    if (mimetype === "application/pdf") {
      const pdfData = await pdf(buffer);
      extractedText = pdfData.text || "";
    } else if (mimetype === "text/plain") {
      extractedText = buffer.toString("utf8");
    } else {
      throw new Error("Only PDF or TXT files are supported.");
    }

    // Clean extracted text
    const cleanedText = extractedText
      .replace(/\r\n?/g, "\n")
      .replace(/\t/g, " ")
      .replace(/[ ]{2,}/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (cleanedText.length < 50) {
      throw new Error(
        "Could not extract enough text. The PDF may be scanned or image-based."
      );
    }

    return cleanedText;
  } catch (error) {
    console.error("Resume Parser Error:", error.message);
    throw error;
  }
};

module.exports = {
  extractTextFromResume,
};
