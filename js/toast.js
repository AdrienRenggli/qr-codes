// Affichage temporaire des notifications, avec variantes et durée personnalisables.
import { toast, toastMsg, toastIcon } from "./dom.js";

let toastTimer = null;
const CHECK_ICON = '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />';
const WARNING_ICON = '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.7 3h16.96a2 2 0 0 0 1.7-3L13.7 3.86a2 2 0 0 0-3.4 0Z" />';

export function showToast(message, { variant = "success", duration = 2600, next = null } = {}) {
  toastMsg.textContent = message;
  const warning = variant === "warning";
  toast.classList.toggle("bg-amber-100", warning);
  toast.classList.toggle("text-amber-950", warning);
  toast.classList.toggle("border", warning);
  toast.classList.toggle("border-amber-300", warning);
  toast.classList.toggle("bg-slate-900", !warning);
  toast.classList.toggle("text-white", !warning);
  toastIcon.classList.toggle("text-amber-700", warning);
  toastIcon.classList.toggle("text-emerald-400", !warning);
  toastIcon.setAttribute("stroke-width", warning ? "2" : "2.5");
  toastIcon.innerHTML = warning ? WARNING_ICON : CHECK_ICON;
  toast.classList.remove("translate-y-20", "opacity-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (next) {
      showToast(next.message, next.options);
    } else {
      toast.classList.add("translate-y-20", "opacity-0");
    }
  }, duration);
}
