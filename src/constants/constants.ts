export const ROUTES = {
    HOME: "/",
    ABOUT: "/about",
    POSTS: {
        ROOT: "/posts",
        BYID: (id: string) => `/posts/${id}`
    },
    TERMINAL: "/terminal",
    LOGIN: "/login"
}
export const ROUTESWITHOUTNAVIGATION = [ROUTES.HOME, ROUTES.TERMINAL]
export const APP = {
    NAME: "adattoweb",
    EMAIL: "@adattoweb123.gmail.com"
}