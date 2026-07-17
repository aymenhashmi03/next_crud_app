import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    const existingUser = await User.findOne({
      username: "admin",
    });

    if (existingUser) {
      return NextResponse.json({
        message: "Admin already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash("123456", 10);

    await User.create({
      username: "admin",
      password: hashedPassword,
    });

    return NextResponse.json({
      message: "Admin created successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}