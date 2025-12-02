import React, { useEffect, useState } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState('');

  const token = localStorage.getItem('jwtToken');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:7171/BG/users', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        if (response.status === 401) throw new Error('Unauthorized: Please log in');
        throw new Error('Failed to fetch users');
      }
      const data = await response.json();
      setUsers(data);
      setError('');
    } catch (err) {
      setError(err.message);
      setUsers([]);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`http://localhost:7171/BG/DeleteUser/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        if (response.status === 401) throw new Error('Unauthorized: Please log in');
        throw new Error('Delete operation failed');
      }
      setUsers(users.filter(user => user.id !== id));
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const updateUser = async () => {
    try {
      const response = await fetch(`http://localhost:7171/BG/updateUser/${editingUser.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: newUsername,
          password: newPassword,
          role: newRole,
        }),
      });

      if (!response.ok) throw new Error('Update failed');
      alert('User updated');
      setEditingUser(null);
      setNewUsername('');
      setNewPassword('');
      setNewRole('');
      fetchUsers();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <div className="user-list-section">
      <h3>User List</h3>
      {error && <p className="error-message">{error}</p>}
      <ul className="user-list">
        {users.map(user => (
          <li key={user.id} className="user-item">
            {editingUser?.id === user.id ? (
              <>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="Username"
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password"
                />
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                >
                  <option value="">Select role</option>
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
                <button onClick={updateUser}>Save</button>
                <button onClick={() => setEditingUser(null)}>Cancel</button>
              </>
            ) : (
              <>
                {user.username} ({user.role})
                <button onClick={() => {
                  setEditingUser(user);
                  setNewUsername(user.username);
                  setNewPassword('');
                  setNewRole(user.role);
                }}>
                  Edit
                </button>
                <button className="delete-button" onClick={() => deleteUser(user.id)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
