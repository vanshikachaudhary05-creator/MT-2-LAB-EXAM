/*
  MT2 Lab Examination - Set E
  Run these commands in mongosh, in order.
  This file is a mongosh script, not part of the Express server.
*/

// Initial setup: run this setup block only once.
use collegeDB

db.students.insertMany([
  { id: 1, name: "Aarav Mehta", department: "CSE", city: "Delhi", marks: 78, attendance: 85 },
  { id: 2, name: "Neha Singh", department: "IT", city: "Noida", marks: 91, attendance: 92 },
  { id: 3, name: "Rohan Gupta", department: "CSE", city: "Gurugram", marks: 54, attendance: 60 },
  { id: 4, name: "Simran Kaur", department: "ECE", city: "Delhi", marks: 67, attendance: 74 },
  { id: 5, name: "Vikram Rao", department: "IT", city: "Delhi", marks: 45, attendance: 55 },
  { id: 6, name: "Isha Jain", department: "ECE", city: "Noida", marks: 88, attendance: 90 }
]);

// Q5. New admission: insert Kabir, then display all IT students.
db.students.insertOne({
  id: 7,
  name: "Kabir Anand",
  department: "IT",
  city: "Delhi",
  marks: 72,
  attendance: 80
});

db.students.find({ department: "IT" });

// Q6. Marks search: 60 and 90 are included.
db.students.find(
  { marks: { $gte: 60, $lte: 90 } },
  { _id: 0, name: 1, marks: 1 }
);

// Q7. CSE and ECE students with attendance >= 70, highest marks first.
db.students.find({
  department: { $in: ["CSE", "ECE"] },
  attendance: { $gte: 70 }
}).sort({ marks: -1 });

// Q8. Add 5 marks to every IT student.
db.students.updateMany(
  { department: "IT" },
  { $inc: { marks: 5 } }
);

// Add "topper" to student id 2 without creating duplicate skills.
db.students.updateOne(
  { id: 2 },
  { $addToSet: { skills: "topper" } }
);

// Q9. One ordered bulkWrite call. Operations execute in the listed order.
db.students.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: "Ananya Sharma",
        department: "CSE",
        city: "Ghaziabad",
        marks: 82,
        attendance: 88
      }
    }
  },
  {
    updateOne: {
      filter: { id: 3 },
      update: { $inc: { marks: 10 } }
    }
  },
  {
    updateOne: {
      filter: { id: 15 },
      update: { $set: { marks: 60 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { attendance: { $lt: 60 } }
    }
  }
]);

// Optional final check of remaining records.
db.students.find().sort({ id: 1 });
