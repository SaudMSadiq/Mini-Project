/**
 * Define the Course and Assignment concepts using the constructor functions
 */

// Assignment constructor
function Assignment (title, dueDate) {
    this.title = title;  // Store assignment title 
    this.dueDate = dueDate;  // Store the due date
}

// Add printAssignment to the prototype so all Assignment objects share it
Assignment.prototype.printAssignment = function () {
    // Print the assignment details using the required format
    console.log ('  Title: ' + this.title + '  | Due Date: ' + this.dueDate);
};

// Course constructor
function Course (courseName, instructor, creditHours, assignments) {
    this.courseName = courseName; // Name of the course
    this.instructor = instructor;  // Name of the instructor
    this.creditHours = creditHours;  // credit hours
    this.assignments = assignments || [];  // List of assignment objects
}

// This adds a function to Course that prints all its informaiton
Course.prototype.courseInfo = function() {
    // print the course details
    console.log(
        'Course: ' +
        this.courseName + 
        ' | Instructor: ' +
        this.instructor +
        ' | Credit hours: ' +
        this.creditHours
    );

    console.log ('Assignments >>>');  // label for listing assignments
    // Go through each assignment and print it
    for (let a of this.assginments) {
        a.printAssignment();
    }
};

// create the objects using the constructor functions
const a1 = new Assignment ('Project Proposal', 'Jan 15');
const a2 = new Assignment ('Midterm Report', 'Feb 20');
const a3 = new Assignment ('Final Report', 'Mar 30');
const a4 = new Assignment ('Presentation', 'Apr 10');

let c1 = new Course ('Software Engineering', 'Dr.Pepper', 3, [a1, a2]);
let c2 = new Course ('Data Science', 'Dr. Evil', 6, [a3, a4]);

c1.courseInfo();
c2.courseInfo();

