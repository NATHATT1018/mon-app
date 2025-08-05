"use client";

import React, { useState } from "react";
import { createUserWithEmailAndPassword, sendEmailVerification, signInWithPopup } from "firebase/auth";
import { auth, provider} from "@/firebase/firebaseConfig";
import axios from "axios";
import { useRouter } from "next/navigation";


const SignupForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    adresse: "",
  });

  const [password, setPassword] = useState("");
  const router = useRouter();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const data = await createUserWithEmailAndPassword(auth, form.email!, password!);
      setSuccess("✅ Inscription réussie !");
      await sendEmailVerification(data?.user);
      const req = await axios.post("/api/new-client", { ...form, uid: data?.user.uid });

      if (req.status === 200) {
        setSuccess("✅ Inscription réussie !");
      }
      setForm({ name: "", email: "", adresse: "" });
      setPassword("");

    } catch (err: any) {
      setError(err.message);
    }

    router.push("/login");

  };



  //connexion google
  const handleGooglelogin = async () => {
    setError("");
    setSuccess("");

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      setSuccess("✅ Connexion avec Google réussie !");
      router.push("/client/dashboard");
    } catch (err: any) {
      setError(err.message);
    }
  };




  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-4 shadow w-100"
      style={{ maxWidth: 400 }}
    >
      <h2 className="mb-4 text-center fw-bold">Créer un compte</h2>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3">
        <label className="form-label" htmlFor="name">Nom</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          required
          className="form-control"
          placeholder="Votre nom"
          autoComplete="name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          className="form-control"
          placeholder="Votre email"
          autoComplete="email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="password">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="form-control"
          placeholder="Votre mot de passe"
          autoComplete="new-password"
        />
      </div>

      <div className="mb-4">
        <label className="form-label" htmlFor="adresse">Adresse</label>
        <input
          id="adresse"
          name="adresse"
          type="text"
          value={form.adresse}
          onChange={handleChange}
          required
          className="form-control"
          placeholder="Votre adresse"
          autoComplete="street-address"
        />
      </div>

      <button
        type="button"
        onClick={handleGooglelogin}
        className="btn btn-outline-danger w-100 mb-3 fw-semibold"
      >
        <i className="bi bi-google me-2"></i> Se connecter avec Google
      </button>



      <button type="submit" className="btn btn-primary w-100 fw-semibold">
        S'inscrire
      </button>
    </form>
  );
};

export default SignupForm;
