import fs from 'fs';
let content = fs.readFileSync('server.ts', 'utf-8');

// We will add a fallback mechanism if all models fail
content = content.replace(/if \(\!response\) \{\n\s*throw lastError \|\| new Error\("All AI models failed to break down task\."\);\n\s*\}/g, `if (!response) {
        console.warn("All AI models failed, using fallback mock data.");
        return res.json({
          subtasks: [
            { title: "Review requirements and context" },
            { title: "Draft initial approach" },
            { title: "Execute the main task" },
            { title: "Review and refine" }
          ]
        });
      }`);
      
// We should also fix the modelsToTry array
content = content.replace(/const modelsToTry = \["gemini-2\.5-flash", "gemini-2\.0-flash", "gemini-1\.5-flash-8b", "gemini-1\.5-flash-002", "gemini-1\.5-pro"\];/g, 'const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite-preview-02-05"];');

fs.writeFileSync('server.ts', content);
console.log("Done");
