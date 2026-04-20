import { useMemo, useState, useRef, useEffect } from "react";
const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

export default function Form() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    description: "",
  });

  const fullNameRef = useRef();
  const experienceRef = useRef();
  const selectionRef = useRef();
  const formRef = useRef();

  useEffect(() => {
    fullNameRef.current.focus();
  }, []);

  /*Validazioni*/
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
      passwordArray.some((c) => numbers.includes(c)) &&
      passwordArray.some((c) => symbols.includes(c))
    );
  }, [formData.password]);

  const descriptionValidation = useMemo(() => {
    return (
      formData.description.trim().length >= 100 &&
      formData.description.trim().length < 1000
    );
  }, [formData.description]);

  /*Submit */
  function handleSubmit(e) {
    e.preventDefault();

    const fullname = fullNameRef.current.value;
    const selection = selectionRef.current.value;
    const experience = Number(experienceRef.current.value);

    if (
      !fullname.trim() ||
      !formData.username.trim() ||
      !formData.password.trim() ||
      !selection ||
      experience < 0 ||
      !formData.description.trim() ||
      !usernameValidation ||
      !passwordValidation ||
      !descriptionValidation
    ) {
      console.log("Compilare tutti i campi!");
    } else {
      console.log("Dati inviati:", formData, fullname, selection, experience);
    }
  }

  /*Reset Form */
  function resetForm(e) {
    e.preventDefault();
    setFormData({ username: "", password: "", description: "" });
    fullNameRef.current.value = "";
    selectionRef.current.value = "";
    experienceRef.current.value = "";
    fullNameRef.current.focus();
  }

  return (
    <>
      <form ref={formRef} className="container" onSubmit={handleSubmit}>
        <h1>Compila il Form</h1>
        {/* Nome completo e username*/}
        <div className="row">
          <div className="form-group">
            <label htmlFor="full-name">Nome completo</label>
            <input ref={fullNameRef} type="text" id="full-name" />
          </div>

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              value={formData.username}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  username: e.target.value,
                }))
              }
              type="text"
              id="username"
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
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  password: e.target.value,
                }))
              }
              type="password"
              id="password"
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
            <input ref={experienceRef} type="number" id="experience" />
          </div>
        </div>
        {/* Select specializzazione */}
        <div className="form-group">
          <label htmlFor="selection">Specializzazione</label>
          <select ref={selectionRef} id="selection">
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
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                description: e.target.value,
              }))
            }
            id="description"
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
        <button onClick={resetForm} className="reset-btn">
          Reset
        </button>
      </form>
      <button
        className="scroller-btn"
        onClick={() => formRef.current.scrollIntoView({ behavior: "smooth" })}
      >
        Torna al form
      </button>
    </>
  );
}
