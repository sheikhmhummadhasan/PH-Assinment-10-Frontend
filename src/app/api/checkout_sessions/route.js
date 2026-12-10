
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { authHeader } from "@/app/lib/machin";
import { stripe } from "@/app/lib/stripe";

export const POST = async (request) => {
  try {
    const formData = await request.formData();

    const ticketId = formData.get("ticketId");
    const quantity = Number(formData.get("quantity"));

    if (!ticketId || !Number.isInteger(quantity) || quantity < 1) {
      return NextResponse.json(
        { error: "Invalid ticket or quantity" },
        { status: 400 }
      );
    }

    const ticketResponse = await fetch(
      `${process.env.NEXT_PUBLIC_SURVER_URI}/tickets/${ticketId}`,
      { cache: "no-store",
        headers: {
          ...(await authHeader())
        }
       }
    );

    if (!ticketResponse.ok) {
      return NextResponse.json(
        { error: "Ticket not found" },
        { status: 404 }
      );
    }

    const ticket = await ticketResponse.json();

    if (ticket.status !== "approved") {
      return NextResponse.json(
        { error: "Ticket is not available" },
        { status: 400 }
      );
    }

    if (quantity > ticket.quantity) {
      return NextResponse.json(
        { error: "Not enough available tickets" },
        { status: 400 }
      );
    }

    const headersList = await headers();
    const origin = headersList.get("origin");

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "bdt",
            product_data: {
              name: ticket.ticketTitle,
            },
            unit_amount: Math.round(Number(ticket.price) * 100),
          },

          quantity: quantity,
        },
      ],

      mode: "payment",

      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${origin}/cancel`,

      metadata: {
        ticketId: String(ticketId),
        quantity: String(quantity),
      },
    });

    return NextResponse.redirect(session.url, 303);

  } catch (err) {
    console.error("Stripe Checkout Error:", err);

    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
};
