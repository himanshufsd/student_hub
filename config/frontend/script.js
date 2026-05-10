let students = [];

let editIndex = null;

const form = document.getElementById("studentForm");

const tableBody = document.getElementById("studentsTableBody");

const modal = document.getElementById("studentModal");

const searchInput = document.getElementById("searchInput");


// OPEN MODAL
function openModal() {

    modal.style.display = "flex";
}


// CLOSE MODAL
function closeModal() {

    modal.style.display = "none";

    form.reset();

    editIndex = null;
}


// FORM SUBMIT
form.addEventListener("submit", function(e) {

    e.preventDefault();

    const student = {

        id: editIndex !== null
            ? students[editIndex].id
            : `ST-${Date.now()}`,

        name: document.getElementById("studentName").value,

        email: document.getElementById("studentEmail").value,

        course: document.getElementById("studentCourse").value,

        grade: parseInt(document.getElementById("studentGrade").value),

        status: document.getElementById("studentStatus").value
    };

    if (editIndex !== null) {

        students[editIndex] = student;

        editIndex = null;

    } else {

        students.push(student);
    }

    renderStudents(students);

    updateStats();

    closeModal();
});


// RENDER TABLE
function renderStudents(data) {

    tableBody.innerHTML = "";

    data.forEach((student, index) => {

        tableBody.innerHTML += `

        <tr>

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.email}</td>

            <td>${student.course}</td>

            <td>${student.grade}%</td>

            <td>
                <span class="status ${student.status}">
                    ${student.status}
                </span>
            </td>

            <td>

                <button class="action-btn edit-btn"
                        onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="action-btn delete-btn"
                        onclick="deleteStudent(${index})">
                    Delete
                </button>

            </td>

        </tr>
        `;
    });
}


// EDIT STUDENT
function editStudent(index) {

    const student = students[index];

    document.getElementById("studentName").value = student.name;

    document.getElementById("studentEmail").value = student.email;

    document.getElementById("studentCourse").value = student.course;

    document.getElementById("studentGrade").value = student.grade;

    document.getElementById("studentStatus").value = student.status;

    editIndex = index;

    openModal();
}


// DELETE STUDENT
function deleteStudent(index) {

    if (confirm("Delete this student?")) {

        students.splice(index, 1);

        renderStudents(students);

        updateStats();
    }
}


// SEARCH
searchInput.addEventListener("input", function() {

    const value = this.value.toLowerCase();

    const filtered = students.filter(student =>

        student.name.toLowerCase().includes(value) ||

        student.email.toLowerCase().includes(value) ||

        student.course.toLowerCase().includes(value)
    );

    renderStudents(filtered);
});


function updateStats(){

    document.getElementById("totalAdmissions")
    .textContent = students.length;

    document.getElementById("totalStudents")
    .textContent = students.length;

    document.getElementById("totalCourses")
    .textContent = 6;

    const placements = students.filter(
        s => s.grade >= 80
    ).length;

    document.getElementById("totalPlacements")
    .textContent = placements;
}


// SAVE TO MONGODB
async function saveToMongoDB() {

    try {

        const data = {

            name: document.getElementById("studentName").value,

            email: document.getElementById("studentEmail").value,

            course: document.getElementById("studentCourse").value,

            attendance: parseInt(document.getElementById("studentGrade").value),

            status: document.getElementById("studentStatus").value
        };

        const response = await fetch("http://127.0.0.1:8000/api/attendance/add/", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        });

        const result = await response.json();

        alert(result.message || "Saved to MongoDB Successfully ✅");

    } catch (error) {

        console.error(error);

        alert("MongoDB Save Failed ❌");
    }
}


// CLOSE MODAL ON OUTSIDE CLICK
window.onclick = function(event) {

    if (event.target === modal) {

        closeModal();
    }
}
// DASHBOARD BUTTON
function showDashboard(){

    window.scrollTo({

        top:0,

        behavior:"smooth"
    });
}


// SAVE ALL STUDENTS TO MONGODB
async function saveAllToMongoDB(){

    try{

        for(const student of students){

            const data = {

                name: student.name,

                email: student.email,

                course: student.course,

                attendance: student.grade,

                status: student.status
            };

            await fetch("http://127.0.0.1:8000/api/add/",{

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(data)
            });
        }

        alert("All students saved to MongoDB ✅");

    }catch(error){

        console.error(error);

        alert("MongoDB save failed ❌");
    }
}
// SCROLL TO DASHBOARD
function scrollToDashboard(){

    document.getElementById("dashboardSection")
    .scrollIntoView({

        behavior:"smooth"
    });
}


// SCROLL TO STUDENTS
function scrollToStudents(){

    document.getElementById("studentsSection")
    .scrollIntoView({

        behavior:"smooth"
    });
}


// SAVE ALL TO MONGODB
async function saveAllToMongoDB(){

    try{

        for(const student of students){

            const data = {

                name: student.name,

                email: student.email,

                course: student.course,

                attendance: student.grade,

                status: student.status
            };

            await fetch("http://127.0.0.1:8000/api/add/",{

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(data)
            });
        }

        alert("All Students Saved to MongoDB ✅");

    }catch(error){

        console.error(error);

        alert("MongoDB Save Failed ❌");
    }
}