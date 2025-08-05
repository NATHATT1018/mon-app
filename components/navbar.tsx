'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { FaUser } from 'react-icons/fa'
import { ThemeToggle } from "@/components/theme-toggle"


function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.user-dropdown')) {
                setUserDropdownOpen(false);
            }
        };
        if (userDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [userDropdownOpen]);



    return (
        <nav className={`navbar navbar-expand-lg fixed-top shadow-sm ${scrolled ? 'bg-light navbar-light' : 'bg-transparent navbar-dark'}`}>
            <div className="container">
                <Link className="navbar-brand text-dark fw-bold" href="/">MonApp</Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item">
                            <Link href="/appartements" className="nav-link text-muted">
                                Appartements
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/maisons" className="nav-link text-muted">
                                Maisons
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/residences" className="nav-link text-muted">
                                Résidences
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/a-propos" className="nav-link text-muted">
                                À propos
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/contact" className="nav-link text-muted">
                                Contact
                            </Link>
                        </li>
                    </ul>
                    <div className="user-dropdown position-relative">
                        <button
                            className="btn btn-outline-secondary rounded-circle d-flex align-items-center"
                            style={{ width: 40, height: 40 }}
                            onClick={() => setUserDropdownOpen((open) => !open)}
                            aria-label="Utilisateur"
                        >
                            <FaUser />
                        </button>
                        {userDropdownOpen && (
                            <ul
                                className="dropdown-menu dropdown-menu-end show p-3 shadow-lg rounded"
                                style={{
                                    position: 'absolute',
                                    right: 0,
                                    top: '110%',
                                    minWidth: 180,
                                    background: 'linear-gradient(135deg, #f8fafcff 0%, #e2e8f0 100%)',
                                    border: 'none',
                                }}
                            >
                                <li>
                                    <Link
                                        className="dropdown-item fw-semibold text-primary py-2 px-3 rounded mb-2"
                                        href="/signup"
                                        style={{
                                            transition: 'background 0.2s',
                                        }}
                                    >
                                        S'inscrire
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="dropdown-item fw-semibold text-success py-2 px-3 rounded"
                                        href="/login"
                                        style={{
                                            transition: 'background 0.2s',
                                        }}
                                    >
                                        Connexion
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>
                    <div className="d-flex gap-2 mx-3 align-items-center">
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
