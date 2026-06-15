import { useEffect, useState } from "react";
import API from "../services/api";

function UsersPage() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {

    try {

      const response = await API.get("/users");

      setUsers(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const deleteUser = async (id) => {

    try {

      await API.delete(`/users/${id}`);

      alert("User Deleted Successfully");

      loadUsers();

    } catch (error) {

      console.log(error);

      alert("Failed To Delete User");
    }
  };

  return (

    <div className="content">

      <h1>👥 User Management</h1>

      <table>

        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.userId}>

              <td>{user.userId}</td>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>
                {user.role
                  ? user.role.roleName
                  : "No Role"}
              </td>

              <td>

                <button
                  onClick={() =>
                    deleteUser(user.userId)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default UsersPage;