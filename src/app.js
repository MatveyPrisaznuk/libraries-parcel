import { nanoid } from "nanoid";
import { alert, success, defaultModules } from "@pnotify/core/dist/PNotify.js";
import * as PNotifyMobile from "@pnotify/mobile/dist/PNotifyMobile.js";
import "@pnotify/mobile/dist/PNotifyMobile.css";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";

defaultModules.set(PNotifyMobile, {});

success({
  title: "Hello World",
  text: "Моя перша нотифікація!",
  delay: 2000
});

const users = [
  { name: "Андрій", age: 16, city: "Київ" },
  { name: "Оля", age: 15, city: "Львів" },
  { name: "Максим", age: 17, city: "Харків" },
  { name: "Іра", age: 16, city: "Одеса" },
  { name: "Денис", age: 14, city: "Дніпро" },
];

const userId = users.map((user) => {
  return { ...user, id: nanoid(10) };
});
console.log(userId);
