const STORAGE_KEY = "users";

const userForm = document.getElementById("userForm");

const nameInput = document.getElementById("name");
const name_Error = document.getElementById("name_error");
const emailInput = document.getElementById("email");
const email_Error = document.getElementById("email_error");
const ageInput = document.getElementById("age");
const age_Error = document.getElementById("age_error");
const phoneInput = document.getElementById("phone");
const phone_Error = document.getElementById("phone_error");
const gender_Error = document.getElementById("gender_error");
const roleInput = document.getElementById("role");
const passwordInput = document.getElementById("password");
const password_Error = document.getElementById("password_error");
const confirmPasswordInput = document.getElementById("confirmPassword");
const confirmPassword_Error = document.getElementById("confirmPassword_error");
const experienceInput = document.getElementById("experience");
const experience_Value = document.getElementById("experience_value");
const tableBody = document.getElementById("tableBody");
const clearBtn = document.getElementById("clearBtn");
const submitBtn = document.getElementById("submitBtn");

let editIndex = null;

function initialData() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    const defaultUsers = [
      {
        name: "Dan",
        email: "dan@gmail.com",
        age: 44,
        phone: 2223339999,
        gender: "Male",
        skills: "HTML, CSS",
        role: "React",
        experience: 3,
      },
      {
        name: "Nate",
        email: "nate@gmail.com",
        age: 34,
        phone: 2224449999,
        gender: "Male",
        skills: "HTML, CSS",
        role: "Frontend",
        experience: 2,
      },
      {
        name: "Jane",
        email: "jane@gmail.com",
        age: 33,
        phone: 1113339999,
        gender: "Female",
        skills: "HTML, JS",
        role: "Backend",
        experience: 4,
      },
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
  }
}

initialData();
// initialData();
// initialData();
// initialData();

