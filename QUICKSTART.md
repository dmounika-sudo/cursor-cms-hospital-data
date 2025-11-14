# Quick Start Guide

## Running the Application

1. Open a terminal in the project directory

2. Install dependencies (first time only):
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

4. Open your browser and go to: **http://localhost:3001**

5. Try searching:
   - Country: **USA**
   - City: **MIAMI**
   - Click **Search**

## What You'll See

The application will display hospital cards with:
- Hospital name and full address
- Phone number and county
- Hospital type and ownership
- Emergency services status
- Overall rating (stars)
- Quality measures (mortality, safety, readmission)
- Birthing friendly designation

## Troubleshooting

**Port already in use?**
- The server runs on port 3001
- If you see an error, make sure no other application is using this port

**No results found?**
- Make sure you're using valid US state codes (CA, NY, TX, etc.)
- City names should match the official hospital records
- Try searching by state only first

**API errors?**
- The application requires internet connection
- CMS API must be accessible
- Check the server console for detailed error messages

## Example Searches

| Country | City | Expected Results |
|---------|------|------------------|
| USA | LOS ANGELES | ~19 hospitals |
| USA | NEW YORK | ~16 hospitals |
| USA | MIAMI | ~14 hospitals |
| USA | HOUSTON | ~40+ hospitals |

Enjoy exploring hospital data!
