import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { amount } = await req.json();

    if (!amount || amount <= 0) {
      return new NextResponse("Invalid amount", { status: 400 });
    }

    // In a real app, this would be triggered after a successful Stripe/PayPal payment
    // For now, we simulate a successful top-up
    const updatedUser = await prisma.user.update({
      where: { email: session.user.email! },
      data: {
        credits: { increment: amount }
      }
    });

    return NextResponse.json({ 
      success: true, 
      newBalance: updatedUser.credits 
    });
  } catch (error) {
    console.error("[CREDITS_TOPUP]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
