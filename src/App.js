import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://nsnvnis713.execute-api.ap-southeast-2.amazonaws.com/dev/users")
      .then(res => res.json())
      .then(data => {
        console.log("Raw API response:", data);

        // Transform DynamoDB format → normal JSON
        const formattedUsers = data.map((item, index) => {
          // Handle different data formats
          const name = item.name?.S || item.name || "Unknown";
          const userId = item.userId?.N || item.userId || (index + 1).toString();
          
          return {
            userId: userId,
            name: name
          };
        });

        console.log("Formatted users:", formattedUsers);
        setUsers(formattedUsers);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="title">Serverless User List 🚀</h1>
        <p className="subtitle">Real-time User Management Dashboard</p>
      </div>

      <div className="content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading users...</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.userId} className="user-row">
                    <td className="user-id">#{user.userId}</td>
                    <td className="user-name">{user.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;