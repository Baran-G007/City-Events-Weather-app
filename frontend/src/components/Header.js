import React, { useEffect, useState } from "react";

const Header = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("username");
    if (name) {
      setUsername(name);
    }

    const handleStorageChange = () => {
      const updatedName = localStorage.getItem("username");
      setUsername(updatedName || "");
    };

    window.addEventListener("storageChange", handleStorageChange);

    return () => {
      window.removeEventListener("storageChange", handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    window.dispatchEvent(new Event("storageChange"));
    setUsername("");
  };

  return (
    <div className="user-profile">
      {username ? (
        <>
          <span className="username">{username}</span>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <span className="username">Guest</span>
      )}
    </div>
  );
};

export default Header;