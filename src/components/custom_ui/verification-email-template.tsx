import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Link,
  Hr,
} from "@react-email/components";

export default function VerificationEmailTemplate({
  name,
  verificationUrl,
}: {
  name: string | null;
  verificationUrl: string;
}) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Text style={title}>Welcome, {name || "there"}!</Text>
          <Text style={paragraph}>
            Thank you for signing up. Please verify your email address by
            clicking the button below:
          </Text>
          <Section style={buttonContainer}>
            <Link style={button} href={verificationUrl}>
              Verify Email
            </Link>
          </Section>
          <Text style={paragraph}>
            Or copy and paste this link into your browser:
          </Text>
          <Link style={link} href={verificationUrl}>
            {verificationUrl}
          </Link>
          <Hr style={hr} />
          <Text style={footer}>
            If you didn&apos;t create an account, you can safely ignore this
            email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f5f5f5",
  fontFamily: "Arial, sans-serif",
  padding: "20px",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "30px",
  borderRadius: "8px",
  maxWidth: "600px",
};

const title = {
  color: "#333333",
  fontSize: "24px",
  fontWeight: "bold",
  marginBottom: "20px",
};

const paragraph = {
  color: "#666666",
  fontSize: "16px",
  lineHeight: "1.5",
  marginBottom: "16px",
};

const buttonContainer = {
  textAlign: "center" as const,
  marginTop: "20px",
  marginBottom: "20px",
};

const button = {
  backgroundColor: "#0070f3",
  color: "#ffffff",
  padding: "12px 24px",
  borderRadius: "6px",
  textDecoration: "none",
  display: "inline-block",
};

const link = {
  color: "#0070f3",
  fontSize: "14px",
  wordBreak: "break-all" as const,
};

const hr = {
  border: "none",
  borderTop: "1px solid #eeeeee",
  marginTop: "30px",
  marginBottom: "20px",
};

const footer = {
  color: "#999999",
  fontSize: "12px",
};
