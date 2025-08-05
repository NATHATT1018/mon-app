"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, HelpCircle, Users, Home, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        type: "",
    })
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitted(true)
        }, 1000)
    }

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
    }

    const contactInfo = [
        {
            icon: Phone,
            title: "Téléphone",
            value: "01 23 45 67 89",
            description: "Lun-Ven 9h-18h, Sam 9h-12h",
        },
        {
            icon: Mail,
            title: "Email",
            value: "contact@locahome.fr",
            description: "Réponse sous 24h",
        },
        {
            icon: MapPin,
            title: "Adresse",
            value: "123 Avenue des Champs-Élysées",
            description: "75008 Paris, France",
        },
    ]

    const faq = [
        {
            question: "Comment publier une annonce ?",
            answer: "Créez un compte, cliquez sur 'Publier une annonce' et suivez les étapes guidées.",
        },
        {
            question: "Les visites sont-elles gratuites ?",
            answer: "Oui, toutes les visites organisées via notre plateforme sont entièrement gratuites.",
        },
        {
            question: "Comment contacter un propriétaire ?",
            answer: "Utilisez le formulaire de contact sur chaque annonce ou appelez directement.",
        },
        {
            question: "Quels sont les frais de service ?",
            answer: "Aucun frais pour les locataires. Les propriétaires paient uniquement en cas de location réussie.",
        },
    ]

    const offices = [
        {
            city: "Paris",
            address: "123 Avenue des Champs-Élysées, 75008",
            phone: "01 23 45 67 89",
            hours: "Lun-Ven 9h-18h",
        },
        {
            city: "Lyon",
            address: "45 Rue de la République, 69002",
            phone: "04 78 90 12 34",
            hours: "Lun-Ven 9h-17h",
        },
        {
            city: "Marseille",
            address: "78 La Canebière, 13001",
            phone: "04 91 23 45 67",
            hours: "Lun-Ven 9h-17h",
        },
    ]

    if (isSubmitted) {
        return (
            <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center">
                <div className="card" style={{ maxWidth: "400px" }}>
                    <div className="card-body text-center p-5">
                        <CheckCircle size={64} className="text-success mb-4" />
                        <h2 className="h3 fw-bold text-dark mb-3">Message envoyé !</h2>
                        <p className="text-muted mb-4">
                            Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
                        </p>
                        <Link href="/" className="btn btn-primary-custom">
                            Retour à l'accueil
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-light min-vh-100">
            <div style={{ marginTop: "5rem" }}></div>
            {/* Header */}
            <div className="bg-white border-bottom">
                <div className="container py-4">
                    <div className="d-flex justify-content-between align-items-center">
                        <div>
                            <h1 className="display-6 fw-bold text-dark d-flex align-items-center mb-2">
                                <MessageCircle size={32} className="me-3 text-primary-custom" />
                                Contactez-nous
                            </h1>
                            <p className="text-muted mb-0">Notre équipe est là pour vous aider</p>
                        </div>
                        <Link href="/" className="btn btn-outline-primary">
                            Retour à l'accueil
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container py-5">
                <div className="row g-5">
                    {/* Contact Form */}
                    <div className="col-lg-8">
                        <div className="card border-0 shadow">
                            <div className="card-header bg-white border-bottom">
                                <h3 className="card-title d-flex align-items-center mb-0">
                                    <Send size={24} className="me-2 text-primary-custom" />
                                    Envoyez-nous un message
                                </h3>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Nom complet *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Votre nom"
                                                value={formData.name}
                                                onChange={(e) => handleInputChange("name", e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Email *</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="votre@email.com"
                                                value={formData.email}
                                                onChange={(e) => handleInputChange("email", e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Téléphone</label>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                placeholder="01 23 45 67 89"
                                                value={formData.phone}
                                                onChange={(e) => handleInputChange("phone", e.target.value)}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Type de demande *</label>
                                            <select
                                                className="form-select"
                                                value={formData.type}
                                                onChange={(e) => handleInputChange("type", e.target.value)}
                                                required
                                            >
                                                <option value="">Sélectionnez un type</option>
                                                <option value="location">Recherche de logement</option>
                                                <option value="publication">Publication d'annonce</option>
                                                <option value="support">Support technique</option>
                                                <option value="partenariat">Partenariat</option>
                                                <option value="autre">Autre</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Sujet *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Objet de votre message"
                                            value={formData.subject}
                                            onChange={(e) => handleInputChange("subject", e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">Message *</label>
                                        <textarea
                                            className="form-control"
                                            rows={6}
                                            placeholder="Décrivez votre demande en détail..."
                                            value={formData.message}
                                            onChange={(e) => handleInputChange("message", e.target.value)}
                                            required
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="btn btn-primary-custom btn-lg w-100">
                                        <Send size={20} className="me-2" />
                                        Envoyer le message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Contact Info Sidebar */}
                    <div className="col-lg-4">
                        <div className="row g-4">
                            {/* Contact Information */}
                            <div className="col-12">
                                <div className="card border-0 shadow">
                                    <div className="card-header bg-white border-bottom">
                                        <h5 className="card-title mb-0">Informations de contact</h5>
                                    </div>
                                    <div className="card-body">
                                        {contactInfo.map((info, index) => (
                                            <div key={index} className="d-flex align-items-start mb-4">
                                                <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
                                                    <info.icon size={20} className="text-primary-custom" />
                                                </div>
                                                <div>
                                                    <h6 className="fw-semibold text-dark mb-1">{info.title}</h6>
                                                    <p className="text-dark mb-1">{info.value}</p>
                                                    <small className="text-muted">{info.description}</small>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Office Hours */}
                            <div className="col-12">
                                <div className="card border-0 shadow">
                                    <div className="card-header bg-white border-bottom">
                                        <h5 className="card-title d-flex align-items-center mb-0">
                                            <Clock size={20} className="me-2" />
                                            Horaires d'ouverture
                                        </h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>Lundi - Vendredi</span>
                                            <span className="badge bg-secondary">9h - 18h</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>Samedi</span>
                                            <span className="badge bg-secondary">9h - 12h</span>
                                        </div>
                                        <div className="d-flex justify-content-between">
                                            <span>Dimanche</span>
                                            <span className="badge bg-outline-secondary">Fermé</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className="col-12">
                                <div className="card border-0 shadow">
                                    <div className="card-header bg-white border-bottom">
                                        <h5 className="card-title mb-0">Liens rapides</h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="d-grid gap-2">
                                            <Link href="/appartements" className="btn btn-outline-primary text-start">
                                                <Home size={16} className="me-2" />
                                                Voir les appartements
                                            </Link>
                                            <Link href="/maisons" className="btn btn-outline-primary text-start">
                                                <Home size={16} className="me-2" />
                                                Voir les maisons
                                            </Link>
                                            <Link href="/residences" className="btn btn-outline-primary text-start">
                                                <Users size={16} className="me-2" />
                                                Voir les résidences
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="row mt-5">
                    <div className="col-12">
                        <div className="card border-0 shadow">
                            <div className="card-header bg-white border-bottom">
                                <h3 className="card-title d-flex align-items-center mb-0">
                                    <HelpCircle size={24} className="me-2 text-primary-custom" />
                                    Questions fréquentes
                                </h3>
                            </div>
                            <div className="card-body">
                                <div className="row g-4">
                                    {faq.map((item, index) => (
                                        <div key={index} className="col-md-6">
                                            <div className="border-start border-primary border-4 ps-3">
                                                <h6 className="fw-semibold text-dark mb-2">{item.question}</h6>
                                                <p className="text-muted mb-0">{item.answer}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Offices Section */}
                <div className="row mt-5">
                    <div className="col-12">
                        <h2 className="display-6 fw-bold text-dark mb-4 text-center">Nos bureaux</h2>
                        <div className="row g-4">
                            {offices.map((office, index) => (
                                <div key={index} className="col-md-4">
                                    <div className="card h-100 card-hover border-0 shadow">
                                        <div className="card-body">
                                            <h5 className="card-title d-flex align-items-center mb-3">
                                                <MapPin size={20} className="me-2 text-primary-custom" />
                                                {office.city}
                                            </h5>
                                            <div className="text-muted">
                                                <p className="mb-2">{office.address}</p>
                                                <p className="mb-2 d-flex align-items-center">
                                                    <Phone size={16} className="me-2" />
                                                    {office.phone}
                                                </p>
                                                <p className="mb-0 d-flex align-items-center">
                                                    <Clock size={16} className="me-2" />
                                                    {office.hours}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
