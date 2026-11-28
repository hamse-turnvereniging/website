import { familyMemberDiscount, groupPrice, is60PlusAtEndOfThisYearDiscount, secondSportDiscount } from "../data/inschrijving.ts";

const belgianMonth = new Intl.DateTimeFormat("en-GB", { month: "numeric", timeZone: "Europe/Brussels" });
const decimalFee = new Intl.NumberFormat("nl-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function getRegistrationMonth(date: Date): number {
  return Number(belgianMonth.format(date));
}

export function formatFee(amount: number | null): string {
  if (amount === null) return "";
  return Number.isInteger(amount) ? String(amount) : decimalFee.format(amount);
}

export function getGroupFee(group: string | undefined, month: number | null): number | null {
  if (!group || !Object.hasOwn(groupPrice, group)) return null;
  const annualFee = groupPrice[group]!;
  if (month === null || month > 6) return annualFee;

  // From January through June, the fixed EUR 20 is due in full.
  const fixedFee = 20;
  const remainingMonths = 7 - month;
  return fixedFee + (annualFee - fixedFee) * remainingMonths / 10;
}

export function calculateInschrijvingAmount(input: {
  group?: string;
  is60PlusAtEndOfThisYear: boolean;
  familyMember: { check: boolean };
  secondSportCheck: boolean;
}, month: number | null) {
  const amount = getGroupFee(input.group, month);

  let discount = 0;
  discount += input.is60PlusAtEndOfThisYear ? is60PlusAtEndOfThisYearDiscount : 0;
  discount += input.familyMember.check ? familyMemberDiscount : 0;
  discount += input.secondSportCheck ? secondSportDiscount : 0;

  const discountedAmount = amount && discount ? amount - discount : null;

  return { amount, discount, discountedAmount };
}
