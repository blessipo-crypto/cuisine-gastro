import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.atlas.chefsetoiles',
  appName: 'Des étoiles à l’assiette',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