function getUsersFromLocalStorage() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function renderTable() {
  tableBody.innerHTML = "";
  const users = getUsersFromLocalStorage();

  users.forEach((user, index) => {
    let tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td>${user.phone}</td>
        <td>${user.gender}</td>
        <td>${user.skills}</td>
        <td>${user.role}</td>
        <td>${user.experience}</td>
        <td>
          <button onClick="editUser(${index})">Edit</button>
          <button onClick="deleteUser(${index})">Delete</button>
        </td>
        `;

    tableBody.appendChild(tr);
  });
}
renderTable();

function nameValidation() {
  let name = nameInput.value.trim();
  let pattern = /^[A-Za-z ]+$/;
  if (name === "") {
    name_Error.textContent = "** name is required";
    return false;
  } else if (name.length < 3) {
    name_Error.textContent = "** name must contain at least 3 characters";
    return false;
  } else if (!pattern.test(name)) {
    name_Error.textContent = "** only text is allowed";
    return false;
  }

  name_Error.textContent = "";
  return true;
}


function isEmailUnique(email) {
  let users = getUsersFromLocalStorage();
  return !users.some((user, index) => {
    if (editIndex !== null && index === editIndex) {
      return false;
    }
    return user.email.toLowerCase() === email.toLowerCase();
  });
}

function emailValidation() {
  let email = emailInput.value.trim();
  let pattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  if (email === "") {
    email_Error.textContent = "** email is required";
    return false;
  } else if (!pattern.test(email)) {
    email_Error.textContent = "** enter a valid email address";
    return false;
  } else if (!isEmailUnique(email)) {
    email_Error.textContent = "** email already exists";
    return false;
  }

  email_Error.textContent = "";
  return true;
}


function ageValidation() {
  let age = ageInput.value.trim();

  if (age === "") {
    age_Error.textContent = "** age is required";
    return false;
  }

  age = Number(age);
  if (age < 1 || age > 99) {
    age_Error.textContent = "** enter a valid age";
    return false;
  }

  age_Error.textContent = "";
  return true;
}


function phoneNumberValidation() {
  let phone = phoneInput.value.trim();
  let pattern = /^[6-9]\d{9}$/;

  if (phone === "") {
    phone_Error.textContent = "** phone number is required";
    return false;
  }
  if (!pattern.test(phone)) {
    phone_Error.textContent = "** enter a 10 digit valid number";
    return false;
  }

  phone_Error.textContent = "";
  return true;
}


function experienceValidation() {
  experience_Value.textContent = experienceInput.value;
}
experienceInput.addEventListener("input", experienceValidation);

function passwordValidation() {
  let password = passwordInput.value.trim();
  let pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

  if (password === "") {
    password_Error.textContent = "** password is required";
    return false;
  } else if (!pattern.test(password)) {
    password_Error.textContent = "** password must contain uppercase, lowercase, number & symbol";
    return false;
  }

  password_Error.textContent = "";
  return true;
}


function confirmPasswordValidation() {
  let confirmPassword = confirmPasswordInput.value;
  let pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

  if (confirmPassword === "") {
    confirmPassword_Error.textContent = "";
    return false;
  } else if (!pattern.test(confirmPassword)) {
    confirmPassword_Error.textContent = "** enter a valid password";
    return false;
  }

  confirmPassword_Error.textContent = "";
  return true;
}


function checkPasswords() {
  if (
    passwordInput.value &&
    confirmPasswordInput.value &&
    passwordInput.value !== confirmPasswordInput.value
  ) {
    confirmPassword_Error.textContent = "** password don't match";
    return false;
  }
  confirmPassword_Error.textContent = "";
  return true;
}


// Event Listeners
nameInput.addEventListener("input", nameValidation);
emailInput.addEventListener("input", emailValidation);
ageInput.addEventListener("input", ageValidation);
phoneInput.addEventListener("input", phoneNumberValidation);
passwordInput.addEventListener("input", () => {
  passwordValidation()
  checkPasswords()
  toggleSubmitButton()
});
confirmPasswordInput.addEventListener("input", () => {
  confirmPasswordValidation()
  checkPasswords();
  toggleSubmitButton()
});



function areSkillsSelected() {
  return document.querySelectorAll("input[name='skills']:checked").length > 0;
}

function isRoleSelected() {
  return roleInput.value !== "";
}

function isExperienceSelected() {
  return experienceInput.value > 0;
}

function isNameValid() {
  let name = nameInput.value.trim();
  let pattern = /^[A-Za-z ]+$/;

  return (
    name !== "" &&
    name.length >= 3 &&
    pattern.test(name)
  );
}

// Check whether form is valid or not.
function isFormValid() {
  // let gender = document.querySelector("input[name='gender']:checked");

  return (
    isNameValid() &&
    /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(emailInput.value.trim()) &&
    ageInput.value >= 1 &&
    ageInput.value <= 99 &&
    /^[6-9]\d{9}$/.test(phoneInput.value.trim()) &&
    document.querySelector("input[name='gender']:checked") &&
    areSkillsSelected() &&
    isRoleSelected() &&
    isExperienceSelected() &&
    passwordInput.value.length >= 8 &&
    passwordValidation() &&
    confirmPasswordValidation() &&
    checkPasswords()
  );
}
// console.log(isFormValid());

// call toggleSubmitButton() for input change.
[
  nameInput,
  emailInput,
  ageInput,
  phoneInput,
  roleInput,
  experienceInput,
  passwordInput,
  confirmPasswordInput
].forEach((input) => {
  input.addEventListener("input", toggleSubmitButton);
})

document.querySelectorAll("input[name='gender']").forEach((radio) => {
  radio.addEventListener("change", toggleSubmitButton);
})
document.querySelectorAll("input[name='skills']").forEach((checkbox) => {
  checkbox.addEventListener("change", toggleSubmitButton);
})



function toggleSubmitButton() {
  submitBtn.disabled = !isFormValid();
}


function getSkills() {
  const skills = [];
  document
    .querySelectorAll('input[name="skills"]:checked')
    .forEach((skill) => skills.push(skill.value));

  return skills;
}

// submit handler
userForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let genderInput = document.querySelector("input[type='radio']:checked");
  let skills = getSkills();
  const users = getUsersFromLocalStorage();

  if (isFormValid()) {
    if (editIndex == null) {
      const newUser = {
        name: nameInput.value,
        email: emailInput.value,
        age: ageInput.value,
        phone: phoneInput.value,
        gender: genderInput.value,
        skills: skills,
        role: roleInput.value,
        experience: experienceInput.value,
      };
      users.push(newUser);
    } else {
      users[editIndex] = {
        ...users[editIndex],
        name: nameInput.value,
        email: emailInput.value,
        age: ageInput.value,
        phone: phoneInput.value,
        gender: genderInput.value,
        skills: skills,
        role: roleInput.value,
        experience: experienceInput.value,
      };
    }

    // users.push(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    renderTable();
    clearForm();
  } else {
    return;
  }
});


let isFormDirty = false;
userForm.addEventListener("input", () => {
  isFormDirty = true;
})

window.addEventListener("beforeunload", function(e) {
  if(isFormDirty) {
   e.preventDefault();
  }
})


function clearForm() {
  userForm.reset();
  submitBtn.disabled = true;

  submitBtn.textContent = "Submit";

  name_Error.textContent = "";
  email_Error.textContent = "";
  age_Error.textContent = "";
  phone_Error.textContent = "";
  gender_Error.textContent = "";
  experience_Value.textContent = "0";
  password_Error.textContent = "";
  confirmPassword_Error.textContent = "";
}

clearBtn.addEventListener("click", () => {
  if(confirm("changes you made may not be saved!")) {
    clearForm();
  }
});

function editUser(index) {
  const users = getUsersFromLocalStorage();
  const user = users[index];

  editIndex = index;

  nameInput.value = user.name;
  emailInput.value = user.email;
  ageInput.value = user.age;
  phoneInput.value = user.phone;
  document.querySelector(`[name="gender"][value=${user.gender}]`).checked =
    true;
  document.querySelectorAll("[name='skills']").forEach((cb) => {
    cb.checked = user.skills.includes(cb.value);
  });
  roleInput.value = user.role;
  experienceInput.value = user.experience;
  experience_Value.textContent = user.experience;

  submitBtn.textContent = "Update";
  if(isFormValid() && (editIndex !== "" && editIndex === index)) {
    submitBtn.disabled = false;
  }
}

function deleteUser(index) {
  if (confirm("do you want to delete this record?")) {
    const users = getUsersFromLocalStorage();
    users.splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    renderTable();
  }
}
