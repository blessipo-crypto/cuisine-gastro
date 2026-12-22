package com.atlas.chefsetoiles;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Intro sonore (cliquetis de l'etoile, Phil 2026-12-22) : la WebView
        // Android bloque par defaut l'autoplay avec son sans geste. On
        // autorise la lecture media sans geste pour notre propre app ;
        // le reglage dans l'app permet toujours de couper le son.
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge
                .getWebView()
                .getSettings()
                .setMediaPlaybackRequiresUserGesture(false);
        }
    }
}
