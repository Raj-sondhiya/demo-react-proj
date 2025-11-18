import esbuild from "esbuild";

esbuild.build({
    entryPoints: ["src/index.jsx"],
    bundle: true,
    outfile: "dist/index.js",
    platform: "browser",
    format: "esm",
    loader: {
        ".js": "jsx",
        ".jsx": "jsx"
    }
}).catch(() => process.exit(1));
