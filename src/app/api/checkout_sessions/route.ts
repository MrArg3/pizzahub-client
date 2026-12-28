import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '@/lib/stripe';

function getErrorDetails(error: unknown) {
  if (error instanceof Error) {
    const statusCode =
      "statusCode" in error && typeof error.statusCode === "number"
        ? error.statusCode
        : 500;
    return { message: error.message, statusCode };
  }

  return { message: "Unable to create checkout session.", statusCode: 500 };
}

export async function POST() {
  try {
    const headersList = await headers()
    const origin =
      headersList.get('origin') ||
      headersList.get('x-forwarded-host') ||
      headersList.get('host')

    if (!origin) {
      return NextResponse.json(
        { error: "Unable to determine the checkout URL." },
        { status: 400 },
      )
    }

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          // Provide the exact Price ID (for example, price_1234) of the product you want to sell
          price: 'price_1UrGecJullRyBDjVulVaIbQm',
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      automatic_tax: {enabled: true},
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      integration_identifier: '{{INTEGRATION_ID}}',
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 502 },
      )
    }

    return NextResponse.redirect(session.url, 303)
  } catch (error) {
    const details = getErrorDetails(error)
    return NextResponse.json(
      { error: details.message },
      { status: details.statusCode }
    )
  }
}