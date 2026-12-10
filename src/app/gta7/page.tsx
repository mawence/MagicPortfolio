import { Button, Column, Flex, Heading, Text } from "@/once-ui/components";
import { baseURL } from "@/app/resources";

// Remplace ces liens par les vrais fichiers (ex. placés dans /public/downloads)
const downloads = [
  {
    label: "Windows",
    description: "GTA VII 0.1.0 installer",
    icon: "windows",
    href: "https://www.mediafire.com/file/4bkjnisjoducejr/GTA_VII.zip/file",
  },
  {
    label: "macOS",
    description: "GTA VII 0.1.0 installer",
    icon: "apple",
    href: "https://www.mediafire.com/file/4bkjnisjoducejr/GTA_VII.zip/file",
  },
  {
    label: "Version Portable",
    description: "GTA VII 0.1.0",
    icon: "download",
    href: "https://www.mediafire.com/file/4bkjnisjoducejr/GTA_VII.zip/file",
  },
];

export async function generateMetadata() {
  const title = "GTA 7";
  const description = "Télécharger GTA 7 pour Windows, macOS ou en version portable.";
  const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://${baseURL}/gta7`,
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function Gta7() {
  return (
    <Flex
      maxWidth="l"
      fillWidth
      direction="row"
      mobileDirection="column"
      vertical="center"
      horizontal="center"
      gap="xl"
      paddingY="xl"
    >
      <h1 style={{ margin: 0, flex: 1, display: "flex", justifyContent: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/GTAVII_logo.png"
          alt="GTA 7"
          style={{ width: "100%", maxWidth: "30rem", height: "auto" }}
        />
      </h1>

      <Column
        flex={1}
        fillWidth
        maxWidth="s"
        gap="m"
        padding="xl"
        radius="l"
        border="neutral-medium"
        background="surface"
      >
        <Column gap="4" horizontal="center">
          <Heading as="h2" variant="heading-strong-l" align="center">
            téléchargements
          </Heading>
          <Text variant="body-default-m" onBackground="neutral-weak" align="center">
            Choisis la version adaptée à ton système.
          </Text>
        </Column>

        <Column gap="12" paddingTop="m">
          {downloads.map((item) => (
            <Button
              key={item.label}
              href={item.href}
              prefixIcon={item.icon}
              suffixIcon="download"
              label={`${item.label} — ${item.description}`}
              variant={item.icon === "download" ? "secondary" : "primary"}
              size="l"
              fillWidth
            />
          ))}
        </Column>
      </Column>
    </Flex>
  );
}
