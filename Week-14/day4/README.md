# Day 4 — File Uploads, PDF Reports & Excel Export

## Topics Covered

### 1. File Uploads

- Uploading images and PDF documents.
- Handling multipart/form-data.
- Using Multer in Node.js and Express.
- Validating file types and extensions.
- Setting maximum file size limits.
- Handling invalid file uploads.

### 2. File Storage

**Local Disk**

- Stores uploaded files on the application server.
- Easy to configure and suitable for development.
- Files can be lost if the server or storage is removed.

**Object Storage**

- Stores files separately from the application server.
- Suitable for large-scale applications.
- Examples: AWS S3, Cloudinary and Azure Blob Storage.

### 3. PDF Reports

- Generating PDF documents dynamically.
- Creating downloadable reports.
- Adding headings, tables and record details.
- Using PDFKit in Node.js.

### 4. Excel / CSV Export

- Exporting database records.
- Generating Excel files using ExcelJS.
- Generating CSV files.
- Downloading reports from the application.

## Hands-on Project: Record Attachment Manager

### Project Features

- Add a new record.
- Upload an image or PDF attachment.
- Validate file type and size.
- Store uploaded files locally.
- Display uploaded attachments.
- Download attachments.
- Export records to Excel.

### Technologies

- Node.js
- Express.js
- Multer
- ExcelJS
- PDFKit
- HTML
- CSS
- JavaScript

### Suggested Project Structure

```text
day-4-file-management/
│
├── uploads/
├── exports/
├── server.js
├── index.html
├── package.json
└── README.md
```
