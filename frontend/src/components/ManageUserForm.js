import React, { useEffect, useState } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState('');

  // Fetch users from backend
  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:7171/BG/allUsers');
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete a user
  const deleteUser = async (id) => {
    try {
      const response = await fetch(`http://localhost:7171/BG/deleteUser/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        alert('User deleted');
        fetchUsers(); // Refresh user list
      } else {
        alert('Failed to delete user');
      }
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  // Update a user
  const updateUser = async () => {
    try {
      const response = await fetch(`http://localhost:7171/BG/updateUser/${editingUser.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: newUsername,
          password: newPassword,
          role: newRole, // now editable
        }),
      });
      if (!response.ok) throw new Error('Update failed');
      alert('User updated');
      setEditingUser(null);
      fetchUsers(); // Refresh user list
    } catch (err) {
      console.error('Error updating user:', err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>User List</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map(user => (
          <li key={user.id} style={{ marginBottom: '10px', border: '1px solid #ccc', padding: '10px' }}>
            <strong>ID:</strong> {user.id}<br />
            <strong>Username:</strong> {user.username}<br />
            <strong>Role:</strong> {user.role}<br />
            <button onClick={() => deleteUser(user.id)} style={{ marginRight: '10px' }}>Delete</button>
            <button onClick={() => {
              setEditingUser(user);
              setNewUsername(user.username);
              setNewPassword('');
              setNewRole(user.role);
            }}>Edit</button>
          </li>
        ))}
      </ul>

      {editingUser && (
        <div style={{ marginTop: '30px' }}>
          <h3>Editing User: {editingUser.username}</h3>
          <input
            type="text"
            placeholder="New Username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            style={{ marginRight: '10px' }}
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={{ marginRight: '10px' }}
          />
          <select
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            style={{ marginRight: '10px' }}
          >
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
          <button onClick={updateUser}>Save</button>
          <button onClick={() => setEditingUser(null)} style={{ marginLeft: '10px' }}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export default UserList;
