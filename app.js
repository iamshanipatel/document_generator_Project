// app.js
const express = require('express');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require("path")
const cors = require('cors')
const app = express();
const port = 3000;
app.use(express.json());
app.use(cors());  

app.post('/generate_document', (req, res) => {
  // Get data from the request body
  const { title, content } = req.body;
  console.log("title=>", title, "content=>", content)

  // Create a new PDF document
  const doc = new PDFDocument();
// console.log("doc=>", doc)
  // Set response headers
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${title}.pdf`);

  // Pipe the PDF to the response
  doc.pipe(res);

  
  doc.fontSize(15).text(title, { align: 'center' });
  doc.moveDown(1); 
  doc.fontSize(11).text(content);

  doc.end();
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


