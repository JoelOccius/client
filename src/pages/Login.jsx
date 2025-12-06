/*export default function Login(){
  return (
    <section className="mx-auto max-w-xl">
      <h2 className="text-3xl font-bold text-indigo-700">Welcome Back</h2>
      <form className="mt-6 space-y-4 rounded-xl bg-white p-6 shadow">
        <input className="w-full rounded-lg border border-gray-300 p-3" placeholder="Email address" />
        <input type="password" className="w-full rounded-lg border border-gray-300 p-3" placeholder="Password" />
        <button className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700">Log in</button>
      </form>
    </section>
  )
}*/

/*import { useTranslation } from "react-i18next"

export default function Login() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-indigo-700 text-center mb-6">
          {t("login_title")}
        </h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("login_email")}
            </label>
            <input
              type="email"
              placeholder={t("login_email_placeholder")}
              className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-indigo-300 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("login_password")}
            </label>
            <input
              type="password"
              placeholder={t("login_password_placeholder")}
              className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-indigo-300 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            {t("login_button")}
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          {t("login_no_account")}{" "}
          <a href="/register" className="text-indigo-600 hover:underline">
            {t("login_register")}
          </a>
        </p>
      </div>
    </section>
  )
}*/




// src/Login.jsx
import { useState } from "react";
import { apiPost } from "./api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await apiPost("/api/login", { email, password });
      console.log("Login OK:", data);
    } catch (err) {
      console.error("Login echwe:", err);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Se connecter</button>
    </form>
  );
}

export default Login;
