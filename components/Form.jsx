import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
    experience: 0,
    selection: "",
    description: "",
  });

  console.log(formData);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "experience" ? Number(value) : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.username.trim() ||
      !formData.password.trim() ||
      !formData.selection.trim() ||
      !formData.experience < 0 ||
      !formData.description.trim()
    ) {
      console.log("Compilare tutti i campi!");
    } else {
      console.log("Dati inviati:", formData);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Nome completo e username*/}
      <div className="row">
        <div className="form-group">
          <label htmlFor="full-name">Nome completo</label>
          <input
            value={formData.fullName}
            onChange={handleChange}
            type="text"
            id="full-name"
            name="fullName"
          />
        </div>

        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            value={formData.username}
            onChange={handleChange}
            type="text"
            id="username"
            name="username"
          />
        </div>
      </div>

      {/* Pwd ed anni di esperienza*/}
      <div className="row">
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            value={formData.password}
            onChange={handleChange}
            type="password"
            id="password"
            name="password"
          />
        </div>

        <div className="form-group">
          <label htmlFor="experience">Anni di esperienza</label>
          <input
            value={formData.experience}
            onChange={handleChange}
            type="number"
            id="experience"
            name="experience"
          />
        </div>
      </div>

      {/* Select specializzazione */}
      <div className="form-group">
        <label htmlFor="selection">Specializzazione</label>
        <select
          value={formData.selection}
          onChange={handleChange}
          id="selection"
          name="selection"
        >
          <option value=""></option>
          <option value="full-stack">Full Stack</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
        </select>
      </div>

      {/* Descrizione  */}
      <div className="form-group">
        <label htmlFor="description">
          Breve descrizione dello sviluppatore
        </label>
        <textarea
          value={formData.description}
          onChange={handleChange}
          id="description"
          name="description"
        ></textarea>
      </div>

      <button type="submit">Invia</button>
    </form>
  );
}
