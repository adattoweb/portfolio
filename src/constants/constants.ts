export const ROUTES = {
    HOME: "/",
    ABOUT: "/about",
    POSTS: {
        ROOT: "/posts",
        BYID: (id: string) => `/posts/${id}`
    }
}
export const ROUTESWITHOUTNAVIGATION = [ROUTES.HOME]
export const APP = {
    NAME: "adattoweb",
    EMAIL: "@adattoweb123.gmail.com"
}