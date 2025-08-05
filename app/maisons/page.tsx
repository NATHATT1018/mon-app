import { MapPin, Bed, Bath, Square, Heart, Filter, SlidersHorizontal, Home, TreePine } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function MaisonsPage() {
  const maisons = [
    {
      id: 1,
      title: "Maison familiale avec jardin",
      price: 2200,
      location: "Boulogne-Billancourt",
      bedrooms: 4,
      bathrooms: 2,
      surface: 120,
      terrain: 300,
      features: ["Jardin", "Garage", "Terrasse", "Cheminée"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Jardin",
    },
    {
      id: 2,
      title: "Villa moderne avec piscine",
      price: 3500,
      location: "Neuilly-sur-Seine",
      bedrooms: 5,
      bathrooms: 3,
      surface: 180,
      terrain: 500,
      features: ["Piscine", "Garage 2 places", "Dressing", "Bureau"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Piscine",
    },
    {
      id: 3,
      title: "Maison de ville rénovée",
      price: 1800,
      location: "Vincennes",
      bedrooms: 3,
      bathrooms: 2,
      surface: 90,
      terrain: 150,
      features: ["Rénovée", "Proche RER", "Cave", "Grenier"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Rénovée",
    },
    {
      id: 4,
      title: "Pavillon avec dépendance",
      price: 2800,
      location: "Saint-Maur-des-Fossés",
      bedrooms: 4,
      bathrooms: 2,
      surface: 140,
      terrain: 400,
      features: ["Dépendance", "Garage", "Jardin arboré", "Calme"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Dépendance",
    },
    {
      id: 5,
      title: "Maison contemporaine",
      price: 2600,
      location: "Issy-les-Moulineaux",
      bedrooms: 4,
      bathrooms: 3,
      surface: 130,
      terrain: 250,
      features: ["Contemporaine", "Domotique", "Terrasse", "Parking"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Moderne",
    },
    {
      id: 6,
      title: "Longère avec caractère",
      price: 2400,
      location: "Rueil-Malmaison",
      bedrooms: 5,
      bathrooms: 2,
      surface: 160,
      terrain: 600,
      features: ["Caractère", "Poutres", "Grand jardin", "Cheminée"],
      image: "/placeholder.svg?height=300&width=400",
      badge: "Caractère",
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
                <Home size={32} className="me-3 text-success-custom" />
                Maisons à louer
              </h1>
              <p className="text-muted mb-0">{maisons.length} maisons disponibles</p>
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
                    <input type="text" className="form-control" placeholder="Ville, département..." />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Budget (€/mois)</label>
                  <input type="range" className="form-range" min="800" max="5000" />
                  <div className="d-flex justify-content-between small text-muted">
                    <span>800€</span>
                    <span>5000€</span>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Nombre de chambres</label>
                  <select className="form-select">
                    <option>Toutes</option>
                    <option>2 chambres</option>
                    <option>3 chambres</option>
                    <option>4 chambres</option>
                    <option>5+ chambres</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Surface habitable (m²)</label>
                  <input type="range" className="form-range" min="60" max="300" />
                  <div className="d-flex justify-content-between small text-muted">
                    <span>60m²</span>
                    <span>300m²</span>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Surface terrain (m²)</label>
                  <input type="range" className="form-range" min="50" max="1000" />
                  <div className="d-flex justify-content-between small text-muted">
                    <span>50m²</span>
                    <span>1000m²</span>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Équipements</label>
                  {["Jardin", "Garage", "Piscine", "Terrasse", "Cheminée", "Dépendance"].map((feature) => (
                    <div key={feature} className="form-check">
                      <input className="form-check-input" type="checkbox" />
                      <label className="form-check-label small">{feature}</label>
                    </div>
                  ))}
                </div>

                <button className="btn btn-success-custom w-100">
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
                  <option>Surface</option>
                </select>
              </div>
              <div className="text-muted small">{maisons.length} résultats</div>
            </div>

            {/* Houses Grid */}
            <div className="row g-4">
              {maisons.map((maison) => (
                <div key={maison.id} className="col-md-6">
                  <div className="card h-100 card-hover border-0 shadow">
                    <div className="position-relative">
                      <Image
                        src={maison.image || "/placeholder.svg"}
                        alt={maison.title}
                        width={400}
                        height={250}
                        className="card-img-top img-hover"
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                      <button className="btn btn-light btn-sm position-absolute top-0 end-0 m-3">
                        <Heart size={16} />
                      </button>
                      {maison.badge && (
                        <span className="badge bg-success-custom position-absolute top-0 start-0 m-3">
                          {maison.badge}
                        </span>
                      )}
                    </div>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title">{maison.title}</h5>
                        <span className="h4 fw-bold text-success-custom">{maison.price}€</span>
                      </div>
                      <p className="text-muted mb-3">
                        <MapPin size={16} className="me-1" />
                        {maison.location}
                      </p>
                      <div className="d-flex gap-3 text-muted small mb-3">
                        <span>
                          <Bed size={16} className="me-1" />
                          {maison.bedrooms} ch.
                        </span>
                        <span>
                          <Bath size={16} className="me-1" />
                          {maison.bathrooms} SDB
                        </span>
                        <span>
                          <Square size={16} className="me-1" />
                          {maison.surface}m²
                        </span>
                        <span>
                          <TreePine size={16} className="me-1" />
                          {maison.terrain}m²
                        </span>
                      </div>
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {maison.features.map((feature, index) => (
                          <span key={index} className="badge bg-secondary small">
                            {feature}
                          </span>
                        ))}
                      </div>
                      <div className="d-grid gap-2 d-md-flex">
                        <button className="btn btn-success-custom flex-fill">Voir les détails</button>
                        <button className="btn btn-outline-success flex-fill">Contacter</button>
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
