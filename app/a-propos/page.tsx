import { Home, Users, Award, TrendingUp, Shield, Heart, Star, Calendar, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AProposPage() {
  const stats = [
    { icon: Home, value: "10,000+", label: "Logements disponibles" },
    { icon: Users, value: "50,000+", label: "Clients satisfaits" },
    { icon: Award, value: "15 ans", label: "D'expérience" },
    { icon: TrendingUp, value: "98%", label: "Taux de satisfaction" },
  ]

  const values = [
    {
      icon: Shield,
      title: "Confiance",
      description: "Nous vérifions chaque annonce et chaque propriétaire pour garantir votre sécurité.",
    },
    {
      icon: Heart,
      title: "Proximité",
      description: "Une équipe dédiée vous accompagne à chaque étape de votre recherche.",
    },
    {
      icon: Star,
      title: "Excellence",
      description: "Nous sélectionnons les meilleurs logements pour vous offrir un service premium.",
    },
  ]

  const team = [
    {
      name: "Marie Dubois",
      role: "Directrice Générale",
      description: "15 ans d'expérience dans l'immobilier, passionnée par l'innovation.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Pierre Martin",
      role: "Directeur Commercial",
      description: "Expert en négociation immobilière et développement commercial.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Sophie Laurent",
      role: "Responsable Client",
      description: "Spécialisée dans l'accompagnement client et la satisfaction utilisateur.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Thomas Durand",
      role: "Directeur Technique",
      description: "Développeur passionné, créateur de notre plateforme innovante.",
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  const milestones = [
    { year: "2009", title: "Création de LocaHome", description: "Lancement de notre première plateforme" },
    { year: "2012", title: "10,000 utilisateurs", description: "Première étape importante franchie" },
    { year: "2016", title: "Expansion nationale", description: "Présence dans toute la France" },
    { year: "2020", title: "Application mobile", description: "Lancement de notre app mobile" },
    { year: "2024", title: "IA intégrée", description: "Recommandations personnalisées par IA" },
  ]

  return (
    <div>
      <div style={{ marginTop: "5rem" }}></div>
      {/* Header */}
      <div className="hero-section border-bottom">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h1 className="display-3 fw-bold text-dark mb-4">À propos de LocaHome</h1>
              <p className="lead text-muted mb-4">
                Depuis 2009, nous révolutionnons la location immobilière en France en connectant propriétaires et
                locataires avec simplicité et confiance.
              </p>
              <Link href="/" className="btn btn-outline-primary btn-lg">
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-md-3">
                <div className="card text-center h-100 card-hover border-0 shadow">
                  <div className="card-body p-4">
                    <stat.icon size={48} className="text-primary-custom mb-3" />
                    <div className="display-6 fw-bold text-dark mb-2">{stat.value}</div>
                    <p className="text-muted mb-0">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="display-5 fw-bold text-dark mb-3">Notre mission</h2>
              <p className="lead text-muted">
                Simplifier la recherche de logement et créer des liens durables entre propriétaires et locataires
              </p>
            </div>
          </div>

          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h3 className="h2 fw-semibold text-dark mb-4">Révolutionner l'expérience immobilière</h3>
              <div className="mb-4">
                <div className="d-flex align-items-start mb-3">
                  <CheckCircle size={24} className="text-success me-3 mt-1 flex-shrink-0" />
                  <div>
                    <h5 className="fw-semibold text-dark mb-1">Transparence totale</h5>
                    <p className="text-muted mb-0">
                      Toutes les informations sont vérifiées et mises à jour en temps réel
                    </p>
                  </div>
                </div>
                <div className="d-flex align-items-start mb-3">
                  <CheckCircle size={24} className="text-success me-3 mt-1 flex-shrink-0" />
                  <div>
                    <h5 className="fw-semibold text-dark mb-1">Processus simplifié</h5>
                    <p className="text-muted mb-0">De la recherche à la signature, tout se fait en ligne</p>
                  </div>
                </div>
                <div className="d-flex align-items-start">
                  <CheckCircle size={24} className="text-success me-3 mt-1 flex-shrink-0" />
                  <div>
                    <h5 className="fw-semibold text-dark mb-1">Support personnalisé</h5>
                    <p className="text-muted mb-0">Une équipe dédiée vous accompagne à chaque étape</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <Image
                src="/placeholder.svg?height=400&width=500"
                alt="Équipe LocaHome"
                width={500}
                height={400}
                className="img-fluid rounded shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="display-5 fw-bold text-dark mb-3">Nos valeurs</h2>
              <p className="lead text-muted">
                Les principes qui guident notre action au quotidien pour vous offrir le meilleur service
              </p>
            </div>
          </div>

          <div className="row g-4">
            {values.map((value, index) => (
              <div key={index} className="col-md-4">
                <div className="card text-center h-100 card-hover border-0 shadow">
                  <div className="card-body p-4">
                    <div
                      className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                      style={{ width: "80px", height: "80px" }}
                    >
                      <value.icon size={32} className="text-primary-custom" />
                    </div>
                    <h3 className="h4 fw-semibold text-dark mb-3">{value.title}</h3>
                    <p className="text-muted">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="display-5 fw-bold text-dark mb-3">Notre équipe</h2>
              <p className="lead text-muted">
                Des professionnels passionnés qui travaillent chaque jour pour améliorer votre expérience
              </p>
            </div>
          </div>

          <div className="row g-4">
            {team.map((member, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="card text-center h-100 card-hover border-0 shadow">
                  <div className="card-body p-4">
                    <div
                      className="rounded-circle bg-primary-custom text-white d-inline-flex align-items-center justify-content-center mb-3"
                      style={{ width: "80px", height: "80px" }}
                    >
                      <span className="h4 mb-0">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <h5 className="fw-semibold text-dark mb-2">{member.name}</h5>
                    <span className="badge bg-secondary mb-3">{member.role}</span>
                    <p className="text-muted small">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="display-5 fw-bold text-dark mb-3">Notre histoire</h2>
              <p className="lead text-muted">15 ans d'innovation et de croissance au service de nos clients</p>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="d-flex mb-4">
                  <div className="flex-shrink-0">
                    <div
                      className="bg-primary-custom text-white rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: "60px", height: "60px" }}
                    >
                      <Calendar size={24} />
                    </div>
                  </div>
                  <div className="ms-4">
                    <div className="card card-hover border-0 shadow-sm">
                      <div className="card-body">
                        <div className="d-flex align-items-center mb-2">
                          <span className="badge bg-primary-custom me-2">{milestone.year}</span>
                        </div>
                        <h5 className="fw-semibold text-dark mb-2">{milestone.title}</h5>
                        <p className="text-muted mb-0">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary-custom text-white">
        <div className="container text-center">
          <h2 className="display-5 fw-bold mb-3">Rejoignez l'aventure LocaHome</h2>
          <p className="lead mb-4">
            Que vous soyez locataire ou propriétaire, découvrez pourquoi des milliers de personnes nous font confiance
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <button className="btn btn-light btn-lg">Commencer ma recherche</button>
            <button className="btn btn-outline-light btn-lg">Publier une annonce</button>
          </div>
        </div>
      </section>
    </div>
  )
}
