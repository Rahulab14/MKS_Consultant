import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return NextResponse.json({ error: "Incorrect password" });

    return NextResponse.json({ message: "Login Successful", user });
  } catch (error) {
    return NextResponse.json({ error: error.message });
  }
}
