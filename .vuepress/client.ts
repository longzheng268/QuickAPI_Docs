import { defineClientConfig } from "vuepress/client";
import "./styles/index.scss";
import AnimatedBackground from "./components/AnimatedBackground.vue";
import MacosWindow from "./components/MacosWindow.vue";
import TuiGuiTabs from "./components/TuiGuiTabs.vue";
import CodeTabs from "./components/CodeTabs.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("AnimatedBackground", AnimatedBackground);
    app.component("MacosWindow", MacosWindow);
    app.component("TuiGuiTabs", TuiGuiTabs);
    app.component("CodeTabs", CodeTabs);
  },
});
