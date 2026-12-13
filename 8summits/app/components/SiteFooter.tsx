import { Box, Flex, Text } from "@chakra-ui/react";
import { useLanguage } from "../providers";

export function SiteFooter() {
  const { language } = useLanguage();

  return (
    <Box as="footer" className="footer">
      <Text className="brand"><Box as="span" className="brand-mark" />8SUMMITS</Text>
      <Text>ROMANIA / {language === "en" ? "CARPATHIAN MOUNTAINS" : "MUNTII CARPATI"}</Text>
      <Flex className="footer-status" align="center"><Box as="span" />2026 {language === "en" ? "PROGRAMME OPEN" : "PROGRAM DESCHIS"}</Flex>
    </Box>
  );
}
