import { useMemo, useState } from "react";
const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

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

  const usernameValidation = useMemo(() => {
    const usernameArray = formData.username.split("");
    const validate = usernameArray.every(
      (l) => letters.includes(l.toLowerCase()) || numbers.includes(l),
    );
    return validate && formData.username.length >= 6;
  }, [formData.username]);

  const passwordValidation = useMemo(() => {
    const passwordArray = formData.password.split("");
    return (
      formData.password.trim().length >= 8 &&
      passwordArray.some((c) => letters.includes(c.toLowerCase())) &&
      passwordArray.some((c) => numbers.includes(c.toLowerCase())) &&
      passwordArray.some((c) => symbols.includes(c.toLowerCase()))
    );
  }, [formData.password]);

  const descriptionValidation = useMemo(() => {
    return (
      formData.description.trim().length >= 100 &&
      formData.description.trim().length < 1000
    );
  }, [formData.description]);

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
      !formData.selection ||
      formData.experience < 0 ||
      !formData.description.trim() ||
      !usernameValidation ||
      !passwordValidation ||
      !descriptionValidation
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

          {formData.username.trim() && (
            <span style={{ color: usernameValidation ? "green" : "red" }}>
              {usernameValidation
                ? "Username valido"
                : "Deve contenere almeno 6 caratteri alfanumerici!"}
            </span>
          )}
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
          {formData.password.trim() && (
            <span style={{ color: passwordValidation ? "green" : "red" }}>
              {passwordValidation
                ? "Password valida"
                : "Deve contenere almeno 8 caratteri, 1 lettera, 1 numero ed 1 simbolo!"}
            </span>
          )}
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

        {formData.description.trim() && (
          <span style={{ color: descriptionValidation ? "green" : "red" }}>
            {descriptionValidation
              ? "Descrizione valida"
              : "Deve contenere tra i 100 e 1000 caratteri!"}
          </span>
        )}
      </div>

      <button type="submit">Invia</button>
    </form>
  );
}
