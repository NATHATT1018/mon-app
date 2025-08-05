import { dbconnect } from "@/db/mongoConnect"
import { ClientCollection } from "@/models/client.model"
import { NextResponse } from "next/server"

export const POST = async (req: Request) => {
    try {
        //on recupère les info issue du frontend
        const objet = await req.json()

        //On se connecte à la db
        const database = await dbconnect()
        if(!database || database !== "connecté") {
            return NextResponse.json({message: "Erreur de connexion. Vérifié vos données."})
        }
        //On ajoute l'utilisateur à la db
        const data = new ClientCollection(objet)
        await data.save()

        return NextResponse.json({message: "ok"})

    } catch (error: any) {

        if (error.code === 11000 && error.keyValue) {
            return NextResponse.json({
                message: "Cet utilisateur existe déjà.",
                ChampsDupliqués: error.keyValue
            });
        }

        console.log(error)
        return NextResponse.json({message: "Une erreur s'est produite"})
    }
}