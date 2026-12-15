
"use client";

import { useEffect, useState } from "react";

const API = "/api/admin/products";
const UPLOAD_API = "/api/admin/upload";

const TABS = ["All", "Published", "Draft", "Sold out"];

const matches = {
  All: () => true,
  Published: (p) =>
    p.status !== "draft" &&
    p.status !== "removed" &&
    Number(p.stock) > 0,
  Draft: (p) => p.status === "draft",
  "Sold out": (p) =>
    p.status !== "draft" && Number(p.stock) <= 0,
};

const EMPTY_PRODUCT = {
  name: "",
  cat: "Sarees",
  price: "",
  old: "",
  stock: 1,
  fabric: "",
  work: "",
  desc: "",
  image: "",
  status: "draft",
};

export default function Sarees() {
  const [list, setList] = useState([]);
  const [tab, setTab] = useState("All");
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  async function load() {
    setLoading(true);

    try {
      const res = await fetch(API, { cache: "no-store" });
      const data = await res.json().catch(() => []);

      if (!res.ok) {
        throw new Error(data.message || "Could not load sarees.");
      }

      setList(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  async function send(method, body) {
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch(API, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not save saree.");
      }

      setMessage(data.message || "Saved successfully.");
      await load();
      return true;
    } catch (error) {
      setMessage(error.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(file) {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(UPLOAD_API, {
      method: "POST",
      body: formData,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || "Image upload failed.");
    }

    if (!data.url) {
      throw new Error("Image uploaded but no image URL was returned.");
    }

    return data.url;
  }

  async function save(e) {
    e.preventDefault();

    if (saving) return;

    setSaving(true);
    setMessage("");

    try {
      const form = e.currentTarget;
      const data = Object.fromEntries(new FormData(form));

      data.price = Number(data.price);
      data.stock = Number(data.stock);
      data.old = data.old === "" ? null : Number(data.old);

      // Upload a newly selected picture first.
      if (selectedFile) {
        setMessage("Uploading saree picture...");
        data.image = await uploadImage(selectedFile);
      } else {
        // Keep the existing picture when editing.
        data.image = editing.image || "";
      }

      const isEditing =
        editing.id !== undefined && editing.id !== null;

      const res = await fetch(API, {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isEditing ? { ...data, id: editing.id } : data
        ),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.message || "Could not save saree.");
      }

      setMessage(result.message || "Saree saved successfully.");
      setEditing(null);
      setSelectedFile(null);
      setImagePreview("");

      await load();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  function openAddForm() {
    setMessage("");
    setSelectedFile(null);
    setImagePreview("");
    setEditing({ ...EMPTY_PRODUCT });
  }

 function openEditForm(product) {
  setMessage("");
  setSelectedFile(null);

  const image = product.image || `/images/${product.id}.jpg`;

  setImagePreview(image);
  setEditing({
    ...EMPTY_PRODUCT,
    ...product,
    image,
  });
}

  function chooseImage(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Please select a JPG, PNG, WEBP or AVIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setMessage("Image must be smaller than 4 MB.");
      event.target.value = "";
      return;
    }

    setMessage("");
    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function remove(product) {
    if (!window.confirm(`Remove ${product.name}?`)) return;

    await send("DELETE", { id: product.id });
  }

  const categories = [
    ...new Set(list.map((p) => p.cat).filter(Boolean)),
  ];

  function field(name, label, type = "text", required = false) {
    return (
      <label key={name}>
        {label}
        <input
          name={name}
          type={type}
          min={type === "number" ? "0" : undefined}
          step={type === "number" ? "any" : undefined}
          required={required}
          defaultValue={editing[name] ?? ""}
        />
      </label>
    );
  }

  return (
    <div>
      <style>{`
        .sr-form {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 14px;
          padding: 20px;
          margin: 18px 0;
          background: #fff;
          border: 1px solid #eaded3;
          border-radius: 12px;
        }

        .sr-form label {
          font-size: 13px;
          color: #80736b;
        }

        .sr-form input,
        .sr-form select,
        .sr-form textarea {
          display: block;
          width: 100%;
          box-sizing: border-box;
          margin-top: 5px;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font: inherit;
        }

        .sr-form textarea {
          min-height: 75px;
          resize: vertical;
        }

        .sr-btn {
          margin: 0 6px 6px 0;
          padding: 8px 13px;
          border: 1px solid #6e0f2c;
          border-radius: 8px;
          background: #fff;
          color: #6e0f2c;
          cursor: pointer;
        }

        .sr-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .sr-message {
          padding: 11px 14px;
          background: #fff;
          border: 1px solid #eaded3;
          border-radius: 8px;
          color: #6e0f2c;
        }

        .sr-image-upload {
          grid-column: 1 / -1;
          padding: 16px;
          border: 1px dashed #b88b96;
          border-radius: 10px;
          background: #fdf9f7;
        }

        .sr-image-upload input {
          border: none;
          padding: 8px 0;
          background: transparent;
        }

        .sr-image-preview {
          width: 170px;
          height: 190px;
          object-fit: cover;
          border-radius: 9px;
          border: 1px solid #eaded3;
          margin-top: 12px;
          background: #fff;
        }

        .sr-photo {
          width: 65px;
          height: 75px;
          object-fit: cover;
          border-radius: 6px;
          border: 1px solid #eaded3;
        }

        .sr-no-photo {
          width: 65px;
          height: 75px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f5eee9;
          border-radius: 6px;
          color: #9a8580;
          font-size: 11px;
        }
      `}</style>

      {message && (
        <p className="sr-message" role="status">
          {message}
        </p>
      )}

      <button
        className="sr-btn"
        disabled={saving}
        onClick={openAddForm}
      >
        + Add saree
      </button>

      {editing && (
        <form
          className="sr-form"
          key={editing.id ?? "new"}
          onSubmit={save}
        >
          {field("name", "Saree name", "text", true)}

          <label>
            Category
            <input
              name="cat"
              list="saree-categories"
              defaultValue={editing.cat || "Sarees"}
            />
            <datalist id="saree-categories">
              {categories.map((cat) => (
                <option key={cat} value={cat} />
              ))}
            </datalist>
          </label>

          {field("price", "Price (₹)", "number", true)}
          {field("old", "Original price (₹)", "number")}
          {field("stock", "Stock quantity", "number", true)}
          {field("fabric", "Fabric")}
          {field("work", "Work")}

          <label>
            Description
            <textarea
              name="desc"
              defaultValue={editing.desc || ""}
            />
          </label>

          <label>
            Publication status
            <select
              name="status"
              defaultValue={editing.status || "draft"}
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </label>

          {/* Saree picture upload */}
          <div className="sr-image-upload">
            <label htmlFor="saree-image">
              <strong>Upload Saree Picture</strong>
              <p>
                Choose a picture from your phone or computer.
                JPG, PNG, WEBP or AVIF. Maximum 4 MB.
              </p>
            </label>

            <input
              id="saree-image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={chooseImage}
              disabled={saving}
            />

            {imagePreview && (
              <div>
                <p>Image preview:</p>
                <img
                  src={imagePreview}
                  alt="Saree preview"
                  className="sr-image-preview"
                />
              </div>
            )}
          </div>

          <div>
            <button
              className="sr-btn"
              type="submit"
              disabled={saving}
            >
              {saving ? "Uploading and saving..." : "Save saree"}
            </button>

            <button
              className="sr-btn"
              type="button"
              disabled={saving}
              onClick={() => {
                setEditing(null);
                setSelectedFile(null);
                setImagePreview("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="admin-tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={tab === t ? "on" : ""}
            onClick={() => setTab(t)}
          >
            {t} ({list.filter(matches[t]).length})
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading sarees...</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Picture</th>
                <th>Saree</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {list.filter(matches[tab]).map((p) => (
                <tr key={p.id}>
                  <td>
  <img
    src={p.image || `/images/${p.id}.jpg`}
    alt={p.name}
    className="sr-photo"
    onError={(e) => {
      e.currentTarget.style.visibility = "hidden";
    }}
  />
</td>

                  <td>{p.name}</td>
                  <td>{p.cat || "Sarees"}</td>
                  <td>
                    ₹{Number(p.price || 0).toLocaleString("en-IN")}
                  </td>
                  <td>{p.stock ?? 0}</td>
                  <td>{p.status || "published"}</td>

                  <td>
                    <button
                      className="sr-btn"
                      disabled={saving}
                      onClick={() => openEditForm(p)}
                    >
                      Edit
                    </button>

                    <button
                      className="sr-btn"
                      disabled={saving}
                      onClick={() =>
                        send("PATCH", {
                          id: p.id,
                          status:
                            p.status === "draft"
                              ? "published"
                              : "draft",
                        })
                      }
                    >
                      {p.status === "draft"
                        ? "Publish"
                        : "Move to draft"}
                    </button>

                    {Number(p.stock) > 0 && (
                      <button
                        className="sr-btn"
                        disabled={saving}
                        onClick={() =>
                          send("PATCH", { id: p.id, stock: 0 })
                        }
                      >
                        Mark sold out
                      </button>
                    )}

                    <button
                      className="sr-btn"
                      disabled={saving}
                      onClick={() => remove(p)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {list.filter(matches[tab]).length === 0 && (
                <tr>
                  <td colSpan="7">
                    No sarees in this category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
