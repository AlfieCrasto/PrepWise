# PrepWise Open Data — UK GCSE Exam Timetables

Verified, structured exam timetable data for UK GCSEs across AQA, Edexcel, and OCR. Sourced from official board PDFs.

## Files

| File | Coverage | Last verified |
|---|---|---|
| `2026-gcse-exam-schedule.json` | AQA, Edexcel, OCR — Summer 2026 GCSE timetable, full subject coverage | 2026-05-22 |

## Schema

Each exam is a record:

```json
{
  "date": "2026-06-02",
  "day_of_week": "Tuesday",
  "time": "AM",
  "board": "AQA",
  "subject": "Physics",
  "paper": "Paper 1",
  "paper_code": "8463/1",
  "tier": "F&H",
  "duration_minutes": 105,
  "notes": ""
}
```

Field reference:

| Field | Type | Notes |
|---|---|---|
| `date` | ISO date (`YYYY-MM-DD`) | Always UK date |
| `day_of_week` | string | Monday–Friday |
| `time` | `"AM"` or `"PM"` | Morning or afternoon session |
| `board` | string | `"AQA"`, `"Edexcel"`, `"OCR"` |
| `subject` | string | Subject name as on the board's official paper |
| `paper` | string | e.g. `"Paper 1"`, `"Paper 2"`, `"Component 1"` |
| `paper_code` | string | The board's paper code (e.g. `8463/1`, `1PH0/1`, `J249/01`) |
| `tier` | string | `"F"` (Foundation), `"H"` (Higher), `"F&H"` (both), or `""` (untiered) |
| `duration_minutes` | integer | Exam duration |
| `notes` | string | Any clarification (e.g. combined-science variants) |

## Sources

All data verified against official board PDFs accessed 2026-05-22:

- **AQA**: [Exam timetable May/June 2026 GCSE (PDF)](https://www.aqa.org.uk/files/be923e70-c72d-4c0d-a4e7-6ebef3a27d4d/c5e9f9bae7272b1b48a42130fc04d77f6dd0d5b5.pdf)
- **Pearson Edexcel**: [Pearson Edexcel GCSE Summer 2026 Examination Timetable FINAL (PDF)](https://qualifications.pearson.com/content/dam/pdf/Support/Examination-timetables-for-UK-Edexcel-GCSE/gcse-summer-2026-final.pdf)
- **OCR**: [GCSE and Cambridge Nationals Final Examination Timetable June 2026 (PDF)](https://www.ocr.org.uk/Images/735057-june-2026-final-exam-timetable-gcse-and-cambridge-nationals.pdf)

## Spotted an error?

Open an issue with the source URL + the corrected entry. We update on confirmation.

## Usage examples

### Find all papers on a specific date

```js
import schedule from './2026-gcse-exam-schedule.json';

const papers = schedule.exams.filter(e => e.date === '2026-06-02');
// → Physics Paper 1 + Combined Science Physics 1 across all 3 boards + ~10 PM language papers
```

### Find all upcoming papers for a board

```js
const today = new Date().toISOString().slice(0, 10);
const upcomingAQA = schedule.exams
  .filter(e => e.board === 'AQA' && e.date >= today)
  .sort((a, b) => a.date.localeCompare(b.date));
```

### Find all papers for a subject across boards

```js
const allPhysics = schedule.exams.filter(e => e.subject === 'Physics');
```

## License

This data is published under Creative Commons Attribution 4.0 (CC BY 4.0). Use it freely. Attribution: "PrepWise (https://prepwise.uk) — GCSE exam timetable data, sourced from official AQA / Edexcel / OCR PDFs."
