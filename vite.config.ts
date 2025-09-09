import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

declare module "@remix-run/node" {
  interface Future {
    v3_singleFetch: true;
  }
}

export default defineConfig({
  plugins: [
    remix({
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
        v3_singleFetch: true,
        v3_lazyRouteDiscovery: true,
      },
      routes(defineRoutes) {
        return defineRoutes((route) => {
          route("/", "routes/_index.tsx");
          route("/news", "routes/news.tsx");
          route("/docs", "routes/docs/_index.tsx",()=>{
            route("en", "routes/docs/en/_index.tsx", () => {
              route(":division", "routes/docs/en/$division.tsx");
              route(":division/:district", "routes/docs/en/$division.$district.tsx");

              route(":division/:district/:subdistrict", "routes/docs/en/$division.$district.$subdistrict.tsx");
              route(":division/:district/:subdistrict/:union", "routes/docs/en/$division.$district.$subdistrict.$union.tsx");
              route(":division/:district/:subdistrict/:union/:village", "routes/docs/en/$division.$district.$subdistrict.$union.$village.tsx");
              route(":division/:district/:subdistrict/:union/:mouza", "routes/docs/en/$division.$district.$subdistrict.$union.$mouza.tsx");

              route(":division/:district/citycorporation/:citycorporation", "routes/docs/en/$division.$district.citycorporation.$citycorporation.tsx");
              route(":division/:district/citycorporation/:citycorporation/:ward", "routes/docs/en/$division.$district.citycorporation.$citycorporation.$ward.tsx");
              route(":division/:district/citycorporation/:citycorporation/:ward/:moholla", "routes/docs/en/$division.$district.citycorporation.$citycorporation.$ward.$moholla.tsx");
            });
            route("bn", "routes/docs/bn/_index.tsx", () => {
              route(":division", "routes/docs/bn/$division.tsx");
              route(":division/:district", "routes/docs/bn/$division.$district.tsx");

              route(":division/:district/:subdistrict", "routes/docs/bn/$division.$district.$subdistrict.tsx");
              route(":division/:district/:subdistrict/:union", "routes/docs/bn/$division.$district.$subdistrict.$union.tsx");
              route(":division/:district/:subdistrict/:union/:village", "routes/docs/bn/$division.$district.$subdistrict.$union.$village.tsx");
              route(":division/:district/:subdistrict/:union/:mouza", "routes/docs/bn/$division.$district.$subdistrict.$union.$mouza.tsx");
              
              route(":division/:district/citycorporation/:citycorporation", "routes/docs/bn/$division.$district.citycorporation.$citycorporation.tsx");
              route(":division/:district/citycorporation/:citycorporation/:ward", "routes/docs/bn/$division.$district.citycorporation.$citycorporation.$ward.tsx");
              route(":division/:district/citycorporation/:citycorporation/:ward/:moholla", "routes/docs/bn/$division.$district.citycorporation.$citycorporation.$ward.$moholla.tsx");
            });
          });
          route("/create-data/create-division", "routes/create_data/create-division.tsx");
          route("/create-data/create-district", "routes/create_data/create-district.tsx");

          route("/create-data/create-subdistrict", "routes/create_data/create-subdistrict.tsx");
          route("/create-data/create-union", "routes/create_data/create-union.tsx");
          route("/create-data/create-village", "routes/create_data/create-village.tsx");
          route("/create-data/create-mouza", "routes/create_data/create-mouza.tsx");

          route("/create-data/create-city-corporation", "routes/create_data/create-city-corporation.tsx");
          route("/create-data/create-ward", "routes/create_data/create-ward.tsx");
          route("/create-data/create-moholla", "routes/create_data/create-moholla.tsx");

          route("/component/test", "routes/component/test.tsx");
          route("/component/modal", "routes/component/modal.tsx");
        });
      }
    }),
    tsconfigPaths(),
  ],
});


// route("/docs/bn", "routes/docs/bn/_index.tsx", () => {
//   route(":division", "routes/docs/bn/$division.tsx");
//   route(":division/:district", "routes/docs/bn/$division.$district.tsx");
//   route(":division/:district/:subdistrict", "routes/docs/bn/$division.$district.$subdistrict.tsx");
// })