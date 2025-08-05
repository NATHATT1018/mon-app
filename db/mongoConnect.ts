import mongoose from "mongoose"

export const dbconnect = async () => {
    try {
        
        await mongoose.connect(process.env.mongodb_uri_local!, {
            dbName: "mon-app-db",
        })

        return "connecté"

    } catch (error) {
        console.log(error)
    }
}