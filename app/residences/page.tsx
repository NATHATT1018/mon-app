import {
  MapPin,
  Bed,
  Bath,
  Square,
  Heart,
  Filter,
  SlidersHorizontal,
  TreePine,
  Waves,
  Dumbbell,
  Shield,
  Car,
  Wifi,
  Users,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ResidencesPage() {
  const residences = [
    {
      id: 1,
      title: "Résidence Le Parc Royal",
      price: 1800,
      location: "Paris 16ème, Bois de Boulogne",
      bedrooms: 3,
      bathrooms: 2,
      surface: 85,
      services: ["Piscine", "Salle de sport", "Conciergerie", "Parking"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Services premium",
    },
    {
      id: 2,
      title: "Résidence Les Jardins",
      price: 1400,
      location: "Neuilly-sur-Seine",
      bedrooms: 2,
      bathrooms: 1,
      surface: 65,
      services: ["Jardin privatif", "Gardien", "Local vélos", "Terrasse"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Jardin privatif",
    },
    {
      id: 3,
      title: "Résidence Horizon",
      price: 2200,
      location: "La Défense",
      bedrooms: 4,
      bathrooms: 2,
      surface: 95,
      services: ["Vue panoramique", "Salle de réunion", "Wifi", "Ascenseur"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Vue panoramique",
    },
    {
      id: 4,
      title: "Résidence Aqua",
      price: 1600,
      location: "Boulogne-Billancourt",
      bedrooms: 2,
      bathrooms: 2,
      surface: 70,
      services: ["Piscine intérieure", "Spa", "Sauna", "Parking souterrain"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Spa & Wellness",
    },
    {
      id: 5,
      title: "Résidence Campus",
      price: 1200,
      location: "Créteil",
      bedrooms: 1,
      bathrooms: 1,
      surface: 45,
      services: ["Salle d'étude", "Laverie", "Espace détente", "Sécurité 24h"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Étudiants",
    },
    {
      id: 6,
      title: "Résidence Prestige",
      price: 2800,
      location: "Paris 8ème, Champs-Élysées",
      bedrooms: 4,
      bathrooms: 3,
      surface: 120,
      services: ["Conciergerie 24h", "Valet parking", "Room service", "Terrasse"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Luxe",
    },
  ]

  return (
    <div className="bg-light min-vh-100">
     <div style={{ marginTop: "5rem" }}></div>
      {/* Header */}
      <div className="bg-white border-bottom">
        <div className="container py-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="display-6 fw-bold text-dark d-flex align-items-center mb-2">
                <TreePine size={32} className="me-3 text-info-custom" />
                Résidences avec services
              </h1>
              <p className="text-muted mb-0">{residences.length} résidences disponibles</p>
            </div>
            <Link href="/" className="btn btn-outline-primary">
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          {/* Filters Sidebar */}
          <div className="col-lg-3">
            <div className="card sticky-top-custom">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center mb-4">
                  <SlidersHorizontal size={20} className="me-2" />
                  Filtres
                </h5>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Localisation</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <MapPin size={16} className="text-muted" />
                    </span>
                    <input type="text" className="form-control" placeholder="Ville, quartier..." />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Budget (€/mois)</label>
                  <input type="range" className="form-range" min="800" max="4000" />
                  <div className="d-flex justify-content-between small text-muted">
                    <span>800€</span>
                    <span>4000€</span>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Nombre de pièces</label>
                  <select className="form-select">
                    <option>Toutes</option>
                    <option>1 pièce</option>
                    <option>2 pièces</option>
                    <option>3 pièces</option>
                    <option>4+ pièces</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Services inclus</label>
                  {[
                    "Piscine",
                    "Salle de sport",
                    "Conciergerie",
                    "Parking",
                    "Spa/Sauna",
                    "Sécurité 24h",
                    "Wifi",
                    "Laverie",
                  ].map((service) => (
                    <div key={service} className="form-check">
                      <input className="form-check-input" type="checkbox" />
                      <label className="form-check-label small">{service}</label>
                    </div>
                  ))}
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Type de résidence</label>
                  <select className="form-select">
                    <option>Tous types</option>
                    <option>Luxe</option>
                    <option>Étudiants</option>
                    <option>Seniors</option>
                    <option>Business</option>
                  </select>
                </div>

                <button className="btn btn-info-custom w-100">
                  <Filter size={16} className="me-2" />
                  Appliquer les filtres
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="col-lg-9">
            {/* Sort and View Options */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="d-flex align-items-center gap-3">
                <select className="form-select" style={{ width: "200px" }}>
                  <option>Plus récentes</option>
                  <option>Prix croissant</option>
                  <option>Prix décroissant</option>
                  <option>Plus de services</option>
                </select>
              </div>
              <div className="text-muted small">{residences.length} résultats</div>
            </div>

            {/* Residences Grid */}
            <div className="row g-4">
              {residences.map((residence) => (
                <div key={residence.id} className="col-md-6">
                  <div className="card h-100 card-hover border-0 shadow">
                    <div className="position-relative">
                      <Image
                        src={residence.image || "/placeholder.svg"}
                        alt={residence.title}
                        width={400}
                        height={250}
                        className="card-img-top img-hover"
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                      <button className="btn btn-light btn-sm position-absolute top-0 end-0 m-3">
                        <Heart size={16} />
                      </button>
                      {residence.badge && (
                        <span className="badge bg-info-custom position-absolute top-0 start-0 m-3">
                          {residence.badge}
                        </span>
                      )}
                    </div>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title">{residence.title}</h5>
                        <span className="h4 fw-bold text-info-custom">{residence.price}€</span>
                      </div>
                      <p className="text-muted mb-3">
                        <MapPin size={16} className="me-1" />
                        {residence.location}
                      </p>
                      <div className="d-flex gap-3 text-muted small mb-3">
                        <span>
                          <Bed size={16} className="me-1" />
                          {residence.bedrooms} pièce{residence.bedrooms > 1 ? "s" : ""}
                        </span>
                        <span>
                          <Bath size={16} className="me-1" />
                          {residence.bathrooms} SDB
                        </span>
                        <span>
                          <Square size={16} className="me-1" />
                          {residence.surface}m²
                        </span>
                      </div>

                      {/* Services Icons */}
                      <div className="d-flex gap-2 mb-3">
                        {residence.services.includes("Piscine") && (
                          <span className="text-primary" title="Piscine">
                            <Waves size={16} />
                          </span>
                        )}
                        {residence.services.includes("Salle de sport") && (
                          <span className="text-success" title="Salle de sport">
                            <Dumbbell size={16} />
                          </span>
                        )}
                        {residence.services.includes("Conciergerie") && (
                          <span className="text-info" title="Conciergerie">
                            <Users size={16} />
                          </span>
                        )}
                        {residence.services.includes("Sécurité 24h") && (
                          <span className="text-danger" title="Sécurité 24h">
                            <Shield size={16} />
                          </span>
                        )}
                        {residence.services.includes("Parking") && (
                          <span className="text-secondary" title="Parking">
                            <Car size={16} />
                          </span>
                        )}
                        {residence.services.includes("Wifi") && (
                          <span className="text-info" title="Wifi">
                            <Wifi size={16} />
                          </span>
                        )}
                      </div>

                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {residence.services.slice(0, 3).map((service, index) => (
                          <span key={index} className="badge bg-secondary small">
                            {service}
                          </span>
                        ))}
                        {residence.services.length > 3 && (
                          <span className="badge bg-secondary small">+{residence.services.length - 3} autres</span>
                        )}
                      </div>
                      <div className="d-grid gap-2 d-md-flex">
                        <button className="btn btn-info-custom flex-fill">Voir les détails</button>
                        <button className="btn btn-outline-info flex-fill">Contacter</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <nav className="mt-5">
              <ul className="pagination justify-content-center">
                <li className="page-item disabled">
                  <span className="page-link">Précédent</span>
                </li>
                <li className="page-item active">
                  <span className="page-link">1</span>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    2
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    3
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    Suivant
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
