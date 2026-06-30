// todo DOM Exo 6 Student Management System (CRUD)
let form = document.getElementById('studentForm');
let studentInput = document.getElementById('studentInput');
let studentList = document.getElementById('studentList');
let totalStudents = document.getElementById('totalCount');
let totalStudentsParagraph = document.querySelector('p');
let allLists = document.querySelectorAll('li');
let totalCount = 0;
counter();


form.addEventListener('submit', (e) => {
    e.preventDefault();
    let inputContent = studentInput.value.trim();
    let filterInput = inputContent.split('').length;
    // console.log(inputContent);
    if (filterInput !== 0 && filterInput >= 3 && filterInput < 20) {
        let creatList = document.createElement('li');
        creatList.style.listStyle = 'none';
        creatList.style.padding = '10px';
        creatList.style.display = 'flex';
        creatList.style.gap = '30px';
        creatList.textContent = inputContent;

        let allLists = document.querySelectorAll('li');
        let isDuplicate = false;
        allLists.forEach((element) => {
            let filter = element.firstChild.textContent;
            if (filter === inputContent) {
                isDuplicate = true;
            }
        });
        if (isDuplicate) {
            console.log('already exists');
            alert('already exists');
            return;
        }
        
        studentList.appendChild(creatList);
        totalCount++;
        counter();
        studentInput.value = '';


        
        

        let editBtn = document.createElement('button');
        editBtn.innerHTML = 'Edit';
        creatList.appendChild(editBtn);
        editBtn.addEventListener('click', () => {
            if (editBtn.innerHTML === 'Edit') {
                let creatEditInput = document.createElement('input');
                creatEditInput.type = 'text';
                creatEditInput.value = creatList.firstChild.textContent;
                creatList.firstChild.textContent = '';
                creatList.insertBefore(creatEditInput, editBtn);
                editBtn.innerHTML = 'Save';
                creatEditInput.focus();
            }else{
                let currentInput = document.querySelector('li input');
                if (currentInput.value !== '') {
                    creatList.firstChild.textContent = currentInput.value;
                    currentInput.remove();
                    editBtn.innerHTML = 'Edit';
                }
            }           
        });
        let deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = 'Delete';
        creatList.appendChild(deleteBtn);
        deleteBtn.addEventListener('click', () => {
            creatList.remove();
            totalCount--;
            counter();
            totalStudents.innerHTML = totalCount;
        })
    }
})

function counter() {
    if (totalCount === 0) {
        totalStudentsParagraph.textContent = "No students found.";
    }else{
        totalStudentsParagraph.innerHTML = `Total students: <span id="totalCount">${totalCount}</span>`;
}
}



