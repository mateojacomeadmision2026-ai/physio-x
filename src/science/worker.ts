import { hodgkin } from "./hh";
self.onmessage = ({ data }) => self.postMessage(hodgkin(data));
