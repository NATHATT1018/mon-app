import { ArrowRight, Play, Shield, TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import React from "react";
import './globals.css';

export default function Home() {
  return (
    <>
      <section className="hero-section position-relative py-lg-8 py-6 "
        style={{ background: "linear-gradient(120deg, #fff 60%, #ff9800 100%)", boxShadow: "0 8px 32px rgba(60,60,60,0.08)", overflow: "hidden" }}>
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h1 className="display-3 fw-bold mb-4">
                  Gestion immobilière
                  <span className="text-warning d-block">moderne</span>
                </h1>
                <p className="lead mb-4 fs-5">
                  Simplifiez la gestion de vos biens immobiliers avec notre plateforme tout-en-un.
                  Automatisation intelligente, reporting détaillé et accompagnement expert.
                </p>

                <div className="row text-center">
                  <div className="col-4">
                    <TrendingUp size={32} className="text-warning mb-2" />
                    <div className="h4 fw-bold">+25%</div>
                    <small>Rentabilité moyenne</small>
                  </div>
                  <div className="col-4">
                    <Users size={32} className="text-success mb-2" />
                    <div className="h4 fw-bold">5000+</div>
                    <small>Propriétaires</small>
                  </div>
                  <div className="col-4">
                    <Shield size={32} className="text-info mb-2" />
                    <div className="h4 fw-bold">99.9%</div>
                    <small>Disponibilité</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="position-relative">
                <div className="hero-overlay p-4">
                  <img
                    src="https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Gestion immobilière moderne"
                    className="img-fluid rounded"
                  />
                  <div className="position-absolute bottom-0 start-0 end-0 p-4">
                    <div className="bg-white bg-opacity-90 rounded p-3">
                      <div className="row">
                        <div className="col-6">
                          <small className="text-muted">Revenus ce mois</small>
                          <div className="h5 text-success fw-bold">€24,580</div>
                        </div>
                        <div className="col-6 text-end">
                          <small className="text-muted">Taux d'occupation</small>
                          <div className="h5 text-primary fw-bold">97%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ marginTop: "5rem" }}></div>

      <section
        className="features-section">
        <div className="text-center mb-5">
          <div className="">
            <span className="" style={{ color: "#e7c30dff" }}><p className="h5 fw-bold">Propriété sur demande</p></span>
            <h1 className="fw-bold">
              Explorer <span style={{ color: "#59b534ac" }}>les types d'appartements</span>
            </h1>
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center mb-5 justify-content-evenly text-center">


          <div className="card p-4 hover-shadow rounded-5 hover-border mb-3 mb-lg-0 me-2 me-lg-0" style={{ height: '16rem', width: '14rem' }}>
            <div className="card-body justify-content-center align-items-center text-center py-3">
              <Image
                src="/images/maison1.svg"
                alt="Appartement 1"
                width={100}
                height={100}
                className="img-fluid rounded mb-2"
              />
              <p className="mb-0 mt-2 fw-bold fs-6 small">VILLA</p>
              <p className="mb-0 mt-2 small">6 propriétés</p>
            </div>
          </div>


          <div className="card p-4 hover-shadow rounded-5 hover-border mb-3 mb-lg-0 me-2 me-lg-0" style={{ height: '16rem', width: '14rem' }}>
            <div className="card-body justify-content-center text-center py-3">
              <Image
                src="/images/maison1.svg"
                alt="Appartement 1"
                width={100}
                height={100}
                className="img-fluid rounded mb-2"
              />
              <p className="mb-0 mt-2 small">Appartement 1</p>
            </div>
          </div>


          <div className="card p-4 hover-shadow rounded-5 hover-border mb-3 mb-lg-0 me-2 me-lg-0" style={{ height: '16rem', width: '14rem' }}>
            <div className="card-body justify-content-center text-center py-3">
              <Image
                src="/images/appartement.jpg"
                alt="Appartement 1"
                width={100}
                height={100}
                className="img-fluid rounded mb-2"
              />
              <p className="mb-0 mt-2 fw-bold fs-6 small">APPARTEMENT</p>
              <p className="mb-0 mt-2 small">6 propriétés</p>
            </div>
          </div>


          <div className="card p-4 hover-shadow rounded-5 hover-border mb-3 mb-lg-0 me-2 me-lg-0" style={{ height: '16rem', width: '14rem' }}>
            <div className="card-body justify-content-center text-center py-3">
              <Image
                src="/images/maison1.svg"
                alt="Appartement 1"
                width={100}
                height={100}
                className="img-fluid rounded mb-2"
              />
              <p className="mb-0 mt-2 small">Appartement 1</p>
            </div>
          </div>


          <div className="card p-4 hover-shadow rounded-5 hover-border mb-3 mb-lg-0 me-2 me-lg-0" style={{ height: '16rem', width: '14rem' }}>
            <div className="card-body justify-content-center text-center py-3">
              <Image
                src="/images/maison1.svg"
                alt="Appartement 1"
                width={100}
                height={100}
                className="img-fluid rounded mb-2"
              />
              <p className="mb-0 mt-2 small">Appartement 1</p>
            </div>
          </div>


        </div>

      </section >

      <div style={{ marginTop: "4rem" }}></div>

      <section className="annonce-section  py-5" style={{}}>
        <div className="text-center mb-5">
          <h1 className="fw-bold">Nos dernières <span style={{ color: "#59b534ac" }}>annonces</span></h1>
          <p className="text-muted">Découvrez nos dernières annonces immobilières disponibles.</p>
        </div>

        <div className="container ">
          <nav>
            <div className="nav nav-tabs" id="nav-tab" role="tablist">
              <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home" aria-selected="true">VILLA</button>
              <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab" data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile" aria-selected="false">MAISON</button>
              <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab" data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact" aria-selected="false">APPARTEMENT</button>
            </div>
          </nav>
          <div className="tab-content" id="nav-tabContent">
            <div className="tab-pane fade show active" id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab" tabIndex={0}>
          
            </div>
            <div className="tab-pane fade" id="nav-profile" role="tabpanel" aria-labelledby="nav-profile-tab" tabIndex={0}>
                
            </div>

            <div className="tab-pane fade" id="nav-contact" role="tabpanel" aria-labelledby="nav-contact-tab" tabIndex={0}>...</div>
            <div className="tab-pane fade" id="nav-disabled" role="tabpanel" aria-labelledby="nav-disabled-tab" tabIndex={0}>...</div>
          </div>
        </div>
      </section>


    </>
  );
}
