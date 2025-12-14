import React, { useState } from "react";
import { useEffect } from "react";
import { setUsers, deleteUser, updateUser, addUser } from "../store/userSlice";
import UserModal from "./UserModal";
import { useDispatch, useSelector } from "react-redux";

const UserData = () => {
  const [editingUser, setEditingUser] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    company: "",
  });
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      console.log(data);
      dispatch(setUsers(data));
    };

    fetchUsers();
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };
  const handleEdit = (user) => {
    setEditingUser(user);

    setForm({
      name: user.name || "",
      username: user.username || "",
      email: user.email || "",
      phone: user.phone || "",
      city: user.address?.city || "",
      company: user.company?.name || "",
    });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleUpdateSave = () => {
    dispatch(
      updateUser({
        id: editingUser.id,
        updatedData: {
          name: form.name,
          username: form.username,
          email: form.email,
          phone: form.phone,
          address: { city: form.city },
          company: { name: form.company },
        },
      })
    );

    setEditingUser(null);
  };
  const handleAddSave = () => {
    const maxId = users.length > 0 ? Math.max(...users.map((u) => u.id)) : 0;
    dispatch(
      addUser({
        id: maxId + 1,
        name: form.name,
        username: form.username,
        email: form.email,
        phone: form.phone,
        address: { city: form.city },
        company: { name: form.company },
      })
    );

    setIsAddOpen(false);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-600">
        <thead className="bg-[#15184c]">
          <tr>
            <th className="border px-3 py-2">ID</th>
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Username</th>
            <th className="border px-3 py-2">Email</th>
            <th className="border px-3 py-2">City</th>
            <th className="border px-3 py-2">Phone</th>
            <th className="border px-3 py-2">Company</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="">
              <td className="border-gray-600 border px-3 py-2">{user.id}</td>
              <td className="border-gray-600 border px-3 py-2">{user.name}</td>
              <td className="border-gray-600 border px-3 py-2">
                {user.username}
              </td>
              <td className="border-gray-600 border px-3 py-2">{user.email}</td>
              <td className="border-gray-600 border px-3 py-2">
                {user.address?.city}
              </td>
              <td className="border-gray-600 border px-3 py-2">{user.phone}</td>
              <td className="border-gray-600 border px-3 py-2">
                {user.company?.name}
              </td>
              <td className="border-gray-600 border px-3 py-2 flex gap-5">
                <span className="cursor-pointer" onClick={() => handleEdit(user)}>Update</span>{" "}
                <span className="cursor-pointer" onClick={() => handleDelete(user.id)}>Delete</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isAddOpen && (
        <UserModal
          title="Add User"
          form={form}
          onChange={handleChange}
          onClose={() => setIsAddOpen(false)}
          onSave={handleAddSave}
        />
      )}

      {editingUser && (
        <UserModal
          title="Update User"
          form={form}
          onChange={handleChange}
          onClose={() => setEditingUser(null)}
          onSave={handleUpdateSave}
        />
      )}
      <button className="bg-white text-black font-semibold rounded-md mt-3 p-2"
        onClick={() => {
          setIsAddOpen(true);
          setForm({
            name: "",
            username: "",
            email: "",
            phone: "",
            city: "",
            company: "",
          });
        }}
      >
        Add user
      </button>
    </div>
  );
};

export default UserData;
