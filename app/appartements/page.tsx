import { MapPin, Bed, Bath, Square, Heart, Filter, SlidersHorizontal, Building } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AppartementsPage() {
  const appartements = [
    {
      id: 1,
      title: "Studio moderne centre-ville",
      price: 850,
      location: "Paris 1er, Châtelet",
      bedrooms: 1,
      bathrooms: 1,
      surface: 25,
      features: ["Wifi", "Meublé", "Ascenseur"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Nouveau",
    },
    {
      id: 2,
      title: "T2 lumineux avec balcon",
      price: 1200,
      location: "Paris 11ème, République",
      bedrooms: 2,
      bathrooms: 1,
      surface: 45,
      features: ["Balcon", "Parking", "Cave"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Coup de cœur",
    },
    {
      id: 3,
      title: "T3 rénové proche métro",
      price: 1650,
      location: "Paris 15ème, Vaugirard",
      bedrooms: 3,
      bathrooms: 2,
      surface: 75,
      features: ["Rénové", "Proche métro", "Calme"],
      image: "/placeholder.svg?height=300&width=400",
      badge: null,
    },
    {
      id: 4,
      title: "T4 familial avec terrasse",
      price: 2100,
      location: "Paris 16ème, Trocadéro",
      bedrooms: 4,
      bathrooms: 2,
      surface: 95,
      features: ["Terrasse", "Haut standing", "Concierge"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Premium",
    },
    {
      id: 5,
      title: "Duplex avec mezzanine",
      price: 1800,
      location: "Paris 10ème, Canal St-Martin",
      bedrooms: 3,
      bathrooms: 2,
      surface: 80,
      features: ["Duplex", "Mezzanine", "Caractère"],
      image: "/placeholder.svg?height=300&width=400",
      badge: null,
    },
    {
      id: 6,
      title: "T2 avec vue sur Seine",
      price: 1450,
      location: "Paris 4ème, Île Saint-Louis",
      bedrooms: 2,
      bathrooms: 1,
      surface: 50,
      features: ["Vue Seine", "Historique", "Charme"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Vue exceptionnelle",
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
                <Building size={32} className="me-3 text-primary-custom" />
                Appartements à louer
              </h1>
              <p className="text-muted mb-0">{appartements.length} appartements disponibles</p>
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
                    <input type="text" className="form-control" placeholder="Quartier, arrondissement..." />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Budget (€/mois)</label>
                  <input type="range" className="form-range" min="300" max="3000" />
                  <div className="d-flex justify-content-between small text-muted">
                    <span>300€</span>
                    <span>3000€</span>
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
                  <label className="form-label fw-semibold">Surface (m²)</label>
                  <input type="range" className="form-range" min="15" max="150" />
                  <div className="d-flex justify-content-between small text-muted">
                    <span>15m²</span>
                    <span>150m²</span>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Équipements</label>
                  {["Balcon/Terrasse", "Parking", "Ascenseur", "Cave", "Meublé", "Animaux acceptés"].map((feature) => (
                    <div key={feature} className="form-check">
                      <input className="form-check-input" type="checkbox" />
                      <label className="form-check-label small">{feature}</label>
                    </div>
                  ))}
                </div>

                <button className="btn btn-primary-custom w-100">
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
                  <option>Plus récents</option>
                  <option>Prix croissant</option>
                  <option>Prix décroissant</option>
                  <option>Surface</option>
                </select>
              </div>
              <div className="text-muted small">{appartements.length} résultats</div>
            </div>

            {/* Apartments Grid */}
            <div className="row g-4">
              {appartements.map((apt) => (
                <div key={apt.id} className="col-md-6">
                  <div className="card h-100 card-hover border-0 shadow">
                    <div className="position-relative">
                      <Image
                        src={apt.image || "/placeholder.svg"}
                        alt={apt.title}
                        width={400}
                        height={250}
                        className="card-img-top img-hover"
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                      <button className="btn btn-light btn-sm position-absolute top-0 end-0 m-3">
                        <Heart size={16} />
                      </button>
                      {apt.badge && (
                        <span className="badge bg-primary-custom position-absolute top-0 start-0 m-3">{apt.badge}</span>
                      )}
                    </div>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title">{apt.title}</h5>
                        <span className="h4 fw-bold text-primary-custom">{apt.price}€</span>
                      </div>
                      <p className="text-muted mb-3">
                        <MapPin size={16} className="me-1" />
                        {apt.location}
                      </p>
                      <div className="d-flex gap-3 text-muted small mb-3">
                        <span>
                          <Bed size={16} className="me-1" />
                          {apt.bedrooms} pièce{apt.bedrooms > 1 ? "s" : ""}
                        </span>
                        <span>
                          <Bath size={16} className="me-1" />
                          {apt.bathrooms} SDB
                        </span>
                        <span>
                          <Square size={16} className="me-1" />
                          {apt.surface}m²
                        </span>
                      </div>
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {apt.features.map((feature, index) => (
                          <span key={index} className="badge bg-secondary small">
                            {feature}
                          </span>
                        ))}
                      </div>
                      <div className="d-grid gap-2 d-md-flex">
                        <button className="btn btn-primary-custom flex-fill">Voir les détails</button>
                        <button className="btn btn-outline-primary flex-fill">Contacter</button>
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
