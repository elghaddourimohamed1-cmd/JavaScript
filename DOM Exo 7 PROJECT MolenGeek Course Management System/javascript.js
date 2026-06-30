// todo DOM Exo 7 PROJECT MolenGeek Course Management System
let form = document.getElementById("courseForm");
let courseNameInput = document.getElementById("courseName");

let btnsContainer = document.createElement("div");
let coachName = document.getElementById("coachName");
let courseCategory = document.getElementById("courseCategory");
let addCourseBtn = document.getElementById("button");
let searchInput = document.getElementById("searchInput");
let courseList = document.getElementById("courseList");
let displayCoursesAndCoaches = document.querySelector("p");
let totalCount = 0;
// counter();


let creatList = document.createElement("li");

// ############# courseNameInput ##############
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let inputContent = courseNameInput.value.trim();
  let filterInput = inputContent.split("").length;
  console.log(inputContent);
  console.log(filterInput);
  if (filterInput !== 0 && filterInput >= 3 && filterInput < 30) {
    // let creatList = document.createElement("li");
    creatList.style.listStyle = "none";
    creatList.style.padding = "10px";
    // creatList.style.display = "flex";
    // creatList.style.gap = "30px";
    creatList.style.border = '1px solid';
    creatList.style.borderRadius = '10px';
    creatList.style.alignItems = 'center';
    // creatList.textContent = inputContent;
    creatList.textContent = `Course Name : ${inputContent}`;

    let allLists = document.querySelectorAll("li");
    let isDuplicate = false;
    allLists.forEach((element) => {
      let filter = element.firstChild.textContent;
      if (filter === inputContent) {
        isDuplicate = true;
      }
    });
    if (isDuplicate) {
      console.log("Course already exists.");
      alert("Course already exists.");
      return;
    }

    courseList.appendChild(creatList);
    totalCount++;
    counter();
    courseNameInput.value = "";

    
    let editBtn = document.createElement("button");
    editBtn.innerHTML = "Edit";
    creatList.appendChild(editBtn);
    editBtn.addEventListener("click", () => {
      if (editBtn.innerHTML === "Edit") {
        let creatEditInput = document.createElement("input");
        creatEditInput.type = "text";
        creatEditInput.value = creatList.firstChild.textContent;
        creatList.firstChild.textContent = "";
        creatList.insertBefore(creatEditInput, editBtn);
        editBtn.innerHTML = "Save";
        creatEditInput.focus();
      } else {
        let currentInput = document.querySelector("li input");
        if (currentInput.value !== "") {
          creatList.firstChild.textContent = currentInput.value;
          currentInput.remove();
          editBtn.innerHTML = "Edit";
        }
      }
    });
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    creatList.appendChild(deleteBtn);
    deleteBtn.addEventListener("click", () => {
      creatList.remove();
      totalCount--;
      counter();
      totalStudents.innerHTML = totalCount;
    });
  }
});

// ############# coachName ##############
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let inputContent = coachName.value.trim();
  let filterInput = inputContent.split("").length;
  console.log(inputContent);
  console.log(filterInput);
  if (filterInput !== 0 && filterInput >= 3 && filterInput < 20) {
    let creatparagraph = document.createElement("p");
    creatparagraph.style.padding = "10px";
    // creatparagraph.style.border = '1px solid';
    creatparagraph.style.borderRadius = '10px';
    creatparagraph.textContent = `Coach Name : ${inputContent}`;
    creatList.appendChild(creatparagraph);
    totalCount++;
    counter();
    creatparagraph.value = "";

  }
});


// ############# courseCategory ##############
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let inputContent = courseCategory.value.trim();
  let filterInput = inputContent.split("").length;
  console.log(inputContent);
  console.log(filterInput);
  if (filterInput !== 0 && filterInput >= 3 && filterInput < 20) {
    let creatparagraph = document.createElement("p");
    creatparagraph.style.padding = "10px";
    // creatparagraph.style.border = '1px solid';
    creatparagraph.style.borderRadius = '10px';
    creatparagraph.textContent = `Category : ${inputContent}`;
    creatList.appendChild(creatparagraph);
    totalCount++;
    counter();
    creatparagraph.value = "";

  }
});


function counter() {
  if (totalCount === 0) {
    displayCoursesAndCoaches.textContent = "No courses available.";
  } else {
    displayCoursesAndCoaches.innerHTML = `Total Courses: <span id="totalCount">${totalCount}</span>`;
  }
}
