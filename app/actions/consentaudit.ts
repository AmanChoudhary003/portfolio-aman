"use server";
import prisma from "@/lib/prisma/prisma";

interface Consent {
  consentId: string;
  status: string;
  userAgent: string;
}

export async function AuditConsent({ consentId, status, userAgent }: Consent) {
  if (!consentId || !status || !userAgent) {
    throw new Error("Missing required consent fields");
  }
  try {
    await prisma.auditLog.upsert({
      where: {
        consentId: consentId,
      },
      update: {
        status: status,
        userAgent: userAgent,
      },
      create: {
        consentId: consentId,
        status: status,
        userAgent: userAgent,
      },
    });
    return { success: true };
  } catch (err) {
    console.log(`database error: ${err}`);
    return { success: false };
  }
}

// export async function DeleteConsent(consentId: string) {
//   try {
//     await prisma.auditLog.delete({ where: { consentId } });
//     return { success: true };
//   } catch (err) {
//     console.log(`database error: ${err}`);
//     return { success: false };
//   }
// }
