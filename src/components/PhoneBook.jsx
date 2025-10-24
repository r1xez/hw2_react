import React, { useEffect, useState } from "react";

export const PhoneBook = () => {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    phone: "",
  });

  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchSurname, setSearchSurname] = useState("");
  const [searchResult, setSearchResult] = useState([]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleChangeContact = (contact) => {
    setForm({
      name: contact.name,
      surname: contact.surname,
      email: contact.email,
      phone: contact.phone,
    });
    setEditId(contact.id);
  };

  const findContactBySurname = (surname) => {
    if (!surname) return [];
    return contacts.filter((contact) =>
      contact.surname.toLowerCase().includes(surname.toLowerCase())
    );
  };


  useEffect(() => {
    if (!searchSurname.trim()) {
      setSearchResult([]);
    } else {
      setSearchResult(findContactBySurname(searchSurname));
    }
  }, [searchSurname, contacts]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.name && form.surname && form.email && form.phone) {
      if (editId !== null) {
        const updatedContacts = contacts.map((contact) =>
          contact.id === editId ? { ...form, id: editId } : contact
        );
        setContacts(updatedContacts);
        setEditId(null);
      } else {
        const newContact = { ...form, id: Date.now() };
        setContacts([...contacts, newContact]);
      }

      setForm({
        name: "",
        surname: "",
        email: "",
        phone: "",
      });
    }
  };


  const handleDeleteContact = (id) => {
    const updated = contacts.filter((contact) => contact.id !== id);
    setContacts(updated);

    if (editId === id) {
      setEditId(null);
      setForm({ name: "", surname: "", email: "", phone: "" });
    }
  };

  return (
    <div
      style={{
        fontFamily: "'Montserrat', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        padding: "30px",
      }}
    >
      <h2 style={{ color: "#333", marginBottom: "20px" }}>Phone Book</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          padding: "20px",
          backgroundColor: "#fff",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          width: "280px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
        />
        <input
          type="text"
          name="surname"
          placeholder="Surname"
          value={form.surname}
          onChange={handleChange}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {editId ? "Save" : "Add Contact"}
        </button>
      </form>

      <div
        style={{
          marginTop: "25px",
          backgroundColor: "#fff",
          padding: "15px",
          borderRadius: "10px",
          width: "290px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ textAlign: "center", marginBottom: "10px" }}>Список контактів</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {contacts.length === 0 ? (
            <li style={{ textAlign: "center", color: "#777" }}>Немає контактів</li>
          ) : (
            contacts.map((contact) => (
              <li
                key={contact.id}
                style={{
                  padding: "8px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <strong>
                  {contact.name} {contact.surname}
                </strong>
                <br />
                {contact.email} — {contact.phone}
                <br />
                <button
                  onClick={() => handleDeleteContact(contact.id)}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    marginTop: "5px",
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "5px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Видалити
                </button>
                <button
                  onClick={() => {
                    handleChangeContact(contact);
                  }}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    marginTop: "5px",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    border: "none",
                    padding: "5px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginLeft: "10px",
                  }}
                >
                  Редагувати
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      <div style={{
        marginTop: "15px",
        fontFamily: "'Montserrat', sans-serif",
         boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}>
        <input
          type="text"
          value={searchSurname}
          placeholder="Введіть прізвище для пошуку"
          onChange={(e) => setSearchSurname(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", width: "200px" }}
        />
        {searchResult.length > 0 && (
          <div style={{ marginTop: "10px" }}>
            {searchResult.map((contact) => (
              <div
                key={contact.id}
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  backgroundColor: "#fff",
                  borderRadius: "8px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                }}
              >
                <strong>
                  {contact.name} {contact.surname}
                </strong>
                <br />
                {contact.email} — {contact.phone}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
