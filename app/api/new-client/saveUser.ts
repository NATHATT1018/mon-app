import { dbconnect } from "@/db/mongoConnect";
import { ClientCollection } from "@/models/client.model";
import { NextResponse } from "next/server";


export default async function handler(req: Request) {
  if (req.method !== 'POST') {
     return NextResponse.json({message: "ok"})
  }

  const data = req.body;
  await dbconnect();

  const user = await ClientCollection.create(data);
  return NextResponse.json({ success: true, user });
}