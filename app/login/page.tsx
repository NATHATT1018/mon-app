'use client';

import { auth } from '@/firebase/firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

function page() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = async (e: any) => {
        e.preventDefault();
        const userCred = await signInWithEmailAndPassword(auth, email, password);
        router.push(`/client/${userCred.user.uid}`);
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
            }}
        >
            <form
                className="p-5 rounded-4 shadow-lg"
                style={{
                    background: '#fff',
                    maxWidth: 380,
                    width: '100%',
                }}
            >
                <h2 className="mb-4 text-center fw-bold" style={{ color: '#1976d2' }}>
                    Connexion
                </h2>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                        Adresse email
                    </label>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="Entrez votre email"
                        required
                        style={{ borderRadius: 8 }}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-semibold">
                        Mot de passe
                    </label>
                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        className="form-control"
                        id="password"
                        placeholder="Mot de passe"
                        required
                        style={{ borderRadius: 8 }}
                    />
                </div>
                <button
                    type="submit"
                    className="btn w-100"
                    style={{
                        background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)',
                        color: '#fff',
                        borderRadius: 8,
                        fontWeight: 'bold',
                        boxShadow: '0 2px 8px rgba(33, 150, 243, 0.15)',
                    }}
                >
                    Se connecter
                </button>
            </form>
        </div>
    );
}

export default page;
