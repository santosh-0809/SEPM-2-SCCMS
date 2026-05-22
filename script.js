// ================= CURRENT USER =================

let currentUser =
JSON.parse(localStorage.getItem("currentUser"));



// ================= SIGNUP =================

function signup(){

    let role =
    document.getElementById("role").value;

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(
        role === "" ||
        name === "" ||
        email === "" ||
        password === ""
    ){

        alert("Please fill all fields");
        return;
    }

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    let existingUser =
    users.find(
        user => user.email === email
    );

    if(existingUser){

        alert("User already exists");
        return;
    }

    let uniqueId =
    role.substring(0,3).toUpperCase()
    + Math.floor(Math.random() * 100000);

    let user = {

        id: uniqueId,

        role: role,

        name: name,

        email: email,

        password: password
    };

    users.push(user);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Signup Successful");

    window.location.href =
    "login.html";
}



// ================= LOGIN =================

function login(){

    let role =
    document.getElementById("loginRole").value;

    let email =
    document.getElementById("loginEmail").value;

    let password =
    document.getElementById("loginPassword").value;

    if(
        role === "" ||
        email === "" ||
        password === ""
    ){

        alert("Please fill all fields");
        return;
    }

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    let user =
    users.find(
        u =>
        u.role === role &&
        u.email === email &&
        u.password === password
    );

    if(!user){

        alert("Invalid Credentials");
        return;
    }

    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );

    alert("Login Successful");

    if(role === "Admin"){

        window.location.href =
        "admin.html";

    }else{

        window.location.href =
        "dashboard.html";
    }
}



// ================= OTP GENERATION =================

let generatedOTP = "";

function generateOTP(){

    let role =
    document.getElementById("forgotRole").value;

    let email =
    document.getElementById("forgotEmail").value;

    if(
        role === "" ||
        email === ""
    ){

        alert("Please fill role and email");
        return;
    }

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    let user =
    users.find(
        u =>
        u.role === role &&
        u.email === email
    );

    if(!user){

        alert("User not found");
        return;
    }

    generatedOTP =
    Math.floor(
        100000 + Math.random() * 900000
    ).toString();

    document.getElementById("otpText")
    .innerText =
    "Your OTP is: " + generatedOTP;

    alert("OTP Generated");
}



// ================= RESET PASSWORD =================

function resetPassword(){

    let role =
    document.getElementById("forgotRole").value;

    let email =
    document.getElementById("forgotEmail").value;

    let enteredOTP =
    document.getElementById("otpInput").value;

    let newPassword =
    document.getElementById("newPassword").value;

    if(
        role === "" ||
        email === "" ||
        enteredOTP === "" ||
        newPassword === ""
    ){

        alert("Please fill all fields");
        return;
    }

    if(enteredOTP !== generatedOTP){

        alert("Invalid OTP");
        return;
    }

    let users =
    JSON.parse(localStorage.getItem("users"))
    || [];

    let userIndex =
    users.findIndex(
        user =>
        user.role === role &&
        user.email === email
    );

    if(userIndex === -1){

        alert("User not found");
        return;
    }

    users[userIndex].password =
    newPassword;

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Password Reset Successful");

    window.location.href =
    "login.html";
}



// ================= DASHBOARD =================

if(currentUser){

    let welcome =
    document.getElementById("welcome");

    if(welcome){

        welcome.innerText =
        "👋 Welcome Back, "
        + currentUser.name;
    }

    let panelTitle =
    document.getElementById("panelTitle");

    if(panelTitle){

        panelTitle.innerText =
        currentUser.role + " Panel";
    }

    let userId =
    document.getElementById("userId");

    if(userId){

        userId.innerText =
        currentUser.id;
    }

    let userRole =
    document.getElementById("userRole");

    if(userRole){

        userRole.innerText =
        currentUser.role;
    }
}



// ================= ADD COMPLAINT =================

function addComplaint(){

    let title =
    document.getElementById("title").value;

    let department =
    document.getElementById("department").value;

    let description =
    document.getElementById("description").value;

    if(
        title === "" ||
        description === ""
    ){

        alert("Please fill all fields");
        return;
    }

    let complaints =
    JSON.parse(localStorage.getItem("complaints"))
    || [];

    let today =
    new Date();

    let complaint = {

        complaintId:
        "CMP" +
        Math.floor(Math.random() * 100000),

        userId:
        currentUser.id,

        role:
        currentUser.role,

        userName:
        currentUser.name,

        title:
        title,

        department:
        department,

        description:
        description,

        status:
        "Pending",

        date:
        today.toLocaleDateString(),

        time:
        today.toLocaleTimeString()
    };

    complaints.push(complaint);

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    alert("Complaint Submitted");

    window.location.href =
    "dashboard.html";
}



