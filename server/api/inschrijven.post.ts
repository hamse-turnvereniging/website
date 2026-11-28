import * as v from "valibot";

import emailTemplate from "~~/server/assets/templates/email/inschrijving";
import { familyMemberDiscount, is60PlusAtEndOfThisYearDiscount, secondSportDiscount } from "#shared/data/inschrijving";
import { schema } from "#shared/schemas/inschrijving";
import { calculateInschrijvingAmount, formatFee, getRegistrationMonth } from "#shared/utils/inschrijving-pricing";
import { inschrijvingen } from "hub:db:schema";

export default defineEventHandler(async (event) => {
  const validationResult = await readValidatedBody(event, (body) => v.safeParse(schema, body));

  if (!validationResult.success) {
    return {
      error: null,
      success: false,
      validationErrors: validationResult.issues,
    };
  }

  const input = validationResult.output;
  const publicId = crypto.randomUUID();

  const createdAt = new Date();
  const pricing = calculateInschrijvingAmount(input, getRegistrationMonth(createdAt));

  try {
    // Save to database
    await db.insert(inschrijvingen).values({
      publicId,
      data: JSON.stringify({ ...input, paymentAmount: pricing.discountedAmount ?? pricing.amount }),
      createdAt,
    });

    // Send email
    const headers = new Headers();
    headers.append("api-key", process.env.BREVO_API_KEY!);
    headers.append("Content-Type", "application/json");

    const to: { name: string; email: string }[] = [];

    if (input.group) {
      if (
        input.group === "Turnen - 1ste kleuterklas" ||
        input.group === "Turnen - 2de en 3de kleuterklas" ||
        input.group === "Turnen - 1ste, 2de en 3de leerjaar" ||
        input.group === "Turnen - vanaf het 4de leerjaar" ||
        input.group === "Trampoline"
      ) {
        to.push({
          name: `${input.parent1.firstName} ${input.parent1.lastName}`,
          email: input.parent1.email,
        });

        if (input.parent2.email) {
          to.push({
            name: `${input.parent2.firstName} ${input.parent2.lastName}`,
            email: input.parent2.email,
          });
        }
      } else if (
        input.group === "BBB" ||
        input.group === "Callanetics" ||
        input.group === "Net-voetbal"
      ) {
        to.push({
          name: `${input.firstName} ${input.lastName}`,
          email: input.email,
        });
      }
    }

    const subject = `Bevestiging inschrijving - ${input.firstName} ${input.lastName} (${input.group} - Sporthal ${input.location})`;
    const qrCodeImageUrl = pricing.amount
      ? `https://www.hamseturnvereniging.be/api/inschrijven/${publicId}/qr-code.png`
      : null;

    const htmlContent = emailTemplate({
      ...input,
      subject,
      amount: formatFee(pricing.amount),
      discountedAmount: formatFee(pricing.discountedAmount),
      is60PlusAtEndOfThisYearDiscount,
      familyMemberDiscount,
      secondSportDiscount,
      qrCodeImageUrl,
    });

    await $fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      body: {
        to,
        bcc: [
          {
            email: "info@hamseturnvereniging.be",
            name: "Hamse Turnvereniging",
          },
        ],
        replyTo: {
          email: "info@hamseturnvereniging.be",
          name: "Hamse Turnvereniging",
        },
        sender: {
          email: "inschrijvingen@hamseturnvereniging.be",
          name: "Hamse Turnvereniging",
        },
        subject,
        htmlContent,
      },
      headers,
    });
  } catch (error) {
    console.error(error);

    return {
      error,
      success: false,
      validationErrors: null,
    };
  }

  return {
    error: null,
    success: true,
    pricing,
    createdAt: createdAt.toISOString(),
    validationErrors: null,
  };
});
