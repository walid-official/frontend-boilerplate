// utils/logout.ts
export const logoutAndRedirect = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    // use soft navigation instead of reload
    window.history.pushState({}, "", "/signin"); 

    // or if inside a React component, better use router.push("/signin")
  }
};
