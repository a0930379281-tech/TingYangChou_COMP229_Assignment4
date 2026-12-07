
import { useEffect, useState } from "react";

const definitions = {
  projects: [
    "title",
    "firstname",
    "lastname",
    "email",
    "completion",
    "description"
  ],
  qualifications: [
    "title",
    "firstname",
    "lastname",
    "email",
    "completion",
    "description"
  ],
  contacts: [
    "firstname",
    "lastname",
    "email"
  ]
};

export default function ApiDashboard({ session }) {
  const [resource, setResource] = useState("projects");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState("");
  const [form, setForm] = useState({});

  const admin = session?.user?.role === "admin";
  const fields = definitions[resource];

  async function request(path, options = {}) {
    const response = await fetch(path, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(session?.token
          ? { Authorization: "Bearer " + session.token }
          : {}),
        ...options.headers
      }
    });

    const result = await response.json();

    if (!response.ok) {
      throw Error(result.message || "Request failed");
    }

    return result;
  }

  async function load() {
    try {
      setError("");
      setItems(await request("/api/" + resource));
    } catch (e) {
      setError(e.message);
      setItems([]);
    }
  }

  useEffect(() => {
    load();
  }, [resource, session]);

  function reset() {
    setEditing("");
    setForm({});
  }

  async function save(e) {
    e.preventDefault();

    try {
      await request(
        "/api/" + resource + (editing ? "/" + editing : ""),
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify(form)
        }
      );

      reset();
      await load();
      setError("Record saved successfully");
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this record?")) {
      return;
    }

    try {
      await request("/api/" + resource + "/" + id, {
        method: "DELETE"
      });

      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main className="a3-page">
      <h1>Portfolio Database</h1>

      <p>
        Browse projects and qualifications.{" "}
        {admin
          ? "Admin mode: create, edit and delete enabled."
          : "Read-only mode for visitors and regular users."}
      </p>

      <label>
        Collection{" "}
        <select
          value={resource}
          onChange={e => {
            setResource(e.target.value);
            reset();
          }}
        >
          {Object.keys(definitions)
            .filter(x => x !== "contacts" || admin)
            .map(x => (
              <option key={x}>{x}</option>
            ))}
        </select>
      </label>

      <button onClick={load}>Refresh</button>

      <p role="status">{error}</p>

      {admin && (
        <form className="a3-form" onSubmit={save}>
          <h2>
            {editing ? "Edit" : "Create"} {resource}
          </h2>

          {fields.map(field => (
            <label key={field}>
              {field}

              <input
                type={
                  field === "email"
                    ? "email"
                    : field === "completion"
                    ? "date"
                    : "text"
                }
                required={[
                  "title",
                  "firstname",
                  "lastname",
                  "email",
                  "completion",
                  "description"
                ].includes(field)}
                value={
                  field === "completion" && form[field]
                    ? String(form[field]).slice(0, 10)
                    : form[field] || ""
                }
                onChange={e =>
                  setForm({
                    ...form,
                    [field]: e.target.value
                  })
                }
              />
            </label>
          ))}

          <button type="submit">
            {editing ? "Update" : "Create"} record
          </button>

          <button type="button" onClick={reset}>
            Clear
          </button>
        </form>
      )}

      <h2>Stored records</h2>

      {items.length === 0 && (
        <p>No records found.</p>
      )}

      {items.map(item => (
        <article className="a3-record" key={item._id}>
          {fields.map(field => (
            <p key={field}>
              <strong>{field}: </strong>
              {String(item[field] ?? "")}
            </p>
          ))}

          {admin && (
            <>
              <button
                onClick={() => {
                  setEditing(item._id);

                  setForm(
                    Object.fromEntries(
                      fields.map(f => [
                        f,
                        item[f] || ""
                      ])
                    )
                  );

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  });
                }}
              >
                Edit
              </button>

              <button onClick={() => remove(item._id)}>
                Delete
              </button>
            </>
          )}
        </article>
      ))}
    </main>
  );
}