// ================= LOAD USER COMPLAINTS =================

function loadComplaints(){

    let list =
    document.getElementById("complaintList");

    if(!list || !currentUser) return;

    let complaints =
    JSON.parse(localStorage.getItem("complaints"))
    || [];

    let userComplaints =
    complaints.filter(
        c => c.userId === currentUser.id
    );

    let total =
    document.getElementById("totalComplaints");

    let pending =
    document.getElementById("pendingCount");

    let resolved =
    document.getElementById("resolvedCount");

    if(total){

        total.innerText =
        userComplaints.length;
    }

    if(pending){

        pending.innerText =
        userComplaints.filter(
        c => c.status === "Pending"
        ).length;
    }

    if(resolved){

        resolved.innerText =
        userComplaints.filter(
        c => c.status === "Resolved"
        ).length;
    }

    list.innerHTML = "";

    if(userComplaints.length === 0){

        list.innerHTML = `

        <div class="complaint">

        <h3>📭 No Complaints Yet</h3>

        <p>
        Submit your first complaint
        </p>

        </div>
        `;

        return;
    }

    userComplaints.forEach(c => {

        let badgeClass = "";

        if(c.status === "Pending"){

            badgeClass = "pending";

        }else if(c.status === "In Progress"){

            badgeClass = "progress";

        }else{

            badgeClass = "resolved";
        }

        list.innerHTML += `

        <div class="complaint">

        <h3>${c.title}</h3>

        <p>
        <strong>ID:</strong>
        ${c.complaintId}
        </p>

        <p>
        <strong>Department:</strong>
        ${c.department}
        </p>

        <p>
        ${c.description}
        </p>

        <p>
        📅 ${c.date}
        ⏰ ${c.time}
        </p>

        <p>

        <span class="badge ${badgeClass}">
        ${c.status}
        </span>

        </p>

        </div>
        `;
    });
}

loadComplaints();



// ================= ADMIN PANEL =================

let adminWelcome =
document.getElementById("adminWelcome");

if(
    currentUser &&
    currentUser.role === "Admin" &&
    adminWelcome
){

    adminWelcome.innerText =
    "👨‍💼 Welcome Admin, "
    + currentUser.name;
}



// ================= ADMIN COMPLAINTS =================

function loadAdminComplaints(){

    let adminList =
    document.getElementById("adminComplaintList");

    if(!adminList) return;

    let complaints =
    JSON.parse(localStorage.getItem("complaints"))
    || [];

    let searchInput =
    document.getElementById("searchInput");

    let searchValue = "";

    if(searchInput){

        searchValue =
        searchInput.value.toLowerCase();
    }

    let filteredComplaints =
    complaints.filter(c =>

        c.complaintId.toLowerCase().includes(searchValue)
        ||

        c.userName.toLowerCase().includes(searchValue)
    );

    adminList.innerHTML = "";

    if(filteredComplaints.length === 0){

        adminList.innerHTML = `

        <div class="complaint">

        <h3>No Complaints Found</h3>

        </div>
        `;

        return;
    }

    filteredComplaints.forEach((c,index) => {

        let badgeClass = "";

        if(c.status === "Pending"){

            badgeClass = "pending";

        }else if(c.status === "In Progress"){

            badgeClass = "progress";

        }else{

            badgeClass = "resolved";
        }

        adminList.innerHTML += `

        <div class="complaint">

        <h3>${c.title}</h3>

        <p>
        <strong>ID:</strong>
        ${c.complaintId}
        </p>

        <p>
        <strong>User:</strong>
        ${c.userName}
        </p>

        <p>
        <strong>Role:</strong>
        ${c.role}
        </p>

        <p>
        <strong>Department:</strong>
        ${c.department}
        </p>

        <p>
        ${c.description}
        </p>

        <p>
        📅 ${c.date}
        ⏰ ${c.time}
        </p>

        <p>

        <span class="badge ${badgeClass}">
        ${c.status}
        </span>

        </p>

        <select
        onchange="updateStatus(${index}, this.value)">

        <option value="Pending">
        Pending
        </option>

        <option value="In Progress">
        In Progress
        </option>

        <option value="Resolved">
        Resolved
        </option>

        </select>

        </div>
        `;
    });
}

loadAdminComplaints();



// ================= SEARCH =================

let searchInput =
document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener(
        "keyup",
        loadAdminComplaints
    );
}



// ================= UPDATE STATUS =================

function updateStatus(index,status){

    let complaints =
    JSON.parse(localStorage.getItem("complaints"))
    || [];

    complaints[index].status =
    status;

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    alert("Status Updated");

    loadAdminComplaints();
}



// ================= LOGOUT =================

function logout(){

    localStorage.removeItem("currentUser");

    window.location.href =
    "index.html";
}