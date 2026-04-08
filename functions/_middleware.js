import staticFormsPlugin from "@cloudflare/pages-plugin-static-forms";

const json = (body, init = {}) =>
  new Response(JSON.stringify(body), {
    ...init,
    headers: {
      "content-type": "application/json; charset=UTF-8",
      ...(init.headers || {}),
    },
  });

export const onRequest = (context) =>
  staticFormsPlugin({
    async respondWith({ formData, name }) {
      if (name !== "contact") {
        return json({ message: "Unknown form submission." }, { status: 400 });
      }

      const payload = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        subject: String(formData.get("subject") || "").trim(),
        message: String(formData.get("message") || "").trim(),
        submittedAt: new Date().toISOString(),
      };

      if (!payload.email || !payload.message) {
        return json({ message: "Please include your email and a message." }, { status: 400 });
      }

      const resendApiKey = context.env.RESEND_API_KEY;
      const fromEmail = context.env.CONTACT_FROM_EMAIL;
      const toEmail = context.env.CONTACT_TO_EMAIL;

      if (!resendApiKey || !fromEmail || !toEmail) {
        return json(
          {
            message:
              "Contact form is not configured yet. Add RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL in Cloudflare Pages settings.",
          },
          { status: 500 },
        );
      }

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${resendApiKey}`,
          "content-type": "application/json; charset=UTF-8",
          "idempotency-key": crypto.randomUUID(),
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: payload.subject
            ? `New inquiry: ${payload.subject}${payload.name ? ` from ${payload.name}` : ""}`
            : `New inquiry${payload.name ? ` from ${payload.name}` : ""}`,
          reply_to: payload.email,
          text: [
            `Name: ${payload.name || "Not provided"}`,
            `Email: ${payload.email}`,
            `Subject: ${payload.subject || "Not provided"}`,
            `Submitted: ${payload.submittedAt}`,
            "",
            payload.message,
          ].join("\n"),
        }),
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        return json(
          {
            message: `Email delivery failed. Check the Resend configuration. ${errorText}`,
          },
          { status: 502 },
        );
      }

      return json({
        message: "Thanks. Your message was sent.",
      });
    },
  })(context);
