/**
 * Define the Course and Assignment concepts using the class notations
 */
class Assignment {
    contructor (title, dueDate) {
        this.title = title;  // Store the assignment name
        this.dueDate = dueDate;  // Store when the assignment is due
    }
    // This funcntion pritns the assignment details
    printAssignment() {
        console.log('  Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    }
}

class Course {
    constructor (courseName, instructor, creditHours, assignments = []) {
        this.courseName = courseName;  // Store the name of the course
        this.instructor = instructor;  // Store who teaaches the course
        this.creditHours = creditHours;  // Store the number of credit hours
        this.assignments = assignments;  // Store the list of assignments for this course
    }

    // This prints all information about the course
    courseInfo() {
        console.log (
            'Course: ' +
            this.courseName +
            ' | Instructor: ' +
            this.instructor + 
            ' | Credit HOurs: ' +
            this.creditHours
        );

        console.log ('Assignments >>>');  // Label before printing assignments
        for (let a of this.assignments) {
            a.printAssignment();  // loop through each assignment and print it
        }
    }
}
// create the objects using the classes
const a1 = new Assignment ('Project Proposal', 'Jan 15');
const a2 = new Assignment ('Midterm Report', 'Feb 20');
const a3 = new Assignment ('Final Report', 'Mar 30');
const a4 = new Assignment ('Presentation', 'Apr 10');

let c1 = new Course ('Software Engineering', 'Dr Pepper', 3, [a1, a2]); 
let c2 = new Course ('Data Science', 'Dr.Evil', 6, [a3,a4]);

c1.courseInfo();
c2.courseInfo();
