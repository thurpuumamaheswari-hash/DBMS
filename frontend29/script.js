const API_URL = "http://localhost:8000";

async function createUser() {

    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const response = await fetch(
        `${API_URL}/users`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        }
    );

    const data = await response.json();

    alert("User Created Successfully");

    console.log(data);
}

async function loadUsers() {

    const response = await fetch(
        `${API_URL}/users`
    );

    const users = await response.json();

    let html = "";

    users.forEach(user => {

        html += `
            <li>
                ${user.name}
                -
                ${user.email}
            </li>
        `;

    });

    document.getElementById("userList").innerHTML = html;
}