const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/students')
    .then(async() => {
        const Student = mongoose.model('Student',new mongoose.Schema({name: String,age: Number,city : String,course : String,marks : Number}),'students_data');

        //insert data
        await Student.insertMany([
            {name: "Manoj", age: 22, city: "Coimbatore", course: "Mern", marks: 78},
            {name: "Ragul", age: 25, city: "Chennai", course: "Java", marks: 66},
            {name: "Priya", age: 19, city: "Coimbatore", course: "Python", marks: 88},
            {name: "Karthik", age: 28, city: "Bangalore", course: "MERN", marks: 52},
            {name: "Divya", age: 21, city: "Coimbatore", course: "AI", marks: 91},
            {name: "Sneha", age: 18, city: "Chennai", course: "Python", marks: 73},
            {name: "Arjun", age: 24, city: "Hyderabad", course: "Java", marks: 35},
            {name: "Meena", age: 20, city: "Bangalore", course: "MERN", marks: 60},
            {name: "Santhosh", age: 23, city: "Bangalore", course: "AI", marks: 47},
            {name: "Kavya", age: 26, city: "Coimbatore", course: "Java", marks: 84}

        ]);
        console.log('Data inserted successfully');

        //Read data

        // 1. Find all students 
        const students = await Student.find();
        console.log('All Students:', students);
        //2. find only students from "Coimbatore"
        const coimbatoreStudents = await Student.find({city: "Coimbatore"});
        console.log('Students from Coimbatore:', coimbatoreStudents);
        //3. find students with age greater than or equal to 21
        const studentsAbove21 = await Student.find({age: {$gte: 21}});
        console.log('Students with age greater than or equal to 21:', studentsAbove21);
        //4. find students with marks greater than 80
        const studentsAbove80 = await Student.find({marks: {$gt: 80}});
        console.log('Students with marks greater than 80:', studentsAbove80);
        //5. find one student whose name is "Priya"
        const priya = await Student.findOne({name: "Priya"});
        console.log('Student named Priya:', priya);
        //6. find students enrolled in the "MERN" course
        const mernStudents = await Student.find({course: "MERN"});
        console.log('Students enrolled in MERN course:', mernStudents);
        //7. find students who are from "Chennai" and marks greater than or equal to 60
        const chennaiStudentsAbove60 = await Student.find({city: "Chennai", marks: {$gte: 60}});
        console.log('Students from Chennai with marks greater than or equal to 60:', chennaiStudentsAbove60);
        //8. find students who are from "Bangalore" or age less than 20
        const bangaloreOrBelow20 = await Student.find({$or: [{city: "Bangalore"}, {age: {$lt: 20}}]});
        console.log('Students from Bangalore or age less than 20:', bangaloreOrBelow20);

        //Sort / Limit / Projection

        //1. Sort students by age in ascending order
        const sortedByAge = await Student.find().sort({age: 1});
        console.log('Students sorted by age (ascending):', sortedByAge);
        //2. Sort students by marks in descending order
        const sortedByMarksDesc = await Student.find().sort({marks: -1});
        console.log('Students sorted by marks (descending):', sortedByMarksDesc);
        //3. print top 3 students with highest marks
        const top3Students = await Student.find().sort({marks: -1}).limit(3);
        console.log('Top 3 students with highest marks:', top3Students);
        //4. print youngest 2 students
        const youngest2Students = await Student.find().sort({age: 1}).limit(2);
        console.log('Youngest 2 students:', youngest2Students);
        //5. Print only name and city (hide _id) using projection
        const nameAndCity = await Student.find({}, {name: 1, city: 1, _id: 0});
        console.log('Name and City of all students:', nameAndCity);

        // Update data

        //1. Update "Karthik" city to "Hyderabad"
        const updatedStudent = await Student.updateOne({name: "Karthik"}, {$set: {city: "Hyderabad"}});
        console.log('Updated student:', updatedStudent);
        //2. Update "Sneha" marks to 80
        const updatedMarks = await Student.updateOne({name: "Sneha"}, {$set: {marks: 80}});
        console.log('Updated marks for Sneha:', updatedMarks);
        //3. Increase "Meena" marks by +10 (use $inc)
        const incrementedMarks = await Student.updateOne({name: "Meena"}, {$inc: {marks: 10}});
        console.log('Incremented marks for Meena:', incrementedMarks);
        //4. Update all Chennai students course to "MERN"
        const updatedChennaiStudents = await Student.updateMany({city: "Chennai"}, {$set: {course: "MERN"}});
        console.log('Updated course for Chennai students:', updatedChennaiStudents);
        //5. Add +5 marks to all Coimbatore students (use updateMany + $inc)
        const incrementedCoimbatoreMarks = await Student.updateMany({city: "Coimbatore"}, {$inc: {marks: 5}});
        console.log('Incremented marks for Coimbatore students:', incrementedCoimbatoreMarks);
        
        // Delete data
        //1. Delete student named "Arjun"
        const deletedArjun = await Student.deleteOne({name: "Arjun"});
        console.log('Deleted student Arjun:', deletedArjun);
        //2. Delete all students with marks less than 50
        const deletedLowMarks = await Student.deleteMany({marks: {$lt: 50}});
        console.log('Deleted students with marks less than 50:', deletedLowMarks);
        //3. Delete all students whose age is less than 20  
        const deletedYoungStudents = await Student.deleteMany({age: {$lt: 20}});
        console.log('Deleted students with age less than 20:', deletedYoungStudents);

        //Final data display

        const finalStudents = await Student.find();
        console.log('Final Students Data:', finalStudents);

        // Total Count of remaining students
        const totalCount = await Student.countDocuments();
        console.log('Total count of remaining students:', totalCount);

        mongoose.connection.close();
    })
    .catch((err) => {
        console.error('Failed to connect to MongoDB', err);
    });