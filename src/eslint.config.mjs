import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import sonarjs from "eslint-plugin-sonarjs";

export default [
    {
        ignores: ["**/node_modules/**", "**/dist/**", "**/coverage/**", "**/.DS_Store"],
    },
    {
        files: ["**/*.ts"],
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.jest,
            },
        },
    },
    pluginJs.configs.recommended,
    ...tseslint.configs.recommended,
    sonarjs.configs.recommended,
    {
        rules: {
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    args: "all",
                    caughtErrors: "all",
                    ignoreRestSiblings: false,
                },
            ],
            "@typescript-eslint/no-unused-private-class-members": "error",
            "@typescript-eslint/no-unused-expressions": "error",
            "sonarjs/no-unused-collection": "error",
            "sonarjs/no-unused-vars": "error",
        },
    },
];
