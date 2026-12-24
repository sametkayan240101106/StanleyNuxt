export function useCookiePreferences() {
  const analytics = useState("analytics-choice", () => false),
    advertising = useState("advertising-choice", () => false);
  const key = "stanley-cookie-preferences";
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      analytics.value = saved?.analytics === true;
      advertising.value = saved?.advertising === true;
    } catch {
      analytics.value = advertising.value = false;
    }
  }
  function save() {
    localStorage.setItem(
      key,
      JSON.stringify({
        analytics: analytics.value,
        advertising: advertising.value,
      }),
    );
  }
  return { analytics, advertising, load, save };
}
