import { Box, Flex, Text } from "@chakra-ui/react";
import { useLanguage } from "../providers";

export function SiteFooter() {
  const { language } = useLanguage();

  return (
    <Box as="footer" className="footer">
      <Text className="brand"><Box as="span" className="brand-mark" />ON THE RIDGE</Text>
      <Text>{language === "en" ? "ROMANIA / A JOURNEY INTO THE SELF" : "ROMANIA / UN DRUM CATRE SINE"}</Text>
      <Flex className="footer-status" align="center"><Box as="span" />2026 / {language === "en" ? "OUTSIDE" : "IN AER LIBER"}</Flex>
    </Box>
  );
}
