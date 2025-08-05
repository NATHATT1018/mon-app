"use client"
import { Deconnexion } from '@/controllers/deconnect'
import { Box, Cog, Dock, LogOut, Paperclip, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

function VendeurSidebar() {


 const path = usePathname()
 const router = useRouter()

 useEffect(() => {
    console.log(path)
 }, [path])

  return (
    <div className='vh-100 bg-light'>
        <div className="bg-primary p-4">
            <h2 className='text-light fw-bold'>E-Shop</h2>
        </div>
      <div className="p-4">
          <div className="mb-3">
            <Link href={"/vendeur/dashboard"} className={`btn ${path === "/vendeur/dashboard" ? "btn-warning" : "btn-secondary"} w-100 text-start btn-lg`}><Cog /> Tableau de bord</Link>
          </div>
            <div className="mb-3">
                <Link href={"/vendeur/produits"} className={`btn ${path === "/vendeur/produits" ? "btn-warning" : "btn-secondary"} w-100 text-start btn-lg`} ><Box /> Mes produits</Link>
            </div>
           <div className="mb-3">
             <Link href={"/vendeur/commandes"} className={`btn ${path === "/vendeur/commandes" ? "btn-warning" : "btn-secondary"} w-100 text-start btn-lg`}><ShoppingBag /> Mes commandes</Link>
           </div>
            <div className="mb-3">
                <Link href={"/vendeur/promo"} className={`btn ${path === "/vendeur/promo" ? "btn-warning" : "btn-secondary"} w-100 text-start btn-lg`}><Paperclip /> Promotions</Link>
            </div>
      </div>

      <div className='position-absolute bottom-0 start-0 end-0 p-3'>
        <button className='btn btn-danger w-100 text-start' onClick={() => Deconnexion(router)}><LogOut /> Se deconnecter</button>
      </div>
    </div>
  )
}

export default VendeurSidebar
