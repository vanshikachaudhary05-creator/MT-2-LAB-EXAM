# MT2-LABEXAM — Student Record Management Application

Solution for MT2 Lab Examination, Set E (Semester 3).

## Technologies
- Node.js and Express.js for Part A
- MongoDB / mongosh for Part B

## Project structure
```text
MT2-LABEXAM/
├── package.json
├── .gitignore
├── README.md
├── expressApp.js
├── students.mongodb.js
└── screenshots/
    └── mongodb-outputs/
```

## Part A — run the Express API
1. Install Node.js.
2. Open a terminal in this project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. The server runs at `http://localhost:4000`.

### Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Department welcome HTML |
| GET | `/about` | College and office timings HTML |
| GET | `/students` | All students as JSON |
| GET | `/students/count` | Total student count |
| GET | `/students/:id` | One student by ID |
| POST | `/students` | Add a student |
| PUT | `/students/:id` | Update student details; ID is unchanged |
| DELETE | `/students/:id` | Delete a student |

### Sample POST /students body
In Postman choose **Body → raw → JSON**:
```json
{
  "id": 4,
  "name": "Tanya Arora",
  "department": "IT",
  "city": "Delhi",
  "marks": 73,
  "attendance": 81
}
```

Test missing fields, marks outside 0–100, duplicate IDs, a missing student ID, an unknown route, and malformed JSON as well.

## Part B — MongoDB
1. Start your local MongoDB server, if using a local installation.
2. Open `mongosh` (or MongoDB Compass's embedded mongosh).
3. Execute the commands in `students.mongodb.js` in order. The initial `insertMany` setup must be run only once against a fresh `collegeDB`; do not rerun it on top of existing records because the `id` values are not unique-indexed by default and duplicate records may result.
4. Save screenshots of the output for Q5–Q9 in `screenshots/mongodb-outputs/`.

`students.mongodb.js` is a mongosh script; do not import it into the Express app.

## Screenshots to submit
Capture the running server, `/` and `/about` pages, Postman GET all, GET by ID, POST, PUT, DELETE, one error response, and MongoDB outputs for Q5–Q9. Put the images in `screenshots/`.

## GitHub submission
Create an empty GitHub repository named `MT2-LABEXAM`, then run:
```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"
git add expressApp.js
git commit -m "Add Express student records API"
git add students.mongodb.js
git commit -m "Add MongoDB queries"
git add README.md screenshots
git commit -m "Add documentation and screenshots"
git branch -M main
git remote add origin https://github.com/<your-username>/MT2-LABEXAM.git
git push -u origin main
```

Replace `<your-username>` with your GitHub username. `package-lock.json` is created by `npm install`.
