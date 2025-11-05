# JSON to CSV Converter - Next.js Application

A complete Next.js clone of convertcsv.com's JSON to CSV converter with mock backend functionality.

## Features

### Input Methods
- **Direct Text Input**: Paste JSON data directly into the textarea
- **File Upload**: Upload JSON files from your computer
- **URL Fetch**: Fetch JSON data from any public URL

### Supported JSON Formats
- Array of objects: `[{"name":"John"},{"name":"Jane"}]`
- Single object: `{"name":"John","age":30}`
- Object with array property: `{"data":[{...}]}`
- JSONLines/MongoDB format
- Custom array paths using dot notation (e.g., `response.data.users`)

### Conversion Options
- **Field Separators**: Comma, Semicolon, Colon, Bar, Tab, or Custom
- **Output Options**:
  - Include/exclude header row
  - Suppress line breaks in fields
  - Force quotes around values
  - Prevent array upgrade
  - Pivot data (transpose rows and columns)
- **Advanced Options**:
  - Date formatting (Moment.js syntax)
  - Custom array path specification
  - File encoding selection (UTF-8, UTF-16, ISO-8859-1, Windows-1252, ASCII)
  - End of line options (LF Unix, CRLF Windows)

### Results
- CSV preview in textarea
- Row and column count display
- Copy to clipboard functionality
- Download as CSV file

## Technology Stack

- **Framework**: Next.js 14.2.20 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **CSV Processing**: PapaParse
- **Date Formatting**: Moment.js
- **File Handling**: iconv-lite, jschardet

## Project Structure

```
json-to-csv-converter/
├── app/
│   ├── api/
│   │   ├── convert/route.ts      # JSON to CSV conversion endpoint
│   │   ├── download/route.ts     # File download endpoint
│   │   ├── fetch-url/route.ts    # URL fetching endpoint
│   │   └── upload/route.ts       # File upload endpoint
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ConverterForm.tsx         # Main converter UI
│   ├── Header.tsx                # Navigation header
│   └── Footer.tsx                # Footer component
├── lib/
│   └── converter.ts              # Core conversion logic
├── data/                         # Temporary storage for conversions
├── public/
│   └── downloads/                # Temporary download files
└── package.json
```

## Installation

### Prerequisites
- Node.js 18.x or higher (for Next.js 14)
- pnpm (recommended) or npm

### Setup

1. Navigate to project directory:
```bash
cd json-to-csv-converter
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
pnpm build
# or
npm run build
```

## Run Production Server

```bash
pnpm start
# or
npm start
```

## Deployment

### Option 1: Vercel (Recommended for Next.js)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
cd json-to-csv-converter
vercel
```

3. Follow the prompts to complete deployment

### Option 2: Docker

1. Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

2. Build and run:
```bash
docker build -t json-to-csv-converter .
docker run -p 3000:3000 json-to-csv-converter
```

### Option 3: Traditional Hosting

1. Build the application:
```bash
npm run build
```

2. Copy these files to your server:
   - `.next/` directory
   - `node_modules/` directory
   - `package.json`
   - `public/` directory
   - `data/` directory (create if doesn't exist)

3. On the server, run:
```bash
npm start
```

## API Endpoints

### POST /api/convert
Convert JSON to CSV

**Request Body**:
```json
{
  "jsonData": "[{\"name\":\"John\",\"age\":30}]",
  "options": {
    "fieldSeparator": "comma",
    "includeHeader": true,
    "suppressLineBreaks": false,
    "forceQuotes": false,
    "preventArrayUpgrade": false,
    "pivotData": false,
    "encoding": "UTF-8",
    "endOfLine": "LF"
  }
}
```

**Response**:
```json
{
  "success": true,
  "csv": "name,age\nJohn,30",
  "filename": "conversion_1234567890.csv",
  "rowCount": 1,
  "columnCount": 2
}
```

### POST /api/upload
Upload and validate JSON file

**Request**: FormData with `file` field

**Response**:
```json
{
  "success": true,
  "content": "[{\"name\":\"John\"}]",
  "filename": "data.json",
  "size": 1024
}
```

### POST /api/fetch-url
Fetch JSON from URL

**Request Body**:
```json
{
  "url": "https://api.example.com/data.json"
}
```

**Response**:
```json
{
  "success": true,
  "content": "[{\"name\":\"John\"}]"
}
```

### GET /api/download?filename=conversion_xxx.csv
Download CSV file

**Response**: CSV file download

## Mock Backend Implementation

The application uses Next.js API routes as a mock backend:

- **File Storage**: Temporary JSON files stored in `/data` directory
- **Auto-cleanup**: Downloaded files are automatically deleted after 1 second
- **Security**: Path traversal protection implemented
- **Error Handling**: Comprehensive error messages for debugging

## Testing

The application has been comprehensively tested:

- All input methods (text, file, URL) - PASSED
- All conversion options - PASSED
- Error handling - PASSED
- JSON to CSV conversion accuracy - PASSED
- Download functionality - PASSED
- Responsive design - PASSED

See `test-progress.md` for detailed testing report.

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- This is a mock backend implementation using JSON files for temporary storage
- For production use with high traffic, consider:
  - Using a database for conversion history
  - Implementing user accounts and authentication
  - Adding rate limiting
  - Using cloud storage for temporary files
  - Implementing analytics

## License

This is a demonstration project created for educational purposes.

## Acknowledgments

- Original design inspired by convertcsv.com
- Built with Next.js, React, and Tailwind CSS
- CSV processing by PapaParse
- Date formatting by Moment.js
