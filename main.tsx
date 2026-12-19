import React from "react";
import { createRoot } from "react-dom/client";
import Home from "./app/home-client";
import data from "./recipes.json";
import "./app/globals.css";

const root = createRoot(document.getElementById("root")!);
root.render(<Home initialRecipes={data.recipes} />);
