import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite acceder a los recursos de desarrollo (JS/HMR) desde la red local
  // (p. ej. el iPhone). Sin esto, Next 16 bloquea el JS y nada es interactivo.
  allowedDevOrigins: ['192.168.3.3'],
};

export default nextConfig;
