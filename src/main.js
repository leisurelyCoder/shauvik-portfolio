import { createApp } from "vue";
import { Motion } from "@motionone/vue";
import App from "./App.vue";
import "./assets/tailwind.css";

const app = createApp(App);

app.component("Motion", Motion);

app.mount("#app");

