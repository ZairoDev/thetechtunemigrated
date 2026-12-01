"use client";

import { useEffect } from "react";
import { loadRawScript } from "@/lib/loadRawScript";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    jQuery?: any;
    revapi19?: unknown;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function waitForJQuery(timeoutMs = 15000): Promise<any> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      if (window.jQuery) {
        resolve(window.jQuery);
        return;
      }
      if (Date.now() - start > timeoutMs) {
        reject(new Error("jQuery not available"));
        return;
      }
      window.setTimeout(tick, 50);
    };
    tick();
  });
}

export default function HomeRevSlider() {
  useEffect(() => {
    let cancelled = false;

    async function boot() {
      const slider = document.getElementById("rev_slider_19_1");
      if (!slider) return;

      await waitForJQuery();
      if (cancelled) return;

      await loadRawScript("vendor/revslider/js/jquery.themepunch.tools.min.js");
      await loadRawScript("vendor/revslider/js/jquery.themepunch.revolution.min.js");
      await loadRawScript(
        "vendor/revslider/js/extensions/revolution.extension.layeranimation.min.js",
      );
      await loadRawScript(
        "vendor/revslider/js/extensions/revolution.extension.navigation.min.js",
      );
      await loadRawScript(
        "vendor/revslider/js/extensions/revolution.extension.parallax.min.js",
      );
      await loadRawScript(
        "vendor/revslider/js/extensions/revolution.extension.slideanims.min.js",
      );
      if (cancelled) return;

      const tpj = window.jQuery!;
      const $slider = tpj("#rev_slider_19_1");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (typeof ($slider as any).revolution !== "function") {
        console.error("Revolution Slider plugin missing");
        return;
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      window.revapi19 = ($slider as any).show().revolution({
        sliderType: "standard",
        jsFileLocation: "/vendor/revslider/js/",
        sliderLayout: "fullscreen",
        dottedOverlay: "none",
        delay: 6000,
        navigation: {
          onHoverStop: "off",
        },
        responsiveLevels: [1240, 1024, 778, 480],
        visibilityLevels: [1240, 1024, 778, 480],
        gridwidth: [1200, 992, 768, 576],
        gridheight: [868, 890, 960, 890],
        lazyType: "none",
        minHeight: "840",
        parallax: {
          type: "mouse",
          origo: "slidercenter",
          speed: 400,
          speedbg: 300,
          speedls: 300,
          levels: [5, 8, 11, 14, 18, 30, 35, 40, 45, 46, 47, 48, 49, 50, 51, 55],
        },
        shadow: 0,
        spinner: "spinner0",
        stopLoop: "off",
        stopAfterLoops: -1,
        stopAtSlide: -1,
        shuffle: "off",
        autoHeight: "off",
        fullScreenAutoWidth: "off",
        fullScreenAlignForce: "off",
        fullScreenOffsetContainer: "",
        fullScreenOffset: "",
        disableProgressBar: "on",
        hideThumbsOnMobile: "off",
        hideSliderAtLimit: 0,
        hideCaptionAtLimit: 0,
        hideAllCaptionAtLilmit: 0,
        debugMode: false,
        fallbacks: {
          simplifyAll: "off",
          nextSlideOnWindowFocus: "off",
          disableFocusListener: false,
        },
      });
    }

    boot().catch((error) => {
      console.error(error);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
