import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Mizu UI",
    brandUrl: "./?path=/story/introduction--introduction",
    brandTarget: "_self",
    colorSecondary: "#234edb",
    appBg: "#fffcf4",
    textColor: "#191e31",
  }),
  layoutCustomisations: {
    showPanel(state, fallback) {
      return /^(introduction|foundations|examples)--/.test(state.storyId ?? "")
        ? false : fallback;
    },
  },
});
